import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Leaf, 
  Recycle, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft,
  ChevronRight,
  Star,
  Baby,
  PawPrint,
  FlaskConical
} from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { products, categories } from '../../data/products';
import { brandTestimonials } from '../../data/reviews';
import ProductCard from '../../components/ProductCard/ProductCard';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import WatchAndShopReels from '../../components/Showcase3D/WatchAndShopReels';
import Interactive3DProductStage from '../../components/Showcase3D/Interactive3DProductStage';

const HERO_SLIDES = [
  {
    id: 'slide-lifestyle',
    badge: '100% Plant-Derived Home Care',
    titleLead: 'Clean Homes,',
    titleItalic: 'Zero Harsh Toxins.',
    subtitle: 'Hospital-grade 99.9% germ elimination powered by real lime, sweet orange, and botanical enzymes. Safe for bare feet, toddlers, and pets.',
    ctaPrimary: 'Shop Best Sellers',
    ctaPrimaryAction: { page: 'shop', params: { category: 'all' } },
    ctaSecondary: 'Explore Our Science',
    ctaSecondaryAction: { page: 'sustainability', params: {} },
    image: '/images/hero-lifestyle-clean.jpg',
    tagPill: 'Starting at ₹80 • Made in India'
  },
  {
    id: 'slide-studio',
    badge: 'Complete Home Hygiene Lineup',
    titleLead: 'Pure & Powerful',
    titleItalic: 'Everyday Essentials.',
    subtitle: 'From grease-cutting lime dish wash to 10X mint toilet shield and lavender floor shine — upgrade every room with biodegradable formulas.',
    ctaPrimary: 'Shop Full Collection',
    ctaPrimaryAction: { page: 'shop', params: { category: 'all' } },
    ctaSecondary: 'Shop Kitchen Care',
    ctaSecondaryAction: { page: 'shop', params: { category: 'kitchen-utensils' } },
    image: '/images/hero-collection-studio.jpg',
    tagPill: 'Use Code BIOFIRST for 15% OFF'
  }
];

export default function HomePage() {
  const { navigateTo } = useNavigation();
  const [activeTab, setActiveTab] = useState('all');
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[heroIndex];

  const filteredFeatured = activeTab === 'all'
    ? products.slice(0, 8)
    : products.filter((p) => p.categoryId === activeTab);

  return (
    <div className="flex flex-col gap-16 md:gap-20 pb-20 w-full overflow-hidden bg-white">
      
      {/* 1. KOPARO-STYLE EDITORIAL HERO CAROUSEL */}
      <section className="w-full pt-4 sm:pt-6">
        <div className="container">
          <div className="relative rounded-[30px] overflow-hidden border border-[#EAE4D8] shadow-lg bg-[#F5F7F4] min-h-[470px] md:min-h-[540px] flex items-center">
            
            {/* Background Hero Image */}
            <img
              key={currentSlide.id}
              src={currentSlide.image}
              alt={currentSlide.titleLead}
              className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700"
            />

            {/* Soft Left Scrim for Crisp Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F4]/95 via-[#FAF8F4]/80 sm:via-[#FAF8F4]/65 to-transparent" />

            {/* Left Editorial Content */}
            <div className="relative z-10 max-w-xl p-7 sm:p-12 lg:p-14 flex flex-col gap-5">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/95 border border-[#D4E8DD] text-[#0F4C3A] text-[11px] font-bold uppercase tracking-wider shadow-xs">
                <Leaf size={13} className="text-[#196B52]" />
                {currentSlide.badge}
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[54px] text-[#0F4C3A] tracking-tight leading-[1.08]">
                {currentSlide.titleLead} <br />
                <span className="font-serif italic font-normal text-[#196B52]">
                  {currentSlide.titleItalic}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#36473F] leading-relaxed max-w-md font-medium">
                {currentSlide.subtitle}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => navigateTo(currentSlide.ctaPrimaryAction.page, currentSlide.ctaPrimaryAction.params)}
                  className="btn btn-primary btn-lg"
                >
                  {currentSlide.ctaPrimary} <ArrowRight size={17} />
                </button>
                <button
                  onClick={() => navigateTo(currentSlide.ctaSecondaryAction.page, currentSlide.ctaSecondaryAction.params)}
                  className="btn bg-white/95 hover:bg-white text-[#0F4C3A] border border-[#D8D1C4] btn-lg shadow-xs"
                >
                  {currentSlide.ctaSecondary}
                </button>
              </div>

              {/* Compact Trust Metrics */}
              <div className="flex flex-wrap items-center gap-5 pt-3 text-xs font-bold text-[#0F4C3A]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#196B52]" /> 99.9% Germ Shield
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#196B52]" /> Kid &amp; Pet Safe
                </span>
                <span className="flex items-center gap-1.5 text-[#D94E32]">
                  <Sparkles size={14} /> {currentSlide.tagPill}
                </span>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2">
              <button
                onClick={() => setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F4C3A] flex items-center justify-center shadow-md border border-[#EAE4D8] transition"
                aria-label="Previous slide"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex items-center gap-1.5 bg-white/85 backdrop-blur-md px-3 py-2 rounded-full border border-[#EAE4D8]">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setHeroIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === heroIndex ? 'w-6 bg-[#0F4C3A]' : 'w-2 bg-[#C8C1B4]'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F4C3A] flex items-center justify-center shadow-md border border-[#EAE4D8] transition"
                aria-label="Next slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KOPARO-STYLE TRUST & SAFETY USP STRIP */}
      <section className="container">
        <div className="bg-[#FAF8F4] rounded-[26px] border border-[#EAE4D8] px-5 py-7 sm:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            
            <div className="flex flex-col items-center text-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-[#EFF6F2] text-[#0F4C3A] flex items-center justify-center border border-[#D4E8DD]">
                <Baby size={22} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#0F4C3A]">Kid &amp; Baby Safe</h4>
                <p className="text-[11px] text-[#5A6B63] mt-0.5">Zero toxic surface residue</p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF1ED] text-[#D94E32] flex items-center justify-center border border-[#FAD4C8]">
                <PawPrint size={22} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#0F4C3A]">Pet-Friendly</h4>
                <p className="text-[11px] text-[#5A6B63] mt-0.5">Gentle on paws &amp; noses</p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-[#EFF6F2] text-[#0F4C3A] flex items-center justify-center border border-[#D4E8DD]">
                <Leaf size={22} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#0F4C3A]">Plant-Powered</h4>
                <p className="text-[11px] text-[#5A6B63] mt-0.5">Real lime, orange &amp; mint oils</p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-[#EFF6F2] text-[#0F4C3A] flex items-center justify-center border border-[#D4E8DD]">
                <Recycle size={22} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#0F4C3A]">Biodegradable</h4>
                <p className="text-[11px] text-[#5A6B63] mt-0.5">100% recyclable packaging</p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-2.5 col-span-2 sm:col-span-1">
              <div className="w-12 h-12 rounded-2xl bg-[#FEF7E6] text-[#A66E0C] flex items-center justify-center border border-[#F5DFAA]">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#0F4C3A]">Lab Certified</h4>
                <p className="text-[11px] text-[#5A6B63] mt-0.5">Dermatologically tested safe</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY (PASTEL STUDIO CARDS) */}
      <section className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="badge badge-leaf mb-2">Shop By Room</div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#0F4C3A]">
              Clean Every Corner Naturally
            </h2>
            <p className="text-sm text-[#4A5B53] mt-1 max-w-lg">
              Thoughtfully formulated plant-based cleaners tailored for Indian kitchens, floors, bathrooms, and hands.
            </p>
          </div>

          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-[#0F4C3A] hover:text-[#E86246] flex items-center gap-1.5 group self-start md:self-auto transition"
          >
            View All Categories <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.filter((c) => c.id !== 'all').map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* 4. BEST SELLERS & FEATURED PRODUCTS */}
      <section className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="badge badge-gold mb-2">
              <Star size={11} className="fill-[#A66E0C]" /> Customer Favorites
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#0F4C3A]">
              Our Best Sellers
            </h2>
            <p className="text-sm text-[#4A5B53] mt-1">
              Rated 4.9★ across 3,100+ conscious homes in India.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Cleaners' },
              { id: 'floor-surface', label: 'Floor Care' },
              { id: 'kitchen-utensils', label: 'Dish & Kitchen' },
              { id: 'toilet-bathroom', label: 'Toilet & Bath' },
              { id: 'personal-care', label: 'Hand Wash' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  activeTab === tab.id
                    ? 'bg-[#0F4C3A] text-white shadow-sm'
                    : 'bg-[#FAF8F4] text-[#4A5B53] hover:bg-[#EFF6F2] border border-[#EAE4D8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filteredFeatured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() => navigateTo('shop')}
            className="btn btn-outline btn-lg"
          >
            Explore All 8 Formulations <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* 5. WATCH & SHOP — 3D MOTION PRODUCT REELS */}
      <WatchAndShopReels />

      {/* 6. INTERACTIVE 3D BOTTLE STUDIO SHOWCASE */}
      <Interactive3DProductStage />

      {/* 7. KOPARO-STYLE "WHAT GOES INSIDE MATTERS" TRANSPARENCY SECTION */}
      <section className="container">
        <div className="rounded-[32px] bg-[#FAF8F4] border border-[#EAE4D8] p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="badge badge-leaf self-start">
                <FlaskConical size={12} /> Ingredient Transparency
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F4C3A] leading-tight">
                What Goes Inside Your Home Matters.
              </h2>
              <p className="text-sm sm:text-base text-[#4A5B53] leading-relaxed">
                Every BioCleanup label prints our complete ingredient list openly. We replace harsh petrochemical solvents with botanical extracts that clean powerfully without leaving toxic residues behind.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white p-4 rounded-2xl border border-[#EAE4D8]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#196B52] mb-2">
                    Powered By Nature
                  </p>
                  <ul className="space-y-1.5 text-xs font-semibold text-[#2B3B33]">
                    <li className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-600" /> Cold-Pressed Lime Oil</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-600" /> Sweet Orange Extract</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-600" /> Mint &amp; Lavender Oils</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-600" /> Bio-Degradable Actives</li>
                  </ul>
                </div>

                <div className="bg-[#FFF5F2] p-4 rounded-2xl border border-[#FAD4C8]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#D94E32] mb-2">
                    Strictly 0% Nasties
                  </p>
                  <ul className="space-y-1.5 text-xs font-semibold text-[#4A5B53]">
                    <li className="flex items-center gap-1.5"><XCircle size={13} className="text-[#E86246]" /> No Chlorine Bleach</li>
                    <li className="flex items-center gap-1.5"><XCircle size={13} className="text-[#E86246]" /> No Parabens</li>
                    <li className="flex items-center gap-1.5"><XCircle size={13} className="text-[#E86246]" /> No Ammonia Fumes</li>
                    <li className="flex items-center gap-1.5"><XCircle size={13} className="text-[#E86246]" /> No Phosphates</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: Enhanced Collection Showcase Banner */}
            <div className="lg:col-span-7">
              <div className="relative rounded-[26px] overflow-hidden border border-[#EAE4D8] shadow-md group">
                <img
                  src="/images/biocleanup-hero-banner.jpg"
                  alt="BioCleanup 100% Natural Actives Range"
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. VERIFIED TESTIMONIALS WITH AGGREGATE RATING */}
      <section className="container">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEF7E6] border border-[#F5DFAA] text-[#A66E0C] text-xs font-bold mb-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={13} className="fill-[#E4A83A] text-[#E4A83A]" />
              ))}
            </div>
            4.9 / 5 Average Rating • 3,100+ Verified Reviews
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#0F4C3A]">
            Loved by Indian Families &amp; Experts
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {brandTestimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#FAF8F4] p-6 sm:p-8 rounded-[26px] border border-[#EAE4D8] flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#E4A83A] text-[#E4A83A]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#36473F] leading-relaxed font-medium">
                  "{t.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#EAE4D8]">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-[#0F4C3A]"
                />
                <div>
                  <h4 className="text-xs font-bold text-[#0F4C3A]">{t.name}</h4>
                  <p className="text-[11px] text-[#5A6B63]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. SUSTAINABILITY CALLOUT BANNER */}
      <section className="container">
        <div 
          style={{ background: 'linear-gradient(135deg, #0F4C3A 0%, #0A3427 100%)' }}
          className="rounded-[32px] p-8 sm:p-12 text-white relative overflow-hidden shadow-xl flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex flex-col gap-3 max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#A7F3D0] text-[11px] font-bold uppercase tracking-wider self-center md:self-start">
              <Recycle size={13} /> Our Planet Pledge
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-white">
              Recycling Over 100,000 Plastic Bottles Every Quarter.
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
              Every BioCleanup bottle is moulded from recyclable polymer and biodegrades cleanly into harmless minerals once rinsed down the drain.
            </p>
          </div>

          <button
            onClick={() => navigateTo('sustainability')}
            className="btn bg-white hover:bg-[#FAF8F4] text-[#0F4C3A] font-bold text-sm px-7 py-4 rounded-full shadow-lg shrink-0"
          >
            Read Our Eco Impact Report <ArrowRight size={16} />
          </button>
        </div>
      </section>

    </div>
  );
}
