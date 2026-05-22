'use client';

import React from 'react';
import { Phone, Flame, Clock } from 'lucide-react';

export default function EmergencyBanner() {
  return (
    <div className="relative bg-gradient-to-r from-brand-orange via-red-600 to-brand-orange text-white py-4 px-6 rounded-2xl shadow-xl overflow-hidden animate-pulse-subtle border border-brand-orange/30">
      {/* Visual Tech Gradients */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
      <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-brand-navy/20 rounded-full blur-lg pointer-events-none" />

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 z-10 max-w-[1300px] mx-auto">
        <div className="flex items-center gap-3.5 text-center md:text-left flex-col md:flex-row">
          <div className="bg-white/20 p-2.5 rounded-full border border-white/30 shrink-0">
            <Flame className="w-6 h-6 text-white animate-bounce" />
          </div>
          <div className="space-y-0.5">
            <h4 className="text-base font-black tracking-tight uppercase font-heading">
              Need Emergency HVAC Repair Right Now?
            </h4>
            <p className="text-xs text-white/90 font-medium font-sans">
              24/7 Rapid Response target within 45-90 minutes across Pasadena &amp; Anne Arundel County! Same-day heat &amp; AC restoration.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 flex-col sm:flex-row w-full sm:w-auto justify-center">
          <div className="flex items-center gap-1.5 text-xs font-bold bg-brand-navy/40 px-3 py-1.5 rounded-md border border-white/10">
            <Clock className="w-4 h-4 text-brand-blue" />
            <span>Dispatch: Active 24/7/365</span>
          </div>
          <a
            href="tel:4108017771"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-navy hover:bg-brand-navy/90 text-white font-extrabold text-sm rounded-md shadow-md transition-all hover:scale-[1.03] active:scale-[0.98] w-full sm:w-auto"
          >
            <Phone className="w-4 h-4 text-brand-orange animate-bounce" />
            <span>Call Now: (410) 801-7771</span>
          </a>
        </div>
      </div>
    </div>
  );
}
