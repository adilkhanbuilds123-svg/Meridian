import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="font-display font-bold tracking-tighter text-6xl md:text-8xl text-white mb-6">404</h1>
      <p className="text-white/60 text-lg md:text-xl max-w-md mx-auto mb-10">
        The statutory node or endpoint you are looking for does not exist or has been deprecated.
      </p>
      <Link 
        href="/"
        className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-white text-black hover:bg-white/90 active:scale-97 transition-all rounded-none font-bold"
      >
        <ArrowLeft className="w-4 h-4" />
        RETURN TO CALCULATOR
      </Link>
    </div>
  );
}
