import { ImageResponse } from 'next/og';
 
export const runtime = 'edge';
 
export const alt = 'CBAM Liability Engine';
export const size = {
  width: 1200,
  height: 630,
};
 
export const contentType = 'image/png';
 
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0a0a0a',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ fontSize: '100px', fontWeight: 'bold', letterSpacing: '0.15em', color: '#ffffff' }}>MERIDIAN</div>
        </div>
        <div style={{ fontSize: '40px', color: '#888888', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Statutory Liability Engine
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
