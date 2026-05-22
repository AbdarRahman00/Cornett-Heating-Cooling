'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { ServiceFAQ } from '@/lib/data/services';

interface FAQAccordionProps {
  faqs: ServiceFAQ[];
  faqHeadline: string;
}

export default function FAQAccordion({ faqs, faqHeadline }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="text-center space-y-2 mb-8">
        <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">Frequently Asked</span>
        <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight font-heading">
          {faqHeadline}
        </h2>
      </div>

      <div className="space-y-3.5">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm transition-all"
            >
              <button
                type="button"
                onClick={() => toggleAccordion(index)}
                className="flex items-center justify-between w-full p-5 text-left font-bold text-brand-navy hover:bg-slate-50 transition-colors focus:outline-none"
              >
                <span className="flex items-center gap-3 text-sm sm:text-base">
                  <HelpCircle className="w-5 h-5 text-brand-blue shrink-0" />
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-brand-charcoal/40 transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-brand-orange' : ''
                  }`}
                />
              </button>

              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? 'max-h-[500px] border-t border-slate-100' : 'max-h-0'
                }`}
              >
                <div className="p-5 text-xs text-brand-charcoal/80 leading-relaxed font-sans bg-slate-50/50">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
