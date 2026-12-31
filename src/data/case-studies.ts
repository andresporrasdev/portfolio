import type { CaseStudy, Locale } from "@/types";

/**
 * Long-form write-ups shown on /projects/[slug], keyed by project slug.
 * "features" and "architecture" describe the product as it works today;
 * "contributions" lists only what Andres personally worked on.
 */
export const caseStudies: Record<string, Record<Locale, CaseStudy>> = {
  landmatch: {
    en: {
      summary:
        "LandMatch is a bilingual platform by LandSeed that connects people looking for a place to put a tiny home with land owners across Canada. As a volunteer Full Stack Developer, I built about 70% of its features, with help from senior leaders and other volunteers.",
      facts: [
        { label: "Role", value: "Full Stack Developer (volunteer)" },
        { label: "Organization", value: "LandSeed" },
        { label: "Period", value: "2025 – Present" },
        { label: "Status", value: "Live at matchland.org" },
        { label: "Site languages", value: "English and French" },
        { label: "Source code", value: "Private" },
      ],
      problem:
        "Tiny homes are a more affordable and sustainable way to live, but finding land where one can legally be placed is a major hurdle in Canada. Seekers have to work out location, zoning and utilities on their own, while owners with suitable land have no simple way to reach responsible tenants. LandMatch brings both sides onto one platform.",
      audience: [
        "Land seekers, who look for a site by location, price, lease type and available utilities.",
        "Land owners, who list a property to reach people who need a site for a tiny home.",
      ],
      features: [
        {
          title: "List land and tiny homes",
          description:
            "The core of the platform: members publish their own land or tiny home, with the details the other side needs to decide.",
        },
        {
          title: "Chat between matches",
          description:
            "A newer feature: when a match happens, both sides can chat to discuss the details.",
        },
        {
          title: "Search and map view",
          description:
            "Searchable, paginated listings for both land and tiny homes. Land results can also be shown on a map.",
        },
        {
          title: "Detailed filters",
          description:
            "Land can be filtered by province or territory, rent range, location type, lease type, amenities, accessibility features, nearby services and utilities.",
        },
        {
          title: "Property pages",
          description:
            "Each land listing shows price, dimensions, lease terms, utilities, and pet and gardening policies, with actions to save, share, schedule a viewing, contact the owner or express interest.",
        },
        {
          title: "Tiny home finance calculator",
          description:
            "Estimates investment returns and financing from the home model, installation costs, optional features, down payment, interest rate, loan term, operating costs, inflation and tax.",
        },
        {
          title: "Accounts with two roles",
          description:
            "People sign up with email or Google as a land seeker, a land owner or both.",
        },
        {
          title: "Resource library",
          description:
            "Sample lease, parking and short-term rental agreements to download, short guides, and links to official organizations.",
        },
      ],
      architecture: [
        "Next.js and React front end with separate English and Canadian French routes.",
        "Separate, versioned REST API that serves the listings page by page.",
        "Node.js and Express services with MongoDB for data persistence.",
        "Cookie consent that keeps optional tools, such as maps, spam protection and analytics, off until the visitor agrees.",
      ],
      contributions: [
        "Built about 70% of the features, with help from senior leaders and other volunteers.",
        "Spoke with stakeholders about the requirements for the project.",
        "Worked across coding, code review and deployment.",
        "Worked on the main user flows in Next.js and React: listing land and tiny homes, search and filters, property pages, chat between matches and the finance calculator.",
        "Worked on the Node.js and Express services behind them, with MongoDB for data persistence.",
        "Helped deliver the site in English and Canadian French.",
      ],
      commitCharts: [
        {
          src: "/images/projects/landmatch-commits-backend.png",
          caption: "Backend: 152 commits, the most of any contributor (GitHub, December 2026)",
        },
        {
          src: "/images/projects/landmatch-commits-frontend.png",
          caption: "Frontend: 243 commits, the most of any contributor (GitHub, December 2026)",
        },
      ],
      process:
        "The first version was written by hand. Over the past year, we have used AI coding tools (Claude, GitHub Copilot and Gemini) to build the platform.",
    },
    fr: {
      summary:
        "LandMatch est une plateforme bilingue de LandSeed qui met en relation des personnes cherchant un terrain pour leur mini-maison et des propriétaires fonciers partout au Canada. Comme développeur Full Stack bénévole, j'ai développé environ 70 % de ses fonctionnalités, avec l'aide de responsables expérimentés et d'autres bénévoles.",
      facts: [
        { label: "Rôle", value: "Développeur Full Stack (bénévole)" },
        { label: "Organisation", value: "LandSeed" },
        { label: "Période", value: "2025 – aujourd'hui" },
        { label: "Statut", value: "En ligne sur matchland.org" },
        { label: "Langues du site", value: "Anglais et français" },
        { label: "Code source", value: "Privé" },
      ],
      problem:
        "Les mini-maisons sont une façon plus abordable et durable de se loger, mais trouver un terrain où en installer une légalement reste un obstacle majeur au Canada. Les personnes intéressées doivent se renseigner seules sur l'emplacement, le zonage et les services publics, tandis que les propriétaires d'un terrain adapté n'ont pas de moyen simple de joindre des locataires responsables. LandMatch réunit les deux sur une même plateforme.",
      audience: [
        "Les chercheurs de terrain, qui veulent un site selon l'emplacement, le prix, le type de bail et les services disponibles.",
        "Les propriétaires fonciers, qui publient un terrain pour joindre des personnes ayant besoin d'un site pour leur mini-maison.",
      ],
      features: [
        {
          title: "Publication de terrains et de mini-maisons",
          description:
            "Le cœur de la plateforme : les membres publient leur propre terrain ou mini-maison, avec les renseignements dont l'autre partie a besoin pour se décider.",
        },
        {
          title: "Clavardage entre personnes jumelées",
          description:
            "Une fonctionnalité plus récente : lorsqu'un jumelage a lieu, les deux parties peuvent clavarder pour discuter des détails.",
        },
        {
          title: "Recherche et vue sur carte",
          description:
            "Des annonces paginées avec recherche, pour les terrains comme pour les mini-maisons. Les terrains peuvent aussi être affichés sur une carte.",
        },
        {
          title: "Filtres détaillés",
          description:
            "Les terrains se filtrent par province ou territoire, fourchette de loyer, type d'emplacement, type de bail, commodités, accessibilité, services à proximité et services publics.",
        },
        {
          title: "Pages de propriété",
          description:
            "Chaque annonce de terrain présente le prix, les dimensions, les conditions du bail, les services publics et les règles sur les animaux et le jardinage. On peut l'enregistrer, la partager, planifier une visite, contacter le propriétaire ou manifester son intérêt.",
        },
        {
          title: "Calculatrice financière pour mini-maisons",
          description:
            "Estime le rendement et le financement selon le modèle, les frais d'installation, les options, la mise de fonds, le taux d'intérêt, la durée du prêt, les coûts d'exploitation, l'inflation et l'impôt.",
        },
        {
          title: "Comptes à deux rôles",
          description:
            "On s'inscrit par courriel ou avec Google comme chercheur de terrain, propriétaire foncier ou les deux.",
        },
        {
          title: "Bibliothèque de ressources",
          description:
            "Des modèles de bail, d'entente de stationnement et de location à court terme à télécharger, de courts guides et des liens vers des organismes officiels.",
        },
      ],
      architecture: [
        "Interface en Next.js et React, avec des routes distinctes pour l'anglais et le français canadien.",
        "API REST séparée et versionnée qui fournit les annonces page par page.",
        "Services Node.js et Express, avec MongoDB pour la persistance des données.",
        "Consentement aux témoins qui laisse désactivés les outils facultatifs, comme les cartes, la protection antipourriel et l'analytique, jusqu'à l'accord du visiteur.",
      ],
      contributions: [
        "Développement d'environ 70 % des fonctionnalités, avec l'aide de responsables expérimentés et d'autres bénévoles.",
        "Échanges avec les parties prenantes sur les exigences du projet.",
        "Participation à la programmation, à la revue de code et au déploiement.",
        "Travail sur les principaux parcours en Next.js et React : publication de terrains et de mini-maisons, recherche et filtres, pages de propriété, clavardage entre personnes jumelées et calculatrice financière.",
        "Travail sur les services Node.js et Express qui les alimentent, avec MongoDB pour la persistance des données.",
        "Participation à la livraison du site en anglais et en français canadien.",
      ],
      commitCharts: [
        {
          src: "/images/projects/landmatch-commits-backend.png",
          caption: "Backend : 152 commits, le plus grand nombre parmi tous les contributeurs (GitHub, décembre 2026)",
        },
        {
          src: "/images/projects/landmatch-commits-frontend.png",
          caption: "Frontend : 243 commits, le plus grand nombre parmi tous les contributeurs (GitHub, décembre 2026)",
        },
      ],
      process:
        "La première version a été écrite à la main. Depuis un an, nous utilisons des outils de programmation assistée par IA (Claude, GitHub Copilot et Gemini) pour développer la plateforme.",
    },
    es: {
      summary:
        "LandMatch es una plataforma bilingüe de LandSeed que conecta a personas que buscan un terreno para su casa pequeña con propietarios de terrenos en todo Canadá. Como desarrollador Full Stack voluntario, desarrollé alrededor del 70 % de sus funciones, con la ayuda de líderes sénior y otros voluntarios.",
      facts: [
        { label: "Rol", value: "Desarrollador Full Stack (voluntario)" },
        { label: "Organización", value: "LandSeed" },
        { label: "Período", value: "2025 – presente" },
        { label: "Estado", value: "En línea en matchland.org" },
        { label: "Idiomas del sitio", value: "Inglés y francés" },
        { label: "Código fuente", value: "Privado" },
      ],
      problem:
        "Las casas pequeñas son una forma más asequible y sostenible de vivir, pero encontrar un terreno donde se puedan instalar legalmente es un gran obstáculo en Canadá. Quienes buscan terreno deben averiguar por su cuenta la ubicación, la zonificación y los servicios públicos, mientras que los propietarios de terrenos adecuados no tienen una forma sencilla de llegar a inquilinos responsables. LandMatch reúne a ambos en una sola plataforma.",
      audience: [
        "Personas que buscan terreno según la ubicación, el precio, el tipo de contrato y los servicios disponibles.",
        "Propietarios que publican su terreno para llegar a quienes necesitan un lugar para su casa pequeña.",
      ],
      features: [
        {
          title: "Publicación de terrenos y casas pequeñas",
          description:
            "El centro de la plataforma: los miembros publican su propio terreno o casa pequeña, con los datos que la otra parte necesita para decidir.",
        },
        {
          title: "Chat entre coincidencias",
          description:
            "Una función más reciente: cuando hay una coincidencia, ambas partes pueden chatear para hablar de los detalles.",
        },
        {
          title: "Búsqueda y vista de mapa",
          description:
            "Anuncios paginados con búsqueda, tanto de terrenos como de casas pequeñas. Los terrenos también se pueden ver en un mapa.",
        },
        {
          title: "Filtros detallados",
          description:
            "Los terrenos se filtran por provincia o territorio, rango de alquiler, tipo de ubicación, tipo de contrato, comodidades, accesibilidad, servicios cercanos y servicios públicos.",
        },
        {
          title: "Páginas de propiedad",
          description:
            "Cada anuncio de terreno muestra el precio, las dimensiones, las condiciones del contrato, los servicios públicos y las reglas sobre mascotas y jardinería. Se puede guardar, compartir, programar una visita, contactar al propietario o expresar interés.",
        },
        {
          title: "Calculadora financiera para casas pequeñas",
          description:
            "Estima el rendimiento y la financiación según el modelo, los costos de instalación, las opciones, el pago inicial, la tasa de interés, el plazo del préstamo, los costos operativos, la inflación y los impuestos.",
        },
        {
          title: "Cuentas con dos roles",
          description:
            "El registro se hace por correo o con Google, como persona que busca terreno, propietario o ambos.",
        },
        {
          title: "Biblioteca de recursos",
          description:
            "Modelos descargables de contrato de terreno, estacionamiento y alquiler a corto plazo, guías breves y enlaces a organismos oficiales.",
        },
      ],
      architecture: [
        "Interfaz en Next.js y React, con rutas separadas para inglés y francés canadiense.",
        "API REST independiente y versionada que entrega los anuncios página por página.",
        "Servicios en Node.js y Express, con MongoDB para la persistencia de datos.",
        "Consentimiento de cookies que mantiene desactivadas las herramientas opcionales, como mapas, protección contra spam y analítica, hasta que el visitante acepta.",
      ],
      contributions: [
        "Desarrollo de alrededor del 70 % de las funciones, con la ayuda de líderes sénior y otros voluntarios.",
        "Conversaciones con las partes interesadas sobre los requisitos del proyecto.",
        "Participación en la programación, la revisión de código y el despliegue.",
        "Trabajo en los flujos principales en Next.js y React: publicación de terrenos y casas pequeñas, búsqueda y filtros, páginas de propiedad, chat entre coincidencias y calculadora financiera.",
        "Trabajo en los servicios de Node.js y Express que los alimentan, con MongoDB para la persistencia de datos.",
        "Participación en la entrega del sitio en inglés y francés canadiense.",
      ],
      commitCharts: [
        {
          src: "/images/projects/landmatch-commits-backend.png",
          caption: "Backend: 152 commits, la mayor cantidad entre todos los colaboradores (GitHub, diciembre de 2026)",
        },
        {
          src: "/images/projects/landmatch-commits-frontend.png",
          caption: "Frontend: 243 commits, la mayor cantidad entre todos los colaboradores (GitHub, diciembre de 2026)",
        },
      ],
      process:
        "La primera versión se escribió a mano. Durante el último año hemos usado herramientas de programación con IA (Claude, GitHub Copilot y Gemini) para desarrollar la plataforma.",
    },
  },
};
