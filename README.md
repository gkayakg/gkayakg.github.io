# Personal site

Static site with no build step. All content is in `data.js`. `index.html` renders it.

- **Preview:** `python3 -m http.server 4321`, then open http://localhost:4321
- **Add a paper:** add an entry to `publications` in `data.js`. Set `selected: true` to show it in the default view.
- **Headshot / CV:** put the files in `assets/`, then set `photo: "assets/headshot.jpg"` and the CV link's `href`.
- **Deploy on GitHub Pages:** push the files to a repo named `<username>.github.io`. Or create any repo and enable Pages in Settings → Pages (branch `main`, root folder).
- **Deploy on Vercel or Netlify:** import the repo. There's no build command, and the output directory is the root folder.
