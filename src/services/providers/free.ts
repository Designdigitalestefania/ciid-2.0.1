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
