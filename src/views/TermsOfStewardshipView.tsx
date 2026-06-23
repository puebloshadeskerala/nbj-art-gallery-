import React from 'react';
import { BookOpen, Scale, Award, Info, RefreshCw, FileText } from 'lucide-react';
import { motion } from 'motion/react';

export const TermsOfStewardshipView: React.FC = () => {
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
            <BookOpen className="w-3.5 h-3.5" />
            Heritage Charter
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold uppercase tracking-wider">
            Terms of Stewardship & Custody
          </h2>
          <div className="w-16 h-1 bg-gold-accent mx-auto mt-2 mb-3" />
          <p className="text-xs font-mono text-silver/50 uppercase tracking-[0.2em]">
            Legal terms governing physical guardianship, provenance ethics & collector agreements
          </p>
        </div>

        {/* Content Body */}
        <div className="bg-charcoal-dark/30 border border-navy-light/25 rounded-lg p-6 sm:p-10 space-y-8 text-sm leading-relaxed text-silver/80">
          
          {/* Section 1: Introduction */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-1.5 border-b border-navy-light/15">
              <span className="text-gold-accent text-lg">I.</span>
              <h3 className="font-serif text-base font-bold text-white uppercase tracking-wider">Historical Stewardship Covenant</h3>
            </div>
            <p>
              By acquiring a physical ancient coin, numismatic specimen, or antiquity from NBJ Art Gallery Trading LLC, the buyer acknowledges that they are entering into a covenant of legal and ethical physical guardianship. Every material specimen is a precious fragment of humanity's shared cultural record. Collectors are urged to treat and maintain each object with high curatorial respect to ensure its safety and chemical conservation for future generations.
            </p>
          </div>

          {/* Section 2: Lifetime Certificate & Pedigree */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-1.5 border-b border-navy-light/15">
              <span className="text-gold-accent text-lg">II.</span>
              <h3 className="font-serif text-base font-bold text-white uppercase tracking-wider">Lifetime Pedigree Guarantee</h3>
            </div>
            <p>
              Every material item is supplied with a registered, serialized Certificate of Authenticity (COA) containing detailed diagnostic weights, physical dimensions, and metallurgical analyses. This appraisal acts as a legal deed backing the authenticity of the specimen.
            </p>
            <p className="p-3.5 bg-navy-dark/45 border-l-2 border-gold-accent text-xs italic text-silver/70">
              “Our certificate carries a lifetime, un-expiring guarantee of authenticity and legal title. If any certified specimen is definitively proven counterfeit or stolen heritage by an accredited neutral numismatic tribunal, NBJ Art Gallery Trading LLC will refund 100% of the original settlement price.”
            </p>
          </div>

          {/* Section 3: Compliance & International Trade Treaty */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-1.5 border-b border-navy-light/15">
              <span className="text-gold-accent text-lg">III.</span>
              <h3 className="font-serif text-base font-bold text-white uppercase tracking-wider">Heritage Laws & UNESCO Compliance</h3>
            </div>
            <p>
              NBJ Art Gallery Trading LLC operates in strict conformity with United Nations treaties, local cultural laws, and the <strong>UNESCO 1970 Convention on the Means of Prohibiting and Preventing the Illicit Import, Export and Transfer of Ownership of Cultural Property</strong>.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>Ownership provenance maps are compiled diligently before any item is brought into current storage catalogues.</li>
              <li>We strictly refuse to handles hoards, coins, or artifacts lacking documented ownership records prior to the bilateral dates or originating from regions declared as conflict zones.</li>
              <li>Buyers are solely responsible for local import duties, customs compliance declarations, and any localized historical asset registration ordinances within their destination jurisdiction.</li>
            </ul>
          </div>

          {/* Section 4: Physical Preservation Controls */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-1.5 border-b border-navy-light/15">
              <span className="text-gold-accent text-lg">IV.</span>
              <h3 className="font-serif text-base font-bold text-white uppercase tracking-wider">Maintenance & Physical Assay Constraints</h3>
            </div>
            <p>
              Our specialists deliver ancient copper-alloys, silvers, and gold in premium neutral preservation capsules. Buyers are advised that opening capsules or treating coins with acidic, mechanical, or abrasive cleaning compounds voids the diagnostic certificate of authenticity and the grade appraisal values.
            </p>
          </div>

          {/* Section 5: Governing Jurisdictions */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-1.5 border-b border-navy-light/15">
              <span className="text-gold-accent text-lg">V.</span>
              <h3 className="font-serif text-base font-bold text-white uppercase tracking-wider">Legal Jurisdiction</h3>
            </div>
            <p>
              Any bilateral claims, disputes, or arbitrations relating to catalog appraisals, grade assessments, or historic origin claims shall undergo adjudication exclusively within the commercial chambers of the Dubai International Financial Centre (DIFC) in Dubai, United Arab Emirates, under UAE and universal trade laws.
            </p>
          </div>
        </div>

        {/* Closing Callout */}
        <div className="text-center font-mono text-[10px] text-silver/45 uppercase tracking-widest leading-relaxed">
          ❈ NBJ ARTIFACT CUSTODY DECREE • REVISED AND COVENANTED ON JUNE 21, 2026
        </div>
      </div>
    </motion.div>
  );
};
