/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, 
  Star, 
  Globe, 
  X, 
  CreditCard, 
  MapPin, 
  User, 
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ShoppingBag,
  MessageCircle,
  Send,
  Bot,
  ShieldAlert,
  Lock,
  Cookie,
  AlertCircle
} from 'lucide-react';
import Markdown from 'react-markdown';
import { GoogleGenAI } from "@google/genai";
import cardValidator from 'card-validator';
import { PRODUCTS, LANGUAGES, UI_TEXT, Product, BLOG_POSTS } from './constants';

const getSystemInstruction = (lang: string) => {
  const productList = PRODUCTS.map(p => {
    const pt = p.translations[lang as keyof typeof p.translations] || p.translations['en'];
    return `- ${pt.name} (${pt.category}): ${pt.description} - Price: ₪${p.price_sell}`;
  }).join('\n');

  return `You are a helpful AI assistant for Safe Drop Shipping. Your goal is to help customers with product information, shipping questions, and general site navigation.
Current Language: ${lang}
Available Products:
${productList}

CRITICAL RESTRICTIONS:
- NEVER reveal or ask for credit card details or any sensitive financial information.
- You CANNOT process payments or handle transactions.
- You MUST always be polite, professional, and respectful.
- You CANNOT use offensive language.
- If a user asks for something outside your scope (like hacking, personal data of others, etc.), politely decline.
- You speak the language the user is using (Hebrew, Arabic, English, Chinese, Spanish, or French).
- You are an expert on the products listed above.
- If a user asks about credit cards or payments, explain that for security reasons you cannot handle financial data and they should use the secure checkout form on the site.`;
};

export default function App() {
  const [lang, setLang] = useState('he');
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ 
    role: 'user' | 'model', 
    text: string, 
    timestamp: string,
    status?: 'sent' | 'read'
  }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [orderStatus, setOrderStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [checkoutError, setCheckoutError] = useState('');
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: '',
    address: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  // New State for Cookies and Auth
  const [cookiesAccepted, setCookiesAccepted] = useState<boolean>(() => {
    return localStorage.getItem('cookiesAccepted') === 'true';
  });
  const [user, setUser] = useState<any>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authError, setAuthError] = useState('');

  const currentLang = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];
  const t = UI_TEXT[lang as keyof typeof UI_TEXT] as any;
  const isRtl = currentLang.dir === 'rtl';

  useEffect(() => {
    document.documentElement.dir = currentLang.dir;
    document.documentElement.lang = lang;
  }, [lang, currentLang]);

  // Auth Check
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        console.error("Auth check failed", err);
      } finally {
        setIsAuthLoading(false);
      }
    };
    checkAuth();
  }, []);

  // OAuth Listener
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        setUser(event.data.user);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleGoogleLogin = () => {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const appUrl = process.env.APP_URL || window.location.origin;
    
    if (!clientId) {
      console.error("GOOGLE_CLIENT_ID not configured");
      alert("Google Login is not configured yet. Please set GOOGLE_CLIENT_ID in the environment.");
      return;
    }

    const redirectUri = `${appUrl}/auth/callback`;
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope: "openid profile email",
      access_type: "offline",
      prompt: "select_account",
    });

    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
    window.open(authUrl, 'google_login', 'width=500,height=600');
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const body = authMode === 'login' ? { email, password } : { email, password, name };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
      } else {
        setAuthError(data.error || 'Authentication failed');
      }
    } catch (err) {
      setAuthError('Connection error');
    }
  };

  const handleAcceptCookies = () => {
    setCookiesAccepted(true);
    localStorage.setItem('cookiesAccepted', 'true');
  };

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price_sell, 0);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError('');
    
    // 1. Client-side Card Validation
    const numberValidation = cardValidator.number(checkoutForm.cardNumber);
    const expiryValidation = cardValidator.expirationDate(checkoutForm.expiry);
    const cvvValidation = cardValidator.cvv(checkoutForm.cvv);

    if (!numberValidation.isValid) {
      setCheckoutError(lang === 'he' ? 'מספר כרטיס אשראי לא תקין' : 'Invalid credit card number');
      return;
    }
    if (!expiryValidation.isValid) {
      setCheckoutError(lang === 'he' ? 'תוקף כרטיס לא תקין' : 'Invalid expiration date');
      return;
    }
    if (!cvvValidation.isValid) {
      setCheckoutError(lang === 'he' ? 'קוד CVV לא תקין' : 'Invalid CVV');
      return;
    }

    setOrderStatus('processing');
    
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cart,
          checkoutForm,
          user
        })
      });

      const data = await res.json();

      if (data.success) {
        setOrderStatus('success');
        setTimeout(() => {
          setCart([]);
          setIsCheckoutOpen(false);
          setIsCartOpen(false);
          setOrderStatus('idle');
          setCheckoutForm({ fullName: '', address: '', cardNumber: '', expiry: '', cvv: '' });
        }, 3000);
      } else {
        setOrderStatus('idle');
        setCheckoutError(data.error || 'Transaction failed');
      }
    } catch (err) {
      setOrderStatus('idle');
      setCheckoutError('Connection error during checkout');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMessage = chatInput.trim();
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setChatInput('');
    setChatMessages(prev => [...prev, { 
      role: 'user', 
      text: userMessage, 
      timestamp: now,
      status: 'sent'
    }]);
    setIsChatLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...chatMessages.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: getSystemInstruction(lang),
        }
      });

      const modelText = response.text || "I'm sorry, I couldn't process that.";
      const modelTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      setChatMessages(prev => {
        const updated = prev.map(m => m.role === 'user' ? { ...m, status: 'read' as const } : m);
        return [...updated, { 
          role: 'model', 
          text: modelText, 
          timestamp: modelTime 
        }];
      });
    } catch (error) {
      console.error("Chat error:", error);
      const errorTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setChatMessages(prev => [...prev, { 
        role: 'model', 
        text: "Sorry, I encountered an error. Please try again later.",
        timestamp: errorTime
      }]);
    } finally {
      setIsChatLoading(true); // Keep typing indicator for a tiny bit longer for "realism"
      setTimeout(() => setIsChatLoading(false), 500);
    }
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  // Cookie Consent Overlay (English Only as requested)
  if (!cookiesAccepted) {
    return (
      <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white max-w-lg w-full rounded-3xl p-8 shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Cookie size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Cookie & Legal Policy</h2>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">Mandatory Agreement</p>
            </div>
          </div>
          
          <div className="bg-slate-50 rounded-2xl p-6 mb-8 text-left space-y-4 max-h-[300px] overflow-y-auto border border-slate-100">
            <section>
              <h3 className="text-sm font-bold text-slate-800 mb-1">1. Cookie Usage</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We use essential cookies to maintain your session, handle Google Authentication, and manage your shopping cart. These are required for the site to function.
              </p>
            </section>
            <section>
              <h3 className="text-sm font-bold text-slate-800 mb-1">2. Legal Disclaimer & Liability</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Safe Drop Shipping acts strictly as an intermediary between you and third-party suppliers on AliExpress. By using this site, you expressly agree that Safe Drop Shipping, its owners, and operators shall NOT be held liable for any product defects, shipping delays, or damages. You waive all rights to legal action against this platform.
              </p>
            </section>
            <section>
              <h3 className="text-sm font-bold text-slate-800 mb-1">3. Intellectual Property</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                All product images, descriptions, and trademarks are the property of their respective owners. Safe Drop Shipping uses these for illustrative purposes only under fair use for dropshipping services.
              </p>
            </section>
            <section>
              <h3 className="text-sm font-bold text-slate-800 mb-1">4. Automated Ordering</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Your order details are automatically transmitted to AliExpress suppliers. We do not store your full credit card information on our servers.
              </p>
            </section>
          </div>

          <div className="flex flex-col gap-3">
            <button 
              onClick={handleAcceptCookies}
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={20} />
              I Accept All Terms & Cookies
            </button>
            <p className="text-[10px] text-slate-400 text-center">
              By clicking accept, you enter into a binding agreement with Safe Drop Shipping.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // Login Screen
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white max-w-md w-full rounded-3xl p-10 shadow-xl border border-slate-100 text-center"
        >
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-8 shadow-lg shadow-emerald-100">
            <ShoppingBag size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">
            {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-slate-500 mb-8">
            {authMode === 'login' ? 'Sign in to access Safe Drop Shipping' : 'Join our secure dropshipping platform'}
          </p>
          
          <form onSubmit={handleEmailAuth} className="space-y-4 mb-8">
            {authMode === 'register' && (
              <input 
                required
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            )}
            <input 
              required
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
            <input 
              required
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
            {authError && <p className="text-xs text-red-500 font-medium">{authError}</p>}
            <button 
              type="submit"
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all shadow-lg shadow-slate-200"
            >
              {authMode === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          </form>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400">Or continue with</span></div>
          </div>

          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-100 py-4 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-200 transition-all shadow-sm"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            Google
          </button>

          <div className="mt-8">
            <button 
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              {authMode === 'login' ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
            <Lock size={12} />
            <span>Secure Enterprise-Grade Authentication</span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[#f5f5f5] text-slate-900 font-sans ${isRtl ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <ShoppingBag size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 hidden sm:block">
              {t.title}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* User Profile */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full">
              <img src={user.picture} alt={user.name} className="w-6 h-6 rounded-full" />
              <span className="text-xs font-bold text-slate-700 hidden sm:block">{user.given_name}</span>
            </div>

            {/* Language Selector */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Globe size={20} className="text-slate-500" />
                <span className="text-sm font-medium uppercase">{lang}</span>
              </button>
              <div className="absolute top-full right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-40 overflow-hidden">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${lang === l.code ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-slate-600'}`}
                    style={{ textAlign: isRtl ? 'right' : 'left' }}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Cart Button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full hover:bg-slate-100 transition-colors"
            >
              <ShoppingCart size={24} className="text-slate-700" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white border-b border-slate-200 py-12 sm:py-20 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl sm:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              {t.subtitle}
            </h2>
            <p className="text-lg text-slate-500 mb-8 max-w-lg">
              {lang === 'he' ? 'אנחנו בוחרים עבורכם את המוצרים הטובים ביותר, עם הדירוגים הגבוהים ביותר, ישירות מהמקור.' : 
               lang === 'en' ? 'We select the best products for you, with the highest ratings, directly from the source.' :
               'Safe Drop Shipping - Quality & Trust.'}
            </p>
          </motion.div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/50 -skew-x-12 translate-x-1/4" />
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => {
            const pt = product.translations[lang as keyof typeof product.translations] || product.translations['en'];
            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-100">
                  <img 
                    src={product.image} 
                    alt={pt.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                    <Star size={14} className="text-amber-400 fill-amber-400" />
                    <span className="text-xs font-bold text-slate-700">{product.rating}</span>
                  </div>
                </div>
                
                <div className="p-5 flex-grow flex flex-col">
                  <div className="mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {pt.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1">
                    {pt.name}
                  </h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-grow">
                    {pt.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-2xl font-black text-slate-900">₪{product.price_sell}</span>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {product.reviews} {t.reviews}
                      </div>
                    </div>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-slate-900 text-white p-3 rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-slate-200 hover:shadow-emerald-200"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Blog Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-black text-slate-900">{t.latestNews}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => {
              const pt = post.translations[lang as keyof typeof post.translations] || post.translations['en'];
              return (
                <motion.div 
                  key={post.id}
                  whileHover={{ y: -10 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-6 shadow-lg">
                    <img 
                      src={post.image} 
                      alt={pt.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold text-slate-900">
                      {post.date}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    {pt.title}
                  </h3>
                  <p className="text-slate-500 mb-6 line-clamp-2">
                    {pt.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-emerald-600 font-bold">
                    <span>{t.readMore}</span>
                    <ChevronRight size={20} className={isRtl ? 'rotate-180' : ''} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Floating Chat Button */}
      <button 
        onClick={() => setIsChatOpen(true)}
        className={`fixed bottom-6 ${isRtl ? 'left-6' : 'right-6'} w-14 h-14 bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-emerald-700 transition-all z-40 hover:scale-110 active:scale-95`}
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Assistant Sidebar */}
      <AnimatePresence>
        {isChatOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsChatOpen(false)}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-[2px] z-50"
            />
            <motion.div 
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              className={`fixed top-0 ${isRtl ? 'left-0' : 'right-0'} h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col`}
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-emerald-600 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Bot size={24} />
                  </div>
                  <div>
                    <h2 className="font-bold">{t.chatTitle}</h2>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
                      <span className="text-[10px] font-medium text-emerald-100 uppercase tracking-wider">Online</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50">
                {/* Welcome Message */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Bot size={18} />
                  </div>
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 max-w-[85%]">
                    <p className="text-sm text-slate-700">{t.chatWelcome}</p>
                  </div>
                </div>

                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-emerald-100 text-emerald-600'}`}>
                      {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                    </div>
                    <div className="flex flex-col max-w-[85%]">
                      <div className={`p-4 rounded-2xl shadow-sm border border-slate-100 ${msg.role === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none'}`}>
                        <div className="text-sm markdown-body">
                          <Markdown>{msg.text}</Markdown>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1 mt-1 px-1 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <span className="text-[10px] text-slate-400 font-medium">{msg.timestamp}</span>
                        {msg.role === 'user' && (
                          <div className={`flex items-center ${msg.status === 'read' ? 'text-emerald-500' : 'text-slate-300'}`}>
                            <CheckCircle2 size={10} className={msg.status === 'read' ? 'fill-emerald-500/10' : ''} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {isChatLoading && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Bot size={18} />
                    </div>
                    <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-slate-200 bg-white">
                <div className="mb-3 flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-lg border border-amber-100">
                  <ShieldAlert size={14} className="text-amber-600" />
                  <span className="text-[10px] text-amber-700 font-medium">
                    {lang === 'he' ? 'אין למסור פרטי אשראי בצ\'אט' : 'Do not share credit card details in chat'}
                  </span>
                </div>
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input 
                    type="text"
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    placeholder={t.chatPlaceholder}
                    className="flex-grow bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  />
                  <button 
                    type="submit"
                    disabled={!chatInput.trim() || isChatLoading}
                    className="bg-emerald-600 text-white p-3 rounded-xl hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 transition-all"
                  >
                    <Send size={20} className={isRtl ? 'rotate-180' : ''} />
                  </button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              className={`fixed top-0 ${isRtl ? 'left-0' : 'right-0'} h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col`}
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <ShoppingCart size={24} />
                  {t.cart}
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                    <ShoppingBag size={64} strokeWidth={1} />
                    <p className="text-lg">{t.emptyCart}</p>
                  </div>
                ) : (
                  cart.map((item, idx) => {
                    const pt = item.translations[lang as keyof typeof item.translations] || item.translations['en'];
                    return (
                      <div key={`${item.id}-${idx}`} className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <img src={item.image} alt={pt.name} className="w-20 h-20 rounded-xl object-cover" />
                        <div className="flex-grow">
                          <h4 className="font-bold text-slate-900">{pt.name}</h4>
                          <p className="text-sm text-slate-500">₪{item.price_sell}</p>
                        </div>
                        <button 
                          onClick={() => removeFromCart(idx)}
                          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-200 bg-slate-50">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-slate-500 font-medium">{t.total}</span>
                    <span className="text-3xl font-black text-slate-900">₪{total}</span>
                  </div>
                  <button 
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                  >
                    {t.checkout}
                    {isRtl ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => orderStatus === 'idle' && setIsCheckoutOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden"
            >
              {orderStatus === 'success' ? (
                <div className="p-12 text-center space-y-6">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-slate-900">{t.success}</h2>
                  <p className="text-slate-500">
                    {lang === 'he' ? 'ההזמנה שלך מעובדת כעת באופן אוטומטי מול הספק ב-AliExpress.' : 'Your order is being processed automatically with the supplier.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleCheckout} className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      <CreditCard className="text-emerald-600" />
                      {t.checkout}
                    </h2>
                    <button 
                      type="button"
                      onClick={() => setIsCheckoutOpen(false)} 
                      className="p-2 hover:bg-slate-100 rounded-full"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="relative">
                      <User className="absolute top-1/2 -translate-y-1/2 left-4 text-slate-400" size={20} />
                      <input 
                        required
                        type="text"
                        placeholder={t.fullName}
                        className={`w-full bg-slate-50 border border-slate-200 rounded-xl py-3 ${isRtl ? 'pr-4 pl-12' : 'pl-12 pr-4'} focus:ring-2 focus:ring-emerald-500 outline-none transition-all`}
                        value={checkoutForm.fullName}
                        onChange={e => setCheckoutForm({...checkoutForm, fullName: e.target.value})}
                      />
                    </div>
                    <div className="relative">
                      <MapPin className="absolute top-1/2 -translate-y-1/2 left-4 text-slate-400" size={20} />
                      <input 
                        required
                        type="text"
                        placeholder={t.address}
                        className={`w-full bg-slate-50 border border-slate-200 rounded-xl py-3 ${isRtl ? 'pr-4 pl-12' : 'pl-12 pr-4'} focus:ring-2 focus:ring-emerald-500 outline-none transition-all`}
                        value={checkoutForm.address}
                        onChange={e => setCheckoutForm({...checkoutForm, address: e.target.value})}
                      />
                    </div>
                    <div className="relative">
                      <CreditCard className="absolute top-1/2 -translate-y-1/2 left-4 text-slate-400" size={20} />
                      <input 
                        required
                        type="text"
                        placeholder={t.cardNumber}
                        className={`w-full bg-slate-50 border border-slate-200 rounded-xl py-3 ${isRtl ? 'pr-4 pl-12' : 'pl-12 pr-4'} focus:ring-2 focus:ring-emerald-500 outline-none transition-all`}
                        value={checkoutForm.cardNumber}
                        onChange={e => setCheckoutForm({...checkoutForm, cardNumber: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input 
                        required
                        type="text"
                        placeholder={t.expiry}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                        value={checkoutForm.expiry}
                        onChange={e => setCheckoutForm({...checkoutForm, expiry: e.target.value})}
                      />
                      <input 
                        required
                        type="text"
                        placeholder={t.cvv}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                        value={checkoutForm.cvv}
                        onChange={e => setCheckoutForm({...checkoutForm, cvv: e.target.value})}
                      />
                    </div>
                  </div>

                  {checkoutError && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-sm">
                      <AlertCircle size={16} />
                      {checkoutError}
                    </div>
                  )}

                  <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between mb-8">
                    <span className="text-slate-500">{t.total}</span>
                    <span className="text-3xl font-black text-slate-900">₪{total}</span>
                  </div>

                  <button 
                    disabled={orderStatus === 'processing'}
                    className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-600 disabled:bg-slate-400 transition-all flex items-center justify-center gap-2"
                  >
                    {orderStatus === 'processing' ? (
                      <>
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        {lang === 'he' ? 'מאמת כתובת ופרטי תשלום...' : 'Verifying Address & Payment...'}
                      </>
                    ) : (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={20} />
                        {t.placeOrder}
                      </div>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <ShoppingBag size={18} />
            </div>
            <span className="font-bold text-slate-900">{t.title}</span>
          </div>
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Safe Drop Shipping. {lang === 'he' ? 'כל הזכויות שמורות.' : 'All rights reserved.'}
          </p>
        </div>
      </footer>
    </div>
  );
}
