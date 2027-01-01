// Cómo se llama cada dibujo, para decirle al niño qué ha tocado: nombrar('vaca') → 'la vaca'.
const NOMBRES = (() => {
  const m = {};
  // f y m: femenino y masculino. Con «=» se da el nombre cuando no coincide con la clave.
  const poner = (art, l) => l.split(' ').forEach(p => { const [k, n = k] = p.split('='); m[k] = art + ' ' + n.replace(/_/g, ' '); });
  poner('la', 'pelota vaca silla cama llave mesa mochila vela leche oveja mano nariz bici guitarra flor bombilla oreja mariposa lunaLlena=luna_llena rana ola tortuga camiseta zanahoria carta casa lluvia seta rueda nieve playa gallina abeja arana=araña serpiente corona montana=montaña ciudad campana nina=niña abuela planta cueva gota lunaNueva=luna_nueva lunaCuarto=media_luna lunaCreciente=luna_creciente');
  poner('el', 'tren coche pan zapato lapiz=lápiz leon=león gato perro sol hospital dino=dinosaurio arbol=árbol pez caballo pato libro gorro velero avion=avión platano=plátano helado movil=móvil pajaro=pájaro autobus=autobús ojo cerdo elefante huevo tractor colegio castillo teatro cactus paraguas fuego tambor bebe=bebé casco=casco_de_caballero bombero=casco_de_bombero molino latido=corazón cepillo jabon=jabón otono=otoño cubito=cubito_de_hielo volcan=volcán semaforo=semáforo telViejo=teléfono_antiguo dolmen acueducto vapor vasoLleno=vaso_lleno vasoVacio=vaso_vacío vasoMedio=vaso_por_la_mitad rectangulo=rectángulo cascoBici=casco_de_la_bici');
  poner('las', 'tijeras piramides=pirámides'); m.hacha = 'el hacha';
  const COLOR = { '#d6263b': 'rojo', '#1f56c9': 'azul', '#ffd034': 'amarillo', '#38b35a': 'verde', '#f58a1f': 'naranja', '#8a4fd0': 'morado', '#ff8fc0': 'rosa', '#7a4a22': 'marrón', '#1a1a1a': 'negro', '#ffffff': 'blanco' };
  const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'], FEM = n => n === 1 ? 'una' : NUM[n], DE = { manzana: 'manzana', estrella: 'estrella', flor: 'flor', pez: 'pez' }, PL = { manzana: 'manzanas', estrella: 'estrellas', flor: 'flores', pez: 'peces' };
  const cuantos = v => { const [n, q] = v.split(':'); return (q === 'pez' ? +n === 1 ? 'un' : NUM[n] : FEM(+n)) + ' ' + (+n === 1 ? DE : PL)[q]; };
  const OTROS = {
    emo: v => 'la cara ' + ({ alegre: 'alegre', triste: 'triste', enfadado: 'enfadada', miedo: 'de miedo' })[v],
    fig: v => ({ 0: 'el círculo', 3: 'el triángulo', 4: 'el cuadrado', 5: 'el pentágono', 6: 'el hexágono' })[v],
    cont: cuantos, varios: cuantos, grupo: cuantos,
    plato: v => +v ? 'el plato con ' + NUM[v].replace(/^uno$/, 'una') + (+v === 1 ? ' manzana' : ' manzanas') : 'el plato vacío', num: v => 'el ' + NUM[v], globo: v => 'el globo ' + COLOR[v], torre: v => 'la torre de ' + (+v === 1 ? 'un bloque' : NUM[v] + ' bloques'),
    billete: v => 'el billete de ' + v + ' euros', moneda: v => 'la moneda de ' + v + (+v === 1 ? ' euro' : ' euros'), contenedor: v => 'el contenedor ' + v.replace('marron', 'marrón'),
    cuerpo: v => ({ esfera: 'la esfera', cubo: 'el cubo', cono: 'el cono', cilindro: 'el cilindro', piramide: 'la pirámide' })[v],
    flecha: v => 'la flecha hacia ' + (/(ch|d)a$/.test(v) ? 'la ' : '') + v, letra: v => 'la letra ' + v, palabra: v => 'la palabra «' + v.toLowerCase() + '»',
    vagon: v => 'el ' + ['', 'primer', 'segundo', 'tercer', 'cuarto', 'quinto'][v] + ' vagón', tam: v => 'la pelota ' + ({ 84: 'grande', 50: 'mediana', 26: 'pequeña' })[v],
    reloj: v => { const [h, min] = v.split(':').map(Number); return 'el reloj que marca ' + (h === 1 ? 'la 1' : 'las ' + h) + (min === 30 ? ' y media' : min ? ' y ' + min : ' en punto'); },
    frac: v => ({ '1:2': 'la mitad', '1:4': 'un cuarto', '2:3': 'dos tercios', '3:4': 'tres cuartos' })[v],
    pos: v => 'la pelota ' + ({ dentro: 'dentro', fuera: 'fuera', encima: 'encima', sobre: 'encima', debajo: 'debajo', lado: 'al lado' })[v]
  };
  return k => { const i = k.indexOf(':'); return i < 0 ? m[k] : OTROS[k.slice(0, i)]?.(k.slice(i + 1)); };
})();
const nombrar = k => NOMBRES(k) || '';
