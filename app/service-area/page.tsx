import React from 'react';
import MapSection from '@/components/MapSection';
import ContactForm from '@/components/ContactForm';
import { MapPin, ShieldCheck, Clock, Flame, Phone, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HVAC Service Area | Pasadena MD & Anne Arundel County',
  description: 'Cornett Heating & Cooling provides prompt AC & heating repairs across Pasadena, Glen Burnie, Severna Park, Gibson Island, Riviera Beach, and Anne Arundel County.',
  alternates: {
    canonical: '/service-area',
  },
};

export default function ServiceAreaPage() {
  const primaryLocations = [
    { name: 'Pasadena', zip: '21122', details: 'Our direct home base. Offering rapid 45-minute dispatch targets for emergency furnace & AC repairs.' },
    { name: 'Gibson Island', zip: '21056', details: 'Providing high-end, high-efficiency central air systems, heat pump installs, and duct sanitation.' },
    { name: 'Riviera Beach', zip: '21122', details: 'Prompt cooling diagnostics, condenser coil deep cleanings, and indoor air purification.' },
    { name: 'Lake Shore', zip: '21122', details: 'Seasonal HVAC maintenance tune-ups and energy-efficient duct cleaning services.' },
  ];

  const secondaryLocations = [
    { name: 'Glen Burnie', zip: '21060, 21061', details: 'Residential AC replacements, compressor restorations, and carbon monoxide safety checks.' },
    { name: 'Severna Park', zip: '21146', details: 'Gas furnace repairs, zoned heating adjustments, and whole-house dehumidifier integrations.' },
    { name: 'Arnold', zip: '21012', details: 'Heat pump reversing valve diagnostic tests and professional emergency dispatch lines.' },
    { name: 'Millersville', zip: '21108', details: 'Annual preventative heating tune-ups, filter swaps, and local licensing compliance.' },
  ];

  return (
    <div className="w-full pb-20 font-sans">
      {/* Subpage Visual Hero */}
      <section className="relative bg-brand-navy text-white py-20 overflow-hidden">
        {/* Background Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1600')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/60 z-1" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-brand-blue">Serving Anne Arundel County</span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight max-w-3xl leading-tight">
            Our HVAC Service Area & Local Proximity
          </h1>
          <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            Cornett Heating & Cooling provides prompt, safe, and professional heating and cooling services to Pasadena and surrounding Maryland neighborhoods.
          </p>
        </div>
      </section>

      {/* Main Services Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mt-16">
        
        {/* 1. Neighborhood Proximity Breakdown */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Local Proximity</span>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
              Dominating Anne Arundel County Comfort
            </h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed">
              Anne Arundel County homeowners experience extreme hot and humid summer seasons alongside sub-zero winter gusts. In order to safeguard your property and maintain indoor air quality, you need a local, fully compliant contractor who can arrive quickly when systems malfunction.
            </p>
            <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed">
              Based at <strong>104 Ritchie Hwy in Pasadena, MD</strong>, our diagnostic service vehicles are strategically deployed along Ritchie Highway, Mountain Road, and Fort Smallwood Road to guarantee incredibly fast arrival times. We know the local codes, housing layouts, and Annapolis-area climate dynamics inside out.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-extrabold text-brand-navy uppercase tracking-wider">Fast mountain rd dispatch</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-extrabold text-brand-navy uppercase tracking-wider">Ritchie hwy central station</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-extrabold text-brand-navy uppercase tracking-wider">Fort smallwood rd priority</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-extrabold text-brand-navy uppercase tracking-wider">Anne arundel county experts</span>
              </div>
            </div>
          </div>

          {/* Right Core Facts Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-brand-navy to-brand-navy/90 text-white rounded-2xl p-8 sm:p-10 border border-white/5 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl pointer-events-none" />
            <h3 className="text-lg font-black tracking-tight font-heading mb-6 border-b border-white/10 pb-4 uppercase">
              Service Response Coverage
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="bg-brand-orange/20 p-2.5 rounded-lg border border-brand-orange/30 shrink-0">
                  <Clock className="w-5 h-5 text-brand-orange animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">45-90 Min Response Target</h4>
                  <p className="text-[11px] text-white/60 mt-1 leading-normal">
                    We maintain highly targeted dispatch ranges across Pasadena, Riviera Beach, and Severna Park to guarantee we reach you fast.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-brand-blue/20 p-2.5 rounded-lg border border-brand-blue/30 shrink-0">
                  <MapPin className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">100% Mobile stocked fleet</h4>
                  <p className="text-[11px] text-white/60 mt-1 leading-normal">
                    Our diagnostic vans carry universal replacement parts to perform HVAC restorations during the first visit.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-white/5 p-2.5 rounded-lg border border-white/10 shrink-0">
                  <ShieldCheck className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">Licensed Maryland Contractor</h4>
                  <p className="text-[11px] text-white/60 mt-1 leading-normal">
                    Fully compliant operations, bonded contractors, and local labor guarantees mean you enjoy ultimate protection.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* 2. Direct Target Maps & Neighborhood Details Grid */}
        <section className="space-y-12">
          
          {/* Primary target localities */}
          <div className="space-y-6">
            <div className="border-l-4 border-brand-orange pl-3 space-y-1">
              <span className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-widest">Core Dispatch Zone</span>
              <h3 className="text-2xl font-black font-heading text-brand-navy tracking-tight uppercase leading-none">
                Primary Localities Served (45-Min Target)
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {primaryLocations.map((loc) => (
                <div key={loc.name} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">{loc.name}, MD</span>
                    <p className="text-[11px] text-brand-charcoal/85 leading-relaxed font-sans">{loc.details}</p>
                  </div>
                  <span className="text-[10px] font-extrabold text-brand-charcoal/40 mt-4 block">ZIP Code: {loc.zip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary target localities */}
          <div className="space-y-6">
            <div className="border-l-4 border-brand-blue pl-3 space-y-1">
              <span className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-widest">Extended Coverage Zone</span>
              <h3 className="text-2xl font-black font-heading text-brand-navy tracking-tight uppercase leading-none">
                Secondary Localities Served (60-90 Min Target)
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {secondaryLocations.map((loc) => (
                <div key={loc.name} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-brand-navy uppercase tracking-wider">{loc.name}, MD</span>
                    <p className="text-[11px] text-brand-charcoal/85 leading-relaxed font-sans">{loc.details}</p>
                  </div>
                  <span className="text-[10px] font-extrabold text-brand-charcoal/40 mt-4 block font-medium">ZIP Codes: {loc.zip}</span>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* 3. Embedded Map Location Section */}
        <MapSection />

        {/* 4. Contact Estimate Generation Block */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Detailed office location block */}
          <div className="lg:col-span-6 bg-brand-navy text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-6 font-sans">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Anne Arundel Coverage</span>
                <h2 className="text-3xl font-black font-heading tracking-tight leading-tight">
                  Ready to Book in Your Neighborhood?
                </h2>
              </div>
              
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-medium">
                Our technicians are actively cruising the Ritchie Highway, Mountain Road, and Mountain View areas, ready to restore your home safety. Get clean diagnostics, flat-rate quotes, and local MD compliance standards.
              </p>

              <div className="space-y-3 text-xs sm:text-sm pt-2">
                <div className="flex items-center gap-3">
                  <Clock className="w-4.5 h-4.5 text-brand-orange shrink-0" />
                  <span>General Support: Mon - Fri: 8 AM - 5 PM</span>
                </div>
                <div className="flex items-center gap-3 text-brand-orange font-bold">
                  <Flame className="w-4.5 h-4.5 shrink-0 animate-pulse" />
                  <span>Emergency On-Call: 24/7/365 Available</span>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 mt-8 space-y-4">
              <a
                href="tel:4108017771"
                className="flex items-center gap-3.5 text-lg font-black text-white hover:text-brand-orange transition-colors w-fit group"
              >
                <div className="bg-brand-orange/20 p-3.5 rounded-full border border-brand-orange/30 group-hover:bg-brand-orange/30 transition-colors">
                  <Phone className="w-5 h-5 text-brand-orange" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/50 tracking-wider font-bold uppercase leading-none">Emergency Phone</span>
                  <span className="text-base font-black mt-0.5">(410) 801-7771</span>
                </div>
              </a>
            </div>
          </div>

          {/* Contact form column */}
          <div className="lg:col-span-6 flex items-stretch">
            <ContactForm />
          </div>

        </section>

      </div>
    </div>
  );
}
