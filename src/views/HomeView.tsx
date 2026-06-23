import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product, AuctionLot } from '../types';

const umayyadGoldDinar = '/src/assets/images/umayyad_gold_dinar_1782214000777.jpg';
const athenianOwlDark = '/src/assets/images/athenian_owl_dark_1782214465474.jpg';
import { 
  Compass, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Globe, 
  Users, 
  Heart,
  Gavel,
  Clock,
  ShieldAlert,
  CreditCard,
  Mail,
  Send,
  Sparkle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data/products';

interface HomeViewProps {
  setView: (view: string) => void;
  setSelectedProductId?: (id: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setView, setSelectedProductId }) => {
  const { products, auctionLots, formatPrice, toggleWatchlist, watchlist, setFilters } = useApp();

  // Highlight Tabs State
  const [activeProductTab, setActiveProductTab] = useState<'latest' | 'best' | 'newly'>('latest');

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Active Review Tab state
  const [activeReviewTab, setActiveReviewTab] = useState<'all' | 'museum' | 'private' | 'academic'>('all');

  // Filter products based on selected tab
  const getTabProducts = (): Product[] => {
    switch (activeProductTab) {
      case 'best':
        // Return highly priced items or specific classic products
        return products.filter(p => p.price >= 4000).slice(0, 4);
      case 'newly':
        // Return newly added products e.g. p5, p6, p7, p8
        return products.filter(p => ['p5', 'p6', 'p7', 'p8'].includes(p.id)).slice(0, 4);
      case 'latest':
      default:
        // Return first 4
        return products.slice(0, 4);
    }
  };

  const currentProducts = getTabProducts();

  const viewProductDetails = (product: Product) => {
    if (setSelectedProductId) {
      setSelectedProductId(product.id);
    }
    setView('product');
  };

  const handleCategoryClick = (categoryName: string) => {
    setFilters(prev => ({
      ...prev,
      category: categoryName,
      searchQuery: ''
    }));
    setView('shop');
  };

  const categories = [
    { name: 'Ancient Coins', img: athenianOwlDark, count: '4 items' },
    { name: 'Islamic Coins', img: umayyadGoldDinar, count: '3 items' },
    { name: 'Antiquities', img: 'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=600&q=80', count: '2 items' },
    { name: 'Artifacts', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80', count: '1 item' },
    { name: 'Medals & Tokens', img: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=600&q=80', count: '1 item' }
  ];

  // Live Timer utility for Auction section
  const [timers, setTimers] = useState<Record<string, string>>({});
  useEffect(() => {
    const updateAllTimers = () => {
      const newTimers: Record<string, string> = {};
      auctionLots.forEach(lot => {
        const difference = new Date(lot.endsAt).getTime() - Date.now();
        if (difference <= 0) {
          newTimers[lot.id] = 'CONCLUDED';
          return;
        }
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((difference / 1000 / 60) % 60);
        const secs = Math.floor((difference / 1000) % 60);
        
        if (days > 0) {
          newTimers[lot.id] = `${days}d ${hours}h ${mins}m`;
        } else {
          newTimers[lot.id] = `${hours}h ${mins}m ${secs}s`;
        }
      });
      setTimers(newTimers);
    };

    updateAllTimers();
    const interval = setInterval(updateAllTimers, 1000);
    return () => clearInterval(interval);
  }, [auctionLots]);

  const liveAuctionLots = auctionLots.filter(lot => lot.status === 'live');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubmitted(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="bg-midnight min-h-screen text-silver select-none">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[85vh] flex items-center justify-center bg-transparent overflow-hidden border-b border-navy-light/35">
        <div className="absolute inset-0 bg-cover bg-center opacity-45 brightness-[0.55] select-none pointer-events-none transition-all duration-700" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=1920&q=80')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-navy-light/40 border border-gold-accent/20 rounded text-xs text-gold-accent tracking-widest uppercase font-mono"
          >
            <Sparkles className="w-3.5 h-3.5" />
            STEREOSCOPIC AUTHENTICITY ASSURED
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl text-white font-heavy tracking-widest uppercase leading-[1.1]"
          >
            Sovereign <span className="block font-light text-gold-accent mt-2 text-3xl sm:text-5xl md:text-6xl text-gold-accent">Numismatics & Antiquities</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-serif italic text-base sm:text-xl text-silver/70 max-w-2xl mx-auto pb-4"
          >
            “The Art of Numismatics and Antiquities” — Serving elite global museums and private portfolios since 1993.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => setView('shop')}
              className="px-8 py-4 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight font-serif text-sm tracking-widest uppercase font-bold hover:brightness-110 active:scale-95 transition-all shadow-xl rounded-sm flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
              id="hero-shop-button"
            >
              SHOP NOW
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('account')}
              className="px-8 py-4 bg-navy-dark hover:bg-navy-light/40 border border-gold-accent/20 text-silver hover:text-white font-serif text-sm tracking-widest uppercase transition-all rounded-sm flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
              id="hero-register-button"
            >
              REGISTER
              <Users className="w-4 h-4 text-gold-accent" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-navy-light/15">
        <div className="text-center mb-12">
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold uppercase tracking-wider">Featured Categories</h3>
          <p className="text-xs font-mono text-gold-accent mt-1.5 uppercase tracking-widest">Select your focus classification area</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="group cursor-pointer rounded overflow-hidden border border-navy-light/35 bg-charcoal-dark shadow-lg relative h-48 sm:h-56 active:scale-95 transition-transform"
              onClick={() => handleCategoryClick(cat.name)}
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover brightness-[0.70] group-hover:brightness-50 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1120] via-transparent to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4 z-10 text-center sm:text-lg-left">
                <h4 className="font-serif text-sm tracking-wider text-white font-bold group-hover:text-gold-accent transition-colors leading-snug">{cat.name}</h4>
                <p className="text-[10px] font-mono text-silver/50 tracking-wider mt-1">{cat.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (WITH MULTI-TABS) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-navy-light/15">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold uppercase tracking-wider">Featured Products</h3>
            <p className="text-xs font-mono text-silver/50 mt-1 uppercase tracking-widest">Museum-grade masterpieces in focus</p>
          </div>
          
          {/* Tabs for Featured products query */}
          <div className="flex bg-navy-dark/60 p-1 border border-navy-light/20 rounded max-w-sm">
            {(['latest', 'best', 'newly'] as const).map((tab) => {
              const label = tab === 'latest' ? 'Latest Listings' : tab === 'best' ? 'Best Sellers' : 'Newly Added';
              const isSelected = activeProductTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveProductTab(tab)}
                  className={`px-3 py-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider rounded transition-colors cursor-pointer ${
                    isSelected ? 'bg-gold-accent text-[#0a1120] font-bold' : 'text-silver hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic products list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentProducts.map((p) => {
            const isSaved = watchlist.includes(p.id);
            return (
              <div
                key={p.id}
                className="group rounded bg-charcoal-dark border border-navy-light/35 flex flex-col justify-between shadow-md relative overflow-hidden"
              >
                {/* Watchlist Favorite icon */}
                <button
                  onClick={() => toggleWatchlist(p.id)}
                  className={`absolute top-2.5 right-2.5 z-20 p-2 rounded-full border bg-midnight/80 transition-colors cursor-pointer ${
                    isSaved ? 'text-rose-400 border-rose-400/20 bg-rose-950/20' : 'text-silver/55 border-silver/10 hover:text-rose-400'
                  }`}
                  title={isSaved ? 'Remove from Saved' : 'Save Item'}
                  id={`home-save-${p.id}`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current text-rose-400' : ''}`} />
                </button>

                {/* Grid Image Container */}
                <div
                  className="aspect-square bg-midnight border-b border-navy-light/15 overflow-hidden relative cursor-pointer"
                  onClick={() => viewProductDetails(p)}
                >
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {p.availability !== 'In Stock' && (
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/75 backdrop-blur-sm rounded text-[9px] font-mono font-bold tracking-wider uppercase text-gold-accent border border-gold-accent/20">
                      {p.availability}
                    </div>
                  )}
                </div>

                {/* Details Card */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest text-[#a3b1c6] uppercase">{p.category}</span>
                    <h4
                      className="font-serif text-sm tracking-wide text-white font-semibold cursor-pointer truncate hover:text-gold-accent transition-colors"
                      onClick={() => viewProductDetails(p)}
                    >
                      {p.title}
                    </h4>
                    <p className="text-[11px] font-mono text-silver/50 tracking-wider">
                      {p.era} • {p.material}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-navy-light/15 flex justify-between items-center">
                    <span className="font-serif text-sm text-gold-accent font-bold">
                      {formatPrice(p.price)}
                    </span>
                    
                    <button
                      onClick={() => viewProductDetails(p)}
                      className="text-[10px] font-mono font-bold text-silver/60 hover:text-white tracking-widest flex items-center gap-0.5 focus:outline-none"
                    >
                      DOSSIER
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setView('shop')}
            className="inline-flex items-center gap-1.5 px-6 py-3 bg-navy-dark hover:bg-navy-light/30 border border-gold-accent/25 text-xs text-[#cfd4dc] hover:text-white font-serif tracking-widest uppercase transition-all shadow rounded cursor-pointer"
          >
            EXPLORE THE FULL SHOP
            <ArrowRight className="w-3.5 h-3.5 text-gold-accent" />
          </button>
        </div>

      </section>

      {/* 4. CURRENT AUCTIONS SHOWCASE */}
      <section className="py-16 bg-navy-dark/20 border-b border-navy-light/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold uppercase tracking-wider">Current Auctions</h3>
            <p className="text-xs font-mono text-gold-accent mt-1.5 uppercase tracking-widest">Active bidding lots & countdown events</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Promo Live Bidding Banner (Left block) */}
            <div className="lg:col-span-4 rounded-lg bg-cover bg-center border border-[#a38053]/40 p-6 flex flex-col justify-between relative overflow-hidden" 
                 style={{ backgroundImage: "url('https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80')" }}>
              <div className="absolute inset-0 bg-midnight/80 backdrop-blur-[2px]"></div>
              
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-1 bg-rose-950/40 border border-rose-500/25 px-2.5 py-0.5 rounded text-[9px] font-mono text-rose-400 font-bold uppercase tracking-widest">
                  <Gavel className="w-3 h-3" />
                  Live Event Salon
                </div>
                <h4 className="font-serif text-xl text-white font-black uppercase tracking-wider leading-snug">
                  The Sovereign Sale<br /><span className="text-gold-accent font-light italic">Dubai Downtown IV</span>
                </h4>
                <p className="text-xs text-silver/75 leading-relaxed">
                  Join leading collectors for live physical and digital bidding. Authentic appraisals verified by our in-house lab, certified globally through NGC.
                </p>
              </div>

              <div className="relative z-10 pt-6 space-y-3">
                <div className="text-xs font-mono text-silver/60">
                  📍 Dubai Downtown Chamber, Suite 402
                </div>
                <button
                  onClick={() => setView('auctions')}
                  className="w-full py-3 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight font-serif text-xs font-bold tracking-widest uppercase rounded shadow hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-1"
                >
                  Enter Bidding Salon
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

            {/* Live Auction Lots showcase (Right blocks) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {liveAuctionLots.slice(0, 2).map((lot) => {
                const currentValuation = lot.currentBid > 0 ? lot.currentBid : lot.startingBid;
                return (
                  <div key={lot.id} className="bg-charcoal-dark border border-navy-light/40 rounded overflow-hidden flex flex-col justify-between shadow">
                    <div className="relative aspect-[4/3] bg-midnight overflow-hidden cursor-pointer" onClick={() => setView('auctions')}>
                      <img src={lot.product.images[0]} alt={lot.product.title} className="w-full h-full object-cover filter brightness-[0.8]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-transparent"></div>
                      <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-rose-500 text-midnight text-[9px] font-bold font-mono tracking-widest uppercase flex items-center gap-1">
                        <Clock className="w-3 h-3 text-midnight animate-pulse" />
                        Live Lot
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#a3b1c6] uppercase block">
                          LOT: {lot.sku}
                        </span>
                        <h5 
                          onClick={() => setView('auctions')}
                          className="font-serif text-sm font-semibold tracking-wide text-white truncate hover:text-gold-accent cursor-pointer transition-colors"
                        >
                          {lot.product.title}
                        </h5>
                      </div>

                      <div className="p-2.5 bg-navy-dark/50 border border-navy-light/15 rounded flex items-center justify-between font-mono text-[11px]">
                        <div>
                          <span className="text-[9px] text-[#919fb4] uppercase block">CURRENT ESTIMATE</span>
                          <span className="text-gold-accent font-bold">{formatPrice(currentValuation)}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] text-[#919fb4] uppercase block">SALON TIMER</span>
                          <span className="text-white font-bold text-rose-400">{timers[lot.id] || 'WAITING'}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setView('auctions')}
                        className="w-full py-2 bg-navy-dark border border-gold-accent/25 hover:border-gold-accent/50 text-[10px] font-mono tracking-widest uppercase text-silver hover:text-white transition-all rounded"
                      >
                        SPECIFICATIONS & REGISTER BID
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE NBJ ART GALLERY */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-navy-light/15">
        <div className="text-center mb-12">
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold uppercase tracking-wider">Why Choose NBJ Art Gallery</h3>
          <p className="text-xs font-mono text-gold-accent mt-1.5 uppercase tracking-widest">Ancient numismatics state expertise</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-charcoal-dark border border-navy-light/45 rounded space-y-3 shadow-lg flex flex-col justify-between">
            <div className="space-y-3">
              <ShieldCheck className="w-8 h-8 text-gold-accent" />
              <h4 className="font-serif text-xs text-gold-accent tracking-widest uppercase font-bold">
                Authenticity Guaranteed
              </h4>
              <p className="text-xs leading-relaxed text-silver/70">
                Each antique item and commercial coin carries a notarized NBJ certificate guaranteeing absolute authenticity for life. Every transaction is legally cataloged with historical audit sheets.
              </p>
            </div>
          </div>

          <div className="p-6 bg-charcoal-dark border border-navy-light/45 rounded space-y-3 shadow-lg flex flex-col justify-between">
            <div className="space-y-3">
              <Globe className="w-8 h-8 text-gold-accent" />
              <h4 className="font-serif text-xs text-gold-accent tracking-widest uppercase font-bold">
                International Shipping
              </h4>
              <p className="text-xs leading-relaxed text-silver/70">
                Dispatched internationally via premium priority DHL / courier with complete custom declaration clearances. All shipments are fully insured against loss or damage at full evaluation.
              </p>
            </div>
          </div>

          <div className="p-6 bg-charcoal-dark border border-navy-light/45 rounded space-y-3 shadow-lg flex flex-col justify-between">
            <div className="space-y-3">
              <Users className="w-8 h-8 text-gold-accent" />
              <h4 className="font-serif text-xs text-gold-accent tracking-widest uppercase font-bold">
                Expert Numismatic Team
              </h4>
              <p className="text-xs leading-relaxed text-silver/70">
                Our specialists are accredited members of NGC, PMG, and IADAA with decades of experience researching ancient epigraphy, Byzantine, Roman imperial, and classical Greek coin strikes.
              </p>
            </div>
          </div>

          <div className="p-6 bg-charcoal-dark border border-navy-light/45 rounded space-y-3 shadow-lg flex flex-col justify-between">
            <div className="space-y-3">
              <CreditCard className="w-8 h-8 text-gold-accent" />
              <h4 className="font-serif text-xs text-gold-accent tracking-widest uppercase font-bold">
                Secure Payments
              </h4>
              <p className="text-xs leading-relaxed text-silver/70">
                Encrypted bank wire protocols, digital escrow options, and secure CC processing assure flawless verification. Certified transactions settle through compliant regional gateways.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-navy-light/15">
        <div className="text-center mb-6">
          <h3 className="font-serif text-2xl text-white font-bold tracking-widest uppercase">Customer Reviews</h3>
          <p className="text-xs font-mono text-silver/40 mt-1 uppercase">Evaluations from verified institutional, academic, & private buyers</p>
        </div>

        {/* Review Filtering Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-2xl mx-auto">
          {([
            { id: 'all', label: 'All Accreditations' },
            { id: 'museum', label: 'Museum Custodians' },
            { id: 'private', label: 'Private Collectors' },
            { id: 'academic', label: 'Academic Reference' }
          ] as const).map((tab) => {
            const isSelected = activeReviewTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveReviewTab(tab.id)}
                className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-gold-accent border-gold-accent text-midnight font-bold shadow-lg shadow-gold-accent/5' 
                    : 'bg-navy-dark border-navy-light/35 text-silver/70 hover:text-white hover:border-navy-light/60'
                }`}
                id={`reviews-filter-tab-${tab.id}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-6">
          {REVIEWS.filter(rev => activeReviewTab === 'all' || rev.type === activeReviewTab).map((rev) => (
            <div
              key={rev.id}
              className="bg-charcoal-dark/40 border border-navy-light/30 p-5 sm:p-6 rounded flex flex-col md:flex-row gap-4 sm:gap-6 items-start"
            >
              <div className="flex md:flex-col items-center gap-2 shrink-0">
                <div className="w-10 h-10 bg-navy-light text-gold-accent font-serif rounded-full font-bold flex items-center justify-center border border-gold-accent/20">
                  {rev.userName[0]}
                </div>
                <div className="text-left md:text-center shrink-0">
                  <p className="font-serif text-xs text-white font-bold">{rev.userName}</p>
                  <p className="text-[9px] font-mono text-silver/40 mt-0.5">{rev.date}</p>
                </div>
              </div>
              
              <div className="flex-1 space-y-2">
                <div className="flex text-gold-accent gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <span key={i} className="text-sm">★</span>
                  ))}
                </div>
                <p className="text-xs italic text-silver/75 leading-relaxed">
                  “ {rev.comment} ”
                </p>
                <div className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {rev.badge || 'VERIFIED MUSEUM ACQUISITION'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. NEWSLETTER SIGNUP */}
      <section className="py-20 bg-gradient-to-t from-navy-dark/30 to-transparent">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="flex justify-center text-gold-accent">
            <Mail className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold uppercase tracking-wider">
              Subscribe to Our Correspondence
            </h3>
            <p className="text-xs font-sans text-silver/65 max-w-lg mx-auto leading-relaxed">
              Receive private notifications regarding upcoming bidding salons, new acquisitions of certified ancient coins, and latest historic conservations.
            </p>
          </div>

          <div className="max-w-md mx-auto pt-4">
            <AnimatePresence mode="wait">
              {!newsletterSubmitted ? (
                <motion.form 
                  key="newsletter-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleNewsletterSubmit} 
                  className="flex flex-col sm:flex-row gap-2"
                >
                  <input
                    type="email"
                    placeholder="Enter your email for private listings..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    className="flex-grow px-4 py-3 bg-midnight border border-navy-light/60 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    id="newsletter-email"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight font-serif text-xs font-extrabold tracking-widest uppercase rounded shadow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                    id="newsletter-subscribe-btn"
                  >
                    Subscribe
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="newsletter-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-emerald-950/30 border border-emerald-500/25 rounded text-xs text-emerald-300 flex flex-col items-center gap-2"
                >
                  <Sparkle className="w-5 h-5 text-gold-accent animate-spin" />
                  <span>
                    Thank you. Your email address has been added to the NBJ Private Ledger list of accredited collectors.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

    </div>
  );
};
