# Adding suppliers to the directory

The supplier directory (`/suppliers`) reads from the Supabase database. Suppliers
are added in bulk from a spreadsheet.

1. Copy `data/suppliers-template.csv`, fill one row per supplier in Excel or
   Google Sheets, and save as **CSV UTF-8**.
2. Check it: `npx tsx scripts/import-suppliers.ts my-file.csv`
   The script lists every problem with its row number and saves nothing until
   the whole file is clean.
3. Save it: `npx tsx scripts/import-suppliers.ts my-file.csv --write`
   Importing the same file again updates the same suppliers (matched by `slug`).
4. Rebuild the site (redeploy on Vercel) so the new supplier pages are
   published and added to the sitemap. Until then they still appear in search
   results, and their page loads in the browser.

## Columns

| Column | Required | Allowed values |
|---|---|---|
| `slug` | no | web address, e.g. `foshan-ceramics-co`. Made from `name_en` when empty. Don't change it after publishing. |
| `name_en` | **yes** | company name in English |
| `name_ar`, `name_zh` | no | name in Arabic / Chinese |
| `city` | no | slug, Arabic or English name from the city list (`guangzhou`, `فوشان`, `Yiwu`, …) |
| `category` | no | slug, Arabic or English name from the category list (`furniture`, `الإضاءة`, …) |
| `company_type` | no | `manufacturer` / `مصنع`, `trading` / `شركة تجارية`, `manufacturer_trading` / `مصنع وتجارة`, `other` |
| `size` | no | `small` / `صغيرة` (under 50), `medium` / `متوسطة` (50–500), `large` / `كبيرة` (500+) |
| `founded_year` | no | e.g. `2008` |
| `canton_booth`, `canton_phase` | no | booth as printed, e.g. `9.2B11`; phase `1`, `2` or `3` |
| `products_ar`, `products_en` | no | main products, comma separated |
| `about_ar`, `about_en` | no | short description |
| `photos` | no | image links separated by `\|` |
| `verified_by_team` | no | `yes` only if our team visited; then `verified_on` is required (`2026-11-02`) |
| `contact_name`, `contact_phone`, `contact_email`, `website`, `internal_notes` | no | **team only, never shown on the site** |
| `source` | **yes** | where the data came from: `team-visit`, `canton-catalogue`, `supplier`, … |
| `publish` | no | `yes` to show it on the site; anything else keeps it hidden |

Only use data we collected ourselves, received from the supplier, or have the
right to use. Do not copy listings from other directories.

The city and category lists live in the database tables `supplier_cities` and
`supplier_categories` (first version in `supabase/migrations/20261216000100_supplier_taxonomy.sql`).
