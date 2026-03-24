# Sigma Social (Facebook-style clone)

A lightweight **Facebook-style social feed UI** built with plain **HTML, CSS, and JavaScript**. It has:

- Modern dark UI with **left menu, central feed, and right contacts** column
- **Stories strip**, **post composer**, and a **list of posts**
- Ability to **add new posts** locally in the browser (no backend)

> This is a *look-and-feel* clone only. It does **not** use Facebook branding or connect to any real APIs.

## Run locally

You can open it directly, or run a tiny static server.

### Option 1: Open directly

1. Go to the project folder:
   - `c:\Users\prash\Desktop\Sigma\facebook`
2. Double-click `index.html` to open it in your browser.

### Option 2: Run with a static server (recommended)

1. Make sure you have **Node.js** installed.
2. In this folder, run:

   ```bash
   npm install serve -g
   serve .
   ```

3. Open the printed `http://localhost:xxxx` URL in your browser.

## How it works

- **`index.html`**: Page structure (top bar, sidebars, feed, composer).
- **`styles.css`**: All layout and visual styling (responsive).
- **`app.js`**:
  - Seeds some example posts and contacts.
  - Renders posts and contacts into the DOM.
  - Handles creating a new post from the composer input.

There is **no database or backend**—everything is in-memory in the browser.

