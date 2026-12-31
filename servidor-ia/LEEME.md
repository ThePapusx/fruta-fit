# Servidor para reconocer fotos (sin publicar)

La app **no usa** este servidor: `SERVIDOR_IA` está vacío en `js/ia.js`, así que la función está apagada.

## Cómo funciona

1. El teléfono achica la foto y le quita los datos ocultos. La persona autoriza **esa** foto.
2. La foto va a este servidor, que tiene la clave en una variable de entorno.
3. El servidor revisa origen, tamaño, formato, metadatos y límites, y recién ahí consulta a Google.
4. La respuesta se valida completa. Si algo falta o no tiene sentido, se rechaza.
5. El teléfono la valida otra vez, busca los nombres en la base de la app y la persona confirma cada alimento.

No guarda fotos ni escribe datos personales en registros. Los límites (10 por hora por persona, 200 al día) viven en memoria: con más de un servidor hay que moverlos a una base compartida.

## Antes de activarlo

- **Términos de Google** (revisados el 31-12-2026): exigen 18 años, prohíben apps dirigidas a menores o que ellos puedan usar, dicen que el servicio es para uso profesional o de negocios y "no para consumo", y prohíben el consejo médico. Hoy Fruta Fit admite desde 14 años. Hay que resolverlo con asesoría legal o usar otro proveedor.
- En el plan gratuito, Google puede usar las fotos y personas pueden revisarlas. Para una app comercial haría falta un plan pagado.
- Falta un control de acceso real (cuentas o App Attest). Revisar el origen no detiene a alguien que imite a la app.
- Falta probarlo con la API verdadera. Solo se probó con respuestas simuladas.

## Probarlo en este computador

`node --env-file=servidor-ia/.env servidor-ia/servidor.mjs`
