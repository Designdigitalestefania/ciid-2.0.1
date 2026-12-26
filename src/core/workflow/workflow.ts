import { z } from "zod";

/** Estados técnicos de ejecución (contrato propuesto, doc. §8). */
export const ExecutionStateSchema = z.enum([
  "CREATED", "VALIDATING", "READY", "RUNNING", "WAITING_HUMAN",
  "COMPLETED", "FAILED", "BLOCKED", "CANCELLED",
]);
export type ExecutionState = z.infer<typeof ExecutionStateSchema>;

/** Transiciones permitidas. WAITING_HUMAN protege la autorización editorial. */
export const TRANSITIONS: Record<ExecutionState, ExecutionState[]> = {
  CREATED: ["VALIDATING", "CANCELLED"],
  VALIDATING: ["READY", "BLOCKED", "FAILED", "CANCELLED"],
  READY: ["RUNNING", "CANCELLED"],
  RUNNING: ["WAITING_HUMAN", "COMPLETED", "FAILED", "BLOCKED", "CANCELLED"],
  WAITING_HUMAN: ["RUNNING", "BLOCKED", "CANCELLED"],
  COMPLETED: [],
  FAILED: [],
  BLOCKED: ["VALIDATING", "CANCELLED"],
  CANCELLED: [],
};

export function canTransition(from: ExecutionState, to: ExecutionState): boolean {
  return TRANSITIONS[from].includes(to);
}

export const WorkflowStepSchema = z.object({
  id: z.string().min(1),
  module: z.string().min(1),
  requiresHumanAuthorization: z.boolean().default(false),
});
export type WorkflowStep = z.infer<typeof WorkflowStepSchema>;

export const WorkflowSchema = z.object({
  id: z.string().min(1),
  version: z.string().min(1),
  steps: z.array(WorkflowStepSchema).min(1),
});
export type Workflow = z.infer<typeof WorkflowSchema>;
