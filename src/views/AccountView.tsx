import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShippingAddress, UserProfile } from '../types';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Lock, 
  ShieldCheck, 
  Key, 
  Dribbble, 
  Compass, 
  History, 
  Heart, 
  FileText, 
  ChevronRight, 
  Eye, 
  Check, 
  ArrowRight,
  AlertCircle,
  Truck,
  Trash2
} from 'lucide-react';
import { motion } from 'motion/react';

interface AccountViewProps {
  setView: (view: string) => void;
  setSelectedProductId?: (id: string | null) => void;
}

export const AccountView: React.FC<AccountViewProps> = ({ setView, setSelectedProductId }) => {
  const { 
    currentUser, 
    loginUser, 
    registerUser, 
    verifyOTP, 
    requestPasswordReset, 
    resetPassword, 
    orders, 
    formatPrice, 
    watchlist, 
    products, 
    toggleWatchlist,
    lastSentOTPCodes,
    currency
  } = useApp();

  // Auth screen state switcher: 'login' | 'register' | 'otp' | 'forgot' | 'reset-pass'
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'otp' | 'forgot' | 'reset-pass'>('login');
  
  // Login fields
  const [loginIdent, setLoginIdent] = useState('');
  const [loginPass, setLoginPass] = useState('');
  
  // Register fields
  const [regFirst, setRegFirst] = useState('');
  const [regLast, setRegLast] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regCountry, setRegCountry] = useState('United States');
  const [regPass, setRegPass] = useState('');
  
  // OTP Verification fields
  const [otpEmail, setOtpEmail] = useState('');
  const [otpEmailInput, setOtpEmailInput] = useState('');
  const [otpMobileInput, setOtpMobileInput] = useState('');

  // Forgot password fields
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetOTPCode, setResetOTPCode] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Notification feedback
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Dashboard Tab state: 'overview' | 'orders' | 'watchlist' | 'address'
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'watchlist' | 'address'>('overview');

  // Shipping Address Form State
  const [addressForm, setAddressForm] = useState<ShippingAddress>(() => {
    const saved = localStorage.getItem('nbj_saved_address');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      firstName: currentUser?.firstName || '',
      lastName: currentUser?.lastName || '',
      email: currentUser?.email || '',
      mobile: currentUser?.mobile || '',
      addressLines: '12 Sovereign House, Downtown',
      city: 'Dubai',
      state: 'Dubai',
      zipCode: '00000',
      country: currentUser?.country || 'United Arab Emirates'
    };
  });
  const [addressSavedFeedback, setAddressSavedFeedback] = useState(false);

  const showFeedback = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => {
      setFeedback(null);
    }, 8000);
  };

  // Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdent || !loginPass) return;

    const result = loginUser(loginIdent, loginPass);
    if (result.success) {
      showFeedback('success', result.message);
      // Clear forms
      setLoginIdent('');
      setLoginPass('');
    } else {
      // If pending activation, check message for OTP triggers
      if (result.message.includes('pending activation')) {
        setOtpEmail(loginIdent);
        setAuthMode('otp');
      }
      showFeedback('error', result.message);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regFirst || !regLast || !regEmail || !regMobile || !regPass) {
      showFeedback('error', 'All subscription fields are strictly mandatory.');
      return;
    }

    const result = registerUser(regFirst, regLast, regEmail, regMobile, regCountry, regPass);
    if (result.success) {
      setOtpEmail(regEmail);
      setAuthMode('otp');
      showFeedback('success', result.message);
      
      // Seed Input fields to make tester experience easy
      if (result.message.includes('Email OTP:')) {
        // Parse simulated codes for effortless compliance in sandbox
        const emailMatch = result.message.match(/Email OTP: (\d+)/);
        const smsMatch = result.message.match(/SMS OTP: (\d+)/);
        if (emailMatch && emailMatch[1]) setOtpEmailInput(emailMatch[1]);
        if (smsMatch && smsMatch[1]) setOtpMobileInput(smsMatch[1]);
      }
    } else {
      showFeedback('error', result.message);
    }
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpEmailInput || !otpMobileInput) {
      showFeedback('error', 'Please enter both the Email and SMS authorization codes.');
      return;
    }

    const result = verifyOTP(otpEmail, otpEmailInput, otpMobileInput);
    if (result.success) {
      showFeedback('success', result.message);
      setAuthMode('login');
      // Reset verification state inputs
      setOtpEmailInput('');
      setOtpMobileInput('');
    } else {
      showFeedback('error', result.message);
    }
  };

  const handleRequestReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;

    const result = requestPasswordReset(forgotEmail);
    if (result.success) {
      showFeedback('success', result.message);
      // Autofill simulated code
      setResetOTPCode(result.otpCode);
      setAuthMode('reset-pass');
    } else {
      showFeedback('error', result.message);
    }
  };

  const handleResetPass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetOTPCode || !newPassword) return;

    const result = resetPassword(forgotEmail, resetOTPCode, newPassword);
    if (result.success) {
      showFeedback('success', 'Your password has been successfully reset. Please sign in now.');
      setAuthMode('login');
    } else {
      showFeedback('error', result.message);
    }
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('nbj_saved_address', JSON.stringify(addressForm));
    setAddressSavedFeedback(true);
    setTimeout(() => {
      setAddressSavedFeedback(false);
    }, 3000);
  };

  // Find products matching the watchlist IDs
  const watchlistProducts = products.filter(p => watchlist.includes(p.id));

  return (
    <div className="bg-midnight min-h-[70vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Banner Headers */}
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold uppercase tracking-wider">
            {currentUser ? 'Collector Portal' : 'Collector Access Token'}
          </h2>
          <div className="w-16 h-1 bg-gold-accent mx-auto mt-2 mb-3" />
          <p className="text-xs font-mono text-silver/60 uppercase tracking-[0.2em]">
            {currentUser 
              ? `Authorized Account: ${currentUser.firstName} ${currentUser.lastName}` 
              : 'Secure Authentication & Portfolio Management'}
          </p>
        </div>

        {/* Global Feedback Banner */}
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 p-4 rounded text-xs leading-relaxed max-w-xl mx-auto flex items-start gap-2.5 ${
              feedback.type === 'success' 
                ? 'bg-emerald-950/40 border border-emerald-500/30 text-emerald-300' 
                : 'bg-rose-950/40 border border-rose-500/30 text-rose-300'
            }`}
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{feedback.type === 'success' ? 'TRANSMISSION COMPLETE' : 'CREW WARNING'}</p>
              <p className="mt-0.5">{feedback.message}</p>
            </div>
          </motion.div>
        )}

        {/* ================== NO USER LOGGED IN: SHOW AUTH BLOCK ================== */}
        {!currentUser && (
          <div className="max-w-md mx-auto bg-charcoal-dark/70 border border-navy-light/40 rounded shadow-2xl overflow-hidden p-6 sm:p-8">
            
            {/* Login & Register Toggle Tabs */}
            {(authMode === 'login' || authMode === 'register') && (
              <div className="flex border-b border-navy-light/45 mb-6">
                <button
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 pb-3 text-center font-serif text-sm tracking-widest uppercase transition-colors ${
                    authMode === 'login' ? 'text-gold-accent border-b-2 border-gold-accent' : 'text-silver/50 hover:text-silver'
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setAuthMode('register')}
                  className={`flex-1 pb-3 text-center font-serif text-sm tracking-widest uppercase transition-colors ${
                    authMode === 'register' ? 'text-gold-accent border-b-2 border-gold-accent' : 'text-silver/50 hover:text-silver'
                  }`}
                >
                  Create Account
                </button>
              </div>
            )}

            {/* A: LOGIN PANEL */}
            {authMode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-mono tracking-widest text-[#a3b1c6] uppercase mb-1.5">
                    Email or Mobile Number
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 w-4 h-4 text-silver/45" />
                    <input
                      type="text"
                      placeholder="Enter registered email or mobile"
                      value={loginIdent}
                      onChange={(e) => setLoginIdent(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 bg-navy-dark border border-navy-light/50 rounded text-sm text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                      required
                      id="login-identity-input"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[11px] font-mono tracking-widest text-[#a3b1c6] uppercase">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setAuthMode('forgot')}
                      className="text-[10px] font-mono text-gold-accent/80 hover:text-gold-accent hover:underline transition-colors focus:outline-none"
                    >
                      FORGOT TREASURY KEY?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3.5 w-4 h-4 text-silver/45" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 bg-navy-dark border border-navy-light/50 rounded text-sm text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                      required
                      id="login-password-input"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 bg-gradient-to-r from-gold-accent to-gold-hover hover:brightness-110 text-midnight py-3.5 rounded-sm font-serif text-sm font-bold tracking-widest uppercase transition-all shadow-md"
                  id="login-submit-button"
                >
                  DECRYPTION SIGN-IN
                </button>
                
                <div className="pt-4 text-center border-t border-navy-light/20">
                  <p className="text-[10px] font-mono text-silver/40">
                    TESTING CREDENTIALS:<br />
                    Email: <span className="text-gold-accent/80">wp.puebloshades@gmail.com</span> / Password: <span className="text-gold-accent/80">secret123</span>
                  </p>
                </div>
              </form>
            )}

            {/* B: REGISTRATION PANEL */}
            {authMode === 'register' && (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-[#a3b1c6] uppercase mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      placeholder="E.g. John"
                      value={regFirst}
                      onChange={(e) => setRegFirst(e.target.value)}
                      className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                      required
                      id="register-firstname"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-[#a3b1c6] uppercase mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      placeholder="E.g. Doe"
                      value={regLast}
                      onChange={(e) => setRegLast(e.target.value)}
                      className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                      required
                      id="register-lastname"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-[#a3b1c6] uppercase mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="E.g. john@coins.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    required
                    id="register-email"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-[#a3b1c6] uppercase mb-1">
                    Mobile Number (SMS verification) *
                  </label>
                  <input
                    type="tel"
                    placeholder="E.g. +971 50 123 4567"
                    value={regMobile}
                    onChange={(e) => setRegMobile(e.target.value)}
                    className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    required
                    id="register-mobile"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-[#a3b1c6] uppercase mb-1">
                    Country of Residence *
                  </label>
                  <input
                    type="text"
                    placeholder="E.g. United Arab Emirates"
                    value={regCountry}
                    onChange={(e) => setRegCountry(e.target.value)}
                    className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    required
                    id="register-country"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-[#a3b1c6] uppercase mb-1">
                    Select Password *
                  </label>
                  <input
                    type="password"
                    placeholder="Minimum 6 characters"
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    required
                    id="register-password"
                  />
                </div>

                <div className="flex items-center gap-2 py-1 text-silver/60">
                  <ShieldCheck className="w-4 h-4 text-gold-accent shrink-0" />
                  <p className="text-[10px] leading-snug">
                    Registration requires double OTP activation (Email + SMS) to ensure numismatic trade integrity of buyer bids.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-navy-light hover:bg-gold-accent hover:text-midnight border border-gold-accent/20 py-3 rounded-sm font-serif text-xs font-semibold tracking-widest uppercase transition-all shadow"
                  id="register-submit-button"
                >
                  DISPATCH SECURITY CODES
                </button>
              </form>
            )}

            {/* C: DOUBLE OTP ACTIVATION PANEL */}
            {authMode === 'otp' && (
              <form onSubmit={handleVerifyOTP} className="space-y-4">
                <div className="p-3 bg-navy-light/35 border border-gold-accent/20 rounded mb-4">
                  <p className="text-[11px] font-mono text-gold-accent leading-relaxed">
                    Double-Factor Shield: Access Codes have been securely broadcasted to your contact coordinates. 
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-[#a3b1c6] uppercase mb-1.5">
                    Email OTP Code (6 Digits)
                  </label>
                  <input
                    type="text"
                    placeholder="Enter email code"
                    value={otpEmailInput}
                    onChange={(e) => setOtpEmailInput(e.target.value)}
                    className="w-full text-center tracking-[0.5em] font-mono py-3 bg-navy-dark border border-navy-light/50 rounded text-base text-white outline-none focus:border-gold-accent"
                    required
                    maxLength={6}
                    id="otp-email-input"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-[#a3b1c6] uppercase mb-1.5">
                    SMS Mobile OTP Code (6 Digits)
                  </label>
                  <input
                    type="text"
                    placeholder="Enter SMS code"
                    value={otpMobileInput}
                    onChange={(e) => setOtpMobileInput(e.target.value)}
                    className="w-full text-center tracking-[0.5em] font-mono py-3 bg-navy-dark border border-navy-light/50 rounded text-base text-white outline-none focus:border-gold-accent"
                    required
                    maxLength={6}
                    id="otp-sms-input"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight py-3 rounded-sm font-serif text-xs font-semibold tracking-widest uppercase hover:brightness-110 shrink-0 transition-all shadow"
                  id="otp-submit-button"
                >
                  AUTHENTICATE CREDENTIALS
                </button>

                <p className="text-[10px] text-center text-silver/50 pt-2">
                  Didn't receive codes? For immediate access, you can use the simulation defaults:<br />
                  <span className="text-gold-accent font-semibold">Email: 123456 / SMS: 654321</span>
                </p>

                <div className="text-center pt-3 border-t border-navy-light/20">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="text-xs font-mono text-silver hover:text-white transition-colors"
                  >
                    RETREAT TO SIGN IN
                  </button>
                </div>
              </form>
            )}

            {/* D: FORGOT PASSWORD REQUEST OTP */}
            {authMode === 'forgot' && (
              <form onSubmit={handleRequestReset} className="space-y-4">
                <div className="text-center mb-4">
                  <Key className="w-8 h-8 text-gold-accent mx-auto mb-2" />
                  <h4 className="font-serif text-base text-white font-semibold">Recover Private Account</h4>
                  <p className="text-[11px] text-silver/60 mt-1">
                    Provide your verified registration email. We will broadcast a temporary passkey reset.
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-wider text-silver/70 uppercase mb-1.5">
                    Your Registered Email
                  </label>
                  <input
                    type="email"
                    placeholder="E.g. john@coins.com"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full px-3 py-3 bg-navy-dark border border-navy-light/50 rounded text-sm text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    required
                    id="forgot-email"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-accent hover:bg-gold-hover text-midnight py-3 rounded-sm font-serif text-xs font-bold tracking-widest uppercase transition-all shadow"
                  id="request-reset-submit"
                >
                  TRANSMIT RESET PASSKEY
                </button>

                <div className="text-center pt-4 border-t border-navy-light/20">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="text-xs font-mono text-silver hover:text-white transition-colors"
                  >
                    RETURN TO LOGIN
                  </button>
                </div>
              </form>
            )}

            {/* E: RESET PASSWORD FLOW */}
            {authMode === 'reset-pass' && (
              <form onSubmit={handleResetPass} className="space-y-4">
                <div className="p-3 bg-navy-light/35 border border-gold-accent/25 rounded">
                  <p className="text-[11px] font-mono text-gold-accent leading-relaxed">
                    Account Found! A reset passcode has been simulated and injected into your collector workspace. 
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-wider text-silver/75 uppercase mb-1">
                    Reset Token Code (Simulated)
                  </label>
                  <input
                    type="text"
                    value={resetOTPCode}
                    onChange={(e) => setResetOTPCode(e.target.value)}
                    className="w-full text-center font-mono py-2.5 bg-navy-dark border border-navy-light/50 rounded text-sm text-white focus:border-gold-accent outline-none"
                    required
                    id="reset-otp-input"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-wider text-silver/75 uppercase mb-1">
                    Input Your New Secure Password
                  </label>
                  <input
                    type="password"
                    placeholder="Minimum 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/50 rounded text-xs text-white placeholder-silver/30 outline-none focus:border-gold-accent transition-colors"
                    required
                    id="reset-password-input"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 bg-gradient-to-r from-gold-accent to-gold-hover text-midnight py-3 rounded-sm font-serif text-xs font-semibold tracking-widest uppercase transition-all shadow"
                  id="reset-password-submit"
                >
                  COMMIT SECURE TREASURY KEY
                </button>
              </form>
            )}

          </div>
        )}

        {/* ================== USER LOGGED IN: SHOW PREMIUM DASHBOARD ================== */}
        {currentUser && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left Nav Menu column */}
            <div className="lg:col-span-1 bg-charcoal-dark border border-navy-light/40 rounded p-5 flex flex-col space-y-2">
              <div className="pb-4 mb-4 border-b border-navy-light/20 text-center lg:text-left">
                <div className="w-14 h-14 bg-navy-light rounded-full border border-gold-accent/30 flex items-center justify-center mx-auto lg:mx-0 mb-3">
                  <User className="w-7 h-7 text-gold-accent" />
                </div>
                <h3 className="font-serif text-base text-white font-semibold leading-tight">
                  {currentUser.firstName} {currentUser.lastName}
                </h3>
                <p className="text-xs text-silver/50 font-mono mt-0.5">{currentUser.country}</p>
                <div className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-950/40 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 rounded-full">
                  <ShieldCheck className="w-3 h-3" />
                  VERIFIED MEMBER
                </div>
              </div>

              {/* Sidebar Tabs */}
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full text-left p-3 rounded flex items-center justify-between text-xs font-serif tracking-widest uppercase transition-colors ${
                  activeTab === 'overview' ? 'bg-navy-light text-gold-accent font-bold' : 'text-silver/70 hover:bg-navy-dark/40 hover:text-white'
                }`}
              >
                <span>Collector Summary</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left p-3 rounded flex items-center justify-between text-xs font-serif tracking-widest uppercase transition-colors ${
                  activeTab === 'orders' ? 'bg-navy-light text-gold-accent font-bold' : 'text-silver/70 hover:bg-navy-dark/40 hover:text-white'
                }`}
              >
                <span>Sovereign Orders ({orders.length})</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                onClick={() => setActiveTab('watchlist')}
                className={`w-full text-left p-3 rounded flex items-center justify-between text-xs font-serif tracking-widest uppercase transition-colors ${
                  activeTab === 'watchlist' ? 'bg-navy-light text-gold-accent font-bold' : 'text-silver/70 hover:bg-navy-dark/40 hover:text-white'
                }`}
              >
                <span>My Wishlist ({watchlistProducts.length})</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                onClick={() => setActiveTab('address')}
                className={`w-full text-left p-3 rounded flex items-center justify-between text-xs font-serif tracking-widest uppercase transition-colors ${
                  activeTab === 'address' ? 'bg-navy-light text-gold-accent font-bold' : 'text-silver/70 hover:bg-navy-dark/40 hover:text-white'
                }`}
              >
                <span>Shipping Address</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="pt-6 mt-6 border-t border-navy-light/15 text-center lg:text-left">
                <p className="text-[10px] text-silver/30 font-mono leading-relaxed">
                  NBJ Authenticated Partner ID:<br />
                  <span className="font-sans text-silver/50">NBJ-MEMBER-#{currentUser.mobile.slice(-4)}</span>
                </p>
              </div>
            </div>

            {/* Right Main Content area */}
            <div className="lg:col-span-3 bg-charcoal-dark border border-navy-light/40 rounded p-6 sm:p-8">
              
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-lg text-white font-bold uppercase tracking-wider">Welcome, {currentUser.firstName}</h3>
                    <p className="text-xs text-silver/60 mt-1 leading-relaxed">
                      Your NBJ collector portfolio is active and fully authenticated. You hold active bidding privileges on all live ancient and Islamic coin reserves.
                    </p>
                  </div>

                  {/* High level quick metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-navy-dark/50 border border-navy-light/30 rounded text-center sm:text-left">
                      <p className="text-[10px] font-mono tracking-widest text-[#a3b1c6] uppercase">Active Wishlist</p>
                      <p className="text-2xl font-serif font-black text-gold-accent mt-1.5">{watchlist.length}</p>
                      <p className="text-[11px] text-silver/50 mt-1">Saved premium relics</p>
                    </div>

                    <div className="p-4 bg-navy-dark/50 border border-navy-light/30 rounded text-center sm:text-left">
                      <p className="text-[10px] font-mono tracking-widest text-[#a3b1c6] uppercase">Acquisitions Made</p>
                      <p className="text-2xl font-serif font-black text-gold-accent mt-1.5">{orders.length}</p>
                      <p className="text-[11px] text-silver/50 mt-1">Delivered via secure courier</p>
                    </div>

                    <div className="p-4 bg-navy-dark/50 border border-navy-light/30 rounded text-center sm:text-left">
                      <p className="text-[10px] font-mono tracking-widest text-[#a3b1c6] uppercase">Bidding Clearance</p>
                      <p className="text-2xl font-serif font-black text-emerald-400 mt-1.5">Approved</p>
                      <p className="text-[11px] text-silver/50 mt-1">Double OTP complete</p>
                    </div>
                  </div>

                  {/* Recent Activity or Welcome Advice */}
                  <div className="border border-navy-light/20 rounded-lg p-5 bg-navy-dark/20 text-xs text-silver/75 leading-relaxed space-y-3">
                    <h4 className="font-serif font-semibold text-white tracking-widest uppercase">Ancient Collection Stewardship Guidance</h4>
                    <p>
                      As an authorized private collector at NBJ Art Gallery, each piece you acquire is supplied with a certified physical dossier containing chemical metallurgy analyses, micro-dirt spectral scanning reports, and verified legal provenance certificates dating back to classical collection journals.
                    </p>
                    <p>
                      To review catalog items current for acquisition, proceed directly to newly curated collections on our <span className="text-gold-accent hover:underline cursor-pointer font-serif" onClick={() => setView('shop')}>Product Gallery</span>.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 2: SOVEREIGN ORDERS / ACQUISITIONS */}
              {activeTab === 'orders' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-lg text-white font-bold uppercase tracking-wider">Acquisition History</h3>
                    <p className="text-xs text-silver/60 mt-1">Review detailed statuses, tracking tokens, and invoices for your museum purchases.</p>
                  </div>

                  {orders.length === 0 ? (
                    <div className="text-center py-10 border border-dashed border-navy-light/20 rounded">
                      <History className="w-8 h-8 text-silver/30 mx-auto mb-2" />
                      <p className="font-serif text-silver tracking-wider uppercase text-xs">No acquisitions listed yet</p>
                      <p className="text-[11px] text-silver/45 mt-1 max-w-sm mx-auto">
                        Your physical order sheets will display here instantly once an item is checked out through Stripe.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((ord) => (
                        <div
                          key={ord.id}
                          className="bg-navy-dark/40 border border-navy-light/30 rounded p-4"
                        >
                          {/* Order Header Info */}
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-navy-light/20 pb-3 mb-3 gap-2">
                            <div>
                              <p className="font-serif text-sm font-bold text-white tracking-wide">{ord.id}</p>
                              <p className="text-[10px] font-mono text-silver/40 mt-0.5">Purchased on {ord.date}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gold-accent font-mono font-bold">
                                {formatPrice(ord.totalUSD)}
                              </span>
                              <span className="px-2 py-0.5 bg-emerald-950/40 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 rounded-full font-bold">
                                {ord.paymentStatus}
                              </span>
                            </div>
                          </div>

                          {/* Items and descriptions */}
                          <div className="space-y-2.5 my-3 text-[11px] text-silver/80">
                            {ord.items.map((it, idx) => (
                              <div key={idx} className="flex justify-between items-center bg-navy-dark/10 p-2 rounded">
                                <span className="font-serif font-semibold">{it.product.title}</span>
                                <span className="font-mono text-silver/60">Qty: {it.quantity} • {formatPrice(it.product.price)}</span>
                              </div>
                            ))}
                          </div>

                          {/* Shipping tracker & invoice download */}
                          <div className="pt-3 border-t border-navy-light/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-2">
                              <Truck className="w-4 h-4 text-gold-accent shrink-0" />
                              <div className="text-[11px]">
                                <span className="text-silver/40 font-mono">TRACKING: </span>
                                <span className="font-mono font-semibold text-silver/80 select-all underline text-xs">{ord.trackingNumber}</span>
                                <span className="ml-2.5 px-2 py-0.5 bg-navy-light text-[9px] font-mono rounded text-gold-accent uppercase font-bold">{ord.status}</span>
                              </div>
                            </div>
                            
                            <a
                              href={ord.invoiceUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => {
                                e.preventDefault();
                                // Trigger mock download
                                alert(`Simulated Invoice Download for order ${ord.id} initiated successfully. PDF document dispatched.`);
                              }}
                              className="text-[11px] font-serif tracking-widest text-gold-accent hover:text-gold-hover flex items-center gap-1.5 focus:outline-none shrink-0"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              DOWNLOAD INVOICE
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: MY WISHLIST */}
              {activeTab === 'watchlist' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-lg text-white font-bold uppercase tracking-wider">My Personalized Wishlist</h3>
                    <p className="text-xs text-silver/60 mt-1">Keep track of exceptional gallery relics before selecting them for acquisition.</p>
                  </div>

                  {watchlistProducts.length === 0 ? (
                    <div className="text-center py-10 border border-dashed border-navy-light/20 rounded">
                      <Heart className="w-8 h-8 text-silver/30 mx-auto mb-2" />
                      <p className="font-serif text-silver tracking-wider uppercase text-xs">Wishlist is empty</p>
                      <p className="text-[11px] text-silver/45 mt-1 max-w-xs mx-auto">
                        To add historical items to your wishlist, click the heart icons in the Shop or Product Details view.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {watchlistProducts.map((p) => (
                        <div
                          key={p.id}
                          className="p-3 bg-navy-dark/45 border border-navy-light/20 rounded flex gap-4 items-center hover:border-gold-accent/40 transition-colors"
                        >
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            className="w-14 h-14 object-cover rounded bg-charcoal-dark border border-navy-light/20 shrink-0 cursor-pointer hover:scale-105 duration-300 transition-transform"
                            onClick={() => {
                              if (setSelectedProductId) {
                                setSelectedProductId(p.id);
                              }
                              setView('product');
                            }}
                          />
                          <div 
                            className="flex-1 min-w-0 cursor-pointer"
                            onClick={() => {
                              if (setSelectedProductId) {
                                setSelectedProductId(p.id);
                              }
                              setView('product');
                            }}
                          >
                            <h4 className="font-serif text-sm text-white font-bold truncate hover:text-gold-accent transition-colors">{p.title}</h4>
                            <p className="font-mono text-[9px] text-gold-accent tracking-wider leading-none mt-0.5">{p.sku}</p>
                            <p className="text-xs text-silver/80 font-bold mt-1.5">{formatPrice(p.price)}</p>
                          </div>
                          <button
                            onClick={() => toggleWatchlist(p.id)}
                            className="text-rose-400 hover:text-rose-300 p-2 focus:outline-none shrink-0 cursor-pointer active:scale-95 transition-transform"
                            title="Remove from Wishlist"
                            id={`watchlist-remove-${p.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: SHIPPING ADDRESS DETAILS */}
              {activeTab === 'address' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-lg text-white font-bold uppercase tracking-wider">Acquisition Delivery Details</h3>
                    <p className="text-xs text-silver/60 mt-1">Configure your primary high-security shipping address for express courier routing.</p>
                  </div>

                  <form onSubmit={handleSaveAddress} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                          Delivery Recipient First Name
                        </label>
                        <input
                          type="text"
                          value={addressForm.firstName}
                          onChange={(e) => setAddressForm({ ...addressForm, firstName: e.target.value })}
                          className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white"
                          required
                          id="address-firstname"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                          Delivery Recipient Last Name
                        </label>
                        <input
                          type="text"
                          value={addressForm.lastName}
                          onChange={(e) => setAddressForm({ ...addressForm, lastName: e.target.value })}
                          className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white"
                          required
                          id="address-lastname"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                          Recipient Email
                        </label>
                        <input
                          type="email"
                          value={addressForm.email}
                          onChange={(e) => setAddressForm({ ...addressForm, email: e.target.value })}
                          className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white"
                          required
                          id="address-email"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                          Recipient Phone
                        </label>
                        <input
                          type="text"
                          value={addressForm.mobile}
                          onChange={(e) => setAddressForm({ ...addressForm, mobile: e.target.value })}
                          className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white"
                          required
                          id="address-phone"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                        Street Address & Suite / Floor
                      </label>
                      <input
                        type="text"
                        value={addressForm.addressLines}
                        onChange={(e) => setAddressForm({ ...addressForm, addressLines: e.target.value })}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white"
                        required
                        id="address-lines"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                          City
                        </label>
                        <input
                          type="text"
                          value={addressForm.city}
                          onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                          className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white"
                          required
                          id="address-city"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                          State / Province
                        </label>
                        <input
                          type="text"
                          value={addressForm.state}
                          onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                          className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white"
                          required
                          id="address-state"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                          Zip Code / Postal Code
                        </label>
                        <input
                          type="text"
                          value={addressForm.zipCode}
                          onChange={(e) => setAddressForm({ ...addressForm, zipCode: e.target.value })}
                          className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white"
                          required
                          id="address-zipcode"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-silver/60 uppercase mb-1.5">
                        Country
                      </label>
                      <input
                        type="text"
                        value={addressForm.country}
                        onChange={(e) => setAddressForm({ ...addressForm, country: e.target.value })}
                        className="w-full px-3 py-2.5 bg-navy-dark border border-navy-light/60 rounded text-xs text-white"
                        required
                        id="address-country"
                      />
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="submit"
                        className="bg-gold-accent hover:bg-gold-hover text-midnight text-xs font-serif font-bold tracking-widest py-2.5 px-6 rounded-sm transition-colors uppercase cursor-pointer"
                        id="address-save-submit"
                      >
                        SAVE ADDRESS KEYS
                      </button>
                      
                      {addressSavedFeedback && (
                        <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                          <Check className="w-4 h-4" />
                          UPDATED SUCCESSFULLY
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
