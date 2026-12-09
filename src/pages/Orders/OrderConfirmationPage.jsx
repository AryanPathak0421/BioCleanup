import React from 'react';
import { CheckCircle2, Mail, Package } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useNavigation } from '../../context/NavigationContext';

export default function OrderConfirmationPage() {
  const { orders, getOrderById } = useOrders();
  const { pageParams, navigateTo } = useNavigation();

  const order = getOrderById(pageParams?.orderId) || orders[0];

  if (!order) {
    return (
      <div className="container py-16 text-center">
        <h2 className="text-xl font-bold text-[#0F4C3A]">No recent enquiry found</h2>
        <button onClick={() => navigateTo('shop')} className="btn btn-primary mt-4">Browse Catalog</button>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16 max-w-3xl pb-28">
      
      {/* Top Success Banner */}
      <div className="bg-white rounded-3xl border border-[#EAE4D8] p-8 md:p-10 shadow-sm text-center flex flex-col items-center gap-4">
        
        <div className="w-20 h-20 rounded-full bg-[#EFF6F2] border-4 border-white shadow-md flex items-center justify-center text-[#0F4C3A]">
          <CheckCircle2 size={42} className="stroke-[2.5]" />
        </div>

        <div className="flex flex-col gap-1">
          <span className="badge badge-leaf self-center">Enquiry Submitted</span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F4C3A] mt-1">
            Enquiry Sent Successfully!
          </h1>
          <p className="text-xs sm:text-sm text-[#4A5B53] max-w-md mx-auto mt-1">
            Your product enquiry has been emailed to our BioCleanup team via Web3Forms. No online payment was charged — our team will contact you shortly with pricing and dispatch details.
          </p>
        </div>

        {/* Quick Enquiry Info Pill Box */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full bg-[#FAF8F4] p-4 rounded-2xl border border-[#EAE4D8] mt-3 text-left">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#76887F]">Enquiry Ref ID</span>
            <p className="text-xs font-extrabold text-[#0F4C3A]">{order.id}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#76887F]">Date</span>
            <p className="text-xs font-semibold text-[#0F4C3A]">{order.date}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#76887F]">Est. Quote</span>
            <p className="text-xs font-extrabold text-[#0F4C3A]">₹{order.total}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#76887F]">Payment Mode</span>
            <p className="text-xs font-bold text-emerald-700">Enquiry Only</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4 w-full">
          <button
            onClick={() => navigateTo('shop')}
            className="btn btn-primary btn-lg flex items-center gap-2 flex-1 sm:flex-initial"
          >
            <Package size={18} /> Browse More Products
          </button>

          <button
            onClick={() => navigateTo('contact')}
            className="btn btn-secondary flex items-center gap-2 flex-1 sm:flex-initial text-xs"
          >
            <Mail size={15} /> Send Another Message
          </button>
        </div>

      </div>

      {/* Enquired Items Preview */}
      <div className="bg-white rounded-3xl border border-[#EAE4D8] p-6 sm:p-8 shadow-xs mt-8">
        <h3 className="font-display font-bold text-lg text-[#0F4C3A] pb-3 border-b border-[#F4EFE6] flex items-center gap-2">
          <Package size={18} /> Products in Your Enquiry ({order.items?.length || 0})
        </h3>

        <div className="divide-y divide-[#F4EFE6] pt-2">
          {order.items?.map((item, index) => (
            <div key={index} className="py-3.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={item.product?.image}
                  alt={item.product?.name}
                  className="w-12 h-12 object-cover bg-[#FAF8F4] rounded-xl border border-[#EAE4D8]"
                />
                <div>
                  <h4 className="font-bold text-[#0F4C3A]">{item.product?.name}</h4>
                  <p className="text-[11px] text-[#5A6B63]">{item.product?.subtitle}</p>
                  <span className="text-[10px] text-emerald-800 font-semibold">Qty: {item.quantity}</span>
                </div>
              </div>

              <span className="font-extrabold text-[#0F4C3A] text-sm">
                ₹{(item.product?.price || item.price) * item.quantity}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#EAE4D8] flex items-center justify-between">
          <button
            onClick={() => navigateTo('home')}
            className="text-xs font-bold text-[#0F4C3A] hover:underline flex items-center gap-1"
          >
            ← Back to Home
          </button>
          <button
            onClick={() => navigateTo('account')}
            className="text-xs font-bold text-[#0F4C3A] hover:underline"
          >
            View Enquiry History →
          </button>
        </div>
      </div>

    </div>
  );
}
