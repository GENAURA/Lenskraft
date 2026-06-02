import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, User, Sparkles, Camera, Menu, X } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  currentView: string;
  setView: (view: string, productId?: string) => void;
  cart: CartItem[];
  wishlist: string[];
  currentUser: { name: string; email: string; phone?: string } | null;
  onLogout: () => void;
}

export default function Header({ currentView, setView, cart, wishlist, currentUser, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { label: 'Collection', view: 'collection' },
    { label: 'AI Face Analysis', view: 'face-analysis', icon: Sparkles },
    { label: 'Virtual Try-On', view: 'try-on', icon: Camera },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-100 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo with the precise custom vector design representing the attached image */}
          <div className="flex items-center">
            <button 
              id="header_logo_btn"
              onClick={() => { setView('home'); setMobileMenuOpen(false); }} 
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="relative flex items-center justify-center shrink-0">
                <svg className="w-14 h-11" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Sun inside Left Frame */}
                  <g id="left-lens-sun">
                    {/* Golden Sun half core */}
                    <path d="M 40 64 C 40 52, 50 42, 62 42 C 74 42, 84 52, 84 64 Z" fill="#E2AF4B" />
                    {/* Golden sun rays */}
                    <line x1="62" y1="36" x2="62" y2="28" stroke="#E2AF4B" strokeWidth="3" strokeLinecap="round" />
                    <line x1="48" y1="44" x2="40" y2="36" stroke="#E2AF4B" strokeWidth="3" strokeLinecap="round" />
                    <line x1="76" y1="44" x2="84" y2="36" stroke="#E2AF4B" strokeWidth="3" strokeLinecap="round" />
                    <line x1="40" y1="56" x2="32" y2="52" stroke="#E2AF4B" strokeWidth="3" strokeLinecap="round" />
                    <line x1="84" y1="56" x2="92" y2="52" stroke="#E2AF4B" strokeWidth="3" strokeLinecap="round" />
                  </g>
                  
                  {/* Thick stylish dark-blue spectacles/glasses frames outline exactly like the layout */}
                  <path 
                    d="M 18 36 C 26 26, 52 26, 68 40 C 84 26, 110 26, 118 36 C 130 50, 134 68, 122 84 C 110 100, 86 100, 78 94 C 78 94, 76 96, 74 97 C 70 100, 56 100, 44 94 C 32 84, 10 72, 18 36 Z" 
                    stroke="#112A46" 
                    strokeWidth="10" 
                    strokeLinejoin="round" 
                    strokeLinecap="round"
                    fill="none" 
                  />
                  
                  {/* Bridge */}
                  <path d="M 68 49 C 72 45, 80 45, 84 49" stroke="#112A46" strokeWidth="8" strokeLinecap="round" />
                  
                  {/* Right lens gentle reflection arc */}
                  <path d="M 94 48 C 104 44, 114 52, 112 66" stroke="#112A46" strokeWidth="3.5" strokeLinecap="round" opacity="0.3" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-sans font-black tracking-tight text-[#112A46] group-hover:text-emerald-600 transition-colors">
                  Lenskraft
                </span>
                <span className="text-[9px] font-mono font-bold tracking-[0.18em] text-emerald-600 uppercase">
                  Sunglasses & Lenses
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8 items-center">
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  id={`nav_${item.view}`}
                  key={item.view}
                  onClick={() => setView(item.view)}
                  className={`flex items-center space-x-1.5 text-sm font-sans font-medium tracking-wide transition-all py-1.5 border-b-2 hover:text-[#112A46] ${
                    isActive 
                      ? 'border-[#112A46] text-[#112A46] font-bold' 
                      : 'border-transparent text-neutral-500'
                  }`}
                >
                  {item.icon && <item.icon className="w-4 h-4 text-emerald-600 ml-0.5" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Search Input Bar */}
            <div className="relative flex items-center bg-neutral-100/80 border border-neutral-200/60 rounded-lg px-3 py-1.5 w-44 lg:w-56 focus-within:w-60 focus-within:border-neutral-400 focus-within:bg-white transition-all">
              <Search className="w-4 h-4 text-neutral-400 mr-2" />
              <input 
                id="header_search_input"
                type="text" 
                placeholder="Search premium spectacles..." 
                className="bg-transparent text-xs text-neutral-800 focus:outline-none w-full font-medium"
                onFocus={() => setView('collection')}
              />
            </div>

            {/* Wishlist Icon */}
            <button 
              id="header_wishlist_btn"
              onClick={() => setView('wishlist')} 
              className="relative p-2 text-neutral-600 hover:text-rose-600 transition-colors"
              title="My Wishlist"
            >
              <Heart className={`w-5.5 h-5.5 ${wishlist.length > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-ping" />
              )}
            </button>

            {/* Shopping Bag Icon */}
            <button 
              id="header_cart_btn"
              onClick={() => setView('cart')} 
              className="relative p-2 text-neutral-600 hover:text-emerald-600 transition-colors"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#112A46] text-[10px] font-mono text-white ring-2 ring-white font-bold">
                  {totalCartItems}
                </span>
              )}
            </button>

            <div className="h-6 w-[1px] bg-neutral-200" />

            {/* User Profile / Auth Action */}
            {currentUser ? (
              <button 
                id="header_profile_btn"
                onClick={() => {
                  const confirmLogout = window.confirm(`Logged in as ${currentUser.name} (${currentUser.email}).\nWould you like to sign out of your Lenskraft fitting suite?`);
                  if (confirmLogout) {
                    onLogout();
                  }
                }} 
                className="flex items-center space-x-2.5 p-1 px-2.5 rounded-xl hover:bg-neutral-100 transition-all text-neutral-700 border border-neutral-150 shadow-xs"
                title="Click to sign out"
              >
                <div id="user_avatar" className="w-[30px] h-[30px] rounded-full bg-[#112A46] text-emerald-400 font-mono text-xs flex items-center justify-center font-bold">
                  {currentUser.name ? currentUser.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().substring(0, 2) : 'U'}
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-extrabold font-sans text-neutral-800 leading-none">{currentUser.name.split(' ')[0]}</span>
                  <span className="text-[9px] font-mono font-medium text-emerald-600 block mt-0.5 leading-none">Member Mode</span>
                </div>
              </button>
            ) : (
              <button 
                id="header_login_btn"
                onClick={() => setView('login')} 
                className="px-4 py-2 bg-[#112A46] hover:bg-emerald-600 text-white hover:text-[#112A46] text-xs font-extrabold rounded-xl transition-all font-sans duration-200 shadow-sm"
              >
                Login / Signup
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              id="mobile_cart_btn"
              onClick={() => setView('cart')} 
              className="relative p-2 text-neutral-600"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {totalCartItems > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-neutral-950 rounded-full" />
              )}
            </button>

            <button
              id="mobile_menu_toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-neutral-600 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-100 px-4 py-6 space-y-4 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="space-y-2">
            {navItems.map((item) => (
              <button
                id={`mobile_nav_${item.view}`}
                key={item.view}
                onClick={() => { setView(item.view); setMobileMenuOpen(false); }}
                className="w-full text-left py-3 px-4 font-sans font-medium text-neutral-800 hover:bg-neutral-50 rounded-lg flex items-center space-x-2"
              >
                {item.icon && <item.icon className="w-4 h-4 text-emerald-600" />}
                <span>{item.label}</span>
              </button>
            ))}
            <button
              id="mobile_nav_wishlist"
              onClick={() => { setView('wishlist'); setMobileMenuOpen(false); }}
              className="w-full text-left py-3 px-4 font-sans font-medium text-neutral-800 hover:bg-neutral-50 rounded-lg flex items-center justify-between"
            >
              <span className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-neutral-600" />
                <span>My Wishlist</span>
              </span>
              <span className="bg-neutral-100 text-xs text-neutral-600 px-2 py-0.5 rounded-full font-mono">
                {wishlist.length}
              </span>
            </button>
          </div>

          <div className="border-t border-neutral-100 pt-4 px-4">
            {currentUser ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div id="user_avatar_mobile" className="w-[30px] h-[30px] rounded-full bg-[#112A46] text-emerald-400 font-mono text-xs flex items-center justify-center font-bold">
                    {currentUser.name ? currentUser.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().substring(0, 2) : 'U'}
                  </div>
                  <span className="text-xs text-neutral-700 font-sans font-bold">Logged in: {currentUser.name.split(' ')[0]}</span>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <button
                id="mobile_login_signup_btn"
                onClick={() => {
                  setView('login');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center py-3 bg-[#112A46] hover:bg-emerald-600 text-white hover:text-[#112A46] text-xs font-extrabold rounded-xl transition-all"
              >
                Login / Sign Up
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
