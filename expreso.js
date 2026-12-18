// Un único reloj para el viaje y los detalles: al pausar no quedan animaciones CSS corriendo.
const trenNavideno = (() => {
  const via = document.getElementById('via');
  const tren = document.getElementById('expreso');
  const parte = id => document.getElementById(id);
  const ruedas = Array.from(parte('ruedas').children, rueda => {
    const x = rueda.x.baseVal.value, y = rueda.y.baseVal.value;
    return { rueda, x, y, radio: 423 - y };
  });
  const vapor = Array.from(parte('vapor').children);
  const chispas = Array.from(parte('chispas').children);
  const girar = (id, grados, pivote) => parte(id).setAttribute('transform', `rotate(${grados} ${pivote})`);
  const duracion = 15;

  // Frenar progresivamente al acercarse a cámara. Al salir, recorrer la curva al revés.
  function distancia(p) {
    return p < .7 ? p / .85 : 1 - (1 - p) ** 2 / .51;
  }

  const farol = parte('farol');
  const silbato = parte('silbato');
  let audio, salida;
  let anunciando = false;

  function silenciar() {
    salida?.disconnect();
    salida = null;
  }

  function configurarSonido(reducido) {
    silbato.hidden = reducido || !window.AudioContext;
    if (silbato.hidden) silenciar();
  }

  silbato.addEventListener('click', async () => {
    const activar = silbato.getAttribute('aria-pressed') === 'false';
    if (activar) {
      try {
        audio ??= new AudioContext();
        await audio.resume();
      } catch {
        silbato.hidden = true;
        return;
      }
    } else silenciar();
    silbato.setAttribute('aria-pressed', String(activar));
    silbato.title = activar ? 'Silenciar tren' : 'Activar sonido del tren';
  });
  parte('fuego').addEventListener('pause', silenciar);
  document.addEventListener('visibilitychange', () => { if (document.hidden) silenciar(); });

  // Dos soplidos suaves con armónicos y una pequeña caída de tono al final.
  function anunciar() {
    if (silbato.getAttribute('aria-pressed') !== 'true' || audio?.state !== 'running') return;
    silenciar();
    salida = audio.createGain();
    salida.connect(audio.destination);
    for (const [demora, duracion] of [[0, .55], [.7, .92]]) {
      const inicio = audio.currentTime + demora;
      for (const frecuencia of [392, 494, 587]) {
        const nota = audio.createOscillator();
        const volumen = audio.createGain();
        nota.frequency.setValueAtTime(frecuencia, inicio);
        nota.frequency.linearRampToValueAtTime(frecuencia * .96, inicio + duracion);
        volumen.gain.setValueAtTime(0, inicio);
        volumen.gain.linearRampToValueAtTime(.035, inicio + .09);
        volumen.gain.linearRampToValueAtTime(0, inicio + duracion);
        nota.connect(volumen).connect(salida);
        nota.start(inicio);
        nota.stop(inicio + duracion);
      }
    }
  }

  function dibujar(t, faseAviso = -1) {
    const aviso = faseAviso >= 0 && faseAviso < 1;
    if (aviso && !anunciando) anunciar();
    if (aviso || anunciando) farol.style.opacity = aviso ? Math.sin(Math.PI * faseAviso) : 0;
    anunciando = aviso;
    if (t < 0 || t >= duracion) {
      if (!via.hidden) via.hidden = true;
      return;
    }
    if (via.hidden) via.hidden = false;
    const escala = tren.getBoundingClientRect().width / 1080;
    if (!escala) return;
    const inicio = window.innerWidth + 65 * escala;
    const centro = window.innerWidth / 2 - 375 * escala;
    const fin = -1080 * escala;
    const x = t < 6 ? inicio + (centro - inicio) * distancia(t / 6)
                    : fin + (centro - fin) * distancia(Math.min(1, (duracion - t) / 7));
    via.style.opacity = Math.min(1, t * 2, (duracion - t) * 2);
    tren.style.transform = `translate3d(${x}px, 0, 0)`;

    // La circunferencia de cada rueda determina su giro; la biela sigue a las motrices.
    const recorrido = (x - inicio) / escala;
    for (const { rueda, x, y, radio } of ruedas) {
      const giro = recorrido / radio * 180 / Math.PI;
      rueda.setAttribute('transform', `translate(${x} ${y}) rotate(${giro}) scale(${radio / 54}) translate(${-x} ${-y})`);
    }
    const angulo = recorrido / 54;
    parte('biela').setAttribute('transform', `translate(${19 * Math.cos(angulo)} ${19 * Math.sin(angulo)})`);

    const saludo = Math.sin(Math.PI * Math.max(0, Math.min(1, (t - 5) / 4)));
    girar('saludo', saludo * (-16 + 19 * Math.sin(t * 8)), '817 579');
    girar('cara-codii', -5 * saludo + 1.5 * Math.sin(t * 3), '595 460');
    girar('gorro-codii', 2 * Math.sin(t * 4), '600 185');
    const apertura = Math.min(1, .09 + Math.abs(t % 3.1 - .52) * 11);
    parte('ojos-codii').setAttribute('transform', `translate(0 320) scale(1 ${apertura}) translate(0 -320)`);
    parte('codii').setAttribute('transform', `translate(0 ${4 * Math.sin(t * 4)})`);
    vapor.forEach((nube, i) => {
      const p = (t / 2.4 + i / vapor.length) % 1;
      nube.setAttribute('transform', `translate(${136 + 94 * p ** 2} ${178 - 134 * p}) scale(${.25 + p})`);
      nube.style.opacity = .52 * Math.sin(Math.PI * p);
    });
    chispas.forEach((chispa, i) => { chispa.style.opacity = Math.max(0, Math.sin(t * 3 + i * 2)); });
    parte('guirnalda').style.opacity = .83 + .17 * Math.sin(t * 5);
  }
  return { dibujar, configurarSonido, duracion };
})();
