import { z } from "zod";

/** Base de fuentes RRSS y oficiales para verificación (Radar Informativo). */
export const SourceCatalogEntrySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  platform: z.enum(["x", "facebook", "instagram", "tiktok", "youtube", "web", "official"]),
  handle: z.string().min(1),
  category: z.enum(["oficial", "medio", "periodista", "institucion", "ciudadano"]),
  trustLevel: z.enum(["alta", "media", "baja", "por-evaluar"]).default("por-evaluar"),
  topics: z.array(z.string()).default([]),
});
export type SourceCatalogEntry = z.infer<typeof SourceCatalogEntrySchema>;

export const INITIAL_CATALOG: SourceCatalogEntry[] = [
  { id: "src-gob-mx", name: "Gobierno de México", platform: "official", handle: "gob.mx", category: "oficial", trustLevel: "alta", topics: ["gobierno", "comunicados"] },
  { id: "src-conagua", name: "CONAGUA", platform: "official", handle: "conagua.gob.mx", category: "institucion", trustLevel: "alta", topics: ["clima", "agua"] },
  { id: "src-smn", name: "Servicio Meteorológico Nacional", platform: "official", handle: "smn.conagua.gob.mx", category: "institucion", trustLevel: "alta", topics: ["clima", "pronostico"] },
  { id: "src-camara", name: "Cámara de Diputados", platform: "official", handle: "diputados.gob.mx", category: "oficial", trustLevel: "alta", topics: ["legislativo"] },
  { id: "src-senado", name: "Senado de la República", platform: "official", handle: "senado.gob.mx", category: "oficial", trustLevel: "alta", topics: ["legislativo"] },
  { id: "src-imparcial-oaxaca", name: "El Imparcial de Oaxaca", platform: "web", handle: "imparcialoaxaca.mx/feed", category: "medio", trustLevel: "media", topics: ["oaxaca", "regional"] },
  { id: "src-quadratin-oaxaca", name: "Quadratín Oaxaca", platform: "web", handle: "oaxaca.quadratin.com.mx/feed", category: "medio", trustLevel: "media", topics: ["oaxaca", "regional"] },
  { id: "src-google-oaxaca", name: "Google Noticias Oaxaca", platform: "web", handle: "news.google.com/rss/search?q=Oaxaca", category: "medio", trustLevel: "media", topics: ["oaxaca"] },
];
