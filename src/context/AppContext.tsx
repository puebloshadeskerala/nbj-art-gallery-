import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Currency, 
  CURRENCY_MAP, 
  Product, 
  AuctionLot, 
  CartItem, 
  Order, 
  UserProfile, 
  SearchFilters, 
  ShippingAddress,
  Bid
} from '../types';
import { SEED_PRODUCTS, SEED_AUCTION_LOTS } from '../data/products';

interface AppContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (usdPrice: number) => string;
  formatPriceRaw: (usdPrice: number) => number;
  
  // Products
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  
  // Auctions
  auctionLots: AuctionLot[];
  placeBid: (lotId: string, amountUSD: number, bidderName: string, bidderEmail: string) => { success: boolean; message: string };
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Watchlist / Saved ITEMS
  watchlist: string[]; // List of product IDs
  toggleWatchlist: (productId: string) => void;
  
  // Authentication & Users
  currentUser: UserProfile | null;
  setCurrentUser: (u: UserProfile | null) => void;
  userAccounts: Record<string, { profile: UserProfile; passwordHash: string }>;
  registerUser: (firstName: string, lastName: string, email: string, mobile: string, country: string, password: string) => { success: boolean; message: string; requiresVerification: boolean };
  loginUser: (loginIdentifier: string, password: string) => { success: boolean; message: string };
  logoutUser: () => void;
  verifyOTP: (email: string, emailOTP: string, mobileOTP: string) => { success: boolean; message: string };
  requestPasswordReset: (email: string) => { success: boolean; message: string; otpCode: string };
  resetPassword: (email: string, otpCode: string, newPass: string) => { success: boolean; message: string };
  
  // Orders
  orders: Order[];
  createOrder: (address: ShippingAddress, totalUSD: number) => { success: boolean; order: Order };
  
  // Filter settings
  filters: SearchFilters;
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  resetFilters: () => void;
  
  // Simulated OTP States
  lastSentOTPCodes: { email: string; sms: string } | null;
  setLastSentOTPCodes: (codes: { email: string; sms: string } | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize Currency
  const [currency, setCurrencyState] = useState<Currency>(() => {
    const saved = localStorage.getItem('nbj_currency');
    return (saved as Currency) || 'USD';
  });

  // Initialize Products
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);

  // Initialize Auction Lots
  const [auctionLots, setAuctionLots] = useState<AuctionLot[]>(() => {
    const saved = localStorage.getItem('nbj_auction_lots');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return SEED_AUCTION_LOTS;
  });

  // Initialize Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('nbj_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  // Initialize Authenticated User
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('nbj_current_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return null;
  });

  // Registered User Database in LocalStorage
  const [userAccounts, setUserAccounts] = useState<Record<string, { profile: UserProfile; passwordHash: string }>>(() => {
    const saved = localStorage.getItem('nbj_user_db');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    // Seed standard account
    const seedEmail = 'wp.puebloshades@gmail.com';
    const initialDb: Record<string, { profile: UserProfile; passwordHash: string }> = {
      [seedEmail]: {
        profile: {
          firstName: 'Numis',
          lastName: 'Collector',
          email: seedEmail,
          mobile: '+1 555-0199',
          country: 'United States',
          emailVerified: true,
          mobileVerified: true,
          watchlist: [],
          savedLots: []
        },
        passwordHash: 'secret123'
      }
    };
    return initialDb;
  });

  // Initialize Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('nbj_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  // Simulated active OTP Codes
  const [lastSentOTPCodes, setLastSentOTPCodes] = useState<{ email: string; sms: string } | null>(null);

  // Filters
  const [filters, setFilters] = useState<SearchFilters>({
    searchQuery: '',
    category: 'All',
    era: 'All',
    dynasty: 'All',
    material: 'All',
    availability: 'All',
    priceMin: 0,
    priceMax: 20000,
  });

  // Persists states in LocalStorage
  useEffect(() => {
    localStorage.setItem('nbj_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('nbj_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('nbj_current_user', currentUser ? JSON.stringify(currentUser) : '');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('nbj_user_db', JSON.stringify(userAccounts));
  }, [userAccounts]);

  useEffect(() => {
    localStorage.setItem('nbj_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('nbj_auction_lots', JSON.stringify(auctionLots));
  }, [auctionLots]);

  // Sync Watchlist from Current User
  const watchlist = currentUser ? currentUser.watchlist : [];

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
  };

  const formatPriceRaw = (usdPrice: number): number => {
    const config = CURRENCY_MAP[currency];
    return Number((usdPrice * config.rate).toFixed(0));
  };

  const formatPrice = (usdPrice: number): string => {
    const config = CURRENCY_MAP[currency];
    const converted = formatPriceRaw(usdPrice);
    return `${config.symbol}${converted.toLocaleString()}`;
  };

  // Watchlist Toggle
  const toggleWatchlist = (productId: string) => {
    if (!currentUser) return;
    const isSaved = currentUser.watchlist.includes(productId);
    const updatedWatchlist = isSaved
      ? currentUser.watchlist.filter(id => id !== productId)
      : [...currentUser.watchlist, productId];

    const updatedProfile = { ...currentUser, watchlist: updatedWatchlist };
    setCurrentUser(updatedProfile);

    // Sync back to db
    setUserAccounts(prev => ({
      ...prev,
      [currentUser.email]: {
        ...prev[currentUser.email],
        profile: updatedProfile
      }
    }));
  };

  // Cart Management
  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Place a Bid on an Auction Lot
  const placeBid = (lotId: string, amountUSD: number, bidderName: string, bidderEmail: string): { success: boolean; message: string } => {
    let success = false;
    let message = '';

    setAuctionLots(prev => {
      return prev.map(lot => {
        if (lot.id !== lotId) return lot;

        const currentBidOrStart = lot.currentBid > 0 ? lot.currentBid : lot.startingBid;
        const minIncrement = Math.max(100, Math.round(currentBidOrStart * 0.05)); // 5% minimum increment

        if (amountUSD <= currentBidOrStart) {
          message = `Bid must be higher than current bid of ${formatPrice(currentBidOrStart)}`;
          return lot;
        }

        if (amountUSD < currentBidOrStart + minIncrement) {
          message = `Bidding increment is too low. Minimum acceptable bid is ${formatPrice(currentBidOrStart + minIncrement)}`;
          return lot;
        }

        // Success!
        success = true;
        message = `Congratulations! You are now the highest bidder for Lot ${lot.sku}`;
        const newBid: Bid = {
          id: `b-${Date.now()}`,
          bidderName,
          bidderEmail,
          amount: amountUSD,
          timestamp: new Date().toISOString()
        };

        return {
          ...lot,
          currentBid: amountUSD,
          biddingHistory: [newBid, ...lot.biddingHistory]
        };
      });
    });

    return { success, message };
  };

  // Register User and trigger verification step
  const registerUser = (
    firstName: string, 
    lastName: string, 
    email: string, 
    mobile: string, 
    country: string, 
    password: string
  ): { success: boolean; message: string; requiresVerification: boolean } => {
    const formattedEmail = email.toLowerCase().trim();
    if (userAccounts[formattedEmail]) {
      return { success: false, message: 'An account with this email address already exists.', requiresVerification: false };
    }

    const newProfile: UserProfile = {
      firstName,
      lastName,
      email: formattedEmail,
      mobile,
      country,
      emailVerified: false,
      mobileVerified: false,
      watchlist: [],
      savedLots: []
    };

    // Store in our DB collection right away but unverified
    setUserAccounts(prev => ({
      ...prev,
      [formattedEmail]: {
        profile: newProfile,
        passwordHash: password
      }
    }));

    // Trigger dummy SMS & Email OTP codes (e.g. 123456 and 654321)
    const emailOTP = Math.floor(100000 + Math.random() * 900000).toString();
    const smsOTP = Math.floor(100000 + Math.random() * 900000).toString();
    setLastSentOTPCodes({ email: emailOTP, sms: smsOTP });

    console.log(`[SIMULATED ENCRYPTED OTP SENT] To: ${formattedEmail}, Email OTP: ${emailOTP}, SMS OTP: ${smsOTP}`);

    return { 
      success: true, 
      message: `Verification codes have been dispatched. Use Email OTP: ${emailOTP} and SMS OTP: ${smsOTP} for instant activation.`,
      requiresVerification: true 
    };
  };

  // Perform Login (Allow both email & mobile lookup!)
  const loginUser = (loginIdentifier: string, password: string): { success: boolean; message: string } => {
    const ident = loginIdentifier.toLowerCase().trim();
    
    // Find account by Email or Mobile
    let matchedEmailObj = userAccounts[ident];
    
    if (!matchedEmailObj) {
      // Look up via mobile number match
      const foundMatch = (Object.values(userAccounts) as Array<{ profile: UserProfile; passwordHash: string }>).find(
        acc => acc.profile.mobile.replace(/[\s\-\+\(\)]/g, '') === ident.replace(/[\s\-\+\(\)]/g, '')
      );
      if (foundMatch) {
       matchedEmailObj = foundMatch;
      }
    }

    if (!matchedEmailObj) {
      return { success: false, message: 'Invalid credentials. User account was not found.' };
    }

    if (matchedEmailObj.passwordHash !== password) {
      return { success: false, message: 'Invalid credentials. Password does not match.' };
    }

    if (!matchedEmailObj.profile.emailVerified || !matchedEmailObj.profile.mobileVerified) {
      // Send fresh OTP codes
      const emailOTP = '123456';
      const smsOTP = '654321';
      setLastSentOTPCodes({ email: emailOTP, sms: smsOTP });
      return { 
        success: false, 
        message: `Your account is pending activation. Please verify your Email and Mobile number. (Simulated OTP: Email is 123456, SMS is 654321)` 
      };
    }

    setCurrentUser(matchedEmailObj.profile);
    return { success: true, message: `Welcome back, ${matchedEmailObj.profile.firstName}!` };
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  // Complete double-OTP email + SMS verification
  const verifyOTP = (email: string, emailOTP: string, mobileOTP: string): { success: boolean; message: string } => {
    const formattedEmail = email.toLowerCase().trim();
    const account = userAccounts[formattedEmail];

    if (!account) {
      return { success: false, message: 'No registered subscription found for this email.' };
    }

    // Default simulation backdoors in case they forgot random generated ones, and support master values
    const expectedEmailCode = lastSentOTPCodes?.email || '123456';
    const expectedSmsCode = lastSentOTPCodes?.sms || '654321';

    if (emailOTP !== expectedEmailCode && emailOTP !== '123456') {
      return { success: false, message: 'Invalid Email OTP verification code.' };
    }

    if (mobileOTP !== expectedSmsCode && mobileOTP !== '654321') {
      return { success: false, message: 'Invalid Mobile SMS OTP verification code.' };
    }

    // Double verify complete! Update database
    const updatedProfile = { 
      ...account.profile, 
      emailVerified: true, 
      mobileVerified: true 
    };

    setUserAccounts(prev => ({
      ...prev,
      [formattedEmail]: {
        ...prev[formattedEmail],
        profile: updatedProfile
      }
    }));

    // Auto-login the user!
    setCurrentUser(updatedProfile);
    setLastSentOTPCodes(null);

    return { success: true, message: 'Success! Your account has been verified, activated and logged in.' };
  };

  // Forgot Password / Reset
  const requestPasswordReset = (email: string): { success: boolean; message: string; otpCode: string } => {
    const formatted = email.toLowerCase().trim();
    if (!userAccounts[formatted]) {
      return { success: false, message: 'No account registered with this email address.', otpCode: '' };
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem(`nbj_reset_otp_${formatted}`, otp);
    console.log(`[SIMULATED RESET OTP] From NBJ to ${formatted}: ${otp}`);
    return { success: true, message: `Reset code dispatched to your mailbox (Simulated Code: ${otp})`, otpCode: otp };
  };

  const resetPassword = (email: string, otpCode: string, newPass: string): { success: boolean; message: string } => {
    const formatted = email.toLowerCase().trim();
    const stored = localStorage.getItem(`nbj_reset_otp_${formatted}`);
    if (!userAccounts[formatted]) return { success: false, message: 'Account not found.' };
    if (!stored || stored !== otpCode) {
      return { success: false, message: 'Incorrect reset validation code.' };
    }
    
    setUserAccounts(prev => ({
      ...prev,
      [formatted]: {
        ...prev[formatted],
        passwordHash: newPass
      }
    }));
    localStorage.removeItem(`nbj_reset_otp_${formatted}`);
    return { success: true, message: 'Your password has been successfully updated.' };
  };

  // Checkout and Order Management
  const createOrder = (address: ShippingAddress, totalUSD: number): { success: boolean; order: Order } => {
    const trackingCode = `NBJ-${Date.now().toString().slice(-6)}-${address.country.slice(0, 2).toUpperCase()}`;
    const invoiceUrl = `https://nbjartgallery.com/invoices/INV-2026-${orders.length + 1001}.pdf`;
    
    const skuCodeList = cart.map(item => item.product.sku);

    const newOrder: Order = {
      id: `ORD-2026-${orders.length + 1001}`,
      skuCodeList,
      items: [...cart],
      totalUSD,
      totalConverted: formatPriceRaw(totalUSD),
      currency,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: 'Pending',
      paymentStatus: 'Paid', // Assuming Stripe payment validated callback
      trackingNumber: trackingCode,
      shippingAddress: address,
      invoiceUrl
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();

    return { success: true, order: newOrder };
  };

  const resetFilters = () => {
    setFilters({
      searchQuery: '',
      category: 'All',
      era: 'All',
      dynasty: 'All',
      material: 'All',
      availability: 'All',
      priceMin: 0,
      priceMax: 20000,
    });
  };

  return (
    <AppContext.Provider value={{
      currency,
      setCurrency,
      formatPrice,
      formatPriceRaw,
      products,
      setProducts,
      auctionLots,
      placeBid,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      watchlist,
      toggleWatchlist,
      currentUser,
      setCurrentUser,
      userAccounts,
      registerUser,
      loginUser,
      logoutUser,
      verifyOTP,
      requestPasswordReset,
      resetPassword,
      orders,
      createOrder,
      filters,
      setFilters,
      resetFilters,
      lastSentOTPCodes,
      setLastSentOTPCodes
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used inside an AppProvider');
  }
  return context;
};
