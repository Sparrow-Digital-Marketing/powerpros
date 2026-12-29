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
    description: "Commercial electrical installations for new construction projects in Connecticut.",
    cardLines: ["Commercial", "New", "Build"],
    icon: "icon_02_new-build-commercial.png",
    video: "https://www.youtube.com/embed/O7d7t9BJfq4?si=Me859vuXg8-qGMv9",
  },
  {
    slug: "service-upgrades",
    title: "Commercial Service Upgrades",
    description: "Commercial electrical service upgrades for Connecticut businesses.",
    cardLines: ["Commercial Service Upgrades"],
    icon: "icon_02_renovations.png",
  },
  {
    slug: "bucket-truck",
    title: "Commercial Bucket Truck",
    description: "Commercial bucket truck electrical services in Connecticut.",
    cardLines: ["Commercial", "Bucket", "Truck"],
    icon: "icon_02_new-build-commercial.png",
  },
  {
    slug: "surveillance-camera-installation",
    title: "Commercial Surveillance Camera Installation",
    description: "Commercial surveillance camera installation from Power Pros in Connecticut.",
    cardLines: ["Commercial Surveillance Camera Installation"],
    icon: "icon_02_renovations.png",
  },
  {
    slug: "exterior-lighting",
    title: "Commercial Exterior Lighting",
    description: "Commercial exterior lighting installation and electrical services in Connecticut.",
    cardLines: ["Commercial", "Exterior", "Lighting"],
    icon: "icon_02_lighting-installation.png",
  },
  {
    slug: "interior-lighting",
    title: "Commercial Interior Lighting",
    description: "Commercial interior lighting installation and electrical services in Connecticut.",
    cardLines: ["Commercial", "Interior", "Lighting"],
    icon: "icon_02_new-build-residential.png",
  },
] as const;

export type CommercialService = (typeof commercialServices)[number];

export function commercialServicePath(slug: CommercialService["slug"]) {
  return `${commercialPath}/${slug}`;
}

export function serviceHeroImage(slug: CommercialService["slug"]) {
  return `service-header-commercial-${slug}.jpg`;
}

export const commercialGallery = [
  ["Industrial-lift-teamwork-safety-helmets-380x380.jpg", "Electrical crew in safety helmets working on an industrial lift"],
  ["Indoor-construction-site-ladders-ceiling-work-380x380.jpg", "Ladders set up for ceiling work at an indoor construction site"],
  ["Industrial-electrical-wiring-teamwork-380x380.jpg", "Crew installing industrial electrical wiring"],
  ["Indoor-construction-site-ladders-ceiling-work-380x380.jpg", "Ladders set up for ceiling work at an indoor construction site"],
  ["Hvac-rooftop-maintenance-teamwork-380x380.jpg", "Crew working around rooftop HVAC equipment"],
  ["Electrical-ceiling-wiring-maintenance-380x380.jpg", "Electrical wiring work in an open ceiling"],
  ["Indoor-construction-scissor-lift-electrical-work-380x380.jpg", "Scissor lift in use for indoor electrical work"],
  ["Indoor-construction-wall-work-380x380.jpg", "Worker beside a wall with exposed metal studs and insulation"],
] as const;

// The WordPress pages use the same draft paragraph in each column.
export const commercialSourceCopy =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam excepturi illum quo, accusantium sequi illo aperiam earum reiciendis itaque temporibus hic nemo porro dolore iure numquam, distinctio recusandae sunt architecto fugit eaque iste. Ipsam deleniti cum ab veniam cupiditate accusantium, porro laudantium doloremque possimus ducimus sit nihil laboriosam libero autem officiis illo ipsa voluptatem consequuntur laborum aut expedita iste! Quaerat, sint commodi saepe assumenda facilis veritatis, possimus ducimus neque est pariatur ad reprehenderit error recusandae voluptatibus suscipit dignissimos necessitatibus! Pariatur dolorum cum iusto ipsam iste porro voluptatibus quam. Voluptate, quidem? Architecto quod velit reprehenderit incidunt illo optio, libero adipisci natus.";
