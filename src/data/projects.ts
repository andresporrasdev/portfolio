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
      "Bilingual school website in Colombia with 10,000+ monthly visitors. I designed, built and promoted it, from stakeholder needs and prototype to launch, and maintained it for six years. The school's teams provided the images, videos and text. Built with WordPress and Elementor.",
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
      "Website and invoicing tool for an acrylic sheet supplier in Colombia. I did the whole project alone: business needs, prototype, design, development and social media promotion. WordPress site with a published price list, plus a Python service for pricing calculations and invoices (PDF, print, email).",
    techStack: ["WordPress", "Divi", "Python", "MySQL", "PDF Generation"],
    screenshots: [
      "/images/projects/acrilicol-1.jpg",
      "/images/projects/acrilicol-2.jpg",
      "/images/projects/acrilicol-3.jpg",
      "/images/projects/acrilicol-4.jpg",
    ],
    liveUrl: "https://acrilicol.com",
    featured: false,
    category: "Full Stack",
  },
  {
    slug: "tuwatch",
    title: "Tuwatch.co",
    description:
      "Online watch store in Bogotá with cash on delivery. I did the whole project alone: stakeholder needs, prototype, design, development and a social media campaign that helped sales grow to 60K CAD a year. Built with WordPress and WooCommerce.",
    techStack: ["WordPress", "WooCommerce", "Divi", "JavaScript", "jQuery", "MySQL"],
    screenshots: [
      "/images/projects/tuwatch-1.jpg",
      "/images/projects/tuwatch-2.jpg",
      "/images/projects/tuwatch-3.jpg",
      "/images/projects/tuwatch-4.jpg",
      "/images/projects/tuwatch-5.jpg",
    ],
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
      "Website for a Bogotá company that designs, produces and installs advertising material, plus a Node.js intranet with a task queue for customers and employees. I did the whole project alone, including ad campaigns with up to 125K views.",
    techStack: ["WordPress", "Divi", "Node.js", "JavaScript", "MySQL"],
    screenshots: [
      "/images/projects/ybpublicidad-1.jpg",
      "/images/projects/ybpublicidad-2.jpg",
      "/images/projects/ybpublicidad-3.jpg",
      "/images/projects/ybpublicidad-4.jpg",
      "/images/projects/ybpublicidad-5.jpg",
    ],
    liveUrl: "https://ybpublicidad.com",
    featured: false,
    category: "WordPress/CMS",
  },
];
