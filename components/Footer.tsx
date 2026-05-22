'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Award, Star } from 'lucide-react';
import { servicesData } from '@/lib/data/services';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t-4 border-brand-orange">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand Info & Trust badges */}
          <div className="space-y-5">
            <div>
              <Link href="/" className="inline-block">
                <span className="text-2xl font-black tracking-tight text-white font-heading">
                  CORNETT <span className="text-brand-orange">HVAC</span>
                </span>
              </Link>
              <p className="mt-3 text-sm text-white/70 leading-relaxed font-sans">
                Pasadena’s trusted heating, cooling, and air quality experts. Delivering fast response times, high technical expertise, and outstanding comfort solutions for year-round reliability in Anne Arundel County.
              </p>
            </div>

            {/* Badges & Trust signals */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs text-white/80 bg-white/5 p-2.5 rounded border border-white/10">
                <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Licensed, Bonded &amp; Insured</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/80 bg-white/5 p-2.5 rounded border border-white/10">
                <Award className="w-4 h-4 text-brand-blue shrink-0" />
                <span>EPA Certified &amp; NATE Trained Crew</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/80 bg-white/5 p-2.5 rounded border border-white/10">
                <div className="flex text-amber-400 gap-0.5 shrink-0">
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
                <span>4.9★ Google Rated (145+ Reviews)</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-base font-extrabold uppercase tracking-wider text-white border-b border-white/10 pb-3 font-heading">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70 font-sans">
              <li>
                <Link href="/" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all">
                  Our HVAC Services
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/service-area" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all">
                  Service Area
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: HVAC Services */}
          <div>
            <h3 className="text-base font-extrabold uppercase tracking-wider text-white border-b border-white/10 pb-3 font-heading">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70 font-sans">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-brand-orange hover:translate-x-1 inline-block transition-all"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-brand-orange font-semibold hover:underline inline-block transition-all"
                >
                  View All Services ({servicesData.length}) →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Operations */}
          <div className="space-y-4">
            <h3 className="text-base font-extrabold uppercase tracking-wider text-white border-b border-white/10 pb-3 font-heading">
              Get In Touch
            </h3>
            <ul className="space-y-3.5 text-sm text-white/70 font-sans">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <span>
                  104 Ritchie Hwy
                  <br />
                  Pasadena, MD 21122
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                <a href="tel:4108017771" className="font-bold text-white hover:text-brand-orange transition-colors">
                  (410) 801-7771
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-brand-orange shrink-0" />
                <a href="mailto:service@cornetthvac.com" className="hover:text-brand-orange transition-colors">
                  service@cornetthvac.com
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/90 mb-2 flex items-center gap-1.5 font-heading">
                <Clock className="w-4 h-4 text-brand-blue" />
                Office Hours
              </h4>
              <div className="text-xs text-white/60 space-y-1 font-sans">
                <div className="flex justify-between">
                  <span>Mon - Fri:</span>
                  <span>8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between text-brand-orange font-bold">
                  <span>Emergency Dispatch:</span>
                  <span>24 Hours / 7 Days</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center md:flex md:justify-between md:items-center text-xs text-white/50 font-sans">
          <p>© {currentYear} Cornett Heating &amp; Cooling. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex justify-center space-x-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
