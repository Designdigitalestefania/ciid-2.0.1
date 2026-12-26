import { test } from "node:test";
import assert from "node:assert/strict";
import { PollinationsTextProvider, PollinationsImageProvider } from "../../dist/services/providers/free.js";

test("texto gratuito responde vía adaptador (fetch simulado)", async () => {
  const fakeFetch = async () => ({ ok: true, text: async () => "guion de prueba" });
  assert.equal(await new PollinationsTextProvider(fakeFetch).generate("hola"), "guion de prueba");
});
test("imagen gratuita devuelve referencia generada", async () => {
  const { imageRef } = await new PollinationsImageProvider().generate("estudio de noticias azul");
  assert.ok(imageRef.startsWith("https://image.pollinations.ai/prompt/"));
});
