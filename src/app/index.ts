import { loadConfig } from "../core/config/config.js";
import { Orchestrator } from "../core/orchestrator/orchestrator.js";

const config = loadConfig();
const orchestrator = new Orchestrator();
console.log(JSON.stringify({ service: "ciid-2.0", state: "core-ready", nodeEnv: config.nodeEnv }));
export { config, orchestrator };
