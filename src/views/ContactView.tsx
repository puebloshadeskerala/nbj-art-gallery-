import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, AlertCircle, Check } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMobile, setFormMobile] = useState('');
  const [formSubject, setFormSubject] = useState('Ancient Coin Appraisal');
  const [formMsg, setFormMsg] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMobile || !formMsg) {
      setFeedback('Please fill in all required query fields.');
      return;
    }

    setSubmitted(true);
    setFeedback('Thank you. Your consultation dispatch has been securely compiled. An NBJ representative will respond within 4 business hours.');
    
    // Clear
    setFormName('');
    setFormEmail('');
    setFormMobile('');
    setFormMsg('');
    
    setTimeout(() => {
      setSubmitted(false);
      setFeedback(null);
    }, 8000);
  };

  return (
    <div className="bg-midnight min-h-[75vh] py-16 px-4 sm:px-6 lg:px-8 text-silver">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Banner header */}
        <div className="text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold uppercase tracking-wider">Concierge Consultation</h2>
          <div className="w-16 h-1 bg-gold-accent mx-auto mt-2 mb-3" />
          <p className="text-xs font-mono text-silver/50 uppercase tracking-[0.2em]">NBJ Private Stewardship Desks</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-charcoal-dark border border-navy-light/40 rounded-lg p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <h3 className="font-serif text-lg text-white font-semibold uppercase tracking-wider">File Consultation Query</h3>
              <p className="text-xs text-silver/50">Submit your appraisal requests, consignments, or private viewing plans.</p>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="E.g. John Doe"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    required
                    id="contact-name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="E.g. john@relics.org"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    required
                    id="contact-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="E.g. +971 50 123 4567"
                    value={formMobile}
                    onChange={(e) => setFormMobile(e.target.value)}
                    className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    required
                    id="contact-phone"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                    Appraisal / Query Category
                  </label>
                  <select
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-silver outline-none focus:border-gold-accent focus:text-white"
                    id="contact-subject"
                  >
                    <option value="Ancient Coin Appraisal">Ancient Coin Appraisal & Research</option>
                    <option value="Islamic Numismatics Study">Islamic Gold Numismatics Study</option>
                    <option value="Antiquity Consignment Inquiry">Antiquity Consignment Offer</option>
                    <option value="Private Showroom Booking">Private Showroom Gallery Booking</option>
                    <option value="Shipping & Courier Inquiry">Transit Insurance & Courier Logistics</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                  Your Detailed Message *
                </label>
                <textarea
                  placeholder="Detail the properties of the item, weights, inscriptions, NGC serial numbers or desired date/time for private viewing."
                  value={formMsg}
                  onChange={(e) => setFormMsg(e.target.value)}
                  className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors h-32"
                  required
                  id="contact-message"
                />
              </div>

              {/* Feedback banners */}
              {feedback && (
                <div className={`p-3.5 rounded text-xs leading-relaxed flex items-start gap-1.5 ${
                  submitted 
                    ? 'bg-emerald-950/40 border border-emerald-500/30 text-emerald-300' 
                    : 'bg-rose-950/40 border border-rose-500/30 text-rose-300'
                }`}>
                  {submitted ? <Check className="w-4 h-4 text-emerald-400 shrink-0" /> : <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-gold-accent to-gold-hover hover:brightness-110 text-midnight font-serif text-xs font-bold tracking-widest uppercase rounded-sm transition-all shadow-md flex items-center justify-center gap-2"
                id="contact-submit"
              >
                <Send className="w-3.5 h-3.5" />
                DISPATCH SECURE ENVELOPE
              </button>
            </form>
          </div>

          {/* Right Column: Address and Interactive Map */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-charcoal-dark border border-navy-light/45 rounded-lg p-6 space-y-5 shadow-lg">
              <h3 className="font-serif text-sm font-bold text-white tracking-widest uppercase">Dubai Downtown Chamber</h3>
              
              <ul className="space-y-4 text-xs text-silver/75 leading-relaxed">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-accent shrink-0 mt-0.5" />
                  <span>
                    <strong>NBJ Art Gallery LLC</strong><br />
                    Sovereign House, Suite 402<br />
                    Downtown Dubai, United Arab Emirates
                  </span>
                </li>
                
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold-accent shrink-0 mt-0.5" />
                  <span>
                    Office Desk: +971 4 582 9180<br />
                    Mobile Hotline: +971 50 829 4501
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold-accent shrink-0 mt-0.5" />
                  <span>
                    Registrar: concierge@nbjartgallery.com<br />
                    Appraisals: board@nbjartgallery.com
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold-accent shrink-0 mt-0.5" />
                  <span>
                    Monday – Friday: 09:00 – 18:00 (Gulf Standard Time)<br />
                    Saturday: By private arrange only.
                  </span>
                </li>
              </ul>

              {/* WHATSAPP PORTAL LINK */}
              <div className="pt-2 border-t border-navy-light/25">
                <button
                  onClick={() => {
                    // Simulated WhatsApp redirection
                    window.open('https://api.whatsapp.com/send?phone=971508294501&text=Hello%20NBJ%20Art%20Gallery,%20I%20wish%20to%20request%20an%20ancient%20numismatics%20appraisal.', '_blank');
                  }}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-sm font-serif text-xs font-semibold tracking-wider transition-colors flex items-center justify-center gap-2 uppercase cursor-pointer"
                  id="whatsapp-desk-cta"
                >
                  <MessageCircle className="w-4 h-4 text-white fill-current shrink-0" />
                  DIRECT WHATSAPP CONCIERGE
                </button>
              </div>
            </div>

            {/* SIMULATED GOOGLE MAP */}
            <div className="border border-navy-light/40 rounded-lg overflow-hidden bg-charcoal-dark h-64 relative group shadow-md">
              {/* Fake Map Grid aesthetics */}
              <div className="absolute inset-0 bg-[#0f1520] select-none pointer-events-none p-4 flex flex-col justify-between">
                {/* Simulated Grid streets */}
                <div className="w-full h-full border-t border-b border-navy-light/10 grid grid-cols-4 divide-x divide-navy-light/10 opacity-35 relative">
                  <div className="absolute top-1/3 left-0 right-0 h-1 bg-gold-accent/15"></div>
                  <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gold-accent/15"></div>
                  <div className="absolute top-2/3 left-1/4 w-3.5 h-3.5 bg-rose-500/10 rounded-full"></div>
                </div>
              </div>

              {/* Marker pin */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                <div className="relative">
                  <MapPin className="w-10 h-10 text-rose-500 fill-rose-500/20 animate-bounce" />
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                  </span>
                </div>
                <div className="bg-charcoal-dark border border-gold-accent/30 p-2 rounded shadow-2xl mt-3 mx-4 max-w-xs">
                  <p className="font-serif text-2xs text-gold-accent font-bold tracking-wider leading-none uppercase">NBJ Art Gallery LLC</p>
                  <p className="text-[10px] text-white/90 font-mono mt-1">Sovereign House, Suite 402, Downtown Dubai</p>
                </div>
              </div>

              {/* Map controls preview */}
              <div className="absolute bottom-2 left-2 bg-midnight/90 px-2 py-1 border border-navy-light/35 text-[9px] font-mono text-silver/65 rounded select-none pointer-events-none">
                📍 25.1972° N, 55.2744° E • Dubai Downtown
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
