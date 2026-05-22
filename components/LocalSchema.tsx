import React from 'react';

export default function LocalSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": "Cornett Heating & Cooling",
    "image": "https://cornetthvac.com/images/og-hero.jpg", // placeholder for organic social previews
    "id": "https://cornetthvac.com/#hvac-contractor",
    "url": "https://cornetthvac.com",
    "telephone": "+14108017771",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "104 Ritchie Hwy",
      "addressLocality": "Pasadena",
      "addressRegion": "MD",
      "postalCode": "21122",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 39.110212,
      "longitude": -76.570189
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59",
        "description": "Emergency services on-call 24/7"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/cornetthvac",
      "https://www.google.com/search?q=Cornett+Heating+%26+Cooling"
    ],
    "areaServed": [
      {
        "@type": "AdministrativeArea",
        "name": "Pasadena, MD"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Glen Burnie, MD"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Severna Park, MD"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Arnold, MD"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Gibson Island, MD"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Anne Arundel County"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
