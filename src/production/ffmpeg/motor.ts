import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { log } from "../../observability/logger.js";

const run = promisify(execFile);

/** Motor FFmpeg (doc. Módulo 5): procesos controlados, sin comandos arbitrarios.
 *  Solo argumentos validados; nunca shell con texto de usuarios o fuentes. */
export class MotorFFmpeg {
  constructor(private ffmpegPath = "ffmpeg", private ffprobePath = "ffprobe") {}

  async checkAvailability(): Promise<{ ffmpeg: boolean; ffprobe: boolean }> {
    const ok = async (bin: string) => {
      try { await run(bin, ["-version"]); return true; } catch { return false; }
    };
    const result = { ffmpeg: await ok(this.ffmpegPath), ffprobe: await ok(this.ffprobePath) };
    log({ module: "motor-ffmpeg", action: "check-availability", result: JSON.stringify(result) });
    return result;
  }

  async probe(file: string): Promise<{ durationSec: number; format: string }> {
    if (/[;&|`$]/.test(file)) throw new Error("Ruta no permitida");
    const { stdout } = await run(this.ffprobePath, [
      "-v", "error", "-show_entries", "format=duration,format_name",
      "-of", "json", file,
    ]);
    const data = JSON.parse(stdout);
    return { durationSec: Number(data.format.duration), format: data.format.format_name };
  }
}

export interface SlideshowInput { image: string; audio: string; output: string; }
/** Video gratuito: ensambla imagen + audio con FFmpeg local, sin proveedores de pago. */
export async function assembleSlideshow(ffmpegPath: string, input: SlideshowInput): Promise<string> {
  for (const p of [input.image, input.audio, input.output]) {
    if (/[;&|`$]/.test(p)) throw new Error("Ruta no permitida");
  }
  await run(ffmpegPath, ["-y", "-loop", "1", "-i", input.image, "-i", input.audio,
    "-c:v", "libx264", "-tune", "stillimage", "-c:a", "aac", "-shortest",
    "-pix_fmt", "yuv420p", input.output]);
  log({ module: "motor-ffmpeg", action: "assemble-slideshow", result: input.output });
  return input.output;
}
