import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Trash2, Plus, Minus, Lock, ShoppingCart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
  onViewCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onCheckout, onViewCart }) => {
  const { cart, formatPrice, updateCartQuantity, removeFromCart, clearCart } = useApp();

  const totalUSD = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Cart Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-charcoal-dark border-l border-navy-light/40 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-5 bg-navy-dark border-b border-navy-light/40 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-gold-accent" />
                <h3 className="font-serif text-lg tracking-wider text-white font-bold uppercase">Collector's Chest</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-sm text-silver/70 hover:text-white hover:bg-navy-light/40 transition-colors"
                id="cart-drawer-close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 rounded-full bg-navy-light/25 border border-gold-accent/15 text-gold-accent/60">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <p className="font-serif text-silver text-sm tracking-widest uppercase">The Chest lies unoccupied</p>
                  <p className="text-xs text-silver/50 max-w-xs">
                    Browse our premium catalogues of ancient relics and coins and add them to your collection.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="p-3 bg-navy-dark/40 border border-navy-light/30 rounded flex gap-4 items-center"
                  >
                    {/* Item Image */}
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-16 h-16 object-cover rounded border border-navy-light/30 bg-midnight shrink-0"
                    />

                    {/* Description & Price */}
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm text-white font-bold truncate leading-snug">{item.product.title}</p>
                      <p className="font-mono text-[10px] text-gold-accent tracking-wider mt-0.5">{item.product.sku}</p>
                      <p className="text-xs font-semibold text-silver/80 mt-1">{formatPrice(item.product.price)} each</p>
                    </div>

                    {/* Quantity controls & Delete */}
                    <div className="flex flex-col items-end gap-2.5 shrink-0">
                      <div className="flex items-center border border-navy-light/40 rounded bg-navy-dark">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 text-silver hover:text-gold-accent transition-colors"
                          id={`qty-minus-${item.product.id}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono text-white font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 text-silver hover:text-gold-accent transition-colors"
                          id={`qty-plus-${item.product.id}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-silver/50 hover:text-rose-400 transition-colors"
                        title="Remove item"
                        id={`cart-remove-${item.product.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-5 bg-navy-dark border-t border-navy-light/40 space-y-4">
                {/* Clear Cart link */}
                <div className="flex justify-end">
                  <button
                    onClick={clearCart}
                    className="text-[11px] font-mono tracking-wider text-rose-300 hover:text-rose-400 transition-colors"
                    id="cart-drawer-clear"
                  >
                    EMPTY CHEST
                  </button>
                </div>

                <div className="border-t border-navy-light/20 pt-4 space-y-2">
                  <div className="flex justify-between text-xs text-silver/70">
                    <span>Shipping</span>
                    <span className="font-mono text-emerald-400 tracking-wider">COMPLIMENTARY</span>
                  </div>
                  <div className="flex justify-between text-base font-serif font-bold text-white pt-1">
                    <span>Est. Total:</span>
                    <span className="text-gold-accent font-mono">{formatPrice(totalUSD)}</span>
                  </div>
                </div>

                {/* Checkout button */}
                <div className="flex flex-col gap-2">
                  <button
                    onClick={onViewCart}
                    className="w-full py-2.5 bg-navy-light hover:bg-navy-light/75 border border-gold-accent/20 text-gold-accent font-serif text-xs font-bold tracking-widest rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                    id="cart-drawer-view-full"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    VIEW DETAILED CHEST
                  </button>

                  <button
                    onClick={onCheckout}
                    className="w-full py-3 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight font-serif text-sm font-bold tracking-widest rounded-sm hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                    id="checkout-cta"
                  >
                    <Lock className="w-4 h-4" />
                    PROCEED TO ACQUISITION
                  </button>
                </div>
                
                <p className="text-[10px] text-center text-silver/40">
                  Transactions are encrypted and processed securely by Stripe.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
