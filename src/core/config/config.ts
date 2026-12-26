import { z } from "zod";

/** Configuración general de CIID 2.0. Ningún módulo inicia con configuración inválida. */
export const CiidConfigSchema = z.object({
  nodeEnv: z.enum(["development", "test", "production"]).default("development"),
  logLevel: z.enum(["debug", "info", "warn", "error"]).default("info"),
  outputDir: z.string().min(1).default("output"),
  ffmpegPath: z.string().min(1).default("ffmpeg"),
  ffprobePath: z.string().min(1).default("ffprobe"),
});
export type CiidConfig = z.infer<typeof CiidConfigSchema>;

export function loadConfig(env: Record<string, string | undefined> = process.env): CiidConfig {
  return CiidConfigSchema.parse({
    nodeEnv: env.NODE_ENV,
    logLevel: env.CIID_LOG_LEVEL,
    outputDir: env.CIID_OUTPUT_DIR,
    ffmpegPath: env.FFMPEG_PATH,
    ffprobePath: env.FFPROBE_PATH,
  });
}
