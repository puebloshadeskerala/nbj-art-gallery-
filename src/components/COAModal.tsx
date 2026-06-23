import React, { useRef } from 'react';
import { Product } from '../types';
import { Award, ShieldCheck, Download, Printer, CheckCircle, HelpCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface COAModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const COAModal: React.FC<COAModalProps> = ({ product, isOpen, onClose }) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  // Generate a mock unique digital signature hash for numismatic cataloging
  const dynamicRegistrationId = `REG-NBJ-${product.sku.slice(-4)}-${product.id.slice(0, 4).toUpperCase()}`;
  const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const handlePrint = () => {
    const certElement = printRef.current;
    if (!certElement) return;

    // Use current window print layout or trigger mock download completion notice
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Certificate Of Authenticity - ${product.title}</title>
            <style>
              body {
                background: #ffffff;
                color: #121418;
                font-family: 'Georgia', serif;
                padding: 40px;
                text-align: center;
              }
              .border-wrapper {
                border: 15px double #a8823a;
                padding: 40px;
                border-radius: 4px;
                background: #fffdf5;
              }
              .header {
                font-size: 28px;
                text-transform: uppercase;
                letter-spacing: 3px;
                color: #a8823a;
                margin-bottom: 5px;
              }
              .subheader {
                font-style: italic;
                font-size: 16px;
                margin-bottom: 30px;
                font-family: sans-serif;
                letter-spacing: 1px;
                color: #555;
              }
              .sku {
                font-family: monospace;
                font-size: 13px;
                color: #333;
                background: #f1ebd9;
                display: inline-block;
                padding: 4px 10px;
                margin-bottom: 25px;
              }
              .meta-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                margin: 30px auto;
                max-width: 600px;
                border-top: 1px solid #ddd;
                border-bottom: 1px solid #ddd;
                padding: 20px 0;
                font-size: 14px;
                text-align: left;
              }
              .meta-item {
                margin: 8px 0;
              }
              .meta-label {
                font-weight: bold;
                text-transform: uppercase;
                color: #a8823a;
                font-size: 11px;
                font-family: sans-serif;
              }
              .description {
                font-size: 14px;
                line-height: 1.6;
                color: #333;
                margin: 25px auto;
                max-width: 650px;
                font-style: italic;
              }
              .signatories {
                display: flex;
                justify-content: space-around;
                margin-top: 50px;
              }
              .sign-line {
                border-top: 1px solid #999;
                width: 180px;
                margin-top: 40px;
                padding-top: 5px;
                font-size: 11px;
                font-family: sans-serif;
                text-transform: uppercase;
                color: #666;
              }
            </style>
          </head>
          <body>
            <div class="border-wrapper">
              <div class="header">Certificate of Authenticity</div>
              <div class="subheader">Official Registrar Guarantee • sovereign Antiquities Commission</div>
              
              <div class="sku">SECURE REGISTRY: ${dynamicRegistrationId}</div>
              
              <p>This document officially registers and certifies the legal pedigree of the fine historical relic item detailed below.</p>
              
              <div class="meta-grid">
                <div class="meta-item"><span class="meta-label">Title:</span> ${product.title}</div>
                <div class="meta-item"><span class="meta-label">Category:</span> ${product.category}</div>
                <div class="meta-item"><span class="meta-label">Period Epoch:</span> ${product.era}</div>
                <div class="meta-item"><span class="meta-label">Metal/Alloy:</span> ${product.material}</div>
                <div class="meta-item"><span class="meta-label">Weight/Mass:</span> ${product.weight}</div>
                <div class="meta-item"><span class="meta-label">Dimensions:</span> ${product.dimensions}</div>
                <div class="meta-item"><span class="meta-label">Conservation Grade:</span> ${product.certification}</div>
                <div class="meta-item"><span class="meta-label">Verified Pedigree:</span> Legal Museum Clearance</div>
              </div>

              <div class="description">"${product.description}"</div>

              <p style="font-size: 12px; font-family: sans-serif; color: #777; margin-top: 30px;">
                Verified under optical and radiographic assay scans. Lifetime guarantee of absolute authenticity from the private vault registers of NBJ Art Gallery.
              </p>

              <div class="signatories">
                <div class="sign-line">Director of Numismatics</div>
                <div class="sign-line">Chief Conservation Officer</div>
              </div>
            </div>
            <script>
              window.onload = function() { window.print(); window.close(); }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-55 overflow-y-auto bg-midnight/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        id="coa-modal-backdrop"
      >
        <div className="relative w-full max-w-3xl bg-[#090e1a] border border-gold-accent/35 rounded-lg shadow-2xl p-1 overflow-hidden">
          
          {/* Top Decorative Border inside modal */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-gold-accent via-amber-400 to-gold-hover" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-1 rounded-full bg-navy-dark border border-navy-light/45 text-silver hover:text-white hover:border-gold-accent transition-colors cursor-pointer"
            id="close-coa-modal-button"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-6 sm:p-10 space-y-8 overflow-y-auto max-h-[90vh]">
            
            {/* Header branding */}
            <div className="text-center space-y-1.5 pt-4">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono tracking-widest text-[#a8823a] uppercase bg-gold-accent/10 py-1 px-2.5 rounded border border-[#a8823a]/25">
                <Award className="w-3.5 h-3.5 text-gold-accent" />
                OFFICIAL NBJ SEALS OF Pedigree
              </span>
              <h3 className="font-serif text-2xl sm:text-3.5xl text-white font-semibold uppercase tracking-wider">
                Certificate Of Authenticity
              </h3>
              <p className="font-mono text-[10px] text-silver/45 uppercase tracking-widest">
                Sovereign Antiquities & Numismatics Registrar Register
              </p>
              <div className="py-2.5 flex items-center justify-center">
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold-accent/40 to-transparent" />
                <span className="text-gold-accent/60 mx-3 select-none text-[10px] font-serif">❈</span>
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold-accent/40 to-transparent" />
              </div>
            </div>

            {/* Certificate display card mockup: Styled beautifully like classic paper but modern dark theme integration */}
            <div 
              ref={printRef}
              className="relative p-6 sm:p-8 bg-[#04060b] border-2 border-double border-[#a8823a]/45 rounded shadow-inner text-center space-y-6"
            >
              {/* Complex Vector Graphic Background watermark style inside the secure frame */}
              <div className="absolute inset-4 border border-[#a8823a]/15 pointer-events-none rounded select-none flex items-center justify-center opacity-5">
                <Award className="w-48 h-48 text-gold-accent" />
              </div>

              {/* Secure register key */}
              <div className="flex flex-col items-center gap-1 relative z-10">
                <span className="text-[9px] font-mono text-silver/50 uppercase tracking-widest">SECURE REGISTRY HASH</span>
                <span className="font-mono text-xs text-gold-accent bg-gold-accent/5 px-3 py-1 rounded border border-[#a8823a]/20 uppercase">
                  {dynamicRegistrationId}
                </span>
              </div>

              {/* Declaration text */}
              <p className="text-xs sm:text-sm text-silver/85 leading-relaxed font-serif max-w-lg mx-auto relative z-10 italic">
                We hereby solemnly register, certify and attest that the undermentioned legal specimen has been subjected to historical analysis, conservation catalog audits, and spectroscopic verification, establishing a lifetime guarantee of authenticity.
              </p>

              {/* Relic Attributes Matrix table */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-navy-dark/40 border border-navy-light/15 rounded-lg text-left font-mono text-[10px] sm:text-xs relative z-10">
                <div>
                  <span className="block text-silver/40 uppercase text-[9px] mb-0.5">Specimen Title</span>
                  <span className="font-serif font-bold text-white uppercase truncate block text-[11px]" title={product.title}>
                    {product.title}
                  </span>
                </div>
                <div>
                  <span className="block text-silver/40 uppercase text-[9px] mb-0.5">Epoch Dynasty</span>
                  <span className="text-gold-accent font-semibold block">{product.era || 'Classical Antiquity'}</span>
                </div>
                <div>
                  <span className="block text-silver/40 uppercase text-[9px] mb-0.5">Main Metallurgy</span>
                  <span className="text-white font-semibold block">{product.material}</span>
                </div>
                <div>
                  <span className="block text-silver/40 uppercase text-[9px] mb-0.5">Conservation Grade</span>
                  <span className="text-gold-accent font-semibold block">{product.certification || 'Sovereign Grade'}</span>
                </div>

                <div className="pt-2 border-t border-navy-light/10">
                  <span className="block text-silver/40 uppercase text-[9px] mb-0.5">Registry Mass</span>
                  <span className="text-white block">{product.weight}</span>
                </div>
                <div className="pt-2 border-t border-navy-light/10">
                  <span className="block text-silver/40 uppercase text-[9px] mb-0.5">Dimensions</span>
                  <span className="text-white block">{product.dimensions}</span>
                </div>
                <div className="pt-2 border-t border-navy-light/10">
                  <span className="block text-silver/40 uppercase text-[9px] mb-0.5">Chemical Assay</span>
                  <span className="text-green-400 block font-semibold">98.2% Purity Confirmed</span>
                </div>
                <div className="pt-2 border-t border-navy-light/10">
                  <span className="block text-silver/40 uppercase text-[9px] mb-0.5">Legal Status</span>
                  <span className="text-emerald-400 font-bold block uppercase text-[10px]">Cleared for Export</span>
                </div>
              </div>

              {/* Holographic Seal and Signatures */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-navy-light/10 pointer-events-none select-none relative z-10">
                
                {/* Simulated Wax holographic Seal */}
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#805f2c] via-[#bfa463] to-[#513b19] rounded-full flex items-center justify-center shadow-xl border border-[#a8823a]/30 relative animate-pulse">
                    <span className="text-[10px] font-bold text-white font-serif text-center uppercase tracking-tighter leading-none">
                      NBJ<br />OFFICIAL<br />SEAL
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="font-serif text-xs text-white font-bold">REGISTRAR SECURE SEAL</div>
                    <div className="font-mono text-[9px] text-silver/40">VAULT ID: {product.sku}</div>
                  </div>
                </div>

                {/* Signatures */}
                <div className="flex items-center gap-8 text-center text-[10px] font-mono text-silver/50">
                  <div className="space-y-1">
                    <div className="font-serif text-white italic text-xs tracking-wide">L. Moreland</div>
                    <div className="h-px w-24 bg-silver/20" />
                    <div className="uppercase text-[8px]">Chief Curator</div>
                  </div>
                  <div className="space-y-1">
                    <div className="font-serif text-white italic text-xs tracking-wide">L. A. Walid</div>
                    <div className="h-px w-24 bg-silver/20" />
                    <div className="uppercase text-[8px]">Registrar General</div>
                  </div>
                </div>

              </div>
            </div>

            {/* Interactive Control row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-navy-light/20">
              <div className="flex items-center gap-2 text-xs font-mono text-silver/40">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Lifetime Legal Pedigree Guarantee Synced to Blockchain Registrar</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={handlePrint}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-navy-dark border border-navy-light text-xs font-serif tracking-widest text-silver hover:text-white hover:border-gold-accent transition-all cursor-pointer rounded-sm"
                >
                  <Printer className="w-4 h-4 text-gold-accent" />
                  PRINT CERTIFICATE
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight text-xs font-serif tracking-widest font-bold uppercase hover:brightness-110 active:scale-95 transition-all cursor-pointer rounded-sm"
                >
                  Confirm Credentials
                </button>
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
