import { randomUUID } from "node:crypto";
import { z } from "zod";
import { log } from "../../observability/logger.js";

/** Motor de Fichas (doc. Módulo 6): registros documentales trazables.
 *  Persistencia definitiva pendiente de decisión (SQLite/PostgreSQL). */
export const FichaSchema = z.object({
  id: z.string().min(1),
  briefId: z.string().min(1),
  sourceIds: z.array(z.string().min(1)).default([]),
  observations: z.array(z.string()).default([]),
  productRefs: z.array(z.string()).default([]),
  state: z.enum(["open", "in-review", "closed"]).default("open"),
  createdAt: z.string().datetime(),
});
export type Ficha = z.infer<typeof FichaSchema>;

export class MotorFichas {
  private fichas = new Map<string, Ficha>();

  create(briefId: string, sourceIds: string[] = []): Ficha {
    const ficha = FichaSchema.parse({
      id: randomUUID(), briefId, sourceIds, createdAt: new Date().toISOString(),
    });
    this.fichas.set(ficha.id, ficha);
    log({ module: "motor-fichas", action: "create", result: ficha.id });
    return ficha;
  }

  addObservation(id: string, observation: string): Ficha {
    const ficha = this.mustGet(id);
    ficha.observations.push(observation);
    return ficha;
  }

  linkProduct(id: string, productRef: string): Ficha {
    const ficha = this.mustGet(id);
    ficha.productRefs.push(productRef);
    return ficha;
  }

  get(id: string): Ficha { return this.mustGet(id); }
  list(): Ficha[] { return [...this.fichas.values()]; }

  private mustGet(id: string): Ficha {
    const ficha = this.fichas.get(id);
    if (!ficha) throw new Error(`Ficha no encontrada: ${id}`);
    return ficha;
  }
}
