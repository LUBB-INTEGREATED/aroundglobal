// Loads the database data a route needs for its first render (build + SSR).
import { stripLangPrefix } from '../../src/seo/metadata.ts';
import { parseFilters, type PageData } from '../../src/lib/suppliers.ts';
import { getSupplier, hasDatabase, listSuppliers } from './suppliers.ts';

export async function loadPageData(pathname: string, search = ''): Promise<PageData | undefined> {
  const basePath = stripLangPrefix(pathname);
  if (!hasDatabase()) return undefined;
  if (basePath === '/suppliers') return { suppliers: await listSuppliers(parseFilters(search)) };
  if (basePath.startsWith('/suppliers/')) {
    return { supplier: await getSupplier(basePath.slice('/suppliers/'.length)) };
  }
  return undefined;
}
