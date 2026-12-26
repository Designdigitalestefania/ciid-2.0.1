import { normalize } from "../radar-informativo/pipeline.js";
/** Contrasta afirmaciones entre fuentes; preliminar nunca es confirmado. */
export interface Afirmacion { texto: string; fuentes: string[]; estado: "confirmada" | "pendiente" | "contradicha"; }
export function verificar(afirmaciones: Array<{ texto: string; fuente: string }>): Afirmacion[] {
  return afirmaciones.map(a => {
    const palabras = new Set(normalize(a.texto).split(" ").filter(w => w.length > 4));
    const respaldo = afirmaciones.filter(o => o.fuente !== a.fuente &&
      normalize(o.texto).split(" ").some(w => palabras.has(w)));
    const fuentes = [...new Set([a.fuente, ...respaldo.map(r => r.fuente)])];
    return { texto: a.texto, fuentes, estado: fuentes.length >= 2 ? "confirmada" : "pendiente" };
  });
}
