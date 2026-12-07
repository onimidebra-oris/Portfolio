// Loads the editable content (content/*.json, managed in /admin) and renders the page.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function load(path) {
  const res = await fetch(path, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Could not load ${path}`);
  return res.json();
}

function renderSite(site) {
  document.querySelectorAll('[data-bind]').forEach((el) => { el.textContent = site[el.dataset.bind] || ''; });
  document.title = `${site.name} | ${site.title.split('|')[0].trim()}`;

  const photo = document.getElementById('photo');
  photo.src = site.photo;
  photo.alt = `Portrait of ${site.name}`;

  const mail = `mailto:${site.email}`;
  document.getElementById('email-btn').href = mail;
  const contact = document.getElementById('contact-email');
  contact.href = mail;
  contact.textContent = site.email;

  if (site.cv) { const b = document.getElementById('cv-btn'); b.href = site.cv; b.hidden = false; }
  if (site.linkedin) { const b = document.getElementById('linkedin-btn'); b.href = site.linkedin; b.hidden = false; }

  document.getElementById('stats').innerHTML = (site.stats || []).map((s) =>
    `<div class="stat"><span class="stat-value">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></div>`).join('');

  const certs = site.certifications || [];
  document.getElementById('cert-count').textContent = certs.length;
  document.getElementById('cert-grid').innerHTML = certs.map((c) => `
    <div class="cert">
      <svg class="cert-icon" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l4.6 4.2 6.2-.6 1.4 6.1 5.4 3.1-2.5 5.7 2.5 5.7-5.4 3.1-1.4 6.1-6.2-.6L20 39l-4.6-4.2-6.2.6-1.4-6.1-5.4-3.1 2.5-5.7-2.5-5.7 5.4-3.1 1.4-6.1 6.2.6z"/><path class="tick" d="M13.5 20.5l4.5 4.5 8.5-9"/></svg>
      <div><p class="cert-kicker">Salesforce Certified</p><p class="cert-name">${esc(c.name)}</p>${c.id ? `<p class="cert-id">Credential ID ${esc(c.id)}</p>` : ''}</div>
    </div>`).join('');

  document.getElementById('expertise-list').innerHTML = (site.expertise || []).map((g) => `
    <div class="exp-group"><h3>${esc(g.group)}</h3><ul class="chips">${(g.items || []).map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');

  const meta = [site.education && `<strong>Education:</strong> ${esc(site.education)}`, site.languages && `<strong>Languages:</strong> ${esc(site.languages)}`, site.location && `<strong>Based in:</strong> ${esc(site.location)}`].filter(Boolean);
  document.getElementById('meta-line').innerHTML = meta.join('<span class="dot">&middot;</span>');
  document.getElementById('year').textContent = new Date().getFullYear();
}

function projectCard(p, i) {
  const id = `p${i}`;
  return `
  <article class="project" data-area="${esc(p.area)}">
    <div class="project-top">
      <span class="tag">${esc(p.area)}</span>${p.industry ? `<span class="industry">${esc(p.industry)}</span>` : ''}
    </div>
    <h3>${esc(p.title)}</h3>
    <p class="role">${esc(p.role)}</p>
    <p class="summary">${esc(p.summary)}</p>
    <button class="toggle" aria-expanded="false" aria-controls="${id}">Read the case study</button>
    <div class="detail" id="${id}" hidden>
      ${p.challenge ? `<h4>Challenge</h4><p>${esc(p.challenge)}</p>` : ''}
      ${(p.responsibilities || []).length ? `<h4>What I did</h4><ul class="resp">${p.responsibilities.map((r) => {
        const m = r.match(/^([^:]{3,45}):\s(.*)$/);
        return `<li>${m ? `<strong>${esc(m[1])}:</strong> ${esc(m[2])}` : esc(r)}</li>`;
      }).join('')}</ul>` : ''}
      ${p.outcome ? `<div class="outcome"><h4>Outcome</h4><p>${esc(p.outcome)}</p></div>` : ''}
      ${(p.tech || []).length ? `<h4>Technology</h4><ul class="chips small">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    </div>
  </article>`;
}

function renderProjects(data) {
  const projects = data.projects || [];
  const list = document.getElementById('project-list');
  list.innerHTML = projects.map(projectCard).join('');

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.toggle');
    if (!btn) return;
    const detail = document.getElementById(btn.getAttribute('aria-controls'));
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.textContent = open ? 'Read the case study' : 'Hide the case study';
    detail.hidden = open;
  });

  const areas = ['All', ...new Set(projects.map((p) => p.area).filter(Boolean))];
  const filters = document.getElementById('filters');
  filters.innerHTML = areas.map((a, i) => `<button class="filter${i === 0 ? ' active' : ''}" data-area="${esc(a)}" aria-pressed="${i === 0}">${esc(a)}</button>`).join('');
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    filters.querySelectorAll('.filter').forEach((b) => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    list.querySelectorAll('.project').forEach((card) => { card.hidden = !(btn.dataset.area === 'All' || card.dataset.area === btn.dataset.area); });
  });
}

Promise.all([load('/content/site.json'), load('/content/projects.json')])
  .then(([site, projects]) => { renderSite(site); renderProjects(projects); })
  .catch((err) => { console.error(err); document.getElementById('project-list').textContent = 'Content could not be loaded.'; });
