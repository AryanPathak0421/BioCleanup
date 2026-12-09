import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Mail, 
  Package,
  Building2,
  Home,
  Store,
  Loader2,
  Sparkles
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import { useNavigation } from '../../context/NavigationContext';
import { useToast } from '../../context/ToastContext';
import { submitWeb3Form } from '../../utils/web3forms';

export default function CheckoutPage() {
  const { cartItems, subtotal, couponDiscount, shipping, grandTotal, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { navigateTo } = useNavigation();
  const { showToast } = useToast();

  const [step, setStep] = useState(1); // 1: Contact & Requirement, 2: Review & Send Enquiry
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    orderType: 'home', // 'home' | 'office' | 'wholesale'
    notes: ''
  });

  if (cartItems.length === 0) {
    navigateTo('cart');
    return null;
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.city.trim()) {
      showToast('Required Fields', 'Please enter your name, email, phone number, and city.', 'error');
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const orderTypeLabel =
    formData.orderType === 'wholesale'
      ? 'Wholesale / Dealership'
      : formData.orderType === 'office'
      ? 'Office / Society Bulk'
      : 'Personal / Home Use';

  const handleSendEnquiry = async () => {
    setIsProcessing(true);

    const totalUnits = cartItems.reduce((acc, i) => acc + i.quantity, 0);
    const itemsBlock = cartItems
      .map(
        (item, idx) =>
          `${idx + 1}) ${item.product.name} (${item.product.netVol})\n   Qty: ${item.quantity} × ₹${item.product.price} = ₹${item.product.price * item.quantity}`
      )
      .join('\n\n');

    const divider = '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━';
    const quoteSummary = [
      divider,
      itemsBlock,
      divider,
      `Subtotal: ₹${subtotal}`,
      ...(couponDiscount > 0 ? [`Promo Discount: -₹${couponDiscount}`] : []),
      `Est. Delivery: ${shipping === 0 ? 'FREE' : `₹${shipping}`}`,
      `Estimated Quote: ₹${grandTotal} (Enquiry Only — No Online Payment)`
    ].join('\n');

    const fullLocation = [formData.street, formData.city, formData.state, formData.pincode]
      .map((v) => v.trim())
      .filter(Boolean)
      .join(', ');

    try {
      await submitWeb3Form({
        subject: `🌿 BioCleanup Enquiry | ₹${grandTotal} (${totalUnits} Units) — ${formData.fullName.trim()}`,
        fromName: 'BioCleanup Enquiry Desk',
        replyTo: formData.email.trim(),
        fields: {
          '🌿 Enquiry Type': `${orderTypeLabel} (${totalUnits} Units)`,
          '👤 Customer Name': formData.fullName.trim(),
          '📧 Email': formData.email.trim(),
          '📞 Phone / WhatsApp': `+91 ${formData.phone.trim()}`,
          '📍 Delivery Location': fullLocation || 'Not provided',
          '📦 Requested Products': quoteSummary,
          ...(formData.notes.trim() ? { '💬 Customer Notes': formData.notes.trim() } : {})
        }
      });

      const enquiryRecord = placeOrder({
        items: cartItems,
        total: grandTotal,
        subtotal,
        discount: couponDiscount,
        shipping,
        address: formData,
        paymentMethod: `Enquiry Only (${orderTypeLabel}) — No Online Payment`
      });

      clearCart();
      showToast('Enquiry Sent!', `Your enquiry ${enquiryRecord.id} has been emailed to our team.`, 'success');
      navigateTo('confirmation', { orderId: enquiryRecord.id });
    } catch (err) {
      showToast('Enquiry Failed', err.message || 'Could not send enquiry. Please try again.', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container py-8 md:py-12 pb-24">
      {/* 2-Step Enquiry Progress Stepper */}
      <div className="max-w-xl mx-auto mb-10">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-[#EAE4D8] -z-10" />
          <div 
            className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-[#0F4C3A] transition-all duration-300 -z-10"
            style={{ width: step === 1 ? '0%' : '100%' }}
          />

          <div className="flex flex-col items-center gap-1.5 bg-white px-2">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition ${
              step >= 1 ? 'bg-[#0F4C3A] text-white' : 'bg-white border-2 border-[#EAE4D8] text-[#76887F]'
            }`}>
              1
            </div>
            <span className="text-[11px] font-bold text-[#0F4C3A]">Your Details</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 bg-white px-2">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition ${
              step === 2 ? 'bg-[#0F4C3A] text-white' : 'bg-white border-2 border-[#EAE4D8] text-[#76887F]'
            }`}>
              2
            </div>
            <span className="text-[11px] font-bold text-[#0F4C3A]">Review &amp; Send Enquiry</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Step Form Area */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-[#EAE4D8] p-6 sm:p-8 shadow-xs">
          
          {/* STEP 1: Contact & Requirement Details */}
          {step === 1 && (
            <form onSubmit={handleNextStep} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F4EFE6]">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#0F4C3A]">
                    1. Contact &amp; Requirement Details
                  </h3>
                  <p className="text-xs text-[#5A6B63] mt-0.5">
                    No online payment required — submit your product enquiry directly to our email.
                  </p>
                </div>
                <span className="badge badge-leaf">
                  <Mail size={12} /> Direct Email Enquiry
                </span>
              </div>

              {/* Enquiry Type Selector */}
              <div>
                <label className="text-xs font-bold text-[#2B3B33] block mb-2">
                  Enquiry Type *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'home', label: 'Personal / Home', icon: Home, sub: '1 - 5 Packs' },
                    { id: 'office', label: 'Office / Society', icon: Building2, sub: '5 - 25 Packs' },
                    { id: 'wholesale', label: 'Wholesale / Dealer', icon: Store, sub: '25+ Packs' }
                  ].map((opt) => {
                    const Icon = opt.icon;
                    const active = formData.orderType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, orderType: opt.id }))}
                        className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition ${
                          active
                            ? 'border-[#0F4C3A] bg-[#EFF6F2] text-[#0F4C3A] shadow-2xs'
                            : 'border-[#EAE4D8] bg-[#FAF8F4] text-[#4A5B53] hover:bg-white'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          active ? 'bg-[#0F4C3A] text-white' : 'bg-white text-[#5A6B63]'
                        }`}>
                          <Icon size={17} />
                        </div>
                        <div>
                          <p className="text-xs font-bold leading-tight">{opt.label}</p>
                          <span className="text-[10px] opacity-75">{opt.sub}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#2B3B33] block mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Aryan Pathak"
                    className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] focus:border-[#0F4C3A] focus:outline-none bg-[#FAF8F4]"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2B3B33] block mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] focus:border-[#0F4C3A] focus:outline-none bg-[#FAF8F4]"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-[#2B3B33] block mb-1">Phone / WhatsApp Number *</label>
                  <div className="flex">
                    <span className="p-3 bg-[#EAE4D8]/60 text-xs font-bold border border-r-0 border-[#EAE4D8] rounded-l-xl text-[#2B3B33]">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="9876543210"
                      className="w-full text-xs p-3 rounded-r-xl border border-[#EAE4D8] focus:border-[#0F4C3A] focus:outline-none bg-[#FAF8F4]"
                      required
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-[#2B3B33] block mb-1">Address / Area (Optional)</label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    placeholder="House / Office / Locality"
                    className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] focus:border-[#0F4C3A] focus:outline-none bg-[#FAF8F4]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2B3B33] block mb-1">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="e.g. Bengaluru"
                    className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] focus:border-[#0F4C3A] focus:outline-none bg-[#FAF8F4]"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2B3B33] block mb-1">State &amp; PIN Code</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="State"
                      className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] focus:border-[#0F4C3A] focus:outline-none bg-[#FAF8F4]"
                    />
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="PIN Code"
                      className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] focus:border-[#0F4C3A] focus:outline-none bg-[#FAF8F4]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-[#2B3B33] block mb-1">Enquiry Notes / Custom Requirements (Optional)</label>
                  <textarea
                    rows={3}
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Ask for bulk pricing, dealership rates, delivery timeline, or product details..."
                    className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] focus:border-[#0F4C3A] focus:outline-none bg-[#FAF8F4]"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg flex items-center gap-2"
                >
                  Review Enquiry <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Review & Send Enquiry */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#F4EFE6]">
                <h3 className="font-display font-bold text-xl text-[#0F4C3A]">
                  2. Review &amp; Submit Enquiry
                </h3>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs text-[#0F4C3A] font-bold hover:underline flex items-center gap-1"
                >
                  <ArrowLeft size={13} /> Edit Details
                </button>
              </div>

              {/* Contact Summary */}
              <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#EAE4D8] flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#76887F] mb-1">
                    Enquiry From ({orderTypeLabel})
                  </h4>
                  <p className="text-sm font-extrabold text-[#0F4C3A]">{formData.fullName}</p>
                  <p className="text-xs text-[#4A5B53] mt-0.5">{formData.email} • +91 {formData.phone}</p>
                  <p className="text-xs text-[#5A6B63] mt-0.5">
                    {[formData.street, formData.city, formData.state, formData.pincode].filter(Boolean).join(', ')}
                  </p>
                  {formData.notes && (
                    <p className="text-xs text-[#0F4C3A] mt-2 italic bg-white px-3 py-2 rounded-xl border border-[#EAE4D8]">
                      "{formData.notes}"
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-[#0F4C3A] hover:underline shrink-0"
                >
                  Change
                </button>
              </div>

              {/* No Online Payment Banner */}
              <div className="p-4 rounded-2xl bg-[#EFF6F2] border border-[#D4E8DD] flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#0F4C3A] shrink-0 mt-0.5" />
                <div className="text-xs text-[#2B3B33]">
                  <p className="font-bold text-[#0F4C3A]">Enquiry Only — Zero Online Payment</p>
                  <p className="mt-0.5 text-[#4A5B53]">
                    Submitting this form sends your selected product list directly to our email via Web3Forms. Our team will contact you with the best quote and dispatch confirmation.
                  </p>
                </div>
              </div>

              {/* Confirm Send Enquiry CTA */}
              <div className="pt-2 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleSendEnquiry}
                  disabled={isProcessing}
                  className="btn btn-primary btn-lg w-full flex items-center justify-center gap-2 text-base font-bold shadow-xl py-3.5 disabled:opacity-70"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending Enquiry to Email...
                    </>
                  ) : (
                    <>
                      Send Product Enquiry ({cartItems.reduce((acc, i) => acc + i.quantity, 0)} Items) <ArrowRight size={18} />
                    </>
                  )}
                </button>
                <p className="text-center text-[11px] text-[#76887F]">
                  No payment is taken online. You will receive an email / callback from our BioCleanup team.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Right Summary Column */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-[#EAE4D8] p-6 shadow-sm flex flex-col gap-4 sticky top-24">
          <h4 className="font-display font-bold text-base text-[#0F4C3A] pb-3 border-b border-[#F4EFE6] flex items-center gap-2">
            <Package size={17} /> Products in Enquiry ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
          </h4>

          <div className="flex flex-col gap-3 max-h-64 overflow-y-auto divide-y divide-[#F4EFE6]">
            {cartItems.map((item) => (
              <div key={item.product.id} className="pt-2.5 first:pt-0 flex items-center justify-between text-xs gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={item.product.image} alt={item.product.name} className="w-11 h-11 rounded-xl object-cover bg-[#FAF8F4] shrink-0" />
                  <div className="min-w-0">
                    <span className="font-bold text-[#0F4C3A] block truncate">{item.product.name}</span>
                    <span className="text-[10px] text-[#5A6B63]">{item.product.netVol} • Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-bold text-[#17231E] shrink-0">₹{item.product.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#EAE4D8] flex flex-col gap-1.5 text-xs text-[#4A5B53]">
            <div className="flex justify-between">
              <span>Estimated Subtotal</span>
              <span className="font-bold text-[#0F4C3A]">₹{subtotal}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Promo Discount</span>
                <span>-₹{couponDiscount}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Est. Delivery</span>
              <span>{shipping === 0 ? <strong className="text-emerald-700">FREE</strong> : `₹${shipping}`}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-[#0F4C3A] pt-2 border-t border-[#EAE4D8]">
              <span>Estimated Quote</span>
              <span className="text-lg">₹{grandTotal}</span>
            </div>
            <span className="text-[10px] text-[#76887F] flex items-center gap-1 pt-1">
              <Sparkles size={11} className="text-[#E86246]" /> Final quote shared on confirmation
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#5A6B63] bg-[#FAF8F4] p-3 rounded-xl border border-[#EAE4D8]">
            <ShieldCheck size={15} className="text-[#0F4C3A] shrink-0" />
            <span>100% Enquiry-Based Ordering • No Card/UPI Needed</span>
          </div>
        </div>

      </div>
    </div>
  );
}
