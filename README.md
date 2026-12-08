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

## Privacidad y alcance

- El audio se procesa en el navegador; no se graba, almacena ni envía.
- El historial visual de detección vive en la sesión de la página, no en disco.
- La partitura se lee en memoria en el navegador. Acepta MusicXML sin comprimir (máximo 2 MB); no hay OCR, PDF, MIDI ni carga al servidor.
- La demo usa una secuencia sencilla sintética; no hay muestras de audio, partituras de terceros, cuentas, llaves ni configuración personal.

## Pruebas y compilación

```bash
npm test
npm run build
npm run preview
```

`dist/` contiene la web estática; puedes alojarla en cualquier servicio de HTTPS sin backend. La edición Community empieza con un historial Git nuevo y separado del proyecto personal.
