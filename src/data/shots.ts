import type { Lang } from '../i18n/translations';

/** One 1200×750 picture per project (public/images/projects/<slug>.webp), captured from the project itself. */
const alt: Record<string, Record<Lang, string>> = {
  'go-rest-template': {
    es: 'Recorrido de una petición por go-rest-template: middleware, límite de peticiones, validación del contrato, autenticación y capas del paquete',
    en: 'The path of a request through go-rest-template: middleware, rate limit, contract validation, authentication and package layers',
  },
  'cloud-reference-architectures': {
    es: 'Diagrama de una aplicación web en AWS: CloudFront, balanceador con WAF, ECS Fargate, Aurora, ElastiCache y Secrets Manager',
    en: 'Diagram of a web application on AWS: CloudFront, load balancer with WAF, ECS Fargate, Aurora, ElastiCache and Secrets Manager',
  },
  palimpsesto: {
    es: 'palimpsesto analiza un PDF: a la izquierda, la página con una instrucción oculta; a la derecha, el informe que la detecta',
    en: 'palimpsesto scanning a PDF: on the left, the page with a hidden instruction; on the right, the report that flags it',
  },
  apollon: {
    es: 'Simulación de Apollon: elige un clasificador distinto para cada petición y detecta 7 de 7 ataques que engañan a uno solo',
    en: 'Apollon simulation: it picks a different classifier for each request and detects 7 of 7 attacks that fool a single one',
  },
  'secure-sdp': {
    es: 'Modelo Bridge de SecureSDP: dos dominios con su controlador, y un cliente que llega al servicio oculto a través de la pasarela',
    en: 'SecureSDP bridge model: two domains with their own controller, and a client reaching the hidden service through the gateway',
  },
  proteus: {
    es: 'Proteus ante un ataque disfrazado: el detector por conexión no lo ve y los contadores por entidad superan la línea de alerta',
    en: 'Proteus facing a disguised attack: the per-connection detector misses it while the per-entity tallies cross the alert line',
  },
  'iam-ids-sdp': {
    es: 'Ciclo de vida de una sesión en iam-ids-sdp: Keycloak, controlador, IDS, pasarela y servicio privado',
    en: 'Session life cycle in iam-ids-sdp: Keycloak, controller, IDS, gateway and private service',
  },
  'sdp-lab': {
    es: 'Flujo de acceso del laboratorio SDP: el cliente llega al servicio privado cuando la pasarela abre el paso',
    en: 'Access flow in the SDP lab: the client reaches the private service once the gateway opens the way',
  },
  egida: {
    es: 'Menú de Egida en la terminal para elegir el modo de bastionado: CIS Benchmarks',
    en: 'Egida terminal menu to choose the hardening mode: CIS Benchmarks',
  },
  'compliant-but-broken': {
    es: 'Salida de check.sh en la terminal: huellas de los 15 experimentos correctas y 184 cifras recalculadas sin discrepancias',
    en: 'Output of check.sh in the terminal: the fingerprints of the 15 experiments match and 184 figures are recomputed with no discrepancies',
  },
  sueldia: {
    es: 'Panel de nóminas de SueldIA con datos de ejemplo: bruto anual, neto medio, IRPF y evolución del neto',
    en: 'SueldIA payroll dashboard with sample data: yearly gross, average net, income tax and net pay over time',
  },
};

/** pictures with text of ours in them have one file per language */
const perLanguage = new Set(['cloud-reference-architectures']);

export function projectShot(slug: string, lang: Lang) {
  if (!alt[slug]) return undefined;
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const file = perLanguage.has(slug) && lang === 'en' ? `${slug}-en` : slug;
  return { src: `${base}images/projects/${file}.webp`, alt: alt[slug][lang], width: 1200, height: 750 };
}
