import React, { useState } from 'react';
import { Award, ShieldCheck, MapPin, Search, Compass, BookOpen, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AboutView: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const teamMembers = [
    {
      name: 'Nadim B. Jamil',
      role: 'Founder & Principal Numismatist',
      bio: 'Over 35 years of experience evaluating early Islamic dinars and Hellenistic gold series. Accredited referee for international coinage arbitration.',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Dr. Clara Vance',
      role: 'Chief Antiquities Registrar',
      bio: 'Formerly of the Metropolitan Museum, Clara specializes in Greco-Roman terracotta, Levant bronze seals, and provenance verification.',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Hassan Al-Mansoori',
      role: 'Director of Middle Eastern Artifacts',
      bio: 'Acclaimed Islamic scholar. Hassan focuses on epigraphy conservation, early Umayyad/Abbasid mint patterns, and state museum relations.',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <div className="bg-midnight min-h-[75vh] py-16 px-4 sm:px-6 lg:px-8 text-silver select-none">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Banner Section */}
        <div className="text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold uppercase tracking-wider">Our Legacy & Stewardship</h2>
          <div className="w-16 h-1 bg-gold-accent mx-auto mt-2 mb-3" />
          <p className="text-xs font-mono text-silver/50 uppercase tracking-[0.2em]">Our Story & Expertise Since 1993</p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5 leading-relaxed text-sm text-silver/80">
            <h3 className="font-serif text-lg sm:text-xl text-white font-semibold uppercase tracking-wider">The Art of Numismatics & Antiquities</h3>
            <p>
              Founded in Dubai in the early 1990s, NBJ Art Gallery Trading LLC has grown to become one of the most prominent international dealerships specializing in ancient gold and silver coins, early Islamic coinage, epigraphic artifacts, and certified Mediterranean antiquities.
            </p>
            <p>
              Our operations are built on three fundamental pillars: unwavering scientific research, deep archaeological ethics, and lifelong integrity with our collectors. We cooperate closely with central ministries of heritage to ensure every listing cataloged in our gallery holds legal, documented ownership provenance.
            </p>
            <p>
              Whether you are an institutional curator seeking to expand a regional exhibition or a private collector looking for an investment-grade Roman Aureus or Athenian owl, our concierge provides private appraisals, scientific grading, and fully insured trans-shipping.
            </p>
          </div>
          <div className="relative group rounded overflow-hidden shadow-2xl border border-navy-light/40">
            <img 
              src="https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&w=1000&q=80" 
              alt="Ancient coins examination" 
              className="w-full object-cover h-[400px] brightness-75 group-hover:brightness-50 duration-700 transition-all scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent flex items-end p-6">
              <span className="font-serif text-sm text-gold-accent tracking-widest uppercase">NBJ Conservation Laboratory, Dubai Office</span>
            </div>
          </div>
        </div>

        {/* Expertise Columns */}
        <div className="bg-navy-dark/15 border border-navy-light/20 p-8 sm:p-10 rounded-lg space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <h3 className="font-serif text-lg sm:text-xl text-white font-bold uppercase tracking-widest font-serif text-white uppercase tracking-wider">Our Domain Expertise</h3>
            <p className="text-xs text-silver/50 font-mono uppercase tracking-widest">Scientific specialization areas</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-5 bg-charcoal-dark border border-navy-light/30 rounded shadow-md space-y-2.5">
              <span className="text-2xl text-gold-accent block">🏺</span>
              <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase">Antiquities</h4>
              <p className="text-xs text-silver/60 leading-relaxed">Greco-Roman terracotta vase paintwork, Byzantine metal reliquaries, and Egyptian scarab seals verified using TL thermal laboratories.</p>
            </div>

            <div className="p-5 bg-charcoal-dark border border-navy-light/30 rounded shadow-md space-y-2.5">
              <span className="text-2xl text-gold-accent block">🪙</span>
              <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase">Ancient Coins</h4>
              <p className="text-xs text-silver/60 leading-relaxed">Silver tetradrachms under Alexander the Great, Roman Republican issues, and high-relief imperial gold Aureii certified via NGC.</p>
            </div>

            <div className="p-5 bg-charcoal-dark border border-navy-light/30 rounded shadow-md space-y-2.5">
              <span className="text-2xl text-gold-accent block">🕌</span>
              <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase">Islamic Coins</h4>
              <p className="text-xs text-silver/60 leading-relaxed">Umayyad post-reform epigraphic gold dinars, early Abbasid silver dirhams, and Ottoman commemorative palace trade medals.</p>
            </div>

            <div className="p-5 bg-charcoal-dark border border-navy-light/30 rounded shadow-md space-y-2.5">
              <span className="text-2xl text-gold-accent block">📜</span>
              <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase">Historical Artifacts</h4>
              <p className="text-xs text-silver/60 leading-relaxed">Hematite and lapis lazuli cylinder seals detailing Mesopotamian cuneiform, Byzantine processional pectoral brass crosses.</p>
            </div>
          </div>
        </div>

        {/* Expert Board Section */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <h3 className="font-serif text-lg sm:text-xl text-white font-bold uppercase tracking-widest">Specialist Council & Team</h3>
            <p className="text-xs text-[#c5a880] font-mono uppercase tracking-widest">Consulting officers & appraisers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((team, index) => (
              <div 
                key={index} 
                className="bg-charcoal-dark border border-navy-light/35 rounded overflow-hidden shadow-lg hover:border-gold-accent/40 transition-colors"
              >
                <img 
                  src={team.img} 
                  alt={team.name} 
                  className="w-full h-64 object-cover filter grayscale contrast-125 hover:grayscale-0 duration-500 transition-all"
                />
                <div className="p-5 space-y-2">
                  <h4 className="font-serif text-base text-white font-bold tracking-wide">{team.name}</h4>
                  <p className="text-[10px] font-mono text-gold-accent font-semibold tracking-wider uppercase">{team.role}</p>
                  <p className="text-xs text-silver/65 leading-relaxed pt-1">{team.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Memberships & Certification Trust Section */}
        <div className="border border-navy-light/25 rounded-md p-6 sm:p-8 bg-charcoal-dark/70 text-center space-y-5">
          <div className="flex justify-center items-center gap-2 text-gold-accent">
            <Award className="w-6 h-6 shrink-0" />
            <span className="font-serif text-sm sm:text-base tracking-widest uppercase font-bold text-white">LIFETIME COMPLIANCE & LEGAL CLEARANCES</span>
          </div>
          <p className="text-xs text-silver/70 max-w-2xl mx-auto leading-relaxed">
            NBJ Art Gallery LLC operates in strict compliance with the UNESCO convention of 1970 on the means of prohibiting and preventing the illicit import, export, and transfer of ownership of cultural property. We are members of the International Association of Dealers in Ancient Art (IADAA) and NGC Authorized Dealers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-silver/40 font-mono text-xs pt-1.5 font-bold">
            <span className="bg-navy-dark px-3 py-1.5 rounded border border-navy-light/30">NGC MEMBER #849</span>
            <span className="bg-navy-dark px-3 py-1.5 rounded border border-navy-light/30">PMG CORRESPONDENT</span>
            <span className="bg-navy-dark px-3 py-1.5 rounded border border-navy-light/30">PCGS REGISTERED #3102</span>
            <span className="bg-navy-dark px-3 py-1.5 rounded border border-navy-light/30">IADAA ACCREDITED</span>
          </div>
        </div>

        {/* Gallery Showroom Photos */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="font-serif text-base text-white font-bold tracking-widest uppercase">The Dubai Chamber & Showrooms</h3>
            <p className="text-[11px] font-mono text-silver/40 mt-1 uppercase">Visits by prior arrangement only</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div 
                key={i} 
                className="col-span-1 rounded overflow-hidden aspect-[4/3] border border-navy-light/2 dz-item relative group cursor-zoom-in"
                onClick={() => setSelectedImage(img)}
              >
                <img 
                  src={img} 
                  alt={`Showroom chamber ${i}`} 
                  className="w-full h-full object-cover group-hover:scale-110 duration-700 transition-all brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 duration-500 transition-all flex items-end p-4">
                  <span className="text-[9px] font-mono text-gold-accent uppercase select-none">Exhibition Case Study</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Showroom Interactive Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-4 right-4 text-white hover:text-gold-accent transition-colors p-3 bg-midnight/60 rounded-full border border-navy-light/30"
              id="close-showroom-lightbox"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative max-w-4xl w-full flex flex-col items-center space-y-4">
              <img 
                src={selectedImage} 
                alt="Showroom High Definition inspection study" 
                className="max-h-[75vh] max-w-full object-contain rounded border border-navy-light/20 shadow-2xl"
              />
              <div className="bg-[#0a1120]/90 border border-gold-accent/20 px-6 py-4 rounded text-center max-w-xl space-y-2">
                <div className="flex justify-center items-center gap-1.5 text-gold-accent text-xs font-mono uppercase">
                  <Sparkles className="w-4 h-4" />
                  Dossier Photographic Inspection
                </div>
                <h4 className="font-serif text-white font-bold tracking-wide uppercase text-sm">Dubai Chamber Showcase Storage</h4>
                <p className="text-xs text-silver/70 leading-relaxed font-sans mt-1">
                  High definition optical study remains available. Private physical consultation & viewing requests can be coordinated directly with our board.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
