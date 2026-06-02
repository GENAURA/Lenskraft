import React, { useState, useEffect } from 'react';
import { Filter, RotateCcw, Camera, Heart, Check, Sparkles, ChevronDown, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface CollectionViewProps {
  setView: (view: string, productId?: string) => void;
  toggleWishlist: (id: string) => void;
  wishlist: string[];
  initialShapeFilter?: string;
  onClearInitialFilter?: () => void;
}

export default function CollectionView({ 
  setView, 
  toggleWishlist, 
  wishlist, 
  initialShapeFilter,
  onClearInitialFilter 
}: CollectionViewProps) {
  // Filters state
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedShapes, setSelectedShapes] = useState<string[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(30000);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  // Sync initial face shape filter deep link if provided
  useEffect(() => {
    if (initialShapeFilter) {
      setSelectedShapes([initialShapeFilter]);
      setCurrentPage(1);
    }
  }, [initialShapeFilter]);

  // Grab options lists statically
  const brands = Array.from(new Set(PRODUCTS.map(p => p.brand)));
  const shapes = Array.from(new Set(PRODUCTS.map(p => p.shape)));
  const genders = ['Unisex', 'Men', 'Women'];
  const types = ['Eyeglasses', 'Sunglasses'];

  // Toggle helpers
  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
    setCurrentPage(1);
  };

  const toggleShape = (shape: string) => {
    setSelectedShapes(prev => 
      prev.includes(shape) ? prev.filter(s => s !== shape) : [...prev, shape]
    );
    // If the user manually overrides, clear initial pre-filter callback to keep state tidy
    if (onClearInitialFilter) onClearInitialFilter();
    setCurrentPage(1);
  };

  const toggleGender = (gender: string) => {
    setSelectedGenders(prev => 
      prev.includes(gender) ? prev.filter(g => g !== gender) : [...prev, gender]
    );
    setCurrentPage(1);
  };

  const toggleType = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
    setCurrentPage(1);
  };

  const resetAllFilters = () => {
    setSelectedBrands([]);
    setSelectedShapes([]);
    setSelectedGenders([]);
    setSelectedTypes([]);
    setMaxPrice(30000);
    setSortBy('featured');
    if (onClearInitialFilter) onClearInitialFilter();
    setCurrentPage(1);
  };

  // Filter & Sort Logic
  const filteredProducts = PRODUCTS.filter(p => {
    // Brands match
    if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
    // Shapes match
    if (selectedShapes.length > 0 && !selectedShapes.includes(p.shape)) return false;
    // Genders match
    if (selectedGenders.length > 0 && !selectedGenders.includes(p.gender)) return false;
    // Types match
    if (selectedTypes.length > 0 && !selectedTypes.includes(p.type)) return false;
    // Price match
    if (p.price > maxPrice) return false;

    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    // Featured (featured items first, then alphabetical)
    if (sortBy === 'featured') {
      const aFeatured = a.featured ? 1 : 0;
      const bFeatured = b.featured ? 1 : 0;
      return bFeatured - aFeatured || a.name.localeCompare(b.name);
    }
    return 0;
  });

  // Pagination bounds
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="bg-white min-h-screen">
      
      {/* Promotion Sub-Banner */}
      <section className="bg-neutral-900 text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight">Luxury Sights & Eyewear</h1>
            <p className="text-xs text-neutral-400 font-sans">
              Filtered in real-time according to ocular symmetry constraints & professional Italian finishes.
            </p>
          </div>
          
          <div className="flex items-center space-x-3 shrink-0">
            {initialShapeFilter && (
              <div className="bg-emerald-950 border border-emerald-800 text-emerald-300 text-[10px] font-mono px-3 py-1.5 rounded-lg flex items-center space-x-2 animate-bounce">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                <span>AI SHAPE: {initialShapeFilter.toUpperCase()} APPLIED</span>
                <button 
                  id="clear_initial_filter_badge"
                  onClick={() => {
                    setSelectedShapes([]);
                    if (onClearInitialFilter) onClearInitialFilter();
                  }}
                  className="font-bold hover:text-white border-l border-emerald-800 pl-2 text-[11px] cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}
            
            <button
              id="collection_face_quiz_btn"
              onClick={() => setView('face-analysis')}
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded text-xs font-semibold font-sans flex items-center space-x-1.5 transition-colors text-white"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Diagnose Match Profile</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Filter & Grid Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* A. FILTER SIDEBAR (Left on desktop, top collapsible on mobile) */}
          <aside className="w-full lg:w-72 shrink-0 space-y-8">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <span className="text-sm font-sans font-bold flex items-center space-x-2 text-neutral-900">
                <Filter className="w-4 h-4 text-neutral-800" />
                <span>REFINE SELECTION</span>
              </span>
              <button
                id="reset_filters_btn"
                onClick={resetAllFilters}
                className="text-[10px] font-mono tracking-wider font-semibold text-neutral-400 hover:text-neutral-900 flex items-center space-x-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>CLEAR ALL</span>
              </button>
            </div>

            {/* Filter Section: LENS TYPE */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-sans text-neutral-900 tracking-wider uppercase">LENS CATEGORY</h4>
              <div className="space-y-2">
                {types.map(t => (
                  <label key={t} className="flex items-center space-x-2.5 text-xs text-neutral-600 hover:text-neutral-950 cursor-pointer">
                    <input
                      id={`filter_type_${t.toLowerCase()}`}
                      type="checkbox"
                      checked={selectedTypes.includes(t)}
                      onChange={() => toggleType(t)}
                      className="rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900 w-4 h-4"
                    />
                    <span className={selectedTypes.includes(t) ? "font-bold text-neutral-950" : ""}>{t}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Filter Section: BRANDS */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-sans text-neutral-900 tracking-wider uppercase">DESIGNER BRAND</h4>
              <div className="space-y-2">
                {brands.map(b => (
                  <label key={b} className="flex items-center space-x-2.5 text-xs text-neutral-600 hover:text-neutral-950 cursor-pointer">
                    <input
                      id={`filter_brand_${b.replace(/\s+/g, '_').toLowerCase()}`}
                      type="checkbox"
                      checked={selectedBrands.includes(b)}
                      onChange={() => toggleBrand(b)}
                      className="rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900 w-4 h-4"
                    />
                    <span className={selectedBrands.includes(b) ? "font-bold text-neutral-950" : ""}>{b}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Filter Section: GEOMETRY SHAPES */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-sans text-neutral-900 tracking-wider uppercase">FRAME GEOMETRY</h4>
              <div className="space-y-2">
                {shapes.map(s => (
                  <label key={s} className="flex items-center space-x-2.5 text-xs text-neutral-600 hover:text-neutral-950 cursor-pointer">
                    <input
                      id={`filter_shape_${s.toLowerCase()}`}
                      type="checkbox"
                      checked={selectedShapes.includes(s)}
                      onChange={() => toggleShape(s)}
                      className="rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900 w-4 h-4"
                    />
                    <span className={selectedShapes.includes(s) ? "font-bold text-neutral-950" : ""}>{s} Profile</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Filter Section: GENDER */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-sans text-neutral-900 tracking-wider uppercase">GENDER / ARCHETYPE</h4>
              <div className="space-y-2">
                {genders.map(g => (
                  <label key={g} className="flex items-center space-x-2.5 text-xs text-neutral-600 hover:text-neutral-950 cursor-pointer">
                    <input
                      id={`filter_gender_${g.toLowerCase()}`}
                      type="checkbox"
                      checked={selectedGenders.includes(g)}
                      onChange={() => toggleGender(g)}
                      className="rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900 w-4 h-4"
                    />
                    <span className={selectedGenders.includes(g) ? "font-bold text-neutral-950" : ""}>{g}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Filter Section: PRICE LIMIT SLIDER */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs text-neutral-900 font-sans font-bold">
                <span className="tracking-wider uppercase">MAXIMUM PRICE</span>
                <span className="font-mono bg-neutral-100 px-2 py-0.5 rounded">₹{maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                id="filter_price_slider"
                type="range"
                min="5000"
                max="30000"
                step="500"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="w-full accent-neutral-900 bg-neutral-200 rounded-lg cursor-pointer range-sm h-1.5"
              />
              <div className="flex justify-between text-[10px] font-mono text-neutral-400">
                <span>₹5,000</span>
                <span>₹30,000</span>
              </div>
            </div>

          </aside>

          {/* B. PRODUCT LISTINGS (Right relative on desktop) */}
          <div className="flex-1 space-y-8">
            
            {/* Sorting controls panel */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-neutral-100 pb-4">
              <p className="text-xs text-neutral-500 font-sans">
                Showing <span className="font-bold text-neutral-900">{sortedProducts.length}</span> luxury styles
              </p>

              <div className="flex items-center space-x-2.5 self-end sm:self-auto">
                <span className="text-xs font-sans text-neutral-500">Order by:</span>
                <div className="relative">
                  <select
                    id="collection_sort_select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-neutral-50 border border-neutral-200 text-xs font-sans font-semibold rounded px-3 py-1.5 text-neutral-800 focus:outline-none focus:border-neutral-400 select-none appearance-none pr-8 cursor-pointer"
                  >
                    <option value="featured">Featured Sequence</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Expert Rating</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Main Product Grid */}
            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedProducts.map((p) => {
                  const isFav = wishlist.includes(p.id);
                  return (
                    <div 
                      key={p.id}
                      className="group bg-white rounded-xl border border-neutral-100/90 hover:border-neutral-200 p-4 transition-all duration-300 relative flex flex-col justify-between hover:shadow-md"
                    >
                      {/* Image panel & Try-on hover element */}
                      <div className="relative h-56 bg-neutral-50/60 rounded-lg flex items-center justify-center p-3 overflow-hidden">
                        <img 
                          src={p.mainImage} 
                          alt={p.name} 
                          className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-102 transition-transform duration-500 cursor-pointer"
                          onClick={() => setView('detail', p.id)}
                        />

                        {/* Top indicators */}
                        {p.featured && (
                          <span className="absolute top-2 left-2 bg-emerald-50 text-emerald-800 text-[9px] font-mono font-medium tracking-wide px-2 py-0.5 rounded-full uppercase border border-emerald-100">
                            EXPERT PICK
                          </span>
                        )}

                        {/* Favorites button */}
                        <button 
                          id={`fav_btn_coll_${p.id}`}
                          onClick={() => toggleWishlist(p.id)}
                          className="absolute top-2 right-2 p-1.5 bg-white/95 backdrop-blur rounded-full hover:bg-white shadow text-neutral-600 hover:text-neutral-900 transition-all z-10"
                        >
                          <svg className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-neutral-400'}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>

                        {/* Hover try-on overlay */}
                        <div className="absolute inset-x-0 bottom-2 flex justify-center translate-y-12 group-hover:translate-y-0 transition-transform duration-300 z-10">
                          <button
                            id={`try_on_pill_coll_${p.id}`}
                            onClick={() => setView('try-on')}
                            className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full text-[10px] font-bold shadow-md transition-colors flex items-center space-x-1"
                          >
                            <Camera className="w-3 h-3 text-emerald-400" />
                            <span>Virtual Try-On</span>
                          </button>
                        </div>
                      </div>

                      {/* Info details */}
                      <div className="pt-4 flex flex-col justify-between flex-1">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-neutral-400 text-[9px] font-mono tracking-widest uppercase">
                            <span>{p.brand}</span>
                            <span className="flex items-center text-neutral-600 font-sans tracking-normal font-medium">
                              ★ {p.rating}
                            </span>
                          </div>

                          <h3 
                            id={`product_title_coll_${p.id}`}
                            onClick={() => setView('detail', p.id)}
                            className="text-sm font-sans font-bold text-neutral-900 hover:text-neutral-600 cursor-pointer line-clamp-1"
                          >
                            {p.name}
                          </h3>

                          {/* Specific metadata indices matches */}
                          <div className="flex flex-wrap gap-1 pt-1.5">
                            <span className="bg-neutral-100 text-neutral-700 font-sans text-[9px] px-2 py-0.5 rounded">
                              {p.shape} Profile
                            </span>
                            <span className="bg-neutral-100 text-neutral-600 font-sans text-[9px] px-2 py-0.5 rounded">
                              {p.specs.material}
                            </span>
                          </div>
                        </div>

                        {/* Cost & action buttons */}
                        <div className="border-t border-neutral-100 mt-4 pt-3 flex items-center justify-between">
                          <span className="text-sm font-bold font-sans text-neutral-900">
                            ₹{p.price.toLocaleString('en-IN')}
                          </span>
                          <button
                            id={`tailor_btn_coll_${p.id}`}
                            onClick={() => setView('detail', p.id)}
                            className="text-[10px] font-mono font-bold tracking-wider text-neutral-900 border-b border-neutral-900 hover:text-neutral-500 hover:border-neutral-400 pb-0.5 transition-all text-right"
                          >
                            VIEW DETAILS
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-24 border border-dashed border-neutral-200 rounded-2xl bg-neutral-50/50">
                <p className="text-neutral-400 font-sans text-sm font-medium">No luxury frame matches the set filters.</p>
                <button
                  id="not_found_reset_btn"
                  onClick={resetAllFilters}
                  className="mt-4 px-4 py-2 bg-neutral-900 text-white rounded text-xs font-semibold hover:bg-neutral-800 transition-colors"
                >
                  Reset Active Filters
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 pt-8 border-t border-neutral-100">
                <button
                  id="page_prev_btn"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 bg-neutral-50 border border-neutral-200 text-xs font-sans font-medium rounded text-neutral-600 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Previous
                </button>
                
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pNum = idx + 1;
                  return (
                    <button
                      id={`pnum_btn_${pNum}`}
                      key={pNum}
                      onClick={() => setCurrentPage(pNum)}
                      className={`h-8 w-8 text-xs font-mono font-bold rounded flex items-center justify-center transition-all ${
                        currentPage === pNum 
                          ? 'bg-neutral-900 text-white' 
                          : 'bg-neutral-50 border border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}

                <button
                  id="page_next_btn"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 bg-neutral-50 border border-neutral-200 text-xs font-sans font-medium rounded text-neutral-600 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next
                </button>
              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
