/** Identidad Monitor Noticias. Paleta cotejada con piezas originales de Monitor Noticias. */
export const IDENTIDAD_MONITOR = {
  nombre: "Monitor Noticias",
  lema: "Periodismo confiable. Hechos que Impactan.",
  paleta: { azulInstitucional: "0A2D6B", azulElectrico: "005BFF", azulClaro: "4DA8FF", blanco: "FFFFFF", rojoInformativo: "FF2D2D", doradoContexto: "D5A64A" },
  paletaEstado: "cotejada-con-piezas-originales-2026-12-26",
  etiquetas: { "ULTIMA HORA": "🚨", NOTICIAS: "📰", OAXACA: "📍", MEXICO: "🇲🇽", INTERNACIONAL: "🌎", POLITICA: "🏛️", CONGRESO: "⚖️", SEGURIDAD: "🚔", ECONOMIA: "📊", CLIMA: "🌦️", CULTURA: "🎭", DEPORTES: "🏆", INVESTIGACION: "🔎", "EN DESARROLLO": "⏳" } as Record<string, string>,
  formatos: { cuadrado: "1:1", vertical: "4:5", historia: "9:16", horizontal: "16:9" },
  estadosPieza: ["BORRADOR", "EN COMPOSICION", "EN REVISION", "OBSERVADA", "CORREGIDA", "APROBADA TECNICAMENTE", "AUTORIZADA EDITORIALMENTE", "LISTA PARA PUBLICACION"],
} as const;
