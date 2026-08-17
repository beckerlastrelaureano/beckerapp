/**
 * marca.js — Configuración de marca (branding) de ESTE cliente
 * -----------------------------------------------------------------------
 * NOTA: este deployment es la versión "multi-alumno" (con login, roles,
 * pagos) de Becker App, para que Becker mismo actúe como entrenador de
 * sus propios clientes. La Becker App original (100% local, sin login)
 * sigue existiendo aparte, sin tocar.
 */

const MARCA = {
  nombre: 'Becker',
  sufijo: 'App',

  nombreCompleto: 'Becker App',
  descripcion: 'Rutinas por objetivo, seguimiento de entrenamiento, progreso y estadísticas.',

  tagline: 'Entrena · Conecta · Transforma',

  // Paleta original de Becker App / Becker Center.
  colorAcento: '#0F5D75',
  colorAcentoClaro: '#1B87A8',
  colorAcentoRgb: '15, 93, 117',
};

(function aplicarMarca() {
  document.title = `${MARCA.nombreCompleto} — Panel de entrenador`;
  const setMeta = (selector, attr, valor) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, valor);
  };
  setMeta('meta[name="description"]', 'content', `${MARCA.nombreCompleto}: ${MARCA.descripcion}`);
  setMeta('meta[name="theme-color"]', 'content', MARCA.colorAcento);
  setMeta('meta[name="apple-mobile-web-app-title"]', 'content', MARCA.nombreCompleto);
  const raiz = document.documentElement.style;
  raiz.setProperty('--color-acento', MARCA.colorAcento);
  raiz.setProperty('--color-acento-claro', MARCA.colorAcentoClaro);
  raiz.setProperty('--color-acento-rgb', MARCA.colorAcentoRgb);
})();
