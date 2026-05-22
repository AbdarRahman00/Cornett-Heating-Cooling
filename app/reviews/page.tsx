'use client';

import React, { useState } from 'react';
import { reviewsData, GoogleReview } from '@/lib/data/reviews';
import ReviewCard from '@/components/ReviewCard';
import { Star, MessageSquare, PlusCircle, CheckCircle, Phone, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function ReviewsPage() {
  const [selectedTown, setSelectedTown] = useState<string>('All');

  // Dynamically extract unique towns from reviews to offer filters
  const towns = ['All', ...Array.from(new Set(reviewsData.map((r) => r.location.split(',')[0].trim())))];

  const filteredReviews = selectedTown === 'All' 
    ? reviewsData 
    : reviewsData.filter((r) => r.location.startsWith(selectedTown));

  return (
    <div className="w-full pb-20 font-sans">
      {/* Visual Header Banner */}
      <section className="relative bg-brand-navy text-white py-20 overflow-hidden">
        {/* Background Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1600')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/60 z-1" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-brand-blue">Customer Testimonials</span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight max-w-3xl leading-tight">
            Pasadena’s Choice for Reliable HVAC Care
          </h1>
          <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            Read verified reviews from local Anne Arundel County families who experienced our rapid emergency repairs, premium upgrades, and safety diagnostics.
          </p>
        </div>
      </section>

      {/* Main Content (max-w-[1400px]) */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 mt-16">
        
        {/* 1. Review Summary Dashboard Cards */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Average Rating Block */}
          <div className="md:col-span-4 bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm text-center flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-charcoal/50 uppercase tracking-widest block">Average Rating</span>
              <span className="text-5xl sm:text-6xl font-black text-brand-navy block leading-none">4.9</span>
              <div className="flex justify-center text-amber-500 gap-1 py-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-xs text-brand-charcoal/70 leading-normal">
                Based on over 145+ verified customer reviews across Pasadena and nearby towns.
              </p>
            </div>
            <div className="border-t border-slate-50 pt-4 mt-6">
              <span className="text-[10px] font-bold text-brand-blue uppercase tracking-widest">Google Guaranteed Business</span>
            </div>
          </div>

          {/* Differentiator Benefits List */}
          <div className="md:col-span-8 bg-brand-navy text-white rounded-2xl p-6 sm:p-8 shadow-md flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-brand-orange uppercase tracking-wider block">The Cornett Trust Standard</span>
                <h3 className="text-lg font-black tracking-tight font-heading uppercase">Why Pasadena Neighbors Leave 5 Stars</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex gap-2.5">
                  <span className="text-brand-orange font-bold mt-0.5">✓</span>
                  <div>
                    <h4 className="text-xs font-extrabold uppercase text-white">No-Surprises Pricing</h4>
                    <p className="text-[10px] text-white/50 leading-normal">Upfront flat rates mean you approve quotes before work.</p>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <span className="text-brand-orange font-bold mt-0.5">✓</span>
                  <div>
                    <h4 className="text-xs font-extrabold uppercase text-white">Rapid Same-Day Response</h4>
                    <p className="text-[10px] text-white/50 leading-normal">On-call diagnostic vehicles carry stocked parts for instant fixes.</p>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <span className="text-brand-orange font-bold mt-0.5">✓</span>
                  <div>
                    <h4 className="text-xs font-extrabold uppercase text-white">Polite, Clean Installers</h4>
                    <p className="text-[10px] text-white/50 leading-normal">We lay mats, wear shoe protectors, and clean the work area thoroughly.</p>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <span className="text-brand-orange font-bold mt-0.5">✓</span>
                  <div>
                    <h4 className="text-xs font-extrabold uppercase text-white">Continuous Post-Audits</h4>
                    <p className="text-[10px] text-white/50 leading-normal">We measure static pressures and load rates to verify efficiency.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 mt-6">
              <span className="text-[10px] text-white/60 font-medium">Verified Local Anne Arundel County contractor</span>
            </div>
          </div>

        </section>

        {/* 2. Interactive City Filters */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <MapPin className="w-5 h-5 text-brand-blue shrink-0" />
            <h3 className="text-xs font-black text-brand-navy uppercase tracking-widest">Filter Reviews By Maryland Locality</h3>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {towns.map((town) => {
              const isActive = selectedTown === town;
              return (
                <button
                  key={town}
                  type="button"
                  onClick={() => setSelectedTown(town)}
                  className={`px-4.5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider border transition-all active:scale-95 ${
                    isActive
                      ? 'bg-brand-navy text-white border-brand-navy shadow-sm'
                      : 'bg-white text-brand-charcoal/70 border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  {town === 'All' ? 'View All Towns' : `${town}, MD`}
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Filtered Testimonials Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {filteredReviews.length > 0 ? (
            filteredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))
          ) : (
            <div className="col-span-full bg-white border border-slate-100 rounded-2xl p-10 text-center space-y-2">
              <p className="text-sm text-brand-charcoal/50">No reviews found matching the selected filter.</p>
              <button
                type="button"
                onClick={() => setSelectedTown('All')}
                className="text-xs font-bold text-brand-orange hover:underline"
              >
                Reset Filter
              </button>
            </div>
          )}
        </section>

        {/* 4. Service Lead Callout Box */}
        <section className="bg-brand-navy text-white rounded-2xl p-8 sm:p-10 border border-white/5 relative overflow-hidden shadow-xl text-center md:text-left">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy to-brand-navy/80 z-1" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest">Join our 5-star community</span>
              <h3 className="text-2xl sm:text-3xl font-black font-heading tracking-tight leading-tight">
                Ready to Experience The Cornett Standard Yourself?
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-xl">
                Get same-day diagnostics, honest service recommendations, and fully compliant local labor guarantees for your home comfort.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full md:w-auto font-sans">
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
