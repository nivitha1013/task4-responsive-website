# Mobile-Friendly Site — Task 4

Converted a desktop-only page to a mobile-friendly layout using CSS media queries.

## What I changed
- Added `<meta name="viewport">` to `index.html`
- Replaced fixed-width layout with flexible `max-width`, percentages and rem-friendly sizing
- Added `@media (max-width: 768px)` to:
  - Stack columns vertically
  - Collapse navigation into a toggled menu
  - Reduce font sizes and paddings
- Ensured images scale with `max-width:100%` and `height:auto`
- Tested and fixed horizontal overflow issues using Chrome DevTools

## Files
- `index.html` — markup and mobile nav toggle
- `styles.css` — desktop styles + responsive rules
- `scripts.js` — small JS for mobile nav toggle (optional)
- `screenshot-desktop.png`, `screenshot-mobile.png` — (add after you capture them)

## How to run locally
1. Open this folder in VS Code.
2. Install Live Server extension (optional).
3. Right-click `index.html` → **Open with Live Server** or open `index.html` in browser.

## How to test
- Open Chrome DevTools (F12) → toggle device toolbar (Ctrl+Shift+M) → choose device or set a width ≤ 768px
- Confirm:
  - Navigation collapses into toggle
  - Hero and content stack
  - No horizontal scrollbar appears

  

## GitHub
To publish:
```bash
git init
git add .
git commit -m "Make site mobile-friendly using media queries"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mobile-friendly-site.git
git push -u origin main



---

# 2) Step-by-step implementation workflow

**A. Create the project and files**
1. Create folder `mobile-friendly-site` (or name you prefer).  
2. Create and paste the 5 files above: `index.html`, `styles.css`, `scripts.js`, `README.md`.  
3. Save.

**B. Quick local test**
1. Open folder in VS Code.
2. If you have Live Server: right-click `index.html` → *Open with Live Server*.  
   Otherwise double-click `index.html` to open in Chrome.
3. Resize the browser to confirm desktop layout.

**C. Test mobile behavior (Chrome DevTools)**
1. Open page in Chrome.
2. Press `F12` to open DevTools.
3. Click the device icon or press `Ctrl+Shift+M` to toggle device toolbar.
4. Choose a device or set width to <= 768px.
5. Verify:
   - Navbar toggle button appears; click it to open/close menu.
   - Hero image scales; text readable.
   - Content columns stack (main above sidebar).
   - No horizontal scroll. If you see horizontal scroll, identify offending element (Elements tab → hover) and fix in CSS:
     - replace `width: 1000px` with `max-width: 100%` or remove negative margins.

**D. Accessibility / touch improvements**
- Touch targets: `.cta` and `.nav-toggle` have comfortable padding.
- `aria-expanded` toggled by `scripts.js` helps screen readers.

---

# 3) How to capture screenshots (for README)
1. Desktop view: set browser wide, capture (DevTools or OS screenshot) → save as `screenshot-desktop.png`.
2. Mobile view: in DevTools choose iPhone/Pixel → capture → save as `screenshot-mobile.png`.
3. Put both images in the project root and reference them from `README.md` (update filenames if different).

---

# 4) GitHub: exact, foolproof procedure (GUI + CLI)

### A — Create repository on GitHub (web)
1. Go to https://github.com and log in.
2. Click **+ → New repository**.
3. Name: `mobile-friendly-site`  
4. (Optional) Add description. **Do not** initialize with README if you already have one locally.
5. Click **Create repository**.

### B — Push local code (VS Code terminal)
Open terminal in your project folder and run the exact commands:

```bash
# (if not already)
git init

# If you want to ignore OS/VSCode metadata, create .gitignore first:
echo ".vscode/" >> .gitignore
echo "node_modules/" >> .gitignore

git add .
git commit -m "Make site mobile-friendly using media queries"

# set main branch and add remote (replace YOUR_USERNAME)
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mobile-friendly-site.git

git push -u origin main
