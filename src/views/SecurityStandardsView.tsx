import React from 'react';
import { ShieldCheck, Lock, Eye, RefreshCw, Layers, Cpu, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const SecurityStandardsView: React.FC = () => {
  const standards = [
    {
      title: "Scientific Authentication & Verification Protocols",
      description: "Each specimen under our care is subjected to absolute chemical and structural scrutiny. We utilize state-of-the-art non-destructive methods to affirm genuine antiquity.",
      details: [
        "X-Ray Fluorescence Analysis (NDXRF) to determine accurate metal alloy purity.",
        "Stereo-microscopic inspection of natural crystallization patterns and ancient patination.",
        "Thermo-luminescence (TL) assay verification for terrestrial ceramics and terracotta items.",
        "Lifelong legal pedigree and registration in international collectors' databases."
      ],
      icon: <Cpu className="w-5 h-5 text-gold-accent" />
    },
    {
      title: "Vault Depository and Custody Escrow",
      description: "All physical items in current inventory are secured in specialized, high-security bonded vaults in Basel, Geneva, and Downtown Dubai. Our storage centers uphold pristine ambient configurations.",
      details: [
        "Pristine climate control (constant 18°C temperature with relative humidity of 35-40%).",
        "Sovereign-grade vaulting with multi-tier biometric access locks.",
        "Argon-gas atmosphere packaging capsules preventing metal oxidation.",
        "Underwritten vaulting protocols compliant with security classifications Level 5."
      ],
      icon: <Lock className="w-5 h-5 text-gold-accent" />
    },
    {
      title: "Insured Transit and Armored Escort",
      description: "Delivery of multi-millennial antiquities is never entrusted to uncertified parcel networks. We coordinate logistics only through certified, state-approved security fleets.",
      details: [
        "Transit handled exclusively via Malca-Amit, Ferrari Express, or specialized Brinks transport.",
        "Dual-armed security escorts assigned to all customs port check-points.",
        "Full replacement insurance contract underwritten by Lloyd's of London bullion syndicate.",
        "GPS trace telemetry and encrypted delivery validation logs."
      ],
      icon: <ShieldCheck className="w-5 h-5 text-gold-accent" />
    },
    {
      title: "Transaction Security & Blockchain Registry",
      description: "We safeguard financial settlements with industry-leading encryption and cryptographic provenance tracking, securing both acquisition funds and title records.",
      details: [
        "Stripe PCI-DSS Level 1 payment gateways for secure asset settlement.",
        "256-bit TLS host-to-host cryptographic channel encryptions.",
        "Cryptographic ledger metadata mapping the Certificate of Authenticity hash.",
        "Comprehensive Anti-Money Laundering (AML) and Counter-Terrorism Financing vetting."
      ],
      icon: <Layers className="w-5 h-5 text-gold-accent" />
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-midnight min-h-[75vh] py-16 px-4 sm:px-6 lg:px-8 text-silver select-none"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Banner Section */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-gold-accent uppercase bg-gold-accent/10 py-1 px-3 rounded border border-gold-accent/20 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Vetted Heritage Safeguards
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold uppercase tracking-wider">
            Sovereign Security Standards
          </h2>
          <div className="w-16 h-1 bg-gold-accent mx-auto mt-2 mb-3" />
          <p className="text-xs font-mono text-silver/50 uppercase tracking-[0.2em] max-w-xl mx-auto leading-relaxed">
            Preserving and defending the material history of civilization through advanced authentication and tactical custody logistics.
          </p>
        </div>

        {/* Detailed Guidelines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
          {standards.map((std, idx) => (
            <div 
              key={idx} 
              className="bg-charcoal-dark/40 border border-navy-light/30 rounded-lg p-6 space-y-4 hover:border-gold-accent/35 transition-colors duration-300"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-navy-dark border border-navy-light/40 rounded">
                  {std.icon}
                </div>
                <h3 className="font-serif text-base text-white font-bold uppercase tracking-wider">
                  {std.title}
                </h3>
              </div>
              <p className="text-xs text-silver/70 leading-relaxed font-sans">
                {std.description}
              </p>
              <div className="pt-2 border-t border-navy-light/15 space-y-1.5">
                {std.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex gap-2 items-start text-xs text-silver/60">
                    <CheckCircle className="w-3.5 h-3.5 text-gold-accent shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footnote Seal */}
        <div className="bg-navy-dark/20 border border-navy-light/15 p-6 rounded text-center max-w-2xl mx-auto space-y-2">
          <span className="text-2xl">🔒</span>
          <h4 className="font-serif text-sm font-semibold text-white uppercase tracking-widest">
            Certified Registry of Authority
          </h4>
          <p className="text-[11px] text-silver/50 uppercase tracking-widest leading-relaxed">
            Approved by the NBJ board of Numismatics & International Antiquities Vetting Syndicate. Underwritten by LLoyds standard classification treaty.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
