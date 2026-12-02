# Limitaciones conocidas

- GDELT agotó tiempo, Overpass devolvió 406/429 y la consulta de filas de homicidios en Socrata devolvió 403.
- Bluesky respondió en un host. Queda por confirmar estabilidad y alcance geográfico de la muestra.
- Meta solo tiene token de aplicación válido y TikTok no emitió token en la verificación inicial. Gemini generó texto con Flash-Lite 3.5 y sigue pendiente su integración.
- La vigencia y licencia de capas temáticas, cobertura poblacional por barrio y descarga de series ambientales requieren validación. Véase el [catálogo de fuentes](DATA_SOURCES.md).
- La licencia de CartografiaBase 9/10 no se pudo vincular con las fichas CC BY-SA 4.0 de 2023 ni confirmar bajo la circular de 2026; sus geometrías consultadas llevan fecha de diciembre de 2014. El servicio catastral alternativo tiene CC BY 4.0 confirmado por su ficha y `serviceItemId`, pero sus capas carecen de fecha de vigencia y clasificación institucional explícita, y Veredas contiene el código duplicado 9011 con geometrías distintas. No se importan ni publican límites nuevos hasta resolver la vigencia, el cruce de códigos, la clasificación y esa colisión. F2-03/F3-01 siguen bloqueadas. Véase [la evidencia de fuentes](DATA_SOURCES.md). El vínculo histórico de Datos.gov.co para Barrio vereda devolvió 404.
- /mapa expone el conteo real de límites recibidos por tipo. El paquete local de referencia cubre 16 comunas y 5 corregimientos; no incluye barrios ni veredas mientras no haya una fuente validada.
