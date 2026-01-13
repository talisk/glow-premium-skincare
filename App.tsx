
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from './constants';
import { Product, CartItem } from './types';
// @google/genai import guideline: Use GoogleGenAI from @google/genai
import { GoogleGenAI } from "@google/genai";

// --- Components ---

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
        <span className="text-primary font-display font-bold text-xl tracking-tight">GLOW</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span className="material-symbols-outlined text-gray-700 dark:text-gray-300">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-gray-900"></span>
        </button>
      </div>
    </nav>
  );
};

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-6 py-4 flex items-center justify-between z-50 rounded-t-xl max-w-lg mx-auto">
      <button 
        onClick={() => navigate('/')}
        className={`flex flex-col items-center gap-1 ${path === '/' ? 'text-primary' : 'text-gray-400'}`}
      >
        <span className={`material-symbols-outlined ${path === '/' ? 'fill' : ''}`}>home</span>
        <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
      </button>
      <button 
        onClick={() => navigate('/catalog')}
        className={`flex flex-col items-center gap-1 ${path === '/catalog' ? 'text-primary' : 'text-gray-400'}`}
      >
        <span className={`material-symbols-outlined ${path === '/catalog' ? 'fill' : ''}`}>explore</span>
        <span className="text-[10px] font-bold uppercase tracking-widest">Explore</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-gray-400">
        <span className="material-symbols-outlined">shopping_bag</span>
        <span className="text-[10px] font-bold uppercase tracking-widest">Bag</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-gray-400">
        <span className="material-symbols-outlined">person</span>
        <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
      </button>
    </nav>
  );
};

// Fix for TS error on line 159: ProductCard now uses React.FC to correctly handle the 'key' prop when rendered in lists.
const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const navigate = useNavigate();
  return (
    <div 
      className="flex flex-col gap-3 min-w-[160px] cursor-pointer group"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-ivory dark:bg-gray-800 shadow-sm">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
          style={{ backgroundImage: `url(${product.image})` }}
        ></div>
        {product.isNew && (
          <div className="absolute top-3 left-3 bg-antique-gold text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
            New
          </div>
        )}
        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all shadow-sm">
          <span className="material-symbols-outlined text-sm text-gray-800">favorite</span>
        </button>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{product.brand}</span>
        <h3 className="text-sm font-semibold truncate leading-tight font-display">{product.name}</h3>
        <div className="flex items-center gap-1">
          <span className="material-symbols-outlined text-[10px] text-gold-accent fill">star</span>
          <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">{product.rating}</span>
        </div>
        <p className="text-primary font-bold text-sm mt-1">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};

// --- AI Beauty Advisor ---

const BeautyAdvisor = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      // @google/genai initialization: Always use process.env.API_KEY with a named parameter
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Use gemini-3-flash-preview for general AI chatbot assistance
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: 'You are an expert beauty and skincare advisor for GLOW store. You provide helpful, concise, and luxurious advice on skincare routines and products. Recommend products from our catalog when relevant.',
        },
      });

      // @google/genai response handling: Use the .text property directly
      const aiText = response.text || "I'm sorry, I couldn't process that. How else can I help you?";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      console.error('Gemini API Error:', error);
      setMessages(prev => [...prev, { role: 'ai', text: "I'm having trouble connecting to my knowledge base. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 size-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 border-2 border-white/20"
      >
        <span className="material-symbols-outlined text-3xl">auto_awesome</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-end justify-center px-4 pb-24 md:pb-6 animate-in slide-in-from-bottom duration-300">
          <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[60vh]">
            <div className="bg-primary p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-white">
                <span className="material-symbols-outlined">auto_awesome</span>
                <h3 className="font-bold text-sm">GLOW AI Advisor</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
              {messages.length === 0 && (
                <div className="text-center py-6">
                  <p className="text-sm text-gray-500 font-medium italic">"Welcome to GLOW. How can I assist with your skincare routine today?"</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    m.role === 'user' ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && <div className="text-xs text-gray-400 animate-pulse">Consulting beauty archives...</div>}
            </div>

            <div className="p-4 border-t border-gray-100 dark:border-gray-800">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask a beauty question..."
                  className="flex-1 bg-gray-100 dark:bg-gray-800 border-none rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                />
                <button onClick={handleSend} disabled={loading} className="size-10 bg-primary text-white rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// --- Pages ---

const HomePage = () => {
  const navigate = useNavigate();
  const trending = PRODUCTS.slice(0, 3);

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      <Navbar />
      
      {/* Search */}
      <div className="px-4 py-4">
        <div className="relative flex items-center w-full">
          <span className="material-symbols-outlined absolute left-4 text-gray-400">search</span>
          <input 
            className="w-full h-12 pl-12 pr-4 bg-[#f1f3f3] dark:bg-gray-800 border-none rounded-xl focus:ring-1 focus:ring-primary text-sm font-medium placeholder:text-gray-500 transition-all" 
            placeholder="Search skincare, makeup..." 
            type="text" 
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-2">
        <div className="flex overflow-x-auto no-scrollbar gap-4 pb-2">
          {CATEGORIES.map(cat => (
            <div 
              key={cat.id} 
              className="flex flex-col items-center gap-2 shrink-0 group cursor-pointer"
              onClick={() => navigate('/catalog')}
            >
              <div className={`w-16 h-16 rounded-full ${cat.color} dark:bg-rose-dust/20 flex items-center justify-center border border-transparent group-hover:border-primary/30 transition-all`}>
                <div className="w-12 h-12 rounded-full bg-cover bg-center shadow-inner" style={{ backgroundImage: `url(${cat.image})` }}></div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero */}
      <div className="px-4 py-6">
        <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-xl shadow-primary/10">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ 
              backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6), transparent), url('https://lh3.googleusercontent.com/aida-public/AB6AXuBL87JrJrJH4ya7Up-29thyvIkpDE6jRs3WzKp3OnqU0CTYI11iJuNajycbtUWwTyYOOg06bu_bWiYvoZx5Lsp5mDPv-b_Bb1LziULGiHAfmo6v2U-7XfsgjxVAKYuTMpwgLn7FzBzVQUEYP01XLm8NA5EWZIMZV6w0bHFyAoUwKTISNkm-7QCfa9P_F4Yj6J7yHypv3w1KxIqMRGJyDNQsxw-T_pnn0PR-_yAdTccBrbLLmW_xG8u8chVNSiQTvvcqL8bIXhnvwan2')` 
            }}
          ></div>
          <div className="absolute inset-0 flex flex-col justify-end p-8 gap-3">
            <span className="bg-primary text-white text-[10px] font-bold tracking-widest uppercase py-1 px-3 rounded-full self-start">New Collection</span>
            <h2 className="text-white font-display text-3xl font-bold leading-tight max-w-[240px]">Revitalize Your Radiance</h2>
            <p className="text-white/80 text-xs max-w-[200px]">The Midnight Serum: Ageless beauty in every drop.</p>
            <button className="bg-white text-primary font-bold px-6 py-3 rounded-lg mt-2 w-fit text-xs hover:bg-ivory transition-colors">Shop Now</button>
          </div>
        </div>
      </div>

      {/* Trending */}
      <div className="py-4">
        <div className="px-4 flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-xl tracking-tight">Trending Now</h2>
          <button className="text-primary font-bold text-xs uppercase tracking-widest">View All</button>
        </div>
        <div className="flex overflow-x-auto no-scrollbar gap-5 px-4">
          {trending.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="px-6 py-10 text-center">
        <span className="material-symbols-outlined text-rose-dust mb-2 text-4xl">format_quote</span>
        <p className="font-display italic text-gray-400 dark:text-gray-500 text-lg">"Invest in your skin. It is going to represent you for a long time."</p>
      </div>

      <BottomNav />
    </div>
  );
};

const CatalogPage = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-24 animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 justify-between border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
            </button>
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight">Skincare</h1>
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">124 Products</p>
            </div>
          </div>
          <button className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-2xl">search</span>
          </button>
        </div>
        
        {/* Filters */}
        <div className="flex gap-3 px-4 py-3 overflow-x-auto no-scrollbar bg-background-light dark:bg-background-dark">
          <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full border border-primary bg-primary/5 px-4 text-primary">
            <p className="text-sm font-semibold">Skin Type</p>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
          <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-100 dark:bg-gray-800 px-4">
            <p className="text-sm font-medium">Concern</p>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
          <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-100 dark:bg-gray-800 px-4">
            <p className="text-sm font-medium">Price</p>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
          <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-100 dark:bg-gray-800 px-4">
            <span className="material-symbols-outlined text-lg">tune</span>
            <p className="text-sm font-medium">Sort</p>
          </button>
        </div>
      </header>

      <main className="p-4 grid grid-cols-2 gap-4">
        {PRODUCTS.map(product => (
          <div key={product.id} className="bg-white dark:bg-[#23272b] rounded-xl overflow-hidden shadow-sm group">
            <div 
              onClick={() => navigate(`/product/${product.id}`)}
              className="relative w-full aspect-[4/5] bg-center bg-cover cursor-pointer" 
              style={{ backgroundImage: `url(${product.image})` }}
            >
              {product.isNew && (
                <div className="absolute top-3 left-3 bg-antique-gold/90 backdrop-blur-sm text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  New
                </div>
              )}
              {product.isBestSeller && (
                <div className="absolute top-3 left-3 bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  Best Seller
                </div>
              )}
            </div>
            <div className="p-4 relative">
              <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-widest mb-1">{product.brand}</p>
              <p className="font-display text-[14px] font-bold leading-tight mb-2 h-10 line-clamp-2">{product.name}</p>
              <p className="text-primary font-bold text-base">${product.price.toFixed(2)}</p>
              <button className="absolute bottom-4 right-4 bg-primary text-white size-10 rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          </div>
        ))}
      </main>

      <BottomNav />
    </div>
  );
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <div className="pb-32 animate-in fade-in duration-500 max-w-lg mx-auto bg-background-light dark:bg-background-dark min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md max-w-lg mx-auto">
        <div className="flex items-center p-4 justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex gap-2">
            <button className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined">share</span>
            </button>
            <button className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined">favorite</span>
            </button>
          </div>
        </div>
      </header>

      <main className="pt-16 px-4">
        {/* Gallery */}
        <div className="relative group">
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-xl aspect-[1/1] bg-gray-100 dark:bg-gray-800">
            {(product.images || [product.image]).map((img, idx) => (
              <div 
                key={idx}
                className="snap-center shrink-0 w-full h-full bg-cover bg-center" 
                style={{ backgroundImage: `url(${img})` }}
              ></div>
            ))}
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 px-3 py-1.5 bg-black/10 backdrop-blur-md rounded-full">
            {(product.images || [product.image]).map((_, idx) => (
              <div key={idx} className={`size-1.5 rounded-full ${activeImg === idx ? 'bg-white' : 'bg-white/40'}`}></div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <section className="mt-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="flex flex-col gap-1">
              <span className="inline-block self-start px-2 py-0.5 mb-1 bg-rose-dust text-primary text-[10px] font-bold uppercase tracking-widest rounded-sm">Premium Selection</span>
              <div className="flex justify-between items-start gap-4">
                <h1 className="text-2xl font-bold leading-tight tracking-tight">{product.name}</h1>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
                  <div className="flex items-center justify-end gap-1.5 mt-1">
                    <div className="size-1.5 rounded-full bg-[#078832]"></div>
                    <span className="text-[10px] font-bold text-[#131616] dark:text-gray-300 uppercase">In Stock</span>
                  </div>
                </div>
              </div>
              <p className="text-[#6b7e80] text-xs">{product.brand} Specialized Care</p>
            </div>
            
            <div className="flex gap-3 mt-6">
              <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 h-12 px-3 rounded-xl min-w-[100px]">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="text-[#131616] dark:text-white"
                >
                  <span className="material-symbols-outlined text-base">remove</span>
                </button>
                <span className="font-bold text-sm">{qty}</span>
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="text-[#131616] dark:text-white"
                >
                  <span className="material-symbols-outlined text-base">add</span>
                </button>
              </div>
              <button className="flex-1 bg-primary text-white h-12 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all">
                <span className="material-symbols-outlined text-xl">shopping_bag</span>
                Add to Bag
              </button>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Key Benefits</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-rose-dust/30 rounded-lg">
              <p className="text-xs font-bold">24h Hydration</p>
              <p className="text-[10px] text-[#6b7e80] mt-1">Deeply nourishing peptides</p>
            </div>
            <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
              <p className="text-xs font-bold">Barrier Protection</p>
              <p className="text-[10px] text-[#6b7e80] mt-1">Clinical grade protection</p>
            </div>
          </div>
        </section>

        {/* Details */}
        <div className="mt-8 space-y-8">
          <section>
            <h3 className="font-bold text-lg mb-3">Ingredients</h3>
            <div className="bg-white dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
              <p className="text-sm text-[#6b7e80] leading-relaxed">
                {product.ingredients || product.description}
              </p>
            </div>
          </section>

          <section>
            <h3 className="font-bold text-lg mb-3">How to Use</h3>
            <div className="bg-white dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
              <ul className="text-sm text-[#6b7e80] leading-relaxed space-y-2">
                {(product.howToUse || ['Apply daily', 'Massage gently']).map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-bold text-primary">0{i+1}.</span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <button className="w-full flex items-center justify-between p-4 border-2 border-gold-accent bg-gold-accent/5 rounded-xl">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-lg bg-gold-accent flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-xl">view_in_ar</span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Virtual Mirror</p>
                  <p className="text-[10px] text-[#6b7e80]">See the radiance on your skin</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-gold-accent">chevron_right</span>
            </button>
          </section>

          <section className="mb-10">
            <div className="flex items-center gap-4 bg-primary/5 p-4 rounded-xl">
              <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-primary font-bold uppercase tracking-wider">Available for Pickup</p>
                <p className="text-sm font-semibold">Boutique Fifth Avenue, NY</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

// --- App Root ---

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen max-w-lg mx-auto bg-background-light dark:bg-background-dark relative shadow-2xl overflow-x-hidden">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
        <BeautyAdvisor />
      </div>
    </Router>
  );
};

export default App;
