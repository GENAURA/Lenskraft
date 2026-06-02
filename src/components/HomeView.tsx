import React from 'react';
import { Sparkles, Camera, ArrowRight, Star, ArrowUpRight } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { motion } from 'motion/react';

interface HomeViewProps {
  setView: (view: string, productId?: string) => void;
  toggleWishlist: (id: string) => void;
  wishlist: string[];
}

export default function HomeView({ setView, toggleWishlist, wishlist }: HomeViewProps) {
  // Get featured products
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 3);

  const bentoCollections = [
    {
      id: 'bento-1',
      title: 'The Italian Runway Edit',
      subtitle: 'PRADA & GUCCI Silhouettes',
      desc: 'Architectural acetates and extreme contours that redefine modern luxury.',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600',
      tag: 'RUNWAY',
      shapeFilter: 'Geometric'
    },
    {
      id: 'bento-2',
      title: 'Vintage Intellectual Sights',
      subtitle: 'Acetate Tortoiseshell Classics',
      desc: 'Elegant silver pin details and hand-polished round shapes inspired by artistic icons.',
      image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=600',
      tag: 'CLASSICS',
      shapeFilter: 'Oval'
    },
    {
      id: 'bento-3',
      title: 'Minimalist Rimless Structures',
      subtitle: 'Featherlight Titanium Borders',
      desc: 'Pure metallic geometry sculpted in micro-thicknesses with gold-plated temple ribbons.',
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600',
      tag: 'MINIMAL',
      shapeFilter: 'Diamond'
    }
  ];

  return (
    <div className="bg-neutral-50/50 pb-20">
      
      {/* ⚡ Indian Lenskart-style Category Belt */}
      <div className="bg-white border-b border-neutral-100 py-3.5 shadow-sm sticky top-[80px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between overflow-x-auto gap-4 scrollbar-none py-1">
            {[
              {
                id: 'cat_eyeglasses',
                name: 'Eyeglasses',
                desc: 'Premium Spectacles',
                icon: '👓',
                action: () => setView('collection')
              },
              {
                id: 'cat_sunglasses',
                name: 'Sunglasses',
                desc: '100% UV Standard',
                icon: '🕶️',
                action: () => setView('collection')
              },
              {
                id: 'cat_computer',
                name: 'Computer Glasses',
                desc: 'Blue-Light Filters',
                icon: '💻',
                action: () => setView('collection')
              },
              {
                id: 'cat_analyzer',
                name: 'AI Face Test',
                desc: 'Perfect Size Solver',
                icon: '🔬',
                action: () => setView('face-analysis')
              },
              {
                id: 'cat_tryon',
                name: '3D Try-On Mirror',
                desc: 'Instant Camera Look',
                icon: '📸',
                action: () => setView('try-on')
              }
            ].map((cat) => (
              <button
                id={cat.id}
                key={cat.id}
                onClick={cat.action}
                className="flex items-center gap-3 bg-neutral-50 hover:bg-emerald-50 border border-neutral-200/60 hover:border-emerald-200 py-2 px-4 rounded-xl transition-all duration-200 min-w-[200px] text-left group cursor-pointer shrink-0 shadow-sm"
              >
                <span className="text-2xl bg-white p-2 rounded-lg shadow-xs group-hover:scale-110 transition-transform duration-200">
                  {cat.icon}
                </span>
                <div className="leading-tight">
                  <h4 className="text-xs font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors">{cat.name}</h4>
                  <p className="text-[10px] text-neutral-400 font-medium mt-0.5">{cat.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 1. Hero Section */}
      <section className="relative h-[540px] bg-neutral-900 overflow-hidden flex items-center py-12">
        {/* Dark Immersive Background Image of real Eyewear - Replacing the shoe image completely */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=1600" 
            alt="Luxury premium sunglasses gallery background" 
            className="w-full h-full object-cover object-center opacity-45 filter brightness-75 grayscale hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-900/85 to-neutral-950/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-950/85 backdrop-blur px-3.5 py-1.5 rounded-full border border-emerald-800/80">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-wider text-emerald-300">
                ⚡ PRESTIGIOUS OPTICAL & FITTING SUITE
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold tracking-tight leading-[1.2] text-white">
              Smarter Eyewear. <br />
              Personalized for You.
            </h1>

            <p className="text-xs sm:text-sm leading-relaxed text-neutral-300 font-sans max-w-md">
              Discover hand-polished acetate frames crafted in elegant geometric silhouettes. Use our instant AI Face Analyzer and 3D Virtual Try-On to secure your absolute perfect size.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 font-sans">
              <button
                id="hero_face_analysis_btn"
                onClick={() => setView('face-analysis')}
                className="px-5 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-[#112A46] font-bold text-xs rounded transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-3.5 h-3.5 animate-bounce" />
                <span>Find Your Frame Size with AI</span>
              </button>
              
              <button
                id="hero_collection_btn"
                onClick={() => setView('collection')}
                className="px-5 py-3.5 bg-transparent text-white font-semibold text-xs rounded border border-white/30 hover:border-white hover:bg-white/10 transition-all flex items-center justify-center space-x-2"
              >
                <span>Browse Store Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Animated Floating Sunglasses Foreground Display */}
          <div className="hidden lg:flex justify-center items-center relative z-10">
            <div className="absolute inset-0 bg-radial-gradient from-emerald-500/10 to-transparent w-72 h-72 rounded-full filter blur-3xl -z-10" />
            
            <div className="grid grid-cols-2 gap-4 relative w-full max-w-md">
              
              {/* Product Card 1 */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: [0, -12, 0], opacity: 1 }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="bg-white/10 backdrop-blur-md hover:bg-white/15 p-4 rounded-2xl border border-white/10 shadow-2xl flex flex-col items-center text-center cursor-pointer group"
                onClick={() => setView('detail', 'vpr-408')}
              >
                <div className="h-24 flex items-center justify-center relative w-full overflow-hidden">
                  <motion.img 
                    animate={{ rotate: [0, 2, -2, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                    src="https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=260" 
                    alt="Prada Oculars" 
                    className="max-h-20 object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-all duration-300"
                  />
                </div>
                <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest block mt-2">PRADA EXCLUSIVE</span>
                <span className="text-[11px] font-sans font-bold text-white block mt-0.5 group-hover:text-emerald-300 leading-tight">VPR geometric</span>
                <span className="text-[10px] text-neutral-400 block mt-1">₹8,500</span>
              </motion.div>

              {/* Product Card 2 */}
              <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: [0, 12, 0], opacity: 1 }}
                transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
                className="bg-white/10 backdrop-blur-md hover:bg-white/15 p-4 rounded-2xl border border-white/10 shadow-2xl flex flex-col items-center text-center cursor-pointer group mt-8"
                onClick={() => setView('detail', 'rb-clubmaster')}
              >
                <div className="h-24 flex items-center justify-center relative w-full overflow-hidden">
                  <motion.img 
                    animate={{ rotate: [0, -3, 3, 0] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                    src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=260" 
                    alt="Ray-Ban Iconics" 
                    className="max-h-20 object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-all duration-300"
                  />
                </div>
                <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest block mt-2">RAY-BAN COUTURE</span>
                <span className="text-[11px] font-sans font-bold text-white block mt-0.5 group-hover:text-emerald-300 leading-tight">Clubmaster Sport</span>
                <span className="text-[10px] text-neutral-400 block mt-1">₹6,200</span>
              </motion.div>

              {/* Product Card 3 */}
              <motion.div 
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: [0, -8, 0], opacity: 1 }}
                transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
                className="bg-white/10 backdrop-blur-md hover:bg-white/15 p-4 rounded-2xl border border-white/10 shadow-2xl flex flex-col items-center text-center cursor-pointer group col-span-2 mt-4"
                onClick={() => setView('detail', 'op-sheldrake')}
              >
                <div className="h-20 flex items-center justify-center relative w-full overflow-hidden">
                  <motion.img 
                    animate={{ rotate: [0, 1.5, -1.5, 0] }}
                    transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
                    src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=260" 
                    alt="Oliver Peoples" 
                    className="max-h-18 object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-all duration-300"
                  />
                </div>
                <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest block mt-1">OLIVER PEOPLES</span>
                <span className="text-[11px] font-sans font-bold text-white block mt-0.5 group-hover:text-emerald-300 leading-tight">Sheldrake Acetate</span>
                <span className="text-[10px] text-neutral-400 block mt-0.5">₹11,400</span>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* 2. Indian Lenskart-Style "Shop New collections" Carousel */}
      <section className="bg-white py-12 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-sans text-neutral-900 tracking-tight">Shop New collections</h2>
            <p className="text-xs text-neutral-400 mt-1 uppercase tracking-wider font-mono">Premium Indian Releases</p>
          </div>

          <div className="flex items-center gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-neutral-200">
            {[
              {
                id: 'coll_hustlr',
                title: 'hustlr.',
                subtitle: 'Bolder. Brighter. Unfiltered.',
                theme: 'from-neutral-950 to-neutral-800',
                image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
                btnText: 'Shop >',
              },
              {
                id: 'coll_meller',
                title: 'MELLER',
                subtitle: 'DESIGNED IN BARCELONA',
                theme: 'from-blue-950 to-indigo-900',
                image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
                btnText: 'Shop >',
              },
              {
                id: 'coll_johnjacobs',
                title: 'JOHN JACOBS',
                subtitle: 'GILDED BY JOHN JACOBS',
                theme: 'from-amber-950 to-amber-900',
                image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=400',
                btnText: 'Shop >',
              },
              {
                id: 'coll_nuun',
                title: 'N U U N',
                subtitle: 'SELECTS FROM SEOUL',
                theme: 'from-emerald-950 to-emerald-900',
                image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400',
                btnText: 'Shop >',
              },
              {
                id: 'coll_pokemon',
                title: 'POKÉMON™',
                subtitle: 'PLAYFUL GEOMETRIES',
                theme: 'from-teal-950 to-sky-900',
                image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400',
                btnText: 'Shop >',
              }
            ].map((col) => (
              <div 
                key={col.id}
                onClick={() => setView('collection')}
                className="shrink-0 w-64 h-[340px] rounded-2xl overflow-hidden relative shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                {/* Background colored layout gradient */}
                <div className={`absolute inset-0 bg-gradient-to-b ${col.theme} opacity-50 z-10`} />
                <img 
                  src={col.image} 
                  alt={col.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                
                {/* Overlay text */}
                <div className="absolute inset-x-0 bottom-0 p-6 z-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end h-1/2">
                  <h3 className="text-xl font-bold text-white tracking-wide">{col.title}</h3>
                  <p className="text-[10px] text-emerald-400 font-semibold font-mono tracking-wider mt-1">{col.subtitle}</p>
                  
                  <div className="mt-4">
                    <span className="inline-block bg-white text-neutral-900 font-bold px-4 py-1.5 rounded-full text-xs shadow-md group-hover:bg-emerald-500 group-hover:text-[#112A46] transition-colors">
                      {col.btnText}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Lenskart "Best Offers on all Glasses" Section */}
      <section className="bg-neutral-50/50 py-12 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-sans text-neutral-900 tracking-tight">Best offers on all Glasses</h2>
            <p className="text-xs text-neutral-400 mt-1 uppercase tracking-wider font-mono">Unbeatable Indian Fitting Values</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                id: 'offer_eye',
                title: 'Premium Eyeglasses',
                price: '₹800',
                desc: 'Anti-glare, anti-scratch lenses included.',
                icon: '👓',
                image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=400'
              },
              {
                id: 'offer_sun',
                title: 'Polarized Sunglasses',
                price: '₹500',
                desc: '100% UV400 absolute glare block.',
                icon: '🕶️',
                image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400'
              },
              {
                id: 'offer_screen',
                title: 'Blue-Shield Computer Glasses',
                price: '₹500',
                desc: 'Eliminate digital eye strain and dry eyes.',
                icon: '💻',
                image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400'
              }
            ].map((offer) => (
              <div 
                key={offer.id}
                onClick={() => setView('collection')}
                className="bg-white rounded-2xl border border-neutral-200/60 p-6 flex flex-col justify-between hover:shadow-lg hover:border-emerald-200 transition-all duration-300 cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{offer.icon}</span>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      Starts @ {offer.price}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors">{offer.title}</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">{offer.desc}</p>
                </div>

                <div className="mt-6 overflow-hidden rounded-xl h-24 bg-neutral-100 relative">
                  <img 
                    src={offer.image} 
                    alt={offer.title} 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-3">
                    <span className="text-[10px] text-white font-bold flex items-center gap-1">
                      Explore Starting Range <ArrowRight className="w-3 h-3 text-emerald-400" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Curated Bento Collections Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-12">
          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-[0.25em] text-neutral-400 block">HAND-POLISHED EXCLUSIVES</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-sans text-neutral-900 tracking-tight">Curated Bento Collections</h2>
          </div>
          <button 
            id="home_view_all_bento_btn"
            onClick={() => setView('collection')}
            className="hidden md:flex items-center space-x-1 text-xs font-semibold text-neutral-800 hover:text-neutral-900 font-sans border-b border-neutral-900 pb-0.5"
          >
            <span>Explore All Geometries</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {bentoCollections.map((col, index) => (
            <div 
              key={col.id}
              className={`group bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-[400px] ${
                index === 0 ? 'lg:col-span-1' : ''
              }`}
            >
              {/* Picture view */}
              <div className="relative h-1/2 overflow-hidden bg-neutral-900">
                <img 
                  src={col.image} 
                  alt={col.title} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur px-2.5 py-1 rounded text-[9px] font-mono font-medium tracking-[0.15em] text-neutral-900 shadow">
                  {col.tag}
                </span>
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-neutral-950/60 to-transparent" />
              </div>

              {/* Detail content */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 tracking-wider uppercase">{col.subtitle}</span>
                  <h3 className="text-lg font-sans font-bold text-neutral-900 group-hover:text-primary transition-colors">{col.title}</h3>
                  <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">{col.desc}</p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-neutral-100/80">
                  <span className="text-xs font-mono font-medium text-emerald-700 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Filter Ideal Fit
                  </span>
                  
                  <button
                    id={`bento_btn_${col.id}`}
                    onClick={() => {
                      setView('collection');
                    }}
                    className="p-2 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 transition-colors shadow"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. New Arrivals Carousel Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-[0.25em] text-neutral-400 block">THE RUNWAY DROPS</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-sans text-neutral-900 tracking-tight">New Couture Arrivals</h2>
          </div>
          <button 
            id="home_view_all_arrivals_btn"
            onClick={() => setView('collection')}
            className="flex items-center space-x-1.5 text-xs font-bold text-neutral-800 hover:text-neutral-950 font-sans tracking-wide"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Arrivals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product) => {
            const isFav = wishlist.includes(product.id);
            return (
              <div 
                key={product.id}
                className="group bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
              >
                {/* Image and Quick Actions banner */}
                <div className="relative h-72 bg-neutral-50 flex items-center justify-center p-4 overflow-hidden">
                  <img 
                    src={product.mainImage} 
                    alt={product.name} 
                    onClick={() => setView('detail', product.id)}
                    className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-102 transition-transform duration-500 cursor-pointer"
                  />

                  {/* Top tags (New, Runway etc) */}
                  <div className="absolute top-4 left-4 flex flex-col space-y-2">
                    {product.tags.map(tag => (
                      <span key={tag} className="bg-neutral-900 text-white text-[9px] font-mono font-medium tracking-[0.1em] px-2.5 py-1 rounded shadow">
                        {tag.toUpperCase()}
                      </span>
                    ))}
                  </div>

                  {/* Favorite action icon button */}
                  <button 
                    id={`fav_btn_home_${product.id}`}
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur rounded-full hover:bg-white shadow text-neutral-600 hover:text-neutral-900 transition-all z-10"
                  >
                    <svg className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-neutral-400'}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>

                  {/* Virtual Try-On link hover pill */}
                  <div className="absolute inset-x-0 bottom-4 flex justify-center translate-y-12 group-hover:translate-y-0 transition-transform duration-300 z-10">
                    <button
                      id={`try_on_pill_home_${product.id}`}
                      onClick={() => setView('try-on')}
                      className="px-4 py-2 bg-neutral-900 text-white rounded-full text-xs font-semibold shadow-lg hover:bg-neutral-800 transition-colors flex items-center space-x-1.5"
                    >
                      <Camera className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>Instant Try-On</span>
                    </button>
                  </div>
                </div>

                {/* Information panel */}
                <div className="p-6 space-y-3.5">
                  <div className="flex items-center justify-between text-neutral-400 text-[10px] font-mono uppercase tracking-widest">
                    <span>{product.brand}</span>
                    <span className="flex items-center font-sans tracking-normal font-medium text-neutral-700">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400 mr-1" />
                      {product.rating}
                    </span>
                  </div>

                  <h3 
                    onClick={() => setView('detail', product.id)}
                    className="text-base font-sans font-bold text-neutral-900 hover:text-neutral-600 transition-colors cursor-pointer line-clamp-1"
                  >
                    {product.name}
                  </h3>

                  <div className="font-mono text-xs text-neutral-500">
                    Fit recommended: <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-sans text-[10px] font-semibold">{product.shape} profile</span>
                  </div>

                  <div className="border-t border-neutral-100 pt-4 flex items-center justify-between">
                    <span className="text-base font-bold font-sans text-neutral-900">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <button 
                      id={`buy_arrivals_btn_${product.id}`}
                      onClick={() => setView('detail', product.id)}
                      className="text-xs font-semibold font-sans text-neutral-800 hover:text-neutral-950 flex items-center space-x-1 border-b border-transparent hover:border-neutral-950 pb-0.5 transition-all"
                    >
                      <span>Tailor Fit</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Smart Recommendation Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 rounded-3xl overflow-hidden relative border border-neutral-800 shadow-xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Subtle glowing orbs in decoration */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-emerald-500/10 rounded-full filter blur-[100px]" />
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-blue-500/10 rounded-full filter blur-[100px]" />

          <div className="space-y-6 max-w-xl text-white relative z-10 text-center lg:text-left">
            <span className="text-emerald-400 font-mono text-[10px] font-bold tracking-[0.25em] bg-emerald-950/60 border border-emerald-800/40 px-3 py-1 rounded-full uppercase">
              AI Powered Precision
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-sans text-white tracking-tight leading-tight">
              Unlock Your Perfect <br className="hidden sm:block" />
              Eyewear Configuration.
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Why guess your perfect frames? Use our high-fidelity ocular scanning algorithm. Our platform computes cheekbone heights, pupillary widths, and mandibular curvatures in 4 seconds to recommend frames matching your physical outline.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
              <button
                id="promo_match_btn"
                onClick={() => setView('face-analysis')}
                className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-medium text-xs rounded transition-all shadow-md flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-emerald-200" />
                <span>Upload Profile Picture</span>
              </button>
              
              <button
                id="promo_tryon_btn"
                onClick={() => setView('try-on')}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white font-sans font-medium text-xs rounded border border-white/20 transition-all flex items-center justify-center space-x-2"
              >
                <Camera className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>Open Instant Try-On Mirror</span>
              </button>
            </div>
          </div>

          {/* Interactive Simulated Scanning Panel on right side */}
          <div className="relative z-10 w-full max-w-[320px] h-[340px] bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-6">
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black" />
            
            {/* Ocular Scanning Loop Graphics */}
            <div className="w-48 h-48 rounded-full border border-neutral-700/60 flex items-center justify-center relative animate-spin duration-10000">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1.5 w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]" />
              <div className="w-36 h-36 rounded-full border border-neutral-800 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border border-dashed border-emerald-500/30 flex items-center justify-center" />
              </div>
            </div>

            {/* Simulated Model Avatar Overlay */}
            <div className="absolute inset-y-12 inset-x-6 flex flex-col items-center justify-center space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" 
                alt="Scanning face simulation" 
                className="w-28 h-28 rounded-full object-cover border border-neutral-700 shadow-md grayscale"
              />
              <div className="text-center space-y-1.5 bg-black/75 px-4 py-2 rounded-xl border border-neutral-800/80 backdrop-blur-md">
                <p className="text-[10px] font-mono tracking-widest text-emerald-400 font-bold animate-pulse">FACIAL OUTLINE DETECTED</p>
                <p className="text-[11px] font-sans text-neutral-300 font-semibold">Identified Shape: Oval (98%)</p>
              </div>
            </div>

            {/* Sweep lasers */}
            <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent top-1/4 shadow-[0_0_15px_rgba(16,185,129,0.7)] animate-bounce" />
          </div>

        </div>
      </section>

      {/* 5. Luxury Testimonial Grid section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-neutral-100">
        <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
          <span className="text-[9px] font-mono tracking-[0.3em] text-neutral-400 uppercase">Patron Testimonials</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-sans text-neutral-900 tracking-tight">The Lenskraft Experience</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote: "The virtual try-on is staggeringly realistic. I compared my saved looks on different frame widths, and when the Prada VPR geometric eyeglasses arrived, they matched my face dimensions precisely. Breathtaking quality.",
              author: "Ananya Sharma",
              location: "Mumbai, Maharashtra",
              stars: 5
            },
            {
              quote: "Our optometrist validation flow gives immense confidence. It is a seamless combination of advanced online styling scans combined with standard professional optical craftsmanship. My Tom Ford blue-lights look outstanding.",
              author: "Dr. Vivek Kumar",
              location: "Bengaluru, Karnataka",
              stars: 5
            },
            {
              quote: "The Face Outline recommendation works accurately. I uploaded my profile photo and got recommended Oval and Geometric contours which perfectly framed my strong cheekbones. I will never buy eyewear blindly again.",
              author: "Arjun Mehta",
              location: "New Delhi, Delhi",
              stars: 5
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-neutral-100/80 shadow-sm space-y-4">
              <div className="flex text-amber-400">
                {Array.from({ length: item.stars }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-neutral-600 italic leading-relaxed">"{item.quote}"</p>
              <div className="border-t border-neutral-100 pt-4 flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-950 font-sans">{item.author}</span>
                <span className="text-[10px] font-mono text-neutral-400">{item.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
