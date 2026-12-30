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
        "LandMatch is a bilingual platform by LandSeed that connects people looking for a place to put a tiny home with land owners across Canada. I contribute as a volunteer Full Stack Developer.",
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
          title: "Land and tiny home listings",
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
        "Build React components for the user interface.",
        "Implement Node.js backend services.",
        "Work with MongoDB for data persistence.",
      ],
    },
    fr: {
      summary:
        "LandMatch est une plateforme bilingue de LandSeed qui met en relation des personnes cherchant un terrain pour leur mini-maison et des propriétaires fonciers partout au Canada. J'y contribue comme développeur Full Stack bénévole.",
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
          title: "Annonces de terrains et de mini-maisons",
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
        "Création de composants React pour l'interface utilisateur.",
        "Développement de services backend en Node.js.",
        "Utilisation de MongoDB pour la persistance des données.",
      ],
    },
    es: {
      summary:
        "LandMatch es una plataforma bilingüe de LandSeed que conecta a personas que buscan un terreno para su casa pequeña con propietarios de terrenos en todo Canadá. Contribuyo como desarrollador Full Stack voluntario.",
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
          title: "Anuncios de terrenos y casas pequeñas",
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
        "Creación de componentes de React para la interfaz de usuario.",
        "Desarrollo de servicios backend en Node.js.",
        "Uso de MongoDB para la persistencia de datos.",
      ],
    },
  },
};
