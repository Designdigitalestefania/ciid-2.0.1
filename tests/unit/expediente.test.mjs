import { test } from "node:test";
import assert from "node:assert/strict";
import { planProduccion } from "../../dist/domain/expediente.js";
import { paqueteEditorial } from "../../dist/modules/productor-editorial/productor.js";

test("plan de producción configurable por tipo de noticia", () => {
  assert.deepEqual(planProduccion("clima"), ["pronostico", "grafica", "video"]);
  assert.deepEqual(planProduccion("seguridad"), ["nota", "tarjeta-sobria"]);
});
test("productor editorial exige autorización y genera paquete", () => {
  const exp = { expedienteId: "exp-1", titular: "Alerta en Oaxaca", subtitulo: "Frente frío", nota: "Heladas en zonas altas.", clasificacion: "clima", territorio: "Oaxaca", fuentes: [], verificada: true, autorizadaParaProduccion: false, version: 1 };
  assert.throws(() => paqueteEditorial(exp));
  const p = paqueteEditorial({ ...exp, autorizadaParaProduccion: true });
  assert.ok(p.postFacebook.includes("Alerta en Oaxaca"));
  assert.ok(p.textoX.length <= 280);
});
