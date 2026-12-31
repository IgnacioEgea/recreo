# Voces grabadas

El juego lee en voz alta con frases grabadas (`voces/dora`, mujer, y `voces/alex`, hombre). Cada archivo se llama como la clave de su texto (`LECTURA.clave`), así que al cambiar una frase hay que grabarla de nuevo. Si falta una, la lee la voz del dispositivo.

Se graban con [Kokoro-82M](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped) (licencia Apache 2.0). Hacen falta en una misma carpeta `onnx/model.onnx` (con el nombre `kokoro.onnx`), `tokenizer.json` (en el repositorio sin `-timestamped`) y las voces `ef_dora`, `em_alex`, `af_heart` y `bm_fable` (`.bin`); además, `ffmpeg` y `pip install onnxruntime numpy phonemizer-fork espeakng-loader`.

1. `node herramientas/frases.js infantil infantil5 p1 p2 > frases.txt` (los cursos con voz grabada).
2. `python herramientas/voces/grabar.py <modelos> frases.txt voces mujer` y lo mismo con `hombre`. Solo graba lo que falta.
3. Si has vuelto a grabar frases que ya existían, sube el número de `VOCES` en `herramientas/sw-modelo.js`.
4. `node herramientas/voces/lista.js` y `node herramientas/empaquetar.js`.
