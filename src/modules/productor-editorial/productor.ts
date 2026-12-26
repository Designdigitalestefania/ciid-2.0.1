import type { Expediente } from "../../domain/expediente.js";
import { IDENTIDAD_MONITOR } from "../../config/identidad-monitor.js";
/** Adapta la nota maestra a canales sin cambiar los hechos. */
export function paqueteEditorial(exp: Expediente) {
  if (!exp.autorizadaParaProduccion) throw new Error("Expediente no autorizado para producción");
  const etiqueta = IDENTIDAD_MONITOR.etiquetas[exp.clasificacion.toUpperCase()] ?? "📰";
  return {
    notaCompleta: `${exp.titular}\n${exp.subtitulo}\n${exp.nota}`,
    postFacebook: `${etiqueta} ${exp.titular}\n${exp.subtitulo}\n${exp.nota.slice(0, 400)}\n${IDENTIDAD_MONITOR.lema}`,
    textoX: `${etiqueta} ${exp.titular} — ${exp.subtitulo}`.slice(0, 280),
    copyInstagram: `${etiqueta} ${exp.titular}\n${exp.subtitulo}\n#MonitorNoticias #${exp.territorio}`,
  };
}
