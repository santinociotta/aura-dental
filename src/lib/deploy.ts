/**
 * Dirección pública del sitio. En Vercel se toma del dominio de producción;
 * en local queda el dominio de ejemplo.
 */
const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = prod ? `https://${prod}` : "https://aura-dental.example.com";

/**
 * Sitio de muestra del portfolio de Estudio 404: el negocio es ficticio.
 * Muestra el aviso y pide a los buscadores que no lo indexen.
 * Pasalo a false cuando el sitio sea de un cliente real.
 */
export const IS_DEMO = true;

export const STUDIO_URL = "https://estudio-404.vercel.app";
