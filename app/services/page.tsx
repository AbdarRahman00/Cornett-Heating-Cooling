import React from 'react';
import ServiceCard from '@/components/ServiceCard';
import { servicesData } from '@/lib/data/services';
import { Phone, CheckCircle, Shield, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All HVAC Heating & Cooling Services | Pasadena MD',
  description: 'Explore Cornett Heating & Cooling’s professional services including AC repair, AC installation, furnace repair, maintenance, duct cleaning, and air quality.',
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  return (
    <div className="w-full pb-20 font-sans">
      {/* Sub-page Visual Hero */}
      <section className="relative bg-brand-navy text-white py-20 overflow-hidden">
        {/* Background Visual Graphic */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=1600')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/60 z-1" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-brand-blue">Our HVAC Solutions</span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight max-w-3xl leading-tight">
            Complete Heating, Cooling & Ventilation Care
          </h1>
          <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            From quick heating restorations during severe cold spells to installing high-SEER central air conditioning systems, we keep Pasadena comfortable all year.
          </p>
        </div>
      </section>

      {/* Main Services Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mt-16">
        
        {/* Services Showcase Section */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">HVAC Specialties</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
                Pasadena’s Most Trusted Climate Care
              </h2>
            </div>
            <p className="text-xs text-brand-charcoal/60 max-w-sm leading-normal">
              Click on any HVAC service card to explore comprehensive outlines, processes, standard FAQs, and targeted local SEO information.
            </p>
          </div>

          {/* Grid Layout of all 8 services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {servicesData.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </section>

        {/* Brand Promises / Confidence Indicators */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          
          <div className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-3">
            <div className="bg-brand-orange/10 p-2.5 rounded-lg border border-brand-orange/20 w-fit">
              <Phone className="w-5 h-5 text-brand-orange" />
            </div>
            <h3 className="text-sm font-extrabold text-brand-navy uppercase tracking-wider">Fast Response Target</h3>
            <p className="text-xs text-brand-charcoal/70 leading-normal">
              We respond rapidly to emergency situations across Anne Arundel County, prioritizing comfort restores when weather conditions turn severe.
            </p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-3">
            <div className="bg-brand-blue/10 p-2.5 rounded-lg border border-brand-blue/20 w-fit">
              <Shield className="w-5 h-5 text-brand-blue" />
            </div>
            <h3 className="text-sm font-extrabold text-brand-navy uppercase tracking-wider">Licensed & Insured</h3>
            <p className="text-xs text-brand-charcoal/70 leading-normal">
              Continuous NATE training, EPA licensing, and full insurance coverage mean your furnace, air conditioner, or filtration systems are in expert hands.
            </p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-3">
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-3">
              <div className="bg-brand-navy/10 p-2.5 rounded-lg border border-brand-navy/20 w-fit">
                <Sparkles className="w-5 h-5 text-brand-navy" />
              </div>
              <h3 className="text-sm font-extrabold text-brand-navy uppercase tracking-wider">Upfront Pricing Guarantees</h3>
              <p className="text-xs text-brand-charcoal/70 leading-normal">
                You will always receive a clear, itemized repair proposal showing the exact flat-rate numbers before our technicians turn a single wrench.
              </p>
            </div>
          </div>

        </section>

        {/* Immediate Call Conversions Strip */}
        <section className="bg-brand-navy text-white rounded-2xl p-8 sm:p-10 border border-white/5 relative overflow-hidden shadow-xl text-center md:text-left">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy to-brand-navy/80 z-1" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest">Immediate HVAC Dispatch</span>
              <h3 className="text-2xl sm:text-3xl font-black font-heading tracking-tight leading-tight">
                Facing a Comfort Emergency? Call Pasadena’s HVAC On-Call Team
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-xl font-medium">
                Our technicians are stationed across the Pasadena area ready to get your cooling or heating systems running on the very first visit.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <a
                href="tel:4108017771"
                className="flex items-center justify-center gap-2.5 px-6 py-4 bg-brand-orange hover:bg-brand-orange/95 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95 animate-pulse"
              >
                <Phone className="w-4 h-4 animate-bounce" />
                <span>Call (410) 801-7771</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center px-6 py-4 bg-white/5 hover:bg-white/10 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl border border-white/10 transition-all active:scale-95"
              >
                <span>Request Online Estimate</span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
