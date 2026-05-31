import { SECTORS } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";

export function generateStaticParams() {
  return Object.keys(SECTORS).map((id) => ({
    id: id,
  }));
}

export default function CnCodePage({ params }: { params: { id: string } }) {
  const { id } = params;
  const sector = SECTORS[id];

  if (!sector) {
    notFound();
  }

  return (
    <main className="flex flex-col w-full max-w-4xl mx-auto">
      
      {/* Header */}
      <header className="flex items-center justify-between mb-12">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs text-white/50 hover:text-white transition-colors font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Directory
        </Link>
        <Logo />
      </header>

      {/* Title */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-sm text-white/60">CN {id}</span>
          <span className="w-1 h-1 rounded-full bg-green-400"></span>
        </div>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
          {sector.name}
        </h1>
      </section>

      {/* Description */}
      <p className="text-base text-white/60 leading-relaxed max-w-2xl mb-12">
        Emissions factors for {sector.name.toLowerCase()} under the EU CBAM 2026 transitional mandate.
      </p>

      {/* Data Table */}
      <article className="border border-white/10 rounded-xl overflow-hidden mb-12">
        <dl className="grid grid-cols-2">
          <div className="p-8 border-r border-white/10 flex flex-col">
            <dt className="text-xs font-bold uppercase tracking-widest text-white/60 mb-6">Direct EF</dt>
            <dd className="flex items-baseline gap-3 mt-auto">
              <span className="text-5xl font-semibold tracking-tight text-white">{sector.direct_ef}</span>
              <span className="text-xs text-white/50 font-mono">tCO₂e/t</span>
            </dd>
          </div>
          <div className="p-8 flex flex-col">
            <dt className="text-xs font-bold uppercase tracking-widest text-white/60 mb-6">Indirect EF</dt>
            <dd className="flex items-baseline gap-3 mt-auto">
              <span className="text-5xl font-semibold tracking-tight text-white">{sector.indirect_ef}</span>
              <span className="text-xs text-white/50 font-mono">tCO₂e/t</span>
            </dd>
          </div>
        </dl>
        <dl className="border-t border-white/10 p-8">
          <dt className="text-xs font-bold uppercase tracking-widest text-white/60 mb-6">Combined EF</dt>
          <dd className="flex items-baseline gap-3">
            <span className="text-5xl font-semibold tracking-tight text-white">{sector.direct_ef + sector.indirect_ef}</span>
            <span className="text-xs text-white/50 font-mono">tCO₂e/t</span>
          </dd>
        </dl>
      </article>

      {/* CTA */}
      <footer className="flex items-center justify-between pt-8 border-t border-white/10">
        <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest">
          /cn-code/{id} · static
        </span>
        <Link 
          href="/calculator"
          className="bg-white text-black px-6 py-3 rounded-lg text-sm font-bold hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-all flex items-center gap-2"
        >
          Compute Liability <ArrowRight className="w-4 h-4" />
        </Link>
      </footer>
    </main>
  );
}
