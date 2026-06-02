import React, { useState, useEffect } from 'react';
import { Sparkles, Camera, Heart, Star, Check, HelpCircle, MapPin, Plus, Minus, ArrowLeft, Send } from 'lucide-react';
import { Product, ColorOption, CartItem } from '../types';
import { PRODUCTS } from '../data';

interface ProductDetailViewProps {
  productId: string;
  setView: (view: string, productId?: string) => void;
  addToCart: (product: Product, quantity: number, color: ColorOption, size: string) => void;
  toggleWishlist: (id: string) => void;
  wishlist: string[];
}

export default function ProductDetailView({ 
  productId, 
  setView, 
  addToCart, 
  toggleWishlist, 
  wishlist 
}: ProductDetailViewProps) {
  
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  // Gallery view and details states
  const [activeImage, setActiveImage] = useState<string>(product.mainImage);
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colorOptions[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizeInfo[0]);
  const [quantity, setQuantity] = useState<number>(1);
  
  // Interactive delivery checker states
  const [pinCode, setPinCode] = useState<string>('');
  const [deliveryMessage, setDeliveryMessage] = useState<string | null>(null);
  const [isCheckingDelivery, setIsCheckingDelivery] = useState<boolean>(false);

  // Custom User Review simulator
  const [reviewsList, setReviewsList] = useState(product.reviews);
  const [newComment, setNewComment] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newRating, setNewRating] = useState(5);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync state if product changes
  useEffect(() => {
    setActiveImage(product.mainImage);
    setSelectedColor(product.colorOptions[0]);
    setSelectedSize(product.sizeInfo[0]);
    setQuantity(1);
    setPinCode('');
    setDeliveryMessage(null);
    setReviewsList(product.reviews);
  }, [product]);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    
    // Display short luxury toast feedback
    setToastMessage(`Added 1x ${product.name} to Shopping Cart.`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Check custom delivery message simulation
  const checkDeliveryPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinCode.trim()) return;

    setIsCheckingDelivery(true);
    setDeliveryMessage(null);

    setTimeout(() => {
      setIsCheckingDelivery(false);
      const randomDays = Math.floor(Math.random() * 2) + 2; // 2-3 Days
      setDeliveryMessage(
        `✓ Premium Ocular Logistics: Deliverable to ${pinCode} via Express Shipping. Guaranteed delivery in ${randomDays} business days with signature secure check.`
      );
    }, 1200);
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !newUserName.trim()) return;

    const addedReview = {
      id: `custom-rev-${Date.now()}`,
      username: newUserName,
      rating: newRating,
      comment: newComment,
      date: 'Just Now',
      recommended: true
    };

    setReviewsList(prev => [addedReview, ...prev]);
    setNewComment('');
    setNewUserName('');
    setNewRating(5);
  };

  // Get other related products (same shape or brand)
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

  const isFavorite = wishlist.includes(product.id);

  return (
    <div className="bg-neutral-50/30 pb-24">
      
      {/* Toast alert banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 border border-neutral-800 text-white px-5 py-4 rounded-xl shadow-2xl flex items-center space-x-3.5 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-sans font-medium">{toastMessage}</span>
          <button 
            id="toast_dismiss_btn"
            onClick={() => setView('cart')} 
            className="text-[10px] font-mono font-bold tracking-wider text-emerald-300 hover:text-emerald-400 bg-emerald-950/50 px-2.5 py-1 rounded cursor-pointer"
          >
            VIEW CART
          </button>
        </div>
      )}

      {/* Navigation crumbs and Back option */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          id="detail_back_btn"
          onClick={() => setView('collection')}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection Shop</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* 1. Left Grid side: IMAGE GALLERY (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-neutral-100 rounded-2xl p-8 flex items-center justify-center relative aspect-video shadow-sm min-h-[400px]">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="max-h-full max-w-full object-contain mix-blend-multiply transition-all duration-300"
              />
              
              {/* Virtual try-on shortcut */}
              <button
                id="detail_gallery_tryon_btn"
                onClick={() => setView('try-on')}
                className="absolute bottom-4 right-4 px-3.5 py-2 bg-neutral-900/90 text-white hover:bg-neutral-900 text-xs font-sans font-bold tracking-wide rounded-full shadow flex items-center space-x-1.5 backdrop-blur transition-all"
              >
                <Camera className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Simulate Frame Fit</span>
              </button>
            </div>

            {/* Thumbnail Selectors list */}
            <div className="flex items-center gap-3">
              {product.galleryImages.map((img, i) => (
                <button
                  id={`gallery_thumb_${i}`}
                  key={i}
                  onMouseEnter={() => setActiveImage(img)}
                  onClick={() => setActiveImage(img)}
                  className={`w-[85px] h-[75px] bg-white border rounded-xl overflow-hidden p-2 flex items-center justify-center transition-all ${
                    activeImage === img 
                      ? 'border-neutral-950 ring-2 ring-neutral-950/20 shadow-md' 
                      : 'border-neutral-100 hover:border-neutral-400 shadow-sm'
                  }`}
                >
                  <img src={img} alt="Eyeglass angle thumbnail" className="max-h-full max-w-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* 2. Right Grid side: CONFIGURATION, SIZE & BUY (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Header info */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-neutral-400 text-xs font-mono tracking-widest uppercase">
                <span>{product.brand}</span>
                <span>CODE: {product.modelCode}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-sans font-extrabold text-neutral-950 tracking-tight leading-tight">
                {product.name}
              </h1>

              {/* Stars summary */}
              <div className="flex items-center space-x-2">
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-neutral-700 font-sans">
                  {product.rating} ({reviewsList.length} global votes)
                </span>
              </div>
            </div>

            {/* Cost banner */}
            <div className="bg-neutral-900 text-white rounded-xl p-5 flex items-center justify-between shadow-lg">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Tailored Pricing</span>
                <p className="text-2xl font-bold font-sans">₹{product.price.toLocaleString('en-IN')}</p>
              </div>
              <span className="bg-emerald-950 text-emerald-300 font-sans text-xs font-bold px-3 py-1 rounded border border-emerald-800">
                100% UV Standard coated
              </span>
            </div>

            {/* Paragraph description */}
            <p className="text-xs text-neutral-600 font-sans leading-relaxed">
              {product.description}
            </p>

            {/* Options selecting: COLORS */}
            <div className="space-y-3">
              <span className="text-xs font-bold font-sans text-neutral-950 tracking-wider">SELECT SHADE ACUTE:</span>
              <div className="flex items-center gap-3">
                {product.colorOptions.map((c, i) => (
                  <button
                    id={`color_sel_${c.name.replace(/\s+/g, '_').toLowerCase()}`}
                    key={i}
                    onClick={() => {
                      setSelectedColor(c);
                      setActiveImage(c.imageUrl);
                    }}
                    className={`flex items-center space-x-2 border rounded-full px-4 py-2 text-xs font-sans transition-all cursor-pointer ${
                      selectedColor.name === c.name 
                        ? 'border-neutral-950 bg-neutral-950 text-white shadow-md' 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-neutral-300 shadow-inner" style={{ backgroundColor: c.hex }} />
                    <span className="font-medium">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Options selecting: SIZES */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-sans text-neutral-950 tracking-wider">CHOOSE SIZING FRAME:</span>
                <span className="text-[10px] font-mono text-neutral-400">Fitting: Standard Symmetrical Fit</span>
              </div>
              <div className="flex items-center gap-3">
                {product.sizeInfo.map((size) => (
                  <button
                    id={`size_sel_${size.replace(/\s+/g, '_').toLowerCase()}`}
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border rounded-lg px-4 py-2.5 text-xs font-sans font-semibold transition-all cursor-pointer ${
                      selectedSize === size 
                        ? 'border-neutral-900 bg-neutral-900 text-white shadow' 
                        : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Buy and Quantities block */}
            <div className="border-t border-neutral-100 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* Quantity selectors */}
              <div className="flex items-center justify-between border border-neutral-200 rounded-lg p-2 bg-white">
                <button
                  id="qty_minus_btn"
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 rounded"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-bold font-mono text-neutral-900">{quantity}</span>
                <button
                  id="qty_plus_btn"
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 rounded"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Favorite Toggle */}
              <button
                id="detail_fav_toggle_btn"
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 border rounded-lg flex items-center justify-center transition-all ${
                  isFavorite 
                    ? 'border-rose-200 bg-rose-50 text-rose-500 shadow-sm' 
                    : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>

              {/* Primary Buy Add Cart */}
              <button
                id="detail_add_cart_btn"
                onClick={handleAddToCart}
                className="flex-1 px-6 py-3 bg-neutral-950 hover:bg-neutral-800 text-white rounded-lg font-bold font-sans text-xs tracking-wider transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <Check className="w-4 h-4 text-emerald-400" />
                <span>ADD TO SHOPPING CART</span>
              </button>
            </div>

            {/* 3. PIN Code Delivery Checker widget (High-Fidelity Interaction) */}
            <div className="bg-neutral-100/80 rounded-xl p-5 border border-neutral-200/50 space-y-3">
              <span className="text-xs font-bold font-sans text-neutral-950 tracking-wider flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-neutral-500" /> Check Regional Optics Logistics
              </span>
              <form onSubmit={checkDeliveryPin} className="flex gap-2">
                <input
                  id="delivery_pin_input"
                  type="text"
                  placeholder="Enter 6-Digit PIN Code (e.g. 400001)"
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  className="bg-white border border-neutral-300 rounded text-xs px-3 py-2 flex-1 focus:outline-none focus:border-neutral-400 text-neutral-800"
                />
                <button
                  id="delivery_check_btn"
                  type="submit"
                  disabled={isCheckingDelivery}
                  className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold font-sans rounded transition-colors disabled:opacity-40"
                >
                  {isCheckingDelivery ? 'Routing...' : 'Verify'}
                </button>
              </form>
              
              {deliveryMessage && (
                <p id="delivery_resp_msg" className="text-[11px] font-sans text-neutral-700 leading-normal animate-in fade-in duration-300">
                  {deliveryMessage}
                </p>
              )}
            </div>

            {/* Specifications Details list */}
            <div className="border-t border-neutral-100 pt-6 space-y-3">
              <span className="text-xs font-bold font-sans text-neutral-950 tracking-wider">FRAME GEOMETRY SPECIFICATION:</span>
              <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                <div className="bg-white px-3.5 py-2 rounded border border-neutral-100 flex justify-between">
                  <span className="text-neutral-400">Lens Width</span>
                  <span className="font-bold text-neutral-900 font-mono">{product.specs.lensWidth}mm</span>
                </div>
                <div className="bg-white px-3.5 py-2 rounded border border-neutral-100 flex justify-between">
                  <span className="text-neutral-400">Bridge Width</span>
                  <span className="font-bold text-neutral-900 font-mono">{product.specs.bridgeWidth}mm</span>
                </div>
                <div className="bg-white px-3.5 py-2 rounded border border-neutral-100 flex justify-between">
                  <span className="text-neutral-400">Temple Length</span>
                  <span className="font-bold text-neutral-900 font-mono">{product.specs.templeLength}mm</span>
                </div>
                <div className="bg-white px-3.5 py-2 rounded border border-neutral-100 flex justify-between">
                  <span className="text-neutral-400">Shape Symmetry</span>
                  <span className="font-bold text-emerald-800 font-sans text-[10px] bg-emerald-50 px-1 rounded">{product.shape}</span>
                </div>
                <div className="col-span-2 bg-white px-3.5 py-2.5 rounded border border-neutral-100 flex justify-between items-center">
                  <span className="text-neutral-400">Rim Style</span>
                  <span className="font-bold text-neutral-900">{product.specs.frameType}</span>
                </div>
                <div className="col-span-2 bg-white px-3.5 py-2.5 rounded border border-neutral-100 flex justify-between items-center">
                  <span className="text-neutral-400">Composition</span>
                  <span className="font-bold text-neutral-900">{product.specs.material}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* RELATED PRODUCTS SECTION */}
        <section className="py-20 border-t border-neutral-100 mt-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold font-sans text-neutral-900 tracking-tight">You Might Also Care For</h2>
            <button 
              id="related_view_all_btn"
              onClick={() => setView('collection')}
              className="text-xs font-semibold font-sans text-neutral-500 hover:text-neutral-900"
            >
              See All Luxury Shapes
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {relatedProducts.map(p => (
              <div 
                key={p.id}
                onClick={() => {
                  setView('detail', p.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-white border border-neutral-100/80 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-neutral-300 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="relative h-44 bg-neutral-50/50 rounded flex items-center justify-center p-3 mix-blend-multiply overflow-hidden">
                  <img src={p.mainImage} alt={p.name} className="max-h-full max-w-full object-contain group-hover:scale-102 transition-transform duration-500" />
                </div>
                <div className="pt-4 space-y-1">
                  <span className="text-[9px] font-mono text-neutral-400 tracking-widest block uppercase">{p.brand}</span>
                  <h4 className="text-xs font-bold font-sans text-neutral-900 line-clamp-1">{p.name}</h4>
                  <span className="text-xs font-bold font-sans text-neutral-900 block">₹{p.price.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CUSTOMER REVIEWS & FORM FEEDBACK MODULE */}
        <section className="py-12 border-t border-neutral-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Reviews display checklist */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-lg font-bold font-sans text-neutral-900 tracking-tight mb-4">
                Patron Scribe Reviews ({reviewsList.length})
              </h3>

              <div className="space-y-6">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="bg-white p-6 rounded-xl border border-neutral-100 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-neutral-200 font-mono text-xs text-neutral-700 font-semibold flex items-center justify-center">
                          {rev.username.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="text-xs font-bold text-neutral-900 font-sans">{rev.username}</span>
                      </div>
                      <span className="text-[10px] font-mono text-neutral-400">{rev.date}</span>
                    </div>

                    <div className="flex items-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating 
                              ? 'fill-amber-400 text-amber-400' 
                              : 'text-neutral-200'
                          }`} 
                        />
                      ))}
                    </div>

                    <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Write feedback simulator form */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-neutral-100 p-6 shadow-sm space-y-4 self-start">
              <h3 className="text-sm font-bold font-sans text-neutral-950 tracking-wider uppercase">
                SCRIBE YOUR EXPERTISE
              </h3>
              <p className="text-xs text-neutral-400">
                Share your fitting experience regarding frame leverage, optical lens coatings, or facial symmetry.
              </p>

              <form onSubmit={submitReview} className="space-y-4 text-xs font-sans">
                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700">Patron Name *</label>
                  <input
                    id="new_review_author"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2 text-neutral-800 focus:outline-none focus:border-neutral-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700">Symmetry Score *</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        id={`star_rate_btn_${star}`}
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-6 h-6 ${star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-neutral-200'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700">Review Scribe *</label>
                  <textarea
                    id="new_review_comment"
                    required
                    rows={4}
                    placeholder="What matches best? (e.g. acetate weight, lens sharpness, hinge stiffness)"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2 text-neutral-800 focus:outline-none focus:border-neutral-400 resize-none"
                  />
                </div>

                <button
                  id="submit_review_btn"
                  type="submit"
                  className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 rounded font-bold text-white text-xs tracking-wider transition-all flex items-center justify-center space-x-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>TRANSMIT REVIEW</span>
                </button>
              </form>
            </div>

          </div>
        </section>

      </div>

    </div>
  );
}
