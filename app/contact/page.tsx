import React from 'react';
import ContactForm from '@/components/ContactForm';
import MapSection from '@/components/MapSection';
import { Phone, Mail, MapPin, Clock, Flame, Calendar, ShieldCheck } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | 24/7 HVAC Service Pasadena MD',
  description: 'Need fast AC or furnace repair in Pasadena, MD? Contact Cornett Heating & Cooling today at (410) 801-7771 or schedule an estimate online.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="w-full pb-20 font-sans">
      {/* Visual Sub-Page Hero with Overlay Grid */}
      <section className="relative bg-brand-navy text-white py-20 overflow-hidden">
        {/* Background Graphic */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1600')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/60 z-1" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-brand-blue">Get Same-day support</span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight max-w-3xl leading-tight">
            Contact Pasadena’s HVAC Comfort Team
          </h1>
          <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            Whether you need a rapid emergency AC repair, an annual furnace check-up, or a free quote on a brand-new heating system, our crew is ready to help.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mt-16">
        
        {/* 1. Contact Information Panels + Estimate Form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Rich Contact Cards */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Connect with us</span>
              <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
                We’re On-Call 24/7/365 to Serve You
              </h2>
              <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed">
                Local, responsive, and reliable. Call our emergency dispatchers directly or fill out our online estimation request form to book your next system evaluation.
              </p>

              {/* Grid of details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {/* Emergency dispatch */}
                <a
                  href="tel:4108017771"
                  className="bg-brand-navy text-white rounded-2xl p-6 border border-white/5 shadow-md flex flex-col justify-between group hover:scale-[1.02] active:scale-98 transition-all"
                >
                  <div className="space-y-3">
                    <div className="bg-brand-orange/20 p-2.5 rounded-lg border border-brand-orange/30 w-fit">
                      <Flame className="w-5 h-5 text-brand-orange animate-pulse" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">Emergency Dispatch</p>
                      <h3 className="text-base font-black tracking-tight mt-1">(410) 801-7771</h3>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-white/50 group-hover:text-brand-orange transition-colors mt-4 block">
                    Call 24/7/365 Day & Night →
                  </span>
                </a>

                {/* General Inquiry */}
                <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="bg-brand-blue/10 p-2.5 rounded-lg border border-brand-blue/20 w-fit">
                      <Mail className="w-5 h-5 text-brand-blue" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-wider">General Inquiry</p>
                      <h3 className="text-xs sm:text-sm font-bold text-brand-navy truncate mt-1">support@cornetthvac.com</h3>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-brand-charcoal/40 mt-4 block">
                    We respond within 2-4 business hours
                  </span>
                </div>
              </div>

              {/* Operating Hours and Office */}
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-100 space-y-4">
                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider">Office Hours</h4>
                    <p className="text-xs text-brand-charcoal/70 mt-1 leading-normal">
                      Monday - Friday: 8:00 AM - 5:00 PM<br />
                      Saturday - Sunday: Closed (Emergency Dispatchers Active)
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 border-t border-slate-100 pt-4">
                  <MapPin className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider">Business Location</h4>
                    <p className="text-xs text-brand-charcoal/70 mt-1 leading-normal">
                      104 Ritchie Hwy, Pasadena, MD 21122
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom trust footer */}
            <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-[10px] font-extrabold text-brand-navy uppercase tracking-wider">Licensed, Bonded & Insured HVAC Contractor</span>
              </div>
              <span className="text-[10px] text-brand-charcoal/40 font-medium">MD License #45920-A</span>
            </div>

          </div>

          {/* Right Column: Contact Lead Generation Form */}
          <div className="lg:col-span-6 flex items-stretch">
            <ContactForm />
          </div>

        </section>

        {/* 2. Map embed showing Pasadena headquarters area */}
        <MapSection />

      </div>
    </div>
  );
}
