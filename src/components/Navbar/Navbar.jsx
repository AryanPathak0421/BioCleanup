import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  Sparkles, 
  ShieldCheck
} from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export default function Navbar() {
  const { currentPage, pageParams, navigateTo, setIsSearchOpen, isMobileMenuOpen, setIsMobileMenuOpen } = useNavigation();
  const { totalCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', action: () => navigateTo('home') },
    { id: 'shop-all', label: 'Shop All', action: () => navigateTo('shop', { category: 'all' }), active: currentPage === 'shop' && (!pageParams?.category || pageParams?.category === 'all') },
    { id: 'floor-surface', label: 'Floor Care', action: () => navigateTo('shop', { category: 'floor-surface' }), active: currentPage === 'shop' && pageParams?.category === 'floor-surface' },
    { id: 'kitchen-utensils', label: 'Dish & Kitchen', action: () => navigateTo('shop', { category: 'kitchen-utensils' }), active: currentPage === 'shop' && pageParams?.category === 'kitchen-utensils' },
    { id: 'toilet-bathroom', label: 'Toilet & Bath', action: () => navigateTo('shop', { category: 'toilet-bathroom' }), active: currentPage === 'shop' && pageParams?.category === 'toilet-bathroom' },
    { id: 'personal-care', label: 'Hand Wash', action: () => navigateTo('shop', { category: 'personal-care' }), active: currentPage === 'shop' && pageParams?.category === 'personal-care' },
    { id: 'sustainability', label: 'Our Science', action: () => navigateTo('sustainability'), active: currentPage === 'sustainability' },
    { id: 'about', label: 'Our Story', action: () => navigateTo('about'), active: currentPage === 'about' },
  ];

  const announcementItems = [
    "NO ONLINE PAYMENT REQUIRED • SEND INSTANT PRODUCT ENQUIRY",
    "USE CODE BIOFIRST FOR 15% OFF • HOME & WHOLESALE QUOTES",
    "100% PLANT-DERIVED • KID & PET SAFE FORMULAS",
    "ZERO CHLORINE • ZERO PARABENS • ZERO PHOSPHATES"
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Koparo-style High-Contrast Scrolling Announcement Bar */}
      <div className="bg-[#0F4C3A] text-white text-[11px] sm:text-xs py-2 overflow-hidden border-b border-[#1A644E]">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap font-semibold tracking-wider">
          {[...announcementItems, ...announcementItems].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-2.5">
              <Sparkles size={12} className="text-[#F8B69E] shrink-0" />
              <span>{text}</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E86246]" />
            </span>
          ))}
        </div>
      </div>

      {/* Main D2C Navbar */}
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'glass-nav shadow-sm py-2.5' 
            : 'bg-white/95 backdrop-blur-md border-b border-[#EAE4D8] py-3.5'
        }`}
      >
        <div className="container flex items-center justify-between gap-3">
          
          {/* Left: Mobile Menu Toggle & Brand Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#0F4C3A] hover:bg-[#EFF6F2] transition"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <button 
              onClick={() => navigateTo('home')} 
              className="flex items-center gap-2 text-left group"
            >
              <img 
                src="/images/biocleanup-logo.jpg" 
                alt="BioCleanup - Pure & Powerful" 
                className="h-9 sm:h-11 object-contain hover:scale-[1.03] transition-transform duration-200 rounded-lg"
              />
            </button>
          </div>

          {/* Center: Clean Category-First Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5 font-semibold text-[13.5px] text-[#2B3B33]">
            {navItems.map((item) => {
              const isActive = item.id === 'home' ? currentPage === 'home' : item.active;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  className={`px-3.5 py-2 rounded-full transition-all duration-200 relative whitespace-nowrap ${
                    isActive
                      ? 'text-[#0F4C3A] font-bold bg-[#EFF6F2]'
                      : 'hover:text-[#0F4C3A] hover:bg-[#FAF8F4]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#E86246]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Search Pill */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#FAF8F4] hover:bg-[#EFF6F2] text-[#4A5B53] border border-[#EAE4D8] text-xs font-medium transition group"
              title="Search products (Ctrl+K)"
            >
              <Search size={16} className="text-[#5A6B63] group-hover:text-[#0F4C3A] transition" />
              <span className="hidden xl:inline text-[#76887F]">Search cleaners...</span>
              <kbd className="hidden xl:inline text-[10px] bg-white px-1.5 py-0.5 rounded text-[#76887F] border border-[#EAE4D8]">
                ⌘K
              </kbd>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => navigateTo('wishlist')}
              className="relative p-2.5 rounded-full text-[#2B3B33] hover:bg-[#EFF6F2] transition"
              aria-label="Wishlist"
              title="My Wishlist"
            >
              <Heart size={19} className={wishlistCount > 0 ? "fill-[#E86246] text-[#E86246]" : ""} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-[#E86246] text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Account */}
            <button
              onClick={() => navigateTo('account')}
              className="hidden sm:flex p-2.5 rounded-full text-[#2B3B33] hover:bg-[#EFF6F2] transition"
              aria-label="User Account"
              title="My Account & Orders"
            >
              <User size={19} />
            </button>

            {/* Enquiry List Pill */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-[#0F4C3A] hover:bg-[#196B52] text-white px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full shadow-md shadow-[#0F4C3A]/15 transition-all hover:scale-[1.02] active:scale-[0.98]"
              aria-label="Enquiry List"
            >
              <div className="relative">
                <ShoppingBag size={17} />
                {totalCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 w-4.5 h-4.5 rounded-full bg-[#E86246] text-white text-[10px] font-extrabold flex items-center justify-center shadow-xs">
                    {totalCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-bold tracking-tight">
                {totalCount > 0 ? `Enquiry (${totalCount})` : 'Enquiry List'}
              </span>
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[92px] z-40 bg-white/98 backdrop-blur-xl border-t border-[#EAE4D8] flex flex-col justify-between p-5 animate-slide-up overflow-y-auto">
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase font-bold tracking-wider text-[#76887F] px-3 py-1">
              Shop By Category
            </span>
            {navItems.map((item) => {
              const isActive = item.id === 'home' ? currentPage === 'home' : item.active;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  className={`text-left text-base font-semibold px-4 py-3 rounded-2xl transition flex items-center justify-between ${
                    isActive
                      ? 'bg-[#EFF6F2] text-[#0F4C3A] font-bold'
                      : 'text-[#2B3B33] hover:bg-[#FAF8F4]'
                  }`}
                >
                  {item.label}
                  <span className="text-xs opacity-50">→</span>
                </button>
              );
            })}

            <div className="border-t border-[#EAE4D8] my-2 pt-3 flex flex-col gap-1.5">
              <button
                onClick={() => navigateTo('wishlist')}
                className="text-left text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#FAF8F4] flex items-center justify-between text-[#2B3B33]"
              >
                <span className="flex items-center gap-2">
                  <Heart size={17} className="text-[#E86246]" /> Wishlist
                </span>
                <span className="text-xs font-bold bg-[#FFF1ED] text-[#D94E32] px-2.5 py-0.5 rounded-full">
                  {wishlistCount} items
                </span>
              </button>

              <button
                onClick={() => navigateTo('account')}
                className="text-left text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#FAF8F4] flex items-center justify-between text-[#2B3B33]"
              >
                <span className="flex items-center gap-2">
                  <User size={17} className="text-[#0F4C3A]" /> Account &amp; Order History
                </span>
                <span className="text-xs text-[#76887F]">Manage</span>
              </button>
            </div>
          </div>

          <div className="bg-[#EFF6F2] p-4 rounded-2xl border border-[#D4E8DD] mt-6">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F4C3A] mb-1">
              <ShieldCheck size={16} className="text-[#196B52]" />
              Kid &amp; Pet Safe Clean Promise
            </div>
            <p className="text-xs text-[#4A5B53]">
              Plant-powered cleaning with zero harsh fumes. Free shipping above ₹499 across India.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
