export type Project = {
  slug: string;
  name: string;
  location: string;
  type: string;
  year: number;
  client: string;
  value: string;
  image: string;
  gallery: string[];
  summary: string;
  scope: string[];
  description: string[];
  featured?: boolean;
  size?: "tall" | "wide" | "normal";
};

// Photography uses CSS background-image with a charcoal/gradient fallback,
// so a missing remote image degrades gracefully to an intentional dark slab.
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const projects: Project[] = [
  {
    slug: "vertex-corporate-tower",
    name: "Vertex Corporate Tower",
    location: "BGC, Taguig City",
    type: "Commercial",
    year: 2023,
    client: "Northgate Land Corp.",
    value: "₱2.4B",
    image: u("photo-1486406146926-c627a92ad1ab", 1400),
    gallery: [
      u("photo-1486406146926-c627a92ad1ab"),
      u("photo-1496307653780-42ee777d4833"),
      u("photo-1545324418-cc1a3fa10c00"),
      u("photo-1582407947304-fd86f028f716"),
    ],
    summary:
      "A 38-storey LEED-Gold office tower anchoring the BGC skyline, delivered two weeks ahead of schedule.",
    scope: [
      "Structural & civil works",
      "Curtain-wall envelope",
      "MEP fit-out (38 floors)",
      "LEED-Gold commissioning",
    ],
    description: [
      "Vertex Corporate Tower is a 38-storey, 92,000-sqm Grade-A office development in the heart of Bonifacio Global City. The project demanded a top-down construction methodology to manage the tight urban site and a three-level basement carpark.",
      "Our in-house structural and MEP teams coordinated over 600 workers at peak, maintaining a zero lost-time-incident record across 1.8 million man-hours. The tower achieved LEED-Gold certification and was turned over two weeks ahead of the contracted schedule.",
    ],
    featured: true,
    size: "tall",
  },
  {
    slug: "lakeside-residences",
    name: "Lakeside Residences",
    location: "Sta. Rosa, Laguna",
    type: "Residential",
    year: 2022,
    client: "Avenida Premier Homes",
    value: "₱1.1B",
    image: u("photo-1545324418-cc1a3fa10c00", 1400),
    gallery: [
      u("photo-1545324418-cc1a3fa10c00"),
      u("photo-1512917774080-9991f1c4c750"),
      u("photo-1564013799919-ab600027ffc6"),
    ],
    summary:
      "Two 18-storey residential towers with podium amenities and a lakefront clubhouse.",
    scope: [
      "Twin 18-storey towers",
      "Podium amenity deck",
      "Lakefront clubhouse",
      "Hardscape & landscaping",
    ],
    description: [
      "A 480-unit master-planned residential community in Sta. Rosa, Laguna, comprising two 18-storey towers over a shared amenity podium and a lakefront clubhouse.",
      "Vertex delivered full structural, architectural, and MEP packages, with prefabricated bathroom pods cutting the finishing schedule by 22%.",
    ],
    featured: true,
    size: "normal",
  },
  {
    slug: "mindanao-logistics-hub",
    name: "Mindanao Logistics Hub",
    location: "Davao City",
    type: "Industrial",
    year: 2024,
    client: "TransLuzon Freight Inc.",
    value: "₱860M",
    image: u("photo-1553413077-190dd305871c", 1400),
    gallery: [
      u("photo-1553413077-190dd305871c"),
      u("photo-1581094794329-c8112a89af12"),
      u("photo-1504307651254-35680f356dfd"),
    ],
    summary:
      "A 42,000-sqm cross-dock distribution warehouse with cold-storage bays and a heavy-vehicle yard.",
    scope: [
      "Pre-engineered steel frame",
      "Cold-storage bays",
      "Heavy-duty slab-on-grade",
      "Fire-protection & MEP",
    ],
    description: [
      "A 42,000-sqm distribution and cross-dock facility built on reclaimed industrial land in Davao City, designed for 24/7 freight operations.",
      "The build featured a pre-engineered steel superstructure erected in 14 weeks, a post-tensioned heavy-duty slab rated for forklift and container loads, and dedicated cold-storage bays.",
    ],
    featured: true,
    size: "wide",
  },
  {
    slug: "cebu-it-park-campus",
    name: "Cebu IT Park Campus",
    location: "Cebu City",
    type: "Commercial",
    year: 2021,
    client: "Sugbo Digital Estates",
    value: "₱1.7B",
    image: u("photo-1496307653780-42ee777d4833", 1400),
    gallery: [
      u("photo-1496307653780-42ee777d4833"),
      u("photo-1486406146926-c627a92ad1ab"),
      u("photo-1582407947304-fd86f028f716"),
    ],
    summary:
      "A two-tower BPO campus with a retail podium serving 12,000 seats.",
    scope: [
      "Twin 22-storey towers",
      "Retail podium",
      "Redundant power & cooling",
      "Smart-building systems",
    ],
    description: [
      "A two-tower business-process-outsourcing campus in Cebu IT Park, providing 12,000 seats with redundant power, cooling, and connectivity.",
      "Vertex executed the structural and MEP packages with N+1 redundancy throughout, enabling the client to onboard anchor tenants on day one of turnover.",
    ],
    featured: true,
    size: "normal",
  },
  {
    slug: "quezon-city-medical-center",
    name: "QC Medical Center Wing",
    location: "Quezon City",
    type: "Renovation & Retrofit",
    year: 2023,
    client: "St. Rafael Health Network",
    value: "₱640M",
    image: u("photo-1519494026892-80bbd2d6fd0d", 1400),
    gallery: [
      u("photo-1519494026892-80bbd2d6fd0d"),
      u("photo-1538108149393-fbbd81895907"),
      u("photo-1504307651254-35680f356dfd"),
    ],
    summary:
      "Seismic retrofit and a new in-patient wing for a live, fully-operational hospital.",
    scope: [
      "Seismic structural retrofit",
      "New 6-storey in-patient wing",
      "Hospital-grade MEP",
      "Phased works around operations",
    ],
    description: [
      "A seismic retrofit of an existing 1990s hospital block plus a new 6-storey in-patient wing — executed in live phases without interrupting patient care.",
      "The retrofit introduced fiber-wrapped columns and supplemental shear walls to meet current NSCP seismic provisions, while the new wing added 120 beds with hospital-grade MEP and medical-gas systems.",
    ],
    featured: true,
    size: "normal",
  },
  {
    slug: "clark-aerocity-retail",
    name: "Clark Aerocity Retail",
    location: "Clark, Pampanga",
    type: "Commercial",
    year: 2024,
    client: "Aerocity Developments",
    value: "₱980M",
    image: u("photo-1582407947304-fd86f028f716", 1400),
    gallery: [
      u("photo-1582407947304-fd86f028f716"),
      u("photo-1545324418-cc1a3fa10c00"),
      u("photo-1496307653780-42ee777d4833"),
    ],
    summary:
      "An open-air lifestyle and retail district within the Clark Freeport Zone.",
    scope: [
      "Open-air retail blocks",
      "Central plaza & hardscape",
      "Tenant-ready shells",
      "Site-wide utilities",
    ],
    description: [
      "A 34,000-sqm open-air lifestyle and retail district within the Clark Freeport Zone, designed around a central pedestrian plaza.",
      "Vertex delivered tenant-ready retail shells, site-wide utilities, and a landscaped central plaza, sequenced to allow a phased commercial opening.",
    ],
    featured: true,
    size: "wide",
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
