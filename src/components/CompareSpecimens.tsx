import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { X, Scale, Shuffle, ArrowRight, CheckCircle, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CompareSpecimensProps {
  comparedIds: string[];
  onRemove: (id: string) => void;
  onClear: () => void;
  setView: (view: string) => void;
  setSelectedProductId: (id: string | null) => void;
}

export const CompareSpecimens: React.FC<CompareSpecimensProps> = ({
  comparedIds,
  onRemove,
  onClear,
  setView,
  setSelectedProductId,
}) => {
  const { products, formatPrice } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Retrieve full product objects for selected IDs
  const comparedProducts = products.filter((p) => comparedIds.includes(p.id));

  if (comparedIds.length === 0) return null;

  const handleNavigateToProduct = (id: string) => {
    setSelectedProductId(id);
    setView('product');
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Floating Sticky Bar at the bottom of the viewport */}
      <div className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-45 bg-[#0a1120]/90 backdrop-blur-md border border-gold-accent/20 px-4 py-3 rounded-lg shadow-2xl flex flex-wrap items-center gap-4 max-w-[95%] sm:max-w-xl select-none">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-gold-accent animate-pulse" />
          <span className="font-serif text-[11px] sm:text-xs text-white uppercase tracking-wider font-semibold">
            Compare Specs ({comparedProducts.length}/3)
          </span>
        </div>

        {/* Thumbnail Avatars */}
        <div className="flex items-center gap-1.5 overflow-hidden">
          {comparedProducts.map((p) => (
            <div 
              key={p.id} 
              className="relative w-8 h-8 rounded border border-navy-light/40 overflow-hidden bg-navy-dark group"
            >
              <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
              <button
                onClick={() => onRemove(p.id)}
                className="absolute inset-0 bg-rose-950/80 hover:bg-rose-900/95 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3 text-rose-300" />
              </button>
            </div>
          ))}
          {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
            <div 
              key={i} 
              className="w-8 h-8 rounded border border-dashed border-navy-light/20 flex items-center justify-center text-[10px] font-mono text-silver/20"
            >
              +
            </div>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => setIsModalOpen(true)}
            disabled={comparedProducts.length < 1}
            className="px-3 py-1.5 text-[10px] font-serif tracking-widest bg-gradient-to-r from-gold-accent to-gold-hover text-midnight rounded-sm uppercase font-bold disabled:opacity-40 select-none cursor-pointer"
          >
            Compare Now
          </button>
          <button
            onClick={onClear}
            className="text-[10px] font-mono text-silver/40 hover:text-rose-400 py-1 px-1.5 uppercase transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Side-by-Side Comparison Full-Screen Overlay Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-55 overflow-y-auto bg-midnight/95 backdrop-blur-md px-4 sm:px-6 py-8"
          >
            <div className="max-w-6xl mx-auto space-y-8">
              
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-navy-light/20 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Scale className="w-5 h-5 text-gold-accent" />
                    <h3 className="font-serif text-lg sm:text-2xl text-white font-semibold uppercase tracking-wider">
                      Numismatic Specimen comparison dossier
                    </h3>
                  </div>
                  <p className="text-xs text-silver/50 font-mono">
                    Official side-by-side appraisal metrics for premium relic verification
                  </p>
                </div>
                
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 border border-navy-light/40 rounded bg-navy-dark text-silver hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Comparison Matrix Table */}
              <div className="overflow-x-auto rounded-lg border border-navy-light/35 bg-charcoal-dark/50">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-navy-dark/70 border-b border-navy-light/30">
                      <th className="p-4 font-mono text-xs text-gold-accent tracking-widest uppercase w-1/4">Metric Properties</th>
                      {comparedProducts.map((p) => (
                        <th key={p.id} className="p-4 w-1/4">
                          <div className="space-y-2">
                            <span className="text-[9px] font-mono text-gold-accent bg-gold-accent/10 px-2 py-0.5 rounded border border-gold-accent/10 uppercase">
                              {p.category}
                            </span>
                            <div className="font-serif font-bold text-sm sm:text-base text-white truncate max-w-[200px]" title={p.title}>
                              {p.title}
                            </div>
                            <div className="text-xs font-mono text-silver/55">{p.sku}</div>
                          </div>
                        </th>
                      ))}
                      {/* Empty state fillers */}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <th key={i} className="p-4 text-silver/20 font-mono text-xs text-center border-l border-navy-light/10">
                          Slot available for appraisal
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-light/15 font-mono text-xs">
                    
                    {/* Hero Preview row */}
                    <tr className="bg-navy-dark/20">
                      <td className="p-4 text-silver/50 font-serif font-semibold">Visual Specimen</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4">
                          <div className="aspect-square w-28 h-28 rounded-lg overflow-hidden border border-navy-light/45 bg-charcoal-dark shadow-md">
                            <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                          </div>
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    {/* Evaluations row */}
                    <tr>
                      <td className="p-4 text-silver/50 font-serif font-semibold">Specimen Value</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 font-serif text-base sm:text-lg text-gold-accent font-extrabold">
                          {formatPrice(p.price)}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    {/* Era Row */}
                    <tr>
                      <td className="p-4 text-silver/50 font-serif font-semibold">Epoch / Period</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 text-white font-medium">
                          {p.era}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    {/* Grade and Certification */}
                    <tr>
                      <td className="p-4 text-silver/50 font-serif font-semibold">Numismatic Grade</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 text-gold-accent font-bold">
                          {p.certification}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    {/* Condition */}
                    <tr>
                      <td className="p-4 text-silver/50 font-serif font-semibold">Conservation Quality</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 text-white">
                          {p.condition}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    {/* Material */}
                    <tr>
                      <td className="p-4 text-silver/50 font-serif font-semibold">Main Composition</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 text-white font-bold">
                          {p.material}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    {/* Weight & Dim */}
                    <tr>
                      <td className="p-4 text-silver/50 font-serif font-semibold">Certified Mass / Weight</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 text-white font-mono">
                          {p.weight}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="p-4 text-silver/50 font-serif font-semibold">Physical Dimensions</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 text-white font-mono">
                          {p.dimensions}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    {/* Availability */}
                    <tr>
                      <td className="p-4 text-silver/50 font-serif font-semibold">Vault Availability</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4">
                          <span className={`inline-flex items-center gap-1 text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                            p.availability === 'In Stock' 
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/25'
                              : 'bg-rose-950 text-rose-300 border border-rose-500/25'
                          }`}>
                            {p.availability === 'In Stock' ? (
                              <>
                                <CheckCircle className="w-3.5 h-3.5" />
                                Ready to Reserve
                              </>
                            ) : (
                              <>
                                <ShieldAlert className="w-3.5 h-3.5" />
                                {p.availability}
                              </>
                            )}
                          </span>
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    {/* Scholarly dossier preview */}
                    <tr>
                      <td className="p-4 text-silver/50 font-serif font-semibold">Scholarly Overview</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 text-silver/70 text-[11px] leading-relaxed max-w-[250px] align-top">
                          {p.description.slice(0, 140)}...
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                    {/* Navigations Column actions */}
                    <tr>
                      <td className="p-4 text-silver/50">Actions</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4">
                          <button
                            onClick={() => handleNavigateToProduct(p.id)}
                            className="inline-flex items-center gap-1 text-gold-accent hover:text-white uppercase tracking-wider font-semibold group focus:outline-none"
                          >
                            <span>Inspect Specimen</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </button>
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                        <td key={i} className="p-4 text-center border-l border-navy-light/10 text-silver/10">
                          -
                        </td>
                      ))}
                    </tr>

                  </tbody>
                </table>
              </div>

              {/* Informative Guidance */}
              <div className="bg-navy-dark/40 border border-navy-light/30 p-4 rounded-lg flex gap-3">
                <Shuffle className="w-5 h-5 text-gold-accent shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wide">
                    Legal & Valuation Disclaimer
                  </h4>
                  <p className="text-xs text-silver/75 leading-relaxed">
                    Evaluations represent public auctions database trends and in-house conservation appraisals. Metal alloys and weight calculations conform to non-destructive X-ray fluorescence analysis standards (NDXRF). Historical records hold standard global provenance credentials.
                  </p>
                </div>
              </div>

              {/* Footer Modal controls */}
              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 border border-navy-light text-xs font-serif tracking-widest text-silver hover:text-white uppercase transition-colors rounded-sm cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
