import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Award, Users, Heart, Check, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Our Local HVAC Experts | Cornett Heating & Cooling',
  description: 'Family-owned and locally operated in Pasadena, MD. Learn how Cornett Heating & Cooling delivers honest, upfront, 24/7 furnace & AC repair with 5-star integrity.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="w-full pb-20">
      {/* Dynamic Sub-Page Hero with Visual Depth */}
      <section className="relative bg-brand-navy text-white py-20 overflow-hidden font-sans">
        {/* Background Overlay Graphic */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1600')",
          }}
        />
        {/* Glassmorphic Gradient Gradient to guarantee perfect readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/60 z-1" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-brand-blue">Serving Pasadena, Maryland since Day One</span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight max-w-3xl leading-tight">
            Family-Owned HVAC Care You Can Depend On
          </h1>
          <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            Cornett Heating & Cooling was built on a simple foundation: honest work, transparent pricing, and responsive service. Today, we remain Pasadena’s go-to comfort specialists.
          </p>
        </div>
      </section>

      {/* Main Content Layout Container (max-w-[1400px]) */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mt-16 font-sans">
        
        {/* 1. Core Storytelling Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Our Heritage</span>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
              Pasadena Roots & Commitment to Local Comfort
            </h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed">
              Based out of Pasadena, Maryland, Cornett Heating & Cooling serves homeowners across Anne Arundel County who are tired of bloated prices and long wait times. We started our company because we noticed local families were struggling to get immediate, honest assistance when their heating or cooling systems broke down in extreme weather conditions.
            </p>
            <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed">
              We decided to do things differently. By focusing on technician training, maintaining fully-stocked trucks, and offering a 100% upfront flat-rate price guarantee, we took the stress out of residential HVAC repair. When you call us, you’re not talking to a nationwide call center—you’re speaking to local neighbors committed to keeping your home safe.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-bold text-brand-navy uppercase tracking-wider">EPA Certified Technicians</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-bold text-brand-navy uppercase tracking-wider">Licensed, Bonded & Insured</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-bold text-brand-navy uppercase tracking-wider">100% Flat-Rate Pricing</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-bold text-brand-navy uppercase tracking-wider">Maryland Native Crew</span>
              </div>
            </div>
          </div>

          {/* Right Visual Board */}
          <div className="lg:col-span-5 bg-gradient-to-br from-brand-navy to-brand-navy/90 text-white rounded-2xl p-8 sm:p-10 border border-white/5 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl pointer-events-none" />
            <h3 className="text-lg font-black tracking-tight font-heading mb-6 border-b border-white/10 pb-4 uppercase">
              Our Core Company Values
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="bg-brand-orange/20 p-2.5 rounded-lg border border-brand-orange/30 shrink-0">
                  <ShieldCheck className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">Trust-First Diagnostics</h4>
                  <p className="text-[11px] text-white/60 mt-1 leading-normal">
                    We never recommend parts or repairs you don’t actually need. You see the diagnostics and approve flat-rate pricing before work begins.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-brand-blue/20 p-2.5 rounded-lg border border-brand-blue/30 shrink-0">
                  <Heart className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">Community & Compassion</h4>
                  <p className="text-[11px] text-white/60 mt-1 leading-normal">
                    We live and work right here in Pasadena. We support our local schools, youth sports, and prioritize vulnerable residents in extreme weather.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-white/5 p-2.5 rounded-lg border border-white/10 shrink-0">
                  <Award className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">Uncompromising Craftsmanship</h4>
                  <p className="text-[11px] text-white/60 mt-1 leading-normal">
                    We follow strict manufacturer guidelines, perform precision system load math, and stand behind all work with local labor warranties.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* 2. Brand Authority / Statistics Grid */}
        <section className="bg-white border border-slate-100 rounded-2xl p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <span className="text-4xl font-black text-brand-navy">100%</span>
              <p className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-wider">Upfront Pricing Guarantee</p>
            </div>
            <div className="space-y-1 border-l border-slate-100 pl-4 md:pl-0">
              <span className="text-4xl font-black text-brand-orange">24/7</span>
              <p className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-wider">Emergency Dispatch Availability</p>
            </div>
            <div className="space-y-1 border-l border-slate-100 pl-4 md:pl-0">
              <span className="text-4xl font-black text-brand-blue">4.9★</span>
              <p className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-wider">Customer Choice on Google</p>
            </div>
            <div className="space-y-1 border-l border-slate-100 pl-4 md:pl-0">
              <span className="text-4xl font-black text-brand-navy">145+</span>
              <p className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-wider">5-Star Verified Local Reviews</p>
            </div>
          </div>
        </section>

        {/* 3. Meet the Professional Standards Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="absolute inset-0 bg-brand-navy/5 rounded-2xl -rotate-2 transform scale-105" />
            <div className="relative bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-brand-orange/10 p-3 rounded-full shrink-0">
                  <ShieldCheck className="w-6 h-6 text-brand-orange" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-brand-navy">EPA Universal Certified</h4>
                  <p className="text-xs text-brand-charcoal/60">Legally and safely handling modern refrigerants.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-50 pt-4">
                <div className="bg-brand-blue/10 p-3 rounded-full shrink-0">
                  <Award className="w-6 h-6 text-brand-blue" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-brand-navy">NATE Trained Staff</h4>
                  <p className="text-xs text-brand-charcoal/60">Expert diagnostics for central heating, cooling, and heat pumps.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-50 pt-4">
                <div className="bg-brand-navy/5 p-3 rounded-full shrink-0">
                  <Users className="w-6 h-6 text-brand-navy" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-brand-navy">Continuous Safety Training</h4>
                  <p className="text-xs text-brand-charcoal/60">Educated in combustion testing, gas line checks, and electrical loads.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-brand-orange uppercase tracking-widest">Our Team Standards</span>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
              Rigorous Training & Certifications You Can Trust
            </h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed">
              HVAC equipment has become highly technical and energy-efficient. Modern heat pumps, smart communicating thermostats, and variable-speed systems require deep electrical and refrigerant education to configure correctly.
            </p>
            <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed">
              That’s why Cornett invests heavily in ongoing education. Our technicians undergo strict checks and continuous training. We stay updated on the latest building codes, safety metrics, and local zoning laws so that your new furnace, air conditioner, or duct system is installed in perfect, code-compliant fashion.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-brand-orange hover:bg-brand-orange/95 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95 group"
              >
                <span>Request System Service</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Action-Driving CTA Strip */}
        <section className="bg-brand-navy text-white rounded-2xl p-8 sm:p-10 border border-white/5 relative overflow-hidden shadow-xl text-center md:text-left">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy to-brand-navy/80 z-1" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest">Immediate HVAC Dispatch</span>
              <h3 className="text-2xl sm:text-3xl font-black font-heading tracking-tight leading-tight">
                No Heat or Broken AC? Pasadena's Emergency Crew Is On Call
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-xl">
                We have licensed, on-call technicians stationed around Anne Arundel County ready to resolve critical heating, cooling, or combustion issues immediately.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <a
                href="tel:4108017771"
                className="flex items-center justify-center gap-2.5 px-6 py-4 bg-brand-orange hover:bg-brand-orange/95 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95"
              >
                <Phone className="w-4 h-4 animate-bounce" />
                <span>Call (410) 801-7771</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center px-6 py-4 bg-white/5 hover:bg-white/10 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl border border-white/10 transition-all active:scale-95"
              >
                <span>Book Service Online</span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
