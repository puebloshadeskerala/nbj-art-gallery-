import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { 
  Search, 
  Sparkles, 
  Heart, 
  ChevronRight, 
  RotateCcw, 
  Info,
  SlidersHorizontal
} from 'lucide-react';
import { motion } from 'motion/react';

interface ShopViewProps {
  setSelectedProductId: (id: string | null) => void;
  setView: (view: string) => void;
  comparedIds?: string[];
  onAddCompare?: (id: string) => void;
  onRemoveCompare?: (id: string) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({ 
  setSelectedProductId, 
  setView,
  comparedIds = [],
  onAddCompare,
  onRemoveCompare
}) => {
  const { 
    products, 
    formatPrice, 
    watchlist, 
    toggleWatchlist, 
    filters, 
    setFilters, 
    resetFilters 
  } = useApp();

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const saved = localStorage.getItem('nbj_recently_viewed');
    return saved ? JSON.parse(saved) : [];
  });

  const [sortBy, setSortBy] = useState<string>('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const trackRecentlyViewed = (id: string) => {
    setRecentlyViewed(prev => {
      const updated = [id, ...prev.filter(item => item !== id)].slice(0, 4);
      localStorage.setItem('nbj_recently_viewed', JSON.stringify(updated));
      return updated;
    });
  };

  // Click handler to route to the individual product page
  const handleViewProduct = (id: string) => {
    setSelectedProductId(id);
    trackRecentlyViewed(id);
    setView('product');
  };

  // Unique filter values derived dynamically from dataset
  const eras = ['All', ...new Set(products.map(p => p.era).filter(Boolean))];
  const materials = ['All', ...new Set(products.map(p => p.material).filter(Boolean))];
  const categories = ['All', 'Ancient Coins', 'Islamic Coins', 'World Coins', 'Antiquities', 'Artifacts', 'Medals & Tokens'];

  // Apply filters
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) || 
                          p.sku.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
                          (p.era && p.era.toLowerCase().includes(filters.searchQuery.toLowerCase())) ||
                          (p.material && p.material.toLowerCase().includes(filters.searchQuery.toLowerCase())) ||
                          (p.category && p.category.toLowerCase().includes(filters.searchQuery.toLowerCase()));
                          
    const matchesCategory = filters.category === 'All' || p.category === filters.category;
    const matchesEra = filters.era === 'All' || p.era.includes(filters.era);
    const matchesMaterial = filters.material === 'All' || p.material === filters.material;
    const matchesAvailability = filters.availability === 'All' || p.availability === filters.availability;
    const matchesPrice = p.price >= filters.priceMin && p.price <= filters.priceMax;

    return matchesSearch && matchesCategory && matchesEra && matchesMaterial && matchesAvailability && matchesPrice;
  });

  // Apply sorting over filtered products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low-high') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high-low') {
      return b.price - a.price;
    }
    if (sortBy === 'newest') {
      const numA = parseInt(a.id.replace(/\D/g, ''), 10) || 0;
      const numB = parseInt(b.id.replace(/\D/g, ''), 10) || 0;
      return numB - numA; // higher ID numbers are newer seed products
    }
    if (sortBy === 'popularity') {
      return b.viewsCount - a.viewsCount;
    }
    return 0; // Default Featured
  });

  return (
    <div className="bg-midnight min-h-screen text-silver py-8 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Mobile Filter Toggle Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="w-full px-4 py-3 bg-charcoal-dark border border-navy-light/45 hover:border-gold-accent/40 rounded-lg font-serif text-[11px] sm:text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-between cursor-pointer text-gold-accent"
            id="mobile-filter-collapsible-trigger"
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Advanced Filters / Specifications
            </span>
            <span>{showMobileFilters ? 'Hide ✕' : 'Show 𐎔'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Column Sidebar: Filters */}
          <div className={`${showMobileFilters ? 'block' : 'hidden'} lg:block lg:col-span-1 bg-charcoal-dark border border-navy-light/45 rounded-lg p-5 space-y-6`}>
            
            <div className="flex items-center justify-between pb-3 border-b border-navy-light/35">
              <h3 className="font-serif text-sm font-bold text-white tracking-widest uppercase">Advanced Filters</h3>
              <button
                onClick={resetFilters}
                className="p-1 rounded-sm text-silver/50 hover:text-rose-400 hover:bg-navy-light/20 transition-all flex items-center gap-1 font-mono text-[10px] tracking-wider uppercase focus:outline-none focus:ring-1"
                id="reset-filter-side"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                RESET
              </button>
            </div>

            {/* Price Range Slider */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono tracking-wider text-silver/50 uppercase">
                Price Boundary
              </label>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-white mt-1.5 bg-navy-dark p-2 rounded">
                <span>{formatPrice(filters.priceMin)}</span>
                <span>-</span>
                <span>{formatPrice(filters.priceMax)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="15000"
                step="250"
                value={filters.priceMax}
                onChange={(e) => setFilters({ ...filters, priceMax: Number(e.target.value) })}
                className="w-full text-gold-accent h-1 bg-navy-light rounded-lg appearance-none cursor-ew-resize accent-gold-accent mt-3"
                id="price-range-slider"
              />
            </div>

            {/* Categories */}
            <div className="space-y-2.5">
              <label className="block text-[11px] font-mono tracking-wider text-silver/50 uppercase">
                Relic Category
              </label>
              <div className="flex flex-col space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilters({ ...filters, category: cat })}
                    className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors ${
                      filters.category === cat 
                        ? 'bg-navy-light text-gold-accent font-semibold font-serif tracking-widest uppercase text-[10px]' 
                        : 'text-silver/70 hover:bg-navy-dark/40 hover:text-white'
                    }`}
                    id={`filter-cat-${cat}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Materials */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono tracking-wider text-silver/50 uppercase">
                Metal / Material
              </label>
              <select
                value={filters.material}
                onChange={(e) => setFilters({ ...filters, material: e.target.value })}
                className="w-full px-2.5 py-2 bg-navy-dark border border-navy-light/50 rounded text-xs text-silver outline-none focus:border-gold-accent focus:text-white"
                id="material-filter-select"
              >
                <option value="All">All Alloys/Materials</option>
                {materials.filter(m => m !== 'All').map(mat => (
                  <option key={mat} value={mat}>{mat}</option>
                ))}
              </select>
            </div>

            {/* Era selection */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono tracking-wider text-silver/50 uppercase">
                Time / Epoch
              </label>
              <select
                value={filters.era}
                onChange={(e) => setFilters({ ...filters, era: e.target.value })}
                className="w-full px-2.5 py-2 bg-navy-dark border border-navy-light/50 rounded text-xs text-silver outline-none focus:border-gold-accent focus:text-white"
                id="era-filter-select"
              >
                <option value="All">All Historical Eras</option>
                {eras.filter(e => e !== 'All').map(er => (
                  <option key={er} value={er}>{er}</option>
                ))}
              </select>
            </div>

            {/* Stock availability */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono tracking-wider text-silver/50 uppercase">
                Availability
              </label>
              <select
                value={filters.availability}
                onChange={(e) => setFilters({ ...filters, availability: e.target.value })}
                className="w-full px-2.5 py-2 bg-navy-dark border border-navy-light/50 rounded text-xs text-silver outline-none focus:border-gold-accent focus:text-white"
                id="availability-filter-select"
              >
                <option value="All">All Inventory Logs</option>
                <option value="In Stock">In Stock / Reservable</option>
                <option value="Reserved">Reserved</option>
                <option value="Sold Out">Sold Out</option>
              </select>
            </div>

            <div className="pt-4 border-t border-navy-light/20 text-center font-mono text-[9px] text-silver/45">
              Dossier updates synched with legal Dubai registrar records.
            </div>
          </div>

          {/* Right Column: Search Box, Grid results */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-silver/50" />
              <input
                type="text"
                placeholder="Appraise and search by SKU number series, dynasty origins, gold assays..."
                value={filters.searchQuery}
                onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-charcoal-dark border border-navy-light/40 rounded text-sm text-white placeholder-silver/35 outline-none focus:border-gold-accent transition-colors shadow-inner"
                id="shop-search-field"
              />
            </div>

            {/* Metric header info with Sorting selection */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-navy-dark/15 p-3 rounded border border-navy-light/20 gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-silver/60">
                  EXHIBITED LISTINGS CONCURRENT: <span className="text-gold-accent font-semibold">{filteredProducts.length} certified</span>
                </span>
                {filters.category !== 'All' && (
                  <span className="text-[10px] font-mono tracking-widest text-gold-accent uppercase bg-navy-light/50 px-2.5 py-0.5 rounded border border-gold-accent/25">
                    {filters.category}
                  </span>
                )}
              </div>

              {/* Elegant Sorting Dropdown */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <label htmlFor="shop-sort-select" className="text-[10px] font-mono text-silver/45 uppercase tracking-widest shrink-0">
                  SORT BY:
                </label>
                <select
                  id="shop-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-2.5 py-1.5 bg-navy-dark border border-navy-light/45 rounded text-xs text-silver outline-none focus:border-gold-accent focus:text-white cursor-pointer w-full sm:w-56 font-serif uppercase tracking-widest font-bold text-center"
                >
                  <option value="featured">❈ FEATURED EXHIBITS</option>
                  <option value="popularity">★ VISUAL INTEREST ESTIMATE</option>
                  <option value="price-low-high">▲ VALUE: LOW TO HIGH</option>
                  <option value="price-high-low">▼ VALUE: HIGH TO LOW</option>
                  <option value="newest">✦ NEWEST ACQUISITIONS</option>
                </select>
              </div>
            </div>

            {/* No results back */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-navy-light/25 rounded-md">
                <Info className="w-8 h-8 text-silver/45 mx-auto mb-2" />
                <p className="font-serif text-silver uppercase text-sm tracking-widest">No matching relics cataloged</p>
                <p className="text-xs text-silver/45 mt-1 max-w-sm mx-auto p-1 leading-relaxed">
                  Refine your price range filters, material drop-downs, or typing constraints. Our appraisers load new ancient coin batches daily.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 px-4 py-2 bg-navy-light text-xs text-gold-accent hover:text-white font-mono rounded transition-colors uppercase cursor-pointer"
                  id="no-results-clear"
                >
                  WIPE RECENT FILTERS
                </button>
              </div>
            ) : (
              
              /* Bento Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((p) => {
                  const isFavorite = watchlist.includes(p.id);
                  const isCompared = comparedIds.includes(p.id);
                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="group bg-charcoal-dark border border-navy-light/35 flex flex-col justify-between rounded shadow shadow-navy-dark/90 relative overflow-hidden"
                    >
                      {/* Saved Heart indicator */}
                      <button
                        onClick={() => toggleWatchlist(p.id)}
                        className={`absolute top-2.5 right-2.5 z-20 p-2 rounded-full border bg-midnight/80 transition-colors focus:outline-none focus:ring-1 ${
                          isFavorite ? 'text-rose-400 border-rose-400/20' : 'text-silver/50 border-silver/10 hover:text-white hover:border-gold-accent'
                        }`}
                        id={`shop-save-${p.id}`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current text-rose-400' : ''}`} />
                      </button>

                      {/* Top Area: Image */}
                      <div
                        className="aspect-square bg-midnight border-b border-navy-light/20 overflow-hidden relative cursor-pointer"
                        onClick={() => handleViewProduct(p.id)}
                      >
                        <img
                          src={p.images[0]}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {p.availability !== 'In Stock' && (
                          <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-black/75 rounded text-[9px] font-mono tracking-wider font-bold uppercase text-gold-accent border border-gold-accent/20">
                            {p.availability}
                          </div>
                        )}
                      </div>

                      {/* Bottom Area: Specs */}
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[9px] font-mono text-silver/45 tracking-widest uppercase">{p.category}</span>
                            
                            {/* Compare Trigger button */}
                            <button
                              onClick={() => isCompared ? onRemoveCompare?.(p.id) : onAddCompare?.(p.id)}
                              className={`text-[8.5px] font-mono px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                                isCompared 
                                  ? 'bg-gold-accent/10 border-gold-accent text-gold-accent font-semibold' 
                                  : 'border-navy-light/45 text-silver/40 hover:border-gold-accent/40 hover:text-white'
                              }`}
                              title={isCompared ? 'Comparing relic' : 'Add to side-by-side compare'}
                              id={`shop-compare-${p.id}`}
                            >
                              {isCompared ? '✓ Comparing' : '+ Compare'}
                            </button>
                          </div>
                          <h4
                            onClick={() => handleViewProduct(p.id)}
                            className="font-serif text-sm tracking-wide font-semibold text-white cursor-pointer hover:text-gold-accent transition-all leading-snug hover:underline"
                          >
                            {p.title}
                          </h4>
                          <p className="text-[10px] font-mono text-silver/50 uppercase leading-snug">
                            {p.era} • {p.material}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-navy-light/15 flex justify-between items-center">
                          <span className="font-serif text-sm text-gold-accent font-bold">
                            {formatPrice(p.price)}
                          </span>
                          
                          <button
                            onClick={() => handleViewProduct(p.id)}
                            className="text-[10px] font-mono tracking-widest text-silver hover:text-white font-heavy flex items-center gap-0.5 uppercase focus:outline-none"
                          >
                            STUDY SPECIMEN
                            <ChevronRight className="w-4 h-4 text-gold-accent" />
                          </button>
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
