import React, { useState } from 'react';
import { Lock, ShieldCheck, CheckCircle2, ChevronRight, CreditCard, Landmark, CircleDot, AlertTriangle } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutViewProps {
  setView: (view: string) => void;
  cart: CartItem[];
  discountPercentage: number;
  clearCart: () => void;
}

export default function CheckoutView({
  setView,
  cart,
  discountPercentage,
  clearCart
}: CheckoutViewProps) {
  
  // Shipping details state
  const [shippingIndex, setShippingIndex] = useState({
    fullName: 'Arjun Sharma',
    email: 'arjun@lenscraft.in',
    street: 'Flat 402, Shivshakti Apartments, Colaba Causeway',
    city: 'Mumbai',
    state: 'Maharashtra',
    zipCode: '400005'
  });

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbank'>('card');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [successModalOpen, setSuccessModalOpen] = useState<boolean>(false);
  const [orderId, setOrderId] = useState<string>('');

  // Symmetrical Calculations (synchronised with Cart)
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discountAmount = subtotal * (discountPercentage / 100);
  const taxedSubtotal = subtotal - discountAmount;
  const estimatedTax = taxedSubtotal * 0.12; // 12% standard GST on spectacles
  const shippingCost = subtotal > 9999 || subtotal === 0 ? 0 : 150; // free over v9999, else 150
  const finalTotal = taxedSubtotal + estimatedTax + shippingCost;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      // Create random genuine-looking luxury order index
      const generatedCode = `LC-ORD-${new Date().getFullYear()}-${Math.floor(Math.random() * 900000 + 100000)}`;
      setOrderId(generatedCode);
      setIsProcessing(false);
      setSuccessModalOpen(true);
    }, 2000);
  };

  const finishCheckoutSuccess = () => {
    setSuccessModalOpen(false);
    clearCart(); // Flush carts safely
    setView('home'); // Send home
  };

  return (
    <div className="bg-neutral-50/40 min-h-screen pb-24 font-sans relative">
      
      {/* 1. Header Secure Bar */}
      <section className="bg-neutral-900 text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Lenskraft Secure Checkout</h1>
            <p className="text-xs text-neutral-400">Insured luxury ocular logistics system</p>
          </div>
          <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-mono bg-emerald-950/70 border border-emerald-800 px-3.5 py-1.5 rounded-lg shrink-0">
            <Lock className="w-4 h-4" />
            <span>256-BIT SSL ENCRYPTED</span>
          </div>
        </div>
      </section>

      {/* 2. Main Checkout Panels */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* A. LEFT COLUMN: ADDRESS & PAYMENT FORM (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* ADDRESS SECTION DETAILS */}
            <div className="bg-white rounded-xl border border-neutral-100 p-6 shadow-sm space-y-4">
              <span className="text-sm font-bold text-neutral-950 tracking-wider uppercase block border-b border-neutral-100 pb-2">
                1. SHIPPING DESTINATION
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="font-bold text-neutral-700">Recipient Name*</label>
                  <input
                    id="chk_sh_name"
                    type="text"
                    required
                    value={shippingIndex.fullName}
                    onChange={(e) => setShippingIndex({ ...shippingIndex, fullName: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none focus:border-neutral-400"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="font-bold text-neutral-700">Digital Voucher Address (Email)*</label>
                  <input
                    id="chk_sh_email"
                    type="email"
                    required
                    value={shippingIndex.email}
                    onChange={(e) => setShippingIndex({ ...shippingIndex, email: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none focus:border-neutral-400"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="font-bold text-neutral-700">Street Address*</label>
                  <input
                    id="chk_sh_street"
                    type="text"
                    required
                    value={shippingIndex.street}
                    onChange={(e) => setShippingIndex({ ...shippingIndex, street: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none focus:border-neutral-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700">Town / City*</label>
                  <input
                    id="chk_sh_city"
                    type="text"
                    required
                    value={shippingIndex.city}
                    onChange={(e) => setShippingIndex({ ...shippingIndex, city: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-bold text-neutral-700 block mb-1.5">State*</label>
                      <input
                        id="chk_sh_state"
                        type="text"
                        required
                        value={shippingIndex.state}
                        onChange={(e) => setShippingIndex({ ...shippingIndex, state: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-neutral-700 block mb-1.5">ZIP Code*</label>
                      <input
                        id="chk_sh_zip"
                        type="text"
                        required
                        value={shippingIndex.zipCode}
                        onChange={(e) => setShippingIndex({ ...shippingIndex, zipCode: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PAYMENT CHOICE SECTION */}
            <div className="bg-white rounded-xl border border-neutral-100 p-6 shadow-sm space-y-4">
              <span className="text-sm font-bold text-neutral-950 tracking-wider uppercase block border-b border-neutral-100 pb-2">
                2. OPTICS TRANSACTION METHOD
              </span>

              {/* Payment Select Pill layout */}
              <div className="grid grid-cols-3 gap-3.5 text-xs font-sans">
                <button
                  id="pay_method_card"
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                    paymentMethod === 'card' 
                      ? 'border-neutral-900 bg-neutral-950 text-white shadow' 
                      : 'border-neutral-150 bg-neutral-50 text-neutral-600 hover:border-neutral-400'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="font-semibold">Credit/Debit Card</span>
                </button>

                <button
                  id="pay_method_upi"
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                    paymentMethod === 'upi' 
                      ? 'border-neutral-900 bg-neutral-950 text-white shadow' 
                      : 'border-neutral-150 bg-neutral-50 text-neutral-600 hover:border-neutral-400'
                  }`}
                >
                  <CircleDot className="w-5 h-5 text-emerald-500" />
                  <span className="font-semibold">UPI Instant Sync</span>
                </button>

                <button
                  id="pay_method_netbank"
                  type="button"
                  onClick={() => setPaymentMethod('netbank')}
                  className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                    paymentMethod === 'netbank' 
                      ? 'border-neutral-900 bg-neutral-950 text-white shadow' 
                      : 'border-neutral-150 bg-neutral-50 text-neutral-600 hover:border-neutral-400'
                  }`}
                >
                  <Landmark className="w-5 h-5" />
                  <span className="font-semibold">Banking Gateways</span>
                </button>
              </div>

              {/* Conditionally reveal dynamic fields details */}
              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans pt-3 animate-in fade-in duration-300">
                  <div className="sm:col-span-3 space-y-1.5">
                    <label className="font-bold text-neutral-700">Credit Card Number</label>
                    <input
                      id="card_number_input"
                      type="text"
                      required
                      placeholder="•••• •••• •••• ••••"
                      className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none focus:border-neutral-400 text-neutral-800 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-700">Expiration Date</label>
                    <input
                      id="card_exp_input"
                      type="text"
                      required
                      placeholder="MM/YY"
                      className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-700">Card CVC / CVV</label>
                    <input
                      id="card_cvc_input"
                      type="password"
                      maxLength={4}
                      required
                      placeholder="•••"
                      className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-700">Billing Postal Code</label>
                    <input
                      id="card_billing_zip"
                      type="text"
                      required
                      placeholder="400005"
                      className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="text-xs font-sans space-y-1.5 pt-3 animate-in fade-in duration-300">
                  <label className="font-bold text-neutral-700">UPI Virtual Address ID (VPA)</label>
                  <input
                    id="upi_vpa_input"
                    type="text"
                    required
                    placeholder="arjun@okaxis or arjun@upi"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none text-neutral-800 font-mono"
                  />
                  <p className="text-[10px] text-neutral-400">Verify notification request on your smartphone UPI application to complete transfer.</p>
                </div>
              )}

              {paymentMethod === 'netbank' && (
                <div className="text-xs font-sans space-y-1.5 pt-3 animate-in fade-in duration-300">
                  <label className="font-bold text-neutral-700">Choose Secure Bank Gateway</label>
                  <select
                    id="netbank_select"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded px-3 py-2.5 focus:outline-none text-neutral-800 font-medium"
                  >
                    <option>State Bank of India (SBI)</option>
                    <option>HDFC Bank SecureCorporate</option>
                    <option>ICICI Bank Wealth Access</option>
                    <option>Axis Bank Prime NetBanking</option>
                  </select>
                </div>
              )}

            </div>

          </div>

          {/* B. RIGHT COLUMN: TRANSACTION SUMMARY (lg:col-span-5) */}
          <div className="lg:col-span-5 self-start space-y-6">
            
            <div className="bg-white rounded-xl border border-neutral-100 p-6 shadow-sm space-y-6">
              <span className="text-sm font-bold text-neutral-950 tracking-wider uppercase block border-b border-neutral-100 pb-2">
                3. TRANSACTION DETAILS
              </span>

              {/* Collapsed view of the items in checkout */}
              <div className="space-y-3.5 max-h-[160px] overflow-y-auto pr-1">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-xs text-neutral-700">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-8 bg-neutral-50 rounded flex items-center justify-center p-1 font-mono text-[9px] shrink-0 font-bold border border-neutral-100">
                        {item.quantity}x
                      </div>
                      <div className="truncate">
                        <span className="font-bold text-neutral-900">{item.product.name}</span>
                        <p className="text-[10px] text-neutral-400 truncate">{item.selectedColor.name} • {item.selectedSize}</p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-neutral-900 shrink-0">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              {/* Price calculations */}
              <div className="space-y-3.5 font-sans text-xs text-neutral-600 border-t border-neutral-100 pt-4">
                <div className="flex justify-between">
                  <span>Selected Subtotal</span>
                  <span className="font-mono font-bold text-neutral-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {discountPercentage > 0 && (
                  <div className="flex justify-between text-emerald-800 font-semibold bg-emerald-50 p-2 rounded">
                    <span>Discount applied ({discountPercentage}%)</span>
                    <span className="font-mono font-bold">-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Estimated GST (12%)</span>
                  <span className="font-mono font-bold text-neutral-900">₹{estimatedTax.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between pb-3 border-b border-neutral-100">
                  <span>Transport Courier Service</span>
                  {shippingCost === 0 ? (
                    <span className="text-emerald-700 font-bold uppercase">Complimentary</span>
                  ) : (
                    <span className="font-mono font-bold text-neutral-900">₹{shippingCost.toLocaleString('en-IN')}</span>
                  )}
                </div>

                {/* Final calculated total cost */}
                <div className="flex justify-between items-center text-sm font-bold text-neutral-950 pt-2 pb-2 bg-neutral-50 px-3.5 py-2.5 rounded-lg border border-neutral-100">
                  <span className="font-sans uppercase tracking-wide">SSL GRAND TOTAL:</span>
                  <span className="font-mono text-base font-extrabold text-neutral-950">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Safety badge list */}
              <div className="bg-neutral-900 text-neutral-400 p-4 rounded-xl border border-neutral-800 space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-white font-bold">
                  <ShieldCheck className="w-4.5 h-4.5 text-emerald-400" />
                  <span>OCULAR SECURITY CHARTER</span>
                </div>
                <p className="text-[10px] leading-relaxed text-neutral-500">
                  Every order includes individual ocular Specialist Verification. Standard tracking codes will be emailed immediately on confirmation.
                </p>
              </div>

              {/* Submit trigger checkout button */}
              <button
                id="checkout_verify_pay_btn"
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-800 text-white rounded-lg text-xs font-bold font-sans tracking-widest transition-all shadow-lg flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2.5 font-mono">
                    <LoaderAnimation /> SECURING TRANSACTION AUTHORIZATION...
                  </span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-200" />
                    <span>VERIFY & PAYMENT AUTHORIZE</span>
                  </>
                )}
              </button>

            </div>
          </div>

        </form>
      </section>

      {/* 3. ORDER SUCCESS MODAL OVERLAY (High Fidelity Modal popup) */}
      {successModalOpen && (
        <div id="checkout_success_modal" className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-neutral-950 max-w-md w-full rounded-2xl border border-neutral-100 p-8 shadow-2xl space-y-6 text-center animate-in zoom-in-95 duration-200">
            
            {/* Success icon checkmark animation graphics */}
            <div className="w-16 h-16 rounded-full bg-emerald-100 border-4 border-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-3xl animate-bounce">
              ✓
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-sans font-extrabold text-neutral-950 tracking-tight">TRANSACTION SUCCESSFULLY RESOLVED</h3>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                Thank you for choosing Lenskraft, Arjun. Your prescription coordinates have been submitted to our optical fabrication specialists.
              </p>
            </div>

            {/* Simulated order info drawer */}
            <div className="bg-neutral-50 rounded-xl border border-neutral-150 p-4 text-xs font-sans space-y-2 text-left">
              <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                <span className="text-neutral-400 font-mono text-[10px]">ORDER ID CODE:</span>
                <span className="font-mono font-bold text-neutral-900">{orderId}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                <span className="text-neutral-400 font-mono text-[10px]">DELIVERY TO:</span>
                <span className="font-semibold text-neutral-900">Arjun Sharma, Mumbai MH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400 font-mono text-[10px]">VPA EMAIL RECORD:</span>
                <span className="font-semibold text-neutral-900">arjun@lenskraft.in</span>
              </div>
            </div>

            <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-4 py-3 rounded-xl flex items-start gap-2.5 text-[11px] text-left leading-normal">
              <span className="text-lg">📧</span>
              <p>An confirmation email containing tax summary invoices, custom calibration reports, and logistics tracking links is on its way.</p>
            </div>

            <button
              id="success_done_btn"
              onClick={finishCheckoutSuccess}
              className="w-full py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white rounded-lg text-xs font-sans font-bold tracking-widest transition-all"
            >
              DONE! CONCLUDE SHOPPING
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

// Small loader animation component helper
function LoaderAnimation() {
  return (
    <span className="inline-block h-3.5 w-3.5 rounded-full border-2 border-emerald-300 border-t-transparent animate-spin mr-1.5" />
  );
}
