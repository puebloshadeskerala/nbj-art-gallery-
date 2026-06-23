import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck, Truck, Scale, HelpCircle as HelpIcon, FileText, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItemProps {
  question: string;
  answer: React.ReactNode;
  icon?: React.ReactNode;
}

const FAQAccordionItem: React.FC<FAQItemProps> = ({ question, answer, icon }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-navy-light/35 bg-charcoal-dark/40 rounded overflow-hidden transition-all duration-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 text-left text-white hover:bg-navy-dark/40 transition-colors select-none focus:outline-none"
      >
        <div className="flex items-center gap-3">
          {icon && <span className="text-gold-accent shrink-0">{icon}</span>}
          <span className="font-serif text-sm sm:text-base font-semibold uppercase tracking-wider">{question}</span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gold-accent shrink-0 transition-transform duration-200" />
        ) : (
          <ChevronDown className="w-5 h-5 text-silver/65 shrink-0 transition-transform duration-200" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <div className="p-5 border-t border-navy-light/15 text-xs sm:text-sm text-silver/80 leading-relaxed font-sans bg-midnight/30">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQView: React.FC = () => {
  const faqs = [
    {
      question: "How is the authenticity of each specimen verified?",
      icon: <ShieldCheck className="w-4 h-4 sm:w-5 h-5" />,
      answer: (
        <div className="space-y-2">
          <p>
            All antiquities, historic relics, and coins offered by NBJ Art Gallery undergo rigorous metallurgical and stylistic analysis before listing in our showcases. Our procedures include:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Non-Destructive X-Ray Fluorescence (NDXRF)</strong> to verify chemical metal alloy compositions.</li>
            <li><strong>Stereo-microscopic examinations</strong> for validation of natural patinas and crystal growths.</li>
            <li><strong>Historical Provenance Audits</strong> tracing chain-of-ownership logs through international collections, auction databases, and public catalog records.</li>
          </ul>
          <p>
            Every single item is sold with an official registered, serialized <strong>Certificate of Authenticity (COA)</strong> containing our registrar's lifetime guarantee of genuineness.
          </p>
        </div>
      )
    },
    {
      question: "What are your delivery protocols and armored logistics?",
      icon: <Truck className="w-4 h-4 sm:w-5 h-5" />,
      answer: (
        <div className="space-y-2">
          <p>
            Due to the rare, high-value nature of numismatic specimens, we employ specialized logistics:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Inert Packaging:</strong> Relics are double-capsulated in medical-grade polycarbonate shells filled with pressurized sterile argon gas to block atmospheric oxidation during flight cargo maneuvers.</li>
            <li><strong>Armored Carriers:</strong> Physical transit utilizes bonded, GPS-monitored armored carriers (such as Malca-Amit or Ferrari Logistics) with dual armed customs escorts.</li>
            <li><strong>Full Replacement Insurance:</strong> Every package carries high-value Lloyd's of London bullion cover underwritten for 100% of fair catalog replacement valuation.</li>
          </ul>
        </div>
      )
    },
    {
      question: "What is your return and preservation policy?",
      icon: <Scale className="w-4 h-4 sm:w-5 h-5" />,
      answer: (
        <p>
          We offer a secure, no-questions-asked 14-day preview period on all inventory items. If you are not fully satisfied, you may initiate a secure returned courier transit through our concierge desk. We ask that the specimen remain housed within its official registrar capsule and security seal sticker. Removing seals or subjecting items to non-certified test scratch assays will void the appraisal certification.
        </p>
      )
    },
    {
      question: "How can I arrange a private physical capsule viewing?",
      icon: <FileText className="w-4 h-4 sm:w-5 h-5" />,
      answer: (
        <p>
          Private in-person appraiser viewings can be organized for verified account holders. Viewings are conducted inside our secure depository salons in Downtown Dubai, UAE, or our affiliate bank vaults in Zurich and Geneva, Switzerland. To request private viewing permissions, kindly coordinate catalog allocations with our desk via the "Contact Us" portal.
        </p>
      )
    },
    {
      question: "Can I print a digital copy of the appraisal documents?",
      icon: <Info className="w-4 h-4 sm:w-5 h-5" />,
      answer: (
        <p>
          Certainly. For every item cataloged, our system provides a preview of the official Registrar Dossier or Certificate of Authenticity. Collectors may access high-resolution digital print views of the certificate by selecting "Request Official Digital COA Credentials" inside the specimen detail page. This generates printable registry deeds with official signature hashes and wax stamps.
        </p>
      )
    }
  ];

  return (
    <div className="bg-midnight min-h-[75vh] py-16 px-4 sm:px-6 lg:px-8 text-silver select-none">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-gold-accent uppercase bg-gold-accent/10 py-1 px-3 rounded border border-gold-accent/20 mb-3">
            <HelpIcon className="w-3.5 h-3.5" />
            Concierge Directives
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold uppercase tracking-wider">
            Sovereign Registrar FAQ
          </h2>
          <div className="w-16 h-1 bg-gold-accent mx-auto mt-2 mb-3" />
          <p className="text-xs font-mono text-silver/50 uppercase tracking-[0.2em]">
            Verified numismatic inquiries & collector stewardship rules
          </p>
        </div>

        {/* Detailed FAQ List Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQAccordionItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              icon={faq.icon}
            />
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="bg-navy-dark/30 border border-navy-light/20 p-6 rounded-lg text-center space-y-3">
          <h4 className="font-serif text-base text-white font-semibold uppercase tracking-wider">
            Have an unlisted query regarding a specific ancient hoard or private lot?
          </h4>
          <p className="text-xs text-silver/70 max-w-xl mx-auto leading-relaxed">
            Our private desk assistants offer 24/7 direct guidance on export clearances, legal preservation treaties, and customs exemptions.
          </p>
          <div className="pt-2">
            <span className="inline-block hover:brightness-110 active:scale-95 transition-all">
              <span className="px-4 py-2 border border-gold-accent text-gold-accent font-serif text-xs font-bold uppercase tracking-widest bg-gold-accent/5 rounded-sm">
                International Concierge Line: concierge@nbjartgallery.com
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
