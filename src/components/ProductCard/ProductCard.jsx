import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye, Check, Sparkles, Mail } from 'lucide-react';
import Rating from '../Rating/Rating';
import { useNavigation } from '../../context/NavigationContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export default function ProductCard({ product }) {
  const { navigateTo, setQuickViewProduct, setEnquiryProduct } = useNavigation();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isAdding, setIsAdding] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, 1, true);
    setTimeout(() => setIsAdding(false), 850);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  const handleEnquire = (e) => {
    e.stopPropagation();
    setEnquiryProduct(product);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div 
      onClick={() => navigateTo('product', { productId: product.id })}
      className="product-card group cursor-pointer flex flex-col justify-between"
    >
      {/* Top Studio Media Area */}
      <div 
        className="relative w-full aspect-square overflow-hidden flex items-center justify-center p-4 transition-colors duration-300"
        style={{ backgroundColor: product.pastelBg || '#F5F7F4' }}
      >
        {/* Top Left Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {product.isBestSeller && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[#0F4C3A] text-[10px] font-bold uppercase tracking-wider shadow-2xs border border-[#EAE4D8]">
              <Sparkles size={10} className="text-[#E86246]" />
              {product.tag || 'Best Seller'}
            </span>
          )}
          {product.discount > 0 && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E86246] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-2xs">
              Save {product.discount}%
            </span>
          )}
        </div>

        {/* Top Right Wishlist */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition shadow-xs ${
            isFavorited 
              ? 'bg-[#FFF1ED] text-[#E86246]' 
              : 'bg-white/90 text-[#4A5B53] hover:bg-white hover:text-[#E86246]'
          }`}
          aria-label="Wishlist"
          title={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={17} className={isFavorited ? "fill-[#E86246]" : ""} />
        </button>

        {/* Studio Product Image */}
        <div className="w-full h-full flex items-center justify-center overflow-hidden rounded-2xl">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center rounded-2xl group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        {/* Quick View & Enquire Hover Overlay */}
        <div className="absolute inset-x-3.5 bottom-3.5 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hidden sm:flex gap-2">
          <button
            onClick={handleQuickView}
            className="flex-1 py-2.5 rounded-full bg-white/95 hover:bg-white text-[#0F4C3A] backdrop-blur-md text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 shadow-md border border-[#EAE4D8] transition"
          >
            <Eye size={14} /> Quick View
          </button>
          <button
            onClick={handleEnquire}
            className="px-3.5 py-2.5 rounded-full bg-[#0F4C3A]/95 hover:bg-[#0F4C3A] text-white backdrop-blur-md text-xs font-bold flex items-center justify-center gap-1 shadow-md transition"
            title="Send Product Enquiry"
          >
            <Mail size={13} /> Enquire
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3 bg-white">
        <div>
          {/* Category & Volume */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-bold text-[#196B52] tracking-wider uppercase text-[10.5px]">
              {product.category}
            </span>
            <span className="bg-[#FAF8F4] px-2.5 py-0.5 rounded-full border border-[#EAE4D8] text-[11px] font-semibold text-[#4A5B53]">
              {product.netVol}
            </span>
          </div>

          {/* Product Title */}
          <h3 className="font-display font-bold text-base sm:text-[17px] text-[#0F4C3A] group-hover:text-[#196B52] transition leading-snug line-clamp-1">
            {product.name}
          </h3>

          {/* Subtitle */}
          <p className="text-xs text-[#5A6B63] font-medium mt-0.5 line-clamp-1">
            {product.subtitle}
          </p>

          {/* Rating */}
          <div className="mt-2">
            <Rating rating={product.rating} reviewsCount={product.reviewsCount} />
          </div>
        </div>

        {/* Price & Add to Bag */}
        <div className="pt-3 border-t border-[#F4EFE6] flex items-center justify-between gap-2 mt-auto">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-xl font-extrabold text-[#17231E]">
                ₹{product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-[#76887F] line-through font-medium">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            <span className="text-[10.5px] text-[#196B52] font-semibold">
              Inclusive of taxes
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || isAdding}
              className={`px-3 py-2.5 rounded-full text-[11px] font-bold border transition flex items-center gap-1 shrink-0 ${
                isAdding
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-[#FAF8F4] hover:bg-[#EFF6F2] border-[#EAE4D8] text-[#0F4C3A]'
              }`}
              title="Add to Enquiry List"
            >
              {isAdding ? (
                <>
                  <Check size={13} className="stroke-[3]" /> Listed
                </>
              ) : (
                <>
                  <ShoppingBag size={13} /> + List
                </>
              )}
            </button>
            <button
              onClick={handleEnquire}
              className="px-4 py-2.5 rounded-full text-xs font-bold transition flex items-center gap-1.5 shrink-0 bg-[#0F4C3A] hover:bg-[#196B52] text-white shadow-sm"
            >
              <Mail size={13} /> Enquire
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
