// Server-only database access for the supplier directory.
// Used by the API functions (api/suppliers.ts, api/supplier.ts) and by the
// build (scripts/prerender.ts). Never imported by browser code.
//
// DATABASE_URL: in production the Supabase *transaction pooler* URL
// (port 6543). Contact columns are never selected here.
import postgres from 'postgres';
import {
  PAGE_SIZE,
  type Facet,
  type SupplierCard,
  type SupplierDetail,
  type SupplierFilters,
  type SupplierListResult,
} from '../../src/lib/suppliers.ts';

let client: postgres.Sql | null = null;

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function db(): postgres.Sql {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL is not set');
    client = postgres(url, {
      prepare: false, // required by the Supabase transaction pooler
      max: 3,
      idle_timeout: 20,
      connect_timeout: 10,
    });
  }
  return client;
}

export async function closeDatabase(): Promise<void> {
  if (client) await client.end({ timeout: 5 });
  client = null;
}

type Row = Record<string, unknown>;

function named(slug: unknown, ar: unknown, en: unknown) {
  return slug ? { slug: String(slug), ar: String(ar), en: String(en) } : null;
}

function toCard(r: Row): SupplierCard {
  const photos = (r.photos as string[] | null) || [];
  return {
    slug: r.slug as string,
    nameEn: r.name_en as string,
    nameAr: (r.name_ar as string) || null,
    nameZh: (r.name_zh as string) || null,
    city: named(r.city_slug, r.city_ar, r.city_en),
    category: named(r.cat_slug, r.cat_ar, r.cat_en),
    companyType: (r.company_type as SupplierCard['companyType']) || null,
    size: (r.size as SupplierCard['size']) || null,
    foundedYear: (r.founded_year as number) ?? null,
    cantonBooth: (r.canton_booth as string) || null,
    cantonPhase: (r.canton_phase as number) ?? null,
    productsAr: (r.products_ar as string) || null,
    productsEn: (r.products_en as string) || null,
    verified: Boolean(r.verified_by_team),
    photo: photos[0] || null,
  };
}

function cardColumns(sql: postgres.Sql) {
  return sql`
    s.slug, s.name_en, s.name_ar, s.name_zh, s.company_type, s.size, s.founded_year,
    s.canton_booth, s.canton_phase, s.products_ar, s.products_en, s.verified_by_team, s.photos,
    ci.slug as city_slug, ci.name_ar as city_ar, ci.name_en as city_en,
    ca.slug as cat_slug, ca.name_ar as cat_ar, ca.name_en as cat_en
  `;
}

type Skip = 'category' | 'city' | null;

/** WHERE clause for the filters; `skip` leaves one facet's own filter out for its counts. */
function where(sql: postgres.Sql, f: SupplierFilters, skip: Skip = null) {
  const parts = [sql`s.is_published`];
  if (f.q) {
    parts.push(sql`s.search_text like '%' || public.ag_normalize(${f.q}) || '%'`);
  }
  if (f.category && skip !== 'category') parts.push(sql`ca.slug = ${f.category}`);
  if (f.city && skip !== 'city') parts.push(sql`ci.slug = ${f.city}`);
  if (f.type) parts.push(sql`s.company_type = ${f.type}`);
  if (f.size) parts.push(sql`s.size = ${f.size}`);
  if (f.verified) parts.push(sql`s.verified_by_team`);
  return parts.reduce((acc, p) => sql`${acc} and ${p}`);
}

const FROM = (sql: postgres.Sql) => sql`
  public.suppliers s
  left join public.supplier_cities ci on ci.id = s.city_id
  left join public.supplier_categories ca on ca.id = s.category_id
`;

export async function listSuppliers(f: SupplierFilters): Promise<SupplierListResult> {
  const sql = db();
  const page = Math.max(1, f.page || 1);
  const offset = (page - 1) * PAGE_SIZE;

  const [rows, totalRows, catRows, cityRows] = await Promise.all([
    sql`select ${cardColumns(sql)} from ${FROM(sql)} where ${where(sql, f)}
        order by s.verified_by_team desc, coalesce(s.name_ar, s.name_en)
        limit ${PAGE_SIZE} offset ${offset}`,
    sql`select count(*)::int as n from ${FROM(sql)} where ${where(sql, f)}`,
    sql`select ca.slug, ca.name_ar as ar, ca.name_en as en, count(*)::int as count
        from ${FROM(sql)} where ${where(sql, f, 'category')} and ca.slug is not null
        group by ca.slug, ca.name_ar, ca.name_en, ca.sort order by ca.sort`,
    sql`select ci.slug, ci.name_ar as ar, ci.name_en as en, count(*)::int as count
        from ${FROM(sql)} where ${where(sql, f, 'city')} and ci.slug is not null
        group by ci.slug, ci.name_ar, ci.name_en order by count(*) desc, ci.name_en`,
  ]);

  return {
    items: rows.map(toCard),
    total: totalRows[0]?.n ?? 0,
    page,
    pageSize: PAGE_SIZE,
    facets: {
      categories: catRows as unknown as Facet[],
      cities: cityRows as unknown as Facet[],
    },
  };
}

export async function getSupplier(slug: string): Promise<SupplierDetail | null> {
  if (!/^[a-z0-9-]{1,120}$/.test(slug)) return null;
  const sql = db();
  const rows = await sql`
    select ${cardColumns(sql)}, s.about_ar, s.about_en, s.verified_on, s.category_id, s.id
    from ${FROM(sql)} where s.is_published and s.slug = ${slug} limit 1`;
  const r = rows[0];
  if (!r) return null;
  const related = await sql`
    select ${cardColumns(sql)} from ${FROM(sql)}
    where s.is_published and s.id <> ${r.id as number} and s.category_id is not distinct from ${r.category_id as number | null}
    order by s.verified_by_team desc, s.id limit 6`;
  return {
    ...toCard(r),
    aboutAr: (r.about_ar as string) || null,
    aboutEn: (r.about_en as string) || null,
    photos: (r.photos as string[]) || [],
    verifiedOn: r.verified_on ? new Date(r.verified_on as string).toISOString().slice(0, 10) : null,
    related: related.map(toCard),
  };
}

/** Every published supplier, for the build (pages + sitemap). */
export async function allPublishedSuppliers(): Promise<SupplierDetail[]> {
  const sql = db();
  const rows = await sql`
    select ${cardColumns(sql)}, s.about_ar, s.about_en, s.verified_on, s.category_id
    from ${FROM(sql)} where s.is_published
    order by s.verified_by_team desc, s.id`;
  // Same "related" rule as getSupplier, computed in one pass: the first six
  // others in the same category, verified first.
  const byCategory = new Map<unknown, Row[]>();
  for (const r of rows) {
    const list = byCategory.get(r.category_id) || [];
    list.push(r);
    byCategory.set(r.category_id, list);
  }
  return rows.map((r) => ({
    ...toCard(r),
    aboutAr: (r.about_ar as string) || null,
    aboutEn: (r.about_en as string) || null,
    photos: (r.photos as string[]) || [],
    verifiedOn: r.verified_on ? new Date(r.verified_on as string).toISOString().slice(0, 10) : null,
    related: (byCategory.get(r.category_id) || [])
      .filter((o) => o.slug !== r.slug)
      .slice(0, 6)
      .map(toCard),
  }));
}
