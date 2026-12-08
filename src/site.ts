// Datos del sitio para SEO. vite.config.ts también los usa para generar robots.txt, sitemap.xml
// y completar las etiquetas de index.html, así que el dominio se cambia solo aquí.
// PENDIENTE: confirmar el dominio final antes de desplegar.
export const SITE_URL = 'https://cidconsultores.com'
export const SITE_NAME = 'CID Consultores'
export const OG_IMAGE = '/og-image.jpg'

export type RouteMeta = { title: string, description: string }

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'CID Consultores | Investigación sensorial y estudios con consumidores',
    description: 'CID Consultores: investigación de mercado, consumer insights y evaluación sensorial para transformar percepción en estrategia.',
  },
  '/servicios': {
    title: 'Servicios | CID Consultores',
    description: 'Estudios con consumidores, evaluación sensorial, optimización de perfumes y sabores, paneles de expertos y proyectos a medida en México y Latinoamérica.',
  },
  '/nosotros': {
    title: 'Nosotros y contacto | CID Consultores',
    description: 'Más de 30 años entendiendo cómo las personas perciben aromas, sabores y productos. Conoce a CID y cuéntanos sobre tu proyecto.',
  },
  '/privacidad': {
    title: 'Aviso de privacidad | CID Consultores',
    description: 'Cómo CID Consultores trata los datos personales que recibe a través de este sitio y cómo ejercer tus derechos ARCO.',
  },
}

export const NOT_FOUND_META: RouteMeta = {
  title: 'Página no encontrada | CID Consultores',
  description: 'La página que buscas no existe o cambió de dirección.',
}
