# Graba en voces/<carpeta>/ las frases que falten, a partir de la lista de herramientas/frases.js. Ver LEEME.md.
# Uso: python grabar.py <modelos> <frases.txt> <voces> <mujer|hombre> [parte/total]
import json, os, re, subprocess, sys
import numpy as np, onnxruntime as ort, espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from phonemizer.backend import EspeakBackend
EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
VOCES = {'mujer': ('dora', 'ef_dora', 'af_heart'), 'hombre': ('alex', 'em_alex', 'bm_fable')}  # carpeta, voz en español, voz en inglés
RITMO = {'es-ES': .88, 'en-GB': .8}
modelos, frases, salida, quien, parte = (sys.argv[1:] + ['0/1'])[:5]
carpeta, ves, ven = VOCES[quien]; destino = os.path.join(salida, carpeta); os.makedirs(destino, exist_ok=True)
op = ort.SessionOptions(); op.intra_op_num_threads = 2
modelo = ort.InferenceSession(modelos + '/kokoro.onnx', op, providers=['CPUExecutionProvider'])
entradas = [i.name for i in modelo.get_inputs()]
vocab = json.load(open(modelos + '/tokenizer.json'))['model']['vocab']
estilo = {v: np.fromfile(f'{modelos}/{v}.bin', np.float32).reshape(-1, 1, 256) for v in (ves, ven)}
fon = {'es-ES': EspeakBackend('es', preserve_punctuation=True, with_stress=True, tie='^'), 'en-GB': EspeakBackend('en-gb', preserve_punctuation=True, with_stress=True, tie='^')}
JUNTOS = [('t^ʃ', 'ʧ'), ('d^ʒ', 'ʤ'), ('t^s', 'ʦ'), ('d^z', 'ʣ'), ('a^ɪ', 'I'), ('e^ɪ', 'A'), ('a^ʊ', 'W'), ('ɔ^ɪ', 'Y'), ('ə^ʊ', 'Q'), ('o^ʊ', 'O'), ('^', '')]
ORD = {'1': 'primer', '2': 'segund', '3': 'tercer', '4': 'cuart', '5': 'quint', '6': 'sext', '7': 'séptim', '8': 'octav', '9': 'noven', '10': 'décim'}

def decible(t):
    """Escribe con palabras los signos que no se pronuncian bien."""
    t = re.sub(r'\b(\d+)([ºª])', lambda m: ORD.get(m[1], m[1]) + ('o' if m[2] == 'º' else 'a'), t)
    t = re.sub(r'\b1 €', '1 euro', t).replace('€', 'euros')
    t = re.sub(r'(?<=[A-Za-záéíóúñ])-(?=[A-Za-záéíóúñ])', ', ', t) if 'T-shirt' not in t else t  # sílabas: ma-no
    t = re.sub(r'(?<!\w)-(?=[a-záéíóúñ])', '', t)  # terminaciones: -ón
    for a, b in (('−', ' menos '), ('×', ' por '), ('+', ' más '), ('=', ' igual a '), ('%', ' por ciento'), ('cm²', 'centímetros cuadrados'), ('m²', 'metros cuadrados'), ('°', ' grados'), ('→', ','), (' · ', ', '), (' / ', ', '), ('—', ','), ('…', '...')): t = t.replace(a, b)
    return re.sub(r'\s+', ' ', re.sub(r'[«»()"¿¡]', lambda m: ', ' if m[0] in '()' else '', t)).strip()

def sonidos(t, l):
    p = fon[l].phonemize([decible(t) if l == 'es-ES' else t.replace('«', '').replace('»', '')])[0].strip()
    for a, b in JUNTOS: p = p.replace(a, b)
    if l == 'es-ES': p = re.sub('[bβ]ˈaka', 'vˈaka', p); p = p.replace('ʎ', 'j')  # ajustes para que se entienda bien «vaca» y la «ll»
    return p if p[-1:] in '.!?' else p + '.'

def con_ingles(t):
    """Texto en español con palabras inglesas entre comillas «»: cada parte, con sus sonidos."""
    if '«' not in t and not re.search(r'[áéíóúñ¿¡]| (es|son|de|la|el|se|un|una) ', t): return sonidos(t, 'en-GB')
    t = re.sub(r'^(One, [a-z, ]+)\.', r'«\1».', t)
    p = ''
    for i, x in enumerate(re.split('[«»]', t)):
        ing = i % 2 and not re.search('[áéíóúñ¿¡]', x) and x.lower() not in ('hola', 'gracias')
        if x.strip(): y = fon['en-GB' if ing else 'es-ES'].phonemize([decible(x) if not ing else x.replace('___', '...')])[0].strip(); p += (' ' if re.match(r'\w', x.strip()) or ing else '') + y
    for a, b in JUNTOS: p = p.replace(a, b)
    return p.replace('ʎ', 'j').strip()

MARCO = {'es-ES': ('Escucha esta palabra', 'Ahora dila tú.'), 'en-GB': ('Listen to this word', 'Now you say it.')}

def generar(p, l):
    """Audio y principio de cada sonido, en muestras."""
    v = ves if l == 'es-ES' else ven; k = [vocab[c] for c in p if c in vocab]
    if len(k) > 509: raise SystemExit('Frase demasiado larga: ' + p)
    a, d = modelo.run(None, dict(zip(entradas, ([[0, *k, 0]], estilo[v][len(k)], np.array([RITMO[l]], np.float32)))))
    a = a.reshape(-1); d = np.asarray(d).reshape(-1)
    return a, np.concatenate([[0], np.cumsum(d)]) * len(a) / d.sum()

def es_corta(t, l): return not re.search(r'[.!?…:]', t) and len(sonidos(t, l)) <= 20

def corta(t, l):
    """Las palabras sueltas salen mal si se generan solas: se dicen dentro de una frase y se recortan por el silencio de los lados."""
    limpio = lambda x: ''.join(c for c in sonidos(x, l) if c in vocab)
    p = limpio(t).rstrip('.'); antes = limpio(MARCO[l][0]).rstrip('.') + ': '
    a, c = generar(antes + p + '. ' + limpio(MARCO[l][1]), l); ini = 1 + len(antes); fin = ini + len(p)
    e = np.convolve(a ** 2, np.ones(480) / 480, 'same'); x0, x1, y0, y1 = int(c[ini - 2]), int(c[ini] + 720), int(c[fin] - 240), int(c[fin + 2])
    a = a[x1 - 1 - e[x0:x1][::-1].argmin():y0 + e[y0:y1].argmin()]
    return np.concatenate([a, np.zeros(7200, np.float32), a]) if l == 'en-GB' and ' ' not in t else a  # en inglés, dos veces

def decir(t, l, mezcla=0):
    a = corta(t, l) if not mezcla and es_corta(t, l) else generar(con_ingles(t) if mezcla else sonidos(t, l), l)[0]
    fuerte = np.where(np.abs(a) > .01 * np.abs(a).max())[0]; a = a[max(0, fuerte[0] - 1200):fuerte[-1] + 3600]
    a = np.concatenate([a, np.zeros(2400, np.float32)]); r = np.sqrt((a[np.abs(a) > .02] ** 2).mean())
    a = a * .13 / r; pico = np.abs(a).max()
    return np.where(np.abs(a) > .8, np.sign(a) * (.8 + .17 * np.tanh((np.abs(a) - .8) / .17)), a) if pico > .97 else a

if __name__ == '__main__':
    n, de = map(int, parte.split('/')); lista = [json.loads(x) for x in open(frases)][n::de]; hechas = 0
    for clave, l, t, *mezcla in lista:
        f = f'{destino}/{clave}.mp3'
        if os.path.exists(f): continue
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '32k', '-f', 'mp3', f + '.t'], input=decir(t, l, *mezcla).astype('<f4').tobytes(), check=True)
        os.rename(f + '.t', f); hechas += 1
        if hechas % 200 == 0: print(quien, parte, hechas, flush=True)
    print(quien, parte, 'terminado', hechas, flush=True)
