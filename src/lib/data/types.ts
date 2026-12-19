export interface SiteConfig {
  brandName: string;
  brandSubtitle: string;
  fullBrandName: string;
  tagline: string;
  logoPath: string;
  siteUrl: string;
  locale: string;
  currency: string;
  currencySymbol: string;
  integrations: {
    googleSheets: {
      enabled: boolean;
      webAppUrl: string;
      sheetUrl: string;
      sheetName: string;
    };
  };
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
    ogImage: string;
  };
  finalCta: {
    heading: string;
    subheading: string;
    buttonLabel: string;
    buttonHref: string;
    backgroundImage: string;
    backgroundAlt: string;
  };
  footer: {
    copyright: string;
    locationNote: string;
    creditLabel: string;
    creditName: string;
    creditUrl: string;
  };
}

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationData {
  items: NavItem[];
  cta: NavItem;
}

export interface HeroData {
  slideIndex: string;
  headlinePrefix: string;
  headlineSecondLine: string;
  headlineHighlight: string;
  subtitle: string;
  reelCta: {
    label: string;
    videoTitle: string;
    duration: string;
    previewNote: string;
  };
  heroImage: {
    src: string;
    alt: string;
  };
  storySection: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    scriptNote: string;
    images: {
      src: string;
      alt: string;
      caption: string;
    }[];
  };
  servicesPreview: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface AboutData {
  eyebrow: string;
  headingPrefix: string;
  headingSecondLine: string;
  headingHighlight: string;
  intro: string;
  ctaLabel: string;
  ctaHref: string;
  portraitImage: {
    src: string;
    alt: string;
  };
  stats: {
    value: string;
    label: string;
  }[];
  statement: {
    prefix: string;
    highlight: string;
    suffix: string;
    signature: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
  };
  philosophy: {
    eyebrow: string;
    heading: string;
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  couple: string;
  location: string;
  category: string;
  aspect: "portrait" | "landscape";
  src: string;
  alt: string;
}

export interface GalleryData {
  heading: string;
  description: string;
  initialCount: number;
  loadMoreStep: number;
  categories: string[];
  items: GalleryItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon: "rings" | "mandap" | "camera" | "compass";
  image: string;
  imageAlt: string;
  featuredOnHome: boolean;
  deliverables: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServicesData {
  heading: string;
  subtitlePrefix: string;
  subtitleHighlight: string;
  featuredImage: {
    src: string;
    alt: string;
    caption: string;
  };
  services: ServiceItem[];
  faqs: FAQItem[];
}

export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  price: string;
  duration: string;
  featured: boolean;
  badge?: string;
  deliverables: string[];
}

export interface ComparisonRow {
  feature: string;
  basic: string;
  standard: string;
  premium: string;
}

export interface PackagesData {
  heading: string;
  subheading: string;
  ctaLabel: string;
  ctaHref: string;
  packages: PackageItem[];
  comparisonFeatures: ComparisonRow[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  couple: string;
  weddingLocation: string;
  year: string;
}

export interface TestimonialsData {
  eyebrow: string;
  heading: string;
  items: TestimonialItem[];
}

export interface ContactData {
  heading: string;
  subtitle: string;
  phone: string;
  phoneNote: string;
  email: string;
  emailNote: string;
  studioAddress: string;
  studioAddressFull: string;
  studioNote: string;
  studioHours: string;
  whatsapp: {
    number: string;
    buttonLabel: string;
    defaultMessage: string;
  };
  map: {
    embedQuery: string;
    latitude: number;
    longitude: number;
    directionsUrl: string;
  };
  eventTypes: string[];
  form: {
    submitLabel: string;
    successMessage: string;
    demoNotice: string;
  };
}

export interface SocialLinkItem {
  platform: string;
  handle: string;
  url: string;
}

export interface SocialLinksData {
  heading: string;
  links: SocialLinkItem[];
}
