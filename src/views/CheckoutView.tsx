import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShippingAddress, Order } from '../types';
import { 
  CreditCard, 
  ShieldCheck, 
  Lock, 
  FileCheck2, 
  ShoppingBag, 
  ArrowLeft, 
  CheckCircle, 
  Truck, 
  Sparkles,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutViewProps {
  setView: (view: string) => void;
  onOrderCompleted?: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({ setView, onOrderCompleted }) => {
  const { cart, formatPrice, formatPriceRaw, currency, createOrder, currentUser } = useApp();

  // State: 'checkout' or 'success'
  const [stage, setStage] = useState<'checkout' | 'success'>('checkout');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // Address fields
  const [firstName, setFirstName] = useState(currentUser?.firstName || '');
  const [lastName, setLastName] = useState(currentUser?.lastName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [mobile, setMobile] = useState(currentUser?.mobile || '');
  const [addressLines, setAddressLines] = useState('12 Sovereign House, Downtown');
  const [city, setCity] = useState('Dubai');
  const [state, setState] = useState('Dubai');
  const [zipCode, setZipCode] = useState('00000');
  const [country, setCountry] = useState(currentUser?.country || 'United Arab Emirates');

  // Credit Card fields
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');

  // Loader state
  const [processing, setProcessing] = useState(false);
  const [errorText, setErrorText] = useState('');

  const cartTotalUSD = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleAcquireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (cart.length === 0) {
      setErrorText('Your collector chest is empty. Browsing gallery listings is requested first.');
      return;
    }

    if (!firstName || !lastName || !email || !mobile || !addressLines || !city || !state || !zipCode || !country) {
      setErrorText('All recipient parameters are strictly required for insured transit dispatch.');
      return;
    }

    if (!cardName || !cardNumber || cardNumber.length < 15 || !cardExpiry || !cardCVC) {
      setErrorText('Stripe Payment details are invalid or missing fields.');
      return;
    }

    // Process Purchase
    setProcessing(true);
    
    setTimeout(() => {
      // Create the order model
      const address: ShippingAddress = {
        firstName,
        lastName,
        email,
        mobile,
        addressLines,
        city,
        state,
        zipCode,
        country
      };

      const result = createOrder(address, cartTotalUSD);
      setProcessing(false);
      
      if (result.success) {
        setCreatedOrder(result.order);
        setStage('success');
        if (onOrderCompleted) {
          onOrderCompleted();
        }
      } else {
        setErrorText('Settlement gateway declined the verification. Please review funds.');
      }
    }, 2500); // 2.5 seconds payment gate loader simulation
  };

  return (
    <div className="bg-midnight min-h-screen text-silver py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-6xl mx-auto">
        
        {/* ================== CHECKOUT FORM STAGE ================== */}
        {stage === 'checkout' && (
          <div className="space-y-8">
            {/* Header intro */}
            <div>
              <button
                onClick={() => setView('shop')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy-dark border border-navy-light/40 text-xs font-serif tracking-widest text-[#cfd4dc] hover:text-white hover:border-gold-accent transition-colors cursor-pointer"
                id="checkout-back-to-shop"
              >
                <ArrowLeft className="w-4 h-4 text-gold-accent" />
                RETURN TO GALLERY SHOP
              </button>
            </div>

            <div className="text-center sm:text-left">
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold uppercase tracking-wider">Settlement Room</h3>
              <p className="text-xs font-mono text-gold-accent mt-1.5 uppercase tracking-widest">Complete purchase and secure delivery logs</p>
            </div>

            <form onSubmit={handleAcquireSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Side: Address Details and Stripe Card */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Recipient Address section */}
                <div className="bg-charcoal-dark border border-navy-light/35 rounded-lg p-5 sm:p-6 space-y-4">
                  <h4 className="font-serif text-sm tracking-widest text-white font-bold uppercase border-b border-navy-light/20 pb-2.5">
                    1. Direct Insured Courier Destination
                  </h4>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">First Name *</label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white"
                        required
                        id="checkout-firstname"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">Last Name *</label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white"
                        required
                        id="checkout-lastname"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">Recipient Email *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white font-serif"
                        required
                        id="checkout-email"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">Contact Phone *</label>
                      <input
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white"
                        required
                        id="checkout-mobile"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">Street Address Lines *</label>
                    <input
                      type="text"
                      value={addressLines}
                      onChange={(e) => setAddressLines(e.target.value)}
                      className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white"
                      required
                      id="checkout-address-lines"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">City *</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white"
                        required
                        id="checkout-city"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">State / Province</label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white"
                        id="checkout-state"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">ZIP / Postal *</label>
                      <input
                        type="text"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white font-mono"
                        required
                        id="checkout-zip"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">Country *</label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white"
                      required
                      id="checkout-country"
                    />
                  </div>
                </div>

                {/* 2. Stripe Gate Credit Card payment panel */}
                <div className="bg-charcoal-dark border border-navy-light/35 rounded-lg p-5 sm:p-6 space-y-4">
                  <div className="flex justify-between items-center border-b border-navy-light/20 pb-2.5">
                    <h4 className="font-serif text-sm tracking-widest text-white font-bold uppercase">
                      2. Secure Stripe Settlement Gateway
                    </h4>
                    <span className="px-2.5 py-0.5 bg-navy-dark border border-[#c5a880]/20 text-[9px] font-mono tracking-widest text-[#c5a880] rounded uppercase select-none">
                      STRIPE COMPLIANT
                    </span>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">Cardholder Complete Name *</label>
                    <input
                      type="text"
                      placeholder="E.g. Dr. Walter Müller"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white focus:border-gold-accent outline-none"
                      required
                      id="checkout-cardholder"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">Payment Card Number *</label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-3 w-4 h-4 text-silver/40" />
                      <input
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                        className="w-full pl-10 pr-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white focus:border-gold-accent outline-none font-mono tracking-widest"
                        required
                        id="checkout-cardnumber"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">Expiration Code *</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white focus:border-gold-accent outline-none font-mono text-center"
                        required
                        id="checkout-cardexpiry"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1">CVC Code *</label>
                      <input
                        type="password"
                        placeholder="•••"
                        value={cardCVC}
                        onChange={(e) => setCardCVC(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white focus:border-gold-accent outline-none font-mono text-center"
                        required
                        id="checkout-cardcvc"
                      />
                    </div>
                  </div>

                  {/* Trust indicator badges */}
                  <div className="flex items-center gap-2 pt-2 text-[10px] text-silver/60">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Your private payment keys are never logged in cleartext. Processed securely via Stripe's tokenization algorithms.</span>
                  </div>
                </div>

              </div>
              
              {/* Right Side: Simple summaries / Total prices and Submit button */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Order Summary list */}
                <div className="bg-charcoal-dark border border-navy-light/35 rounded-lg p-5 sm:p-6 space-y-4">
                  <h4 className="font-serif text-sm tracking-widest text-white font-bold uppercase border-b border-navy-light/20 pb-2.5">
                    Review Acquisition List
                  </h4>

                  <div className="divide-y divide-navy-light/15 max-h-60 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div key={item.product.id} className="py-3 flex justify-between items-center text-xs gap-4">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="w-10 h-10 object-cover rounded bg-midnight border border-navy-light/15 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-serif font-bold text-white truncate">{item.product.title}</p>
                          <p className="text-[10px] font-mono text-silver/50 mt-0.5">SKU: {item.product.sku} • Qty: {item.quantity}</p>
                        </div>
                        <span className="font-mono font-bold text-silver shrink-0 text-right">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Calculations breakdown */}
                  <div className="pt-4 border-t border-navy-light/25 space-y-2">
                    <div className="flex justify-between items-center text-xs text-silver/60">
                      <span>Sub-Sum evaluation:</span>
                      <span className="font-mono">{formatPrice(cartTotalUSD)}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-silver/60">
                      <span>Global Insured Courier:</span>
                      <span className="font-mono text-emerald-400 tracking-wider font-bold">COMPLIMENTARY</span>
                    </div>
                    <div className="pt-3 border-t border-navy-light/20 flex justify-between items-center font-serif text-[#f3f4f6] font-bold text-base">
                      <span>Total stewardship rate:</span>
                      <span className="text-gold-accent font-mono text-lg">{formatPrice(cartTotalUSD)}</span>
                    </div>
                  </div>

                  {/* Feedback on errors */}
                  {errorText && (
                    <div className="p-3 bg-rose-950/40 border border-rose-500/35 text-rose-300 rounded text-xs flex items-start gap-1.5 leading-snug">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorText}</span>
                    </div>
                  )}

                  {/* Checkout trigger */}
                  <button
                    type="submit"
                    disabled={processing || cart.length === 0}
                    className={`w-full py-4 text-xs tracking-[0.2em] font-serif font-black uppercase rounded-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                      processing 
                        ? 'bg-charcoal-light border border-navy-light/30 text-silver/45 cursor-wait' 
                        : 'bg-gradient-to-r from-gold-accent to-gold-hover text-midnight hover:brightness-110 active:scale-[0.98] cursor-pointer'
                    }`}
                    id="settle-checkout-button"
                  >
                    {processing ? (
                      <>
                        <span className="w-4 h-4 border-2 border-midnight border-t-transparent rounded-full animate-spin shrink-0"></span>
                        SECURING VERIFICATION LOGS...
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 shrink-0" />
                        AUTHORIZE PAYMENT SETTLEMENT
                      </>
                    )}
                  </button>
                </div>

              </div>

            </form>
          </div>
        )}

        {/* ================== SUCCESS BLOCK (INVOICE DOWNLOADS) ================== */}
        {stage === 'success' && createdOrder && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-charcoal-dark/90 border border-gold-accent/25 rounded-md p-6 sm:p-10 shadow-2xl text-center space-y-8"
          >
            <div className="space-y-3">
              <div className="w-14 h-14 bg-emerald-950/50 border border-emerald-500/35 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl text-[#f3f4f6] font-bold uppercase tracking-wider">Acquisition Secured</h3>
              <p className="text-xs text-gold-accent font-mono uppercase tracking-[0.15em]">Sovereign Transfer Documented</p>
              <div className="w-12 h-0.5 bg-gold-accent mx-auto" />
            </div>

            <p className="text-xs text-silver/75 max-w-md mx-auto leading-relaxed">
              Congratulations. Your purchase of certified classical numismatics assets has been processed and logged on Stripe. A notary confirmation voucher was dispatched to <strong className="text-white">{createdOrder.shippingAddress.email}</strong>.
            </p>

            {/* Direct Order Details Receipt */}
            <div className="p-5 bg-navy-dark/75 border border-navy-light/45 rounded-md text-left text-xs space-y-3">
              <div className="flex justify-between items-center text-[11px] border-b border-navy-light/20 pb-2">
                <span className="font-mono text-silver/50 uppercase">Secured Reference ID:</span>
                <span className="font-mono font-bold text-white underline select-all">{createdOrder.id}</span>
              </div>
              <div className="flex justify-between items-center text-[11px] border-b border-navy-light/20 pb-2">
                <span className="font-mono text-silver/50 uppercase">Express Insured Tracking:</span>
                <span className="font-mono font-bold text-white select-all">{createdOrder.trackingNumber}</span>
              </div>
              <div className="flex justify-between items-center text-[11px] border-b border-[#1b2e4b] pb-2">
                <span className="font-mono text-silver/50 uppercase">Delivery Target:</span>
                <span className="text-silver/80">
                  {createdOrder.shippingAddress.addressLines}, {createdOrder.shippingAddress.city}, {createdOrder.shippingAddress.country}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold pt-1">
                <span className="font-serif text-white">Consolidated Steward Rate:</span>
                <span className="font-mono text-gold-accent text-sm">{formatPrice(createdOrder.totalUSD)}</span>
              </div>
            </div>

            {/* Invoices and PDF links */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => {
                  alert(`Invoice documents have been parsed successfully. Initiated PDF download for Certificate ${createdOrder.id}.`);
                }}
                className="w-full sm:w-auto px-5 py-3 bg-navy-light hover:bg-[#1f375a] border border-[#d4af37]/25 text-gold-accent text-xs font-serif tracking-widest uppercase rounded focus:outline-none focus:ring-1"
                id="success-invoice-download"
              >
                DOWNLOAD DIGITAL INVOICE PDF
              </button>
              
              <button
                onClick={() => setView('shop')}
                className="w-full sm:w-auto px-5 py-3 bg-[#1e2229] hover:bg-black text-silver text-xs font-serif tracking-widest uppercase rounded flex items-center justify-center gap-1.5 focus:outline-none"
              >
                RETURN TO GALLERY
                <ArrowRight className="w-3.5 h-3.5 text-gold-accent" />
              </button>
            </div>

            <p className="text-[10px] text-silver/35 font-mono">
              NBJ Art Gallery Trading LLC • Downtown Dubai Offices • NGC Member #849
            </p>
          </motion.div>
        )}

      </div>
    </div>
  );
};
