import { ImageResponse } from 'next/og';
import { getPostBySlug } from '@/lib/blog';
 
export const runtime = 'edge';
 
export const alt = 'Meridian Policy Insights';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
 
export default async function Image({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0a0a0a',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          color: 'white',
        }}
      >
        <div style={{ fontSize: '32px', color: '#888888', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '30px' }}>
          Meridian Insights • {post?.date || '2026'}
        </div>
        <div style={{ fontSize: '72px', fontWeight: 'bold', lineHeight: 1.1, color: '#ffffff', marginBottom: '40px', maxWidth: '1000px' }}>
          {post?.title || 'Policy Insight'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ fontSize: '40px', fontWeight: 'bold', letterSpacing: '0.15em' }}>MERIDIAN</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
