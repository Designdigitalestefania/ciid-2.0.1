import { test } from "node:test";
import assert from "node:assert/strict";
import { CiidStore } from "../../dist/persistence/store.js";

test("persistencia SQLite guarda y recupera registros por tipo", () => {
  const store = new CiidStore(":memory:");
  store.save("ficha", "f1", { id: "f1", state: "open" });
  store.save("ficha", "f2", { id: "f2", state: "closed" });
  assert.equal(store.get("f1").state, "open");
  assert.equal(store.list("ficha").length, 2);
  assert.equal(store.get("inexistente"), undefined);
  store.close();
});
