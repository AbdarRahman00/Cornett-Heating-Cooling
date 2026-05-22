'use client';

import React from 'react';
import { Star, CheckCircle, Shield } from 'lucide-react';
import { GoogleReview } from '@/lib/data/reviews';

interface ReviewCardProps {
  review: GoogleReview;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-slate-200 transition-all relative overflow-hidden">
      {/* Decorative Star Accent Overlay */}
      <div className="absolute -top-6 -right-6 w-16 h-16 bg-brand-blue/5 rounded-full blur-lg pointer-events-none" />

      <div className="space-y-4">
        {/* Star Rating Header */}
        <div className="flex items-center justify-between">
          <div className="flex text-amber-500 gap-0.5">
            {[...Array(review.rating)].map((_, i) => (
              <Star key={i} className="w-4.5 h-4.5 fill-current" />
            ))}
          </div>
          <span className="text-[10px] text-brand-charcoal/40 font-semibold">{review.date}</span>
        </div>

        {/* Customer Text */}
        <p className="text-xs text-brand-charcoal/80 leading-relaxed font-sans italic">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Reviewer Details Footer */}
      <div className="pt-5 mt-5 border-t border-slate-50 flex items-center justify-between">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1">
            <span className="text-xs font-extrabold text-brand-navy leading-none">{review.author}</span>
            <CheckCircle className="w-3.5 h-3.5 text-brand-blue shrink-0" />
          </div>
          <p className="text-[10px] text-brand-charcoal/50 font-medium">{review.location}</p>
        </div>

        {/* Tag indicating service */}
        <div className="flex items-center gap-1 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-md text-[9px] text-brand-navy font-bold">
          <Shield className="w-2.5 h-2.5 text-brand-orange" />
          <span>{review.service}</span>
        </div>
      </div>
    </div>
  );
}
