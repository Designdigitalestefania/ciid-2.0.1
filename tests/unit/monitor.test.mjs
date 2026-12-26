import { test } from "node:test";
import assert from "node:assert/strict";
import { RadarInformativo } from "../../dist/modules/radar-informativo/radar.js";
import { MonitorEditorial } from "../../dist/modules/monitor-editorial/monitor.js";

test("flujo Radar → Monitor: brief sin autorización hasta decisión humana", () => {
  const radar = new RadarInformativo();
  const src = radar.receive({ provenance: "fuente autorizada", title: "Tema" });
  const monitor = new MonitorEditorial();
  const brief = monitor.createBrief([src], "Tema", ["confirmar cifra"]);
  assert.equal(brief.authorizedForProduction, false);
  assert.throws(() => monitor.authorizeForProduction(brief.id, "  "));
  monitor.authorizeForProduction(brief.id, "Fanny Estefanía Pérez");
  assert.equal(brief.authorizedForProduction, true);
});
test("brief sin fuentes es rechazado", () => {
  assert.throws(() => new MonitorEditorial().createBrief([], "Tema"));
});
