import { randomUUID } from "node:crypto";
import { EditorialBriefSchema, type EditorialBrief, type SourceRecord } from "../../domain/contracts.js";
import { log } from "../../observability/logger.js";

/** Monitor Editorial (doc. Módulo 2): estructura insumos para revisión.
 *  La decisión de enfoque, pertinencia y publicación es del periodista. */
export class MonitorEditorial {
  private briefs = new Map<string, EditorialBrief>();

  createBrief(sources: SourceRecord[], topic: string, factsToConfirm: string[] = []): EditorialBrief {
    if (sources.length === 0) throw new Error("Un brief requiere al menos una fuente del Radar");
    const brief = EditorialBriefSchema.parse({
      id: randomUUID(), sourceIds: sources.map(s => s.id), topic,
      factsToConfirm, authorizedForProduction: false,
    });
    this.briefs.set(brief.id, brief);
    log({ module: "monitor-editorial", action: "create-brief", result: brief.id });
    return brief;
  }

  /** Solo una autorización humana registrada habilita producción. */
  authorizeForProduction(briefId: string, authorizedBy: string): EditorialBrief {
    const brief = this.briefs.get(briefId);
    if (!brief) throw new Error(`Brief no encontrado: ${briefId}`);
    if (!authorizedBy.trim()) throw new Error("La autorización requiere responsable humano identificado");
    brief.authorizedForProduction = true;
    log({ module: "monitor-editorial", action: "authorize-production", result: `${briefId} por ${authorizedBy}` });
    return brief;
  }

  list(): EditorialBrief[] { return [...this.briefs.values()]; }
}
