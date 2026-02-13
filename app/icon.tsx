import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const contentType = 'image/png';

export const size = {
  width: 32,
  height: 32,
};

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1C1C1C',
          borderRadius: '20%',
          color: '#8C7A5B',
          fontSize: 20,
          fontWeight: 700,
          fontFamily: 'system-ui',
        }}
      >
        E
      </div>
    ),
    {
      ...size,
    }
  );
}
