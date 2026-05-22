'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Calendar, Star, ShieldCheck, Flame, UserCheck, Wind, ThermometerSnowflake } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center text-white overflow-hidden py-24 lg:py-32 border-b border-white/5">
      
      {/* 1. High-Resolution Luxury Residential Home Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop')`,
        }}
      />

      {/* 2. Glassmorphic Gradient Overlay to make text extremely legible */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/40 lg:to-transparent" />
      <div className="absolute inset-0 bg-brand-navy/20 backdrop-blur-[1px]" />
      
      {/* Decorative Blur Spheres */}
      <div className="absolute right-0 top-1/4 w-[400px] h-[400px] bg-brand-blue/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-1/3 bottom-0 w-[300px] h-[300px] bg-brand-orange/10 rounded-full blur-[90px] pointer-events-none" />

      {/* 3. Strict 1400px Responsive Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left: Text & Primary Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Live active dispatch badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-wide text-brand-blue-light backdrop-blur-md">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-orange"></span>
              </span>
              <span className="text-white/90 font-sans">Your Local 24/7 HVAC Comfort Specialists</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight font-heading leading-tight">
              Reliable Heating &amp; <br />
              <span className="text-brand-blue">Cooling Comfort</span> <br />
              in Pasadena, MD
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans font-medium">
              Fast, highly-rated furnace repairs, premium central AC installations, and preventative seasonal maintenance. Experience Pasadena’s choice for safe, reliable climate control.
            </p>

            {/* Trust Badges Row */}
            <div className="grid grid-cols-3 gap-2 pt-2 max-w-md mx-auto lg:mx-0 text-[11px] text-white/90 border-t border-white/10 mt-6 font-sans">
              <div className="flex flex-col items-center lg:items-start p-2">
                <div className="flex items-center gap-1 text-amber-400 mb-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-white text-xs">4.9★ Rating</span>
                </div>
                <span className="text-white/60 font-semibold">Google Customer Choice</span>
              </div>
              <div className="flex flex-col items-center lg:items-start p-2 border-x border-white/10">
                <div className="flex items-center gap-1 text-brand-orange mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-bold text-white text-xs">Licensed</span>
                </div>
                <span className="text-white/60 font-semibold">&amp; 100% Insured</span>
              </div>
              <div className="flex flex-col items-center lg:items-start p-2">
                <div className="flex items-center gap-1 text-brand-blue mb-1">
                  <UserCheck className="w-4 h-4" />
                  <span className="font-bold text-white text-xs">Local Experts</span>
                </div>
                <span className="text-white/60 font-semibold">Pasadena Native Crew</span>
              </div>
            </div>

            {/* Conversion CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4 font-sans">
              <a
                href="tel:4108017771"
                className="flex items-center justify-center gap-2.5 px-8 py-4 bg-brand-orange hover:bg-brand-orange/95 text-white font-extrabold text-base rounded-md shadow-lg hover:scale-[1.03] active:scale-[0.97] transition-all"
              >
                <Phone className="w-5 h-5 text-white animate-bounce" />
                <span>Call Now: (410) 801-7771</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2.5 px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-extrabold text-base rounded-md hover:scale-[1.03] active:scale-[0.97] transition-all backdrop-blur-sm"
              >
                <Calendar className="w-5 h-5 text-brand-blue" />
                <span>Request Free Estimate</span>
              </Link>
            </div>
          </div>

          {/* Hero Right: Premium Glassmorphic climate panel showing heating/cooling status */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 p-8 flex flex-col justify-between shadow-2xl backdrop-blur-md animate-pulse-subtle">
              
              <div className="flex justify-between items-start">
                <div className="bg-brand-orange/20 border border-brand-orange/30 p-3.5 rounded-xl text-brand-orange">
                  <Flame className="w-8 h-8" />
                </div>
                <div className="bg-brand-blue/20 border border-brand-blue/30 p-3.5 rounded-xl text-brand-blue">
                  <ThermometerSnowflake className="w-8 h-8" />
                </div>
              </div>

              <div className="space-y-4 font-sans">
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                  <div className="text-[10px] text-white/50 uppercase tracking-wider font-bold">Climate Health Check</div>
                  <div className="text-2xl font-black text-white font-heading mt-1">Comfort Standards</div>
                  <p className="text-[11px] text-white/70 mt-1 leading-relaxed">System balanced, high-efficiency filters active, climate calibration optimized.</p>
                </div>

                <div className="bg-brand-orange/15 border border-brand-orange/25 p-4 rounded-xl flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Emergency Dispatch</span>
                  <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded bg-brand-orange text-white animate-pulse">ACTIVE 24/7</span>
                </div>
              </div>

              {/* Technical outlines */}
              <div className="absolute -bottom-8 -right-8 w-24 h-24 border border-white/10 rounded-full opacity-40 pointer-events-none" />
              <div className="absolute -top-8 -left-8 w-36 h-36 border border-white/10 rounded-full opacity-40 pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
