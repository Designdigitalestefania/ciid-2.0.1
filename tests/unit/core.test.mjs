import { test } from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "../../dist/core/config/config.js";
import { Orchestrator } from "../../dist/core/orchestrator/orchestrator.js";
import { canTransition } from "../../dist/core/workflow/workflow.js";

test("config válida con valores por defecto", () => {
  const c = loadConfig({});
  assert.equal(c.nodeEnv, "development");
});
test("config inválida es rechazada por Zod", () => {
  assert.throws(() => loadConfig({ NODE_ENV: "produccion" }));
});
test("transiciones de estado controladas", () => {
  assert.equal(canTransition("CREATED", "VALIDATING"), true);
  assert.equal(canTransition("CREATED", "COMPLETED"), false);
  assert.equal(canTransition("COMPLETED", "RUNNING"), false);
});
test("orquestador: flujo con espera humana y autorización registrada", () => {
  const o = new Orchestrator();
  const e = o.createExecution({ id: "flujo-editorial", version: "1.0", steps: [{ id: "publicar", module: "control-editorial", requiresHumanAuthorization: true }] });
  o.transition(e.jobId, "VALIDATING"); o.transition(e.jobId, "READY");
  o.transition(e.jobId, "RUNNING"); o.transition(e.jobId, "WAITING_HUMAN");
  assert.equal(o.hasAuthorization(e.jobId, "publicar"), false);
  o.authorize(e.jobId, "publicar", "Fanny Estefanía Pérez");
  assert.equal(o.hasAuthorization(e.jobId, "publicar"), true);
  o.transition(e.jobId, "RUNNING"); o.transition(e.jobId, "COMPLETED");
  assert.equal(e.state, "COMPLETED");
  assert.ok(e.jobId && e.traceId && e.history.length >= 7);
});
