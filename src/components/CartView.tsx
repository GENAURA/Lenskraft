import React, { useState } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, Percent, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartViewProps {
  setView: (view: string) => void;
  cart: CartItem[];
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  discountPercentage: number;
  setDiscountPercentage: (val: number) => void;
}

export default function CartView({
  setView,
  cart,
  updateQuantity,
  removeFromCart,
  discountPercentage,
  setDiscountPercentage
}: CartViewProps) {
  
  // States for coupon code & PIN checkers
  const [coupon, setCoupon] = useState<string>('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  const [shippingZip, setShippingZip] = useState<string>('');
  const [shippingResp, setShippingResp] = useState<string | null>(null);

  // Math Calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discountAmount = subtotal * (discountPercentage / 100);
  const taxedSubtotal = subtotal - discountAmount;
  const estimatedTax = taxedSubtotal * 0.12; // 12% standard GST on eyewear
  const shippingCost = subtotal > 9999 || subtotal === 0 ? 0 : 150; // Free over v9999
  const finalTotal = taxedSubtotal + estimatedTax + shippingCost;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coupon.trim()) return;

    setCouponError(null);
    setCouponSuccess(null);

    const code = coupon.trim().toUpperCase();
    if (code === 'VITAL25') {
      setDiscountPercentage(25);
      setCouponSuccess('Success! VITAL25 applied for 25% OFF luxury frames.');
    } else if (code === 'EYE20') {
      setDiscountPercentage(20);
      setCouponSuccess('Success! EYE20 applied for 20% OFF classic lenses.');
    } else {
      setCouponError('Invalid coupon. Try VITAL25 for 25% discount or EYE20 for 20% discount.');
    }
  };

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingZip.trim()) return;

    if (subtotal > 9999) {
      setShippingResp('✓ Free Premium Ocular Insured Courier delivery is active for your cart total!');
    } else {
      setShippingResp(`✓ Insured courier delivery to PIN ${shippingZip} is calculated at ₹150.00.`);
    }
  };

  return (
    <div className="bg-neutral-50/40 min-h-screen pb-24 font-sans">
      
      {/* Title banner */}
      <section className="bg-neutral-900 text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="max-w-xl space-y-1.5 text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Your Lenskraft Shopping Cart</h1>
            <p className="text-xs text-neutral-400">
              Review and adjust your curated designer configurations before triggering our secure checkout process.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* LEFT AREA: CART INVENTORY ITEMS LIST (lg:col-span-8) */}
            <div className="lg:col-span-8 space-y-6">
              
              <div className="space-y-4">
                {cart.map((item) => (
                  <div 
                    key={item.id}
                    className="bg-white rounded-xl border border-neutral-100 p-5 shadow-sm flex flex-col sm:flex-row items-center gap-5 justify-between"
                  >
                    {/* Picture view */}
                    <div 
                      onClick={() => setView('detail')} 
                      className="w-24 h-20 bg-neutral-50 rounded p-1.5 flex items-center justify-center shrink-0 mix-blend-multiply overflow-hidden cursor-pointer"
                    >
                      <img src={item.selectedColor.imageUrl} alt={item.product.name} className="max-w-full max-h-full object-contain" />
                    </div>

                    {/* Metadata details */}
                    <div className="flex-1 text-center sm:text-left space-y-1 min-w-0">
                      <span className="text-[10px] font-mono text-neutral-400 block tracking-widest uppercase">{item.product.brand}</span>
                      <h4 className="text-sm font-bold text-neutral-950 truncate">{item.product.name}</h4>
                      
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3.5 text-xs text-neutral-500 font-sans">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full border border-neutral-200" style={{ backgroundColor: item.selectedColor.hex }} />
                          {item.selectedColor.name}
                        </span>
                        <span>•</span>
                        <span>Size: {item.selectedSize}</span>
                      </div>
                    </div>

                    {/* Price computation column */}
                    <div className="flex flex-col items-center sm:items-end shrink-0">
                      <span className="text-sm font-bold text-neutral-900 font-mono">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-neutral-400 font-mono">
                        (₹{item.product.price.toLocaleString('en-IN')} each)
                      </span>
                    </div>

                    {/* Action buttons (Quantities plus minus and Trash remove) */}
                    <div className="flex items-center justify-center gap-4 border-t sm:border-t-0 border-neutral-100 pt-4 sm:pt-0 w-full sm:w-auto">
                      <div className="flex items-center border border-neutral-200 rounded-lg p-1 bg-neutral-50">
                        <button
                          id={`cart_qty_minus_${item.id}`}
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="p-1 hover:bg-neutral-250 text-neutral-500 hover:text-neutral-950 rounded transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold font-mono text-neutral-900">{item.quantity}</span>
                        <button
                          id={`cart_qty_plus_${item.id}`}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-neutral-250 text-neutral-500 hover:text-neutral-950 rounded transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        id={`cart_remove_item_${item.id}`}
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-neutral-400 hover:text-rose-500 rounded bg-neutral-50 hover:bg-rose-50 transition-colors"
                        title="Remove configuration"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>

              {/* ESTIMATE ZIP CODE DELIVERY & CUSTOM COUPONS BLOCK (HIGHT FIDELITY) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                
                {/* Coupon Code Section */}
                <div className="bg-white rounded-xl border border-neutral-100 p-5 shadow-sm space-y-3">
                  <span className="text-xs font-bold font-sans text-neutral-900 tracking-wider flex items-center gap-1">
                    <Percent className="w-4 h-4 text-emerald-600" /> APPLY PROMOTIONAL COUPON
                  </span>
                  
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      id="cart_coupon_input"
                      type="text"
                      placeholder="Enter Promo Code (e.g. VITAL25)"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      className="bg-neutral-50 border border-neutral-200 rounded text-xs px-3 py-2 flex-1 focus:outline-none focus:border-neutral-400 text-neutral-800 font-mono"
                    />
                    <button
                      id="cart_coupon_apply_btn"
                      type="submit"
                      className="px-4 py-2 bg-neutral-905 hover:bg-neutral-800 text-white rounded text-xs font-bold font-sans cursor-pointer shrink-0"
                    >
                      Apply
                    </button>
                  </form>

                  {couponError && <p id="coupon_error" className="text-[11px] font-sans text-rose-500">{couponError}</p>}
                  {couponSuccess && <p id="coupon_success" className="text-[11px] font-sans text-emerald-700">{couponSuccess}</p>}
                  <p className="text-[10px] text-neutral-400 leading-normal">
                    Tip: Enter <strong>VITAL25</strong> for a 25% luxury discount, or <strong>EYE20</strong> for 20% off.
                  </p>
                </div>

                {/* Shipping Estimator Section */}
                <div className="bg-white rounded-xl border border-neutral-100 p-5 shadow-sm space-y-3">
                  <span className="text-xs font-bold font-sans text-neutral-900 tracking-wider flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-neutral-500" /> ESTIMATE REGIONAL COURIER
                  </span>

                  <form onSubmit={handleZipCheck} className="flex gap-2">
                    <input
                      id="cart_zip_input"
                      type="text"
                      placeholder="Enter 6-Digit PIN Code"
                      value={shippingZip}
                      onChange={(e) => setShippingZip(e.target.value)}
                      className="bg-neutral-50 border border-neutral-200 rounded text-xs px-3 py-2 flex-1 focus:outline-none"
                    />
                    <button
                      id="cart_zip_verify_btn"
                      type="submit"
                      className="px-4 py-2 bg-neutral-905 hover:bg-neutral-800 text-white rounded text-xs font-bold font-sans"
                    >
                      Check Logistics
                    </button>
                  </form>

                  {shippingResp && <p id="shipping_estimate_msg" className="text-[11px] font-sans text-neutral-600 font-medium leading-normal animate-in fade-in">{shippingResp}</p>}
                </div>

              </div>

            </div>

            {/* RIGHT AREA: PRICING DETAILED BREAKDOWNS (lg:col-span-4) */}
            <div className="lg:col-span-4 self-start">
              <div className="bg-white rounded-xl border border-neutral-100 p-6 shadow-sm space-y-6">
                <h3 className="text-sm font-bold font-sans text-neutral-950 tracking-wider uppercase border-b border-neutral-100 pb-3">
                  ORDER COST BREAKDOWN
                </h3>

                <div className="space-y-4 font-sans text-xs text-neutral-600">
                  <div className="flex justify-between">
                    <span>Selected Items Subtotal</span>
                    <span className="font-mono font-bold text-neutral-900">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>

                  {discountPercentage > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold bg-emerald-50 p-2 rounded">
                      <span>Promo Coupon Discount ({discountPercentage}%)</span>
                      <span className="font-mono font-bold">-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Estimated GST (12%)</span>
                    <span className="font-mono font-bold text-neutral-900">₹{estimatedTax.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between pb-3 border-b border-neutral-100">
                    <span>Optics Transport Insured Courier</span>
                    {shippingCost === 0 ? (
                      <span className="text-emerald-700 font-bold uppercase">Complimentary</span>
                    ) : (
                      <span className="font-mono font-bold text-neutral-900">₹{shippingCost.toLocaleString('en-IN')}</span>
                    )}
                  </div>

                  {/* Calculated Overall Sum */}
                  <div className="flex justify-between items-center text-sm font-bold text-neutral-950 pt-2 pb-2">
                    <span className="font-sans uppercase tracking-wide">ESTIMATED ORDER TOTAL</span>
                    <span className="font-mono text-base font-extrabold text-neutral-950">₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Safety assurances */}
                <div className="bg-neutral-50 border border-neutral-100 p-3 rounded-lg flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-[10px] font-sans text-neutral-500 leading-normal">
                    <p className="font-bold text-neutral-800 uppercase">SSL CERTIFIED PROTECTED FLOW</p>
                    <p>All prescription records or checkout details are encrypted via premium secure key signatures.</p>
                  </div>
                </div>

                {/* checkout link button */}
                <button
                  id="cart_checkout_btn"
                  onClick={() => setView('checkout')}
                  className="w-full py-4 bg-neutral-950 hover:bg-neutral-800 text-white rounded-lg text-xs font-bold font-sans tracking-widest transition-all shadow-lg flex items-center justify-center space-x-1.5"
                >
                  <span>SECURE SSL CHECKOUT</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                </button>

                <button
                  id="checkout_continue_shopping_btn"
                  onClick={() => setView('collection')}
                  className="w-full text-center text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors"
                >
                  Continue Shopping Eyewear
                </button>
              </div>
            </div>

          </div>
        ) : (
          <div className="text-center py-24 bg-white border border-neutral-100 rounded-2xl shadow-sm space-y-6 max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-neutral-50 text-neutral-400 flex items-center justify-center mx-auto text-2xl">
              🛒
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-sans font-extrabold text-neutral-900">Your Shopping Cart is Empty</h3>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                No custom lens configurations have been added yet. Diagnose your facial outline coordinates or browse our collections.
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                id="cart_empty_view_shop_btn"
                onClick={() => setView('collection')}
                className="px-5 py-2.5 bg-neutral-950 text-white hover:bg-neutral-800 text-xs font-bold rounded shadow transition-colors"
              >
                Browse Eyeglasses Shop
              </button>
              <button
                id="cart_empty_view_face_btn"
                onClick={() => setView('face-analysis')}
                className="px-5 py-2.5 bg-neutral-100 text-neutral-800 hover:bg-neutral-200 text-xs font-bold rounded transition-colors"
              >
                Perform Face Diagnostics
              </button>
            </div>
          </div>
        )}
      </section>

    </div>
  );
}
