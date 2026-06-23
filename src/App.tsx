import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Breadcrumbs } from './components/Breadcrumbs';
import { BackToTop } from './components/BackToTop';
import { CompareSpecimens } from './components/CompareSpecimens';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomeView } from './views/HomeView';
import { ShopView } from './views/ShopView';
import { ProductView } from './views/ProductView';
import { AboutView } from './views/AboutView';
import { AccountView } from './views/AccountView';
import { ContactView } from './views/ContactView';
import { CheckoutView } from './views/CheckoutView';
import { CartView } from './views/CartView';
import { AuctionsView } from './views/AuctionsView';
import { FAQView } from './views/FAQView';
import { SecurityStandardsView } from './views/SecurityStandardsView';
import { TermsOfStewardshipView } from './views/TermsOfStewardshipView';
import { PrivacyTreatyView } from './views/PrivacyTreatyView';
import { motion, AnimatePresence } from 'motion/react';

const GalleryAppContent: React.FC = () => {
  const [currentView, setView] = useState<string>('home');
  const { clearCart } = useApp();
  const [cartOpen, setCartOpen] = useState(false);

  // Deep linking IDs for product detail and lot detail clicks
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Global compare list states
  const [comparedProductIds, setComparedProductIds] = useState<string[]>([]);

  const handleAddCompare = (id: string) => {
    setComparedProductIds((prev) => {
      if (prev.includes(id)) return prev;
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleRemoveCompare = (id: string) => {
    setComparedProductIds((prev) => prev.filter((x) => x !== id));
  };

  const handleClearCompare = () => {
    setComparedProductIds([]);
  };

  const handleRouteViewChange = (v: string) => {
    setView(v);
    // Clear sub-links on view shift
    if (v !== 'shop' && v !== 'product' && v !== 'cart') {
      setSelectedProductId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeView 
            setView={handleRouteViewChange} 
            setSelectedProductId={setSelectedProductId} 
          />
        );
      case 'shop':
        return (
          <ShopView 
            setSelectedProductId={setSelectedProductId} 
            setView={handleRouteViewChange}
            comparedIds={comparedProductIds}
            onAddCompare={handleAddCompare}
            onRemoveCompare={handleRemoveCompare}
          />
        );
      case 'product':
        return (
          <ProductView 
            productId={selectedProductId} 
            setView={handleRouteViewChange} 
            setSelectedProductId={setSelectedProductId}
            openCart={() => setCartOpen(true)} 
            comparedIds={comparedProductIds}
            onAddCompare={handleAddCompare}
            onRemoveCompare={handleRemoveCompare}
          />
        );
      case 'about':
        return <AboutView />;
      case 'faq':
        return <FAQView />;
      case 'security-standards':
        return <SecurityStandardsView />;
      case 'terms-of-stewardship':
        return <TermsOfStewardshipView />;
      case 'privacy-treaty':
        return <PrivacyTreatyView />;
      case 'auctions':
        return <AuctionsView />;
      case 'contact':
        return <ContactView />;
      case 'account':
        return <AccountView setView={handleRouteViewChange} setSelectedProductId={setSelectedProductId} />;
      case 'checkout':
        return (
          <CheckoutView 
            setView={handleRouteViewChange} 
            onOrderCompleted={() => {
              clearCart();
            }} 
          />
        );
      case 'cart':
        return (
          <CartView 
            setView={handleRouteViewChange} 
            setSelectedProductId={setSelectedProductId} 
          />
        );
      default:
        return (
          <HomeView 
            setView={handleRouteViewChange} 
            setSelectedProductId={setSelectedProductId} 
          />
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-midnight text-silver flex flex-col justify-between selection:bg-gold-accent selection:text-midnight">
      {/* 1. Brand Navigation Header */}
      <Navbar 
        setView={handleRouteViewChange} 
        openCart={() => setCartOpen(true)} 
        currentView={currentView} 
      />

      {/* 2. Primary Route Viewport (with Micro Animation Fades) */}
      <main className="flex-grow">
        <Breadcrumbs 
          currentView={currentView}
          setView={handleRouteViewChange}
          selectedProductId={selectedProductId}
          setSelectedProductId={setSelectedProductId}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            id="active-route-viewport"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Sliding Shopping Cart Drawer */}
      <CartDrawer 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        onCheckout={() => {
          setCartOpen(false);
          handleRouteViewChange('checkout');
        }} 
        onViewCart={() => {
          setCartOpen(false);
          handleRouteViewChange('cart');
        }}
      />

      {/* 4. Brand Legacy Footer */}
      <Footer 
        setView={handleRouteViewChange} 
      />

      {/* 5. Back to Top Floating Action Trigger */}
      <BackToTop />

      {/* 6. Specimen Compare overlay */}
      <CompareSpecimens 
        comparedIds={comparedProductIds}
        onRemove={handleRemoveCompare}
        onClear={handleClearCompare}
        setView={handleRouteViewChange}
        setSelectedProductId={setSelectedProductId}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <GalleryAppContent />
    </AppProvider>
  );
}
