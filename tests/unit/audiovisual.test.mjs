import { test } from "node:test";
import assert from "node:assert/strict";
import { MotorFFmpeg } from "../../dist/production/ffmpeg/motor.js";
import { evaluate } from "../../dist/modules/supervisor-calidad/supervisor.js";

test("FFmpeg y FFprobe disponibles en el entorno", async () => {
  const r = await new MotorFFmpeg().checkAvailability();
  assert.equal(r.ffmpeg, true); assert.equal(r.ffprobe, true);
});
test("rutas con caracteres de shell son rechazadas", async () => {
  await assert.rejects(() => new MotorFFmpeg().probe("a.mp4; rm -rf /"));
});
test("supervisor: producto conforme vs observado", () => {
  assert.equal(evaluate({ durationSec: 30, maxDurationSec: 60, hasAudio: true, format: "mp4" }).verdict, "approved-technically");
  const bad = evaluate({ durationSec: 90, maxDurationSec: 60, hasAudio: false, format: "mp4" });
  assert.equal(bad.verdict, "requires-correction");
  assert.equal(bad.observations.length, 2);
});
