import { randomUUID } from "node:crypto";
import { SourceRecordSchema, type SourceRecord } from "../../domain/contracts.js";
import { log } from "../../observability/logger.js";

/** Radar Informativo (doc. Módulo 1): identifica y organiza insumos.
 *  Nunca presenta una coincidencia como verificación concluida. */
export class RadarInformativo {
  private records = new Map<string, SourceRecord>();

  receive(input: { provenance: string; title: string }): SourceRecord {
    const record = SourceRecordSchema.parse({
      id: randomUUID(), provenance: input.provenance, title: input.title,
      receivedAt: new Date().toISOString(), status: "pending-review",
    });
    this.records.set(record.id, record);
    log({ module: "radar-informativo", action: "receive", result: record.id });
    return record;
  }

  /** Coincidencias por título normalizado: señal para revisión, no verificación. */
  findMatches(title: string): SourceRecord[] {
    const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    return [...this.records.values()].filter(r => norm(r.title) === norm(title));
  }

  list(status?: SourceRecord["status"]): SourceRecord[] {
    return [...this.records.values()].filter(r => !status || r.status === status);
  }
}
