export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface HVACServiceData {
  slug: string;
  name: string;
  shortDescription: string;
  iconName: 'Flame' | 'Wind' | 'Wrench' | 'ShieldAlert' | 'Cpu' | 'Activity' | 'Compass' | 'Gauge' | 'Zap';
  heroHeadline: string;
  heroSubheadline: string;
  problemHeadline: string;
  problemText: string;
  solutionHeadline: string;
  solutionText: string;
  benefitsHeadline: string;
  benefits: ServiceBenefit[];
  processHeadline: string;
  process: ServiceProcessStep[];
  faqHeadline: string;
  faqs: ServiceFAQ[];
  localSeoText: string;
}

export const servicesData: HVACServiceData[] = [
  {
    slug: 'ac-repair',
    name: 'Air Conditioning Repair',
    shortDescription: 'Beat the Maryland humidity with rapid, same-day air conditioning diagnostics and emergency AC repairs.',
    iconName: 'Wind',
    heroHeadline: 'Fast, Same-Day AC Repair in Pasadena, MD',
    heroSubheadline: 'Restoring cool comfort to your Anne Arundel County home quickly and reliably.',
    problemHeadline: 'Struggling with a warm, humid home in the peak of summer?',
    problemText: 'Maryland summers bring severe humidity and soaring temperatures. When your air conditioner stops blowing cold air, starts making loud squealing noises, or experiences frequent system shutdowns, your indoor comfort evaporates instantly, making sleep and relaxation impossible.',
    solutionHeadline: 'Professional Cooling Diagnostics & Instant Same-Day Repairs',
    solutionText: 'Our licensed technicians are trained to diagnose and fix all major central AC, heat pump, and ductless mini-split brands. We keep our fleet fully stocked with common diagnostic tools and replacement parts—including capacitors, fan motors, and contactors—to complete your cooling repair on the very first visit.',
    benefitsHeadline: 'Why Choose Cornett for AC Repair?',
    benefits: [
      { title: '24/7 Dispatch Target', description: 'We respond instantly to emergency AC issues, prioritizing families, infants, and elderly residents.' },
      { title: 'Stocked Service Vehicles', description: 'Over 90% of cooling repairs are completed during the initial visit, avoiding long component waits.' },
      { title: 'Guaranteed Craftsmanship', description: 'Every AC repair is backed by our local service warranty and upfront flat-rate pricing.' }
    ],
    processHeadline: 'Our Air Conditioning Repair Process',
    process: [
      { step: 1, title: 'Comprehensive Diagnostic', description: 'We measure compressor pressures, test electrical loads, and locate airflow blockages.' },
      { step: 2, title: 'Upfront Pricing', description: 'We present you with clear, itemized repair options prior to starting any work.' },
      { step: 3, title: 'Expert Restoration', description: 'Our certified tech installs genuine manufacturer replacement parts.' },
      { step: 4, title: 'Post-Repair Audit', description: 'We verify refrigerant charges and measure duct output temperatures to confirm system balance.' }
    ],
    faqHeadline: 'Air Conditioning Repair FAQs',
    faqs: [
      { question: 'Why is my AC running but only blowing warm air?', answer: 'This is usually caused by a dirty air filter blocking airflow, a clogged outdoor condenser fin, a failed startup capacitor, or a slow refrigerant leak. Our techs can locate and fix the root cause in minutes.' },
      { question: 'How much does an AC diagnostic call cost?', answer: 'We offer flat-rate, transparent diagnostic fees. Once we identify the problem, we give you a fixed quote for parts and labor before starting repairs.' },
      { question: 'Do you offer emergency AC service in Pasadena, MD?', answer: 'Yes! We provide on-call emergency air conditioning services 24/7/365 to handle severe cooling failures when you need us most.' }
    ],
    localSeoText: 'Cornett Heating & Cooling provides prompt, reliable AC repair across Pasadena, MD, and surrounding cities. From waterfront homes near Riviera Beach to residential areas off Ritchie Highway, we are your local cooling specialists.'
  },
  {
    slug: 'ac-installation',
    name: 'AC Installation & Replacement',
    shortDescription: 'Upgrade to high-efficiency cooling. Save money and cut electric bills with professional AC installation.',
    iconName: 'Zap',
    heroHeadline: 'Premium AC Installation & Replacement in Pasadena, MD',
    heroSubheadline: 'Upgrade your home to an energy-saving cooling system with our expert crew.',
    problemHeadline: 'Is your old air conditioner costing you a fortune in repairs?',
    problemText: 'As cooling systems age past 10 to 15 years, they lose efficiency, require frequent costly service calls, and struggle to manage humid Maryland summer afternoons. Continuing to patch up an outdated unit will only drain your budget through soaring monthly utility bills.',
    solutionHeadline: 'Ultra-High Efficiency Cooling System Upgrades',
    solutionText: 'We install premium, high-SEER central air conditioners and smart dual-fuel systems tailored to the exact layout and size of your home. A modern, energy-efficient cooling system not only delivers whisper-quiet performance and perfect humidity control but also lowers electric bills by up to 30%.',
    benefitsHeadline: 'Benefits of a New Cooling System',
    benefits: [
      { title: 'Lower Electric Bills', description: 'Modern high-SEER cooling units consume significantly less power to chill your home.' },
      { title: 'Superior Dehumidification', description: 'Advanced variable-speed compressors extract maximum humidity from your indoor air.' },
      { title: 'Comprehensive Warranties', description: 'Enjoy peace of mind with 10-year manufacturer equipment warranties and our local labor guarantee.' }
    ],
    processHeadline: 'Our Seamless AC Installation Process',
    process: [
      { step: 1, title: 'Precision Load Calculation', description: 'We measure your home’s square footage and thermal parameters to size the perfect system.' },
      { step: 2, title: 'Transparent Proposal', description: 'We provide itemized choices showing different SEER options and promo financing possibilities.' },
      { step: 3, title: 'Flawless Installation', description: 'Our certified installers mount, connect, and calibrate the indoor coil and outdoor condenser.' },
      { step: 4, title: 'System Validation', description: 'We run dynamic static pressure and airflow tests to ensure peak designed efficiency.' }
    ],
    faqHeadline: 'AC Installation & Upgrades FAQs',
    faqs: [
      { question: 'What is a SEER rating and why does it matter?', answer: 'SEER stands for Seasonal Energy Efficiency Ratio. Higher SEER numbers indicate better energy efficiency. Upgrading from a legacy 10 SEER AC to a modern 16+ SEER unit can dramatically slash your summer cooling bills.' },
      { question: 'How long does a standard AC installation take?', answer: 'Most residential air conditioning installations are completed in a single day, minimizing disruption to your household.' },
      { question: 'Do you offer financing options for new air conditioners?', answer: 'Yes! We offer flexible promotional financing options with convenient monthly payments to make upgrading your home cooling budget-friendly.' }
    ],
    localSeoText: 'Looking for professional AC installation in Pasadena, Maryland? Cornett Heating & Cooling provides expert cooling system replacements across Anne Arundel County, helping homeowners save energy and beat the summer heat.'
  },
  {
    slug: 'heating-repair',
    name: 'Heating Repair',
    shortDescription: 'Restoring warmth when temperatures plunge. Expert repair for all major furnace and heating brands.',
    iconName: 'Flame',
    heroHeadline: 'Prompt, Professional Heating Repair in Pasadena, MD',
    heroSubheadline: 'Keeping your family warm, safe, and comfortable through severe winter weather.',
    problemHeadline: 'Waking up to a freezing home during a winter cold snap?',
    problemText: 'A broken furnace isn’t just uncomfortable; during extreme freezing winter weather, it represents a genuine household hazard. Frozen pipes, shivering families, and unsafe combustion carbon monoxide leaks are major risks when your heating system malfunctions.',
    solutionHeadline: 'Fast Diagnostics and Safe Heating Restorations',
    solutionText: 'Our licensed technicians are trained to identify and repair gas furnaces, electric air handlers, heat pumps, and zoned heating systems. We prioritize safety above all else, performing carbon monoxide scans and combustion tests on every service call to keep your home warm and secure.',
    benefitsHeadline: 'The Cornett Heating Repair Guarantee',
    benefits: [
      { title: '24/7 Safety Dispatch', description: 'We prioritize heating failures during freezing winter conditions for rapid response.' },
      { title: 'Certified Safe Operation', description: 'We inspect gas values, igniters, and heat exchangers to prevent combustion hazards.' },
      { title: 'Upfront Flat-Rate Estimates', description: 'You will always approve the exact, fixed pricing before our technicians begin repairs.' }
    ],
    processHeadline: 'Our Heating Diagnostics & Repair Steps',
    process: [
      { step: 1, title: 'Electrical & Gas Inspection', description: 'We analyze safety switches, igniters, flame sensors, and electrical limits.' },
      { step: 2, title: 'Heat Exchanger Safety Audit', description: 'We visually inspect the chamber for dangerous microscopic cracks.' },
      { step: 3, title: 'Precision Component Swap', description: 'Our technician replaces the failed component with high-grade OEM parts.' },
      { step: 4, title: 'Combustion Performance Scan', description: 'We measure carbon monoxide outputs and draft pressures to confirm safe, clean operations.' }
    ],
    faqHeadline: 'Heating & Furnace Repair FAQs',
    faqs: [
      { question: 'What are the signs my furnace needs professional repair?', answer: 'Watch out for loud banging or squealing noises, cold air blowing from vents, a yellow or flickering burner flame (instead of crisp blue), or a sudden spike in monthly gas bills.' },
      { question: 'Is it dangerous to run a malfunctioning furnace?', answer: 'Yes. If a furnace has a cracked heat exchanger or blocked exhaust venting, it can leak odorless, dangerous carbon monoxide gas into your home. If your heating system smells unusual, shut it off and call us immediately.' },
      { question: 'Do you repair heat pump systems in winter?', answer: 'Yes! We repair all hybrid heat pumps and electric heating systems, including auxiliary heat coils and reversing valves.' }
    ],
    localSeoText: 'Cornett Heating & Cooling provides prompt, safe heating and furnace repairs to homeowners across Pasadena, Severna Park, Glen Burnie, and surrounding Anne Arundel County towns.'
  },
  {
    slug: 'furnace-installation',
    name: 'Furnace Installation & Replacement',
    shortDescription: 'Professional installation of high-efficiency gas and electric furnaces designed to cut heating costs.',
    iconName: 'Flame',
    heroHeadline: 'High-Efficiency Furnace Installation in Pasadena, MD',
    heroSubheadline: 'Restoring ultimate winter warmth and reliability with premium heating systems.',
    problemHeadline: 'Is your aging furnace struggling to heat your home evenly?',
    problemText: 'If your heating system is over 15 years old and requires frequent repairs just to get through the winter, it is likely running on borrowed time. Outdated furnaces lose efficiency rapidly, driving up your gas bills and leaving you at risk of a major breakdown during the coldest days of the year.',
    solutionHeadline: 'High-Efficiency Gas & Electric Furnace Replacements',
    solutionText: 'We install premium, high-efficiency gas and electric furnaces with AFUE ratings of up to 96%+. Upgrading to a modern variable-speed heating system ensures quiet, reliable heating, eliminates drafts and uneven cold spots, and cuts winter heating costs significantly.',
    benefitsHeadline: 'The Advantages of a Modern Furnace',
    benefits: [
      { title: 'Lower Gas & Electric Bills', description: 'Modern furnaces convert up to 96%+ of fuel directly to heat, cutting waste to a minimum.' },
      { title: 'Even Zoned Warmth', description: 'Variable-speed blower motors eliminate drafts, circulating warm air evenly through every room.' },
      { title: 'Whisper-Quiet Operation', description: 'Advanced insulated cabinets and silent burners operate quietly in the background.' }
    ],
    processHeadline: 'Our Detailed Heating Installation Plan',
    process: [
      { step: 1, title: 'Sizing & Load Review', description: 'We calculate your home’s heat loss to specify the optimal furnace output capacity.' },
      { step: 2, title: 'System Selection', description: 'We present clear options for single-stage, two-stage, or variable-capacity heating systems.' },
      { step: 3, title: 'Safe System Mount', description: 'Our certified installers mount the unit, connect gas and venting, and calibrate safety limits.' },
      { step: 4, title: 'Safety & Airflow Test', description: 'We perform combustion efficiency tests and measure static pressures to verify optimal operations.' }
    ],
    faqHeadline: 'Furnace Installation FAQs',
    faqs: [
      { question: 'What is an AFUE rating?', answer: 'AFUE stands for Annual Fuel Utilization Efficiency. It measures how efficiently a furnace converts fuel into heat. A 96% AFUE furnace converts 96% of the gas it consumes into usable heat, wasting only 4%.' },
      { question: 'How long does a quality furnace last?', answer: 'With regular preventative maintenance, a quality modern furnace typically lasts between 15 and 20 years.' },
      { question: 'Can I replace my AC and furnace at the same time?', answer: 'Yes! Replacing both systems together (a full system upgrade) often saves money on labor and ensures the indoor coil and outdoor condenser are perfectly matched for optimal efficiency.' }
    ],
    localSeoText: 'Cornett Heating & Cooling is Pasadena’s trusted authority for professional furnace installation. We help local families transition to safe, high-efficiency gas and electric heating systems.'
  },
  {
    slug: 'hvac-maintenance',
    name: 'HVAC Tune-Ups & Maintenance',
    shortDescription: 'Prevent sudden summer and winter breakdowns, preserve warranties, and lower utility bills.',
    iconName: 'Wrench',
    heroHeadline: 'Comprehensive HVAC Maintenance & Tune-Ups in Pasadena',
    heroSubheadline: 'Invest in preventative care to ensure year-round efficiency, safety, and comfort.',
    problemHeadline: 'Are you waiting for your heating or cooling system to fail before calling a tech?',
    problemText: 'Neglecting routine annual HVAC maintenance is the primary cause of sudden, expensive system breakdowns. Dust accumulation, clogged condensate drains, loose electrical connections, and worn fan belts force your systems to work harder, reducing efficiency and shortening equipment life.',
    solutionHeadline: 'Protect Your Investment with Our Multi-Point Maintenance',
    solutionText: 'Our seasonal multi-point tune-ups clean, adjust, and optimize your entire heating and cooling system. We thoroughly flush drain lines, clean coils, inspect electrical contacts, check refrigerant pressures, and scan heat exchangers. This comprehensive preventative care easily pays for itself by reducing energy waste and preventing costly emergency repairs.',
    benefitsHeadline: 'The Power of Preventative Care',
    benefits: [
      { title: 'Zero Unexpected Breakdowns', description: 'Identify and resolve minor component wear before they cause sudden system failures.' },
      { title: 'Lower Monthly Energy Bills', description: 'Clean coils and properly adjusted systems consume up to 15% less energy.' },
      { title: 'Valid Manufacturer Warranty', description: 'Most equipment manufacturers require professional annual service to keep warranties valid.' }
    ],
    processHeadline: 'Our Professional Maintenance Checklist',
    process: [
      { step: 1, title: 'Electrical Tuning', description: 'We measure voltages, tighten loose connections, and test startup capacitors.' },
      { step: 2, title: 'Deep Cleaning', description: 'We clear condenser coils, flush condensate lines, and inspect blower components.' },
      { step: 3, title: 'Safety Audit', description: 'We inspect gas valves, vent piping, limit switches, and heat exchangers.' },
      { step: 4, title: 'System Tune Report', description: 'We provide a detailed checklist of your HVAC system’s health and dynamic performance.' }
    ],
    faqHeadline: 'HVAC Maintenance FAQs',
    faqs: [
      { question: 'How often should my HVAC systems be serviced?', answer: 'We recommend scheduling professional maintenance twice a year: in the spring for your air conditioner, and in the autumn for your furnace.' },
      { question: 'What can I do as a homeowner to maintain my system?', answer: 'The most important step you can take is to inspect and replace your system’s air filter every 1 to 3 months to maintain healthy airflow.' },
      { question: 'Does maintenance really prevent repairs?', answer: 'Yes! Over 80% of emergency HVAC service calls are caused by a lack of basic maintenance and dirt accumulation.' }
    ],
    localSeoText: 'Cornett Heating & Cooling provides detailed preventative maintenance and tune-ups across Pasadena, Glen Burnie, Severna Park, and all surrounding areas of Anne Arundel County.'
  },
  {
    slug: 'duct-cleaning',
    name: 'Air Duct Cleaning Services',
    shortDescription: 'Remove accumulated dust, pet dander, pollen, and mold spores from your home’s ductwork.',
    iconName: 'Wrench',
    heroHeadline: 'Professional Air Duct Cleaning in Pasadena, MD',
    heroSubheadline: 'Eliminate years of dust, allergens, and debris circulating through your vents.',
    problemHeadline: 'Is your home’s ductwork blowing hidden pollutants into your living spaces?',
    problemText: 'Over time, your home’s air ducts collect thick layers of dust, pollen, pet dander, and mold spores. Every time your heating or cooling system turns on, these micro-pollutants are blown into your rooms, settling on your furniture and worsening allergies and respiratory symptoms.',
    solutionHeadline: 'Negative-Pressure Duct Cleaning for Pristine Vents',
    solutionText: 'Our powerful negative-pressure duct cleaning uses specialized vacuum systems and rotary brushes to pull accumulated debris directly out of your vents. We thoroughly clean supply registers, return vents, and main trunk lines, restoring clean, healthy airflow throughout your home.',
    benefitsHeadline: 'The Benefits of Clean Ductwork',
    benefits: [
      { title: 'Asthma & Allergy Relief', description: 'Remove the dust, pollen, and dander triggers that irritate sensitive lungs.' },
      { title: 'A cleaner home environment', description: 'Significantly reduce the amount of dust settling on furniture, floors, and countertops.' },
      { title: 'Improved System Efficiency', description: 'Removing heavy dust blockages allows your heating and cooling systems to breathe easily.' }
    ],
    processHeadline: 'Our Professional Duct Cleaning Steps',
    process: [
      { step: 1, title: 'In-Depth Visual Review', description: 'We inspect your duct lines to check for dust build-up and leaks.' },
      { step: 2, title: 'Negative Pressure Setup', description: 'We seal vents and attach a powerful HEPA-vacuum to pull debris safely away.' },
      { step: 3, title: 'High-Velocity Agitation', description: 'Rotary brushes sweep dirt and debris free from duct walls.' },
      { step: 4, title: 'Disinfecting Treat', description: 'We treat your ducts with an eco-friendly sanitizer to prevent mold.' }
    ],
    faqHeadline: 'Air Duct Cleaning FAQs',
    faqs: [
      { question: 'How often should air ducts be cleaned?', answer: 'The NADCA recommends having your air ducts professionally cleaned every 3 to 5 years, or more frequently if you have pets, heavy allergies, or have recently completed a home renovation.' },
      { question: 'How long does a duct cleaning take?', answer: 'Most standard residential duct cleaning jobs take between 3 and 5 hours, depending on the size of the home.' },
      { question: 'Will duct cleaning make my HVAC system run better?', answer: 'Yes! Removing thick layers of dust from return air vents improves system airflow, allowing your HVAC unit to operate with less resistance and lower energy draw.' }
    ],
    localSeoText: 'Cornett Heating & Cooling provides thorough air duct cleaning services to families across Pasadena, Riviera Beach, Severna Park, and surrounding Anne Arundel County towns.'
  },
  {
    slug: 'indoor-air-quality',
    name: 'Indoor Air Quality Solutions',
    shortDescription: 'Sanitize breathing air, balance humidity, and kill viruses with whole-home UV purifiers and HEPA filtration.',
    iconName: 'Activity',
    heroHeadline: 'Premium Indoor Air Quality Solutions in Pasadena, MD',
    heroSubheadline: 'Eliminate airborne viruses, bacteria, and allergens with high-tech filtration systems.',
    problemHeadline: 'Is your indoor breathing air dirtier than the air outside?',
    problemText: 'According to the EPA, indoor air can be 2 to 5 times more polluted than outdoor air. Because modern homes are tightly sealed to save energy, airborne viruses, chemical vapors, pet dander, and mold spores remain trapped inside, causing dry skin, sore throats, and allergy symptoms.',
    solutionHeadline: 'Whole-Home Air Purification and Sanitization',
    solutionText: 'We install cutting-edge whole-home indoor air quality (IAQ) solutions directly into your existing HVAC duct system. From whole-house UV air purifiers that neutralize airborne viruses and bacteria to high-HEPA media filters and whole-home humidifiers, we customize a system that keeps your family healthy.',
    benefitsHeadline: 'The Benefits of Whole-Home IAQ Systems',
    benefits: [
      { title: 'Germicidal Defense', description: 'Whole-house UV light purifiers actively destroy the DNA of airborne viruses, bacteria, and mold.' },
      { title: 'Advanced Particulate Catch', description: 'Media air filters trap microscopic allergens, dust, and pollen before they reach your rooms.' },
      { title: 'Perfect Moisture Control', description: 'Whole-house humidifiers prevent dry winter skin and throat irritation.' }
    ],
    processHeadline: 'Our Air Quality Action Plan',
    process: [
      { step: 1, title: 'IAQ Assessment', description: 'We inspect your ductwork and test indoor humidity and particulate levels.' },
      { step: 2, title: 'Customized Solution Design', description: 'We recommend a custom system combining media filters, UV purifiers, or humidifiers.' },
      { step: 3, title: 'Precision Installation', description: 'Our certified technicians mount your purification systems directly into your supply ducts.' },
      { step: 4, title: 'Calibration & Review', description: 'We test electrical operations and show you how to maintain and replace UV bulbs.' }
    ],
    faqHeadline: 'Indoor Air Quality FAQs',
    faqs: [
      { question: 'What is a whole-house UV air purifier?', answer: 'A UV air purifier is installed directly inside your HVAC supply ducting. It uses safe, ultraviolet light wavelengths to scramble the DNA of airborne contaminants, neutralizing viruses, bacteria, and mold spores.' },
      { question: 'What is a MERV rating?', answer: 'MERV stands for Minimum Efficiency Reporting Value. It measures how effectively an air filter traps dust and small particles. Most residential HVAC systems operate best with MERV 11 to MERV 13 filters.' },
      { question: 'Do air purifiers run silently?', answer: 'Yes! Whole-house systems are installed inside your central ductwork, so they operate completely silently without any noisy fans inside your rooms.' }
    ],
    localSeoText: 'Breathe cleaner air in Pasadena, Maryland. Cornett Heating & Cooling provides whole-house UV purification and advanced filtration systems to protect local families across Anne Arundel County.'
  },
  {
    slug: 'emergency-hvac-services',
    name: '24/7 Emergency HVAC Repair',
    shortDescription: 'No heat? Broken AC? No panic! Call our rapid-response emergency dispatch team day or night.',
    iconName: 'ShieldAlert',
    heroHeadline: '24/7 Emergency Heating & AC Repair in Pasadena, MD',
    heroSubheadline: 'Fast, on-call HVAC dispatchers ready to restore your home safety and comfort.',
    problemHeadline: 'Has your heating or cooling system completely broken down after hours?',
    problemText: 'HVAC failures don’t wait for convenient business hours. A complete system failure in the dead of winter or during a sweltering summer weekend threatens your home safety, risks frozen pipes, and causes immense stress for your family.',
    solutionHeadline: 'Fast, Professional Emergency HVAC Dispatch',
    solutionText: 'When you call Cornett Heating & Cooling for an emergency, you get a live customer representative and immediate technician dispatch. Our service vehicles are fully stocked with common diagnostic tools and replacement parts to get your heating or cooling system running on the very first visit.',
    benefitsHeadline: 'Our Emergency Response Guarantee',
    benefits: [
      { title: 'True 24/7 On-Call Support', description: 'We have dedicated local technicians on-call night, day, weekends, and holidays.' },
      { title: 'Pristine First-Visit Fix Target', description: 'Our trucks are fully stocked to resolve electrical, gas, and cooling issues immediately.' },
      { title: 'Transparent Emergency Rates', description: 'You will always approve the exact, flat-rate repair costs before we begin any emergency work.' }
    ],
    processHeadline: 'How Our Emergency Dispatch Works',
    process: [
      { step: 1, title: 'Immediate Call Connection', description: 'Call (410) 801-7771 to connect directly with our active on-call dispatch team.' },
      { step: 2, title: 'Rapid Tech Dispatch', description: 'We locate the closest on-call technician and dispatch them directly to your home.' },
      { step: 3, title: 'On-Site Diagnostic', description: 'Our tech locates the exact cause of the failure and presents a fixed repair estimate.' },
      { step: 4, title: 'Comfort Restored', description: 'We replace the failed part, perform safety scans, and restore your home’s comfort.' }
    ],
    faqHeadline: 'Emergency HVAC FAQs',
    faqs: [
      { question: 'What is considered an HVAC emergency?', answer: 'Any system breakdown that puts your household’s safety or property at risk is an emergency. This includes a complete heating failure during freezing winter weather, a complete AC failure for vulnerable residents during high summer heat, unusual gas odors, or heavy leaks.' },
      { question: 'How quickly can your technician arrive?', answer: 'We strive to reach emergency calls as fast as possible, usually within 1 to 2 hours depending on your exact location in Pasadena and surrounding Anne Arundel County towns.' },
      { question: 'Do you charge a flat diagnostic fee for emergencies?', answer: 'Yes! We maintain competitive, upfront flat-rate fees for after-hours diagnostic calls, and we always get your explicit approval before performing any repairs.' }
    ],
    localSeoText: 'At Cornett Heating & Cooling, we understand that Pasadena families need reliable, round-the-clock comfort. That is why we operate a dedicated 24-hour emergency HVAC repair service across Anne Arundel County.'
  }
];
