import type { TextProvider, ImageProvider } from "./providers.js";
import { log } from "../../observability/logger.js";

/** Proveedores gratuitos temporales, sin credenciales.
 *  Sustituibles por servicios profesionales cuando se autoricen. */
export class PollinationsTextProvider implements TextProvider {
  name = "pollinations-text-free";
  constructor(private fetchFn: typeof fetch = fetch) {}
  async generate(prompt: string): Promise<string> {
    const res = await this.fetchFn(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`);
    if (!res.ok) throw new Error(`Proveedor de texto respondió ${res.status}`);
    const text = await res.text();
    log({ module: "providers", action: "text-generate", result: this.name });
    return text;
  }
}

export class PollinationsImageProvider implements ImageProvider {
  name = "pollinations-image-free";
  async generate(prompt: string): Promise<{ imageRef: string }> {
    const imageRef = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;
    log({ module: "providers", action: "image-generate", result: this.name });
    return { imageRef };
  }
}

import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { createWriteStream, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import type { VoiceProvider } from "./providers.js";

/** Voz gratuita temporal con voces neuronales de Edge TTS, sin credenciales. */
export class EdgeVoiceProvider implements VoiceProvider {
  name = "edge-tts-free";
  async synthesize(text: string, voiceId = "es-MX-DaliaNeural"): Promise<{ audioRef: string }> {
    const audioRef = `output/voz-${Date.now()}.mp3`;
    mkdirSync(dirname(audioRef), { recursive: true });
    const tts = new MsEdgeTTS();
    await tts.setMetadata(voiceId, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text);
    await new Promise<void>((resolve, reject) => {
      const out = createWriteStream(audioRef);
      audioStream.pipe(out);
      out.on("finish", resolve);
      out.on("error", reject);
    });
    log({ module: "providers", action: "voice-synthesize", result: audioRef });
    return { audioRef };
  }
}
