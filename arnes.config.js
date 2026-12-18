// Configuración del arnés de diseño del paquete (@integrationnode/ui 1.3.0, contracts/arnes-en-paquete.md de la
// spec 037): lo que es de la web de Shopify. Lo que no se dice aquí toma el valor del hub, de donde sale el arnés.
export default {
  base: '/shopify-odoo/',
  idiomasVisual: ['es', 'en', 'de', 'pl'],
  // La solidez, en los 8 idiomas del sitio (los de construir.js).
  idiomasSolidez: null,
  // El main local: lleva el historial de la v1.3.1, que origin/main aún no tiene (research R1, R12).
  referencia: 'main',
  datosFijos: {},
  rendimiento: ['index.html', 'pricing.html'],
  contratos: 'herramientas/contratos.spec.js',
  // Casi 0: el borde redondeado del botón corto de la barra móvil («Obtener», pseudo-elemento) sale con 1 o 2 unidades
  // de color distintas de una carga a otra (16 píxeles de antialias, distancia hasta 0,0072, medido el 18-dic; el mismo
  // ruido que tiene la web de Gmail). 0,008 lo absorbe y el cambio de gris de la prueba de T041 del hub (0,0084) sigue
  // fallando. Si el ruido se quita en el paquete, volver a 0.
  threshold: 0.008,
  construir: './construir.js',
  // Lo que se sirve: las páginas publicadas, los recursos del sistema y las imágenes, los scripts del sitio.
  servido: [':(glob)**/*.html', ':(glob)**/*.js', ':!construir.js', ':!arnes.config.js', ':!herramientas', ':!test', ':!paginas', ':!sitio', ':!src', ':!node_modules', 'assets', 'img', 'favicon.png', ':(glob,exclude)**/.DS_Store'],
  // Ninguna página depende del día.
  ahora: null,
  // Los desbordes, también a 360 y 375 (Android de 360, iPhone de 375): la revisión del 19-dic encontró titulares y
  // botones que se salían entre 360 y 414 px y que 320 y 390 no veían.
  anchos: { desborde: [320, 360, 375] },
};
