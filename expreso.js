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

  // Frenar progresivamente al acercarse a cámara. Al salir, recorrer la curva al revés.
  function distancia(p) {
    return p < .7 ? p / .85 : 1 - (1 - p) ** 2 / .51;
  }

  function dibujar(t) {
    via.hidden = t < 0 || t >= 15;
    if (via.hidden) return;
    const escala = tren.getBoundingClientRect().width / 1080;
    const inicio = window.innerWidth + 65 * escala;
    const centro = window.innerWidth / 2 - 375 * escala;
    const fin = -1080 * escala;
    const x = t < 6 ? inicio + (centro - inicio) * distancia(t / 6)
                     : fin + (centro - fin) * distancia(Math.min(1, (15 - t) / 7));
    via.style.opacity = Math.min(1, t * 2, (15 - t) * 2);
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
  return { dibujar };
})();
