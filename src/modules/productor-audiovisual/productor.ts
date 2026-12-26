import { randomUUID } from "node:crypto";
import { z } from "zod";
import type { EditorialBrief } from "../../domain/contracts.js";
import { log } from "../../observability/logger.js";

/** Productor Audiovisual (doc. Módulo 3): solo trabaja sobre briefs
 *  autorizados para producción por decisión humana registrada. */
export const ProductionPlanSchema = z.object({
  id: z.string().min(1),
  briefId: z.string().min(1),
  characterId: z.string().min(1),
  scenes: z.array(z.object({ order: z.number().int().positive(), description: z.string().min(1) })).min(1),
  state: z.enum(["prepared", "in-production", "ready-for-quality"]).default("prepared"),
});
export type ProductionPlan = z.infer<typeof ProductionPlanSchema>;

export class ProductorAudiovisual {
  prepare(brief: EditorialBrief, characterId: string, scenes: string[]): ProductionPlan {
    if (!brief.authorizedForProduction) {
      throw new Error("Flujo detenido: el brief no tiene autorización humana de producción");
    }
    const plan = ProductionPlanSchema.parse({
      id: randomUUID(), briefId: brief.id, characterId,
      scenes: scenes.map((description, i) => ({ order: i + 1, description })),
    });
    log({ module: "productor-audiovisual", action: "prepare", result: plan.id });
    return plan;
  }
}
