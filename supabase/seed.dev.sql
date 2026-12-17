-- LOCAL DEVELOPMENT ONLY. Placeholder suppliers for testing the directory UI.
-- Never run against the production database: these companies are not real.

insert into public.suppliers
  (slug, name_en, name_ar, name_zh, city_id, category_id, company_type, size, founded_year,
   canton_booth, canton_phase, products_ar, products_en, about_ar, about_en,
   verified_by_team, verified_on, contact_phone, source, is_published)
select
  'test-supplier-' || n,
  'Test Supplier ' || n || ' Co., Ltd.',
  'شركة مورد تجريبي ' || n,
  '测试供应商' || n || '有限公司',
  (select id from public.supplier_cities order by id offset (n % 8) limit 1),
  (select id from public.supplier_categories order by sort offset (n % 12) limit 1),
  (array['manufacturer','trading','manufacturer_trading']::public.supplier_company_type[])[1 + n % 3],
  (array['small','medium','large']::public.supplier_size[])[1 + n % 3],
  1995 + n % 25,
  (10 + n % 7) || '.' || (1 + n % 3) || 'B' || lpad((n % 40)::text, 2, '0'),
  1 + n % 3,
  'بلاط بورسلان، أطقم صحية، خلاطات (بيانات تجريبية)',
  'Porcelain tiles, sanitaryware, mixers (test data)',
  'نص تجريبي لصفحة المورد.',
  'Placeholder description for testing.',
  n % 4 = 0,
  case when n % 4 = 0 then date '2026-10-20' end,
  '+86 000 0000 ' || lpad(n::text, 4, '0'),
  'dev-seed',
  n % 10 <> 9
from generate_series(1, 60) as n;
