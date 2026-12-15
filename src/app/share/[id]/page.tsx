import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { Monogram } from '@/components/board/ui';
import { buttonVariants } from '@/components/ui/button';
import { SESSION_COOKIE } from '@/lib/session';
import { getShareInfo, requestOrigin } from '@/lib/share';

// The public face of a shared motion. Messaging apps fetch this page to build
// the link card, so it must work without a session and show only the title.

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const info = await getShareInfo(id);
  if (!info) return { title: 'HFC Deacon Board' };
  const description = `${info.motion_number} · Harrison Faith Church Deacon Board`;
  return {
    metadataBase: new URL(await requestOrigin()),
    title: info.title,
    description,
    openGraph: {
      type: 'website',
      siteName: 'HFC Deacon Board',
      title: info.title,
      description,
    },
    twitter: { card: 'summary_large_image', title: info.title, description },
  };
}

export default async function SharePage({ params }: Props) {
  const { id } = await params;
  const info = await getShareInfo(id);
  if (!info) notFound();

  // A member with a session goes straight to the motion. (Link-preview
  // crawlers have no cookie, so they stay here and read the tags above.)
  if ((await cookies()).has(SESSION_COOKIE)) redirect(`/motions/${info.id}`);

  return (
    <main className="bg-page flex min-h-dvh flex-col items-center px-5 pt-[max(3rem,env(safe-area-inset-top))] pb-10 sm:justify-center sm:pt-10">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <Monogram size={64} />
          <p className="text-body text-ink-3">Harrison Faith Church Deacon Board</p>
        </div>
        <div className="border-line flex flex-col gap-2 rounded-2xl border bg-white p-5">
          <p className="text-small text-ink-3 font-semibold">{info.motion_number}</p>
          <h1 className="text-heading font-bold tracking-tight">{info.title}</h1>
        </div>
        <Link
          href={`/login?next=${encodeURIComponent(`/motions/${info.id}`)}`}
          className={buttonVariants({ size: 'lg' })}
        >
          Sign in to read and vote
        </Link>
      </div>
    </main>
  );
}
