export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Vertex turned over our corporate tower two weeks early with zero punch-list surprises. Their in-house engineering meant every issue was solved on-site, not passed around subcontractors.",
    name: "Engr. Ramon Velasco",
    role: "VP for Property Development",
    company: "Northgate Land Corp.",
    rating: 5,
  },
  {
    quote:
      "We needed a contractor we could put in front of our board and our LGU partners. PCAB AAA, ISO-certified, and a flawless safety record — Vertex made the decision easy.",
    name: "Atty. Liza Mendoza",
    role: "Chief Operating Officer",
    company: "Avenida Premier Homes",
    rating: 5,
  },
  {
    quote:
      "Building a live hospital wing without disrupting operations is no small feat. Vertex's phasing and safety discipline were exactly what a project this sensitive required.",
    name: "Dr. Paolo Reyes",
    role: "Hospital Administrator",
    company: "St. Rafael Health Network",
    rating: 5,
  },
];

export const clientLogos = [
  "Northgate Land",
  "Avenida Homes",
  "Sugbo Estates",
  "TransLuzon",
  "Aerocity",
  "St. Rafael",
];
