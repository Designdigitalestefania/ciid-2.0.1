import { test } from "node:test";
import assert from "node:assert/strict";
import { Orchestrator } from "../../dist/core/orchestrator/orchestrator.js";
import { RadarInformativo } from "../../dist/modules/radar-informativo/radar.js";
import { MonitorEditorial } from "../../dist/modules/monitor-editorial/monitor.js";
import { ProductorAudiovisual } from "../../dist/modules/productor-audiovisual/productor.js";
import { MotorFichas } from "../../dist/modules/motor-fichas/fichas.js";
import { evaluate } from "../../dist/modules/supervisor-calidad/supervisor.js";

test("flujo integral: insumo → revisión → autorización → producción → calidad → espera de publicación", () => {
  const orch = new Orchestrator();
  const exec = orch.createExecution({ id: "flujo-integral", version: "1.0", steps: [
    { id: "produccion", module: "productor-audiovisual", requiresHumanAuthorization: true },
    { id: "publicacion", module: "control-editorial", requiresHumanAuthorization: true },
  ]});
  orch.transition(exec.jobId, "VALIDATING"); orch.transition(exec.jobId, "READY"); orch.transition(exec.jobId, "RUNNING");

  const src = new RadarInformativo().receive({ provenance: "fuente autorizada", title: "Tema del día" });
  const monitor = new MonitorEditorial();
  const brief = monitor.createBrief([src], "Tema del día", ["confirmar dato"]);
  const ficha = new MotorFichas().create(brief.id, [src.id]);

  // Sin autorización de producción, el flujo se detiene
  assert.throws(() => new ProductorAudiovisual().prepare(brief, "persona-fanny-estefania", ["apertura"]));
  monitor.authorizeForProduction(brief.id, "Fanny Estefanía Pérez");
  orch.authorize(exec.jobId, "produccion", "Fanny Estefanía Pérez");
  const plan = new ProductorAudiovisual().prepare(brief, "persona-fanny-estefania", ["apertura", "desarrollo", "cierre"]);
  assert.equal(plan.scenes.length, 3);

  const quality = evaluate({ durationSec: 45, maxDurationSec: 60, hasAudio: true, format: "mp4" });
  assert.equal(quality.verdict, "approved-technically");

  // Aprobación técnica no publica: espera autorización humana final
  orch.transition(exec.jobId, "WAITING_HUMAN");
  assert.equal(orch.hasAuthorization(exec.jobId, "publicacion"), false);
  assert.equal(exec.state, "WAITING_HUMAN");
  assert.ok(ficha.id);
});
