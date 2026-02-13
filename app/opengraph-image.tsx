import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const contentType = 'image/png';

export const size = {
  width: 1200,
  height: 630,
};

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1C1C1C',
          color: 'white',
        }}
      >
        <div style={{ fontSize: 90, letterSpacing: '-0.05em', fontWeight: 800, marginBottom: 20 }}>ECONEVA</div>
        <div style={{ fontSize: 32, opacity: 0.6, letterSpacing: '0.1em' }}>Construimos progreso.</div>
      </div>
    ),
    {
      ...size,
    }
  );
}
