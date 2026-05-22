import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { servicesData, HVACServiceData } from '@/lib/data/services';
import FAQAccordion from '@/components/FAQAccordion';
import ContactForm from '@/components/ContactForm';
import { Phone, CheckCircle2, ChevronRight, Clock, Award, ShieldAlert, ThermometerSun, ShieldCheck } from 'lucide-react';
import { Metadata } from 'next';

type RouteParams = Promise<{ slug: string }>;

// Mapping high-quality background images to service slugs
const serviceHeroImages: Record<string, string> = {
  'ac-repair': 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1600',
  'ac-installation': 'https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=1600',
  'heating-repair': 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=1600',
  'furnace-installation': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1600',
  'hvac-maintenance': 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=1600',
  'duct-cleaning': 'https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&q=80&w=1600',
  'indoor-air-quality': 'https://images.unsplash.com/photo-1527330263443-ec9164598b27?auto=format&fit=crop&q=80&w=1600',
  'emergency-hvac-services': 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=1600',
};

// Generate static routes for all services at build time
export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

// Generate highly-targeted local SEO metadata for each service
export async function generateMetadata({ params }: { params: RouteParams }): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.name} | Pasadena MD | Cornett Heating & Cooling`,
    description: `${service.shortDescription} Upfront flat-rate pricing, certified techs, same-day repairs. Call (410) 801-7771 today.`,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: `${service.name} | Pasadena MD`,
      description: service.shortDescription,
      url: `https://cornetthvac.com/services/${slug}`,
    },
  };
}

export default async function ServicePage({ params }: { params: RouteParams }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const bgImage = serviceHeroImages[service.slug] || 'https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=1600';

  // Inject specific Service structured data for local rankings
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': service.name,
    'description': service.shortDescription,
    'provider': {
      '@type': 'HVACBusiness',
      'name': 'Cornett Heating & Cooling',
      'telephone': '(410) 801-7771',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '104 Ritchie Hwy',
        'addressLocality': 'Pasadena',
        'addressRegion': 'MD',
        'postalCode': '21122',
        'addressCountry': 'US',
      },
    },
    'areaServed': [
      { '@type': 'AdministrativeArea', 'name': 'Pasadena, MD' },
      { '@type': 'AdministrativeArea', 'name': 'Glen Burnie, MD' },
      { '@type': 'AdministrativeArea', 'name': 'Severna Park, MD' },
      { '@type': 'AdministrativeArea', 'name': 'Gibson Island, MD' },
      { '@type': 'AdministrativeArea', 'name': 'Lake Shore, MD' },
    ],
  };

  return (
    <div className="w-full pb-20 font-sans">
      {/* Inject specific service schema in the body/head */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* 1. Dynamic Hero Section featuring exact custom backgrounds & gradient overlay */}
      <section className="relative bg-brand-navy text-white py-24 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 pointer-events-none transition-transform duration-500 hover:scale-105"
          style={{ backgroundImage: `url('${bgImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/60 z-1" />

        {/* 1400px constrained container */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold text-brand-blue uppercase tracking-wider">
            <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <Link href="/services" className="hover:text-brand-orange transition-colors">Services</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-white/60">{service.name}</span>
          </div>

          <div className="space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3.5 py-1.5 rounded-full border border-brand-orange/20 w-fit block">
              Pasadena Comfort Specialists
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight max-w-4xl leading-tight text-white">
              {service.heroHeadline}
            </h1>
            <p className="text-xs sm:text-sm text-white/80 max-w-2xl leading-relaxed">
              {service.heroSubheadline}
            </p>
          </div>

          {/* Quick CTA */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="tel:4108017771"
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-orange hover:bg-brand-orange/95 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95 w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>Call (410) 801-7771</span>
            </a>
            <Link
              href="/contact"
              className="flex items-center justify-center px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl border border-white/10 transition-all active:scale-95 w-full sm:w-auto"
            >
              <span>Schedule Estimate</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Structured Detail Sections bounded to 1400px container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mt-16 font-sans">
        
        {/* Problem & Solution block */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Problem */}
          <div className="lg:col-span-6 bg-white border border-slate-100 rounded-2xl p-8 sm:p-10 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="bg-brand-orange/10 p-3 rounded-lg border border-brand-orange/20 w-fit">
                <ShieldAlert className="w-6 h-6 text-brand-orange" />
              </div>
              <h3 className="text-xl font-extrabold text-brand-navy tracking-tight font-heading leading-tight">
                {service.problemHeadline}
              </h3>
              <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed">
                {service.problemText}
              </p>
            </div>
            <div className="border-t border-slate-50 pt-6 mt-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
              <span className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-widest">HVAC Risk Warning</span>
            </div>
          </div>

          {/* Solution */}
          <div className="lg:col-span-6 bg-brand-navy text-white rounded-2xl p-8 sm:p-10 border border-white/5 shadow-md flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-4">
              <div className="bg-brand-blue/20 p-3 rounded-lg border border-brand-blue/30 w-fit">
                <ThermometerSun className="w-6 h-6 text-brand-blue animate-pulse" />
              </div>
              <h3 className="text-xl font-extrabold text-white tracking-tight font-heading leading-tight">
                {service.solutionHeadline}
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                {service.solutionText}
              </p>
            </div>
            <div className="border-t border-white/10 pt-6 mt-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-blue" />
              <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Professional Remedy</span>
            </div>
          </div>
        </section>

        {/* Benefits Breakdown Grid */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Key Advantages</span>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight font-heading">
              {service.benefitsHeadline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.benefits.map((benefit, idx) => (
              <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-3 hover:shadow-md transition-shadow relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-brand-navy rounded-t-2xl" />
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5.5 h-5.5 text-brand-orange shrink-0" />
                  <h4 className="text-sm font-extrabold text-brand-navy uppercase tracking-wider">{benefit.title}</h4>
                </div>
                <p className="text-xs text-brand-charcoal/70 leading-relaxed font-medium">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Process Plan Steps */}
        <section className="bg-slate-50 border border-slate-100 rounded-2xl p-8 sm:p-12 shadow-sm space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Step-By-Step Workflow</span>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight font-heading">
              {service.processHeadline}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step) => (
              <div key={step.step} className="space-y-3 relative group">
                <span className="text-5xl font-black text-brand-blue/15 group-hover:text-brand-blue/35 transition-colors leading-none">
                  {String(step.step).padStart(2, '0')}
                </span>
                <h4 className="text-xs font-black text-brand-navy uppercase tracking-wider">{step.title}</h4>
                <p className="text-[11px] text-brand-charcoal/70 leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Localized SEO section text */}
        <section className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6">
          <div className="bg-brand-navy/5 p-4 rounded-full border border-slate-100 shrink-0">
            <Award className="w-8 h-8 text-brand-navy" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-extrabold text-brand-navy uppercase tracking-wider">Local Maryland Target Area</h4>
            <p className="text-xs text-brand-charcoal/80 leading-relaxed">
              {service.localSeoText}
            </p>
          </div>
        </section>

        {/* Dynamic Accordion FAQs */}
        <section className="pt-4">
          <FAQAccordion faqs={service.faqs} faqHeadline={service.faqHeadline} />
        </section>

        {/* Contact/Estimate Lead Form block */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Dispatch Panel */}
          <div className="lg:col-span-6 bg-brand-navy text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Instant Dispatch</span>
                <h2 className="text-3xl font-black font-heading tracking-tight leading-tight">
                  Request Emergency Service or Get a Quote
                </h2>
              </div>
              
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-medium">
                Our technicians are stationed throughout Pasadena ready to resolve your HVAC comfort needs. We utilize upfront flat-rate rates and fully-stocked trucks so you enjoy 100% security.
              </p>

              <div className="space-y-3.5 text-xs sm:text-sm pt-2">
                <div className="flex items-center gap-3">
                  <Clock className="w-4.5 h-4.5 text-brand-orange shrink-0" />
                  <span>General Support: Mon - Fri: 8 AM - 5 PM</span>
                </div>
                <div className="flex items-center gap-3 text-brand-orange font-bold">
                  <ShieldAlert className="w-4.5 h-4.5 shrink-0 animate-pulse" />
                  <span>Emergency Crew: 24/7/365 On Call</span>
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

          {/* Form */}
          <div className="lg:col-span-6 flex items-stretch">
            <ContactForm />
          </div>
        </section>

      </div>
    </div>
  );
}
