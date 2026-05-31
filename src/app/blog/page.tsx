import { BLOG_POSTS } from '@/lib/blog';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Insights & Policy Updates',
  description: 'Expert analysis on the EU Carbon Border Adjustment Mechanism (CBAM) and corporate liability compliance.',
};

export default function BlogIndex() {
  return (
    <div className="max-w-4xl mx-auto w-full">
      <header className="mb-16 border-b border-white/10 pb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-xs text-white/60 hover:text-white transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded mb-8">
          ← Back to Calculator
        </Link>
        <div className="w-full h-48 md:h-64 relative rounded-2xl overflow-hidden mb-8 border border-white/10">
          <Image 
            src="/hero.png" 
            alt="European Shipping Port" 
            fill 
            className="object-cover opacity-80 mix-blend-screen" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Insights & Policy</h1>
        <p className="text-lg text-white/60 max-w-2xl">
          Authoritative intelligence on the 2026 CBAM phase-in, carbon pricing, and statutory liability calculation.
        </p>
      </header>

      <div className="flex flex-col gap-8">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="group flex flex-col gap-3 p-6 rounded-xl border border-white/10 hover:border-white/20 bg-black/50 hover:bg-white/[0.02] transition-all duration-300">
            <time className="text-xs font-mono text-white/40">{post.date}</time>
            <Link href={`/blog/${post.slug}`} className="focus-visible:outline-none">
              <h2 className="text-2xl font-bold text-white group-hover:text-white/90 group-focus-visible:underline transition-colors">
                {post.title}
              </h2>
            </Link>
            <p className="text-white/60 leading-relaxed text-sm">
              {post.excerpt}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 group-hover:text-white/80 transition-colors">
              Read Report →
            </div>
          </article>
        ))}
      </div>
      
      {/* JSON-LD for Blog Index */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "Meridian Policy Insights",
            "url": "https://meridian.app/blog",
            "description": "Expert analysis on the EU Carbon Border Adjustment Mechanism (CBAM).",
          }),
        }}
      />
    </div>
  );
}
