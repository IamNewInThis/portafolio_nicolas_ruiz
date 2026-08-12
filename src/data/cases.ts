import forjaCover from "../assets/img/forja-cover-v2.png";
import forjaSession from "../assets/img/forja/09-sesion-pecho.jpg";
import forjaAiHistory from "../assets/img/forja/08-ia-planificacion-historial.jpg";
import forjaHistory from "../assets/img/forja/03-historial.jpg";
import lumiCover from "../assets/img/lumi-cover-v1.png";
import picadaCover from "../assets/img/picada-cover-v1.png";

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
  gallery?: { src: string; alt: string; caption: string }[];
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
];

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug);
}
