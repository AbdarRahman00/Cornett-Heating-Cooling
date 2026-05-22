'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Calendar } from 'lucide-react';

export default function MobileCTABar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-60 bg-brand-navy border-t border-white/10 grid grid-cols-2 shadow-2xl font-sans">
      <button
        type="button"
        onClick={() => (window.location.href = 'tel:4108017771')}
        className="flex items-center justify-center gap-2 py-4 bg-brand-orange text-white font-extrabold text-xs text-center hover:bg-brand-orange/95 active:scale-95 transition-all"
      >
        <Phone className="w-4 h-4 text-white animate-bounce shrink-0" />
        <span>Call Dispatch</span>
      </button>
      <Link
        href="/contact"
        className="flex items-center justify-center gap-2 py-4 bg-brand-navy text-white font-extrabold text-xs text-center border-l border-white/5 hover:bg-white/5 active:scale-95 transition-all"
      >
        <Calendar className="w-4 h-4 text-brand-blue shrink-0" />
        <span>Book Online</span>
      </Link>
    </div>
  );
}
