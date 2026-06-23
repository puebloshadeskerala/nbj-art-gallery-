import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ArrowLeft, 
  Lock, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  Award,
  Compass
} from 'lucide-react';
import { motion } from 'motion/react';

interface CartViewProps {
  setView: (view: string) => void;
  setSelectedProductId: (id: string | null) => void;
}

export const CartView: React.FC<CartViewProps> = ({ setView, setSelectedProductId }) => {
  const { 
    cart, 
    formatPrice, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    toggleWatchlist, 
    watchlist 
  } = useApp();

  const totalUSD = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setView('product');
  };

  return (
    <div className="bg-midnight min-h-screen text-silver py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Breadcrumb & Back */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-navy-light/10 pb-6">
          <button
            onClick={() => setView('shop')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy-dark border border-navy-light/40 text-xs font-serif tracking-widest text-[#cfd4dc] hover:text-white hover:border-gold-accent transition-colors cursor-pointer"
            id="cart-back-to-shop"
          >
            <ArrowLeft className="w-4 h-4 text-gold-accent" />
            RETURN TO GALLERY SHOP
          </button>
          
          <div className="text-xs font-mono text-silver/40">
            <span>COLLECTOR CHEST INVENTORY</span>
          </div>
        </div>

        <div className="text-center sm:text-left space-y-2">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold uppercase tracking-wider">Collector's Chest</h2>
          <p className="text-xs font-mono text-gold-accent uppercase tracking-widest">Review your reserved masterpieces prior to settlement</p>
        </div>

        {cart.length === 0 ? (
          /* Empty Cart State */
          <div className="text-center py-24 bg-charcoal-dark/30 border border-dashed border-navy-light/25 rounded-lg max-w-2xl mx-auto space-y-6">
            <div className="w-16 h-16 bg-navy-light/20 border border-gold-accent/15 rounded-full flex items-center justify-center mx-auto text-gold-accent/65">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h4 className="font-serif text-lg text-white uppercase tracking-widest">Your chest lies unoccupied</h4>
              <p className="text-xs text-silver/50 max-w-sm mx-auto leading-relaxed">
                You have not selected speculative acquisitions or numismatic series artifacts yet. Let's return to our curated exhibition lists.
              </p>
            </div>
            <button
              onClick={() => setView('shop')}
              className="px-6 py-3 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight text-xs font-serif tracking-widest font-bold uppercase rounded-sm hover:brightness-110 active:scale-95 transition-all shadow-md"
              id="empty-cart-return-shop"
            >
              Browse Gallery Shop
            </button>
          </div>
        ) : (
          /* Cart Content Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Col: Table/List of Cart Items */}
            <div className="lg:col-span-8 space-y-6">
              
              <div className="bg-charcoal-dark border border-navy-light/35 rounded-lg overflow-hidden shadow-xl">
                
                {/* Headers */}
                <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-4 bg-navy-dark border-b border-navy-light/30 text-[10px] font-mono tracking-widest text-silver/50 uppercase">
                  <div className="col-span-6">Specimen Details</div>
                  <div className="col-span-3 text-center">Reserve Vol.</div>
                  <div className="col-span-3 text-right">Assessment Price</div>
                </div>

                {/* Items */}
                <div className="divide-y divide-navy-light/15">
                  {cart.map((item) => (
                    <div 
                      key={item.product.id} 
                      className="px-4 sm:px-6 py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                    >
                      {/* Image & Detail Info */}
                      <div className="col-span-12 sm:col-span-6 flex gap-4 items-center">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded border border-navy-light/30 bg-midnight shrink-0 cursor-pointer hover:border-gold-accent/50 transition-colors"
                          onClick={() => handleProductClick(item.product.id)}
                        />
                        <div className="min-w-0 space-y-1">
                          <span className="text-[9px] font-mono text-gold-accent tracking-widest uppercase block mb-0.5">
                            {item.product.category}
                          </span>
                          <h4 
                            onClick={() => handleProductClick(item.product.id)}
                            className="font-serif text-sm sm:text-base text-white font-bold hover:text-gold-accent cursor-pointer transition-colors leading-snug truncate"
                          >
                            {item.product.title}
                          </h4>
                          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-mono text-silver/50 uppercase">
                            <span>SKU: {item.product.sku}</span>
                            <span>•</span>
                            <span>{item.product.material}</span>
                          </div>
                        </div>
                      </div>

                      {/* Quantity Toggles */}
                      <div className="col-span-12 sm:col-span-3 flex justify-center">
                        <div className="flex items-center border border-navy-light/40 rounded bg-navy-dark px-1">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="px-2 py-1.5 text-silver hover:text-gold-accent transition-colors"
                            id={`view-qty-minus-${item.product.id}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-mono text-white font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="px-2 py-1.5 text-silver hover:text-gold-accent transition-colors"
                            id={`view-qty-plus-${item.product.id}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Total Assessment & Secondary Actions */}
                      <div className="col-span-12 sm:col-span-3 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                        <div className="text-right">
                          <p className="font-serif text-sm sm:text-base text-gold-accent font-bold">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                          <p className="text-[10px] font-mono text-silver/45 mt-0.5 sm:block hidden">
                            {formatPrice(item.product.price)} each
                          </p>
                        </div>

                        {/* Inline Actions */}
                        <div className="flex gap-3">
                          <button
                            onClick={() => toggleWatchlist(item.product.id)}
                            className={`p-1.5 rounded bg-navy-dark border transition-colors ${
                              watchlist.includes(item.product.id)
                                ? 'text-rose-400 border-rose-500/20'
                                : 'text-silver/50 border-navy-light/35 hover:text-white hover:border-gold-accent'
                            }`}
                            title="Save to Watchlist"
                            id={`view-cart-heart-${item.product.id}`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${watchlist.includes(item.product.id) ? 'fill-current text-rose-400' : ''}`} />
                          </button>
                          
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1.5 rounded bg-navy-dark border border-navy-light/30 text-silver/40 hover:text-rose-400 hover:border-rose-500/20 transition-colors"
                            title="Remove Specimen"
                            id={`view-cart-delete-${item.product.id}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

                {/* Clear Cart options bottom */}
                <div className="px-6 py-4 bg-navy-dark/40 border-t border-navy-light/25 flex justify-between items-center">
                  <button
                    onClick={() => setView('shop')}
                    className="text-xs font-serif text-silver hover:text-white flex items-center gap-1.5 uppercase transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-gold-accent" />
                    Keep Specifying Relics
                  </button>
                  <button
                    onClick={clearCart}
                    className="text-[11px] font-mono tracking-widest text-[#cfd4dc] hover:text-rose-400 font-bold uppercase transition-colors"
                    id="view-cart-clear-all"
                  >
                    EMPTY ENTIRE CHEST
                  </button>
                </div>

              </div>

              {/* Secure Transport Accents */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-charcoal-dark/45 border border-navy-light/20 rounded-md flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-gold-accent shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h5 className="font-serif text-xs text-white font-bold uppercase">100% Guaranteed Heritage</h5>
                    <p className="text-[10px] text-silver/60 leading-relaxed">COA dossiers supplied with certified chemical spectral signatures.</p>
                  </div>
                </div>

                <div className="p-4 bg-charcoal-dark/45 border border-navy-light/20 rounded-md flex items-start gap-3">
                  <Truck className="w-5 h-5 text-gold-accent shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h5 className="font-serif text-xs text-white font-bold uppercase">Safe Global Courier</h5>
                    <p className="text-[10px] text-silver/60 leading-relaxed">Insured Priority DHL distribution covered entirely on our behalf.</p>
                  </div>
                </div>

                <div className="p-4 bg-charcoal-dark/45 border border-navy-light/20 rounded-md flex items-start gap-3">
                  <Award className="w-5 h-5 text-gold-accent shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h5 className="font-serif text-xs text-white font-bold uppercase">Premium Escrow</h5>
                    <p className="text-[10px] text-silver/60 leading-relaxed">Transactions are processed through Stripe multi-layer vaults.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Col: Summary & Checkout button */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-charcoal-dark border border-navy-light/35 rounded-lg p-5 sm:p-6 space-y-4 shadow-xl">
                <h4 className="font-serif text-base text-white font-bold uppercase border-b border-navy-light/20 pb-3">
                  Acquisition Statement
                </h4>

                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs text-silver/60">
                    <span>Selected Specimens:</span>
                    <span className="font-mono text-white font-bold">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-silver/60">
                    <span>Valuation Sub-Sum:</span>
                    <span className="font-mono text-white">{formatPrice(totalUSD)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-silver/60">
                    <span>Insured Transit Tariff:</span>
                    <span className="font-mono text-emerald-400 tracking-wider font-bold">COMPLIMENTARY</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-silver/60">
                    <span>Customs Border Pre-clear:</span>
                    <span className="font-mono text-emerald-400 tracking-wider font-bold">INCLUDED</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-navy-light/20 flex justify-between items-center font-serif text-[#f3f4f6] font-bold text-base">
                  <span>Steward Consolidated total:</span>
                  <span className="text-gold-accent font-mono text-xl">{formatPrice(totalUSD)}</span>
                </div>

                <button
                  onClick={() => setView('checkout')}
                  className="w-full py-4 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight text-xs font-serif font-black tracking-widest uppercase rounded shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                  id="cart-proceed-checkout"
                >
                  <Lock className="w-4 h-4 shrink-0" />
                  PROCEED TO SETTLEMENT
                </button>

                <p className="text-[10px] text-center text-silver/45 leading-normal bg-navy-dark/30 p-2.5 rounded border border-navy-light/10 mt-2">
                  Once settlement is authorized, your specimens are secured, labeled with priority courier keys, and dispatched within 24 working hours.
                </p>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
