import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Mail, Phone, Package, Sparkles, Loader2 } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useToast } from '../../context/ToastContext';
import { products } from '../../data/products';
import { submitWeb3Form } from '../../utils/web3forms';

export default function ProductEnquiryModal() {
  const { enquiryProduct, setEnquiryProduct } = useNavigation();
  const { showToast } = useToast();

  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: '1 - 5 Packs (Personal / Home)',
    city: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (enquiryProduct) {
      setSelectedProductId(enquiryProduct.id || products[0]?.id || '');
      setIsSubmitted(false);
    }
  }, [enquiryProduct]);

  if (!enquiryProduct) return null;

  const activeProduct = products.find((p) => p.id === selectedProductId) || products[0];

  const handleClose = () => {
    if (!isSubmitting) {
      setEnquiryProduct(null);
      setIsSubmitted(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Missing Details', 'Please fill in your name, email, and enquiry message.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitWeb3Form({
        subject: `🌿 Product Enquiry: ${activeProduct.name} (${activeProduct.netVol}) — ${form.name.trim()}`,
        fromName: 'BioCleanup Product Enquiry',
        replyTo: form.email.trim(),
        fields: {
          '🌿 Selected Product': `${activeProduct.name} (${activeProduct.netVol})`,
          '💰 Listed Price': `₹${activeProduct.price} (MRP ₹${activeProduct.originalPrice})`,
          '📦 Estimated Quantity': form.quantity,
          '👤 Customer Name': form.name.trim(),
          '📧 Email': form.email.trim(),
          '📞 Phone / WhatsApp': form.phone.trim() || 'Not provided',
          '📍 City / State': form.city.trim() || 'Not provided',
          '💬 Enquiry Message': form.message.trim()
        }
      });

      setIsSubmitted(true);
      showToast('Enquiry Sent!', `Your enquiry for ${activeProduct.name} has been emailed.`, 'success');
      setForm({
        name: '',
        email: '',
        phone: '',
        quantity: '1 - 5 Packs (Personal / Home)',
        city: '',
        message: ''
      });
    } catch (err) {
      showToast('Submission Failed', err.message || 'Could not send enquiry right now.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="overlay-backdrop flex items-center justify-center p-4 z-50"
      onClick={handleClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-[28px] shadow-2xl border border-[#EAE4D8] overflow-hidden animate-slide-up relative max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#FAF8F4] px-6 py-4 border-b border-[#EAE4D8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#0F4C3A] text-white flex items-center justify-center">
              <Mail size={17} />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-[#0F4C3A] leading-tight">
                Product Enquiry
              </h3>
              <p className="text-[11px] text-[#5A6B63]">
                Ask about pricing, bulk orders, or ingredients — emailed directly to our team
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-9 h-9 rounded-full bg-white border border-[#EAE4D8] flex items-center justify-center text-[#4A5B53] hover:text-[#0F4C3A] transition"
            aria-label="Close Enquiry Modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {isSubmitted ? (
            <div className="py-10 text-center flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#EFF6F2] text-[#0F4C3A] flex items-center justify-center border border-[#D4E8DD]">
                <CheckCircle2 size={34} />
              </div>
              <div className="max-w-md space-y-1.5">
                <h4 className="font-display font-extrabold text-2xl text-[#0F4C3A]">
                  Enquiry Sent Successfully!
                </h4>
                <p className="text-sm text-[#4A5B53]">
                  We have received your enquiry for <strong>{activeProduct.name}</strong> and sent it straight to our inbox. Our team will get back to you shortly.
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="btn btn-secondary btn-sm"
                >
                  Send Another Enquiry
                </button>
                <button
                  onClick={handleClose}
                  className="btn btn-primary btn-sm"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Selected Product Preview Bar */}
              <div
                style={{ backgroundColor: activeProduct.pastelBg || '#EFF6F2' }}
                className="rounded-2xl p-3.5 border border-[#EAE4D8] flex items-center gap-3.5"
              >
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  className="w-16 h-16 rounded-xl object-cover bg-white border border-white shadow-xs shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#196B52]">
                    <Sparkles size={10} /> {activeProduct.category} • {activeProduct.netVol}
                  </span>
                  <h4 className="font-display font-bold text-sm sm:text-base text-[#0F4C3A] truncate">
                    {activeProduct.name}
                  </h4>
                  <p className="text-xs font-extrabold text-[#17231E]">
                    ₹{activeProduct.price}{' '}
                    <span className="text-[11px] font-normal text-[#5A6B63]">
                      (MRP ₹{activeProduct.originalPrice})
                    </span>
                  </p>
                </div>
              </div>

              {/* Enquiry Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#2B3B33] block mb-1">
                    Select Product *
                  </label>
                  <div className="relative">
                    <select
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      className="w-full text-xs font-semibold p-3 rounded-xl border border-[#EAE4D8] bg-[#FAF8F4] text-[#0F4C3A] focus:outline-none focus:border-[#0F4C3A]"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — {p.netVol} (₹{p.price})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-xs font-bold text-[#2B3B33] block mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Aryan Pathak"
                      className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] bg-[#FAF8F4] focus:outline-none focus:border-[#0F4C3A]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#2B3B33] block mb-1">
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] bg-[#FAF8F4] focus:outline-none focus:border-[#0F4C3A]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="text-xs font-bold text-[#2B3B33] block mb-1">
                      Phone / WhatsApp
                    </label>
                    <div className="relative">
                      <Phone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#76887F]" />
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full text-xs p-3 pl-8 rounded-xl border border-[#EAE4D8] bg-[#FAF8F4] focus:outline-none focus:border-[#0F4C3A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#2B3B33] block mb-1">
                      Quantity / Order Type
                    </label>
                    <div className="relative">
                      <Package size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#76887F]" />
                      <select
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        className="w-full text-xs p-3 pl-8 rounded-xl border border-[#EAE4D8] bg-[#FAF8F4] focus:outline-none focus:border-[#0F4C3A]"
                      >
                        <option value="1 - 5 Packs (Personal / Home)">1 - 5 Packs (Home)</option>
                        <option value="5 - 25 Packs (Office / Society)">5 - 25 Packs (Office)</option>
                        <option value="25+ Packs (Wholesale / Dealership)">25+ Packs (Wholesale)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#2B3B33] block mb-1">
                      City / State
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="e.g. Delhi, Mumbai"
                      className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] bg-[#FAF8F4] focus:outline-none focus:border-[#0F4C3A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2B3B33] block mb-1">
                    Enquiry Message *
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={`I would like to know more about ${activeProduct.name} (${activeProduct.netVol})...`}
                    className="w-full text-xs p-3 rounded-xl border border-[#EAE4D8] bg-[#FAF8F4] focus:outline-none focus:border-[#0F4C3A]"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg w-full disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={17} className="animate-spin" /> Sending Enquiry...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Product Enquiry
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
