import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, ShoppingBag, Check, Sparkles, Maximize2, X, Volume2, VolumeX } from 'lucide-react';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';

const REEL_CONFIGS = [
  {
    id: 'reel-floor',
    productId: 'floor-cleaner-lime',
    tag: 'STREAK-FREE SHINE',
    title: '2 Capfuls. 99.9% Germ-Free Floors.',
    subtitle: 'Safe for barefoot toddlers & pets',
    theme: {
      bgTop: '#E4F4EA',
      bgBottom: '#144D3A',
      particleColor: '#7CE39E',
      ringColor: 'rgba(124, 227, 158, 0.45)',
      mode: 'ripples'
    }
  },
  {
    id: 'reel-dish',
    productId: 'dish-wash-lime',
    tag: 'GREASE-CUT FOAM',
    title: 'Melts Burnt Ghee & Oil in Seconds.',
    subtitle: 'Soft on hands • Zero toxic film',
    theme: {
      bgTop: '#FFF7DB',
      bgBottom: '#B7791F',
      particleColor: '#FFE58F',
      ringColor: 'rgba(255, 229, 143, 0.55)',
      mode: 'bubbles'
    }
  },
  {
    id: 'reel-toilet',
    productId: 'toilet-cleaner-10x',
    tag: '10X VORTEX SHIELD',
    title: 'Removes Hard-Water Scale Fast.',
    subtitle: 'Thick cling formula • Fresh mint',
    theme: {
      bgTop: '#E3F2FD',
      bgBottom: '#0B3D6E',
      particleColor: '#7DD3FC',
      ringColor: 'rgba(125, 211, 252, 0.5)',
      mode: 'vortex'
    }
  },
  {
    id: 'reel-hand',
    productId: 'hand-wash-orange',
    tag: 'pH 5.5 MOISTURE',
    title: 'Sweet Orange Botanical Wash.',
    subtitle: 'Dermatologically tested softness',
    theme: {
      bgTop: '#FFF0E5',
      bgBottom: '#C04824',
      particleColor: '#FDBA74',
      ringColor: 'rgba(253, 186, 116, 0.5)',
      mode: 'droplets'
    }
  }
];

function ReelCanvas({ product, theme, isPlaying, onProgress, large = false }) {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const img = new Image();
    img.src = product.image;
    img.onload = () => {
      imgRef.current = img;
    };
  }, [product.image]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = large ? 480 : 340;
    const H = large ? 820 : 580;
    canvas.width = W;
    canvas.height = H;

    // Seed particles deterministically
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 37) % 100) / 100,
      r: 3 + (i % 6) * 2.4,
      speed: 0.25 + (i % 5) * 0.14,
      phase: i * 0.8
    }));

    let animId;
    let lastTime = performance.now();

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isPlaying) {
        progressRef.current = (progressRef.current + dt * 0.14) % 1;
        if (onProgress) onProgress(progressRef.current);
      }

      const t = progressRef.current * Math.PI * 2;

      // 1. Dynamic studio gradient backdrop
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, theme.bgTop);
      grad.addColorStop(0.58, theme.bgTop);
      grad.addColorStop(1, theme.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // 2. Ambient radial light aura behind bottle
      const auraX = W * 0.5 + Math.sin(t) * 18;
      const auraY = H * 0.38 + Math.cos(t) * 10;
      const aura = ctx.createRadialGradient(auraX, auraY, 10, auraX, auraY, W * 0.52);
      aura.addColorStop(0, 'rgba(255,255,255,0.95)');
      aura.addColorStop(0.55, 'rgba(255,255,255,0.28)');
      aura.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);

      // 3. Mode-specific 3D background rings / vortex / ripples
      ctx.save();
      if (theme.mode === 'vortex') {
        for (let r = 0; r < 4; r++) {
          const phase = ((progressRef.current + r * 0.25) % 1);
          ctx.beginPath();
          ctx.ellipse(
            W / 2,
            H * 0.44 + Math.sin(t + r) * 8,
            W * (0.24 + phase * 0.22),
            H * (0.045 + phase * 0.04),
            Math.sin(t) * 0.12,
            0,
            Math.PI * 2
          );
          ctx.strokeStyle = theme.ringColor;
          ctx.lineWidth = 2.5 * (1 - phase);
          ctx.stroke();
        }
      } else if (theme.mode === 'ripples') {
        for (let r = 0; r < 3; r++) {
          const phase = ((progressRef.current * 1.2 + r * 0.33) % 1);
          ctx.beginPath();
          ctx.ellipse(
            W / 2,
            H * 0.62,
            W * (0.14 + phase * 0.34),
            H * (0.028 + phase * 0.045),
            0,
            0,
            Math.PI * 2
          );
          ctx.strokeStyle = theme.ringColor;
          ctx.lineWidth = 2.2 * (1 - phase);
          ctx.stroke();
        }
      }
      ctx.restore();

      // 4. 3D Floating Studio Bottle
      if (imgRef.current) {
        const img = imgRef.current;
        const floatY = Math.sin(t * 2) * 8;
        const tiltAngle = Math.sin(t) * 0.045;
        const scalePulse = 1 + Math.cos(t * 2) * 0.022;

        // Ground shadow under bottle
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(
          W / 2,
          H * 0.635,
          W * (0.23 - floatY * 0.002),
          14,
          0,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = 'rgba(10, 35, 25, 0.24)';
        ctx.filter = 'blur(8px)';
        ctx.fill();
        ctx.restore();

        // Bottle card / frame with rounded mask + 3D perspective skew
        const cardW = W * 0.72 * scalePulse;
        const cardH = cardW * (img.height / img.width);
        const cx = W / 2;
        const cy = H * 0.39 + floatY;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tiltAngle);

        // Rounded clip for seamless studio look
        const radius = 24;
        const x0 = -cardW / 2;
        const y0 = -cardH / 2;
        ctx.beginPath();
        ctx.moveTo(x0 + radius, y0);
        ctx.lineTo(x0 + cardW - radius, y0);
        ctx.quadraticCurveTo(x0 + cardW, y0, x0 + cardW, y0 + radius);
        ctx.lineTo(x0 + cardW, y0 + cardH - radius);
        ctx.quadraticCurveTo(x0 + cardW, y0 + cardH, x0 + cardW - radius, y0 + cardH);
        ctx.lineTo(x0 + radius, y0 + cardH);
        ctx.quadraticCurveTo(x0, y0 + cardH, x0, y0 + cardH - radius);
        ctx.lineTo(x0, y0 + radius);
        ctx.quadraticCurveTo(x0, y0, x0 + radius, y0);
        ctx.closePath();
        ctx.shadowColor = 'rgba(10, 38, 28, 0.22)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 12;
        ctx.clip();

        ctx.drawImage(img, x0, y0, cardW, cardH);

        // Specular diagonal light sheen sweeping across bottle
        const sweepX = ((progressRef.current * 2.2) % 2 - 0.5) * cardW;
        const sheen = ctx.createLinearGradient(sweepX - 50, y0, sweepX + 50, y0 + cardH);
        sheen.addColorStop(0, 'rgba(255,255,255,0)');
        sheen.addColorStop(0.5, 'rgba(255,255,255,0.22)');
        sheen.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.fillRect(x0, y0, cardW, cardH);

        ctx.restore();
      }

      // 5. Foreground 3D Floating Bubbles / Droplets / Sparkles
      ctx.save();
      particles.forEach((p) => {
        const py = ((p.y - progressRef.current * p.speed * 1.8) % 1 + 1) % 1;
        const px = p.x + Math.sin(t + p.phase) * 0.03;
        const x = px * W;
        const y = py * H * 0.85;

        if (theme.mode === 'bubbles') {
          ctx.beginPath();
          ctx.arc(x, y, p.r * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          // specular dot inside bubble
          ctx.beginPath();
          ctx.arc(x - p.r * 0.4, y - p.r * 0.4, p.r * 0.3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.9)';
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, p.r * 0.75, 0, Math.PI * 2);
          ctx.fillStyle = theme.particleColor;
          ctx.globalAlpha = 0.55 + Math.sin(t + p.phase) * 0.3;
          ctx.fill();
        }
      });
      ctx.restore();

      // 6. Bottom dark editorial readability scrim
      const scrim = ctx.createLinearGradient(0, H * 0.55, 0, H);
      scrim.addColorStop(0, 'rgba(10, 32, 24, 0)');
      scrim.addColorStop(1, 'rgba(10, 32, 24, 0.88)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, H * 0.55, W, H * 0.45);

      if (isPlaying) {
        animId = requestAnimationFrame(draw);
      }
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [product, theme, isPlaying, large, onProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full object-cover block"
    />
  );
}

export default function WatchAndShopReels() {
  const { addToCart } = useCart();
  const { navigateTo } = useNavigation();
  const [playingMap, setPlayingMap] = useState({
    'reel-floor': true,
    'reel-dish': true,
    'reel-toilet': true,
    'reel-hand': true
  });
  const [progressMap, setProgressMap] = useState({});
  const [addedId, setAddedId] = useState(null);
  const [activeModalReel, setActiveModalReel] = useState(null);
  const [muted, setMuted] = useState(true);

  const togglePlay = (id, e) => {
    e.stopPropagation();
    setPlayingMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleQuickAdd = (product, e) => {
    e.stopPropagation();
    addToCart(product, 1, true);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 900);
  };

  return (
    <section className="container">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="badge badge-terracotta mb-2">
            <Sparkles size={11} /> Watch &amp; Shop • 3D Product Reels
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#0F4C3A]">
            See Plant-Powered Cleaning in Motion
          </h2>
          <p className="text-sm text-[#4A5B53] mt-1 max-w-xl">
            Interactive 3D demonstrations showing how our concentrated bio-actives cut grease, lift stains, and protect your home.
          </p>
        </div>

        <span className="text-xs font-semibold text-[#5A6B63] bg-[#FAF8F4] px-3.5 py-2 rounded-full border border-[#EAE4D8] self-start md:self-auto">
          Tap any reel to expand 3D demo
        </span>
      </div>

      {/* 4-Column Koparo-style Watch & Shop Reel Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {REEL_CONFIGS.map((reel) => {
          const product = products.find((p) => p.id === reel.productId);
          if (!product) return null;
          const isPlaying = playingMap[reel.id];
          const progress = (progressMap[reel.id] || 0) * 100;

          return (
            <div
              key={reel.id}
              onClick={() => setActiveModalReel({ reel, product })}
              className="group relative aspect-[9/15] rounded-[26px] overflow-hidden border border-[#EAE4D8] shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer bg-[#0F4C3A]"
            >
              {/* Animated 3D Canvas Video */}
              <ReelCanvas
                product={product}
                theme={reel.theme}
                isPlaying={isPlaying}
                onProgress={(val) =>
                  setProgressMap((prev) => ({ ...prev, [reel.id]: val }))
                }
              />

              {/* Top Reel Controls & Progress Bar */}
              <div className="absolute top-0 inset-x-0 p-3.5 z-20 flex flex-col gap-2.5">
                <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md text-white text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-[#4ADE80] animate-pulse' : 'bg-amber-300'}`} />
                    {reel.tag}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={(e) => togglePlay(reel.id, e)}
                      className="w-8 h-8 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md text-white flex items-center justify-center transition"
                      aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
                    >
                      {isPlaying ? <Pause size={13} /> : <Play size={13} className="ml-0.5" />}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModalReel({ reel, product });
                      }}
                      className="w-8 h-8 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md text-white flex items-center justify-center transition"
                      aria-label="Expand reel"
                    >
                      <Maximize2 size={13} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Overlay Title + Floating Shop Pill */}
              <div className="absolute bottom-0 inset-x-0 p-3.5 z-20 flex flex-col gap-3">
                <div className="text-white px-1">
                  <h3 className="font-display font-bold text-base leading-snug drop-shadow-sm">
                    {reel.title}
                  </h3>
                  <p className="text-[11px] text-white/80 font-medium mt-0.5">
                    {reel.subtitle}
                  </p>
                </div>

                {/* Koparo-style Floating Mini Product Card */}
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateTo('product', { productId: product.id });
                  }}
                  className="bg-white/95 backdrop-blur-md rounded-2xl p-2.5 flex items-center justify-between gap-2.5 shadow-lg border border-white/60 hover:bg-white transition"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-11 h-11 rounded-xl object-cover shrink-0 bg-[#FAF8F4]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#0F4C3A] truncate">
                      {product.name.replace('BioCleanup ', '')}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs font-extrabold text-[#17231E]">₹{product.price}</span>
                      <span className="text-[10px] text-[#76887F] line-through">₹{product.originalPrice}</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleQuickAdd(product, e)}
                    className={`px-3 py-2 rounded-xl text-[11px] font-bold flex items-center gap-1 shrink-0 transition ${
                      addedId === product.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0F4C3A] hover:bg-[#196B52] text-white'
                    }`}
                  >
                    {addedId === product.id ? <Check size={13} /> : <ShoppingBag size={13} />}
                    {addedId === product.id ? 'Added' : 'Add'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Reel Modal */}
      {activeModalReel && (
        <div
          className="overlay-backdrop flex items-center justify-center p-4"
          onClick={() => setActiveModalReel(null)}
        >
          <div
            className="relative w-full max-w-md aspect-[9/16] max-h-[88vh] rounded-[30px] overflow-hidden shadow-2xl border border-white/20 bg-[#0A3427]"
            onClick={(e) => e.stopPropagation()}
          >
            <ReelCanvas
              product={activeModalReel.product}
              theme={activeModalReel.reel.theme}
              isPlaying={true}
              large={true}
            />

            <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
              <button
                onClick={() => setMuted(!muted)}
                className="w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-md"
                aria-label="Toggle sound"
              >
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <button
                onClick={() => setActiveModalReel(null)}
                className="w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-md"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="absolute bottom-5 inset-x-5 z-30 flex flex-col gap-3">
              <div className="text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E86246] text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  {activeModalReel.reel.tag}
                </span>
                <h3 className="font-display font-bold text-xl leading-snug">
                  {activeModalReel.reel.title}
                </h3>
                <p className="text-xs text-white/80 mt-1">
                  {activeModalReel.product.shortDesc}
                </p>
              </div>

              <div className="bg-white rounded-2xl p-3 flex items-center justify-between gap-3 shadow-xl">
                <img
                  src={activeModalReel.product.image}
                  alt={activeModalReel.product.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-[#0F4C3A] truncate">
                    {activeModalReel.product.name}
                  </p>
                  <p className="text-xs font-extrabold text-[#17231E]">
                    ₹{activeModalReel.product.price}{' '}
                    <span className="text-[11px] font-normal text-[#76887F]">
                      ({activeModalReel.product.netVol})
                    </span>
                  </p>
                </div>
                <button
                  onClick={(e) => handleQuickAdd(activeModalReel.product, e)}
                  className="btn btn-primary btn-sm shrink-0"
                >
                  <ShoppingBag size={14} /> Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
