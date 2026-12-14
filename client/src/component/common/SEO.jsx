import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { getMetadata, ROUTES } from '../../config/routes.config';

function SEO({ customMetadata, dynamicData, title, description, canonical, keywords, type, image }) {
  const location = useLocation();
  const currentPath = location.pathname;
  
  // Get metadata based on route pattern matching
  let matchedRoute = ROUTES.HOME;
  
  if (currentPath.startsWith('/services/')) {
    matchedRoute = ROUTES.SERVICE_DETAIL;
  } else if (currentPath === '/contact') {
    matchedRoute = ROUTES.CONTACT;
  } else if (currentPath === '/our-work' || currentPath === '/our-works') {
    matchedRoute = ROUTES.OUR_WORK;
  } else if (currentPath === '/privacy-policy') {
    matchedRoute = ROUTES.PRIVACY_POLICY;
  } else if (currentPath === '/terms') {
    matchedRoute = ROUTES.TERMS;
  } else if (currentPath === '/') {
    matchedRoute = ROUTES.HOME;
  }
  
  const mergedDynamicData = {
    ...(dynamicData || {}),
    ...(title && { title }),
    ...(description && { description }),
    ...(canonical && { canonical }),
    ...(keywords && { keywords }),
    ...(type && { type }),
    ...(image && { image }),
  };

  const metadata = customMetadata || getMetadata(matchedRoute, mergedDynamicData);
  const canonicalUrl = metadata.canonical || `https://www.think2xcreate.com${currentPath === '/' ? '/' : currentPath}`;
  
  // Base Schema.org JSON-LD (ProfessionalService & LocalBusiness for Tirunelveli & Tamil Nadu local ranking)
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": "https://www.think2xcreate.com/#organization",
    "name": "Think2xCreate",
    "alternateName": [
      "Think2xCreate Digital Marketing Agency",
      "Think2xCreate Tirunelveli",
      "Think2xCreate Web Development"
    ],
    "url": "https://www.think2xcreate.com/",
    "logo": "https://www.think2xcreate.com/logo-dark.png",
    "image": "https://www.think2xcreate.com/og_image.png",
    "description": "Leading digital marketing agency in Tirunelveli specializing in Meta Ads management, high-converting website development, SEO, and short-form video editing for businesses across Tamil Nadu.",
    "telephone": "+917825962962",
    "email": "think2xcreate@gmail.com",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Pattamadai",
      "addressLocality": "Tirunelveli",
      "addressRegion": "Tamil Nadu",
      "postalCode": "627453",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 8.6636591,
      "longitude": 77.597278
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "20:00"
    },
    "sameAs": [
      "https://www.instagram.com/think2xcreate",
      "https://www.facebook.com/think2xcreate",
      "https://in.linkedin.com/company/think2xcreate"
    ],
    "areaServed": [
      { "@type": "City", "name": "Tirunelveli" },
      { "@type": "City", "name": "Chennai" },
      { "@type": "City", "name": "Coimbatore" },
      { "@type": "City", "name": "Madurai" },
      { "@type": "City", "name": "Salem" },
      { "@type": "City", "name": "Trichy" },
      { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
      { "@type": "Country", "name": "India" }
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+91-7825962962",
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["English", "Tamil"]
      },
      {
        "@type": "ContactPoint",
        "telephone": "+91-7598895709",
        "contactType": "sales inquiries",
        "areaServed": "IN",
        "availableLanguage": ["English", "Tamil"]
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Think2xCreate Digital Growth Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Website Development",
            "url": "https://www.think2xcreate.com/services/website-development"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Meta Ads Management",
            "url": "https://www.think2xcreate.com/services/meta-ads-management"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Social Media Management",
            "url": "https://www.think2xcreate.com/services/social-media-management"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Photo & Video Editing",
            "url": "https://www.think2xcreate.com/services/photo-video-editing"
          }
        }
      ]
    }
  };

  const schemaOrgJSONLD = [baseSchema];

  // 1. WebSite Schema (For Sitelinks & Search Engine Interpretation)
  if (currentPath === '/') {
    schemaOrgJSONLD.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://www.think2xcreate.com/#website",
      "name": "Think2xCreate",
      "url": "https://www.think2xcreate.com/",
      "publisher": {
        "@id": "https://www.think2xcreate.com/#organization"
      }
    });
  }

  // 2. BreadcrumbList Schema (Hierarchy on Internal Pages)
  if (currentPath !== '/') {
    const breadcrumbItems = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.think2xcreate.com/"
      }
    ];

    if (currentPath.startsWith('/services/')) {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://www.think2xcreate.com/services/website-development"
      });
      if (dynamicData?.service) {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 3,
          "name": dynamicData.service.title,
          "item": canonicalUrl
        });
      }
    } else if (currentPath === '/our-work') {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Our Work",
        "item": "https://www.think2xcreate.com/our-work"
      });
    } else if (currentPath === '/contact') {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Contact",
        "item": "https://www.think2xcreate.com/contact"
      });
    } else if (currentPath === '/privacy-policy') {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Privacy Policy",
        "item": "https://www.think2xcreate.com/privacy-policy"
      });
    } else if (currentPath === '/terms') {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Terms & Conditions",
        "item": "https://www.think2xcreate.com/terms"
      });
    }

    schemaOrgJSONLD.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbItems
    });
  }
  
  // 3. ContactPage schema for contact page
  if (currentPath === '/contact') {
    schemaOrgJSONLD.push({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": metadata.title,
      "description": metadata.description,
      "url": canonicalUrl,
      "mainEntity": baseSchema
    });
  }

  // 4. Service schema for individual service pages
  if (metadata.type === 'service' && dynamicData?.service) {
    schemaOrgJSONLD.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": dynamicData.service.title,
      "description": metadata.description,
      "url": canonicalUrl,
      "provider": {
        "@id": "https://www.think2xcreate.com/#organization"
      },
      "areaServed": [
        { "@type": "City", "name": "Tirunelveli" },
        { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
        { "@type": "Country", "name": "India" }
      ],
      "serviceType": dynamicData.service.title
    });
  }

  // 5. FAQPage Schema if faqs provided (Strictly matching visible DOM FAQs)
  if (dynamicData?.faqs && Array.isArray(dynamicData.faqs) && dynamicData.faqs.length > 0) {
    schemaOrgJSONLD.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": dynamicData.faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question || faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer || faq.a
        }
      }))
    });
  }
  
  const ogImage = metadata.image || "https://www.think2xcreate.com/og_image.png";

  return (
    <Helmet>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      {metadata.keywords && <meta name="keywords" content={metadata.keywords} />}
      
      {/* Open Graph (WhatsApp, Facebook, LinkedIn) */}
      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={metadata.type || "website"} />
      <meta property="og:site_name" content="Think2xCreate" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={metadata.title} />
      <meta property="og:locale" content="en_IN" />
      
      {/* Twitter (Large Image Card) */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@think2xcreate" />
      <meta name="twitter:creator" content="@think2xcreate" />
      <meta name="twitter:title" content={metadata.title} />
      <meta name="twitter:description" content={metadata.description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={metadata.title} />
      
      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Robots */}
      <meta name="robots" content="index, follow" />
      
      {/* JSON-LD Structured Data Schema */}
      <script type="application/ld+json">
        {JSON.stringify(schemaOrgJSONLD)}
      </script>
    </Helmet>
  );
}

export default SEO;