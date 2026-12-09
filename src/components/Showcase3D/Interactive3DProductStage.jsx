import React, { useState, useRef, useEffect } from 'react';
import { 
  Rotate3d, 
  Sparkles, 
  ShoppingBag, 
  Check, 
  Leaf, 
  ShieldCheck, 
  Droplets,
  ArrowRight,
  MoveHorizontal,
  Mail
} from 'lucide-react';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';

const showcaseIds = [
  'floor-cleaner-lime',
  'dish-wash-lime',
  'hand-wash-orange',
  'toilet-cleaner-10x',
  'floor-cleaner-lavender-1l'
];

export default function Interactive3DProductStage() {
  const { addToCart } = useCart();
  const { navigateTo, setEnquiryProduct } = useNavigation();
  const stageRef = useRef(null);

  const showcaseProducts = showcaseIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [autoSpin, setAutoSpin] = useState(true);
  const [addedId, setAddedId] = useState(null);

  const activeProduct = showcaseProducts[selectedIndex] || showcaseProducts[0];

  // Smooth gentle 3D breathing motion when idle
  useEffect(() => {
    if (!autoSpin || isDragging) return;
    let frameId;
    let t = 0;
    const animate = () => {
      t += 0.022;
      setTilt({
        x: Math.sin(t * 0.7) * 5,
        y: Math.cos(t) * 14
      });
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [autoSpin, isDragging]);

  const handlePointerMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const nx = ((clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;

    if (isDragging) {
      const dx = (clientX - dragStart.x) * 0.25;
      const dy = (clientY - dragStart.y) * 0.15;
      setTilt({
        x: Math.max(-18, Math.min(18, -dy)),
        y: Math.max(-32, Math.min(32, dx))
      });
    } else if (!autoSpin) {
      setTilt({
        x: -ny * 10,
        y: nx * 18
      });
    }
  };

  const handlePointerDown = (e) => {
    setAutoSpin(false);
    setIsDragging(true);
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    setDragStart({ x: clientX, y: clientY });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleAdd = (product) => {
    addToCart(product, 1, true);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 900);
  };

  return (
    <section className="container">
      <div className="rounded-[32px] bg-gradient-to-br from-[#F4F9F6] via-[#FFFFFF] to-[#FFF6F2] border border-[#EAE4D8] p-6 sm:p-10 lg:p-12 shadow-sm overflow-hidden relative">
        
        {/* Subtle decorative blur */}
        <div 
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-35 pointer-events-none transition-colors duration-700"
          style={{ backgroundColor: activeProduct.accentColor || '#1B6B50' }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          
          {/* Left: Interactive 3D Stage */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div
              ref={stageRef}
              onMouseMove={handlePointerMove}
              onMouseDown={handlePointerDown}
              onMouseUp={handlePointerUp}
              onMouseLeave={() => { setIsDragging(false); setAutoSpin(true); }}
              onTouchStart={handlePointerDown}
              onTouchMove={handlePointerMove}
              onTouchEnd={() => { setIsDragging(false); setAutoSpin(true); }}
              className="relative w-full aspect-square max-h-[460px] rounded-[28px] border border-[#E5DFD3] overflow-hidden cursor-grab active:cursor-grabbing select-none perspective-1200 flex items-center justify-center shadow-inner transition-colors duration-500"
              style={{ backgroundColor: activeProduct.pastelBg || '#EFF7F2' }}
            >
              {/* Top 3D Badge & Toggle */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#EAE4D8] text-[11px] font-bold text-[#0F4C3A] shadow-xs">
                  <Rotate3d size={14} className="text-[#E86246] animate-spin-slow" />
                  Interactive 3D Studio View
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0F4C3A]/10 text-[10px] font-bold text-[#0F4C3A]">
                  <MoveHorizontal size={12} /> Drag to Tilt
                </span>
              </div>

              {/* Background Depth Ring (Z = -40px) */}
              <div 
                className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border-2 border-dashed opacity-25 pointer-events-none transition-transform duration-150"
                style={{ 
                  borderColor: activeProduct.accentColor || '#0F4C3A',
                  transform: `rotateX(${tilt.x * 0.5}deg) rotateY(${tilt.y * 0.5}deg) translateZ(-40px)`
                }}
              />

              {/* 3D Transformed Product Layer */}
              <div
                className="relative w-[78%] h-[78%] flex items-center justify-center preserve-3d transition-transform duration-100 ease-out"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isDragging ? 1.03 : 1})`
                }}
              >
                {/* Dynamic Floor Shadow */}
                <div 
                  className="absolute bottom-3 w-44 h-6 rounded-full blur-xl opacity-35 pointer-events-none"
                  style={{ 
                    backgroundColor: '#0A3427',
                    transform: `translateX(${-tilt.y * 0.6}px) scaleX(${1 + Math.abs(tilt.y) * 0.005})`
                  }}
                />

                {/* Main Enhanced Studio Product Bottle */}
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  draggable={false}
                  className="max-h-full max-w-full object-contain rounded-2xl drop-shadow-2xl select-none pointer-events-none"
                  style={{ transform: 'translateZ(24px)' }}
                />

                {/* Specular Light Reflection Overlay */}
                <div
                  className="absolute inset-0 rounded-3xl pointer-events-none opacity-35 mix-blend-overlay"
                  style={{
                    background: `radial-gradient(circle at ${50 + tilt.y * 1.5}% ${45 - tilt.x * 1.5}%, rgba(255,255,255,0.9), transparent 55%)`,
                    transform: 'translateZ(35px)'
                  }}
                />

                {/* Floating 3D Parallax Callout Chips */}
                <div
                  className="hidden sm:flex absolute top-8 -left-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-2xl shadow-md border border-[#EAE4D8] items-center gap-1.5 text-[11px] font-bold text-[#0F4C3A] pointer-events-none"
                  style={{ transform: 'translateZ(56px)' }}
                >
                  <Leaf size={13} className="text-emerald-600" />
                  100% Plant Actives
                </div>

                <div
                  className="hidden sm:flex absolute bottom-10 -right-2 bg-[#0F4C3A] text-white px-3 py-1.5 rounded-2xl shadow-lg items-center gap-1.5 text-[11px] font-bold pointer-events-none"
                  style={{ transform: 'translateZ(64px)' }}
                >
                  <ShieldCheck size={13} className="text-[#F8B69E]" />
                  {activeProduct.netVol} • ₹{activeProduct.price}
                </div>
              </div>
            </div>

            {/* Product Switcher Strip */}
            <div className="flex items-center justify-center gap-2.5 overflow-x-auto no-scrollbar py-1">
              {showcaseProducts.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedIndex(idx)}
                    className={`flex items-center gap-2 p-1.5 pr-3 rounded-2xl border transition-all shrink-0 ${
                      isSelected
                        ? 'bg-[#0F4C3A] text-white border-[#0F4C3A] shadow-md scale-[1.03]'
                        : 'bg-white text-[#2B3B33] border-[#EAE4D8] hover:border-[#0F4C3A]/40'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-9 h-9 rounded-xl object-cover bg-[#FAF8F4]"
                    />
                    <div className="text-left">
                      <p className="text-[11px] font-bold leading-tight line-clamp-1 max-w-[95px]">
                        {item.name.replace('BioCleanup ', '')}
                      </p>
                      <span className={`text-[10px] font-semibold ${isSelected ? 'text-emerald-200' : 'text-[#76887F]'}`}>
                        ₹{item.price}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Breakdown & Instant Shop */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#FFF1ED] border border-[#FAD4C8] text-[#D94E32] text-xs font-bold uppercase tracking-wider">
              <Sparkles size={13} />
              Inside Every Bottle
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#196B52]">
                {activeProduct.category} • {activeProduct.netVol}
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F4C3A] mt-1 leading-tight">
                {activeProduct.name}
              </h2>
              <p className="text-sm sm:text-base text-[#4A5B53] mt-3 leading-relaxed">
                {activeProduct.shortDesc}
              </p>
            </div>

            {/* Key Formulation Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {activeProduct.keyPoints.slice(0, 4).map((pt, i) => (
                <div
                  key={i}
                  className="bg-white/90 rounded-2xl p-3.5 border border-[#EAE4D8] flex items-start gap-2.5 shadow-2xs"
                >
                  <div className="w-6 h-6 rounded-full bg-[#EFF6F2] text-[#0F4C3A] flex items-center justify-center shrink-0 mt-0.5">
                    <Droplets size={13} />
                  </div>
                  <span className="text-xs font-medium text-[#2B3B33] leading-snug">
                    {pt}
                  </span>
                </div>
              ))}
            </div>

            {/* Botanical Active Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#76887F] mr-1">
                Key Actives:
              </span>
              {activeProduct.ingredients.slice(0, 5).map((ing, i) => (
                <span
                  key={i}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#EFF6F2] text-[#0F4C3A] border border-[#D4E8DD]"
                >
                  {ing}
                </span>
              ))}
            </div>

            {/* Price & CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#EAE4D8]">
              <div className="flex items-baseline gap-2 mr-2">
                <span className="font-display font-extrabold text-3xl text-[#0F4C3A]">
                  ₹{activeProduct.price}
                </span>
                {activeProduct.originalPrice > activeProduct.price && (
                  <span className="text-sm text-[#76887F] line-through font-medium">
                    ₹{activeProduct.originalPrice}
                  </span>
                )}
                <span className="text-xs font-bold text-[#D94E32] bg-[#FFF1ED] px-2 py-0.5 rounded-full">
                  {activeProduct.discount}% OFF
                </span>
              </div>

              <button
                onClick={() => setEnquiryProduct(activeProduct)}
                className="btn btn-primary"
              >
                <Mail size={17} /> Send Enquiry
              </button>

              <button
                onClick={() => handleAdd(activeProduct)}
                className="btn btn-secondary"
              >
                {addedId === activeProduct.id ? (
                  <>
                    <Check size={16} /> Added to List
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} /> + Enquiry List
                  </>
                )}
              </button>

              <button
                onClick={() => navigateTo('product', { productId: activeProduct.id })}
                className="btn btn-outline"
              >
                Full Details <ArrowRight size={16} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
