import type { Project } from "@/types";

export const projects: Project[] = [
  // === Featured Projects ===
  {
    slug: "landmatch",
    title: "LandMatch (matchland.org)",
    description:
      "Bilingual platform by LandSeed connecting tiny home seekers with land owners across Canada. Members list land and tiny homes, search with detailed filters and chat when they match. I built about 70% of the features as a volunteer Full Stack Developer.",
    techStack: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    screenshots: [
      "/images/projects/landmatch-1.jpg",
      "/images/projects/landmatch-2.jpg",
      "/images/projects/landmatch-3.jpg",
      "/images/projects/landmatch-4.jpg",
      "/images/projects/landmatch-5.jpg",
    ],
    liveUrl: "https://matchland.org",
    featured: true,
    category: "Full Stack",
  },
  {
    slug: "liceocervantes",
    title: "liceocervantes.edu.co",
    description:
      "Bilingual school website in Colombia with 10,000+ monthly visitors. I did the whole project alone: stakeholder needs, prototype, design, development and social media promotion, plus six years of maintenance. Built with WordPress and Elementor.",
    techStack: ["WordPress", "Elementor", "PHP", "MySQL", "CSS"],
    screenshots: [
      "/images/projects/liceocervantes-1.jpg",
      "/images/projects/liceocervantes-2.jpg",
      "/images/projects/liceocervantes-3.jpg",
      "/images/projects/liceocervantes-4.jpg",
      "/images/projects/liceocervantes-5.jpg",
    ],
    liveUrl: "https://liceocervantes.edu.co",
    featured: true,
    category: "WordPress/CMS",
  },
  // === Public GitHub Repos (auto-fetched) ===
  {
    slug: "portfolio",
    repo: "portfolio",
    featured: true,
    category: "Full Stack",
  },
  {
    slug: "charity-portal",
    repo: "Charity-Portal",
    featured: true,
    category: "Full Stack",
  },
  {
    slug: "guitar-collection-database",
    repo: "GuitarCollectionDatabase",
    featured: false,
    category: "Full Stack",
  },
  {
    slug: "traffic-volumes",
    repo: "Traffic-Volumes-Provincial-Highway-System",
    featured: false,
    category: "Full Stack",
  },
  {
    slug: "acme-college-rest-api",
    repo: "acme-college-rest-api",
    featured: false,
    category: "API",
  },
  {
    slug: "android-multi-app",
    repo: "FinalProjectAndroid",
    featured: false,
    category: "Mobile",
  },
  // === Private / External Projects ===
  {
    slug: "acrilicol",
    title: "Acrilicol.com",
    description:
      "Informative site with live pricing for acrylic sheets. Features a Python backend service for generating invoices (PDF, print, email). More than just CMS — has custom backend logic for pricing calculations and document generation.",
    techStack: ["WordPress", "Python", "MySQL", "PDF Generation"],
    screenshots: ["/images/projects/acrilicol-1.png"],
    liveUrl: "https://acrilicol.com",
    featured: false,
    category: "Full Stack",
  },
  {
    slug: "tuwatch",
    title: "Tuwatch.co",
    description:
      "Responsive e-commerce platform for browsing, searching, and purchasing products. Launched social media campaign that increased sales to 60K CAD yearly. Handled frontend design, backend development, and database administration.",
    techStack: ["WordPress", "Divi", "JavaScript", "jQuery", "MySQL"],
    screenshots: ["/images/projects/tuwatch-1.png"],
    liveUrl: "https://tuwatch.co",
    featured: false,
    category: "WordPress/CMS",
  },
  {
    slug: "seguridad-laboral-nasbec",
    title: "Seguridad Laboral Nasbec",
    description:
      "Website for a Colombian occupational health and safety company, with its services organized into six groups and a callback request form. I did the whole project alone: stakeholder needs, prototype, design, development and social media promotion. Built with WordPress and Divi.",
    techStack: ["WordPress", "Divi", "CSS"],
    screenshots: [
      "/images/projects/seguridad-1.jpg",
      "/images/projects/seguridad-2.jpg",
      "/images/projects/seguridad-3.jpg",
      "/images/projects/seguridad-4.jpg",
      "/images/projects/seguridad-5.jpg",
    ],
    liveUrl: "https://seguridadlaboralnasbec.com",
    featured: false,
    category: "WordPress/CMS",
  },
  {
    slug: "yb-publicidad",
    title: "YbPublicidad.com",
    description:
      "Landing page for customer acquisition plus a Node.js intranet backend for customers and employees featuring task queue and work management. Produced advertising campaigns (Facebook Ads, Google Ads, TikTok Ads) achieving views up to 125K.",
    techStack: ["WordPress", "Node.js", "JavaScript", "MySQL"],
    screenshots: ["/images/projects/ybpublicidad-1.png"],
    liveUrl: "https://ybpublicidad.com",
    featured: false,
    category: "WordPress/CMS",
  },
];
