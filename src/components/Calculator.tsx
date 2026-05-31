"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { calculateLiability, SECTORS, CONSTANTS } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import { RollingNumber } from "./RollingNumber";
import { Logo } from "./Logo";
import Link from "next/link";

interface CalculatorProps {
  initialSectorId?: string;
  className?: string;
}

export function Calculator({ initialSectorId, className }: CalculatorProps) {
  const [sectorId, setSectorId] = useState<string>(initialSectorId || "7206");
  const [mass, setMass] = useState<number | "">("");
  const [isExporting, setIsExporting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [euaPrice, setEuaPrice] = useState<number>(CONSTANTS.eua_price_eur);
  const [isLivePrice, setIsLivePrice] = useState<boolean>(false);
  
  useEffect(() => {
    async function fetchLivePrice() {
      try {
        const url = 'https://api.allorigins.win/get?url=' + encodeURIComponent('https://markets.businessinsider.com/commodities/co2-emissionsrechte');
        const res = await fetch(url);
        const data = await res.json();
        const html = data.contents;
        const match = html.match(/class="price-section__current-value">([^<]+)</i);
        if (match) {
          const priceStr = match[1].trim().replace(',', '.');
          const price = parseFloat(priceStr);
          if (!isNaN(price) && price > 0) {
            setEuaPrice(price);
            setIsLivePrice(true);
          }
        }
      } catch (e) {
        // Silently ignore fetch errors (like AdBlockers blocking the proxy) 
        // to prevent Next.js Dev Overlay from popping up. The UI gracefully 
        // falls back to the Static price anyway.
      }
    }
    fetchLivePrice();
  }, []);

  const prefersReduced = useReducedMotion();

  const numericMass = mass === "" ? 0 : mass;
  const hasInput = numericMass > 0;
  const liability = calculateLiability(numericMass, sectorId, euaPrice);
  const sector = SECTORS[sectorId];

  const handlePreview = () => {
    setShowPreview(true);
  };

  const handleDownloadPDF = async () => {
    setIsExporting(true);
    
    try {
      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');
      const element = document.getElementById('pdf-report-container');
      
      if (element) {
        // Clone the element to render it properly on screen without disrupting the UI
        const clone = element.cloneNode(true) as HTMLElement;
        clone.classList.remove('hidden');
        clone.classList.add('print:block');
        clone.style.position = 'fixed';
        clone.style.top = '0px';
        clone.style.left = '0px';
        clone.style.zIndex = '-9999';
        clone.style.backgroundColor = '#ffffff';
        clone.style.color = '#000000';
        clone.style.width = '800px';
        clone.style.padding = '48px';
        clone.style.display = 'block';
        
        document.body.appendChild(clone);
        
        // Wait for styles to apply
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const canvas = await html2canvas(clone, { 
          scale: 2, 
          useCORS: true,
          logging: false,
          windowWidth: 800,
          windowHeight: clone.scrollHeight
        });
        
        document.body.removeChild(clone);
        
        const imgData = canvas.toDataURL('image/jpeg', 1.0);
        
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`CBAM_Liability_Report_${sectorId}.pdf`);
      }
    } catch (error) {
      console.error("PDF generation failed", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main className={`flex flex-col w-full max-w-5xl mx-auto ${className || ''}`}>
      
      {/* Header */}
      <header className="flex items-center justify-between mb-10 print-hidden">
        <Link href="/" className="inline-flex items-center gap-2 text-xs text-white/60 hover:text-white transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded">
          ← Back
        </Link>
        <Logo />
      </header>

      {/* Calculator Chassis */}
      <article className="bg-black shadow-2xl grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] border border-white/10 rounded-xl overflow-hidden print-break-inside-avoid">
        
        {/* Left: Inputs */}
        <section className="p-4 md:p-6 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/10 print-hidden">
          
          {/* Sector Selector */}
          <div className="mb-10">
            <label className="block text-xs font-bold uppercase tracking-widest text-white/60 mb-4" id="sector-label">Sector</label>
            <div className="flex flex-col gap-0.5" role="radiogroup" aria-labelledby="sector-label">
              {Object.entries(SECTORS).map(([id, s]) => (
                <button
                  key={id}
                  role="radio"
                  aria-checked={sectorId === id}
                  onClick={() => setSectorId(id)}
                  className={`
                    relative px-4 py-3 text-left rounded-md flex items-center justify-between transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white
                    ${sectorId === id 
                      ? "bg-white/10 text-white" 
                      : "text-white/60 hover:text-white/80 hover:bg-white/[0.03]"}
                  `}
                  suppressHydrationWarning
                >
                  <span className="text-sm font-medium">{s.name}</span>
                  <span className="font-mono text-[10px] text-white/50">{id}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Volume Input */}
          <div>
            <label htmlFor="mass-input" className="block text-xs font-bold uppercase tracking-widest text-white/60 mb-3">Import Volume (Tonnes)</label>
            <input 
              id="mass-input"
              type="number" 
              min="0"
              value={mass}
              onChange={(e) => setMass(e.target.value === "" ? "" : Number(e.target.value))}
              placeholder="0"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-5 py-4 text-[clamp(2rem,5vw,2.5rem)] font-mono font-medium focus:outline-none focus:border-white/40 focus-visible:ring-2 focus-visible:ring-white placeholder:text-white/30 text-white transition-colors"
              suppressHydrationWarning
            />
            
            <AnimatePresence>
              {hasInput && numericMass < 50 && (
                <motion.p 
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  className="text-xs text-white/60 mt-3"
                >
                  <strong className="text-white">Exemption:</strong> Below the 50t reporting threshold.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Right: Output */}
        <section className="p-4 md:p-6 lg:p-10 flex flex-col justify-between">
          
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/60 mb-3">Total Liability</div>
            <div className={`text-5xl font-semibold tracking-tight mb-8 ${hasInput ? "text-white" : "text-white/30"}`}>
              €{hasInput ? <RollingNumber value={liability} /> : "0.00"}
            </div>
            
            <AnimatePresence>
              {hasInput && (
                <motion.div 
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  className="space-y-3 text-xs font-mono border-t border-white/10 pt-6"
                >
                  <div className="flex justify-between text-white/60">
                    <span>Combined EF</span>
                    <span className="text-white">{sector?.direct_ef + sector?.indirect_ef}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Total Reportable</span>
                    <span className="text-white">{((sector?.direct_ef + sector?.indirect_ef) * numericMass).toLocaleString("en-US", { maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-white/60 items-center">
                    <span className="flex items-center gap-1.5">
                      EUA Price
                      {isLivePrice ? (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] tracking-wider uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-white/10 text-white/50 text-[10px] tracking-wider uppercase">
                          Static
                        </span>
                      )}
                    </span>
                    <span className="text-white">€{euaPrice}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Phase-in</span>
                    <span className="text-white">{CONSTANTS.markup_2026}x</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CTA */}
          <div className="grid grid-cols-2 gap-4 mt-8 print-hidden">
            <button 
              onClick={handlePreview}
              disabled={!hasInput}
              className="w-full bg-white/10 border border-white/20 text-white py-4 text-sm font-bold rounded-lg hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-all disabled:opacity-15 disabled:cursor-not-allowed flex justify-center items-center"
              suppressHydrationWarning
            >
              Preview
            </button>
            <button 
              onClick={handleDownloadPDF}
              disabled={!hasInput || isExporting}
              className="w-full bg-white text-black py-4 text-sm font-bold rounded-lg hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-all disabled:opacity-15 disabled:cursor-not-allowed flex justify-between items-center px-6"
              suppressHydrationWarning
            >
              <span>{isExporting ? "Processing..." : "Download PDF"}</span>
              {isExporting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full"
                />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
            </button>
          </div>
        </section>
      </article>

      {/* Print Report Container (Hidden on screen but used for PDF Generation) */}
      <div id="pdf-report-container" className="hidden print:block w-full bg-white text-black p-12">
        <div className="flex items-end justify-between pb-4 mb-8 mt-4" style={{ borderBottom: '2px solid #000000' }}>
          <h1 className="text-2xl font-bold uppercase tracking-tight">CBAM Liability Audit</h1>
          <span className="text-sm font-mono" style={{ color: '#666666' }}>2026 Reporting Year</span>
        </div>
        
        <div className="grid grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: '#666666' }}>Sector / CN Group</h2>
            <p className="text-2xl font-semibold mb-1">{sector?.name}</p>
            <p className="text-sm font-mono" style={{ color: '#888888' }}>ID: {sectorId}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: '#666666' }}>Import Volume</h2>
            <p className="text-2xl font-mono font-medium">{numericMass.toLocaleString()} Tonnes</p>
          </div>
        </div>

        <h2 className="text-lg font-bold mb-4">Formula Breakdown</h2>
        <div className="p-6 font-mono text-sm space-y-4 mb-12" style={{ border: '1px solid #000000' }}>
          <div className="flex justify-between items-center pb-2" style={{ borderBottom: '1px solid #cccccc' }}>
            <span>Direct Emissions Factor</span>
            <span>{sector?.direct_ef} tCO₂e/t</span>
          </div>
          <div className="flex justify-between items-center pb-2" style={{ borderBottom: '1px solid #cccccc' }}>
            <span>Indirect Emissions Factor</span>
            <span>+ {sector?.indirect_ef} tCO₂e/t</span>
          </div>
          <div className="flex justify-between items-center pb-2 font-bold" style={{ borderBottom: '1px solid #cccccc' }}>
            <span>Combined EF</span>
            <span>= {(sector?.direct_ef + sector?.indirect_ef).toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pb-2" style={{ borderBottom: '1px solid #cccccc' }}>
            <span>Import Volume</span>
            <span>× {numericMass.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pb-2 font-bold" style={{ borderBottom: '1px solid #cccccc' }}>
            <span>Total Reportable Emissions</span>
            <span>= {((sector?.direct_ef + sector?.indirect_ef) * numericMass).toLocaleString("en-US", { maximumFractionDigits: 2 })} tCO₂e</span>
          </div>
          <div className="flex justify-between items-center pb-2" style={{ borderBottom: '1px solid #cccccc' }}>
            <span>EUA {isLivePrice ? "Live Market" : "Statutory"} Price</span>
            <span>× €{euaPrice}</span>
          </div>
          <div className="flex justify-between items-center pb-2" style={{ borderBottom: '1px solid #cccccc' }}>
            <span>2026 Phase-in Multiplier</span>
            <span>× {CONSTANTS.markup_2026}</span>
          </div>
        </div>

        <div className="flex justify-between items-end pt-6" style={{ borderTop: '2px solid #000000' }}>
          <h2 className="text-2xl font-bold">Total Estimated Liability</h2>
          <div className="text-5xl font-bold">
            €{liability.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* Interactive Preview Modal */}
      <AnimatePresence>
        {showPreview && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-8 overflow-y-auto"
            onClick={() => setShowPreview(false)}
          >
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-black w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden my-auto relative"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center p-6 border-b border-black/10 bg-gray-50">
                <h3 className="font-bold text-lg">Report Preview</h3>
                <button 
                  onClick={() => setShowPreview(false)}
                  className="text-black/50 hover:text-black transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body (Visual replica of PDF) */}
              <div className="p-8 md:p-12 overflow-y-auto max-h-[60vh]">
                <div className="flex items-end justify-between pb-4 mb-8 mt-4 border-b-2 border-black">
                  <h1 className="text-xl md:text-2xl font-bold uppercase tracking-tight">CBAM Liability Audit</h1>
                  <span className="text-sm font-mono text-gray-500">2026 Reporting Year</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-widest mb-2 text-gray-500">Sector / CN Group</h2>
                    <p className="text-xl md:text-2xl font-semibold mb-1">{sector?.name}</p>
                    <p className="text-xs font-mono text-gray-400">ID: {sectorId}</p>
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-widest mb-2 text-gray-500">Import Volume</h2>
                    <p className="text-xl md:text-2xl font-mono font-medium">{numericMass.toLocaleString()} Tonnes</p>
                  </div>
                </div>

                <h2 className="text-base font-bold mb-4">Formula Breakdown</h2>
                <div className="p-4 md:p-6 font-mono text-xs md:text-sm space-y-4 mb-12 border border-black rounded-lg bg-gray-50">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-300">
                    <span>Direct Emissions</span>
                    <span>{sector?.direct_ef}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-300">
                    <span>Indirect Emissions</span>
                    <span>+ {sector?.indirect_ef}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 font-bold border-b border-gray-300">
                    <span>Combined EF</span>
                    <span>= {(sector?.direct_ef + sector?.indirect_ef).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-300">
                    <span>Import Volume</span>
                    <span>× {numericMass.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 font-bold border-b border-gray-300">
                    <span>Reportable Emissions</span>
                    <span>= {((sector?.direct_ef + sector?.indirect_ef) * numericMass).toLocaleString("en-US", { maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-300">
                    <span>EUA Price</span>
                    <span>× €{euaPrice}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-300">
                    <span>Phase-in Multiplier</span>
                    <span>× {CONSTANTS.markup_2026}</span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-end pt-6 border-t-2 border-black">
                  <h2 className="text-xl font-bold mb-2 md:mb-0">Estimated Liability</h2>
                  <div className="text-4xl md:text-5xl font-bold text-black">
                    €{liability.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-4 p-6 border-t border-black/10 bg-gray-50">
                <button 
                  onClick={() => setShowPreview(false)}
                  className="px-6 py-3 rounded-lg text-sm font-bold text-gray-600 hover:text-black hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setShowPreview(false);
                    handleDownloadPDF();
                  }}
                  className="bg-black text-white px-8 py-3 rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors shadow-lg flex items-center gap-2"
                >
                  Download PDF <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
