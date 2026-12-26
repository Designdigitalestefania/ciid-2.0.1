import { z } from "zod";
export const ExpedienteSchema = z.object({
  expedienteId: z.string().min(1),
  titular: z.string().min(1), subtitulo: z.string().default(""),
  nota: z.string().min(1), clasificacion: z.string().default("general"),
  territorio: z.string().default("Oaxaca"),
  fuentes: z.array(z.string()).default([]),
  verificada: z.boolean().default(false),
  autorizadaParaProduccion: z.boolean().default(false),
  version: z.number().int().positive().default(1),
});
export type Expediente = z.infer<typeof ExpedienteSchema>;

export interface AgentTask { taskId: string; expedienteId: string; agent: string; operation: string; status: "pending"|"running"|"completed"|"failed"|"needs_review"; version: number; }
export interface AgentResult { taskId: string; expedienteId: string; agent: string; status: string; outputs: Array<{type:string; format?:string; uri?:string}>; warnings: string[]; evidence: string[]; version: number; }

/** Plan de producción configurable por tipo de noticia. */
export function planProduccion(clasificacion: string): string[] {
  const planes: Record<string, string[]> = {
    "ultima-hora": ["post", "tarjeta"],
    politica: ["nota", "tarjeta", "reel"],
    investigacion: ["reportaje", "infografia", "video"],
    clima: ["pronostico", "grafica", "video"],
    seguridad: ["nota", "tarjeta-sobria"],
    cultura: ["nota", "fotografia", "carrusel"],
    congreso: ["nota", "grafica", "seguimiento-legislativo"],
  };
  return planes[clasificacion] ?? ["nota", "tarjeta", "post"];
}
