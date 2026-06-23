export type Service = {
  slug: string;
  title: string;
  icon:
    | "home"
    | "building"
    | "factory"
    | "pencil-ruler"
    | "hammer"
    | "plug";
  desc: string;
};

export const services: Service[] = [
  {
    slug: "residential",
    title: "Residential",
    icon: "home",
    desc: "House-and-lot, mid-rise condominiums, and high-end custom homes built to last with premium finishes.",
  },
  {
    slug: "commercial",
    title: "Commercial",
    icon: "building",
    desc: "Office towers, retail centers, hotels, and mixed-use developments delivered to international standards.",
  },
  {
    slug: "industrial",
    title: "Industrial",
    icon: "factory",
    desc: "Warehouses, cold storage, manufacturing plants, and logistics hubs engineered for heavy-duty use.",
  },
  {
    slug: "design-build",
    title: "Design-Build",
    icon: "pencil-ruler",
    desc: "One accountable team from concept to keys — architecture, engineering, and construction under one contract.",
  },
  {
    slug: "renovation-retrofit",
    title: "Renovation & Retrofit",
    icon: "hammer",
    desc: "Structural retrofitting, seismic upgrades, fit-outs, and full building rehabilitation with minimal downtime.",
  },
  {
    slug: "mep-works",
    title: "MEP Works",
    icon: "plug",
    desc: "Mechanical, electrical, and plumbing systems — designed, installed, and commissioned by in-house engineers.",
  },
];
