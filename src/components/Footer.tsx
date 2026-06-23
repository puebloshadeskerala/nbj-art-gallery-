import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Award, ShieldCheck, Truck, Lock } from 'lucide-react';

interface FooterProps {
  setView: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setView }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-dark text-silver border-t border-navy-light/40 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Value Badges */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 mb-12 border-b border-navy-light/20">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-navy-light/40 rounded border border-gold-accent/20 text-gold-accent">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm tracking-widest text-[#f3f4f6] font-semibold uppercase">Authenticity Guaranteed</h4>
              <p className="text-xs text-silver/65 mt-1 leading-relaxed">Every coin & artifact carries an official written lifetime guarantee of authenticity.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-navy-light/40 rounded border border-gold-accent/20 text-gold-accent">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm tracking-widest text-[#f3f4f6] font-semibold uppercase">Expert Appraisal</h4>
              <p className="text-xs text-silver/65 mt-1 leading-relaxed">Appraised by recognized members of the International Association of Dealers (IADAA).</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-navy-light/40 rounded border border-gold-accent/20 text-gold-accent">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm tracking-widest text-[#f3f4f6] font-semibold uppercase">Global Insured Escrow</h4>
              <p className="text-xs text-silver/65 mt-1 leading-relaxed">Dispatched securely via premium DHL/FedEx couriers with full transit insurance cover.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-navy-light/40 rounded border border-gold-accent/20 text-gold-accent">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm tracking-widest text-[#f3f4f6] font-semibold uppercase">Secure Settlement</h4>
              <p className="text-xs text-silver/65 mt-1 leading-relaxed">Complete Stripe checkout compliance safeguarding user transaction encryption.</p>
            </div>
          </div>
        </div>

        {/* Informational Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12">
          
          {/* Brand/Slogan Column */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-white block">
                NBJ <span className="text-gold-accent font-light">Art Gallery</span>
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-medium text-silver/50 uppercase tracking-[0.2em]">
                NBJ Art Gallery Trading LLC
              </span>
            </div>
            <p className="text-sm font-serif italic text-silver/70">
              “The Art of Numismatics and Antiquities”
            </p>
            <p className="text-xs leading-relaxed text-silver/50">
              An international leader in ancient coins, Islamic gold numismatics, historical ceramics, and sacred antiquities. Dedicated to the preservation, scholarship, and collection of our shared global heritage.
            </p>
            
            {/* Payment & Authentication trust stamps */}
            <div className="pt-4">
              <p className="text-[10px] font-mono tracking-widest text-gold-accent uppercase mb-2">Recognized Certification Partners</p>
              <div className="flex flex-wrap gap-2.5 items-center">
                <span className="px-2.5 py-1 bg-navy-dark border border-navy-light/40 text-[9px] font-mono font-bold text-silver">NGC</span>
                <span className="px-2.5 py-1 bg-navy-dark border border-navy-light/40 text-[9px] font-mono font-bold text-silver">PCGS</span>
                <span className="px-2.5 py-1 bg-navy-dark border border-navy-light/40 text-[9px] font-mono font-bold text-silver">PMG</span>
                <span className="px-2.5 py-1 bg-navy-dark border border-navy-light/40 text-[9px] font-mono font-bold text-silver">IADAA MEMBER</span>
              </div>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-sm tracking-wider text-white font-bold mb-4 uppercase">Explore Portal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setView('home')} className="hover:text-gold-accent transition-colors">Home Page</button>
              </li>
              <li>
                <button onClick={() => setView('shop')} className="hover:text-gold-accent transition-colors">Art Gallery Shop</button>
              </li>
              <li>
                <button onClick={() => setView('about')} className="hover:text-gold-accent transition-colors">Our Story & Expertise</button>
              </li>
              <li>
                <button onClick={() => setView('faq')} className="hover:text-gold-accent transition-colors">Frequently Asked Questions (FAQ)</button>
              </li>
              <li>
                <button onClick={() => setView('contact')} className="hover:text-gold-accent transition-colors">Contact Us</button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-sm tracking-wider text-white font-bold mb-4 uppercase">Sovereign Desk</h4>
            <ul className="space-y-3.5 text-xs text-silver/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-accent shrink-0 mt-0.5" />
                <span>
                  NBJ Art Gallery LLC<br />
                  Sovereign House, Suite 402<br />
                  Downtown Dubai, UAE
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-accent shrink-0" />
                <span>+971 4 582 9180</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-accent shrink-0" />
                <span>concierge@nbjartgallery.com</span>
              </li>
              <li className="text-[11px] text-silver/50 mt-2">
                Business Hours: Mon - Fri: 09:00 - 18:00 (GST)<br />
                Weekend visits by private arrangement only.
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-sm tracking-wider text-white font-bold mb-4 uppercase">CONCIERGE CIRCLE</h4>
            <p className="text-xs text-silver/70 mb-4 leading-relaxed">
              Subscribe to receive catalog announcements of forthcoming ancient hoards, private catalog listings, and premium auction listings.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                placeholder="Collector Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white placeholder-silver/45 outline-none focus:border-gold-accent transition-colors"
                required
                id="footer-email-input"
              />
              <button
                type="submit"
                className="w-full bg-navy-light hover:bg-gold-accent text-silver hover:text-midnight font-serif text-xs font-semibold uppercase py-2.5 tracking-widest rounded-sm transition-all shadow border border-gold-accent/20"
                id="footer-email-submit"
              >
                REQUEST ENTRY
              </button>
            </form>
            
            {subscribed && (
              <p className="text-xs text-emerald-400 mt-2">
                Thank you. You have been added to the NBJ Private Circle list.
              </p>
            )}
          </div>
        </div>

        {/* Trademark and legal copyright */}
        <div className="border-t border-navy-light/20 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-silver/40">
          <p>© {currentYear} NBJ Art Gallery Trading LLC. All international rights reserved.</p>
          <div className="flex space-x-4 mt-2 sm:mt-0">
            <button onClick={() => setView('security-standards')} className="hover:text-silver cursor-pointer transition-colors focus:outline-none">Security Standards</button>
            <button onClick={() => setView('terms-of-stewardship')} className="hover:text-silver cursor-pointer transition-colors focus:outline-none">Terms of Stewardship</button>
            <button onClick={() => setView('privacy-treaty')} className="hover:text-silver cursor-pointer transition-colors focus:outline-none">Privacy Treaty</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
