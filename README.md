# For Irdina 💌

A little digital engagement gift — an interactive envelope, a burst of roses, a photo wall, a heartfelt letter and a final surprise.

## Structure

```
index.html      page markup
style.css       all styling
script.js       all behaviour (names, photos list, music, animations)
assets/
  images/       hero.jpg, hero-mobile.jpg, photo-01.jpg … photo-15.jpg
  music/        put background-music.mp3 here (optional)
```

## Edit

Everything you may want to change is at the top of `script.js`:

```js
const CONFIG = {
  groomName: 'Ahza',
  music: 'assets/music/background-music.mp3',
  musicVolume: 0.5
};
const PHOTOS = [ ... ];   // gallery photos (src, width, height)
```

- Letter text: `index.html`, section `#letter` (each `<p class="lp">` is one paragraph).
- Closing message: `index.html`, section `#surprise` (`.msg`).
- Add a photo: copy it into `assets/images/` and add a line to `PHOTOS` with its width and height.

## Run locally

Just open `index.html` in a browser (or `python3 -m http.server`).

## Publish with GitHub Pages

1. Push this folder to a GitHub repository (branch `main`).
2. Repo → **Settings → Pages**.
3. Source: **Deploy from a branch** → `main` / `(root)` → Save.
4. After a minute the site is live at `https://<username>.github.io/<repo-name>/`.
