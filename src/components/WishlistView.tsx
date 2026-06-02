import React from 'react';
import { Heart, Trash2, ShoppingBag, Share2, Camera, RefreshCw } from 'lucide-react';
import { Product, SavedLook } from '../types';
import { PRODUCTS } from '../data';

interface WishlistViewProps {
  setView: (view: string, productId?: string) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  savedLooks: SavedLook[];
  deleteLook: (id: string) => void;
  moveToCart: (product: Product) => void;
}

export default function WishlistView({
  setView,
  wishlist,
  toggleWishlist,
  savedLooks,
  deleteLook,
  moveToCart
}: WishlistViewProps) {
  
  // Filter core items matching wishlist array
  const favoriteProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  const handleShareWishlist = () => {
    alert("🔗 Concierge Link Generated! Copied 'Arjun's Bespoke Lenskraft Curation' share URL to clipboard.");
  };

  return (
    <div className="bg-neutral-50/40 min-h-screen pb-24 font-sans">
      
      {/* Title block banner */}
      <section className="bg-neutral-900 text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">My Elite Wishlist Studio</h1>
            <p className="text-xs text-neutral-400">
              Access your saved high-fashion designer silhouettes and virtual studio snapshot recordings at any time.
            </p>
          </div>
          
          {(favoriteProducts.length > 0 || savedLooks.length > 0) && (
            <button
              id="wishlist_share_btn"
              onClick={handleShareWishlist}
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded text-xs font-semibold flex items-center space-x-1.5 transition-colors border border-neutral-700"
            >
              <Share2 className="w-4 h-4 text-emerald-400" />
              <span>Share Alex's Selections</span>
            </button>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT AREA: FAVORITE SILHOUETTES INVENTORY (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-base font-bold text-neutral-900 tracking-wider uppercase flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" /> 
              <span>SAVED HIGH-FASHION SILHOUETTES ({favoriteProducts.length})</span>
            </h2>

            {favoriteProducts.length > 0 ? (
              <div className="space-y-4">
                {favoriteProducts.map((p) => (
                  <div 
                    key={p.id}
                    className="bg-white rounded-xl border border-neutral-100 p-5 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-center gap-6"
                  >
                    {/* Picture box */}
                    <div 
                      onClick={() => setView('detail', p.id)}
                      className="w-32 h-24 bg-neutral-50 rounded-lg p-2 flex items-center justify-center shrink-0 mix-blend-multiply overflow-hidden cursor-pointer"
                    >
                      <img src={p.mainImage} alt={p.name} className="max-h-full max-w-full object-contain hover:scale-105 transition-transform" />
                    </div>

                    {/* Metadata details */}
                    <div className="flex-1 text-center sm:text-left space-y-1.5 min-w-0">
                      <div className="flex items-center justify-center sm:justify-start gap-2 text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                        <span>{p.brand}</span>
                        <span>•</span>
                        <span>{p.shape} Shape</span>
                      </div>
                      
                      <h3 
                        onClick={() => setView('detail', p.id)}
                        className="text-base font-bold text-neutral-900 hover:text-neutral-600 transition-colors cursor-pointer truncate"
                      >
                        {p.name}
                      </h3>

                      <span className="text-sm font-bold text-neutral-950 font-mono block">${p.price}.00</span>
                      
                      <div className="inline-flex items-center gap-2">
                        <span className="bg-emerald-50 text-emerald-800 text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase border border-emerald-100">
                          COMPATIBLE FIT INDICES
                        </span>
                      </div>
                    </div>

                    {/* Actions button arrays */}
                    <div className="flex sm:flex-col items-center justify-center gap-3.5 shrink-0 w-full sm:w-auto border-t sm:border-t-0 border-neutral-100 pt-4 sm:pt-0">
                      <button
                        id={`wishlist_move_cart_${p.id}`}
                        onClick={() => moveToCart(p)}
                        className="flex-1 sm:flex-none px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded text-xs font-bold font-sans tracking-wide transition-colors flex items-center justify-center space-x-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Cart</span>
                      </button>

                      <button
                        id={`wishlist_delete_fav_${p.id}`}
                        onClick={() => toggleWishlist(p.id)}
                        className="p-2 text-neutral-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                        title="Remove silhouette"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 border border-dashed border-neutral-200 rounded-2xl bg-white space-y-4 shadow-sm">
                <span className="text-3xl block">🤍</span>
                <p className="text-xs text-neutral-400 font-sans">
                  You haven't saved any sunglasses or eyeglasses silhouettes to your studio collection yet.
                </p>
                <button
                  id="empty_wishlist_shop_btn"
                  onClick={() => setView('collection')}
                  className="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold rounded font-sans transition-colors"
                >
                  Browse Full Collections
                </button>
              </div>
            )}
          </div>

          {/* RIGHT AREA: SAVED STUDIO LOOKS SNAPSHOTS (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="text-base font-bold text-neutral-900 tracking-wider uppercase flex items-center gap-2">
              <Camera className="w-5 h-5 text-neutral-700" />
              <span>SAVED LOOKS SNAPSHOTS ({savedLooks.length})</span>
            </h2>

            {savedLooks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {savedLooks.map((look) => {
                  const associatedPrd = PRODUCTS.find(p => p.id === look.associatedProductId);
                  return (
                    <div 
                      key={look.id}
                      className="bg-white rounded-xl border border-neutral-100 overflow-hidden shadow-sm relative group/look"
                    >
                      <img src={look.imageUrl} alt="Saved Snapshot" className="w-full h-48 object-cover" />
                      
                      {/* Bounding box marker label */}
                      <div className="absolute inset-x-4 top-1/4 h-16 border border-dashed border-emerald-500/30 rounded-lg flex items-center justify-center bg-black/55 backdrop-blur text-[10px] text-white">
                        {associatedPrd ? `SIMULATION OVERLAY: ${associatedPrd.brand}` : 'No active frame overlay'}
                      </div>

                      <button
                        id={`wishlist_delete_look_${look.id}`}
                        onClick={() => deleteLook(look.id)}
                        className="absolute top-4 right-4 p-2 bg-black/75 hover:bg-rose-950 border border-neutral-700 text-neutral-400 hover:text-rose-400 rounded-full transition-all opacity-0 group-hover/look:opacity-100 shadow"
                        title="Delete snapshot look"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400">
                          <span>{look.timestamp}</span>
                          <span className="bg-emerald-50 text-emerald-800 font-sans text-[10px] px-2 rounded font-bold">
                            {look.analyzedFaceShape} MATCH
                          </span>
                        </div>
                        
                        {associatedPrd ? (
                          <div className="space-y-2 pt-1">
                            <h4 className="text-xs font-bold text-neutral-900 line-clamp-1">{associatedPrd.name}</h4>
                            <div className="flex justify-between items-center text-xs font-sans">
                              <span className="font-mono text-neutral-500">${associatedPrd.price}.00</span>
                              <button
                                id={`wishlist_look_recheckout_${look.id}`}
                                onClick={() => setView('detail', associatedPrd.id)}
                                className="text-[10px] font-bold text-neutral-800 border-b border-neutral-900"
                              >
                                Re-view Frame Specs
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-xs text-neutral-400">Standard Calibration Portrait Snapshot</p>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-neutral-100 p-8 text-center text-xs text-neutral-400 shadow-sm space-y-4">
                <p>No calibration portrait looks saved.</p>
                <button
                  id="empty_wishlist_tryon_btn"
                  onClick={() => setView('try-on')}
                  className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold rounded w-full border border-neutral-200"
                >
                  Activate Try-On Camera Studio
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
