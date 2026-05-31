import { SECTORS } from "@/lib/data";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Activity, Database } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      
      {/* Hero */}
      <header className="flex flex-col items-center text-center pt-12 pb-20 relative">
        <Logo className="mb-10 scale-110" />
        
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] text-white max-w-3xl mb-4">
          Carbon Border Adjustment Mechanism
        </h1>
        
        <p className="text-white/60 text-base md:text-lg max-w-xl mb-10">
          Instant liability calculation for the 2026 CBAM mandate.
        </p>
        
        <div className="flex flex-col items-center gap-3 w-full max-w-sm">
          <Link 
            href="/calculator"
            className="w-full bg-white text-black py-4 rounded-lg text-sm font-bold tracking-wide hover:bg-white/90 transition-all duration-200 flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
          >
            Launch Calculator <ArrowRight className="w-4 h-4" />
          </Link>
          <Link 
            href="/blog"
            className="w-full bg-white/5 border border-white/10 text-white py-4 rounded-lg text-sm font-bold tracking-wide hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-3"
          >
            Read our Blog
          </Link>
          <Link 
            href="/policy"
            className="w-full bg-white/5 border border-white/10 text-white py-4 rounded-lg text-sm font-bold tracking-wide hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-3"
          >
            Policy Overview
          </Link>
        </div>
      </header>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
        <article className="border border-white/10 rounded-lg p-6">
          <ShieldCheck className="w-5 h-5 text-white mb-4" />
          <h3 className="text-sm font-bold text-white mb-1.5">Client-side Only</h3>
          <p className="text-sm text-white/60 leading-relaxed">No data leaves your device. All calculations run statelessly in the browser.</p>
        </article>
        <article className="border border-white/10 rounded-lg p-6">
          <Activity className="w-5 h-5 text-white mb-4" />
          <h3 className="text-sm font-bold text-white mb-1.5">Real-time Computation</h3>
          <p className="text-sm text-white/60 leading-relaxed">Instantaneous ledger computation with the official 2026 phase-in multiplier.</p>
        </article>
        <article className="border border-white/10 rounded-lg p-6">
          <Database className="w-5 h-5 text-white mb-4" />
          <h3 className="text-sm font-bold text-white mb-1.5">Static Generation</h3>
          <p className="text-sm text-white/60 leading-relaxed">Every CN taxonomy is pre-rendered at build time for instant page loads.</p>
        </article>
      </section>

      {/* Taxonomy Directory */}
      <section className="border-t border-white/10 pt-12">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Supported Taxonomies
          </h2>
          <span className="text-xs text-white/60 font-mono">{Object.keys(SECTORS).length} codes</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(SECTORS).map(([id, sector]) => (
            <Link 
              href="/calculator"
              key={id}
              className="group flex items-center justify-between p-5 rounded-lg border border-white/8 hover:border-white/25 hover:bg-white/[0.03] transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-lg font-medium text-white/70 group-hover:text-white transition-colors">{id}</span>
                <span className="text-sm text-white/50 group-hover:text-white/80 transition-colors">{sector.name}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white transition-all" />
            </Link>
          ))}
        </div>
      </section>
      {/* JSON-LD Structured Data for the Calculator */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "Meridian Liability Engine",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "description": "Instant, private statutory liability calculator for the EU Carbon Border Adjustment Mechanism (CBAM) 2026 mandate."
          }),
        }}
      />
    </main>
  );
}
