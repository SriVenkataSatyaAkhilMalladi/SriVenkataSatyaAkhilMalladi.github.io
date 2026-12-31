# Akhil Malladi · Portfolio

React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion. Deploys to GitHub Pages through GitHub Actions.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Edit content
All text, jobs, projects, skills and image links are in `src/data/resume.ts`.

- **Your photo:** save a square image as `public/profile.jpg`. Until then, the site shows your initials.
- **Résumé:** replace `public/resume.pdf`.
- **GitHub link:** set `github:` in `src/data/resume.ts`.
- **Project images:** change the Unsplash IDs in `projects`, or put files in `public/` and use `image: 'my-image.jpg'`.

## Deploy to GitHub Pages
1. Create a new **public** repo on GitHub, for example `<username>.github.io` (served at the root) or `portfolio` (served at `/portfolio/`). Don't add a README.
2. Push this folder:
   ```bash
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab. The "Deploy to GitHub Pages" workflow builds and publishes the site in about a minute. After that, every push to `main` redeploys.

The site will be at `https://<username>.github.io/` or `https://<username>.github.io/<repo>/`.

### Optional: custom domain
Add a `public/CNAME` file that contains your domain (e.g. `akhilmalladi.dev`), set the domain under Settings → Pages, and add a CNAME DNS record that points to `<username>.github.io`.

## Credits
Photos are from [Unsplash](https://unsplash.com) (Unsplash License). Tech logos are from [Devicon](https://devicon.dev) (MIT).
