import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Currency } from '../types';
import { 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  LogOut,
  Heart,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
  openCart: () => void;
  openAuthModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, openCart, openAuthModal }) => {
  const { currency, setCurrency, cart, currentUser, logoutUser, watchlist, filters, setFilters } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchText, setSearchText] = useState(filters.searchQuery);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  useEffect(() => {
    setSearchText(filters.searchQuery);
  }, [filters.searchQuery]);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { label: 'Home', view: 'home' },
    { label: 'Shop Gallery', view: 'shop' },
    { label: 'Auctions', view: 'auctions' },
    { label: 'About Us', view: 'about' },
  ];

  const handleNavClick = (view: string) => {
    setView(view);
    setMobileMenuOpen(false);
    setShowMobileSearch(false);
  };

  const selectCurrency = (curr: Currency) => {
    setCurrency(curr);
    setCurrencyDropdownOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-midnight/95 backdrop-blur-md border-b border-navy-light/40 shadow-lg select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          
          {/* 1. Logo Section (Responsive scaling) */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer py-1" 
            onClick={() => handleNavClick('home')}
          >
            <div className="flex flex-col items-start">
              <span className="font-serif text-sm sm:text-lg md:text-xl xl:text-2xl font-bold tracking-widest text-[#f3f4f6] flex items-center gap-1">
                NBJ <span className="text-gold-accent font-light">Art Gallery</span>
              </span>
              <span className="font-mono text-[6px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.25em] text-silver/60 uppercase block leading-none">
                Numismatics & Antiquities
              </span>
            </div>
          </div>

          {/* 2. Desktop Navigation Links (Centered, visible on lg and up) */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 mx-auto">
            {navLinks.map((link) => (
              <button
                key={link.view}
                onClick={() => handleNavClick(link.view)}
                className={`relative py-2 font-serif text-xs xl:text-sm tracking-widest uppercase transition-colors duration-300 ${
                  currentView === link.view
                    ? 'text-gold-accent font-bold'
                    : 'text-silver/80 hover:text-white'
                }`}
              >
                {link.label}
                {currentView === link.view && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-accent"
                    layoutId="activeNavLine"
                  />
                )}
              </button>
            ))}
          </div>

          {/* 3. Global Control & Search Actions Block (Always responsive) */}
          <div className="flex items-center space-x-1.5 sm:space-x-3.5 ml-auto lg:ml-0">
            
            {/* Inline Search Bar on wide devices (sm & up, otherwise toggled slide-down) */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search coins, relics..."
                value={searchText}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchText(val);
                  setFilters(prev => ({ ...prev, searchQuery: val }));
                  if (currentView !== 'shop') {
                    setView('shop');
                  }
                }}
                className="w-28 focus:w-40 xl:w-44 xl:focus:w-56 bg-navy-dark/60 text-white placeholder-silver/45 text-xs pl-8 pr-7 py-2 border border-navy-light/40 rounded focus:border-gold-accent/70 focus:outline-none transition-all duration-300 font-sans"
              />
              <Search className="w-3.5 h-3.5 text-gold-accent/75 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchText && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchText('');
                    setFilters(prev => ({ ...prev, searchQuery: '' }));
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-silver/40 hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Mobile Search Toggle (Visible on screens smaller than md) */}
            <button
              onClick={() => { setShowMobileSearch(!showMobileSearch); setMobileMenuOpen(false); }}
              className="p-1.5 text-silver/80 hover:text-gold-accent transition-colors md:hidden cursor-pointer"
              title="Toggle Search Box"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Multi-Currency Dropdown (All devices, borderless & sleek) */}
            <div className="relative">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-0.5 px-1.5 py-1.5 rounded text-[11px] sm:text-xs font-mono text-silver hover:text-gold-accent transition-colors bg-navy-dark/40 border border-navy-light/25 hover:border-gold-accent/30 cursor-pointer"
                id="currency-selector"
              >
                {currency}
                <ChevronDown className="w-3 h-3 text-silver/50" />
              </button>

              <AnimatePresence>
                {currencyDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setCurrencyDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 mt-1.5 w-24 rounded bg-navy-dark border border-navy-light/85 shadow-2xl z-50 overflow-hidden"
                    >
                      {(['USD', 'AED', 'EUR', 'GBP'] as Currency[]).map((curr) => (
                        <button
                          key={curr}
                          onClick={() => selectCurrency(curr)}
                          className={`w-full text-left px-3 py-2 text-xs font-mono transition-colors ${
                            currency === curr 
                              ? 'bg-navy-light text-gold-accent font-bold' 
                              : 'text-silver/85 hover:bg-navy-light/40 hover:text-white'
                          }`}
                        >
                          {curr}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Favorites Icon (Always persistent on desktop, hidden on mobile view) */}
            <button
              onClick={() => handleNavClick('account')}
              className={`hidden md:inline-flex relative p-1.5 rounded transition-colors ${
                watchlist.length > 0 ? 'text-rose-400' : 'text-silver/80 hover:text-rose-400'
              }`}
              title="My Wishlist"
              id="watchlist-indicator"
            >
              <Heart className={`w-4.5 h-4.5 sm:w-5 h-5 ${watchlist.length > 0 ? 'fill-current text-rose-400' : ''}`} />
              {watchlist.length > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[14px] h-[14px] text-[8px] font-bold text-white bg-rose-500 rounded-full px-0.5 shadow-sm">
                  {watchlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Drawer Trigger (Always persistent on all devices) */}
            <button
              onClick={openCart}
              className="relative p-1.5 text-silver hover:text-gold-accent transition-colors"
              id="cart-toggle"
              title="View Cart"
            >
              <ShoppingBag className="w-4.5 h-4.5 sm:w-5 h-5" />
              {cartItemsCount > 0 && (
                <motion.span
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[14px] h-[14px] text-[8px] font-bold text-midnight bg-gold-accent rounded-full shadow px-0.5"
                >
                  {cartItemsCount}
                </motion.span>
              )}
            </button>

            {/* User Profile / Access Trigger (Always persistent on all devices) */}
            <div className="relative">
              {currentUser ? (
                <div>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-1 p-1.5 rounded text-silver hover:text-gold-accent transition-colors cursor-pointer"
                    id="profile-dropdown-button"
                  >
                    <User className="w-4.5 h-4.5 sm:w-5 h-5 text-gold-accent" />
                    <span className="hidden md:inline font-serif text-xs max-w-[70px] truncate">{currentUser.firstName}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-silver/60 hidden md:block" />
                  </button>

                  <AnimatePresence>
                    {userDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setUserDropdownOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          className="absolute right-0 mt-1.5 w-44 rounded bg-navy-dark border border-navy-light/80 shadow-2xl z-50 overflow-hidden text-left"
                        >
                          <div className="px-4 py-2 bg-midnight/30 border-b border-navy-light/40">
                            <p className="text-[10px] text-silver/50 font-mono">COLLECTOR ID</p>
                            <p className="text-xs text-gold-accent font-serif font-bold truncate leading-tight mt-0.5">
                              {currentUser.firstName} {currentUser.lastName}
                            </p>
                          </div>
                          
                          <button
                            onClick={() => { handleNavClick('account'); setUserDropdownOpen(false); }}
                            className="w-full text-left px-4 py-2.5 text-xs text-silver/80 hover:bg-navy-light/40 hover:text-white transition-colors"
                          >
                            Collector Dashboard
                          </button>
                          
                          <button
                            onClick={() => { handleNavClick('account'); setUserDropdownOpen(false); }}
                            className="w-full text-left px-4 py-2.5 text-xs text-silver/80 hover:bg-navy-light/40 hover:text-white transition-colors"
                          >
                            Saved Bids & Wishlist
                          </button>

                          <button
                            onClick={() => { logoutUser(); setUserDropdownOpen(false); handleNavClick('home'); }}
                            className="w-full text-left px-4 py-2.5 text-xs text-rose-400 hover:bg-navy-light/40 transition-colors flex items-center gap-1.5 border-t border-navy-light/30"
                          >
                            <LogOut className="w-3 h-3" />
                            Sign Out
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  onClick={() => openAuthModal ? openAuthModal() : setView('account')}
                  className="p-1.5 text-silver hover:text-gold-accent transition-colors flex items-center justify-center cursor-pointer"
                  id="navbar-sigin-button"
                  title="Collector Login"
                >
                  <User className="w-4.5 h-4.5 sm:w-5 h-5" />
                </button>
              )}
            </div>

            {/* Mobile Hamburg menu Drawer Icon (Visible on screens smaller than lg) */}
            <button
              onClick={() => { setMobileMenuOpen(!mobileMenuOpen); setShowMobileSearch(false); }}
              className="p-1.5 text-silver hover:text-white lg:hidden cursor-pointer"
              id="mobile-menu-toggle"
              title="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* Slide-down Search Bar (Visible below the main row ONLY on mobile/tablet when search toggle is active) */}
      <AnimatePresence>
        {showMobileSearch && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-navy-dark border-b border-navy-light/40 px-4 py-2.5"
          >
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search antiquities, early coinage, era..."
                value={searchText}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchText(val);
                  setFilters(prev => ({ ...prev, searchQuery: val }));
                  if (currentView !== 'shop') {
                    setView('shop');
                  }
                }}
                className="w-full bg-midnight text-white placeholder-silver/45 text-xs pl-9 pr-8 py-2 border border-navy-light/60 rounded focus:border-gold-accent focus:outline-none"
              />
              <Search className="w-3.5 h-3.5 text-gold-accent/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchText && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchText('');
                    setFilters(prev => ({ ...prev, searchQuery: '' }));
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-silver/40 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hamburger Mobile Menu Drawer Content (Smooth slide down drawer) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy-dark border-t border-navy-light/40 shadow-inner"
          >
            <div className="px-4 py-4 space-y-2">
              
              {/* Drawer Search Box */}
              <div className="relative w-full mb-3">
                <input
                  type="text"
                  placeholder="Search and filter gallery listings..."
                  value={searchText}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSearchText(val);
                    setFilters(prev => ({ ...prev, searchQuery: val }));
                    if (currentView !== 'shop') {
                      setView('shop');
                    }
                  }}
                  className="w-full bg-midnight border border-navy-light/60 text-white placeholder-silver/40 text-xs pl-9 pr-8 py-2.5 rounded focus:border-gold-accent focus:outline-none"
                />
                <Search className="w-3.5 h-3.5 text-gold-accent/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                {searchText && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchText('');
                      setFilters(prev => ({ ...prev, searchQuery: '' }));
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-silver/40 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Navigation Links */}
              <div className="grid grid-cols-1 gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.view}
                    onClick={() => handleNavClick(link.view)}
                    className={`w-full text-left py-2.5 px-3 rounded text-sm font-serif tracking-widest uppercase transition-colors ${
                      currentView === link.view
                        ? 'bg-navy-light text-gold-accent font-bold shadow-sm'
                        : 'text-silver hover:bg-navy-light/30 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                
                {currentUser ? (
                  <button
                    onClick={() => handleNavClick('account')}
                    className="w-full text-left py-3 px-3 rounded text-sm font-serif tracking-widest uppercase text-[#cfd4dc] hover:bg-navy-light/30 flex items-center justify-between border-t border-navy-light/30 mt-2 pt-3"
                  >
                    <span>My Dashboard ({currentUser.firstName})</span>
                    <Heart className="w-4 h-4 text-gold-accent fill-current" />
                  </button>
                ) : (
                  <button
                    onClick={() => { setMobileMenuOpen(false); openAuthModal ? openAuthModal() : setView('account'); }}
                    className="w-full text-left py-3 px-3 rounded text-sm font-serif tracking-widest uppercase text-gold-accent hover:bg-navy-light/30 flex items-center justify-between border-t border-navy-light/30 mt-2 pt-3"
                  >
                    <span>Collector Sign-in</span>
                    <User className="w-4 h-4 text-gold-accent" />
                  </button>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
