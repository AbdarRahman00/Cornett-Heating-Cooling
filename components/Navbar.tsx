'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown, Calendar, ShieldCheck, Star } from 'lucide-react';
import { servicesData } from '@/lib/data/services';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when page changes
  useEffect(() => {
    setIsOpen(false);
    setIsServicesDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Service Area', href: '/service-area' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 w-full ${
        isScrolled
          ? 'bg-brand-navy/95 backdrop-blur-md shadow-md py-3 border-b border-white/5'
          : 'bg-brand-navy py-4 border-b border-white/10'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0 min-w-0">
            <Link href="/" className="flex flex-col">
              <span className="text-lg sm:text-2xl font-black tracking-tight text-white font-heading leading-none whitespace-nowrap">
                CORNETT <span className="text-brand-orange">HVAC</span>
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-widest text-brand-blue font-bold font-sans mt-0.5">
                Heating &amp; Cooling
              </span>
            </Link>
            <div className="hidden sm:flex items-center gap-1.5 mt-1 text-[10px] text-white/60">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span>Licensed &amp; Insured</span>
              <span className="text-white/30">•</span>
              <div className="flex items-center text-amber-400 gap-0.5">
                <Star className="w-3 h-3 fill-current" />
                <span className="font-bold text-white">4.9 Google Rating</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            <Link
              href="/"
              className={`text-sm font-semibold transition-colors ${
                pathname === '/' ? 'text-brand-orange' : 'text-white/90 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`text-sm font-semibold transition-colors ${
                pathname === '/about' ? 'text-brand-orange' : 'text-white/90 hover:text-white'
              }`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                onMouseEnter={() => setIsServicesDropdownOpen(true)}
                className={`flex items-center gap-1 text-sm font-semibold transition-colors focus:outline-none ${
                  pathname.startsWith('/services') ? 'text-brand-orange' : 'text-white/90 hover:text-white'
                }`}
              >
                Services
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {isServicesDropdownOpen && (
                <div
                  onMouseLeave={() => setIsServicesDropdownOpen(false)}
                  className="absolute left-0 w-[580px] mt-2 origin-top-left bg-white rounded-lg shadow-xl ring-1 ring-black/5 focus:outline-none z-50 p-4 border border-slate-200"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-navy/60 px-3 py-2 border-b border-slate-100 mb-2">
                    Professional Comfort Solutions
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 max-h-[450px] overflow-y-auto scrollbar-hide">
                    {servicesData.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="flex flex-col px-3 py-2 rounded-md hover:bg-slate-50 transition-colors group"
                      >
                        <span className="text-xs font-extrabold text-brand-navy group-hover:text-brand-orange transition-colors leading-snug">
                          {service.name}
                        </span>
                        <span className="text-[10px] text-brand-charcoal/70 line-clamp-2 mt-0.5 leading-relaxed">
                          {service.shortDescription}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="bg-slate-50 px-3 py-3 mt-3 rounded border-t border-slate-100 flex justify-between items-center text-xs">
                    <span className="font-semibold text-brand-navy">Need urgent emergency diagnostics?</span>
                    <Link href="/services/emergency-hvac-services" className="text-brand-orange font-extrabold hover:underline flex items-center gap-1">
                      24/7 Rapid Dispatch →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/reviews"
              className={`text-sm font-semibold transition-colors ${
                pathname === '/reviews' ? 'text-brand-orange' : 'text-white/90 hover:text-white'
              }`}
            >
              Reviews
            </Link>
            <Link
              href="/service-area"
              className={`text-sm font-semibold transition-colors ${
                pathname === '/service-area' ? 'text-brand-orange' : 'text-white/90 hover:text-white'
              }`}
            >
              Service Area
            </Link>
            <Link
              href="/contact"
              className={`text-sm font-semibold transition-colors ${
                pathname === '/contact' ? 'text-brand-orange' : 'text-white/90 hover:text-white'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-5">
            <a
              href="tel:4108017771"
              className="flex items-center gap-2 group text-left"
            >
              <div className="bg-brand-orange/20 p-2.5 rounded-full border border-brand-orange/30 group-hover:bg-brand-orange/30 transition-colors">
                <Phone className="w-4 h-4 text-brand-orange animate-bounce" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-white/50 tracking-wider font-semibold uppercase leading-none">Emergency Call 24/7</span>
                <span className="text-sm font-black text-white font-heading mt-0.5 group-hover:text-brand-orange transition-colors">(410) 801-7771</span>
              </div>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-extrabold rounded-md bg-brand-orange hover:bg-brand-orange/90 text-white transition-all shadow-md hover:scale-[1.02] focus:outline-none"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Online
            </Link>
          </div>

          {/* Mobile Hamburguer Menu Button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={(e) => { e.preventDefault(); setIsOpen(!isOpen); }}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-brand-orange focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* Dark Backdrop Overlay */}
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

        <div className="fixed top-0 right-0 w-80 max-w-full h-full bg-brand-navy shadow-2xl p-6 overflow-y-auto flex flex-col justify-between border-l border-white/5">
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <div className="flex flex-col">
                <span className="text-xl font-black text-white font-heading">
                  CORNETT <span className="text-brand-orange">HVAC</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-brand-blue font-bold font-sans mt-0.5">
                  Heating & Cooling
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-md text-white hover:text-brand-orange focus:outline-none"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="mt-8 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block py-2 text-base font-semibold border-b border-white/5 ${
                    pathname === link.href ? 'text-brand-orange' : 'text-white/90 hover:text-white'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobile Services Accordion Dropdown */}
              <div>
                <button
                  onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                  className="flex items-center justify-between w-full py-2 text-base font-semibold border-b border-white/5 text-white/90 focus:outline-none"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isServicesDropdownOpen && (
                  <div className="pl-4 mt-2 space-y-2 border-l border-brand-orange max-h-[220px] overflow-y-auto scrollbar-hide">
                    {servicesData.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block py-1 text-sm text-white/80 hover:text-brand-orange transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          </div>

          <div className="mt-auto space-y-4 pt-6 border-t border-white/10">
            <a
              href="tel:4108017771"
              className="flex items-center justify-center gap-3 w-full py-3.5 rounded-md bg-brand-orange hover:bg-brand-orange/90 text-white font-bold transition-all shadow-md"
            >
              <Phone className="w-4 h-4 text-white animate-bounce" />
              Call (410) 801-7771
            </a>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-md bg-brand-navy border border-white/20 hover:bg-white/5 text-white font-bold transition-all shadow-md"
              onClick={() => setIsOpen(false)}
            >
              <Calendar className="w-4 h-4 text-brand-blue" />
              Book Service Online
            </Link>
            <div className="text-center text-[10px] text-white/50 pt-2 font-medium">
              📍 Pasadena, MD & Surroundings Towns • 24/7 On-Call
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
