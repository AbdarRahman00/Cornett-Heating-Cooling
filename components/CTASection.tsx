'use client';

import React from 'react';
import { Phone, ShieldCheck, AlertCircle } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="bg-gradient-to-r from-brand-orange to-red-600 text-white rounded-2xl p-8 sm:p-12 shadow-xl relative overflow-hidden my-12 border border-brand-orange/30">
      {/* Background radial effects */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-48 h-48 border-4 border-white/10 rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 max-w-[1300px] mx-auto">
        {/* Texts */}
        <div className="space-y-4 text-center lg:text-left max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy/30 border border-white/10 text-xs font-bold uppercase tracking-wider">
            <AlertCircle className="w-3.5 h-3.5 text-brand-blue" />
            24 Hour Rapid Dispatch Active
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight font-heading leading-tight">
            Need Immediate HVAC Assistance? <br />
            We Are On-Call Day &amp; Night!
          </h2>
          <p className="text-base text-white/95 leading-relaxed font-medium font-sans">
            No heat on a freezing winter night? AC system blew out during a sweltering Pasadena summer weekend? Don&apos;t wait—our local, highly-trained technicians are ready to restore your home safety and comfort today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-xs font-semibold text-white/80 pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-brand-navy" />
              100% Upfront Transparent Pricing
            </span>
            <span className="text-white/40">•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-brand-navy" />
              Fully Equipped Diagnostic Vans
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex-shrink-0 w-full sm:w-auto">
          <a
            href="tel:4108017771"
            className="flex items-center justify-center gap-3 px-8 py-5 bg-brand-navy hover:bg-brand-navy/95 text-white font-black text-lg rounded-xl shadow-2xl hover:scale-105 active:scale-95 transition-all text-center w-full"
          >
            <Phone className="w-5 h-5 text-brand-orange animate-bounce" />
            <span>Call Now: (410) 801-7771</span>
          </a>
        </div>
      </div>
    </section>
  );
}
