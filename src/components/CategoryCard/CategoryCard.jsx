import React from 'react';
import { ArrowUpRight, Sparkles, ShieldCheck, Heart, Utensils, Leaf } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

const iconMap = {
  Sparkles: Sparkles,
  ShieldCheck: ShieldCheck,
  Heart: Heart,
  Utensils: Utensils,
  Leaf: Leaf
};

export default function CategoryCard({ category }) {
  const { navigateTo } = useNavigation();
  const IconComponent = iconMap[category.icon] || Sparkles;

  if (category.id === 'all') return null;

  return (
    <div
      onClick={() => navigateTo('shop', { category: category.id })}
      className="group relative rounded-[26px] overflow-hidden cursor-pointer border border-[#EAE4D8] transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between"
      style={{ backgroundColor: category.pastelBg || '#EFF6F2', minHeight: '290px' }}
    >
      {/* Top Header */}
      <div className="p-5 z-10 flex items-start justify-between">
        <div className="flex flex-col">
          <div className="w-10 h-10 rounded-2xl bg-white border border-[#EAE4D8] flex items-center justify-center text-[#0F4C3A] shadow-2xs group-hover:bg-[#0F4C3A] group-hover:text-white transition-colors duration-300">
            <IconComponent size={19} />
          </div>
          <span className="text-[10.5px] font-bold text-[#5A6B63] mt-3 uppercase tracking-wider">
            {category.count} Formulations
          </span>
          <h3 className="font-display font-bold text-lg text-[#0F4C3A] mt-0.5">
            {category.name}
          </h3>
          <p className="text-xs text-[#4A5B53] mt-1 max-w-[185px] leading-snug">
            {category.tagline}
          </p>
        </div>

        <div className="w-9 h-9 rounded-full bg-white border border-[#EAE4D8] flex items-center justify-center text-[#0F4C3A] shadow-2xs group-hover:bg-[#E86246] group-hover:border-[#E86246] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
          <ArrowUpRight size={17} />
        </div>
      </div>

      {/* Enhanced Studio Bottle Preview */}
      <div className="relative h-40 w-full mt-auto flex items-end justify-center overflow-hidden px-4 pb-3">
        <img
          src={category.image}
          alt={category.name}
          className="h-36 w-36 object-cover rounded-2xl shadow-md border border-white/70 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
    </div>
  );
}
