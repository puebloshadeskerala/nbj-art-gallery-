import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { AuctionLot, Product } from '../types';
import { 
  Gavel, 
  Clock, 
  ArrowLeft, 
  TrendingUp, 
  ShieldCheck, 
  Award, 
  History, 
  Maximize2, 
  ChevronRight, 
  ChevronLeft,
  Calendar,
  AlertCircle,
  Sparkles,
  Search,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AuctionsView: React.FC = () => {
  const { auctionLots, formatPrice, placeBid, currentUser } = useApp();
  
  // Navigation internal state: list vs detail
  const [selectedLotId, setSelectedLotId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'live' | 'upcoming' | 'closed'>('live');

  // Find currently selected lot
  const selectedLot = auctionLots.find(lot => lot.id === selectedLotId);

  // Filter lots based on activeTab
  const filteredLots = auctionLots.filter(lot => lot.status === activeTab);

  if (selectedLot) {
    return (
      <LotDetailView 
        lot={selectedLot} 
        onBack={() => setSelectedLotId(null)} 
        placeBid={placeBid}
        formatPrice={formatPrice}
        currentUser={currentUser}
      />
    );
  }

  return (
    <div className="bg-midnight min-h-screen text-silver py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Banner Section */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-navy-light/30 border border-gold-accent/20 rounded-md text-[10px] font-mono tracking-widest text-gold-accent uppercase">
            <Gavel className="w-3.5 h-3.5" />
            STRIKE AUCTION SALONS
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-heavy uppercase tracking-widest leading-none">
            Elite Numismatic Auctions
          </h2>
          <p className="text-xs font-mono text-gold-accent uppercase tracking-[0.25em] max-w-xl mx-auto">
            Live public bidding & verified acquisitions for premier portfolios
          </p>
        </div>

        {/* Phase Selector Tabs */}
        <div className="flex justify-center border-b border-navy-light/20 pb-0.5">
          <div className="flex gap-4 sm:gap-8">
            {(['live', 'upcoming', 'closed'] as const).map((tab) => {
              const label = tab === 'live' ? 'Live Lots' : tab === 'upcoming' ? 'Upcoming Salons' : 'Closed Bids';
              const dotColor = tab === 'live' ? 'bg-emerald-500' : tab === 'upcoming' ? 'bg-amber-400' : 'bg-silver/40';
              const isSelected = activeTab === tab;
              
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 px-1 text-xs sm:text-sm font-serif tracking-widest uppercase transition-all duration-300 relative cursor-pointer flex items-center gap-2 ${
                    isSelected ? 'text-white font-bold' : 'text-silver/50 hover:text-white'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${dotColor} ${tab === 'live' && 'animate-pulse'}`} />
                  {label}
                  {isSelected && (
                    <motion.div 
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-accent" 
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Auction Lot Grid */}
        {filteredLots.length === 0 ? (
          <div className="text-center py-20 bg-charcoal-dark/30 border border-dashed border-navy-light/15 rounded-md max-w-xl mx-auto space-y-4">
            <Clock className="w-10 h-10 text-silver/40 mx-auto" />
            <div className="space-y-1">
              <h4 className="font-serif text-sm text-white uppercase tracking-wider">No lots in this salon</h4>
              <p className="text-xs text-silver/50 leading-relaxed">
                There are currently no catalogued pieces representing this timeline status. Check our premium shops or other bidding tabs.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredLots.map((lot) => (
              <LotCard 
                key={lot.id} 
                lot={lot} 
                onSelect={() => setSelectedLotId(lot.id)}
                formatPrice={formatPrice}
              />
            ))}
          </div>
        )}

        {/* Informative Footer Box */}
        <div className="max-w-4xl mx-auto border border-navy-light/20 p-6 rounded bg-charcoal-dark/45 space-y-4">
          <div className="flex items-center gap-2 text-gold-accent">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <h4 className="font-serif text-xs font-bold uppercase tracking-widest text-white">Institutional Escrow Protocols</h4>
          </div>
          <p className="text-xs text-silver/70 leading-relaxed">
            All prospective acquisitions undergo high-resolution microscopic imaging and physical chemical analysis prior to auction registration. Catalogued starting prices represent expert estimations verified inside the GCC's top preservation laboratories. Secure worldwide carrier shipping completes with lifetime authenticity dossiers.
          </p>
        </div>

      </div>
    </div>
  );
};

/* --- INDIVIDUAL LOT CARD COMPONENT --- */
interface LotCardProps {
  lot: AuctionLot;
  onSelect: () => void;
  formatPrice: (usd: number) => string;
}

const LotCard: React.FC<LotCardProps> = ({ lot, onSelect, formatPrice }) => {
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  useEffect(() => {
    const updateTimer = () => {
      const difference = new Date(lot.endsAt).getTime() - Date.now();
      
      if (difference <= 0) {
        setTimeLeft(lot.status === 'closed' ? 'SALON CONCLUDED' : 'LOT CLOSING');
        setIsCompleted(true);
        return;
      }
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      } else {
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [lot.endsAt]);

  const activeBid = lot.currentBid > 0 ? lot.currentBid : lot.startingBid;

  return (
    <div className="group rounded bg-charcoal-dark border border-navy-light/35 overflow-hidden shadow-lg flex flex-col justify-between relative transform hover:-translate-y-1 transition-all duration-300">
      
      {/* Top Banner Status */}
      <div className="absolute top-3 left-3 z-10 font-mono text-[9px] tracking-widest uppercase px-2.5 py-1 rounded bg-midnight/80 backdrop-blur-sm border border-navy-light/50 flex items-center gap-1.5">
        <span className={`w-1.5 h-1.5 rounded-full ${
          lot.status === 'live' ? 'bg-emerald-400 animate-pulse' : lot.status === 'upcoming' ? 'bg-amber-400' : 'bg-silver/40'
        }`} />
        <span className="text-white font-bold">{lot.status}</span>
      </div>

      {/* Lot Image and hover detail indicator */}
      <div 
        className="aspect-[4/3] bg-midnight overflow-hidden relative border-b border-navy-light/20 cursor-pointer"
        onClick={onSelect}
      >
        <img 
          src={lot.product.images[0]} 
          alt={lot.product.title} 
          className="w-full h-full object-cover group-hover:scale-105 duration-700 transition-all filter brightness-[0.85] group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-transparent"></div>
        
        {/* SKU details */}
        <div className="absolute bottom-3 left-3">
          <span className="font-mono text-[9px] text-gold-accent tracking-widest bg-midnight/50 px-2 py-0.5 rounded border border-navy-light/20 font-bold">
            LOT: {lot.sku}
          </span>
        </div>
      </div>

      {/* Lot Info Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono tracking-widest text-[#a3b1c6] uppercase block">
            {lot.product.category}
          </span>
          <h4 
            onClick={onSelect}
            className="font-serif text-base text-white font-bold tracking-wide truncate cursor-pointer hover:text-gold-accent transition-colors"
          >
            {lot.product.title}
          </h4>
          <p className="text-[11px] font-mono text-silver/50 tracking-wider">
            {lot.product.era} • {lot.product.material}
          </p>
        </div>

        {/* Current bid info & values */}
        <div className="p-3 bg-navy-dark/40 border border-navy-light/15 rounded flex items-center justify-between font-mono">
          <div>
            <p className="text-[9px] text-[#919fb4] uppercase tracking-wider">
              {lot.status === 'closed' ? 'WINNING ACQUISITION' : lot.status === 'upcoming' ? 'STARTING ESTIMATE' : 'CURRENT MAXIMUM BID'}
            </p>
            <p className="text-sm font-bold text-gold-accent mt-0.5">
              {formatPrice(activeBid)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[8px] text-[#919fb4] uppercase tracking-wider">ESTIMATE VALUE</p>
            <p className="text-[11px] text-[#cfd4dc] font-bold mt-0.5">
              {formatPrice(lot.estimateMin)} – {formatPrice(lot.estimateMax)}
            </p>
          </div>
        </div>

        {/* Timer countdown and bid handle button */}
        <div className="pt-3 border-t border-navy-light/15 flex items-center justify-between gap-2.5">
          
          <div className="flex items-center gap-1.5 text-silver/65 font-mono text-[10px] uppercase">
            <Clock className="w-3.5 h-3.5 text-gold-accent" />
            <span className="tracking-wide">{timeLeft}</span>
          </div>

          <button
            onClick={onSelect}
            className={`px-4 py-2 text-[10px] font-serif font-black tracking-widest uppercase rounded shadow transition-all shrink-0 cursor-pointer ${
              lot.status === 'live' 
                ? 'bg-gradient-to-r from-gold-accent to-gold-hover text-midnight hover:brightness-110 active:scale-95' 
                : lot.status === 'upcoming' 
                ? 'bg-navy-light hover:bg-navy-light/80 text-white border border-gold-accent/20'
                : 'bg-navy-dark text-silver/40 cursor-default border border-navy-light/10'
            }`}
            id={`lot-${lot.id}-action-btn`}
          >
            {lot.status === 'live' ? 'Bidding Salon' : lot.status === 'upcoming' ? 'View Lot Specs' : 'Show Verdict'}
          </button>

        </div>

      </div>

    </div>
  );
};


/* --- DETAILED LOT PAGE VIEW (SUB-ROUTE) --- */
interface LotDetailProps {
  lot: AuctionLot;
  onBack: () => void;
  placeBid: (lotId: string, amountUSD: number, bName: string, bEmail: string) => { success: boolean; message: string };
  formatPrice: (usd: number) => string;
  currentUser: any | null;
}

const LotDetailView: React.FC<LotDetailProps> = ({ lot, onBack, placeBid, formatPrice, currentUser }) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [biddingAmount, setBiddingAmount] = useState<string>('');
  const [bidderName, setBidderName] = useState<string>(currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : '');
  const [bidderEmail, setBidderEmail] = useState<string>(currentUser ? currentUser.email : '');
  const [biddingMessage, setBiddingMessage] = useState<{ success: boolean; text: string } | null>(null);

  // High-res Image Zoom states
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ display: 'none' });
  const [zoomActive, setZoomActive] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Immersive Full-width viewing lightbox
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Timer Countdown state
  const [timeLeft, setTimeLeft] = useState<string>('');
  useEffect(() => {
    const updateCountdown = () => {
      const diff = new Date(lot.endsAt).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft(lot.status === 'closed' ? 'Ended' : 'Closing');
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / 1000 / 60) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      if (days > 0) {
        setTimeLeft(`${days} days, ${hours} hours, ${mins} min`);
      } else {
        setTimeLeft(`${hours}:${mins < 10 ? '0' + mins : mins}:${secs < 10 ? '0' + secs : secs}`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [lot.endsAt]);

  const activeBid = lot.currentBid > 0 ? lot.currentBid : lot.startingBid;
  const minRequiredBid = lot.currentBid > 0 ? lot.currentBid + Math.ceil(lot.currentBid * 0.05) : lot.startingBid;

  // Handles bidding submission
  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBiddingMessage(null);

    const bidVal = parseFloat(biddingAmount);
    if (isNaN(bidVal)) {
      setBiddingMessage({ success: false, text: 'Please input a valid numeric acquisition bid.' });
      return;
    }

    if (!bidderName || !bidderEmail) {
      setBiddingMessage({ success: false, text: 'Please fill in credentials parameter to authorized signature.' });
      return;
    }

    if (bidVal < minRequiredBid) {
      setBiddingMessage({ 
        success: false, 
        text: `Your bid must match or exceed the minimum increment requirement of ${formatPrice(minRequiredBid)}.` 
      });
      return;
    }

    const response = placeBid(lot.id, bidVal, bidderName, bidderEmail);
    if (response.success) {
      setBiddingMessage({ 
        success: true, 
        text: `Bid submitted successfully! You are currently the highest collector bidder at ${formatPrice(bidVal)}.` 
      });
      setBiddingAmount('');
    } else {
      setBiddingMessage({ success: false, text: response.message });
    }
  };

  // Magnifier glass hover calculations
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${lot.product.images[activeImageIdx]})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '200%' // double length magnification
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
    setZoomActive(false);
  };

  const handleMouseEnter = () => {
    setZoomActive(true);
  };

  return (
    <div className="bg-midnight min-h-screen text-silver py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Back and Navigation */}
        <div className="flex flex-wrap items-center justify-between border-b border-navy-light/10 pb-6 gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy-dark border border-navy-light/40 text-xs font-serif tracking-widest text-[#cfd4dc] hover:text-white hover:border-gold-accent transition-colors cursor-pointer"
            id="back-to-lots"
          >
            <ArrowLeft className="w-4 h-4 text-gold-accent" />
            RETURN TO AUCTION LIST
          </button>
          
          <div className="text-xs font-mono text-silver/40">
            <span>LOT SKU REFERENCE: {lot.sku}</span>
          </div>
        </div>

        {/* Primary Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Lot Media & magnifier zoom */}
          <div className="lg:col-span-5 space-y-4">
            
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onMouseEnter={handleMouseEnter}
              className="relative aspect-square rounded overflow-hidden border border-navy-light/35 bg-navy-dark cursor-crosshair group shadow-xl"
            >
              <img
                src={lot.product.images[activeImageIdx]}
                alt={lot.product.title}
                className={`w-full h-full object-cover transition-all duration-300 ${zoomActive ? 'opacity-30' : 'opacity-100'}`}
              />

              {/* Magnifier glass overlay */}
              <div 
                style={zoomStyle}
                className="absolute inset-0 pointer-events-none rounded border-2 border-gold-accent/40"
              />

              <button 
                onClick={() => setLightboxOpen(true)}
                className="absolute bottom-3 right-3 p-2 rounded bg-midnight/80 border border-navy-light/50 text-white hover:text-gold-accent transition-colors"
                title="Full-Width Panoramic View"
                id="lot-image-maximize"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail carousel selector */}
            {lot.product.images.length > 1 && (
              <div className="flex gap-2 justify-center">
                {lot.product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIdx(i)}
                    className={`w-14 h-14 rounded overflow-hidden border transition-all ${
                      activeImageIdx === i ? 'border-gold-accent scale-102 ring-1 ring-gold-accent/30' : 'border-navy-light/25 hover:border-silver'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${i}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="p-3 bg-navy-dark/40 border border-navy-light/20 rounded text-center text-[10px] font-mono text-[#a3b1c6]">
              💡 Hover on image above for 2.0x magnification study.
            </div>

          </div>

          {/* Right Column: Title details, bidding desk, stats */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-2">
              <span className="text-xs font-mono text-gold-accent tracking-widest uppercase block">
                {lot.product.category}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-white uppercase">
                {lot.product.title}
              </h2>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-silver/60 uppercase">
                <span>SKU: {lot.product.sku}</span>
                <span>•</span>
                <span>{lot.product.era}</span>
                <span>•</span>
                <span>{lot.product.material}</span>
              </div>
            </div>

            {/* High-tension Valuation & Countdown parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-4 bg-charcoal-dark border border-navy-light/25 rounded space-y-1 shadow-md">
                <span className="text-[10px] font-mono text-silver/50 uppercase tracking-wide">Bureau Value Estimate</span>
                <p className="font-serif text-lg text-white font-semibold">
                  {formatPrice(lot.estimateMin)} – {formatPrice(lot.estimateMax)}
                </p>
                <p className="text-[9px] font-mono text-gold-accent/70 uppercase">Acquisition range appraisal</p>
              </div>

              <div className="p-4 bg-charcoal-dark border border-navy-[#a38053]/30 rounded space-y-1 shadow-md">
                <span className="text-[10px] font-mono text-silver/50 uppercase tracking-wide flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold-accent" />
                  Time-frame Countdown
                </span>
                <p className="font-mono text-lg text-rose-400 font-black tracking-widest uppercase">
                  {timeLeft}
                </p>
                <p className="text-[9px] font-mono text-silver/45 uppercase">Ends on: {new Date(lot.endsAt).toLocaleString()}</p>
              </div>

            </div>

            {/* Bidding Deck Salon Form */}
            {lot.status !== 'closed' ? (
              <div className="bg-navy-dark/45 border border-navy-light/40 rounded-lg p-5 sm:p-6 space-y-4 shadow-2xl relative">
                
                <div className="flex justify-between items-center border-b border-navy-light/10 pb-3">
                  <div>
                    <span className="text-[10px] font-mono text-silver/50 uppercase">Current Bureau Bid</span>
                    <h3 className="font-serif text-2xl font-black text-gold-accent mt-0.5">
                      {formatPrice(activeBid)}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-silver/50 uppercase">Steward Reserve</span>
                    <p className="text-xs text-emerald-400 font-mono font-bold mt-1 uppercase">RESERVE MET</p>
                  </div>
                </div>

                <form onSubmit={handleBidSubmit} className="space-y-4">
                  
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono tracking-wider text-silver/65 uppercase">
                      Signature Appraisal Bid Amount (USD) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-gold-accent">$</span>
                      <input
                        type="number"
                        placeholder={`Minimum ${minRequiredBid}`}
                        value={biddingAmount}
                        onChange={(e) => setBiddingAmount(e.target.value)}
                        className="w-full bg-midnight/90 border border-navy-light/65 rounded pl-8 pr-4 py-3 text-sm font-mono text-white outline-none focus:border-gold-accent text-gold-accent font-bold"
                        disabled={lot.status === 'upcoming'}
                        id="bidding-input-amount"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-mono text-silver/50">
                        Min incremental requirement: +5%
                      </span>
                    </div>
                  </div>

                  {/* Bidder name/email if not signed in */}
                  {!currentUser ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block text-[9px] font-mono text-silver/55 uppercase mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          placeholder="Collector Name"
                          value={bidderName}
                          onChange={(e) => setBidderName(e.target.value)}
                          className="w-full bg-midnight border border-navy-light/40 rounded text-xs px-2.5 py-1.5 text-white outline-none focus:border-gold-accent"
                          required
                          id="bidding-name"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono text-silver/55 uppercase mb-1">Authorized Email *</label>
                        <input
                          type="email"
                          placeholder="Email Address"
                          value={bidderEmail}
                          onChange={(e) => setBidderEmail(e.target.value)}
                          className="w-full bg-midnight border border-navy-light/40 rounded text-xs px-2.5 py-1.5 text-white outline-none focus:border-gold-accent"
                          required
                          id="bidding-email"
                        />
                      </div>
                    </div>
                  ) : null}

                  {biddingMessage && (
                    <div className={`p-3 rounded text-xs leading-relaxed flex items-center gap-1.5 ${
                      biddingMessage.success 
                        ? 'bg-emerald-950/40 border border-emerald-500/20 text-emerald-300' 
                        : 'bg-rose-950/40 border border-rose-500/20 text-rose-300'
                    }`}>
                      <AlertCircle className={`w-4 h-4 shrink-0 ${biddingMessage.success ? 'text-emerald-400' : 'text-rose-450'}`} />
                      <span>{biddingMessage.text}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className={`w-full py-3.5 bg-gradient-to-r text-xs font-serif font-black tracking-widest uppercase rounded shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      lot.status === 'upcoming'
                        ? 'from-navy-dark text-silver/40 border border-navy-light/10 cursor-not-allowed'
                        : 'from-gold-accent to-gold-hover text-midnight hover:brightness-110 active:scale-[0.98]'
                    }`}
                    disabled={lot.status === 'upcoming'}
                    id="submit-collector-bid"
                  >
                    <Gavel className="w-4 h-4 text-midnight shrink-0" />
                    {lot.status === 'upcoming' ? 'AUCTION YET TO COMMENCE' : 'SUBMIT ACQUISITION BID'}
                  </button>

                </form>

              </div>
            ) : (
              <div className="bg-charcoal-dark border border-navy-light/20 p-5 rounded-md flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-lg">
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Acquisition salon ended</h4>
                  <p className="text-xs text-silver/55 font-mono leading-relaxed">
                    This lot was concluded under private gallery appraisal. Winning bid:
                  </p>
                </div>
                <div className="bg-[#a38053]/10 border border-gold-accent/20 rounded py-2 px-4">
                  <span className="text-[10px] font-mono text-silver/45 tracking-wider block">FINAL VERDICT BID</span>
                  <p className="font-mono text-base font-bold text-gold-accent">{formatPrice(lot.currentBid)}</p>
                </div>
              </div>
            )}

            {/* Bidding History Ledger Section */}
            {lot.biddingHistory.length > 0 && (
              <div className="bg-charcoal-dark border border-navy-light/35 rounded-lg overflow-hidden shadow-xl">
                <div className="px-5 py-3 bg-navy-dark border-b border-navy-light/30 flex items-center gap-2">
                  <History className="w-4 h-4 text-gold-accent" />
                  <h4 className="font-serif text-xs font-bold text-white uppercase tracking-widest">
                    ACTIVE BIDDING LEDGER FOR THIS LOT
                  </h4>
                </div>
                <div className="divide-y divide-navy-light/10 max-h-40 overflow-y-auto scrollbar-thin">
                  {lot.biddingHistory.slice().reverse().map((bid, i) => (
                    <div key={bid.id} className="px-5 py-2.5 flex justify-between items-center text-xs font-mono">
                      <div className="space-y-0.5">
                        <p className="text-white font-bold">{bid.bidderName}</p>
                        <p className="text-[9px] text-silver/45">{new Date(bid.timestamp).toLocaleTimeString()}</p>
                      </div>
                      <span className="text-gold-accent font-bold font-mono tracking-wider">
                        {formatPrice(bid.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Detailed Description and specs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8 border-t border-navy-light/15">
          
          <div className="md:col-span-8 space-y-6">
            
            {/* Description card */}
            <div className="bg-charcoal-dark/30 border border-navy-light/20 rounded p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-navy-light/10 pb-3">
                <BookOpen className="w-4 h-4 text-gold-accent shrink-0" />
                <h4 className="font-serif text-sm font-bold tracking-widest text-[#cfd4dc] uppercase">Dossier Description</h4>
              </div>
              <p className="text-xs text-silver/80 leading-relaxed text-justify">
                {lot.product.description}
              </p>
            </div>

            {/* Historical lore card */}
            <div className="bg-charcoal-dark/30 border border-navy-light/20 rounded p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-navy-light/10 pb-3">
                <Sparkles className="w-4 h-4 text-gold-accent shrink-0" />
                <h4 className="font-serif text-sm font-bold tracking-widest text-[#cfd4dc] uppercase">Historical Chronography</h4>
              </div>
              <p className="text-xs text-silver/80 leading-relaxed text-justify">
                {lot.product.historicalBackground}
              </p>
            </div>

            {/* Provenance registry card */}
            <div className="bg-charcoal-dark/30 border border-navy-light/20 rounded p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-navy-light/10 pb-3">
                <Award className="w-4 h-4 text-gold-accent shrink-0" />
                <h4 className="font-serif text-sm font-bold tracking-widest text-[#cfd4dc] uppercase">Ownership Provenance Log</h4>
              </div>
              <p className="text-xs text-silver/80 leading-relaxed text-justify">
                {lot.product.provenance}
              </p>
            </div>

          </div>

          {/* Right: Technical specifications list */}
          <div className="md:col-span-4 space-y-6">
            
            <div className="bg-charcoal-dark border border-navy-light/35 rounded-lg p-5 space-y-4 shadow-lg">
              <h4 className="font-serif text-xs font-bold text-white uppercase tracking-widest border-b border-navy-light/15 pb-2.5">
                Technical Registry
              </h4>

              <div className="space-y-2 text-xs font-mono text-silver/70">
                <div className="flex justify-between border-b border-navy-light/5 pb-1">
                  <span>SPECIES ERA:</span>
                  <span className="text-white font-bold">{lot.product.era}</span>
                </div>
                <div className="flex justify-between border-b border-navy-light/5 pb-1">
                  <span>DYNASTY:</span>
                  <span className="text-white font-bold">{lot.product.dynasty || 'Classical'}</span>
                </div>
                <div className="flex justify-between border-b border-navy-light/5 pb-1">
                  <span>MATERIAL:</span>
                  <span className="text-white font-bold">{lot.product.material}</span>
                </div>
                <div className="flex justify-between border-b border-navy-light/5 pb-1">
                  <span>STRIKE CONDITION:</span>
                  <span className="text-white font-bold">{lot.product.condition}</span>
                </div>
                <div className="flex justify-between border-b border-navy-light/5 pb-1">
                  <span>SPECIMEN SIZE:</span>
                  <span className="text-white font-bold">{lot.product.dimensions}</span>
                </div>
                <div className="flex justify-between border-b border-navy-light/5 pb-1">
                  <span>MASS WEIGHT:</span>
                  <span className="text-white font-bold">{lot.product.weight}</span>
                </div>
                <div className="flex justify-between border-b border-navy-light/5 pb-1">
                  <span>CERTIFICATION:</span>
                  <span className="text-white font-bold">{lot.product.certification || 'Supplied with COA'}</span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-navy-light/10 rounded bg-[#a38053]/5 text-[10px] text-[#cfd4dc] leading-relaxed">
              <h5 className="font-serif uppercase tracking-wider font-bold mb-1">Standard Salon Terms</h5>
              <p>
                Winner of this lot pays a 15% Buyer's Premium. Safe international Courier shipping applies via DHL/FedEx with full transit insurance. Guaranteed 100% authentic for life.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Panoramic Full-Width Viewing Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
            onClick={() => setLightboxOpen(false)}
          >
            <button 
              className="absolute top-4 right-4 text-white hover:text-gold-accent transition-colors p-3 cursor-pointer"
              id="close-panoramic"
            >
              Close
            </button>
            <div className="relative max-w-5xl w-full flex items-center justify-center">
              <img
                src={lot.product.images[activeImageIdx]}
                alt={lot.product.title}
                className="max-h-[85vh] max-w-full object-contain rounded border border-navy-light/20"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm p-4 rounded text-center text-xs text-silver/80">
                <p className="font-serif font-black uppercase text-gold-accent text-sm tracking-wide">{lot.product.title}</p>
                <p className="font-mono text-[10px] mt-1">{lot.product.era} • {lot.product.material} • SKU: {lot.sku}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
