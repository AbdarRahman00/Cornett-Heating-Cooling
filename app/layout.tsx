import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LocalSchema from '@/components/LocalSchema';
import MobileCTABar from '@/components/MobileCTABar';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Cornett Heating & Cooling | HVAC Repair Pasadena MD',
    template: '%s | Cornett Heating & Cooling',
  },
  description:
    'Pasadena MD’s trusted, fast-response, and 5-star rated HVAC specialists. Expert furnace repair, AC installations, heat pumps, and duct cleaning. Emergency service available!',
  keywords: [
    'HVAC repair Pasadena MD',
    'AC repair Pasadena Maryland',
    'furnace repair near me',
    'heating and cooling Pasadena MD',
    'emergency HVAC service Maryland',
    'AC installation Pasadena MD',
  ],
  metadataBase: new URL('https://cornetthvac.com/'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Cornett Heating & Cooling | HVAC Repair Pasadena MD',
    description:
      'Pasadena MD’s trusted, fast-response, and 5-star rated HVAC specialists. Expert furnace repair, AC installations, and maintenance.',
    url: 'https://cornetthvac.com/',
    siteName: 'Cornett Heating & Cooling',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} h-full antialiased scroll-smooth overflow-x-hidden`}>
      <head>
        <LocalSchema />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-brand-charcoal overflow-x-hidden pb-[60px] lg:pb-0">
        <Navbar />
        
        {/* Full-width layout main wrapper */}
        <main className="flex-grow w-full">
          {children}
        </main>
        
        <Footer />

        <MobileCTABar />
      </body>
    </html>
  );
}
