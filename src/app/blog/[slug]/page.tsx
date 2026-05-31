import { getPostBySlug, BLOG_POSTS } from '@/lib/blog';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto w-full">
      <Link href="/blog" className="inline-flex items-center gap-2 text-xs text-white/60 hover:text-white transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded mb-12">
        ← Back to Insights
      </Link>
      
      <header className="mb-12 border-b border-white/10 pb-10">
        <div className="flex items-center gap-4 text-sm font-mono text-white/50 mb-6">
          <time dateTime={post.date}>{post.date}</time>
          <span>•</span>
          <span>{post.author}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
          {post.title}
        </h1>
        <p className="text-xl text-white/60 leading-relaxed">
          {post.excerpt}
        </p>
      </header>

      <div 
        className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-400 hover:prose-a:text-blue-300"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": post.title,
            "datePublished": post.date,
            "author": [{
              "@type": "Organization",
              "name": post.author,
            }]
          }),
        }}
      />
    </article>
  );
}
