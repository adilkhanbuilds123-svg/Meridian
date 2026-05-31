import { Calculator } from "@/components/Calculator";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CalculatorPage() {
  return (
    <div className="flex flex-col w-full relative">
      <Link 
        href="/" 
        className="inline-flex items-center text-[11px] uppercase tracking-widest font-semibold text-zinc-500 hover:text-white transition-colors mb-12 w-fit group"
      >
        <ArrowLeft className="w-4 h-4 mr-3 group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>

      <Calculator className="w-full max-w-7xl mx-auto" />
    </div>
  );
}
