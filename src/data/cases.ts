import forjaCover from "../assets/img/forja-cover-v2.png";
import forjaSession from "../assets/img/forja/09-sesion-pecho.jpg";
import forjaAiHistory from "../assets/img/forja/08-ia-planificacion-historial.jpg";
import forjaHistory from "../assets/img/forja/03-historial.jpg";
import lumiCover from "../assets/img/lumi-cover-v1.png";
import picadaCover from "../assets/img/picada-cover-v1.png";
import nominaCover from "../assets/img/nomina-cover-v1.png";
import lumiChat from "../assets/img/lumi/chat.jpg";
import lumiBabyProfile from "../assets/img/lumi/baby-profile.jpg";
import lumiSideMenu from "../assets/img/lumi/side-menu.jpg";
import lumiSignin from "../assets/img/lumi/signin.jpg";
import lumiChatgptCard from "../assets/img/lumi/chatgpt-profile-card.png";
import lumiProfilePdf from "../assets/img/lumi/profile-pdf.png";
import nominaLiquidacion from "../assets/img/nomina/liquidacion-demo.png";
import nominaMovimiento from "../assets/img/nomina/movimiento-demo.png";
import nominaPrevired from "../assets/img/nomina/previred-demo.png";
import nominaReportes from "../assets/img/nomina/reportes-demo.png";
import nominaMovimientos from "../assets/img/nomina/movimientos-demo.png";
import nominaImpuestos from "../assets/img/nomina/impuestos-demo.png";
import petcholitoCover from "../assets/img/petcholito-cover-v1.png";
import petcholitoHome from "../assets/img/petcholito/home-demo.png";
import petcholitoSearch from "../assets/img/petcholito/search-demo.png";
import petcholitoPublicaciones from "../assets/img/petcholito/publicaciones-demo.png";
import petcholitoChat from "../assets/img/petcholito/chat-demo.png";
import petcholitoProfile from "../assets/img/petcholito/profile-demo.png";
import petcholitoSignin from "../assets/img/petcholito/signin-demo.png";

export type CaseVisual =
  | { kind: "image"; src: string; alt: string }
  | { kind: "diagram" }
  | { kind: "code"; lines: string[] }
  | { kind: "flow" }
  | { kind: "picada" };

export interface CaseStudy {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  visual: CaseVisual;
  stack: string[];
  problem: string;
  role: string;
  solution: string;
  results: string[];
  gallery?: { src: string; alt: string; caption: string; layout?: "portrait" | "wide" }[];
  galleryDescription?: string;
  technologyGroups?: { title: string; items: string[] }[];
}

export const cases: CaseStudy[] = [
  {
    slug: "forja",
    tag: "Producto móvil / IA aplicada",
    title: "Forja",
    summary:
      "Una herramienta para convertir el entrenamiento y la autorregulación en decisiones medibles.",
    visual: {
      kind: "image",
      src: forjaCover.src,
      alt: "Mockup de la app móvil de Forja con registro de entrenamiento y planificación con IA",
    },
    stack: ["React Native", "Expo", "FastAPI", "IA", "PostgreSQL"],
    problem:
      "Las aplicaciones de registro como Strong permiten anotar series, pero no capturan de forma estructurada cómo se sintió cada serie ni adaptan la sesión al estado del día. Forja nace para abordar el estancamiento y la falta de personalización mediante RPE/RIR, sensación, descanso y el historial de rendimiento.",
    role:
      "Diseño y desarrollo del producto, con foco en la aplicación React Native, la API FastAPI, el modelo de datos de entrenamientos y la integración del motor de adaptación.",
    solution:
      "Forja está en construcción. La propuesta separa el registro rápido de la sugerencia inteligente: el usuario registra peso, repeticiones, RPE/RIR, sensación y recuperación; luego la IA aplica reglas de autorregulación y sobrecarga progresiva para sugerir carga, volumen, descanso o una sustitución. La sugerencia siempre debe ser confirmada por el usuario antes de aplicarse.",
    results: [
      "Proyecto en construcción; no se presenta como una aplicación publicada ni como una solución clínica.",
      "El registro está pensado para realizarse en pocos pasos entre series, priorizando velocidad y uso con una mano.",
      "La arquitectura deja la IA como una capa de sugerencia, sin reemplazar la decisión del usuario.",
    ],
    gallery: [
      {
        src: forjaSession.src,
        alt: "Pantalla de sesión de Forja con descanso, peso, repeticiones, RPE y recuperación",
        caption: "Registro de una serie con contexto de esfuerzo y recuperación",
      },
      {
        src: forjaAiHistory.src,
        alt: "Chat de Forja que usa el historial para proponer una sesión de entrenamiento",
        caption: "La IA consulta el historial antes de proponer la siguiente sesión",
      },
      {
        src: forjaHistory.src,
        alt: "Historial de sesiones de entrenamiento en Forja",
        caption: "Historial de sesiones y estado percibido",
      },
    ],
  },
  {
    slug: "lumi",
    tag: "App móvil / IA / MCP / Supabase",
    title: "Lumi",
    summary:
      "Ecosistema móvil y de IA para acompañar a cuidadores con orientación personalizada, perfiles propios y conocimiento gobernado.",
    visual: {
      kind: "image",
      src: lumiCover.src,
      alt: "Composición de Lumi con landing, perfil autorizado e integración MCP con ChatGPT",
    },
    stack: ["MCP", "Supabase", "Agentes LLM", "RAG"],
    technologyGroups: [
      {
        title: "App móvil",
        items: ["React Native", "Expo", "JavaScript", "NativeWind", "React Navigation", "AsyncStorage"],
      },
      {
        title: "Backend y datos",
        items: ["Supabase", "PostgreSQL", "pgvector", "OAuth 2.1"],
      },
      {
        title: "IA e integración",
        items: ["MCP", "OpenAI Agents SDK", "RAG", "Python"],
      },
      {
        title: "Landing y operación",
        items: ["Astro", "Tailwind CSS", "Stripe", "Sentry"],
      },
    ],
    problem:
      "Lumi debía ofrecer una experiencia de acompañamiento personalizada sin dejar que los datos del perfil, las fuentes de conocimiento o las decisiones de producto quedaran dispersos dentro de una conversación con IA. El desafío incluía sostener una experiencia móvil propia y, al mismo tiempo, permitir que ChatGPT accediera únicamente al contexto autorizado.",
    role:
      "Participé en la construcción del producto móvil y en la arquitectura que conecta la experiencia de Lumi con autenticación, perfiles, documentos gobernados y capacidades de IA. También trabajé en la integración MCP para exponer esas capacidades dentro de ChatGPT.",
    solution:
      "Lumi se organiza en tres superficies complementarias: una app móvil para la experiencia y el perfil, una landing para presentar el producto y gestionar autenticación y consentimiento, y un MCP que conecta ChatGPT con el contexto autorizado. Supabase centraliza identidad, perfiles, bebés y documentos; las skills y el RAG se mantienen separados por alcance y fuente editorial.",
    results: [
      "Producto compuesto por app móvil, landing e integración MCP, en lugar de un chatbot aislado.",
      "El perfil activo y los datos autorizados se mantienen bajo control de Lumi y no se exponen como identificadores internos.",
      "La IA puede entregar orientación contextualizada y componentes dentro de ChatGPT, con confirmación explícita antes de persistir cambios.",
    ],
    galleryDescription:
      "Un recorrido por la app móvil, el perfil de cada bebé y la integración de Lumi dentro de ChatGPT.",
    gallery: [
      {
        src: lumiChat.src,
        alt: "Chat móvil de Lumi con una respuesta contextualizada sobre lactancia",
        caption: "Orientación contextualizada dentro de la app móvil",
      },
      {
        src: lumiBabyProfile.src,
        alt: "Perfil de bebé en Lumi con información de salud, alergias, sueño y descanso",
        caption: "Perfil estructurado para conservar el contexto del bebé",
      },
      {
        src: lumiSideMenu.src,
        alt: "Menú lateral de Lumi con acceso al chat, favoritos, perfil y configuración",
        caption: "La app móvil organiza las superficies principales del producto",
      },
      {
        src: lumiSignin.src,
        alt: "Pantalla de inicio de sesión de la aplicación Lumi",
        caption: "Autenticación y entrada a la experiencia móvil",
      },
      {
        src: lumiChatgptCard.src,
        alt: "Tarjeta interactiva de Lumi dentro de ChatGPT para confirmar datos del perfil",
        caption: "Confirmación explícita antes de guardar información desde ChatGPT",
        layout: "wide",
      },
      {
        src: lumiProfilePdf.src,
        alt: "PDF de perfil de alimentación generado por Lumi",
        caption: "Un documento generado a partir del perfil autorizado",
        layout: "wide",
      },
    ],
  },
  {
    slug: "picada-app",
    tag: "Producto móvil / web",
    title: "Picada App",
    summary:
      "Aplicación de descubrimiento gastronómico para Chile que combina mapa, comunidad, reseñas y gamificación.",
    visual: {
      kind: "image",
      src: picadaCover.src,
      alt: "Composición de Picada App con descubrimiento, mapa, feed y detalle de local",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Capacitor"],
    technologyGroups: [
      {
        title: "Producto web y móvil",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Capacitor", "Android"],
      },
      {
        title: "Datos y plataforma",
        items: ["Supabase", "PostgreSQL", "Auth", "Storage", "API Routes"],
      },
      {
        title: "Mapas y descubrimiento",
        items: ["Leaflet", "React Leaflet", "Google Maps Places", "Geolocalización"],
      },
      {
        title: "Experiencia",
        items: ["Zustand", "Recharts", "Framer Motion", "React Hook Form", "Zod"],
      },
    ],
    problem:
      "Descubrir dónde comer no depende solamente de encontrar locales: también importa el contexto, la afinidad personal y la experiencia de otras personas. Picada busca reunir descubrimiento geográfico, reseñas sociales y señales de comunidad en una experiencia pensada para el mercado chileno.",
    role:
      "Diseño y desarrollo fullstack del producto web/móvil, incluyendo la navegación por tabs, integración con Supabase, mapa, publicaciones, reseñas y gamificación.",
    solution:
      "La aplicación combina un mapa interactivo, feed de descubrimiento, perfiles públicos, reseñas con fotos y videos, colecciones y rankings por zona. Capacitor permite llevar la experiencia web a Android sin mantener una aplicación nativa separada. Las recomendaciones personalizadas y el scanner de platos quedan como una línea futura del producto.",
    results: [
      "Producto desplegado en Vercel y en desarrollo activo; todavía no se presenta como una app publicada en tiendas.",
      "Una misma experiencia funciona como web/PWA y dentro de Android mediante Capacitor.",
      "La arquitectura conecta descubrimiento, comunidad y gamificación en un solo producto.",
    ],
  },
  {
    slug: "nomina-chilena-odoo",
    tag: "Odoo / Nómina chilena / Integraciones",
    title: "Nómina chilena en Odoo",
    summary:
      "Módulo de nómina para automatizar liquidaciones, previsión y reportes laborales chilenos dentro de Odoo.",
    visual: {
      kind: "image",
      src: nominaCover.src,
      alt: "Composición de un módulo de nómina chilena en Odoo con liquidación, Previred y reportes",
    },
    stack: ["Odoo", "Python", "PostgreSQL", "Previred", "LRE"],
    technologyGroups: [
      {
        title: "Nómina y contratos",
        items: ["Odoo 18", "hr_payroll", "hr_work_entry", "Contratos", "Liquidaciones"],
      },
      {
        title: "Previsión chilena",
        items: ["AFP", "ISAPRE / FONASA", "AFC", "CCAF", "Mutual"],
      },
      {
        title: "Reportes y cumplimiento",
        items: ["Previred TXT", "Libro de Remuneraciones", "PDF de liquidación", "SII", "RUT chileno"],
      },
      {
        title: "Extensiones del módulo",
        items: ["Python", "XML", "Wizards", "Reglas salariales", "Cron jobs"],
      },
    ],
    problem:
      "La nómina chilena combina reglas previsionales, impuestos, tipos de jornada, movimientos de empleados y formatos regulatorios que deben mantenerse consistentes mes a mes. El desafío era concentrar ese flujo dentro de Odoo sin reducirlo a una liquidación genérica.",
    role:
      "Participé en el desarrollo y evolución del módulo `l10n_cl_simpledigital_payroll`, trabajando sobre modelos de empleados y contratos, reglas salariales, indicadores previsionales, movimientos, liquidaciones y exportaciones regulatorias.",
    solution:
      "El módulo extiende Odoo para configurar la previsión de cada trabajador, calcular descuentos y haberes, generar liquidaciones PDF y exportar información para Previred y el Libro de Remuneraciones. También incorpora indicadores previsionales, vacaciones, movimientos como bonos y horas extra, validación de RUT y automatizaciones periódicas.",
    results: [
      "El flujo de nómina chilena queda integrado en Odoo, desde el contrato hasta la liquidación y los reportes.",
      "Los movimientos de empleados pueden alimentar reglas salariales para bonos, comisiones, viáticos y horas extra.",
      "La solución separa la operación diaria de los formatos regulatorios y deja documentadas futuras mejoras de configuración del LRE y cargas masivas DT.",
    ],
    galleryDescription:
      "Capturas anonimizadas del módulo: liquidación, indicadores previsionales, reportes y tipos de movimiento.",
    gallery: [
      {
        src: nominaLiquidacion.src,
        alt: "Liquidación de sueldo anonimizada en Odoo con haberes, descuentos y sueldo líquido",
        caption: "Liquidación de sueldo con cálculo de haberes y descuentos",
        layout: "wide",
      },
      {
        src: nominaPrevired.src,
        alt: "Indicadores previsionales anonimizados de Previred en Odoo",
        caption: "Indicadores previsionales que alimentan el cálculo mensual",
        layout: "wide",
      },
      {
        src: nominaReportes.src,
        alt: "Panel de reportes de nómina anonimizado con opciones Previred y Libro de Remuneraciones",
        caption: "Acceso a reportes de nómina, Previred y Libro de Remuneraciones",
        layout: "wide",
      },
      {
        src: nominaMovimiento.src,
        alt: "Movimiento de empleado anonimizado para horas extra no pactadas",
        caption: "Movimientos de empleados y horas extra",
        layout: "wide",
      },
      {
        src: nominaMovimientos.src,
        alt: "Listado anonimizado de tipos de movimiento de nómina en Odoo",
        caption: "Tipos de movimiento conectados con reglas salariales",
        layout: "wide",
      },
      {
        src: nominaImpuestos.src,
        alt: "Configuración anonimizada de tramos de impuesto de segunda categoría en Odoo",
        caption: "Configuración de tramos de impuesto de segunda categoría",
        layout: "wide",
      },
    ],
  },
  {
    slug: "petcholito",
    tag: "App móvil / Comunidad / Alertas",
    title: "PetCholito",
    summary:
      "Red móvil de ayuda para conectar mascotas perdidas con sus familias, comunidades, refugios y servicios cercanos.",
    visual: {
      kind: "image",
      src: petcholitoCover.src,
      alt: "Composición de PetCholito con feed, búsqueda de mascotas y mensajería",
    },
    stack: ["React Native", "Expo", "Supabase", "NativeWind", "Mercado Pago"],
    technologyGroups: [
      {
        title: "Experiencia móvil",
        items: ["React Native", "Expo 54", "NativeWind", "Navigation Stack", "Android / iOS"],
      },
      {
        title: "Datos y autenticación",
        items: ["Supabase", "PostgreSQL", "Storage", "Auth", "Row Level Security"],
      },
      {
        title: "Comunidad y alertas",
        items: ["Posts", "Likes y comentarios", "Alertas geolocalizadas", "Chat", "Push notifications"],
      },
      {
        title: "Ecosistema",
        items: ["Refugios", "Partners pet-friendly", "Catálogo de animales", "Mercado Pago", "Premium"],
      },
    ],
    problem:
      "Cuando una mascota se pierde, la información debe llegar rápido a las personas que están cerca y permitirles actuar. El desafío era construir una red local que combinara alertas, comunidad, perfiles de mascotas y comunicación directa, en lugar de limitarse a un tablero de publicaciones.",
    role:
      "Participé en el diseño y desarrollo de la aplicación móvil, la migración de los flujos principales a Supabase y la construcción de servicios para perfiles, publicaciones, alertas, chat, notificaciones, refugios y partners.",
    solution:
      "PetCholito reúne un feed social, búsqueda de mascotas, alertas de pérdida, encuentro y adopción, perfiles de mascotas, chat y un mapa de apoyo. La aplicación también contempla perfiles públicos para refugios, catálogo de animales, solicitudes, partners pet-friendly y una suscripción Premium.",
    results: [
      "La aplicación conecta descubrimiento, publicación de alertas y comunicación en una experiencia móvil unificada.",
      "La arquitectura usa Supabase como base para autenticación, PostgreSQL, almacenamiento y políticas de acceso.",
      "El producto incorpora flujos para familias, comunidad, refugios y servicios relacionados con mascotas.",
    ],
    galleryDescription:
      "Vistas anonimizadas de la app móvil: feed, búsqueda, publicaciones, chat, perfiles y acceso.",
    gallery: [
      {
        src: petcholitoHome.src,
        alt: "Feed principal de PetCholito con publicaciones de mascotas",
        caption: "Feed comunitario con historias y publicaciones de mascotas",
      },
      {
        src: petcholitoSearch.src,
        alt: "Búsqueda de mascotas en PetCholito con ubicaciones de Chile",
        caption: "Búsqueda visual de mascotas y contexto geográfico",
      },
      {
        src: petcholitoPublicaciones.src,
        alt: "Publicación de PetCholito con una alerta de búsqueda",
        caption: "Publicaciones que pueden activar ayuda de la comunidad",
      },
      {
        src: petcholitoChat.src,
        alt: "Bandeja de mensajes de PetCholito para alertas de mascotas",
        caption: "Mensajería para coordinar respuestas y alertas",
      },
      {
        src: petcholitoProfile.src,
        alt: "Perfil de una mascota en PetCholito",
        caption: "Perfil público de mascota con ubicación y actividad",
      },
      {
        src: petcholitoSignin.src,
        alt: "Pantalla de inicio de sesión de PetCholito",
        caption: "Acceso a la experiencia móvil mediante correo o Google",
      },
    ],
  },
];

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug);
}
