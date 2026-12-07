# SLN Dry Fruits & Spices – catalog site (Next.js + TypeScript)

Static catalog with cart and WhatsApp ordering. Deploys to GitHub Pages.

## Run locally
```
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_WHATSAPP_NUMBER (country code + number, digits only, e.g. 919876543210)
npm run dev
```

## Edit products (no code changes)
Edit `data/products.json`, commit, push. Prices, cart totals and WhatsApp messages all read from this file.
- Add a product: copy an entry, use a new unique `id` and `slug`, and set `category` (a new category appears automatically).
- `options` lists weight/price choices. Use `[]` for single-size items such as gift boxes.
- Put images in `public/products/` and match the `image` path. Missing images show an initials placeholder.
- Works for 500+ products; every product page is pre-built at deploy time.

## Deploy to GitHub Pages
1. Create a public repo and push this project to `main`.
2. Repo **Settings > Pages > Source: GitHub Actions**.
3. Repo **Settings > Secrets and variables > Actions > Variables**, add:
   - `WHATSAPP_NUMBER` = your number (a Variable, not a Secret, since it is public on the site)
   - `BASE_PATH` = `/your-repo-name` for project sites. Leave empty if the repo is named `username.github.io` or you use a custom domain.
4. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes automatically.
5. Custom domain: Settings > Pages > Custom domain, then set `BASE_PATH` empty.

## Notes
- Cart is stored in the visitor's browser (localStorage). Orders are sent as a WhatsApp message.
- Contact form opens WhatsApp (GitHub Pages has no server for emails).
- `scripts/generate-products.py` created the sample data once; you do not need it afterwards.
