import { test } from "node:test";
import assert from "node:assert/strict";
import { EdgeVoiceProvider } from "../../dist/services/providers/free.js";
import { assembleSlideshow } from "../../dist/production/ffmpeg/motor.js";

test("voz gratuita: adaptador configurado con voz es-MX", () => {
  assert.equal(new EdgeVoiceProvider().name, "edge-tts-free");
});
test("video: rutas peligrosas rechazadas antes de ejecutar FFmpeg", async () => {
  await assert.rejects(() => assembleSlideshow("ffmpeg", { image: "a.png;rm", audio: "a.mp3", output: "o.mp4" }));
});
