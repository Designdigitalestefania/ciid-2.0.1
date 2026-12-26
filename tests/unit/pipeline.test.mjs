import { test } from "node:test";
import assert from "node:assert/strict";
import { runPipeline, classify } from "../../dist/modules/radar-informativo/pipeline.js";
import { INITIAL_CATALOG } from "../../dist/domain/sources.js";

test("catálogo inicial de fuentes oficiales", () => {
  assert.ok(INITIAL_CATALOG.length >= 5);
  assert.ok(INITIAL_CATALOG.filter(s => s.category === "oficial").every(s => s.trustLevel === "alta"));
});
test("clasificación por tema", () => {
  assert.equal(classify("Se esperan lluvias por frente frío"), "clima");
  assert.equal(classify("La Cámara de Diputados aprobó la reforma"), "legislativo");
});
test("pipeline: titular solo con corroboración entre fuentes", () => {
  const items = runPipeline([
    { sourceId: "src-smn", platform: "official", text: "Frente frío traerá lluvias al centro del país", publishedAt: "2026-12-26T10:00:00Z" },
    { sourceId: "src-conagua", platform: "official", text: "Lluvias por frente frío en el centro, informa CONAGUA", publishedAt: "2026-12-26T10:05:00Z" },
    { sourceId: "ciudadano-1", platform: "x", text: "Dicen que mañana no hay clases en todo el país", publishedAt: "2026-12-26T10:10:00Z" },
  ]);
  const conTitular = items.filter(i => i.headline);
  assert.equal(conTitular.length, 2);
  assert.equal(items[2].verification, "sin-corroborar");
  assert.equal(items[2].headline, undefined);
});
