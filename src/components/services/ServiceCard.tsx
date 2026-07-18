"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Palette, Server, Smartphone, Check } from 'lucide-react';
import type { Service } from '@/lib/data';

interface ServiceCardProps {
  service: Service;
}

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={32} />,
  Palette: <Palette size={32} />,
  Server: <Server size={32} />,
  Smartphone: <Smartphone size={32} />,
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -12 }}
      className="group relative h-full flex flex-col p-8 md:p-10 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 transition-all duration-300 hover:border-tiffany hover:shadow-[0_0_40px_rgba(33,241,168,0.25)]"
    >
      <div className="mb-6 flex items-center justify-center w-20 h-20 rounded-2xl bg-cyprus text-tiffany transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(33,241,168,0.6)] group-hover:scale-110 relative">
        <div className="absolute inset-0 rounded-2xl bg-tiffany opacity-0 group-hover:opacity-20 animate-pulse transition-opacity duration-300"></div>
        {iconMap[service.icon] || <Globe size={32} />}
      </div>
      
      <h3 className="text-2xl font-bold text-cyprus mb-4">{service.title}</h3>
      <p className="text-darkgray/70 leading-relaxed mb-8 flex-grow">
        {service.description}
      </p>

      <ul className="space-y-4 mb-8">
        {service.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <div className="mt-1 flex-shrink-0 text-tiffany">
              <Check size={18} strokeWidth={3} />
            </div>
            <span className="text-darkgray/80 font-medium">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6 border-t border-darkgray/10">
        <p className="text-cyprus font-extrabold text-xl">
          <span className="text-tiffany drop-shadow-sm mr-2">✦</span>
          {service.priceRange}
        </p>
      </div>
    </motion.div>
  );
}
