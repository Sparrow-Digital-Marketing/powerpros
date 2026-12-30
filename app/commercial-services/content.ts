export const commercialPath = "/commercial-services";

export const commercialOverview = {
  title: "Commercial Services",
  description: "Explore Power Pros commercial electrical services in Connecticut, from new builds and service upgrades to lighting and surveillance cameras.",
  image: "main_services_commercial.jpg",
};

export const commercialServices = [
  {
    slug: "new-build",
    title: "Commercial New Build",
    seoTitle: "Commercial New Construction Electricians in Connecticut",
    description: "Professional commercial electricians in Connecticut providing electrical installations for new construction, offices and industrial facilities.",
    serviceType: "Commercial electrical services for new construction",
    serviceCatalog: {
      title: "Comprehensive Electrical Installation Services",
      items: [
        "Electrical system planning and installation",
        "Electrical service entrances and power distribution",
        "Electrical panels, switchgear, and transformers",
        "Commercial interior and exterior lighting",
        "Energy-efficient LED lighting systems",
        "Emergency lighting and exit signage",
        "Electrical wiring, conduit, and receptacles",
        "Equipment and machinery electrical connections",
        "Backup power and generator installations",
        "Electrical grounding and surge protection",
        "Electrical system testing and commissioning",
      ],
    },
    keywords: [
      "Commercial electrical contractors Connecticut",
      "New construction electrical services",
      "Commercial electricians CT",
      "Commercial electrical installation",
      "new build electricians",
      "commercial electrical construction",
      "industrial electrical contractors",
      "electrical infrastructure installation",
      "commercial building wiring",
      "Connecticut electrical contractors",
    ],
    cardLines: ["Commercial", "New", "Build"],
    icon: "icon_02_new-build-commercial.png",
    video: {
      src: "https://www.tiktok.com/player/v1/7719730057857518878?rel=0",
      title: "Commercial New Build video on TikTok",
      tiktokUrl: "https://www.tiktok.com/@power.pros.electri8/video/7719730057857518878",
    },
  },
  {
    slug: "service-upgrades",
    title: "Commercial Service Upgrades",
    seoTitle: "Commercial Electrical Panel & Service Upgrades | Connecticut",
    description: "Professional commercial electrical panel upgrades in Connecticut. Improve electrical capacity, safety and reliability for your business.",
    serviceType: "Commercial electrical panel and service upgrades",
    serviceCatalog: {
      title: "Safe, Reliable Commercial Electrical Service Upgrades",
      items: [
        "commercial breaker panel replacements",
        "electrical subpanel installations",
        "three-phase power distribution",
        "circuit breaker upgrades",
        "electrical service capacity expansion",
      ],
    },
    keywords: [
      "Commercial electrical service upgrades Connecticut",
      "Commercial electrical panel upgrades CT",
      "Commercial electrical contractors Connecticut",
      "Commercial electrical panel replacement",
      "Commercial breaker box upgrades",
      "Electrical service capacity upgrades",
      "Three-phase electrical service",
      "Commercial power distribution systems",
      "Commercial electrical infrastructure",
      "Electrical load assessments",
      "Commercial circuit breaker replacement",
    ],
    cardLines: ["Commercial Service Upgrades"],
    icon: "icon_02_renovations.png",
  },
  {
    slug: "bucket-truck",
    title: "Commercial Bucket Truck",
    seoTitle: "Bucket Truck Electrical Services in Connecticut | Commercial Electricians",
    description: "Professional bucket truck electrical services in Connecticut for commercial lighting, parking lots, signage, repairs and upgrades.",
    keywords: [
      "Bucket truck electrical services Connecticut",
      "Commercial bucket truck electricians",
      "Parking lot lighting repair Connecticut",
      "Commercial exterior lighting installation",
      "Commercial LED lighting upgrades",
      "Electrical sign repair and maintenance",
      "Commercial outdoor electrical services",
      "Aerial lift electrical services",
      "Commercial security lighting installation",
    ],
    serviceType: "Commercial bucket truck electrical services",
    serviceCatalog: {
      title: "Commercial Bucket Truck Electrical Services",
      items: [
        "Parking lot lighting installation and repair",
        "Commercial LED lighting upgrades and retrofits",
        "Exterior building and security lighting",
        "Illuminated business signage and electrical connections",
        "Pole-mounted lighting installation and maintenance",
        "Elevated electrical wiring and troubleshooting",
        "Outdoor lighting controls, timers, and photocells",
        "Preventive electrical maintenance",
      ],
    },
    cardLines: ["Commercial", "Bucket", "Truck"],
    icon: "icon_02_new-build-commercial.png",
  },
  {
    slug: "surveillance-camera-installation",
    title: "Commercial Surveillance Camera Installation",
    seoTitle: "Commercial Security Camera Installation CT | Power Pros",
    serviceType: "Commercial security camera installation",
    audienceType: "Business owners and facility managers",
    description: "Professional commercial security camera installation in Connecticut. Protect your business with Power Pros commercial electricians.",
    keywords: [
      "Commercial security camera installation Connecticut",
      "Commercial surveillance camera installation CT",
      "Business security camera installation",
      "Commercial video surveillance systems",
      "Connecticut security camera electricians",
      "Commercial CCTV installation",
      "Retail security camera installation",
      "Office building surveillance systems",
      "Commercial outdoor security cameras",
      "Business security system wiring",
      "Commercial security camera installation Meriden CT",
      "Business video surveillance",
      "commercial CCTV systems",
      "commercial security cameras",
      "business surveillance systems",
    ],
    cardLines: ["Commercial Surveillance Camera Installation"],
    icon: "icon_02_renovations.png",
  },
  {
    slug: "exterior-lighting",
    title: "Commercial Exterior Lighting",
    description: "Commercial exterior lighting installation and electrical services in Connecticut.",
    serviceType: "Commercial exterior lighting installation and upgrades",
    serviceCatalog: {
      title: "Commercial Outdoor Lighting Installation and Upgrades",
      items: [
        "Parking lot and parking garage lighting",
        "Commercial LED lighting installation and retrofits",
        "Building façade and architectural lighting",
        "Exterior security lighting",
        "Walkway and pedestrian lighting",
        "Commercial signage illumination",
        "Outdoor floodlights and wall-mounted fixtures",
        "Motion sensors, timers, and automated lighting controls",
        "Elevated lighting installation using our commercial bucket truck services",
      ],
    },
    cardLines: ["Commercial", "Exterior", "Lighting"],
    icon: "icon_02_lighting-installation.png",
  },
  {
    slug: "interior-lighting",
    title: "Commercial Interior Lighting",
    seoTitle: "Commercial Interior Lighting in Connecticut | Power Pros",
    serviceType: "Commercial interior lighting installation and LED upgrades",
    serviceCatalog: {
      title: "Energy-Efficient Commercial LED Lighting",
      items: [
        "occupancy sensors",
        "dimming controls",
        "recessed lighting",
        "high-bay fixtures",
        "emergency lighting",
        "exit signage",
      ],
    },
    description: "Professional commercial interior lighting installation and LED lighting upgrades for businesses throughout Connecticut. Get a quote.",
    keywords: [
      "Commercial interior lighting Connecticut",
      "Commercial lighting installation CT",
      "Commercial LED lighting upgrades",
      "Commercial lighting contractors Connecticut",
      "Energy-efficient commercial lighting",
      "Office lighting installation",
      "Retail store lighting installation",
      "Restaurant lighting electricians",
      "Commercial lighting retrofits",
      "Healthcare facility lighting",
      "Commercial interior lighting Meriden CT",
    ],
    cardLines: ["Commercial", "Interior", "Lighting"],
    icon: "icon_02_new-build-residential.png",
  },
] as const;

export type CommercialService = (typeof commercialServices)[number];
export type CommercialNewBuild = Extract<CommercialService, { slug: "new-build" }>;
export type CommercialBucketTruck = Extract<CommercialService, { slug: "bucket-truck" }>;
export type CommercialExteriorLighting = Extract<CommercialService, { slug: "exterior-lighting" }>;
export type CommercialInteriorLighting = Extract<CommercialService, { slug: "interior-lighting" }>;

export function commercialServicePath(slug: CommercialService["slug"]) {
  return `${commercialPath}/${slug}`;
}

export function serviceHeroImage(slug: CommercialService["slug"]) {
  return `service-header-commercial-${slug}.jpg`;
}
