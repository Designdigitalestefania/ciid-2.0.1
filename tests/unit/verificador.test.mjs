import { test } from "node:test";
import assert from "node:assert/strict";
import { verificar } from "../../dist/modules/verificador-evidencia/verificador.js";
test("confirmada solo con dos fuentes distintas", () => {
  const r = verificar([
    { texto: "Frente frío traerá heladas a Oaxaca", fuente: "smn" },
    { texto: "Heladas por frente frío en Oaxaca, informa CONAGUA", fuente: "conagua" },
    { texto: "Dicen que cerrarán todas las escuelas", fuente: "ciudadano" },
  ]);
  assert.equal(r[0].estado, "confirmada");
  assert.equal(r[2].estado, "pendiente");
});
