import { test } from "node:test";
import assert from "node:assert/strict";
import { SourceRecordSchema, EditorialBriefSchema } from "../../dist/domain/contracts.js";
import { log } from "../../dist/observability/logger.js";

test("registro de fuente válido queda pendiente de revisión, no verificado", () => {
  const r = SourceRecordSchema.parse({ id: "src-1", provenance: "fuente autorizada", title: "Tema", receivedAt: new Date().toISOString() });
  assert.equal(r.status, "pending-review");
});
test("brief editorial nace sin autorización de producción", () => {
  const b = EditorialBriefSchema.parse({ id: "brief-1", sourceIds: ["src-1"], topic: "Tema" });
  assert.equal(b.authorizedForProduction, false);
});
test("contrato inválido es rechazado", () => {
  assert.throws(() => SourceRecordSchema.parse({ id: "", provenance: "", title: "", receivedAt: "ayer" }));
});
test("log estructurado con correlación", () => {
  const e = log({ jobId: "j1", traceId: "t1", module: "core", action: "test", state: "COMPLETED" });
  assert.ok(e.at && e.jobId === "j1");
});
