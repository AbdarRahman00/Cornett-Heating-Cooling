'use client';

import React from 'react';
import { Compass, CheckCircle, Truck, MapPin } from 'lucide-react';

export default function MapSection() {
  const communities = [
    'Pasadena (Primary Area)',
    'Glen Burnie',
    'Severna Park',
    'Arnold',
    'Gibson Island',
    'Riviera Beach',
    'Lake Shore',
    'Chelsea & Millersville'
  ];

  return (
    <section className="bg-slate-50 rounded-2xl p-8 sm:p-12 border border-slate-100 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Column: Details */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-xs font-bold text-brand-blue uppercase tracking-wider font-sans">
            <Compass className="w-3.5 h-3.5" />
            Service Area Coverage
          </div>
          
          <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
            Proudly Serving Pasadena, MD &amp; Anne Arundel County
          </h2>
          
          <p className="text-sm text-brand-charcoal/80 leading-relaxed font-sans">
            Cornett Heating &amp; Cooling provides rapid, premium residential heating, cooling, and air quality maintenance and installs to homeowners throughout Pasadena and surrounding communities. Being based right here in Pasadena, we understand the local climate demands and are never more than a few minutes away.
          </p>

          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy/60 font-heading">Communities We Serve:</h3>
            <div className="grid grid-cols-2 gap-3.5 text-sm text-brand-navy font-semibold font-sans">
              {communities.map((city, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-orange shrink-0" />
                  <span>{city}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-white rounded-xl border border-slate-100 flex gap-3.5 mt-6 shadow-sm">
            <div className="bg-brand-orange/10 p-2.5 rounded-lg h-fit text-brand-orange">
              <Truck className="w-5 h-5" />
            </div>
            <div className="font-sans">
              <h4 className="text-sm font-bold text-brand-navy">Local Fast Dispatch Guarantee</h4>
              <p className="text-xs text-brand-charcoal/70 leading-relaxed mt-0.5">
                Our technicians live right in Anne Arundel County and run GPS-tracked, fully-stocked vehicles to ensure same-day heating and AC repairs.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Google Maps Embed Frame */}
        <div className="lg:col-span-6 w-full h-[360px] rounded-2xl overflow-hidden border border-slate-200 shadow-md relative bg-slate-100">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3096.384218320499!2d-76.5701889!3d39.1102123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7ffd144e5cb4d%3A0x67303c7349915e6b!2s104%20Ritchie%20Hwy%2C%20Pasadena%2C%20MD%2021122!5e0!3m2!1sen!2sus!4v1716382000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
            title="Cornett Heating &amp; Cooling location map"
          ></iframe>
          
          {/* Subtle floating overlay address bar */}
          <div className="absolute bottom-4 left-4 right-4 bg-brand-navy text-white p-3 rounded-lg flex items-center justify-between shadow-lg border border-white/5 backdrop-blur-md bg-opacity-95 font-sans">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0 animate-bounce" />
              <div className="text-[11px]">
                <p className="font-bold leading-none text-white">Cornett HQ</p>
                <p className="text-white/60 mt-0.5 font-medium leading-none">104 Ritchie Hwy, Pasadena, MD</p>
              </div>
            </div>
            <a
              href="tel:4108017771"
              className="text-[10px] font-bold text-brand-orange uppercase hover:underline shrink-0"
            >
              Call HQ
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
