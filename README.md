# M S Art Gallery website

Website for **M S Art Gallery**, Sarkhej, Ahmedabad, owned and managed by Mr. G A Modan. It shows a collection of serigraphs and fine-art prints, with artist details, search, an artist filter and a contact page that opens WhatsApp.

## Three versions of the gallery

| Version | Open this file | Built with |
|---|---|---|
| Main site | `index.html` | HTML, CSS and JavaScript |
| React version | `react/index.html` | React 18 (from a CDN) |
| Vue version | `vue/index.html` | Vue 3 (from a CDN) |

All three look the same and share the same styles (`css/`), data (`js/data.js`) and page effects (`js/site.js`). Only the gallery code differs: `js/gallery.js`, `react/app.js` and `vue/app.js`. No installation or build step is needed.

## Folder structure

```
index.html          main page
css/styles.css      layout, colours, responsive rules
css/animations.css  extra animations
js/data.js          shop name, WhatsApp number, artists and all works (edit this)
js/site.js          animations, scrolling effects, contact form
js/gallery.js       gallery (plain JavaScript)
react/              React version
vue/                Vue version
images/             photos of the works
```

## Run it on your computer

Open `index.html` in a browser. For the React and Vue versions, start a small local server first, because they load files from other folders:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000, http://localhost:8000/react/ or http://localhost:8000/vue/.

## Deploy on GitHub Pages

1. Create a new repository on GitHub and upload all files and folders in this project.
2. Open **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then click **Save**.
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

To use your own domain, add it under **Settings, Pages, Custom domain**.

## How to edit

- **Add or change a work:** edit `js/data.js`. Copy one entry in `PAINTINGS`, add the photo to `images/` and change the details. The details follow the pattern `"Artist. Technique, year. Edition"`.
- **Change the phone number for WhatsApp:** edit `WHATSAPP` in `js/data.js`.
- **Change contact details, address or About text:** edit `index.html` (and the same lines in `react/index.html` and `vue/index.html`).
- **Change colours:** edit the colour values at the top of `css/styles.css`.

## Please check before sharing

Many artist names were read from handwritten signatures. Works marked "to be confirmed" need the artist or technique added. Check every name against the gallery's records.
