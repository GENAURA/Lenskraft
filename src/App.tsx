import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import CollectionView from './components/CollectionView';
import ProductDetailView from './components/ProductDetailView';
import TryOnView from './components/TryOnView';
import FaceAnalysisView from './components/FaceAnalysisView';
import WishlistView from './components/WishlistView';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import LoginSignupView from './components/LoginSignupView';
import { CartItem, Product, ColorOption, SavedLook } from './types';

export default function App() {
  // Views states routing
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('vpr-408');

  // User Session Management
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; phone?: string } | null>(() => {
    const saved = localStorage.getItem('lenskraft_active_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('lenskraft_active_user');
    setCurrentUser(null);
    setView('home');
  };

  // Shared application states
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['vpr-408', 'op-sheldrake']); // Initial pre-populated luxury favorites
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [initialShapeFilter, setInitialShapeFilter] = useState<string>('');

  // Initial user look snap
  const [savedLooks, setSavedLooks] = useState<SavedLook[]>([
    {
      id: 'look-preset-1',
      imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=200',
      timestamp: '11:15 AM',
      analyzedFaceShape: 'Oval',
      associatedProductId: 'rb-clubmaster'
    }
  ]);

  // Page Routing triggers
  const setView = (view: string, productId?: string) => {
    setCurrentView(view);
    if (productId) {
      setSelectedProductId(productId);
    }
    // Automatically lift scroll view to top on transitions
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // State actions: WISHLIST TOGGLE
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  // State actions: ADDTOCART ENGINE
  const addToCart = (product: Product, quantity: number, color: ColorOption, size: string) => {
    const cartItemId = `${product.id}-${color.name}-${size}`;
    
    setCart(prev => {
      const existing = prev.find(item => item.id === cartItemId);
      if (existing) {
        return prev.map(item => 
          item.id === cartItemId 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      } else {
        const newItem: CartItem = {
          id: cartItemId,
          product,
          quantity,
          selectedColor: color,
          selectedSize: size
        };
        return [...prev, newItem];
      }
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Move individual item from wishlist directly to active cart (using standard default selections)
  const moveToCart = (product: Product) => {
    addToCart(product, 1, product.colorOptions[0], product.sizeInfo[0]);
    // Remove from wishlist automatically once added to cart safely
    toggleWishlist(product.id);
  };

  const clearCart = () => {
    setCart([]);
    setDiscountPercentage(0);
  };

  // Looks snapshot operations
  const saveLook = (look: SavedLook) => {
    setSavedLooks(prev => [look, ...prev]);
  };

  const deleteLook = (id: string) => {
    setSavedLooks(prev => prev.filter(l => l.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50/20 text-neutral-900 font-sans antialiased selection:bg-neutral-950 selection:text-white">
      
      {/* Lenskart-style Premium Top Utility Bar */}
      <div className="bg-neutral-50 text-neutral-500 text-[11px] py-1.5 px-4 md:px-8 border-b border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-1.5 font-sans font-medium">
        <div className="flex items-center gap-4 text-[10px] sm:text-xs overflow-x-auto scrollbar-none py-0.5">
          <span className="hover:text-emerald-600 cursor-pointer">Corporate</span>
          <span className="text-neutral-200">|</span>
          <span className="hover:text-emerald-600 cursor-pointer flex items-center gap-0.5" onClick={() => setView('face-analysis')}>🔍 AI Size Finder</span>
          <span className="text-neutral-200">|</span>
          <span className="hover:text-emerald-600 cursor-pointer flex items-center gap-0.5" onClick={() => setView('try-on')}>📸 Try @ Home</span>
          <span className="text-neutral-200">|</span>
          <span className="hover:text-emerald-600 cursor-pointer">Cobrowsing</span>
          <span className="text-neutral-200">|</span>
          <span className="hover:text-emerald-600 cursor-pointer">Partner With Us</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 text-[10px] sm:text-[11px]">
          <a href="tel:+918210342257" className="flex items-center gap-1 text-neutral-800 hover:text-emerald-600 font-bold transition-colors">
            <span className="text-emerald-500 text-xs">📞</span> Call/WhatsApp: +91 821 034 2257
          </a>
          <span className="hidden sm:inline text-neutral-200">|</span>
          <a href="mailto:lenskraft90875@gmail.com" className="flex items-center gap-1 hover:text-neutral-800 transition-colors">
            <span>✉️</span> lenskraft90875@gmail.com
          </a>
          <span className="hidden sm:inline text-neutral-200">|</span>
          <a href="https://instagram.com/lenskraft_01" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-neutral-800 transition-colors">
            <span>📸</span> @lenskraft_01
          </a>
        </div>
      </div>

      {/* Elegant Premium Shipping Ribbon */}
      <div className="bg-[#112A46] text-white text-[11px] font-mono tracking-widest py-1.5 px-4 text-center select-none uppercase font-bold flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>⚡ COMPLIMENTARY 2-DAY EXPRESS COURIER FOR ALL REGISTERED MEMBERS</span>
      </div>

      {/* Main navigation header */}
      <Header 
        currentView={currentView} 
        setView={setView} 
        cart={cart} 
        wishlist={wishlist} 
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main dynamic router stage with subtle entry animations support */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <HomeView 
            setView={setView} 
            toggleWishlist={toggleWishlist} 
            wishlist={wishlist} 
          />
        )}

        {currentView === 'login' && (
          <LoginSignupView 
            setView={setView} 
            setCurrentUser={setCurrentUser}
          />
        )}

        {currentView === 'collection' && (
          <CollectionView 
            setView={setView} 
            toggleWishlist={toggleWishlist} 
            wishlist={wishlist} 
            initialShapeFilter={initialShapeFilter}
            onClearInitialFilter={() => setInitialShapeFilter('')}
          />
        )}

        {currentView === 'detail' && (
          <ProductDetailView 
            productId={selectedProductId}
            setView={setView}
            addToCart={addToCart}
            toggleWishlist={toggleWishlist}
            wishlist={wishlist}
          />
        )}

        {currentView === 'try-on' && (
          <TryOnView 
            setView={setView}
            savedLooks={savedLooks}
            saveLook={saveLook}
            deleteLook={deleteLook}
            selectedProductId={selectedProductId}
          />
        )}

        {currentView === 'face-analysis' && (
          <FaceAnalysisView 
            setView={setView}
            onSetShapeFilter={(shape) => setInitialShapeFilter(shape)}
          />
        )}

        {currentView === 'wishlist' && (
          <WishlistView 
            setView={setView}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            savedLooks={savedLooks}
            deleteLook={deleteLook}
            moveToCart={moveToCart}
          />
        )}

        {currentView === 'cart' && (
          <CartView 
            setView={setView}
            cart={cart}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
            discountPercentage={discountPercentage}
            setDiscountPercentage={(val) => setDiscountPercentage(val)}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView 
            setView={setView}
            cart={cart}
            discountPercentage={discountPercentage}
            clearCart={clearCart}
          />
        )}
      </main>

      {/* Shared luxury footer */}
      <Footer setView={setView} />

    </div>
  );
}
