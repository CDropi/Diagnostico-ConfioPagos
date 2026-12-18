# Diagnóstico Confío Pagos

App web estática (HTML, CSS y JavaScript): no necesita instalar nada ni compilar.

## Estructura
- `index.html`: punto de entrada.
- `css/estilos.css`: estilos con la identidad de Confío Pagos.
- `js/config.js`: **todo lo editable**: webhook del CRM, enlace de agenda, política de datos, preguntas, fórmula del diagnóstico y textos.
- `js/app.js`: lógica de las pantallas (datos, bienvenida, preguntas, cálculo, resultado y envío al CRM).
- `media/`: logo, isotipo y personajes.

## Pendientes para producción
1. **Webhook**: ya está en `AJUSTES.webhookUrl` (`js/config.js`); TI debe confirmar que llegan los envíos.
2. **Personaje**: poner las rutas de los PNG en `IMG` (`js/config.js`).
3. **Política de datos**: poner el enlace en `AJUSTES.politicaDatosUrl`.

## Envío al CRM
Al terminar el diagnóstico se hace un POST al webhook con el contacto, las respuestas (id y texto) y el resultado.
Se envía como `text/plain` con el JSON en el cuerpo para evitar el bloqueo de CORS del navegador; el webhook debe leer el cuerpo como JSON.

## Probar en local
Abrir `index.html` en el navegador, o con servidor: `npx serve .` / `python3 -m http.server`.
