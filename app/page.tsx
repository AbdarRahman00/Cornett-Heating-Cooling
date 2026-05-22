import React from 'react';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import ReviewCard from '@/components/ReviewCard';
import CTASection from '@/components/CTASection';
import MapSection from '@/components/MapSection';
import ContactForm from '@/components/ContactForm';
import EmergencyBanner from '@/components/EmergencyBanner';
import { servicesData } from '@/lib/data/services';
import { reviewsData } from '@/lib/data/reviews';
import { Star, ShieldCheck, Flame, Award, Clock, Check, Phone } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  // Grab primary services for the homepage grid (e.g. first 6 items)
  const homeServices = servicesData.slice(0, 6);
  // Grab top reviews for the social proof grid (first 3 reviews)
  const homeReviews = reviewsData.slice(0, 3);

  return (
    <div className="w-full pb-20">
      
      {/* 1. High-Impact Visual Hero (Luxury Background + Glassmorphism Overlay) */}
      <Hero />

      {/* Centered Page Content Container strictly constrained to 1400px widescreen */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mt-16">
        
        {/* 2. Localization Trust Bar */}
        <section className="bg-white border border-slate-100 rounded-2xl py-8 px-6 sm:px-10 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10 font-sans">
            
            <div className="space-y-1">
              <div className="flex justify-center text-amber-500 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-current" />
                ))}
              </div>
              <p className="text-sm font-black text-brand-navy mt-1">4.9 Rating Google</p>
              <p className="text-[11px] text-brand-charcoal/60 font-medium">Over 145+ verified customer reviews</p>
            </div>
            
            <div className="space-y-1 border-l border-slate-100 md:border-l-0 pl-4 md:pl-0">
              <div className="flex justify-center text-brand-orange">
                <ShieldCheck className="w-5.5 h-5.5 animate-pulse" />
              </div>
              <p className="text-sm font-black text-brand-navy">Licensed &amp; Insured</p>
              <p className="text-[11px] text-brand-charcoal/60 font-medium">Fully compliant local MD licenses</p>
            </div>

            <div className="space-y-1 border-t border-slate-100 md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0">
              <div className="flex justify-center text-brand-blue">
                <Flame className="w-5.5 h-5.5" />
              </div>
              <p className="text-sm font-black text-brand-navy">24/7 Dispatch</p>
              <p className="text-[11px] text-brand-charcoal/60 font-medium">On-call for emergency heating &amp; AC</p>
            </div>

            <div className="space-y-1 border-t border-slate-100 md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 pl-4 md:pl-0">
              <div className="flex justify-center text-brand-navy">
                <Award className="w-5.5 h-5.5 text-brand-navy" />
              </div>
              <p className="text-sm font-black text-brand-navy">Pasadena Native</p>
              <p className="text-[11px] text-brand-charcoal/60 font-medium">Serving Anne Arundel County towns</p>
            </div>

          </div>
        </section>

        {/* 3. Emergency Banner Warning */}
        <EmergencyBanner />

        {/* 4. Services Grid Overview */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 font-sans">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">HVAC Specialties</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
              Our Professional Comfort Services
            </h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed font-sans">
              From emergency AC restorations in the middle of summer to highly-efficient furnace replacements, our team delivers outstanding reliability to Pasadena.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {homeServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="text-center pt-4 font-sans">
            <Link
              href="/services"
              className="inline-flex items-center text-xs font-extrabold text-brand-navy hover:text-brand-orange transition-colors group"
            >
              <span>Explore All HVAC Services Offered ({servicesData.length})</span>
              <span className="ml-1 text-brand-blue font-black transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </section>

        {/* 5. Why Choose Us (Differentiators) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Board */}
          <div className="lg:col-span-5 bg-brand-navy text-white rounded-2xl p-8 border border-white/5 relative overflow-hidden shadow-xl font-sans">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl pointer-events-none" />
            <h3 className="text-lg font-black tracking-tight font-heading mb-6 border-b border-white/10 pb-4">
              The Cornett Comfort Standard
            </h3>
            <ul className="space-y-5">
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">100% Flat-Rate Upfront Pricing</p>
                  <p className="text-[11px] text-white/60 mt-1 leading-normal">Know the exact repair costs before any tool is taken out. Zero hidden fees ever.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Licensed, Bonded &amp; Insured</p>
                  <p className="text-[11px] text-white/60 mt-1 leading-normal">Continuous professional training guarantees that complex HVAC problems are resolved safely.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Pasadena Native Dedication</p>
                  <p className="text-[11px] text-white/60 mt-1 leading-normal">We treat your home with the care, cleanliness, and courtesy we would show our own.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Details */}
          <div className="lg:col-span-7 space-y-6 font-sans">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Why Pasadena Chooses Cornett</span>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
              Indoor Climate Care Backed by Trust &amp; Integrity
            </h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-sans">
              Maryland climates demand robust, technical climate management. When heavy summer humidity or sub-zero winter winds arrive, your heating and cooling equipment has to run at peak capacity. We specialize in building long-term relationships with homeowners across Pasadena and Anne Arundel County based on transparent diagnostic consultations, pristine installs, and immediate dispatch times.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l-4 border-brand-orange pl-3 space-y-1">
                <span className="text-2xl font-black text-brand-navy leading-none">45-90 Min</span>
                <p className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-wider">Emergency Dispatch Target</p>
              </div>
              <div className="border-l-4 border-brand-blue pl-3 space-y-1">
                <span className="text-2xl font-black text-brand-navy leading-none">4.9★</span>
                <p className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-wider">Google Customer Choice</p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Mid-Page Conversion Strip */}
        <CTASection />

        {/* 7. Testimonials Carousel / Grid */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 font-sans">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Local Social Proof</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
              Highly Rated by Your Pasadena Neighbors
            </h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed">
              Read real-life testimonials from property owners in Pasadena, Severna Park, and Glen Burnie who experienced our local HVAC care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {homeReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div className="text-center pt-2 font-sans">
            <div className="inline-flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-full border border-slate-100 shadow-sm text-[11px] font-semibold text-brand-navy">
              <span className="text-amber-500 flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </span>
              <span>4.9 Customer Rating based on 145+ verified Google reviews</span>
            </div>
          </div>
        </section>

        {/* 8. Service Area Map Section */}
        <MapSection />

        {/* 9. Contact / Estimation Request */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch my-6">
          {/* Contact Details Column */}
          <div className="lg:col-span-6 bg-brand-navy text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-xl relative overflow-hidden font-sans">
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Get In Touch</span>
                <h2 className="text-3xl font-black font-heading tracking-tight leading-tight">
                  Schedule Your System Assessment
                </h2>
              </div>
              
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans font-medium">
                Have questions about federal energy-efficiency tax credits under the Inflation Reduction Act, need an annual safety tune-up, or want a free estimate on system installations? Our friendly Pasadena team is standing by to help.
              </p>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-center gap-3">
                  <Clock className="w-4.5 h-4.5 text-brand-orange shrink-0" />
                  <span>Office: Mon - Fri: 8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex items-center gap-3 text-brand-orange font-bold">
                  <Flame className="w-4.5 h-4.5 shrink-0 animate-pulse" />
                  <span>Emergency Dispatchers: Active 24/7/365</span>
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

          {/* Form Column */}
          <div className="lg:col-span-6 flex items-stretch">
            <ContactForm />
          </div>
        </section>

      </div>
    </div>
  );
}
