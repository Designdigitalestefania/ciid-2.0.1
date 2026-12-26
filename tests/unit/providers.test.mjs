import { test } from "node:test";
import assert from "node:assert/strict";
import { ProviderRegistry } from "../../dist/services/providers/providers.js";

test("sin proveedor autorizado el registro detiene con error claro", () => {
  assert.throws(() => new ProviderRegistry().get("voice"), /no configurado/);
});
test("proveedor registrado es intercambiable por interfaz", async () => {
  const registry = new ProviderRegistry();
  registry.register("text", { name: "simulado", generate: async p => `ok:${p}` });
  assert.equal(await registry.get("text").generate("hola"), "ok:hola");
  assert.deepEqual(registry.configured(), ["text"]);
});
