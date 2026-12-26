import { test } from "node:test";
import assert from "node:assert/strict";
import { RadarInformativo } from "../../dist/modules/radar-informativo/radar.js";

test("radar recibe y deja pendiente de revisión con procedencia", () => {
  const radar = new RadarInformativo();
  const r = radar.receive({ provenance: "fuente autorizada", title: "Sesión legislativa" });
  assert.equal(r.status, "pending-review");
  assert.equal(radar.list("pending-review").length, 1);
});
test("coincidencia no equivale a verificación", () => {
  const radar = new RadarInformativo();
  radar.receive({ provenance: "a", title: "Sesión legislativa" });
  radar.receive({ provenance: "b", title: "sesion legislativa" });
  const matches = radar.findMatches("Sesión legislativa");
  assert.equal(matches.length, 2);
  assert.ok(matches.every(m => m.status === "pending-review"));
});
