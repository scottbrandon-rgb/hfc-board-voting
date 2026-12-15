import 'server-only';
import { headers } from 'next/headers';
import { queryOne } from '@/lib/db';

/**
 * What a shared motion link may reveal to someone who is not signed in: the
 * motion number and title, nothing else. Drafts are never shared.
 */
export async function getShareInfo(
  id: string,
): Promise<{ id: string; motion_number: string; title: string } | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  return queryOne<{ id: string; motion_number: string; title: string }>(
    `select id, motion_number, title from public.motions where id = $1 and status <> 'draft'`,
    [id],
  );
}

/** The address this request came in on, so previews and production each link to themselves. */
export async function requestOrigin(): Promise<string> {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  if (!host) return (process.env.APP_URL ?? 'http://localhost:3000').replace(/\/$/, '');
  const proto = h.get('x-forwarded-proto')?.split(',')[0]?.trim() ?? 'https';
  return `${proto}://${host}`;
}
