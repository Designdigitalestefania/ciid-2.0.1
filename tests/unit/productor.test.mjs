import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { RadarInformativo } from "../../dist/modules/radar-informativo/radar.js";
import { MonitorEditorial } from "../../dist/modules/monitor-editorial/monitor.js";
import { ProductorAudiovisual } from "../../dist/modules/productor-audiovisual/productor.js";

test("sin autorización humana el productor detiene el flujo", () => {
  const src = new RadarInformativo().receive({ provenance: "fuente", title: "Tema" });
  const brief = new MonitorEditorial().createBrief([src], "Tema");
  assert.throws(() => new ProductorAudiovisual().prepare(brief, "persona-fanny-estefania", ["escena 1"]));
});
test("con autorización prepara plan con personaje y escenas", () => {
  const src = new RadarInformativo().receive({ provenance: "fuente", title: "Tema" });
  const monitor = new MonitorEditorial();
  const brief = monitor.createBrief([src], "Tema");
  monitor.authorizeForProduction(brief.id, "Fanny Estefanía Pérez");
  const plan = new ProductorAudiovisual().prepare(brief, "persona-fanny-estefania", ["apertura", "desarrollo"]);
  assert.equal(plan.scenes.length, 2);
  assert.equal(plan.state, "prepared");
});
test("archivo de personaje conserva identidades y continuidad definidas", () => {
  const persona = JSON.parse(readFileSync("characters/persona-fanny-estefania.json", "utf8"));
  assert.deepEqual(persona.identities.map(i => i.name), ["Fanny", "Estefanía"]);
  assert.ok(persona.continuityRules.some(r => r.includes("cabello")));
});
