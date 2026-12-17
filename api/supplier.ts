// GET /api/supplier?slug=  — one published supplier, without contact details.
import { getSupplier, hasDatabase } from './_lib/suppliers.ts';

type Req = { method?: string; url?: string };
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

export default async function handler(req: Req, res: Res) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  if (!hasDatabase()) return res.status(503).json({ error: 'database_not_configured' });
  const slug = new URLSearchParams((req.url || '').split('?')[1] || '').get('slug') || '';
  try {
    const supplier = await getSupplier(slug);
    if (!supplier) return res.status(404).json({ error: 'not_found' });
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    return res.status(200).json(supplier);
  } catch (err) {
    console.error('[api/supplier]', err);
    return res.status(500).json({ error: 'lookup_failed' });
  }
}
