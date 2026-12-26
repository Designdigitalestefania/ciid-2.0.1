/** Identidad Monitor Noticias. Paleta PROVISIONAL pendiente de validación. */
export const IDENTIDAD_MONITOR = {
  nombre: "Monitor Noticias",
  lema: "Periodismo confiable. Hechos que Impactan.",
  paleta: { azulInstitucional: "172638", rojoInformativo: "C9363D", blanco: "FFFFFF", grisEditorial: "E8EDF1", grafito: "303944", doradoContexto: "D5A64A" },
  paletaEstado: "provisional-pendiente-validacion",
  etiquetas: { "ULTIMA HORA": "🚨", NOTICIAS: "📰", OAXACA: "📍", MEXICO: "🇲🇽", INTERNACIONAL: "🌎", POLITICA: "🏛️", CONGRESO: "⚖️", SEGURIDAD: "🚔", ECONOMIA: "📊", CLIMA: "🌦️", CULTURA: "🎭", DEPORTES: "🏆", INVESTIGACION: "🔎", "EN DESARROLLO": "⏳" } as Record<string, string>,
  formatos: { cuadrado: "1:1", vertical: "4:5", historia: "9:16", horizontal: "16:9" },
  estadosPieza: ["BORRADOR", "EN COMPOSICION", "EN REVISION", "OBSERVADA", "CORREGIDA", "APROBADA TECNICAMENTE", "AUTORIZADA EDITORIALMENTE", "LISTA PARA PUBLICACION"],
} as const;
