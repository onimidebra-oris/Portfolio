# Debra Onimi Orisaremi: portfolio website

A one-page portfolio with a built-in editor (Decap CMS). Your words, projects, certifications and photo live in two files:

- `content/site.json`: profile, intro, headline numbers, certifications, expertise
- `content/projects.json`: the project case studies

You never need to touch these files by hand. Once the site is live, go to `yoursite/admin`, sign in with GitHub, and edit everything in forms. Saving publishes the change in about a minute.

## Go live (about 20 minutes, free)

1. **GitHub account.** Create one at github.com if you don't have one.
2. **Create a repository** called `portfolio` (Public or Private both work), then click "uploading an existing file" and drag in everything inside this `portfolio-site` folder. Commit.
3. **Edit `admin/config.yml`** on GitHub: change `YOUR-GITHUB-USERNAME/portfolio` to your own username, e.g. `debraonimi/portfolio`. Commit.
4. **Netlify account.** Sign up at netlify.com with your GitHub account.
5. **Add the site:** Add new site > Import an existing project > GitHub > choose `portfolio`. Leave the build command empty and the publish directory as `/`. Deploy. You get an address like `debra-onimi.netlify.app` (rename it in Site configuration > Change site name).
6. **Let the editor sign in with GitHub:**
   - On GitHub: Settings > Developer settings > OAuth Apps > New OAuth App.
     - Homepage URL: your Netlify address
     - Authorization callback URL: `https://api.netlify.com/auth/done`
   - Copy the Client ID and generate a Client Secret.
   - On Netlify: Site configuration > Access & security > OAuth > Install provider > GitHub, paste the Client ID and Secret.
7. Open `https://your-site.netlify.app/admin`, click **Login with GitHub**, and start editing.

Optional: buy a domain (for example debraonimi.com, about $12 a year) and connect it in Netlify > Domain management.

## Things to fill in once live

- **LinkedIn URL** and **CV (PDF)**: the buttons appear on the page as soon as you add them.
- **Location**: shows next to education and languages.
- Read the intro and the older projects (5 to 8) and adjust anything you want worded differently.

## Preview on your own computer

```
node serve.js
```

Then open http://localhost:8080. To use the editor locally, run `npx decap-server` in a second window and open http://localhost:8080/admin.
