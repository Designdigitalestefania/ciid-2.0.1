import { z } from "zod";

/** Contratos entre módulos (doc. §9): tipos + validación Zod, sin dependencias circulares. */
export const SourceRecordSchema = z.object({
  id: z.string().min(1),
  provenance: z.string().min(1),
  title: z.string().min(1),
  receivedAt: z.string().datetime(),
  status: z.enum(["pending-review", "organized", "verified", "rejected"]).default("pending-review"),
});
export type SourceRecord = z.infer<typeof SourceRecordSchema>;

export const EditorialBriefSchema = z.object({
  id: z.string().min(1),
  sourceIds: z.array(z.string().min(1)).min(1),
  topic: z.string().min(1),
  factsToConfirm: z.array(z.string()).default([]),
  authorizedForProduction: z.boolean().default(false),
});
export type EditorialBrief = z.infer<typeof EditorialBriefSchema>;

export const QualityVerdictSchema = z.enum([
  "approved-technically", "observed", "requires-correction", "rejected",
]);
export type QualityVerdict = z.infer<typeof QualityVerdictSchema>;
