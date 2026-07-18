import React, { useState } from 'react';
import { X, Trash2, Tag, ShoppingCart, Plus, Minus, CreditCard, ChevronRight, MapPin } from 'lucide-react';
import { CartItem, Coupon } from '../types';
import { mockCoupons } from '../data/mockData';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onCheckout: (address: string, pinCode: string, paymentMethod: 'UPI' | 'Card' | 'COD', couponCode?: string) => void;
  userAddress: string;
  userPinCode: string;
}

export default function Cart({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  userAddress,
  userPinCode
}: CartProps) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');
  const [address, setAddress] = useState(userAddress || '123 Golden Heights, Indiranagar');
  const [pinCode, setPinCode] = useState(userPinCode || '560038');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');
  const [upiId, setUpiId] = useState('lalasa961@okaxis');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout'>('cart');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);

  // Apply discount if coupon is matched
  const discountAmount = appliedCoupon
    ? appliedCoupon.discountType === 'percentage'
      ? Math.round((subtotal * appliedCoupon.value) / 100)
      : appliedCoupon.value
    : 0;

  const gstRate = 0.05; // 5% GST for food delivery in India
  const gst = Math.round((subtotal - discountAmount) * gstRate);
  const deliveryFee = subtotal > 300 ? 0 : 30; // Free delivery over ₹300
  const grandTotal = subtotal > 0 ? (subtotal - discountAmount) + gst + deliveryFee : 0;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const matched = mockCoupons.find((c) => c.code.toUpperCase() === couponCode.trim().toUpperCase());

    if (!matched) {
      setCouponError('Invalid coupon code.');
      setAppliedCoupon(null);
      return;
    }

    if (subtotal < matched.minOrder) {
      setCouponError(`Minimum order value is ₹${matched.minOrder} to apply this.`);
      setAppliedCoupon(null);
      return;
    }

    setAppliedCoupon(matched);
  };

  const handleConfirmOrder = () => {
    if (!address.trim()) {
      alert('Please fill out the delivery address.');
      return;
    }
    if (!pinCode.trim() || pinCode.length !== 6) {
      alert('Please enter a valid 6-digit PIN code.');
      return;
    }
    onCheckout(address, pinCode, paymentMethod, appliedCoupon?.code);
    setCheckoutStep('cart');
    setAppliedCoupon(null);
    setCouponCode('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-container">
      {/* Overlay background */}
      <div
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
          {/* Drawer Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-[#FF6B35]" />
              {checkoutStep === 'cart' ? 'My Food Cart' : 'Checkout Delivery'}
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-4">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-[#FF6B35]">
                <ShoppingCart className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-base">Your cart is empty</h3>
                <p className="text-xs text-gray-400 mt-1">Explore mouth-watering homestyle food cooked with pure love near you.</p>
              </div>
              <button
                onClick={onClose}
                className="bg-[#FF6B35] hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md cursor-pointer"
              >
                Find Food Now
              </button>
            </div>
          ) : checkoutStep === 'cart' ? (
            <>
              {/* Cart List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.dish.id}
                    className="flex gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100 transition-all hover:shadow-sm"
                  >
                    <img
                      src={item.dish.image}
                      alt={item.dish.name}
                      className="w-16 h-16 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 truncate">{item.dish.name}</h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">Chef: {item.dish.chefName}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-bold text-gray-800">₹{item.dish.price}</span>
                        <div className="flex items-center border border-gray-200 bg-white rounded-lg">
                          <button
                            onClick={() => onUpdateQty(item.dish.id, -1)}
                            className="p-1 text-gray-500 hover:bg-gray-100 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-gray-800">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.dish.id, 1)}
                            className="p-1 text-gray-500 hover:bg-gray-100 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.dish.id)}
                      className="self-start p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {/* Coupon Code Section */}
                <div className="border-t border-b border-gray-100 py-4 my-2">
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Promo Code (TASTEHOME, CHEFGIFT)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="w-full pl-9 pr-3 py-1.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#FF6B35] focus:border-[#FF6B35] text-xs uppercase"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-gray-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl hover:bg-black transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                  {couponError && <p className="text-[11px] text-red-600 mt-1 font-semibold">{couponError}</p>}
                  {appliedCoupon && (
                    <div className="mt-2 p-2 bg-emerald-50 rounded-xl flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-emerald-800">
                          Code "{appliedCoupon.code}" Applied!
                        </p>
                        <p className="text-[10px] text-emerald-600 mt-0.5">{appliedCoupon.description}</p>
                      </div>
                      <button
                        onClick={() => setAppliedCoupon(null)}
                        className="text-xs text-red-600 hover:underline cursor-pointer font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {/* Helpful prompt */}
                <div className="p-3 bg-orange-50/50 rounded-2xl border border-orange-100/30 text-[11px] text-orange-800 leading-normal">
                  💡 <strong>Tip:</strong> HomeTaste chefs cook meals on-demand with clean, single-source peanut/ghee oil. Zero artificial colors.
                </div>
              </div>

              {/* Price calculations & proceed CTA */}
              <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-3">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-xs text-emerald-600 font-medium">
                      <span>Discount Coupon</span>
                      <span>-₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>GST (5% tax)</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Delivery Partner</span>
                    <span>
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-600 font-bold">FREE</span>
                      ) : (
                        `₹${deliveryFee}`
                      )}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-2 flex justify-between items-center text-sm font-bold text-gray-900">
                  <span>Grand Total</span>
                  <span className="text-[#FF6B35] text-lg">₹{grandTotal}</span>
                </div>

                <button
                  onClick={() => setCheckoutStep('checkout')}
                  className="w-full mt-2 bg-[#FF6B35] hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Delivery</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Checkout Form */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 block">Deliver to Pincode (India)</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      maxLength={6}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                      className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#FF6B35] focus:border-[#FF6B35] text-sm font-bold"
                    />
                  </div>
                  <p className="text-[10px] text-gray-400">Serviced zones: 560038, 600004, 500032, 682011</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 block">Complete Home/Office Address</label>
                  <textarea
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#FF6B35] focus:border-[#FF6B35] text-xs leading-normal"
                    placeholder="E.g., Flat 304, Maple Wood, Street 2"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 block">Select Payment Method</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setPaymentMethod('UPI')}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                        paymentMethod === 'UPI'
                          ? 'border-[#FF6B35] bg-orange-50/50 text-[#FF6B35]'
                          : 'border-gray-200 bg-white hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-xs font-bold">UPI Payments</span>
                      <span className="text-[9px] text-gray-400">Pay Instant</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('Card')}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                        paymentMethod === 'Card'
                          ? 'border-[#FF6B35] bg-orange-50/50 text-[#FF6B35]'
                          : 'border-gray-200 bg-white hover:bg-gray-50'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 mx-auto text-gray-500" />
                      <span className="text-xs font-bold">Credit/Debit</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('COD')}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                        paymentMethod === 'COD'
                          ? 'border-[#FF6B35] bg-orange-50/50 text-[#FF6B35]'
                          : 'border-gray-200 bg-white hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-xs font-bold">Cash/COD</span>
                      <span className="text-[9px] text-gray-400">On Delivery</span>
                    </button>
                  </div>
                </div>

                {paymentMethod === 'UPI' && (
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 block uppercase">Enter UPI VPA/ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs"
                      placeholder="e.g. mobile@upi"
                    />
                    <p className="text-[9px] text-[#2E7D32] font-semibold">✓ Supported via Google Pay, PhonePe, Paytm, BHIM</p>
                  </div>
                )}

                <div className="p-3 bg-emerald-50 rounded-xl text-[11px] text-emerald-800 leading-normal">
                  🧾 <strong>GST Invoice Ready:</strong> This order is eligible for a digital invoice mentioning 5% GST and chef licensing credentials.
                </div>
              </div>

              {/* Confirm checkout summary */}
              <div className="p-6 border-t border-gray-100 bg-gray-50 space-y-3">
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Grand Total to Pay</span>
                  <span className="text-[#FF6B35] font-black text-base">₹{grandTotal}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-1">
                  <button
                    onClick={() => setCheckoutStep('cart')}
                    className="py-2.5 px-4 rounded-xl border border-gray-200 hover:bg-gray-100 text-xs font-bold text-gray-700 transition-colors cursor-pointer"
                  >
                    Back to Cart
                  </button>
                  <button
                    onClick={handleConfirmOrder}
                    className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md cursor-pointer text-center"
                  >
                    Confirm & Place Order
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
