/** Adaptadores de proveedores externos (doc. §10): interfaces comunes,
 *  intercambiables, sin credenciales en código. Los proveedores reales
 *  se incorporan solo cuando estén definidos y autorizados. */
export interface TextProvider { name: string; generate(prompt: string): Promise<string>; }
export interface VoiceProvider { name: string; synthesize(text: string, voiceId: string): Promise<{ audioRef: string }>; }
export interface ImageProvider { name: string; generate(prompt: string): Promise<{ imageRef: string }>; }
export interface VideoProvider { name: string; generate(prompt: string): Promise<{ videoRef: string }>; }
export interface AvatarProvider { name: string; render(characterId: string, script: string): Promise<{ videoRef: string }>; }

export class ProviderRegistry {
  private providers = new Map<string, unknown>();
  register(kind: "text" | "voice" | "image" | "video" | "avatar", provider: { name: string }): void {
    this.providers.set(kind, provider);
  }
  get<T>(kind: "text" | "voice" | "image" | "video" | "avatar"): T {
    const provider = this.providers.get(kind);
    if (!provider) throw new Error(`Proveedor no configurado: ${kind}. Requiere definición y autorización.`);
    return provider as T;
  }
  configured(): string[] { return [...this.providers.keys()]; }
}
