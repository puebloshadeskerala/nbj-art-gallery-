import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { 
  Compass, 
  ShieldCheck, 
  Award, 
  ArrowLeft, 
  ShoppingBag, 
  Heart, 
  ChevronRight, 
  Sparkles, 
  Scale, 
  FileBadge,
  Share2,
  Twitter,
  Facebook,
  Link,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COAModal } from '../components/COAModal';

interface ProductViewProps {
  productId: string | null;
  setView: (view: string) => void;
  setSelectedProductId: (id: string | null) => void;
  openCart: () => void;
  comparedIds?: string[];
  onAddCompare?: (id: string) => void;
  onRemoveCompare?: (id: string) => void;
}

export const ProductView: React.FC<ProductViewProps> = ({ 
  productId, 
  setView, 
  setSelectedProductId, 
  openCart,
  comparedIds = [],
  onAddCompare,
  onRemoveCompare
}) => {
  const { 
    products, 
    formatPrice, 
    addToCart, 
    watchlist, 
    toggleWatchlist 
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [isCoaOpen, setIsCoaOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    const url = new URL(window.location.href);
    return `${url.origin}${url.pathname}?view=product&id=${activeProduct?.id || ''}`;
  };

  const handleCopyLink = () => {
    const shareUrl = getShareUrl();
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(err => {
      console.error('Failed to copy content: ', err);
    });
  };

  const handleShareTwitter = () => {
    if (!activeProduct) return;
    const shareUrl = getShareUrl();
    const text = `Marvel at this certified ancient artifact: ${activeProduct.name} at NBJ Art Gallery Trading LLC.`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(twitterUrl, '_blank', 'noopener,noreferrer');
  };

  const handleShareFacebook = () => {
    if (!activeProduct) return;
    const shareUrl = getShareUrl();
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(facebookUrl, '_blank', 'noopener,noreferrer');
  };

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const saved = localStorage.getItem('nbj_recently_viewed');
    return saved ? JSON.parse(saved) : [];
  });

  const activeProduct = products.find(p => p.id === productId);

  // Track product clicks for recently viewed list
  const trackRecentlyViewed = (id: string) => {
    setRecentlyViewed(prev => {
      const updated = [id, ...prev.filter(item => item !== id)].slice(0, 4);
      localStorage.setItem('nbj_recently_viewed', JSON.stringify(updated));
      return updated;
    });
  };

  useEffect(() => {
    if (productId) {
      trackRecentlyViewed(productId);
      setActiveImageIndex(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [productId]);

  if (!activeProduct) {
    return (
      <div className="bg-midnight min-h-screen text-silver flex flex-col items-center justify-center py-20 px-4">
        <h3 className="font-serif text-2xl text-white mb-4">Relic Not Found</h3>
        <p className="text-sm text-silver/60 mb-8 max-w-md text-center">
          The requested classical item or numismatic specimen cannot be located in our current repository database.
        </p>
        <button
          onClick={() => setView('shop')}
          className="px-6 py-3 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight text-xs font-serif tracking-widest font-bold uppercase rounded-sm"
        >
          Return to Shop Listings
        </button>
      </div>
    );
  }

  // Derive related products from the same category
  const relatedProducts = products
    .filter(p => p.category === activeProduct.category && p.id !== activeProduct.id)
    .slice(0, 4);

  // Derive recently viewed objects
  const recentlyViewedProducts = products.filter(
    p => recentlyViewed.includes(p.id) && p.id !== activeProduct.id
  );

  // Zoom magnifier behavior
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
    setZoomScale(1.8);
  };

  const handleMouseLeave = () => {
    setZoomScale(1);
  };

  return (
    <div className="bg-midnight min-h-screen text-silver py-8 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Navigation Breadcrumb & Back Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-navy-light/10 pb-6">
          <button
            onClick={() => setView('shop')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy-dark border border-navy-light/40 text-xs font-serif tracking-widest text-silver hover:text-white hover:border-gold-accent transition-colors cursor-pointer"
            id="back-to-shop-grid-page"
          >
            <ArrowLeft className="w-4 h-4 text-gold-accent" />
            RETURN TO GALLERY LISTINGS
          </button>
          
          <div className="flex items-center gap-2 text-xs font-mono text-silver/40">
            <span className="hover:text-gold-accent cursor-pointer" onClick={() => setView('home')}>HOME</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-gold-accent cursor-pointer" onClick={() => setView('shop')}>GALLERY</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gold-accent font-semibold">{activeProduct.sku}</span>
          </div>
        </div>

        {/* Primary Specimen Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Multi-Image Zoom Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div 
              className="aspect-square bg-charcoal-dark border border-navy-light/40 rounded-lg relative overflow-hidden cursor-crosshair shadow-2xl"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              id="specimen-magnifier-viewport"
            >
              <img
                src={activeProduct.images[activeImageIndex] || activeProduct.images[0]}
                alt={activeProduct.title}
                className="w-full h-full object-cover transition-transform duration-200"
                style={{
                  transform: `scale(${zoomScale})`,
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
                }}
              />
              
              <div className="absolute top-3 left-3 bg-midnight/80 px-2.5 py-1 rounded text-[9px] font-mono text-gold-accent tracking-wider pointer-events-none uppercase border border-gold-accent/15">
                Hover image to zoom 1.8x
              </div>

              {activeProduct.availability !== 'In Stock' && (
                <div className="absolute top-3 right-3 px-3 py-1 bg-rose-950/90 rounded text-xs font-mono font-bold uppercase tracking-wider text-rose-300 border border-rose-500/35">
                  {activeProduct.availability}
                </div>
              )}
            </div>

            {/* Thumbnail Selectors */}
            {activeProduct.images.length > 1 && (
              <div className="flex gap-3">
                {activeProduct.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => { setActiveImageIndex(i); }}
                    className={`w-20 h-20 rounded border bg-charcoal-dark overflow-hidden transition-colors ${
                      activeImageIndex === i ? 'border-gold-accent' : 'border-navy-light/40 hover:border-silver'
                    }`}
                    id={`page-subimage-select-${i}`}
                  >
                    <img src={img} alt={`Angle ${i}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Specimen & Ordering Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono tracking-widest text-gold-accent uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {activeProduct.category}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold leading-tight uppercase mr-2">
                {activeProduct.title}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono pt-1 text-silver/65">
                <span id="individual-sku">SKU: <span className="text-white">{activeProduct.sku}</span></span>
                <span>•</span>
                <span>Era: <span className="text-white">{activeProduct.era}</span></span>
                <span>•</span>
                <span>Material: <span className="text-white">{activeProduct.material}</span></span>
              </div>
            </div>

            <div className="p-5 bg-navy-dark/60 border border-navy-light/40 rounded-md">
              <p className="text-xs font-mono text-silver/45 uppercase tracking-wider">Evaluation / Price</p>
              <p className="text-3xl sm:text-4xl font-serif text-gold-accent font-heavy mt-1">
                {formatPrice(activeProduct.price)}
              </p>
              <p className="text-[10px] text-silver/50 mt-1.5 leading-snug">
                Fully protected door-to-door courier shipping and global security insurance are included on our behalf.
              </p>
            </div>

            <p className="text-sm leading-relaxed text-silver/85">
              {activeProduct.description}
            </p>

            {/* Properties Specifications Checklist */}
            <div className="border border-navy-light/30 rounded overflow-hidden">
              <div className="px-4 py-2.5 bg-navy-dark border-b border-navy-light/30">
                <h4 className="font-mono text-xs text-gold-accent font-bold tracking-widest uppercase">Certified Relic Properties</h4>
              </div>
              <dl className="grid grid-cols-2 text-xs divide-y divide-navy-light/20 bg-charcoal-dark/35">
                <div className="p-3">
                  <dt className="font-mono text-silver/40 uppercase">Weight</dt>
                  <dd className="font-mono font-bold text-white mt-0.5">{activeProduct.weight}</dd>
                </div>
                <div className="p-3">
                  <dt className="font-mono text-silver/40 uppercase">Dimensions</dt>
                  <dd className="font-mono font-bold text-white mt-0.5">{activeProduct.dimensions}</dd>
                </div>
                <div className="p-3 border-t border-navy-light/20">
                  <dt className="font-mono text-silver/40 uppercase">Physical Condition</dt>
                  <dd className="font-serif font-semibold text-white mt-0.5">{activeProduct.condition}</dd>
                </div>
                <div className="p-3 border-t border-navy-light/20">
                  <dt className="font-mono text-silver/40 uppercase">Certification Grade</dt>
                  <dd className="font-mono font-bold text-gold-accent mt-0.5">{activeProduct.certification || 'NGC Graded / Sovereign Certificate'}</dd>
                </div>
              </dl>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3.5 pt-2">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    if (activeProduct.availability === 'Sold Out') return;
                    addToCart(activeProduct);
                    openCart();
                  }}
                  disabled={activeProduct.availability === 'Sold Out'}
                  className={`flex-1 py-4 font-serif text-sm font-bold tracking-widest uppercase shadow-lg transition-all rounded-sm flex items-center justify-center gap-2 cursor-pointer ${
                    activeProduct.availability === 'Sold Out'
                      ? 'bg-[#121418] border border-navy-light/25 text-silver/30 cursor-not-allowed'
                      : 'bg-gradient-to-r from-gold-accent to-gold-hover text-midnight hover:brightness-110 active:scale-95'
                  }`}
                  id="page-add-to-cart-button"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {activeProduct.availability === 'Sold Out' ? 'ACQUIRED / SOLD OUT' : 'ADD TO COLLECTOR CHEST'}
                </button>

                <button
                  onClick={() => toggleWatchlist(activeProduct.id)}
                  className={`px-5 py-4 border rounded-sm transition-all flex items-center justify-center gap-1.5 font-mono text-xs uppercase cursor-pointer ${
                    watchlist.includes(activeProduct.id)
                      ? 'border-rose-400/30 text-rose-400 bg-rose-950/20'
                      : 'border-navy-light/40 text-silver hover:text-white hover:border-gold-accent hover:bg-navy-dark/30'
                  }`}
                  id="page-favorite-toggle-button"
                >
                  <Heart className={`w-4 h-4 ${watchlist.includes(activeProduct.id) ? 'fill-current text-rose-400' : ''}`} />
                  {watchlist.includes(activeProduct.id) ? 'Saved' : 'Save'}
                </button>

                {/* Compare Specimen button */}
                <button
                  onClick={() => comparedIds.includes(activeProduct.id) ? onRemoveCompare?.(activeProduct.id) : onAddCompare?.(activeProduct.id)}
                  className={`px-5 py-4 border rounded-sm transition-all flex items-center justify-center gap-1.5 font-mono text-xs uppercase cursor-pointer ${
                    comparedIds.includes(activeProduct.id)
                      ? 'bg-gold-accent/15 border-gold-accent text-gold-accent'
                      : 'border-navy-light/40 text-silver hover:text-white hover:border-gold-accent hover:bg-navy-dark/30'
                  }`}
                  id="page-compare-toggle-button"
                  title="Compare with other specimens side-by-side"
                >
                  <Scale className="w-4 h-4" />
                  {comparedIds.includes(activeProduct.id) ? 'Comparing' : 'Compare'}
                </button>
              </div>

              {/* COA button line */}
              <button
                onClick={() => setIsCoaOpen(true)}
                className="w-full py-3 bg-[#0a1120] border border-[#a8823a]/40 hover:bg-[#a8823a]/10 text-gold-accent hover:text-white rounded-sm text-xs font-serif tracking-widest font-bold uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="request-specimen-coa-button"
              >
                <FileBadge className="w-4 h-4 text-gold-accent" />
                Request Official Digital COA credentials
              </button>

              {/* Social Share Sector */}
              <div className="pt-2.5 border-t border-navy-light/20 flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-silver/45 uppercase">
                  <Share2 className="w-3.5 h-3.5 text-gold-accent" />
                  <span>Share Specimen Provenance :</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {/* Copy Link Button */}
                  <button
                    onClick={handleCopyLink}
                    className="py-2 px-1 bg-navy-dark border border-navy-light/45 hover:border-gold-accent/60 text-[10px] sm:text-xs font-mono text-silver hover:text-white rounded transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    id="share-copy-link-btn"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Link className="w-3.5 h-3.5 text-gold-accent" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  {/* Share on X / Twitter */}
                  <button
                    onClick={handleShareTwitter}
                    className="py-2 px-1 bg-navy-dark border border-navy-light/45 hover:border-gold-accent/60 text-[10px] sm:text-xs font-mono text-silver hover:text-white rounded transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    id="share-twitter-btn"
                    title="Share on Twitter / X"
                  >
                    <Twitter className="w-3.5 h-3.5 text-sky-400 fill-current" />
                    <span>X / Twitter</span>
                  </button>

                  {/* Share on Facebook */}
                  <button
                    onClick={handleShareFacebook}
                    className="py-2 px-1 bg-navy-dark border border-navy-light/45 hover:border-gold-accent/60 text-[10px] sm:text-xs font-mono text-silver hover:text-white rounded transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    id="share-facebook-btn"
                    title="Share on Facebook"
                  >
                    <Facebook className="w-3.5 h-3.5 text-blue-500 fill-current" />
                    <span>Facebook</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scholarly Background & Provenance dossier sheets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-navy-light/20 bg-charcoal-dark/20 p-6 sm:p-8 rounded-lg">
          <div className="space-y-3">
            <h4 className="font-serif text-base text-white font-bold tracking-wider uppercase flex items-center gap-2">
              <Compass className="w-5 h-5 text-gold-accent" />
              Scholarly Historical Background
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed text-silver/75 pr-0 sm:pr-4">
              {activeProduct.historicalBackground}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif text-base text-white font-bold tracking-wider uppercase flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-gold-accent" />
              Documented Provenance Sheets
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed text-silver/75 italic">
              {activeProduct.provenance}
            </p>
            <div className="pt-2 flex items-center gap-2 text-[10px] font-mono text-gold-accent uppercase">
              <Award className="w-4 h-4 text-gold-accent" />
              COA Supplied • Safe Legal Pedigree
            </div>
          </div>
        </div>

        {/* Dynamic Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-12 mt-8 border-t border-navy-light/15 space-y-8 select-none">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="space-y-1">
                <span className="inline-block text-[9px] font-mono tracking-widest text-[#d4af37]/80 uppercase bg-[#d4af37]/15 px-2.5 py-0.5 rounded border border-[#d4af37]/20">
                  Curatorial Selection
                </span>
                <h4 className="font-serif text-lg sm:text-xl text-white font-bold tracking-widest uppercase flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-gold-accent shrink-0 animate-pulse" />
                  Cabinet Companion treasures
                </h4>
              </div>
              <p className="text-[11px] font-sans text-silver/45 uppercase tracking-wider">
                Ancient artifacts matching this epoch & pedigree
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setSelectedProductId(p.id);
                    setView('product');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group relative bg-[#090d16] border border-navy-light/35 hover:border-[#d4af37]/65 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#d4af37]/5 transition-all duration-300 flex flex-col cursor-pointer"
                >
                  {/* Decorative golden accent corner ribbon for premium feel */}
                  <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden pointer-events-none z-10 transition-transform group-hover:scale-105 duration-300">
                    <div className="absolute top-2.5 right-[-24px] transform rotate-45 bg-gradient-to-r from-gold-accent to-yellow-600/90 text-midnight text-[8px] font-mono font-black uppercase py-0.5 px-6 tracking-wider text-center shadow">
                      {p.material}
                    </div>
                  </div>

                  {/* Image container with subtle visual overlay */}
                  <div className="aspect-[4/3] bg-midnight border-b border-navy-light/20 relative overflow-hidden shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/50 to-transparent opacity-60 z-10" />
                    <img 
                      src={p.images[0]} 
                      alt={p.title} 
                      className="w-full h-full object-cover group-hover:scale-110 duration-500 ease-out transition-transform" 
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Content Block */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider text-silver/55">
                        <span>{p.category}</span>
                        <span className="text-[#d4af37]">•</span>
                        <span>{p.era}</span>
                      </div>
                      
                      <h5 className="font-serif text-sm sm:text-base font-bold text-white group-hover:text-gold-accent transition-colors duration-200 line-clamp-2">
                        {p.title}
                      </h5>
                    </div>

                    <div className="pt-3 border-t border-navy-light/15 flex items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-mono text-silver/40 uppercase block leading-none">Catalog Appraisal</span>
                        <p className="text-sm sm:text-base text-gold-accent font-mono font-bold">{formatPrice(p.price)}</p>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#d4af37] font-semibold tracking-wider uppercase group-hover:translate-x-1 transition-transform duration-200">
                        Examine Specimen ➔
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed Items / Browsed Log */}
        {recentlyViewedProducts.length > 0 && (
          <div className="pt-8 border-t border-navy-light/10 space-y-6">
            <div>
              <h4 className="font-serif text-base text-silver/60 font-bold tracking-widest uppercase">Your Browsed Specimen Log</h4>
              <div className="w-12 h-0.5 bg-navy-light mt-1" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {recentlyViewedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setSelectedProductId(p.id);
                    setView('product');
                    // To support shifting view
                  }}
                  className="group p-2 bg-[#121418]/50 border border-navy-light/15 rounded flex items-center gap-3 cursor-pointer hover:border-silver/20"
                >
                  <img src={p.images[0]} alt={p.title} className="w-10 h-10 object-cover rounded bg-midnight border border-navy-light/15 shrink-0" />
                  <div className="min-w-0">
                    <h5 className="font-serif text-[11px] font-bold text-silver/80 truncate">{p.title}</h5>
                    <p className="text-[10px] text-gold-accent font-mono mt-0.5">{formatPrice(p.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificate of Authenticity Modal */}
        <COAModal 
          product={activeProduct} 
          isOpen={isCoaOpen} 
          onClose={() => setIsCoaOpen(false)} 
        />

      </div>
    </div>
  );
};
