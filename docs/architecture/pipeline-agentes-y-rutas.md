# Pipeline de agentes y rutas de producción CIID 2.0

Principio: una noticia verificada y aprobada, múltiples productos.
El expediente editorial maestro es la fuente común; cada producto tiene
composición, duración, formato y validación propios.

## Flujo integral
Ingesta → Radar Informativo → Verificador de Evidencia → Monitor Editorial
→ Autorización editorial humana → Productor Audiovisual y Gráfico
→ Motores de producción → Motor FFmpeg → Supervisor de Calidad
→ Aprobación editorial final → Distribución y trazabilidad.

## Agentes especializados
- Radar Informativo: buscar, recibir y clasificar información.
- Verificador de Evidencia: contrastar fuentes y documentar evidencias.
- Monitor Editorial: investigar, contextualizar y estructurar noticias.
- Productor Audiovisual y Gráfico: escenas, recursos e imagen informativa.
- Supervisor de Calidad: validar productos y detectar errores.
- Ops Agent: supervisar ejecuciones, errores y registros técnicos.
El Orchestrator coordina a todos; ningún agente se salta autorizaciones.

## Ruta gráfica
Imagen informativa con identidad Monitor Noticias, plantilla reutilizable:
encabezado institucional, titular de impacto, bajada y pie de corroboración.
No toda noticia necesita video.

## Ruta audiovisual multiformato
Monitor Noticias 60-180 s (16:9 y 9:16); Monitor Clima 30-60 s (9:16,
Fanny y Valeria); Reels 15-60 s (9:16); cortinillas e identificadores.
Producción por escenas: regenerar solo la escena con error.

## Estado
Núcleo, Radar, Monitor, Productor, FFmpeg, Supervisor, Fichas, persistencia
y conectores gratuitos implementados con pruebas. Verificador de Evidencia
y Ops Agent: responsabilidades en formalización. Distribución: contemplada,
sin especificación detallada. Publicación automática: prohibida.
