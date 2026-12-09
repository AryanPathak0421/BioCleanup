import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  ShieldCheck, 
  Tag, 
  Truck,
  Sparkles,
  Mail
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';

export default function CartDrawer() {
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity, 
    subtotal, 
    productSavings,
    couponDiscount,
    shipping, 
    grandTotal, 
    appliedCoupon, 
    applyCoupon, 
    removeCoupon, 
    couponError,
    freeShippingThreshold,
    isFreeShipping
  } = useCart();

  const { navigateTo } = useNavigation();
  const [couponCodeInput, setCouponCodeInput] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (applyCoupon(couponCodeInput)) {
      setCouponCodeInput('');
    }
  };

  const totalUnits = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleProceedEnquiry = () => {
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  const handleGoToFullList = () => {
    setIsCartOpen(false);
    navigateTo('cart');
  };

  return (
    <div
      className="overlay-backdrop flex justify-end"
      onClick={() => setIsCartOpen(false)}
    >
      <div 
        className="w-full max-w-[430px] bg-white h-full shadow-2xl flex flex-col justify-between animate-slide-right z-50 border-l border-[#EAE4D8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#EAE4D8] flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EFF6F2] border border-[#D4E8DD] text-[#0F4C3A] flex items-center justify-center shrink-0">
              <Mail size={18} />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-[#0F4C3A] leading-tight">
                Your Enquiry List
              </h3>
              <span className="text-xs text-[#5A6B63] font-medium">
                {totalUnits} unit{totalUnits === 1 ? '' : 's'} • {cartItems.length} product{cartItems.length === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="w-9 h-9 rounded-full bg-[#FAF8F4] border border-[#EAE4D8] text-[#4A5B53] hover:text-[#0F4C3A] hover:bg-[#EFF6F2] flex items-center justify-center transition"
            aria-label="Close Enquiry List"
          >
            <X size={18} />
          </button>
        </div>

        {/* Complimentary Delivery Progress Strip */}
        <div className="bg-[#EFF6F2] px-5 py-3 border-b border-[#D4E8DD]">
          <div className="flex items-center justify-between text-xs font-semibold text-[#0F4C3A] mb-1.5">
            <span className="flex items-center gap-1.5">
              <Truck size={14} className="text-[#196B52] shrink-0" />
              {isFreeShipping ? (
                <span className="font-bold">Complimentary Delivery Unlocked!</span>
              ) : (
                <span>
                  Add <strong>₹{amountNeededForFreeShipping}</strong> more for Free Delivery on Order
                </span>
              )}
            </span>
            <span className="text-[11px] font-bold text-[#196B52]">{freeShippingProgress}%</span>
          </div>
          <div className="w-full bg-[#D4E8DD] h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-[#0F4C3A] h-full rounded-full transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Scrollable Product Cards */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3 bg-[#FAF8F4]/70">
          {cartItems.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white border border-[#EAE4D8] flex items-center justify-center text-[#76887F] shadow-2xs">
                <ShoppingBag size={28} />
              </div>
              <div className="flex flex-col gap-1 px-4">
                <h4 className="font-display font-bold text-lg text-[#0F4C3A]">
                  Your Enquiry List is Empty
                </h4>
                <p className="text-xs text-[#5A6B63] max-w-xs mx-auto leading-relaxed">
                  Add any BioCleanup product to your enquiry list and send a single email enquiry — no online payment needed.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('shop');
                }}
                className="btn btn-primary btn-sm mt-1"
              >
                Explore Products
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-2xl p-3.5 border border-[#EAE4D8] shadow-2xs flex gap-3.5 items-center group hover:border-[#0F4C3A]/30 transition"
              >
                {/* Studio Thumbnail */}
                <div 
                  onClick={() => {
                    setIsCartOpen(false);
                    navigateTo('product', { productId: item.product.id });
                  }}
                  style={{ backgroundColor: item.product.pastelBg || '#EFF6F2' }}
                  className="w-20 h-20 rounded-xl border border-[#EAE4D8] shrink-0 cursor-pointer overflow-hidden"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Details + Stepper */}
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 
                        onClick={() => {
                          setIsCartOpen(false);
                          navigateTo('product', { productId: item.product.id });
                        }}
                        className="text-sm font-bold text-[#0F4C3A] hover:text-[#196B52] cursor-pointer truncate transition"
                      >
                        {item.product.name}
                      </h4>
                      <p className="text-[11px] text-[#5A6B63] truncate mt-0.5">
                        {item.product.subtitle} • {item.product.netVol}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-[#76887F] hover:text-[#E86246] p-1 rounded-lg hover:bg-[#FFF1ED] transition shrink-0"
                      title="Remove item"
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    {/* Quantity Pill */}
                    <div className="inline-flex items-center border border-[#EAE4D8] rounded-full bg-[#FAF8F4] px-2 py-1 gap-2.5">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-5 h-5 rounded-full bg-white text-[#4A5B53] hover:text-[#0F4C3A] flex items-center justify-center shadow-2xs transition"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="text-xs font-extrabold text-[#0F4C3A] w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-5 h-5 rounded-full bg-white text-[#4A5B53] hover:text-[#0F4C3A] flex items-center justify-center shadow-2xs transition"
                        aria-label="Increase quantity"
                      >
                        <Plus size={11} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right flex items-baseline gap-1.5">
                      {item.product.originalPrice > item.product.price && (
                        <span className="text-[11px] text-[#76887F] line-through">
                          ₹{item.product.originalPrice * item.quantity}
                        </span>
                      )}
                      <span className="text-sm font-extrabold text-[#0F4C3A]">
                        ₹{item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Sticky Clean Footer */}
        {cartItems.length > 0 && (
          <div className="px-5 py-4 border-t border-[#EAE4D8] bg-white flex flex-col gap-3 shadow-[0_-8px_28px_rgba(15,76,58,0.06)]">
            
            {/* Sleek Unified Coupon Pill */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-[#EFF6F2] border border-[#D4E8DD] text-xs text-[#0F4C3A]">
                  <div className="flex items-center gap-2">
                    <Tag size={14} className="text-[#196B52]" />
                    <span>
                      <strong className="font-bold">{appliedCoupon.code}</strong> applied:
                      <strong className="text-emerald-700 ml-1">-₹{couponDiscount}</strong>
                    </span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs font-bold text-[#E86246] hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleApplyCoupon}
                  className="flex items-center gap-1.5 p-1 pl-3.5 rounded-full bg-[#FAF8F4] border border-[#EAE4D8] focus-within:border-[#0F4C3A] transition"
                >
                  <Tag size={14} className="text-[#76887F] shrink-0" />
                  <input
                    type="text"
                    value={couponCodeInput}
                    onChange={(e) => setCouponCodeInput(e.target.value)}
                    placeholder="Promo code (try BIOFIRST)"
                    className="flex-1 bg-transparent text-xs uppercase text-[#0F4C3A] placeholder-[#76887F] focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    className="bg-[#0F4C3A] hover:bg-[#196B52] text-white px-4 py-2 rounded-full text-xs font-bold transition shrink-0"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && (
                <span className="text-[11px] text-[#E86246] font-medium mt-1 block px-2">
                  {couponError}
                </span>
              )}
            </div>

            {/* Clean Quote Summary */}
            <div className="flex flex-col gap-1.5 text-xs text-[#4A5B53] pt-1">
              <div className="flex justify-between">
                <span>Products Subtotal</span>
                <span className="font-bold text-[#0F4C3A]">₹{subtotal}</span>
              </div>

              {productSavings > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span className="flex items-center gap-1">
                    <Sparkles size={12} /> MRP Savings Applied
                  </span>
                  <span>You save ₹{productSavings}</span>
                </div>
              )}

              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Promo ({appliedCoupon?.code})</span>
                  <span>-₹{couponDiscount}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Est. Delivery</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-emerald-700 font-bold uppercase text-[11px]">Free</span>
                  ) : (
                    <span className="font-semibold text-[#0F4C3A]">₹{shipping}</span>
                  )}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2.5 mt-1 border-t border-[#EAE4D8]">
                <div>
                  <span className="text-sm font-extrabold text-[#0F4C3A] block leading-tight">
                    Estimated Quote
                  </span>
                  <span className="text-[10.5px] text-[#76887F]">
                    No online payment • Confirmed on enquiry
                  </span>
                </div>
                <span className="font-display text-xl font-extrabold text-[#0F4C3A]">
                  ₹{grandTotal}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={handleProceedEnquiry}
                className="w-full btn btn-primary py-3 rounded-full flex items-center justify-center gap-2 text-sm font-bold shadow-lg"
              >
                Send Combined Enquiry <ArrowRight size={16} />
              </button>

              <div className="flex items-center justify-between pt-0.5 px-1">
                <button
                  onClick={handleGoToFullList}
                  className="text-xs font-bold text-[#0F4C3A] hover:underline"
                >
                  View Full Enquiry List →
                </button>
                <span className="flex items-center gap-1 text-[10.5px] text-[#76887F]">
                  <ShieldCheck size={13} className="text-[#196B52]" />
                  Zero Payment
                </span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
