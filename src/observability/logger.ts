/** Registro estructurado (doc. §15): sin credenciales ni datos sensibles. */
export interface LogEntry {
  at: string; jobId?: string; traceId?: string; module: string;
  action: string; state?: string; result?: string; error?: string;
}
export function log(entry: Omit<LogEntry, "at">): LogEntry {
  const full: LogEntry = { at: new Date().toISOString(), ...entry };
  console.log(JSON.stringify(full));
  return full;
}
