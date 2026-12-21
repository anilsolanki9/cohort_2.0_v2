# iPhone Photo Editor

A fast, dark-themed photo editor that runs in the browser. It offers iPhone-style adjustments and filters, built with vanilla JavaScript and WebGL2. Photos are processed on your device and are never uploaded.

## Features

- **14 adjustments**
  - Light: Exposure, Brilliance, Highlights, Shadows, Contrast, Brightness, Black Point
  - Color: Saturation, Vibrance, Warmth, Tint
  - Detail: Sharpness, Noise (film grain), Vignette
- **12 looks:** Original, Vivid, Vivid Warm, Vivid Cool, Dramatic, Dramatic Warm, Dramatic Cool, Mono, Silvertone, Noir, Fade, Vintage
- **Real-time preview** rendered on the GPU
- **Full-resolution PNG export**, limited only by what your device's GPU can handle
- **Responsive layout** for desktop and mobile
- **One-click reset**

## Tech stack

| Part             | Technology                                     |
| ---------------- | ---------------------------------------------- |
| Structure        | HTML5                                          |
| Styling          | SCSS                                           |
| Logic            | Vanilla JavaScript                             |
| Image processing | WebGL2 (GLSL ES 3.00)                          |
| Icons and font   | Remix Icon, Instrument Sans (loaded from CDNs) |

## Project structure

```
.
├── index.html     # App layout
├── styles.scss    # Styles (compiles to styles.css)
├── script.js      # Editor logic and shaders
└── README.md
```

## Getting started

1. Install [Sass](https://sass-lang.com/install/) if you don't have it:
   ```bash
   npm install -g sass
   ```
2. Compile the styles:
   ```bash
   sass styles.scss styles.css
   ```
   While developing, use `sass --watch styles.scss styles.css`.
3. Open `index.html` in your browser, or serve the folder with a tool such as VS Code Live Server.

## How to use

1. Click **Open photo** and choose an image.
2. Pick a filter in **Looks**, or fine-tune in **Light**, **Color** and **Detail**.
3. Click **Export PNG** to save the result as `edited-image.png`.

Choosing a filter replaces all slider values. **Reset** returns the photo to its original state.

## How it works

- The photo is uploaded to the GPU as a texture once. Moving a slider only updates shader values.
- A single fragment shader applies all the adjustments to every pixel in parallel.
- Editing uses a preview of up to 2048 px on the long edge. Export renders the full image again.
- Slider events are batched with `requestAnimationFrame`, so there is at most one render per frame.

## Browser support

A recent version of Chrome, Edge, Firefox or Safari with WebGL2 and the CSS `:has()` selector.

## Known limitations

- HEIC photos (the iPhone camera default) open only in browsers that can decode HEIC, such as recent Safari. Elsewhere, convert them to JPEG first.
- Sharpness and grain can look slightly different in the export than in the preview on large photos.
- Filter thumbnails are illustrations, not previews of your photo.
- There is no crop, rotate or undo yet.

## Disclaimer

This is an independent project and is not affiliated with or endorsed by Apple. iPhone is a trademark of Apple Inc.
