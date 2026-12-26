# Bitácora técnica CIID 2.0

## 2026-12-26 — Fase 0/1: fundamentos y núcleo inicial
- DISEÑADO: arquitectura integral completa (documentación técnica de Fanny).
- IMPLEMENTADO: estructura del repositorio; Config con validación Zod;
  Workflow con estados CREATED…CANCELLED y transiciones controladas;
  Orchestrator con jobId/traceId, historial y autorizaciones humanas.
- PROBADO: TypeScript compila sin errores; 4/4 pruebas unitarias
  (config válida, config inválida rechazada, transiciones, flujo con
  WAITING_HUMAN y autorización registrada); arranque del núcleo OK.
  Entorno de prueba: Node v24, FFmpeg 9.1 (entorno Muse, no Codespaces).
- PENDIENTE: crear repositorio GitHub `ciid-2.0` privado y subir;
  módulos editoriales y audiovisuales (diseñados, sin desarrollar);
  persistencia (SQLite vs PostgreSQL por decidir); proveedores externos.
- BLOQUEADO: nada. Publicación automática: prohibida por diseño.
