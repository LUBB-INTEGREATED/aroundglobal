// GET /api/suppliers?q=&category=&city=&type=&size=&verified=1&page=
// Public supplier search. Contact details are never returned.
import { parseFilters } from '../src/lib/suppliers.ts';
import { hasDatabase, listSuppliers } from './_lib/suppliers.ts';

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
  const query = (req.url || '').split('?')[1] || '';
  try {
    const result = await listSuppliers(parseFilters(query));
    // Edge cache: fresh for 5 min, then served stale while revalidating.
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    return res.status(200).json(result);
  } catch (err) {
    console.error('[api/suppliers]', err);
    return res.status(500).json({ error: 'search_failed' });
  }
}
