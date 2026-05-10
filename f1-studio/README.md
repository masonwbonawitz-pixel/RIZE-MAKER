# F1 Frame Studio

A Shopify-style F1 product customizer with editor and customer preview modes.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Start the dev server:
   ```
   npm run dev
   ```

3. Open your browser to: **http://localhost:5173**

---

## Adding Your PNG Files

Drop your PNG files into the `public/assets/` folder:

```
public/
  assets/
    frames/
      black-frame.png
      white-frame.png

    tracks/
      silverstone.png
      las-vegas.png
      monaco.png
      austin.png
      miami.png
      singapore.png

    bases/
      black-base.png
      silverstone-base.png

    cars/
      redbull-max-verstappen-2023-rb19-1.png
      ferrari-lewis-hamilton-2025-sf25-44.png
      (etc — see src/data/cars.js for all filenames)
```

Missing images show a striped placeholder — the app won't crash.

---

## How to Use

### Editor Mode
1. Click **Editor** in the top bar
2. Click any layer on the canvas to select it (blue outline appears)
3. **Drag** to move the layer
4. **Drag corner handles** to resize (aspect ratio preserved)
5. Use the right panel to type exact X, Y, Width, Rotation values
6. Use 👁 to hide/show layers, 🔓 to lock/unlock
7. Click **Save** to save to localStorage
8. Click **🔒 Lock & Preview** when you're done — this locks all layers and switches to Customer Mode

### Customer Mode
1. Walk through the 5-step wizard (Team → Driver → Year → Track → Frame)
2. The preview updates with the correct images but keeps your locked positions
3. **Add to Cart** logs the selection to the browser console

### Export / Import
- **Export JSON**: downloads your current layout as a `.json` file
- **Import JSON**: load a previously exported layout file

---

## Adding More Cars

Edit `src/data/cars.js` and add an entry:

```js
{
  id: "team-driver-year-model-number",
  team: "Ferrari",
  driver: "Charles Leclerc",
  year: "2026",
  number: "16",
  model: "SF-26",
  image: "/assets/cars/ferrari-charles-leclerc-2026-sf26-16.png",
  positionOffset: { x: 0, y: 0, scale: 1, rotation: 0 },
}
```

Then add the PNG to `public/assets/cars/`.

---

## Canvas Size

Default canvas: **420 × 560px**

To change it, edit `src/data/defaultLayers.js`:
```js
export const CANVAS_W = 420;
export const CANVAS_H = 560;
```
