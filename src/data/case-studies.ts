import type { CaseStudy, Locale } from "@/types";

/**
 * Long-form write-ups shown on /projects/[slug], keyed by project slug.
 * "features" and "architecture" describe the product as it works today;
 * "contributions" lists only what Andres personally worked on.
 */
export const caseStudies: Record<string, Record<Locale, CaseStudy>> = {
  "yb-publicidad": {
    en: {
      summary:
        "The website of YB Publicidad, a company in Bogotá, Colombia, that designs, produces and installs advertising material. I did the whole project on my own, from talking with stakeholders to design, development and promotion, and also built a Node.js intranet for its customers and employees.",
      facts: [
        { label: "Role", value: "Full Stack Developer (freelance)" },
        { label: "Client", value: "YB Publicidad" },
        { label: "Period", value: "Freelance work, 2019 – 2022" },
        { label: "Status", value: "Live with my design" },
        { label: "Site language", value: "Spanish" },
        { label: "Platform", value: "WordPress, with a Node.js intranet" },
      ],
      problem:
        "YB Publicidad makes many different products, from safety signs and storefront signs to vinyl, trophies and business cards. Customers need to see quickly whether the company makes what they want, and have an easy way to ask for a quote. Behind the site, the team also needed a way to organize the work that comes in.",
      audience: [
        "Businesses and residential complexes that need signs, vinyl or promotional material.",
        "Customers who would rather talk to an advisor before they order.",
        "Employees, who used the intranet to manage their work.",
      ],
      features: [
        {
          title: "Home page built to win customers",
          description:
            "Presents the services, the company's experience and its clients on one page, with contact buttons along the way.",
        },
        {
          title: "A page for each product line",
          description:
            "Safety signage, vinyl, storefront signs and promotional items each have their own page with the reasons to choose the company and photos of finished work.",
        },
        {
          title: "Call-back request",
          description:
            "A short form asks for a name, email and phone number so an advisor can call. It explains how the data is used and links to the privacy policy.",
        },
        {
          title: "Direct contact channels",
          description:
            "WhatsApp opens with a message already started, next to email and a link to the shop's location on Google Maps.",
        },
      ],
      architecture: [
        "WordPress site with page layouts built in Divi.",
        "A shared page structure for the four product lines, so they look and work the same way.",
        "Google reCAPTCHA on the site to protect the contact form from spam.",
        "Google Analytics to measure visits.",
        "An intranet with a Node.js back end, separate from the public site.",
      ],
      contributions: [
        "Did the whole project alone, from the first conversations to launch.",
        "Spoke with stakeholders to find out what the company and its customers needed.",
        "Built a prototype, then designed and developed the full website.",
        "Built the Node.js intranet for customers and employees, with a task queue and work management.",
        "Produced advertising campaigns on Facebook, Google and TikTok, with up to 125K views.",
      ],
    },
    fr: {
      summary:
        "Le site web de YB Publicidad, une entreprise de Bogotá, en Colombie, qui conçoit, produit et installe du matériel publicitaire. J'ai réalisé tout le projet seul, des échanges avec les parties prenantes à la conception, au développement et à la promotion, et j'ai aussi créé un intranet en Node.js pour ses clients et ses employés.",
      facts: [
        { label: "Rôle", value: "Développeur Full Stack (pigiste)" },
        { label: "Client", value: "YB Publicidad" },
        { label: "Période", value: "Travail à la pige, 2019 – 2022" },
        { label: "Statut", value: "En ligne avec mon design" },
        { label: "Langue du site", value: "Espagnol" },
        { label: "Plateforme", value: "WordPress, avec un intranet en Node.js" },
      ],
      problem:
        "YB Publicidad fabrique des produits très variés, des panneaux de sécurité et des enseignes aux vinyles, aux trophées et aux cartes professionnelles. Les clients doivent voir rapidement si l'entreprise fait ce qu'ils cherchent et pouvoir demander facilement une soumission. En coulisses, l'équipe avait aussi besoin d'un moyen d'organiser le travail reçu.",
      audience: [
        "Les entreprises et les ensembles résidentiels qui ont besoin de panneaux, de vinyles ou d'articles promotionnels.",
        "Les clients qui préfèrent parler à un conseiller avant de commander.",
        "Les employés, qui utilisaient l'intranet pour gérer leur travail.",
      ],
      features: [
        {
          title: "Page d'accueil conçue pour attirer des clients",
          description:
            "Présente les services, l'expérience de l'entreprise et ses clients sur une seule page, avec des boutons de contact tout au long du parcours.",
        },
        {
          title: "Une page par gamme de produits",
          description:
            "La signalisation, les vinyles, les enseignes et les articles promotionnels ont chacun leur page, avec les raisons de choisir l'entreprise et des photos de travaux réalisés.",
        },
        {
          title: "Demande de rappel",
          description:
            "Un court formulaire demande un nom, un courriel et un numéro de téléphone pour qu'un conseiller rappelle. Il explique l'utilisation des données et renvoie à la politique de confidentialité.",
        },
        {
          title: "Moyens de contact directs",
          description:
            "WhatsApp s'ouvre avec un message déjà commencé, à côté du courriel et d'un lien vers l'emplacement de l'atelier sur Google Maps.",
        },
      ],
      architecture: [
        "Site WordPress dont les pages sont mises en forme avec Divi.",
        "Une structure de page commune aux quatre gammes de produits, pour une présentation et un fonctionnement uniformes.",
        "Google reCAPTCHA sur le site pour protéger le formulaire de contact contre les pourriels.",
        "Google Analytics pour mesurer les visites.",
        "Un intranet avec un serveur Node.js, séparé du site public.",
      ],
      contributions: [
        "Réalisation de tout le projet seul, des premiers échanges à la mise en ligne.",
        "Échanges avec les parties prenantes pour cerner les besoins de l'entreprise et de ses clients.",
        "Création d'un prototype, puis conception et développement du site complet.",
        "Création de l'intranet en Node.js pour les clients et les employés, avec une file de tâches et la gestion du travail.",
        "Production de campagnes publicitaires sur Facebook, Google et TikTok, avec jusqu'à 125 000 vues.",
      ],
    },
    es: {
      summary:
        "El sitio web de YB Publicidad, una empresa de Bogotá, Colombia, que diseña, produce e instala material publicitario. Hice todo el proyecto solo, desde las conversaciones con las partes interesadas hasta el diseño, el desarrollo y la promoción, y también creé una intranet en Node.js para sus clientes y empleados.",
      facts: [
        { label: "Rol", value: "Desarrollador Full Stack (independiente)" },
        { label: "Cliente", value: "YB Publicidad" },
        { label: "Período", value: "Trabajo independiente, 2019 – 2022" },
        { label: "Estado", value: "En línea con mi diseño" },
        { label: "Idioma del sitio", value: "Español" },
        { label: "Plataforma", value: "WordPress, con una intranet en Node.js" },
      ],
      problem:
        "YB Publicidad fabrica productos muy distintos, desde señalización y avisos hasta vinilos, trofeos y tarjetas de presentación. Los clientes necesitan ver rápido si la empresa hace lo que buscan y tener una forma sencilla de pedir una cotización. Detrás del sitio, el equipo también necesitaba una manera de organizar el trabajo que llega.",
      audience: [
        "Empresas, negocios y conjuntos residenciales que necesitan señalización, vinilos o material promocional.",
        "Clientes que prefieren hablar con un asesor antes de hacer un pedido.",
        "Empleados, que usaban la intranet para gestionar su trabajo.",
      ],
      features: [
        {
          title: "Página de inicio pensada para captar clientes",
          description:
            "Presenta los servicios, la experiencia de la empresa y sus clientes en una sola página, con botones de contacto a lo largo del recorrido.",
        },
        {
          title: "Una página para cada línea de productos",
          description:
            "Señalización, vinilos, avisos y publicitarios tienen su propia página, con las razones para elegir la empresa y fotos de trabajos terminados.",
        },
        {
          title: "Solicitud de llamada",
          description:
            "Un formulario corto pide nombre, correo y teléfono para que un asesor llame. Explica el uso de los datos y enlaza a la política de privacidad.",
        },
        {
          title: "Canales de contacto directo",
          description:
            "WhatsApp se abre con un mensaje ya iniciado, junto al correo y un enlace a la ubicación del local en Google Maps.",
        },
      ],
      architecture: [
        "Sitio en WordPress con páginas diseñadas en Divi.",
        "Una estructura de página común para las cuatro líneas de productos, para que se vean y funcionen igual.",
        "Google reCAPTCHA en el sitio para proteger el formulario de contacto contra el spam.",
        "Google Analytics para medir las visitas.",
        "Una intranet con backend en Node.js, separada del sitio público.",
      ],
      contributions: [
        "Realización de todo el proyecto en solitario, desde las primeras conversaciones hasta el lanzamiento.",
        "Conversaciones con las partes interesadas para conocer las necesidades de la empresa y de sus clientes.",
        "Creación de un prototipo y, después, diseño y desarrollo del sitio completo.",
        "Creación de la intranet en Node.js para clientes y empleados, con cola de tareas y gestión del trabajo.",
        "Producción de campañas publicitarias en Facebook, Google y TikTok, con hasta 125.000 visualizaciones.",
      ],
    },
  },
  "seguridad-laboral-nasbec": {
    en: {
      summary:
        "The website of Seguridad Laboral Nasbec, a Colombian company that helps businesses run their occupational health and safety programs. I did the whole project on my own, from talking with stakeholders to design, development and promotion.",
      facts: [
        { label: "Role", value: "Freelance Full Stack Developer" },
        { label: "Client", value: "Seguridad Laboral Nasbec" },
        { label: "Period", value: "Weekend project in 2018, freelance work 2019 – 2022" },
        { label: "Status", value: "Live with my design" },
        { label: "Site language", value: "Spanish" },
        { label: "Platform", value: "WordPress with Divi" },
      ],
      problem:
        "Occupational health and safety is a technical field, full of standards, committees and audits. A company looking for help needs to see quickly whether a consultant covers its case and how to reach them. The site had to turn a long list of services into something a visitor can scan in a minute, and make asking for a call easy.",
      audience: [
        "Companies that need to design, set up or follow up on a safety management system.",
        "Employers that need support after a workplace accident or incident.",
        "Teams looking for training on workplace safety, quality and environmental standards.",
      ],
      features: [
        {
          title: "Services at a glance",
          description:
            "Six cards cover advice, accident investigation, follow-up and audits, implementation, training and system design, each with a short list of what it includes.",
        },
        {
          title: "Rotating banner",
          description:
            "Three slides present the main lines of work: management systems, accident investigation and training.",
        },
        {
          title: "Callback request form",
          description:
            "Visitors leave their name, mobile number and email to ask for a call. A simple sum helps keep out automated spam.",
        },
        {
          title: "Company introduction",
          description:
            "A short description of the company next to counters for its years in service and completed projects.",
        },
        {
          title: "Contact details close at hand",
          description:
            "Phone numbers and email sit in a bar at the top of the page and again beside the form.",
        },
      ],
      architecture: [
        "WordPress site with the page layout built in Divi.",
        "One main page that goes from the introduction to the services and the contact form.",
        "CSS for the company's blue and green visual identity.",
        "Responsive layout, with a collapsible menu on phones.",
      ],
      contributions: [
        "Did the whole project alone, from the first conversations to launch.",
        "Spoke with stakeholders to find out what the company needed.",
        "Built a prototype, then designed and developed the full website.",
        "Organized the company's services into six groups that are easy to compare.",
        "Promoted the site on social media.",
      ],
    },
    fr: {
      summary:
        "Le site web de Seguridad Laboral Nasbec, une société colombienne qui aide les entreprises à gérer leurs programmes de santé et de sécurité au travail. J'ai réalisé tout le projet seul, des échanges avec les parties prenantes à la conception, au développement et à la promotion.",
      facts: [
        { label: "Rôle", value: "Développeur Full Stack à la pige" },
        { label: "Client", value: "Seguridad Laboral Nasbec" },
        { label: "Période", value: "Projet de fin de semaine en 2018, travail à la pige de 2019 à 2022" },
        { label: "Statut", value: "En ligne avec mon design" },
        { label: "Langue du site", value: "Espagnol" },
        { label: "Plateforme", value: "WordPress avec Divi" },
      ],
      problem:
        "La santé et la sécurité au travail est un domaine technique, rempli de normes, de comités et d'audits. Une entreprise qui cherche de l'aide doit voir rapidement si un consultant répond à son besoin et comment le joindre. Le site devait transformer une longue liste de services en un contenu qui se parcourt en une minute, et permettre de demander un appel facilement.",
      audience: [
        "Les entreprises qui doivent concevoir, mettre en place ou suivre un système de gestion de la sécurité.",
        "Les employeurs qui ont besoin de soutien après un accident ou un incident de travail.",
        "Les équipes qui cherchent une formation sur les normes de sécurité, de qualité et d'environnement.",
      ],
      features: [
        {
          title: "Services en un coup d'œil",
          description:
            "Six fiches présentent le conseil, les enquêtes sur les accidents, le suivi et les audits, la mise en œuvre, la formation et la conception de systèmes, chacune avec une courte liste de ce qu'elle comprend.",
        },
        {
          title: "Bannière défilante",
          description:
            "Trois diapositives présentent les principaux domaines d'activité : systèmes de gestion, enquêtes sur les accidents et formation.",
        },
        {
          title: "Demande de rappel",
          description:
            "Les visiteurs laissent leur nom, leur numéro de cellulaire et leur courriel pour demander un appel. Une addition simple aide à bloquer les pourriels automatisés.",
        },
        {
          title: "Présentation de l'entreprise",
          description:
            "Une courte description de l'entreprise, accompagnée de compteurs pour ses années de service et ses projets terminés.",
        },
        {
          title: "Coordonnées à portée de main",
          description:
            "Les numéros de téléphone et le courriel figurent dans une barre en haut de la page, puis à côté du formulaire.",
        },
      ],
      architecture: [
        "Site WordPress dont la page est mise en forme avec Divi.",
        "Une page principale qui va de la présentation aux services, puis au formulaire de contact.",
        "CSS pour l'identité visuelle bleue et verte de l'entreprise.",
        "Mise en page adaptative, avec un menu repliable sur téléphone.",
      ],
      contributions: [
        "Réalisation de tout le projet seul, des premiers échanges à la mise en ligne.",
        "Échanges avec les parties prenantes pour cerner les besoins de l'entreprise.",
        "Création d'un prototype, puis conception et développement du site complet.",
        "Organisation des services de l'entreprise en six groupes faciles à comparer.",
        "Promotion du site sur les réseaux sociaux.",
      ],
    },
    es: {
      summary:
        "El sitio web de Seguridad Laboral Nasbec, una empresa colombiana que ayuda a otras empresas a gestionar sus programas de seguridad y salud en el trabajo. Hice todo el proyecto solo, desde las conversaciones con las partes interesadas hasta el diseño, el desarrollo y la promoción.",
      facts: [
        { label: "Rol", value: "Desarrollador Full Stack independiente" },
        { label: "Cliente", value: "Seguridad Laboral Nasbec" },
        { label: "Período", value: "Proyecto de fin de semana en 2018, trabajo independiente 2019 – 2022" },
        { label: "Estado", value: "En línea con mi diseño" },
        { label: "Idioma del sitio", value: "Español" },
        { label: "Plataforma", value: "WordPress con Divi" },
      ],
      problem:
        "La seguridad y salud en el trabajo es un campo técnico, lleno de normas, comités y auditorías. Una empresa que busca ayuda necesita ver rápido si un asesor cubre su caso y cómo contactarlo. El sitio debía convertir una larga lista de servicios en algo que se pueda recorrer en un minuto, y hacer que pedir una llamada fuera fácil.",
      audience: [
        "Empresas que necesitan diseñar, implementar o hacer seguimiento a un sistema de gestión de la seguridad.",
        "Empleadores que necesitan apoyo después de un accidente o incidente laboral.",
        "Equipos que buscan capacitación en normas de seguridad, calidad y medio ambiente.",
      ],
      features: [
        {
          title: "Servicios de un vistazo",
          description:
            "Seis tarjetas presentan la asesoría, la investigación de accidentes, el seguimiento y las auditorías, la implementación, la capacitación y el diseño de sistemas, cada una con una lista breve de lo que incluye.",
        },
        {
          title: "Banner rotativo",
          description:
            "Tres diapositivas presentan las principales líneas de trabajo: sistemas de gestión, investigación de accidentes y capacitaciones.",
        },
        {
          title: "Solicitud de llamada",
          description:
            "Los visitantes dejan su nombre, celular y correo para pedir una llamada. Una suma sencilla ayuda a frenar el spam automático.",
        },
        {
          title: "Presentación de la empresa",
          description:
            "Una descripción breve de la empresa junto a contadores de sus años en servicio y proyectos terminados.",
        },
        {
          title: "Datos de contacto a la mano",
          description:
            "Los teléfonos y el correo aparecen en una barra en la parte superior de la página y de nuevo junto al formulario.",
        },
      ],
      architecture: [
        "Sitio en WordPress con la página diseñada en Divi.",
        "Una página principal que va de la presentación a los servicios y al formulario de contacto.",
        "CSS para la identidad visual azul y verde de la empresa.",
        "Diseño adaptable, con un menú desplegable en teléfonos.",
      ],
      contributions: [
        "Realización de todo el proyecto en solitario, desde las primeras conversaciones hasta el lanzamiento.",
        "Conversaciones con las partes interesadas para conocer las necesidades de la empresa.",
        "Creación de un prototipo y, después, diseño y desarrollo del sitio completo.",
        "Organización de los servicios de la empresa en seis grupos fáciles de comparar.",
        "Promoción del sitio en redes sociales.",
      ],
    },
  },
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
  acrilicol: {
    en: {
      summary:
        "The website of Acrilicol, a supplier of acrylic sheets in Bogotá, Colombia, that ships across the country. I did the whole project on my own, from finding out what the business needed to design, development and promotion, and I keep improving it part-time. Behind the site, a Python service I built generates the company's invoices.",
      facts: [
        { label: "Role", value: "Full Stack Developer" },
        { label: "Client", value: "Acrilicol" },
        { label: "Period", value: "2019 – 2022 (freelance), 2024 – Present (part-time)" },
        { label: "Status", value: "Live at acrilicol.com with my design" },
        { label: "Site language", value: "Spanish" },
        { label: "Source code", value: "Private" },
      ],
      problem:
        "The price of an acrylic sheet depends on its type, thickness and size, so customers need a clear price list before they order. The business also has to answer them quickly and give them an invoice without preparing each one by hand. Acrilicol needed a simple site that brings in customers, and a tool that handles the paperwork behind each sale.",
      audience: [
        "Customers who buy acrylic sheets, and want to compare prices and order quickly.",
        "Customers who need laser cutting or engraving.",
        "The Acrilicol team, who prepare the invoices.",
      ],
      features: [
        {
          title: "Invoice generation",
          description:
            "A Python service creates each invoice as a PDF, ready to print or send by email. It is an internal tool, so it is not shown on the public site.",
        },
        {
          title: "Price list",
          description:
            "Prices for each type of sheet, by thickness and size, are published on the home page, one click away from the first screen.",
        },
        {
          title: "Orders by WhatsApp",
          description:
            "WhatsApp buttons in the menu, on the first screen and in a corner of the page open a chat with the message already started.",
        },
        {
          title: "Call-back request",
          description:
            "Customers who prefer to talk leave their name and phone number in a short form.",
        },
        {
          title: "Laser cutting and engraving",
          description:
            "A section of its own presents the laser service, with a work area of 130 by 250 cm.",
        },
      ],
      architecture: [
        "One-page WordPress site built with Divi.",
        "Separate Python backend service for pricing calculations and for invoices as PDF, print and email.",
        "MySQL database for product and pricing data.",
        "Responsive layout for phones and computers.",
        "Page caching, minified files and images that load only when they are needed.",
      ],
      contributions: [
        "Did the whole project alone, from the first conversations to launch.",
        "Spoke with the business to find out what it and its customers needed.",
        "Built a prototype, then designed and developed the full website.",
        "Built the Python service that generates the invoices.",
        "Manage the MySQL database for products and prices.",
        "Promoted the business on social media.",
        "Keep upgrading the site and its tools. What I am most proud of is seeing customers arrive, and sales and production improve, with each upgrade.",
      ],
    },
    fr: {
      summary:
        "Le site web d'Acrilicol, un fournisseur de feuilles d'acrylique de Bogotá, en Colombie, qui livre dans tout le pays. J'ai réalisé tout le projet seul, de l'analyse des besoins de l'entreprise à la conception, au développement et à la promotion, et je continue de l'améliorer à temps partiel. Derrière le site, un service Python que j'ai développé génère les factures de l'entreprise.",
      facts: [
        { label: "Rôle", value: "Développeur Full Stack" },
        { label: "Client", value: "Acrilicol" },
        { label: "Période", value: "2019 – 2022 (à la pige), 2024 – aujourd'hui (à temps partiel)" },
        { label: "Statut", value: "En ligne sur acrilicol.com avec mon design" },
        { label: "Langue du site", value: "Espagnol" },
        { label: "Code source", value: "Privé" },
      ],
      problem:
        "Le prix d'une feuille d'acrylique dépend de son type, de son épaisseur et de son format. Les clients ont donc besoin d'une liste de prix claire avant de commander. L'entreprise doit aussi leur répondre rapidement et leur remettre une facture sans préparer chacune à la main. Il fallait à Acrilicol un site simple qui attire des clients, et un outil qui s'occupe des documents derrière chaque vente.",
      audience: [
        "Les clients qui achètent des feuilles d'acrylique et veulent comparer les prix et commander rapidement.",
        "Les clients qui ont besoin de découpe ou de gravure au laser.",
        "L'équipe d'Acrilicol, qui prépare les factures.",
      ],
      features: [
        {
          title: "Génération de factures",
          description:
            "Un service Python crée chaque facture en PDF, prête à imprimer ou à envoyer par courriel. C'est un outil interne, il n'apparaît donc pas sur le site public.",
        },
        {
          title: "Liste de prix",
          description:
            "Les prix de chaque type de feuille, selon l'épaisseur et le format, sont publiés sur la page d'accueil, à un clic du premier écran.",
        },
        {
          title: "Commandes par WhatsApp",
          description:
            "Des boutons WhatsApp dans le menu, sur le premier écran et dans un coin de la page ouvrent une conversation avec un message déjà commencé.",
        },
        {
          title: "Demande de rappel",
          description:
            "Les clients qui préfèrent parler laissent leur nom et leur numéro de téléphone dans un court formulaire.",
        },
        {
          title: "Découpe et gravure au laser",
          description:
            "Une section distincte présente le service laser, avec une surface de travail de 130 sur 250 cm.",
        },
      ],
      architecture: [
        "Site WordPress d'une seule page, construit avec Divi.",
        "Service Python séparé pour le calcul des prix et pour les factures en PDF, à imprimer ou à envoyer par courriel.",
        "Base de données MySQL pour les produits et les prix.",
        "Mise en page adaptée aux téléphones et aux ordinateurs.",
        "Mise en cache des pages, fichiers minifiés et images chargées seulement au besoin.",
      ],
      contributions: [
        "Réalisation de tout le projet seul, des premiers échanges à la mise en ligne.",
        "Échanges avec l'entreprise pour cerner ses besoins et ceux de ses clients.",
        "Création d'un prototype, puis conception et développement du site complet.",
        "Développement du service Python qui génère les factures.",
        "Gestion de la base de données MySQL des produits et des prix.",
        "Promotion de l'entreprise sur les réseaux sociaux.",
        "Amélioration continue du site et de ses outils. Ma plus grande fierté est de voir les clients arriver, et les ventes et la production s'améliorer, à chaque mise à niveau.",
      ],
    },
    es: {
      summary:
        "El sitio web de Acrilicol, un proveedor de láminas de acrílico de Bogotá, Colombia, con envíos a todo el país. Hice todo el proyecto solo, desde conocer las necesidades del negocio hasta el diseño, el desarrollo y la promoción, y lo sigo mejorando a tiempo parcial. Detrás del sitio, un servicio en Python que desarrollé genera las facturas de la empresa.",
      facts: [
        { label: "Rol", value: "Desarrollador Full Stack" },
        { label: "Cliente", value: "Acrilicol" },
        { label: "Período", value: "2019 – 2022 (freelance), 2024 – presente (a tiempo parcial)" },
        { label: "Estado", value: "En línea en acrilicol.com con mi diseño" },
        { label: "Idioma del sitio", value: "Español" },
        { label: "Código fuente", value: "Privado" },
      ],
      problem:
        "El precio de una lámina de acrílico depende del tipo, el grosor y el tamaño, así que los clientes necesitan una lista de precios clara antes de hacer un pedido. El negocio también tiene que responderles rápido y entregarles una factura sin preparar cada una a mano. Acrilicol necesitaba un sitio sencillo que atrajera clientes y una herramienta que se encargara de los documentos detrás de cada venta.",
      audience: [
        "Clientes que compran láminas de acrílico y quieren comparar precios y hacer su pedido rápido.",
        "Clientes que necesitan corte o grabado láser.",
        "El equipo de Acrilicol, que prepara las facturas.",
      ],
      features: [
        {
          title: "Generación de facturas",
          description:
            "Un servicio en Python crea cada factura en PDF, lista para imprimir o enviar por correo. Es una herramienta interna, por eso no aparece en el sitio público.",
        },
        {
          title: "Lista de precios",
          description:
            "Los precios de cada tipo de lámina, por grosor y tamaño, están publicados en la página de inicio, a un clic de la primera pantalla.",
        },
        {
          title: "Pedidos por WhatsApp",
          description:
            "Los botones de WhatsApp en el menú, en la primera pantalla y en una esquina de la página abren un chat con el mensaje ya empezado.",
        },
        {
          title: "Solicitud de llamada",
          description:
            "Los clientes que prefieren hablar dejan su nombre y su teléfono en un formulario corto.",
        },
        {
          title: "Corte y grabado láser",
          description:
            "Una sección propia presenta el servicio láser, con un área de trabajo de 130 por 250 cm.",
        },
      ],
      architecture: [
        "Sitio en WordPress de una sola página, construido con Divi.",
        "Servicio independiente en Python para el cálculo de precios y para las facturas en PDF, impresas o por correo.",
        "Base de datos MySQL para los productos y los precios.",
        "Diseño adaptable a teléfonos y computadores.",
        "Caché de páginas, archivos minificados e imágenes que se cargan solo cuando se necesitan.",
      ],
      contributions: [
        "Realización de todo el proyecto en solitario, desde las primeras conversaciones hasta el lanzamiento.",
        "Conversaciones con el negocio para conocer sus necesidades y las de sus clientes.",
        "Creación de un prototipo y, después, diseño y desarrollo del sitio completo.",
        "Desarrollo del servicio en Python que genera las facturas.",
        "Administración de la base de datos MySQL de productos y precios.",
        "Promoción del negocio en redes sociales.",
        "Mejora continua del sitio y de sus herramientas. Lo que más me enorgullece es ver que llegan clientes y que las ventas y la producción mejoran con cada actualización.",
      ],
    },
  },
  liceocervantes: {
    en: {
      summary:
        "The website of Liceo de Cervantes Norte, a bilingual school in Bogotá, Colombia. I designed, built and promoted it, starting from conversations with stakeholders, and maintained it for six years. The school's design department provided the images and videos, and the admissions department and the Rector provided the text. The site reached more than 10,000 visitors a month.",
      facts: [
        { label: "Role", value: "IT Senior Technician & Web Developer" },
        { label: "Organization", value: "Liceo de Cervantes Norte" },
        { label: "Period", value: "2013 – 2019" },
        { label: "Status", value: "Live with my original design; the school updates the content" },
        { label: "Site languages", value: "Spanish, with pages in English" },
        { label: "Platform", value: "WordPress" },
      ],
      problem:
        "A school website has to do several jobs at once. Families who are choosing a school want to know what it offers and how to apply, while families already enrolled need calendars, menus, forms and news. All of it has to be easy to find on one site.",
      audience: [
        "Prospective families, who compare schools and want to start an application.",
        "Current students and parents, who look for the calendar, school services, publications and the academic platform.",
        "Alumni and job applicants, who want to stay in touch with the school or work there.",
      ],
      features: [
        {
          title: "Step-by-step admissions",
          description:
            "The admissions page breaks the process into numbered steps, from the first form to the result, followed by answers to frequent questions.",
        },
        {
          title: "Interactive campus map",
          description:
            "An aerial photo of the campus with a pin for each space, such as the library, chapel, sports centre and athletics track.",
        },
        {
          title: "School history timeline",
          description:
            "The story of the school since 1934, told as an illustrated timeline in Spanish and English.",
        },
        {
          title: "Quick access for families",
          description:
            "Shortcuts on the home page to the calendar, the academic platform, publications, facilities and the bilingual program.",
        },
        {
          title: "School services",
          description:
            "Separate pages for the restaurant, transport, library, infirmary and after-school activities.",
        },
        {
          title: "Contact channels",
          description:
            "A WhatsApp button on every page, a location map, a suggestions and complaints form, and a job application form.",
        },
      ],
      architecture: [
        "WordPress site with page layouts built in Elementor.",
        "PHP and MySQL behind WordPress, with CSS for the school's visual identity.",
        "Responsive layouts for phones, tablets and computers.",
        "Optimized scripts and images that load only when they are needed.",
        "Links to the school's separate academic platform, which also hosts the suggestions form.",
      ],
      contributions: [
        "Took the website from the first conversations to launch, as its only web designer and developer.",
        "Spoke with stakeholders to find out what the school and its families needed.",
        "Built a prototype, then designed and developed the full website.",
        "Worked with the design department, which provided the images and videos, and with the admissions department and the Rector, who provided the text.",
        "Maintained the site for six years. The current site still uses my original design, with newer information added by the school.",
        "Promoted the school on social media, where engagement grew by 50%.",
        "Helped increase student admissions by 20% through the school's digital presence.",
        "Managed the IT infrastructure for the entire school alongside the website.",
      ],
    },
    fr: {
      summary:
        "Le site web du Liceo de Cervantes Norte, une école bilingue de Bogotá, en Colombie. Je l'ai conçu, développé et promu, à partir d'échanges avec les parties prenantes, puis je l'ai entretenu pendant six ans. Le service de design de l'école a fourni les images et les vidéos, et le service des admissions et le recteur ont fourni les textes. Le site a dépassé les 10 000 visiteurs par mois.",
      facts: [
        { label: "Rôle", value: "Technicien informatique principal et développeur web" },
        { label: "Organisation", value: "Liceo de Cervantes Norte" },
        { label: "Période", value: "2013 – 2019" },
        { label: "Statut", value: "En ligne avec mon design original; l'école met à jour le contenu" },
        { label: "Langues du site", value: "Espagnol, avec des pages en anglais" },
        { label: "Plateforme", value: "WordPress" },
      ],
      problem:
        "Le site d'une école doit remplir plusieurs rôles à la fois. Les familles qui choisissent une école veulent savoir ce qu'elle offre et comment s'inscrire, tandis que celles dont les enfants y étudient déjà ont besoin de calendriers, de menus, de formulaires et de nouvelles. Tout doit être facile à trouver sur un seul site.",
      audience: [
        "Les futures familles, qui comparent les écoles et veulent commencer une demande d'admission.",
        "Les élèves et leurs parents, qui cherchent le calendrier, les services, les publications et la plateforme scolaire.",
        "Les anciens élèves et les candidats à un emploi, qui veulent garder le contact avec l'école ou y travailler.",
      ],
      features: [
        {
          title: "Admissions étape par étape",
          description:
            "La page d'admission présente le processus en étapes numérotées, du premier formulaire jusqu'au résultat, suivies de réponses aux questions fréquentes.",
        },
        {
          title: "Carte interactive du campus",
          description:
            "Une photo aérienne du campus avec un repère pour chaque lieu, comme la bibliothèque, la chapelle, le centre sportif et la piste d'athlétisme.",
        },
        {
          title: "Histoire de l'école",
          description:
            "L'histoire de l'école depuis 1934, racontée dans une ligne du temps illustrée, en espagnol et en anglais.",
        },
        {
          title: "Accès rapide pour les familles",
          description:
            "Des raccourcis sur la page d'accueil vers le calendrier, la plateforme scolaire, les publications, les installations et le programme bilingue.",
        },
        {
          title: "Services de l'école",
          description:
            "Des pages distinctes pour le restaurant, le transport, la bibliothèque, l'infirmerie et les activités parascolaires.",
        },
        {
          title: "Moyens de contact",
          description:
            "Un bouton WhatsApp sur chaque page, une carte de localisation, un formulaire de suggestions et de plaintes, et un formulaire de candidature.",
        },
      ],
      architecture: [
        "Site WordPress dont les pages sont mises en forme avec Elementor.",
        "PHP et MySQL derrière WordPress, avec du CSS pour l'identité visuelle de l'école.",
        "Mises en page adaptées aux téléphones, aux tablettes et aux ordinateurs.",
        "Scripts optimisés et images chargées seulement au besoin.",
        "Liens vers la plateforme scolaire séparée de l'école, qui héberge aussi le formulaire de suggestions.",
      ],
      contributions: [
        "Réalisation du site, des premiers échanges à la mise en ligne, comme seul concepteur web et développeur.",
        "Échanges avec les parties prenantes pour cerner les besoins de l'école et des familles.",
        "Création d'un prototype, puis conception et développement du site complet.",
        "Collaboration avec le service de design, qui a fourni les images et les vidéos, ainsi qu'avec le service des admissions et le recteur, qui ont fourni les textes.",
        "Entretien du site pendant six ans. Le site actuel conserve mon design original, avec des renseignements plus récents ajoutés par l'école.",
        "Promotion de l'école sur les réseaux sociaux, où l'engagement a augmenté de 50 %.",
        "Contribution à une hausse de 20 % des admissions grâce à la présence numérique de l'école.",
        "Gestion de l'infrastructure informatique de toute l'école, en plus du site.",
      ],
    },
    es: {
      summary:
        "El sitio web del Liceo de Cervantes Norte, un colegio bilingüe de Bogotá, Colombia. Lo diseñé, desarrollé y promocioné a partir de conversaciones con las partes interesadas, y lo mantuve durante seis años. El departamento de diseño del colegio aportó las imágenes y los videos, y el departamento de admisiones y el rector aportaron los textos. El sitio superó los 10.000 visitantes al mes.",
      facts: [
        { label: "Rol", value: "Técnico sénior de TI y desarrollador web" },
        { label: "Organización", value: "Liceo de Cervantes Norte" },
        { label: "Período", value: "2013 – 2019" },
        { label: "Estado", value: "En línea con mi diseño original; el colegio actualiza el contenido" },
        { label: "Idiomas del sitio", value: "Español, con páginas en inglés" },
        { label: "Plataforma", value: "WordPress" },
      ],
      problem:
        "El sitio web de un colegio cumple varias funciones a la vez. Las familias que están eligiendo colegio quieren saber qué ofrece y cómo inscribirse, mientras que las que ya forman parte de él necesitan calendarios, menús, formularios y noticias. Todo debe ser fácil de encontrar en un solo sitio.",
      audience: [
        "Familias interesadas, que comparan colegios y quieren iniciar el proceso de admisión.",
        "Estudiantes y padres, que buscan el calendario, los servicios, las publicaciones y la plataforma académica.",
        "Egresados y aspirantes a un empleo, que quieren seguir en contacto con el colegio o trabajar en él.",
      ],
      features: [
        {
          title: "Admisiones paso a paso",
          description:
            "La página de admisiones divide el proceso en pasos numerados, desde el primer formulario hasta el resultado, seguidos de respuestas a las preguntas frecuentes.",
        },
        {
          title: "Mapa interactivo del campus",
          description:
            "Una foto aérea del campus con un marcador para cada espacio, como la biblioteca, la capilla, el coliseo y la cancha de atletismo.",
        },
        {
          title: "Historia del colegio",
          description:
            "La historia del colegio desde 1934, contada en una línea de tiempo ilustrada, en español e inglés.",
        },
        {
          title: "Acceso rápido para las familias",
          description:
            "Accesos directos en la página de inicio al calendario, la plataforma académica, las publicaciones, las instalaciones y el programa de bilingüismo.",
        },
        {
          title: "Servicios escolares",
          description:
            "Páginas separadas para el restaurante, el transporte, la biblioteca, la enfermería y las actividades extracurriculares.",
        },
        {
          title: "Canales de contacto",
          description:
            "Un botón de WhatsApp en todas las páginas, un mapa de ubicación, un buzón de sugerencias y reclamos, y un formulario para trabajar en el colegio.",
        },
      ],
      architecture: [
        "Sitio en WordPress con páginas diseñadas en Elementor.",
        "PHP y MySQL detrás de WordPress, con CSS para la identidad visual del colegio.",
        "Diseño adaptable a teléfonos, tabletas y computadores.",
        "Scripts optimizados e imágenes que se cargan solo cuando se necesitan.",
        "Enlaces a la plataforma académica independiente del colegio, que también aloja el buzón de sugerencias.",
      ],
      contributions: [
        "Realización del sitio, desde las primeras conversaciones hasta el lanzamiento, como único diseñador web y desarrollador.",
        "Conversaciones con las partes interesadas para conocer las necesidades del colegio y de las familias.",
        "Creación de un prototipo y, después, diseño y desarrollo del sitio completo.",
        "Trabajo con el departamento de diseño, que aportó las imágenes y los videos, y con el departamento de admisiones y el rector, que aportaron los textos.",
        "Mantenimiento del sitio durante seis años. El sitio actual conserva mi diseño original, con información más reciente añadida por el colegio.",
        "Promoción del colegio en redes sociales, donde la interacción aumentó un 50 %.",
        "Contribución a un aumento del 20 % en las admisiones gracias a la presencia digital del colegio.",
        "Administración de la infraestructura de TI de todo el colegio, además del sitio.",
      ],
    },
  },
  tuwatch: {
    en: {
      summary:
        "TuWatch.co is an online watch store in Bogotá, Colombia, selling watches, smartwatches and spare straps. I did the whole project on my own, from talking with stakeholders to design, development and promotion. The social media campaign I launched helped sales grow to 60,000 CAD a year.",
      facts: [
        { label: "Role", value: "Full Stack Developer (freelance)" },
        { label: "Client", value: "TuWatch.co, Bogotá, Colombia" },
        { label: "Period", value: "2019 – 2022" },
        { label: "Status", value: "Live with my design" },
        { label: "Site language", value: "Spanish" },
        { label: "Platform", value: "WordPress and WooCommerce" },
      ],
      problem:
        "Buying a watch online from a small store takes trust. Shoppers cannot try the watch on, and many would rather not pay before it arrives. The store had to show each product in detail, make delivery and warranty terms clear, and keep a real person within reach.",
      audience: [
        "Shoppers in Bogotá, who can order online and pay when the watch arrives.",
        "Shoppers in other Colombian cities, who pay in advance and get free shipping.",
        "Watch owners, who need a spare strap for a model they already have.",
      ],
      features: [
        {
          title: "Catalogue by gender and type",
          description:
            "Menus lead to men's and women's watches and to types such as quartz, smartwatch, sport and automatic, with a separate section for spare parts.",
        },
        {
          title: "Detailed product pages",
          description:
            "Each watch has a photo gallery, functions, materials, dimensions and warranty terms, and several also have videos.",
        },
        {
          title: "Guided purchase",
          description:
            "The product page asks the shopper to choose a colour first, then add the watch to the cart. The cart is the first of two steps to place the order.",
        },
        {
          title: "Cash on delivery",
          description:
            "Banners on the home, category and product pages explain that orders in Bogotá can be paid on arrival, with free prepaid shipping to other cities.",
        },
        {
          title: "Warranty and returns",
          description:
            "A three-month warranty is shown on the home page and on watch pages, with a full policy for exchanges and returns.",
        },
        {
          title: "Help on WhatsApp",
          description:
            "A WhatsApp button stays on screen while people browse, and the footer links to the store's social networks.",
        },
      ],
      architecture: [
        "WordPress site with page layouts built in Divi.",
        "WooCommerce for the products, categories, colour options and cart.",
        "JavaScript and jQuery on the front end.",
        "MySQL database behind the store.",
        "Responsive layouts for phones, tablets and computers.",
        "Google Site Kit and Tag Manager to measure visits.",
      ],
      contributions: [
        "Did the whole project alone, from the first conversations to launch.",
        "Spoke with stakeholders to find out what the store and its customers needed.",
        "Built a prototype, then designed the store that is still online today.",
        "Developed the front end and the back end, and managed the database.",
        "Promoted the store with a social media campaign that helped sales grow to 60,000 CAD a year.",
      ],
    },
    fr: {
      summary:
        "TuWatch.co est une boutique en ligne de Bogotá, en Colombie, qui vend des montres, des montres intelligentes et des bracelets de rechange. J'ai réalisé tout le projet seul, des échanges avec les parties prenantes à la conception, au développement et à la promotion. La campagne que j'ai lancée sur les réseaux sociaux a aidé les ventes à atteindre 60 000 CAD par an.",
      facts: [
        { label: "Rôle", value: "Développeur Full Stack (pigiste)" },
        { label: "Client", value: "TuWatch.co, Bogotá, Colombie" },
        { label: "Période", value: "2019 – 2022" },
        { label: "Statut", value: "En ligne avec mon design" },
        { label: "Langue du site", value: "Espagnol" },
        { label: "Plateforme", value: "WordPress et WooCommerce" },
      ],
      problem:
        "Acheter une montre en ligne dans une petite boutique demande de la confiance. On ne peut pas l'essayer, et beaucoup de gens préfèrent ne pas payer avant de la recevoir. La boutique devait présenter chaque produit en détail, expliquer clairement la livraison et la garantie, et permettre de joindre facilement une vraie personne.",
      audience: [
        "Les clients de Bogotá, qui peuvent commander en ligne et payer à la réception de la montre.",
        "Les clients des autres villes de Colombie, qui paient d'avance et profitent de la livraison gratuite.",
        "Les personnes qui ont déjà une montre et cherchent un bracelet de rechange pour leur modèle.",
      ],
      features: [
        {
          title: "Catalogue par genre et par type",
          description:
            "Les menus mènent aux montres pour hommes et pour femmes et à des types comme quartz, intelligente, sport et automatique, avec une section distincte pour les pièces de rechange.",
        },
        {
          title: "Pages de produit détaillées",
          description:
            "Chaque montre a une galerie de photos, ses fonctions, ses matériaux, ses dimensions et les conditions de garantie. Plusieurs ont aussi des vidéos.",
        },
        {
          title: "Achat guidé",
          description:
            "La page de produit invite d'abord à choisir une couleur, puis à ajouter la montre au panier. Le panier est la première des deux étapes de la commande.",
        },
        {
          title: "Paiement à la livraison",
          description:
            "Des bannières sur la page d'accueil et les pages de catégorie et de produit expliquent que les commandes à Bogotá peuvent être payées à la réception, et que la livraison prépayée est gratuite dans les autres villes.",
        },
        {
          title: "Garantie et retours",
          description:
            "Une garantie de trois mois est affichée sur la page d'accueil et les pages des montres, avec une politique complète d'échange et de retour.",
        },
        {
          title: "Aide sur WhatsApp",
          description:
            "Un bouton WhatsApp reste visible pendant la navigation, et le pied de page renvoie aux réseaux sociaux de la boutique.",
        },
      ],
      architecture: [
        "Site WordPress dont les pages sont mises en forme avec Divi.",
        "WooCommerce pour les produits, les catégories, les choix de couleur et le panier.",
        "JavaScript et jQuery côté client.",
        "Base de données MySQL derrière la boutique.",
        "Mises en page adaptées aux téléphones, aux tablettes et aux ordinateurs.",
        "Google Site Kit et Tag Manager pour mesurer les visites.",
      ],
      contributions: [
        "Réalisation de tout le projet seul, des premiers échanges à la mise en ligne.",
        "Échanges avec les parties prenantes pour cerner les besoins de la boutique et de ses clients.",
        "Création d'un prototype, puis conception de la boutique encore en ligne aujourd'hui.",
        "Développement du frontend et du backend, et gestion de la base de données.",
        "Promotion de la boutique par une campagne sur les réseaux sociaux qui a aidé les ventes à atteindre 60 000 CAD par an.",
      ],
    },
    es: {
      summary:
        "TuWatch.co es una tienda en línea de Bogotá, Colombia, que vende relojes, smartwatches y pulsos de repuesto. Hice todo el proyecto solo, desde las conversaciones con las partes interesadas hasta el diseño, el desarrollo y la promoción. La campaña que lancé en redes sociales ayudó a que las ventas llegaran a 60.000 CAD al año.",
      facts: [
        { label: "Rol", value: "Desarrollador Full Stack (freelance)" },
        { label: "Cliente", value: "TuWatch.co, Bogotá, Colombia" },
        { label: "Período", value: "2019 – 2022" },
        { label: "Estado", value: "En línea con mi diseño" },
        { label: "Idioma del sitio", value: "Español" },
        { label: "Plataforma", value: "WordPress y WooCommerce" },
      ],
      problem:
        "Comprar un reloj en línea en una tienda pequeña requiere confianza. El cliente no puede probárselo y muchas personas prefieren no pagar antes de recibirlo. La tienda debía mostrar cada producto en detalle, explicar con claridad el envío y la garantía, y ofrecer una forma fácil de hablar con una persona real.",
      audience: [
        "Clientes de Bogotá, que pueden pedir en línea y pagar al recibir el reloj.",
        "Clientes de otras ciudades de Colombia, que pagan por adelantado y tienen envío gratis.",
        "Personas que ya tienen un reloj y necesitan un pulso de repuesto para su modelo.",
      ],
      features: [
        {
          title: "Catálogo por género y tipo",
          description:
            "Los menús llevan a relojes para hombre y mujer y a tipos como quartz, smartwatch, deportivo y automático, con una sección aparte para repuestos.",
        },
        {
          title: "Páginas de producto detalladas",
          description:
            "Cada reloj tiene galería de fotos, funciones, materiales, dimensiones y condiciones de garantía, y varios también tienen videos.",
        },
        {
          title: "Compra guiada",
          description:
            "La página de producto pide primero elegir un color y luego añadir el reloj al carrito. El carrito es el primero de los dos pasos para hacer el pedido.",
        },
        {
          title: "Pago contra entrega",
          description:
            "Los avisos en la página de inicio y en las de categoría y producto explican que los pedidos en Bogotá se pueden pagar al recibirlos, y que el envío a otras ciudades es gratis con pago previo.",
        },
        {
          title: "Garantía y devoluciones",
          description:
            "La garantía de tres meses aparece en la página de inicio y en las páginas de los relojes, con una política completa de cambios y devoluciones.",
        },
        {
          title: "Atención por WhatsApp",
          description:
            "Un botón de WhatsApp permanece visible durante la navegación, y el pie de página enlaza a las redes sociales de la tienda.",
        },
      ],
      architecture: [
        "Sitio en WordPress con páginas diseñadas en Divi.",
        "WooCommerce para los productos, las categorías, las opciones de color y el carrito.",
        "JavaScript y jQuery en el frontend.",
        "Base de datos MySQL detrás de la tienda.",
        "Diseño adaptable a teléfonos, tabletas y computadores.",
        "Google Site Kit y Tag Manager para medir las visitas.",
      ],
      contributions: [
        "Realización de todo el proyecto en solitario, desde las primeras conversaciones hasta el lanzamiento.",
        "Conversaciones con las partes interesadas para conocer las necesidades de la tienda y de sus clientes.",
        "Creación de un prototipo y, después, diseño de la tienda que sigue en línea hoy.",
        "Desarrollo del frontend y el backend, y administración de la base de datos.",
        "Promoción de la tienda con una campaña en redes sociales que ayudó a que las ventas llegaran a 60.000 CAD al año.",
      ],
    },
  },
};
