'use client';

import React from 'react';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { HVACServiceData } from '@/lib/data/services';

interface ServiceCardProps {
  service: HVACServiceData;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  // Dynamically map icon names to Lucide icon components
  const IconComponent = (Icons as any)[service.iconName] || Icons.Wrench;

  return (
    <div className="group relative bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      {/* Decorative Brand Accent Lines */}
      <div className="absolute top-0 left-0 w-2.5 h-full bg-brand-navy group-hover:bg-brand-orange transition-colors" />
      <div className="absolute right-0 top-0 w-24 h-24 bg-slate-50 rounded-full blur-xl -mr-8 -mt-8 pointer-events-none group-hover:bg-brand-blue/5 transition-all" />

      <div className="space-y-4 relative z-10 pl-2">
        {/* Icon Header */}
        <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-brand-navy group-hover:bg-brand-orange/10 group-hover:text-brand-orange group-hover:border-brand-orange/20 transition-all">
          <IconComponent className="w-6 h-6 transition-transform group-hover:scale-110" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-extrabold text-brand-navy tracking-tight group-hover:text-brand-orange transition-colors font-heading leading-tight">
          {service.name}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-brand-charcoal/70 leading-relaxed font-sans line-clamp-3">
          {service.shortDescription}
        </p>

        {/* Service Highlights (First 2 bullet benefits) */}
        <ul className="space-y-1.5 pt-2 border-t border-slate-50">
          {service.benefits.slice(0, 2).map((benefit, idx) => (
            <li key={idx} className="flex items-start gap-2 text-[11px] text-brand-charcoal/80 font-sans">
              <span className="text-brand-blue font-bold shrink-0 mt-0.5">✓</span>
              <span className="leading-normal">
                <strong className="font-semibold text-brand-navy">{benefit.title}:</strong> {benefit.description}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer link */}
      <div className="pt-6 mt-4 border-t border-slate-50 pl-2">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center text-xs font-bold text-brand-navy hover:text-brand-orange group-hover:translate-x-1 transition-all"
        >
          <span>Learn More &amp; Schedule</span>
          <span className="ml-1 text-brand-blue font-black transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  );
}
