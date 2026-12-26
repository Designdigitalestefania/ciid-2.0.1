import type { QualityVerdict } from "../../domain/contracts.js";
import { log } from "../../observability/logger.js";

/** Supervisor de Calidad (doc. Módulo 4): aprobación técnica ≠ autorización editorial. */
export interface QualityCheck {
  durationSec: number; maxDurationSec: number; hasAudio: boolean; format: string;
}
export function evaluate(check: QualityCheck): { verdict: QualityVerdict; observations: string[] } {
  const observations: string[] = [];
  if (check.durationSec <= 0) observations.push("duración inválida");
  if (check.durationSec > check.maxDurationSec) observations.push("excede duración máxima");
  if (!check.hasAudio) observations.push("sin pista de audio");
  const verdict: QualityVerdict = observations.length === 0 ? "approved-technically" : "requires-correction";
  log({ module: "supervisor-calidad", action: "evaluate", result: verdict });
  return { verdict, observations };
}
