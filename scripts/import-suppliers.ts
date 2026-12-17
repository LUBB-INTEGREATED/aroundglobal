// Imports suppliers from a CSV file (Excel: "Save as → CSV UTF-8").
//
//   npx tsx scripts/import-suppliers.ts data/suppliers.csv            # check only
//   npx tsx scripts/import-suppliers.ts data/suppliers.csv --write    # save to the database
//
// Columns: see data/suppliers-template.csv and docs/suppliers-import.md.
// Rows are matched by slug (made from name_en when empty) and updated in place,
// so the same file can be imported again after corrections.
// Needs DATABASE_URL (in .env.local, or in the environment).
import fs from 'node:fs';
import dotenv from 'dotenv';
import postgres from 'postgres';

dotenv.config({ path: ['.env.local', '.env'], quiet: true });

const file = process.argv[2];
const write = process.argv.includes('--write');
if (!file) {
  console.error('usage: npx tsx scripts/import-suppliers.ts <file.csv> [--write]');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set');
  process.exit(1);
}

/** RFC 4180 CSV: quoted fields, doubled quotes, newlines inside quotes. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      if (row.some((v) => v.trim())) rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  row.push(field);
  if (row.some((v) => v.trim())) rows.push(row);
  return rows;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);

const yes = (v: string) => ['yes', 'y', 'true', '1', 'نعم'].includes(v.trim().toLowerCase());

const TYPE_ALIASES: Record<string, string> = {
  manufacturer: 'manufacturer',
  factory: 'manufacturer',
  مصنع: 'manufacturer',
  trading: 'trading',
  'trading company': 'trading',
  تجارية: 'trading',
  'شركة تجارية': 'trading',
  manufacturer_trading: 'manufacturer_trading',
  'manufacturer & trader': 'manufacturer_trading',
  'مصنع وتجارة': 'manufacturer_trading',
  other: 'other',
  أخرى: 'other',
};
const SIZE_ALIASES: Record<string, string> = {
  small: 'small',
  صغيرة: 'small',
  medium: 'medium',
  متوسطة: 'medium',
  large: 'large',
  كبيرة: 'large',
};

const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 });

try {
  const [header, ...rows] = parseCsv(fs.readFileSync(file, 'utf-8'));
  const cols = header.map((h) => h.trim().toLowerCase());
  const need = ['name_en', 'source'];
  for (const n of need) if (!cols.includes(n)) throw new Error(`missing column: ${n}`);

  const lookup = async (table: 'supplier_cities' | 'supplier_categories') => {
    const list = await sql`select id, slug, name_ar, name_en from ${sql('public.' + table)}`;
    const m = new Map<string, number>();
    for (const r of list) for (const k of [r.slug, r.name_ar, r.name_en]) m.set(String(k).trim().toLowerCase(), r.id);
    return m;
  };
  const cities = await lookup('supplier_cities');
  const categories = await lookup('supplier_categories');

  const errors: string[] = [];
  type SupplierRecord = Record<string, string | number | boolean | null | string[]>;
  const records: SupplierRecord[] = [];
  const seen = new Set<string>();

  rows.forEach((cells, i) => {
    const line = i + 2;
    const get = (name: string) => (cells[cols.indexOf(name)] ?? '').trim();
    const nameEn = get('name_en');
    const slug = get('slug') || slugify(nameEn);
    const before = errors.length;
    const err = (m: string) => errors.push(`row ${line} (${nameEn || '?'}): ${m}`);

    if (!nameEn) return err('name_en is empty');
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return err(`bad slug "${slug}"`);
    if (seen.has(slug)) return err(`duplicate slug "${slug}" in this file`);
    seen.add(slug);

    const city = get('city');
    const category = get('category');
    const type = get('company_type');
    const size = get('size');
    const year = get('founded_year');
    const phase = get('canton_phase');
    const verified = yes(get('verified_by_team'));
    const verifiedOn = get('verified_on');

    const cityId = city ? cities.get(city.toLowerCase()) : null;
    const categoryId = category ? categories.get(category.toLowerCase()) : null;
    if (city && !cityId) err(`unknown city "${city}" (add it to supplier_cities first)`);
    if (category && !categoryId) err(`unknown category "${category}"`);
    if (type && !TYPE_ALIASES[type.toLowerCase()]) err(`unknown company_type "${type}"`);
    if (size && !SIZE_ALIASES[size.toLowerCase()]) err(`unknown size "${size}"`);
    if (year && !/^(19|20)\d\d$/.test(year)) err(`bad founded_year "${year}"`);
    if (phase && !/^[123]$/.test(phase)) err(`canton_phase must be 1, 2 or 3`);
    if (verified && !/^\d{4}-\d{2}-\d{2}$/.test(verifiedOn)) err('verified_by_team = yes needs verified_on as YYYY-MM-DD');
    if (!get('source')) err('source is empty');
    if (errors.length > before) return;

    records.push({
      slug,
      name_en: nameEn,
      name_ar: get('name_ar') || null,
      name_zh: get('name_zh') || null,
      city_id: cityId ?? null,
      category_id: categoryId ?? null,
      company_type: type ? TYPE_ALIASES[type.toLowerCase()] ?? null : null,
      size: size ? SIZE_ALIASES[size.toLowerCase()] ?? null : null,
      founded_year: year ? Number(year) : null,
      canton_booth: get('canton_booth') || null,
      canton_phase: phase ? Number(phase) : null,
      products_ar: get('products_ar') || null,
      products_en: get('products_en') || null,
      about_ar: get('about_ar') || null,
      about_en: get('about_en') || null,
      photos: get('photos')
        .split('|')
        .map((p) => p.trim())
        .filter(Boolean),
      verified_by_team: verified,
      verified_on: verified ? verifiedOn : null,
      contact_name: get('contact_name') || null,
      contact_phone: get('contact_phone') || null,
      contact_email: get('contact_email') || null,
      website: get('website') || null,
      internal_notes: get('internal_notes') || null,
      source: get('source'),
      is_published: yes(get('publish')),
    });
  });

  console.log(`${rows.length} rows read, ${records.length} valid, ${errors.length} problems`);
  for (const e of errors.slice(0, 50)) console.log('  ✗ ' + e);
  if (errors.length > 50) console.log(`  … and ${errors.length - 50} more`);

  if (errors.length) {
    console.log('Nothing saved: fix the problems above and run again.');
    process.exitCode = 1;
  } else if (!write) {
    console.log('Check passed. Run again with --write to save.');
  } else {
    const columns = Object.keys(records[0] || {}) as string[];
    const updatable = columns.filter((c) => c !== 'slug');
    let saved = 0;
    await sql.begin(async (tx) => {
      for (let i = 0; i < records.length; i += 500) {
        const chunk = records.slice(i, i + 500);
        await tx`
          insert into public.suppliers ${tx(chunk, columns)}
          on conflict (slug) do update set ${tx.unsafe(updatable.map((c) => `${c} = excluded.${c}`).join(', '))}`;
        saved += chunk.length;
      }
    });
    console.log(`Saved ${saved} suppliers. Rebuild the site to publish their pages.`);
  }
} finally {
  await sql.end({ timeout: 5 });
}
