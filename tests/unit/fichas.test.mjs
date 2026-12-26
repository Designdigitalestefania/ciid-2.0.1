import { test } from "node:test";
import assert from "node:assert/strict";
import { MotorFichas } from "../../dist/modules/motor-fichas/fichas.js";

test("ficha conserva fuentes, observaciones y productos vinculados", () => {
  const motor = new MotorFichas();
  const f = motor.create("brief-1", ["src-1"]);
  motor.addObservation(f.id, "verificar cifra");
  motor.linkProduct(f.id, "output/reel-1.mp4");
  const saved = motor.get(f.id);
  assert.equal(saved.state, "open");
  assert.deepEqual(saved.observations, ["verificar cifra"]);
  assert.deepEqual(saved.productRefs, ["output/reel-1.mp4"]);
});
