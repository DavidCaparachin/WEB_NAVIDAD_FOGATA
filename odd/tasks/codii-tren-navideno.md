# Expreso de CODii sobre la chimenea
Rama `feature/codii-tren-navideno` desde `aced578`; entrega local, ask-on-risk (~400 líneas, cortes T1 / T2).
Pruebas: navegador local con reloj controlado, revisión visual y `git diff --check`; no hay suite instalada.

## Specs
S1. «VAMOS A CREA UNA VARIANTE EN OTRA RAMA, DONDE AQUI LE QUIERO AGREGAR A CODII Y UN TREN [Image #1] LLEGANDO, ANIMADO QUE PASE, PRIMERO PASAME COMO SE VERIA UNA IDEA NO LO REALICES AUN» — comprobar rama, entrada, saludo, salida y vuelta.
S2. «Y LA NIMACION QUE YA ESTA QUE PASARIA» — comprobar que se conserva la visita existente y los controles de la chimenea.
S3. «OKEY APLICALO» — aplicar la propuesta posterior al boceto: señal durante la mirada, salida rápida y paso de CODii de derecha a izquierda con regalos. Comprobar secuencia, pausa y repetición.

## Tasks
- T1 [hecho] S1–S3 · local · Tren ilustrado, CODii y recorrido con el reloj de la escena · 3a2a061.
- T2 [hecho] S2–S3 · local · Sincronización de la señal de llegada, salida y comprobación de la escena completa · 7d8f5e9.

## Log
L1. VAMOS A CREA UNA VARIANTE EN OTRA RAMA, DONDE AQUI LE QUIERO AGREGAR A CODII Y UN TREN [Image #1] LLEGANDO, ANIMADO QUE PASE, PRIMERO PASAME COMO SE VERIA UNA IDEA NO LO REALICES AUN
L2. 2026-12-18: Y LA NIMACION QUE YA ESTA QUE PASARIA
L3. 2026-12-18: OKEY APLICALO
L4. La aprobación sigue al boceto y a la propuesta de interacción. El adjunto es visible como referencia, no está en el árbol como archivo. Usar una adaptación vectorial articulada de CODii y conservar el dibujo y las poses originales del visitante. Silbato opcional por gesto explícito.
L5. T1: la prueba falló sin tren; luego pasaron 9 comprobaciones del navegador, inspección visual del saludo, sintaxis JS y diff. 3a2a061: 317 líneas, RDD medium, no requerido (under_budget).
L6. T2: la prueba falló sin el control del silbato. Tras implementar el aviso, 12 comprobaciones pasaron. Encuadre probado en 320×568, 390×844, 844×390, 1280×720 y 1920×1080. Se verificaron señal de audio por gesto, silencio y avivado. La vista integrada denegó la pantalla completa; en Edge aislado se comprobó la entrada con fuego, tren y controles, y la salida.
L7. 7d8f5e9: 119 líneas, RDD medium, no requerido (under_budget). Cortes: T1 hasta 3a2a061, T2 desde ahí hasta 7d8f5e9 (412 líneas netas de diff conjunto antes del cierre documental). Sin publicación.
