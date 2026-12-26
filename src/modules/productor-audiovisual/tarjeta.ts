import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { log } from "../../observability/logger.js";
const run = promisify(execFile);

export interface HeadlineCard {
  background: string; output: string;
  brand: "MONITOR NOTICIAS" | "MONITOR CLIMA";
  kicker: string; headline: string; subhead: string;
}
/** Ruta gráfica: tarjeta informativa reutilizable con identidad institucional. */
export async function renderHeadlineCard(card: HeadlineCard): Promise<string> {
  const clean = (s: string) => s.replace(/[':;\\]/g, " ").slice(0, 80);
  const filter = [
    "scale=1080:1350", "crop=1080:1350",
    "drawbox=x=0:y=0:w=1080:h=180:color=0x172638@0.95:t=fill",
    `drawtext=text='${clean(card.brand)}':fontcolor=white:fontsize=64:x=(w-text_w)/2:y=55`,
    "drawbox=x=0:y=900:w=1080:h=450:color=black@0.72:t=fill",
    `drawtext=text='${clean(card.kicker)}':fontcolor=0xC9363D:fontsize=84:x=60:y=950`,
    `drawtext=text='${clean(card.headline)}':fontcolor=white:fontsize=64:x=60:y=1060`,
    `drawtext=text='${clean(card.subhead)}':fontcolor=white:fontsize=64:x=60:y=1140`,
    "drawtext=text='Periodismo confiable. Hechos que Impactan.':fontcolor=0xD5A64A:fontsize=36:x=60:y=1250",
  ].join(",");
  await run("ffmpeg", ["-y", "-i", card.background, "-vf", filter, "-frames:v", "1", card.output]);
  log({ module: "productor-grafico", action: "render-headline-card", result: card.output });
  return card.output;
}
