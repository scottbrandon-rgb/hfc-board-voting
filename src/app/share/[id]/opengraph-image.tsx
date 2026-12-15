import { ImageResponse } from 'next/og';
import { getShareInfo } from '@/lib/share';

// The card picture shown in a text message: the motion's title on the board's blue.

export const alt = 'A motion before the HFC Deacon Board';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-dynamic';

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const info = await getShareInfo(id);
  const title = info?.title ?? 'HFC Deacon Board';
  const number = info?.motion_number ?? '';
  const fontSize = title.length > 90 ? 52 : title.length > 50 ? 64 : 80;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#1f4fbf',
        color: 'white',
        padding: 72,
      }}
    >
      <div style={{ display: 'flex', fontSize: 34, opacity: 0.85 }}>
        {number ? `Motion ${number}` : 'Motion'}
      </div>
      <div style={{ display: 'flex', fontSize, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
      <div style={{ display: 'flex', fontSize: 30, opacity: 0.85 }}>
        Harrison Faith Church · Deacon Board
      </div>
    </div>,
    { ...size },
  );
}
