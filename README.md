# Absolute Ear Community

Afinador y analizador musical para navegador, con piano virtual y lectura básica de partituras. Funciona sin servidor de aplicaciones ni cuenta. La estimación de afinación, espectro y acordes es orientativa.

## Arranque local

Requisitos: Git y Node.js 22.13+ (o Node.js 24 LTS).

```bash
git clone https://github.com/adrisan86/absolute-ear-community.git
cd absolute-ear-community
npm ci
npm run dev
```

Abre la dirección de localhost que imprime Vite. El botón **Escuchar** solicita permiso de micrófono solo al activarlo; **Parar** libera la captura. Si lo sirves en otra máquina, usa HTTPS para permitir el micrófono. Puedes usar el piano virtual y el ejemplo de partitura sin micrófono.

## Tocar un acorde

1. Abre **Piano** y selecciona una tecla con el ratón, el dedo o el tabulador.
2. Mantén pulsadas **Z**, **C** y **B** para tocar Do, Mi y Sol. Prueba **Q**, **E** y **T** para subir una octava. Cada tecla del piano indica su atajo. También puedes tocar la nota enfocada con **Espacio** o **Intro**.
3. Activa **Sostener** para formar un acorde tocando las notas de una en una. Vuelve a pulsar una nota para quitarla. **Silenciar** detiene todas las notas.

Los atajos funcionan mientras el foco está en el teclado del piano. **Esc** silencia las notas. Si ocultas la pestaña, cambias de ventana o desactivas **Sostener**, se corta el sonido.

## Privacidad y alcance

- El audio se procesa en el navegador; no se graba, almacena ni envía.
- El historial visual de detección vive en la sesión de la página, no en disco.
- La partitura se lee en memoria en el navegador. Acepta MusicXML sin comprimir (máximo 2 MB); no hay OCR, PDF, MIDI ni carga al servidor.
- La demo usa una secuencia sencilla sintética; no hay muestras de audio, partituras de terceros, cuentas, llaves ni configuración personal.

## Pruebas y compilación

```bash
npm run lint
npm test
npm run build
npm run preview
```

GitHub Actions ejecuta las comprobaciones de estilo, pruebas y compilación con Node.js 22 y 24 en las solicitudes de cambios y al actualizar `main`.

`dist/` contiene la web estática; puedes alojarla en cualquier servicio de HTTPS sin backend. La edición Community empieza con un historial Git nuevo y separado del proyecto personal.
