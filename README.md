# Global Assist Inc — React + Vite + Tailwind

## Local setup (Mac)
1) Install Node.js (recommended via Homebrew):
```bash
brew install node
```
2) Install dependencies:
```bash
npm install
```
3) Run the dev server:
```bash
npm run dev
```
Open the printed `http://localhost:5173` URL in your browser.

## Build
```bash
npm run build
```
The production files will be in the `dist/` folder.

## Deploy to Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`

### Steps
1. Push this folder to a GitHub repo (or create one and upload the files).
2. In Cloudflare Dashboard → **Pages** → **Create a project** → **Connect to Git** → select your repo.
3. Use the build/output settings above and deploy.
4. Add a custom domain in **Pages → Custom domains**.

## Embed in Google Sites
- In Sites page editor: **Insert → Embed → By URL**
- Paste your live site URL (from Cloudflare Pages).

