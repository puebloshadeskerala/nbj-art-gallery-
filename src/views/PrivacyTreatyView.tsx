import React from 'react';
import { ShieldAlert, Key, EyeOff, Lock, CheckCircle, Info } from 'lucide-react';
import { motion } from 'motion/react';

export const PrivacyTreatyView: React.FC = () => {
  const treatyPoints = [
    {
      title: "Absolute Collection Anonymity & Discretion",
      description: "We recognize that ancient coins and royal antiquities are high-value private holdings. We maintain rigorous anonymity walls, safeguarding your identity, custody location, and acquisition details from public, digital, or commercial indexing.",
      icon: <EyeOff className="w-5 h-5 text-gold-accent" />
    },
    {
      title: "Zero Third-Party Commercialization",
      description: "Any financial details, digital logs, or collection catalogs associated with your profile are used strictly for legal transaction clearing. We will never sell, lease, barter, or distribute your collector records under any circumstances.",
      icon: <Lock className="w-5 h-5 text-gold-accent" />
    },
    {
      title: "Encrypted Transaction Channels",
      description: "Personal and physical coordinates entered during our armored logistics arrangements or checkout phases are cryptographically encrypted using TLS 1.3 standard keys and stored inside decentralized secure database networks.",
      icon: <Key className="w-5 h-5 text-gold-accent" />
    },
    {
      title: "Selective Exhibition Protocols",
      description: "Collectors who acquire specimens through our concierge can elect whether to publicly publish the acquisition pedigree inside the museum registration index. If marked as 'Private Depository', the item's current holder remains completely anonymous to all public registries.",
      icon: <ShieldAlert className="w-5 h-5 text-gold-accent" />
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-midnight min-h-[75vh] py-16 px-4 sm:px-6 lg:px-8 text-silver select-none"
    >
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Banner Section */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-gold-accent uppercase bg-gold-accent/10 py-1 px-3 rounded border border-gold-accent/20 mb-3">
            <EyeOff className="w-3.5 h-3.5" />
            Collector Confidentiality
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold uppercase tracking-wider">
            Sovereign Privacy Treaty
          </h2>
          <div className="w-16 h-1 bg-gold-accent mx-auto mt-2 mb-3" />
          <p className="text-xs font-mono text-silver/50 uppercase tracking-[0.2em] max-w-xl mx-auto leading-relaxed">
            Protecting high-value physical assets, transaction discretion, and owner anonymity across global boundaries.
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-navy-dark/15 border border-navy-light/20 p-6 rounded text-center text-xs sm:text-sm text-silver/70 leading-relaxed font-serif italic max-w-2xl mx-auto">
          “At NBJ Art Gallery Trading LLC, physical privacy is not merely a modern policy—it is a sovereign treaty of professional trust. For centuries, numismatists have traded in confidence to protect their hoards; we continue this sacred lineage with military-grade digital and physical safeguards.”
        </div>

        {/* Detailed Points */}
        <div className="space-y-6 pt-4">
          {treatyPoints.map((p, idx) => (
            <div 
              key={idx} 
              className="bg-charcoal-dark/40 border border-navy-light/30 rounded-lg p-6 sm:p-8 space-y-3 hover:border-gold-accent/25 transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-navy-dark border border-navy-light/40 rounded">
                  {p.icon}
                </div>
                <h3 className="font-serif text-sm sm:text-base text-white font-bold uppercase tracking-wider">
                  {p.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-silver/70 leading-relaxed font-sans pl-1">
                {p.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Stamp Section */}
        <div className="border-t border-navy-light/25 pt-8 text-center space-y-3">
          <p className="text-xs text-silver/50 leading-relaxed max-w-xl mx-auto">
            Our data servers comply fully with standard privacy acts worldwide (GDPR, ADGM, DIFC Data Protection Regulations). If you have further inquiries about physical vaults custody encryption or account self-deletion, contact our Privacy Ombudsman.
          </p>
          <span className="inline-block px-3 py-1 bg-[#10192e] border border-navy-light/40 rounded text-[9px] font-mono text-gold-accent tracking-widest uppercase">
            🛡️ CERTIFIED DATA IMMUTABILITY COMPLIANT
          </span>
        </div>
      </div>
    </motion.div>
  );
};
