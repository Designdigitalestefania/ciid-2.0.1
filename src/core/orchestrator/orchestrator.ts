import { randomUUID } from "node:crypto";
import { canTransition, type ExecutionState, type Workflow } from "../workflow/workflow.js";

export interface Execution {
  jobId: string;
  traceId: string;
  workflowId: string;
  state: ExecutionState;
  createdAt: string;
  history: { state: ExecutionState; at: string; note?: string }[];
  humanAuthorizations: { stepId: string; authorizedBy: string; at: string }[];
}

/** Orchestrator: coordina ejecuciones, estados y autorizaciones humanas.
 *  Regla inalterable: sin autorización humana registrada, el flujo se detiene. */
export class Orchestrator {
  private executions = new Map<string, Execution>();

  createExecution(workflow: Workflow): Execution {
    const now = new Date().toISOString();
    const exec: Execution = {
      jobId: randomUUID(), traceId: randomUUID(),
      workflowId: workflow.id, state: "CREATED", createdAt: now,
      history: [{ state: "CREATED", at: now }], humanAuthorizations: [],
    };
    this.executions.set(exec.jobId, exec);
    return exec;
  }

  transition(jobId: string, to: ExecutionState, note?: string): Execution {
    const exec = this.mustGet(jobId);
    if (!canTransition(exec.state, to)) {
      throw new Error(`Transición no permitida: ${exec.state} → ${to}`);
    }
    exec.state = to;
    exec.history.push({ state: to, at: new Date().toISOString(), note });
    return exec;
  }

  authorize(jobId: string, stepId: string, authorizedBy: string): Execution {
    const exec = this.mustGet(jobId);
    exec.humanAuthorizations.push({ stepId, authorizedBy, at: new Date().toISOString() });
    return exec;
  }

  hasAuthorization(jobId: string, stepId: string): boolean {
    return this.mustGet(jobId).humanAuthorizations.some(a => a.stepId === stepId);
  }

  private mustGet(jobId: string): Execution {
    const exec = this.executions.get(jobId);
    if (!exec) throw new Error(`Ejecución no encontrada: ${jobId}`);
    return exec;
  }
}
