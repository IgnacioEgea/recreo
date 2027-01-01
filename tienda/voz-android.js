// El navegador interno de Android no sabe leer en voz alta. Esto conecta el juego con la voz del sistema a través del complemento TextToSpeech.
if (window.Capacitor?.getPlatform?.() === 'android' && !('speechSynthesis' in window)) {
  let turno = 0;
  const pedir = (m, o = {}) => Capacitor.nativePromise('TextToSpeech', m, o);
  window.SpeechSynthesisUtterance = class { constructor(texto) { this.text = texto; this.lang = 'es-ES'; this.rate = 1; this.volume = 1; this.pitch = 1; } };
  window.speechSynthesis = {
    speaking: false,
    getVoices: () => [],
    cancel() { turno++; if (this.speaking) { this.speaking = false; pedir('stop').catch(() => {}); } },
    speak(u) {
      const mio = ++turno, fin = () => { if (mio === turno) this.speaking = false; };
      this.speaking = true;
      pedir('speak', { text: u.text, lang: u.lang, rate: u.rate, volume: u.volume, pitch: u.pitch, queueStrategy: 0 }).then(fin, () => /^(ca|eu|gl)/.test(u.lang) && mio === turno ? pedir('speak', { text: u.text, lang: 'es-ES', rate: u.rate, volume: u.volume, pitch: u.pitch, queueStrategy: 0 }).then(fin, fin) : fin());
    }
  };
}
