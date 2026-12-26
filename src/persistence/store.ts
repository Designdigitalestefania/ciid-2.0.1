import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { log } from "../observability/logger.js";

/** Persistencia local inicial con SQLite integrado de Node (doc. §13).
 *  Migración a PostgreSQL queda como evolución posterior. */
export class CiidStore {
  private db: DatabaseSync;
  constructor(path = "output/ciid.db") {
    if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
    this.db = new DatabaseSync(path);
    this.db.exec(`CREATE TABLE IF NOT EXISTS records (
      id TEXT PRIMARY KEY, kind TEXT NOT NULL, payload TEXT NOT NULL, created_at TEXT NOT NULL)`);
    log({ module: "persistence", action: "open", result: path });
  }
  save(kind: string, id: string, payload: unknown): void {
    this.db.prepare("INSERT OR REPLACE INTO records (id, kind, payload, created_at) VALUES (?, ?, ?, ?)")
      .run(id, kind, JSON.stringify(payload), new Date().toISOString());
  }
  get<T>(id: string): T | undefined {
    const row = this.db.prepare("SELECT payload FROM records WHERE id = ?").get(id) as { payload: string } | undefined;
    return row ? JSON.parse(row.payload) as T : undefined;
  }
  list<T>(kind: string): T[] {
    const rows = this.db.prepare("SELECT payload FROM records WHERE kind = ? ORDER BY created_at").all(kind) as { payload: string }[];
    return rows.map(r => JSON.parse(r.payload) as T);
  }
  close(): void { this.db.close(); }
}
