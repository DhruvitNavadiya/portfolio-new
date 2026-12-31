import { ImageResponse } from 'next/og';

// Image metadata
export const size = {
  width: 96,
  height: 96,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 72,
          background: 'black',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          borderRadius: '24px',
          fontWeight: 900,
          fontFamily: 'monospace',
          border: '3px solid rgba(255,255,255,0.2)',
        }}
      >
        D
      </div>
    ),
    {
      ...size,
    }
  );
}
