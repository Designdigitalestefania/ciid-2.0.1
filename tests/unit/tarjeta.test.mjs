import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { renderHeadlineCard } from "../../dist/modules/productor-audiovisual/tarjeta.js";

test("ruta gráfica genera tarjeta informativa reutilizable", async () => {
  const out = await renderHeadlineCard({
    background: "output/fondo-pro.jpg", output: "output/tarjeta-prueba.jpg",
    brand: "MONITOR NOTICIAS", kicker: "ALERTA EN OAXACA",
    headline: "Frente frío y heladas", subhead: "en zonas altas",
  });
  assert.ok(existsSync(out) && statSync(out).size > 10000);
});
