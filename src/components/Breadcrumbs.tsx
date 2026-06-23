import React from 'react';
import { useApp } from '../context/AppContext';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  currentView: string;
  setView: (view: string) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  currentView,
  setView,
  selectedProductId,
  setSelectedProductId,
}) => {
  const { products, filters, setFilters } = useApp();

  // If we are on the Home screen, do not render breadcrumbs
  if (currentView === 'home') {
    return null;
  }

  const activeProduct = products.find((p) => p.id === selectedProductId);

  // Generate breadcrumb path steps based on active view
  const steps: Array<{ label: string; onClick?: () => void; isCurrent?: boolean }> = [];

  // Home is always the root
  steps.push({
    label: 'Home',
    onClick: () => {
      setFilters((prev) => ({ ...prev, category: '' }));
      setSelectedProductId(null);
      setView('home');
    },
  });

  if (currentView === 'shop') {
    if (filters.category && filters.category !== 'All') {
      steps.push({
        label: 'Shop Gallery',
        onClick: () => {
          setFilters((prev) => ({ ...prev, category: '' }));
          setView('shop');
        },
      });
      steps.push({
        label: filters.category,
        isCurrent: true,
      });
    } else {
      steps.push({
        label: 'Shop Gallery',
        isCurrent: true,
      });
    }
  } else if (currentView === 'product') {
    steps.push({
      label: 'Shop Gallery',
      onClick: () => {
        setFilters((prev) => ({ ...prev, category: '' }));
        setSelectedProductId(null);
        setView('shop');
      },
    });

    if (activeProduct) {
      steps.push({
        label: activeProduct.category,
        onClick: () => {
          setFilters((prev) => ({ ...prev, category: activeProduct.category }));
          setSelectedProductId(null);
          setView('shop');
        },
      });
      steps.push({
        label: activeProduct.title,
        isCurrent: true,
      });
    } else {
      steps.push({
        label: 'Relic Details',
        isCurrent: true,
      });
    }
  } else if (currentView === 'about') {
    steps.push({
      label: 'About Our Gallery',
      isCurrent: true,
    });
  } else if (currentView === 'auctions') {
    steps.push({
      label: 'Auctions',
      isCurrent: true,
    });
  } else if (currentView === 'contact') {
    steps.push({
      label: 'Contact Us',
      isCurrent: true,
    });
  } else if (currentView === 'faq') {
    steps.push({
      label: 'Registrar FAQ',
      isCurrent: true,
    });
  } else if (currentView === 'security-standards') {
    steps.push({
      label: 'Security Standards',
      isCurrent: true,
    });
  } else if (currentView === 'terms-of-stewardship') {
    steps.push({
      label: 'Terms of Stewardship',
      isCurrent: true,
    });
  } else if (currentView === 'privacy-treaty') {
    steps.push({
      label: 'Privacy Treaty',
      isCurrent: true,
    });
  } else if (currentView === 'account') {
    steps.push({
      label: 'Collector Profile',
      isCurrent: true,
    });
  } else if (currentView === 'cart') {
    steps.push({
      label: 'Shopping Cart',
      isCurrent: true,
    });
  } else if (currentView === 'checkout') {
    steps.push({
      label: 'Shopping Cart',
      onClick: () => setView('cart'),
    });
    steps.push({
      label: 'Checkout',
      isCurrent: true,
    });
  } else {
    // Fallback for any other custom views
    steps.push({
      label: currentView.charAt(0).toUpperCase() + currentView.slice(1),
      isCurrent: true,
    });
  }

  return (
    <div className="bg-midnight border-b border-navy-light/15 py-3 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center space-x-1.5 sm:space-x-2.5 overflow-x-auto scrollbar-none py-0.5" aria-label="Breadcrumb">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            return (
              <React.Fragment key={index}>
                {index > 0 && (
                  <ChevronRight className="w-3.5 h-3.5 text-silver/30 shrink-0 select-none" />
                )}
                
                {step.isCurrent ? (
                  <span 
                    className="font-serif text-[11px] sm:text-xs font-semibold text-gold-accent tracking-wider uppercase truncate max-w-[180px] sm:max-w-[280px]"
                    aria-current="page"
                  >
                    {step.label}
                  </span>
                ) : (
                  <button
                    onClick={step.onClick}
                    className="flex items-center gap-1 font-serif text-[11px] sm:text-xs text-silver/60 hover:text-white uppercase tracking-wider transition-colors focus:outline-none shrink-0"
                  >
                    {index === 0 && <Home className="w-3 h-3 text-silver/45" />}
                    <span>{step.label}</span>
                  </button>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
