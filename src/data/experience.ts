import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    company: "LandSeed (LandMatch, matchland.org)",
    role: "Full Stack Developer (Volunteer)",
    period: "2025 - Present",
    location: "Ontario, Canada",
    description:
      "Built almost the whole site for LandMatch, a bilingual platform that connects tiny home seekers with land owners across Canada.",
    achievements: [
      "Built the Next.js and React interface, including listings, filters, property pages and a finance calculator",
      "Built the Node.js and Express backend services, with MongoDB for data persistence",
      "Delivered the site in English and Canadian French",
    ],
    techStack: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
  {
    company: "Acrilicol.com",
    role: "Full Stack Developer (Part-time)",
    period: "2024 - Present",
    location: "Remote",
    description:
      "Maintaining and enhancing an acrylic sheet pricing platform with Python backend for invoice generation.",
    achievements: [
      "Built Python backend service for PDF invoice generation",
      "Maintained WordPress frontend with custom pricing logic",
      "Managed MySQL database for product and pricing data",
    ],
    techStack: ["WordPress", "Python", "MySQL", "PDF Generation"],
  },
  {
    company: "Freelance",
    role: "Full Stack Developer",
    period: "2019 - 2022",
    location: "Colombia",
    description:
      "Delivered custom web solutions for diverse clients, from e-commerce platforms to corporate websites.",
    achievements: [
      "Built tuwatch.co e-commerce platform, launched social media campaign increasing sales to 60K CAD yearly",
      "Created seguridadlaboralnasbec.com corporate site",
      "Developed ybpublicidad.com with Node.js intranet backend",
      "Produced content for advertising campaigns (Facebook Ads, Google Ads, TikTok Ads) achieving views up to 125K",
      "Managed full project lifecycle from design to deployment",
    ],
    techStack: [
      "WordPress",
      "Node.js",
      "JavaScript",
      "jQuery",
      "MySQL",
      "Divi",
      "PHP",
    ],
  },
  {
    company: "Cervantes School",
    role: "IT Senior Technician & Web Developer",
    period: "2013 - 2019",
    location: "Colombia",
    description:
      "Led IT operations and web presence for a K-12 school, managing infrastructure, website, and digital communications.",
    achievements: [
      "Built and maintained liceocervantes.edu.co (10,000+ monthly visitors)",
      "Achieved 50% growth in social media engagement",
      "Drove 20% increase in student admissions through digital presence",
      "Managed IT infrastructure for entire school",
    ],
    techStack: ["WordPress", "Elementor", "PHP", "MySQL", "CSS"],
  },
  {
    company: "Contact Center Americas",
    role: "Technical Support Specialist",
    period: "2010 - 2012",
    location: "Colombia",
    description:
      "Provided technical support and troubleshooting for clients, building strong communication and problem-solving skills.",
    achievements: [
      "Resolved technical issues for diverse client base",
      "Developed strong communication skills in bilingual environment",
    ],
  },
];
