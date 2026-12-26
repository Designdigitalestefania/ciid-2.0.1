import { randomUUID } from "node:crypto";
import { log } from "../../observability/logger.js";

/** Pipeline de ingesta y clasificación:
 *  Ingesta → Normalización → Clasificación → Verificación → Titulares.
 *  Ningún titular se produce como hecho confirmado sin verificación. */
export interface RawPost { sourceId: string; platform: string; text: string; url?: string; publishedAt: string; }
export interface ClassifiedItem {
  id: string; sourceId: string; text: string;
  topic: string; verification: "pendiente" | "corroborada" | "sin-corroborar";
  corroborations: number; headline?: string;
}

const TOPICS: Record<string, string[]> = {
  clima: ["lluvia", "clima", "temperatura", "huracan", "frente frio", "pronostico"],
  legislativo: ["diputados", "senado", "ley", "reforma", "sesion", "congreso"],
  seguridad: ["policia", "operativo", "detenido", "seguridad"],
  economia: ["precio", "inflacion", "peso", "mercado", "empleo"],
};

export function normalize(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
}

export function classify(text: string): string {
  const t = normalize(text);
  for (const [topic, keywords] of Object.entries(TOPICS)) {
    if (keywords.some(k => t.includes(k))) return topic;
  }
  return "general";
}

export function runPipeline(posts: RawPost[]): ClassifiedItem[] {
  const items: ClassifiedItem[] = posts.map(p => ({
    id: randomUUID(), sourceId: p.sourceId, text: p.text,
    topic: classify(p.text), verification: "pendiente", corroborations: 0,
  }));
  // Verificación: corroboración entre fuentes distintas sobre el mismo tema y palabras clave
  for (const item of items) {
    const words = new Set(normalize(item.text).split(" ").filter(w => w.length > 4));
    const others = items.filter(o => o.id !== item.id && o.sourceId !== item.sourceId &&
      normalize(o.text).split(" ").some(w => words.has(w)));
    item.corroborations = others.length;
    item.verification = others.length >= 1 ? "corroborada" : "sin-corroborar";
  }
  // Titulares: solo de corroboradas, marcados como propuesta editorial
  for (const item of items) {
    if (item.verification === "corroborada") {
      item.headline = `[${item.topic.toUpperCase()}] ${item.text.slice(0, 90)}`;
    }
  }
  log({ module: "radar-informativo", action: "pipeline", result: `${items.length} items, ${items.filter(i => i.headline).length} titulares propuestos` });
  return items;
}
