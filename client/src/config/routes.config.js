// Route constants for type safety and maintainability
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  SERVICE_DETAIL: '/services/:serviceId',
  CONTACT: '/contact',
  BLOG: '/blog',
  FAQ: '/faq',
  PRIVACY_POLICY: '/privacy-policy',
  TERMS: '/terms',
  OUR_WORK: '/our-work',
  NOT_FOUND: '*'
};

// Centralized SEO metadata configuration
export const routeMetadata = {
  [ROUTES.HOME]: {
    title: 'Digital Marketing Agency in Tirunelveli | Think2xCreate',
    description: 'Think2xCreate is a top digital marketing company in Tirunelveli, Tamil Nadu offering high-converting Website Development, Meta & Google Ads, and Social Media Marketing.',
    canonical: 'https://www.think2xcreate.com/',
    keywords: 'digital marketing agency in Tirunelveli, digital marketing company in Tirunelveli, website development company in Tirunelveli, web design company in Tirunelveli, Meta Ads management services, social media marketing company in Tirunelveli',
    type: 'website',
    image: 'https://www.think2xcreate.com/og_image.png'
  },
  [ROUTES.PRIVACY_POLICY]: {
    title: 'Privacy Policy | Think2xCreate – Digital Marketing Agency in Tirunelveli',
    description: 'Read the Think2xCreate privacy policy detailing how we protect your personal information, project data, and analytics cookies.',
    canonical: 'https://www.think2xcreate.com/privacy-policy',
    keywords: 'privacy policy, data protection, Think2xCreate privacy, digital agency privacy',
    type: 'legal',
    image: 'https://www.think2xcreate.com/og_image.png'
  },
  [ROUTES.TERMS]: {
    title: 'Terms & Conditions | Think2xCreate – Digital Marketing Agency in Tirunelveli',
    description: 'Review our terms of service, engagement policies, and project service agreements for digital marketing and web development in Tamil Nadu.',
    canonical: 'https://www.think2xcreate.com/terms',
    keywords: 'terms and conditions, terms of service, Think2xCreate terms',
    type: 'legal',
    image: 'https://www.think2xcreate.com/og_image.png'
  },
  [ROUTES.OUR_WORK]: {
    title: 'Our Work & Case Studies | Think2xCreate – Digital Agency Tirunelveli',
    description: 'Explore verified client projects by Think2xCreate across website development, Meta ads, and social media for businesses in Tirunelveli and Tamil Nadu.',
    canonical: 'https://www.think2xcreate.com/our-work',
    keywords: 'Think2xCreate portfolio, digital marketing agency work Tirunelveli, website development examples, client case studies Tamil Nadu',
    type: 'website',
    image: 'https://www.think2xcreate.com/og_image.png'
  },
  [ROUTES.SERVICE_DETAIL]: {
    title: 'Digital Marketing & Web Development Services | Think2xCreate',
    description: 'Explore full-suite digital marketing services: Website Development, Meta Ads Management, Social Media Marketing, and Video Editing in Tirunelveli.',
    canonical: 'https://www.think2xcreate.com/services/website-development',
    keywords: 'digital marketing services Tirunelveli, website development company, Meta Ads management, social media marketing',
    type: 'service',
    image: 'https://www.think2xcreate.com/og_image.png'
  },
  [ROUTES.CONTACT]: {
    title: 'Contact Think2xCreate | Digital Marketing Agency in Tirunelveli',
    description: 'Get in touch with Think2xCreate in Tirunelveli, Tamil Nadu. Book a free consultation for website development, Meta Ads, SEO, and social growth.',
    canonical: 'https://www.think2xcreate.com/contact',
    keywords: 'contact Think2xCreate, digital marketing agency Tirunelveli contact, web design inquiry Tirunelveli',
    type: 'website',
    image: 'https://www.think2xcreate.com/og_image.png'
  },
  [ROUTES.NOT_FOUND]: {
    title: '404 - Page Not Found | Think2xCreate',
    description: 'The page you are looking for does not exist. Explore our digital marketing and web development services in Tirunelveli, Tamil Nadu.',
    canonical: 'https://www.think2xcreate.com/',
    type: 'website',
    image: 'https://www.think2xcreate.com/og_image.png'
  }
};

// Get metadata with dynamic overrides
export const getMetadata = (path, dynamicData = null) => {
  const baseMetadata = routeMetadata[path] || routeMetadata[ROUTES.HOME];
  
  // Handle dynamic service metadata
  if (path === ROUTES.SERVICE_DETAIL && dynamicData?.service) {
    return {
      title: dynamicData.service.seo?.title || `${dynamicData.service.title} | Think2xCreate – Digital Agency in Tirunelveli`,
      description: dynamicData.service.seo?.description || dynamicData.service.description,
      canonical: `https://www.think2xcreate.com/services/${dynamicData.service.id}`,
      keywords: dynamicData.service.seo?.keywords || dynamicData.service.keywords,
      type: 'service',
      image: dynamicData.service.heroImages?.desktop || 'https://www.think2xcreate.com/og_image.png'
    };
  }
  
  if (dynamicData?.title || dynamicData?.description) {
    return {
      ...baseMetadata,
      ...(dynamicData.title && { title: dynamicData.title }),
      ...(dynamicData.description && { description: dynamicData.description }),
      ...(dynamicData.canonical && { canonical: dynamicData.canonical }),
      ...(dynamicData.keywords && { keywords: dynamicData.keywords }),
      ...(dynamicData.image && { image: dynamicData.image }),
    };
  }
  
  return baseMetadata;
};

// Lazy load configurations
export const routeConfig = {
  [ROUTES.HOME]: {
    component: () => import('../page/Home'),
    preload: true
  },
  [ROUTES.OUR_WORK]: {
    component: () => import('../page/OurWorkPage'),
    preload: false
  },
  [ROUTES.SERVICE_DETAIL]: {
    component: () => import('../page/ServicePage'),
    preload: false
  },
  [ROUTES.CONTACT]: {
    component: () => import('../page/ContactPage'),
    preload: false
  },
  [ROUTES.PRIVACY_POLICY]: {
    component: () => import('../page/PrivacyPolicyPage'),
    preload: false
  },
  [ROUTES.TERMS]: {
    component: () => import('../page/TermsPage'),
    preload: false
  },
  [ROUTES.NOT_FOUND]: {
    component: () => import('../page/NotFoundPage'),
    preload: false
  }
};