/* ============================================================
   CONFIGURACIÓN — Diagnóstico Confío Pagos
   Archivo: js/config.js — se carga ANTES que js/app.js.
   Todo lo editable está aquí: conexión al CRM, agenda, preguntas,
   la fórmula del diagnóstico y sus textos. En los textos, **así** se
   pone en negrilla. Las rutas de imágenes son relativas a index.html.
   ============================================================ */

/* ---- Conexión y enlaces ---- */
const AJUSTES = {
  // Webhook del CRM que entrega TI. Mientras esté vacío, la app funciona
  // igual pero no envía nada (en la consola del navegador se ve el JSON
  // que se habría enviado, para revisarlo).
  webhookUrl: 'https://n8n-n8n.ojjmzk.easypanel.host/webhook/confio_pagos',

  // Enlace para agendar con el comercial (se abre en otra pestaña).
  agendaUrl: 'https://link.dropi.co/widget/bookings/hablemos-de-confo-30-minutos',

  // Política de tratamiento de datos. Si queda vacío, el texto de
  // autorización se muestra sin enlace.
  politicaDatosUrl: '',

  // Identificador que viaja al CRM para saber de dónde vino el contacto.
  fuente: 'diagnostico-confio-pagos',

  moneda: 'COP',
};

/* ---- Imágenes ----
   personaje*: ilustraciones del personaje de Confío. Mientras estén en
   null no se muestran; cuando lleguen los PNG, se ponen aquí. */
const IMG = {
  logo: 'media/Logo_Confio_Pagos.png',
  isotipo: 'media/Isotipo_Confio.png',
  personajeDatos: null,
  personajeInicio: 'media/Personaje_Inicio.webp',
  personajePreguntas: 'media/Personaje_Preguntas.webp',   // debajo de la tarjeta de cada pregunta
  personajeAnalizando: null,
  personajeResultado: null,
};

/* ---- Textos generales ---- */
const TEXTOS = {
  datosTitulo: 'Antes de empezar, queremos conocerte',
  autorizacion: 'Autorizo el tratamiento de mis datos personales para recibir el diagnóstico y ser contactado por un asesor.',
  // Pantalla de saludo. \n es salto de línea.
  saludo: 'Hola',
  inicioPregunta: '¿Sabes cuánto te cuesta\n**vender contraentrega?**',
  inicioEtiqueta: 'Responde este diagnóstico',
  inicioDescubre: 'descubre dónde pierdes dinero\ny qué puedes mejorar',
  inicioDestacado: 'Tu negocio',
  inicioNota: 'Te toma menos **de 3 minutos**',
  inicioBoton: 'Comenzar Diagnóstico',
  analizando: 'Calculando cuánto te cuesta el contraentrega…',
  solucionTitulo: 'Así te ayuda Confío Pagos',
  solucionTexto: 'Tu cliente paga por adelantado con PSE o tarjeta y su dinero **queda guardado seguro en Confío Pagos** hasta que recibe su pedido. Si no le llega, le devolvemos su dinero. Más confianza para pagar antes, menos pedidos contraentrega que se devuelven.',
  ctaTitulo: '¿Hablamos de tu caso?',
  ctaTexto: 'Agenda 30 minutos con un asesor de Confío Pagos y revisa cómo bajar este costo en tu operación.',
  ctaBoton: 'Agendar asesoría',
  preguntasTitulo: 'Conoce el perfil de tu negocio',
};

/* ---- Preguntas ----
   tipo:
   - 'numero'   campo numérico. formato: 'pesos' o 'cantidad'. valorInicial
                es el valor por defecto que la persona puede cambiar.
   - 'unica'    una sola opción; al tocarla avanza sola.
   - 'multiple' varias opciones. exclusiva: true deselecciona las demás
                (p. ej. "Ninguna"). conTexto: true pide escribir cuál.
   texto: la pregunta; \n parte la línea y **así** va en negrilla. Cada línea
   se mantiene entera: si no cabe, la letra se achica un poco.
   escena (opcional): cómo aparece el personaje en esa pregunta.
   - 'abajo'   (por defecto) IMG.personajePreguntas asoma bajo la tarjeta.
   - 'lado'    personaje sentado al lado de la pregunta; las opciones
               quedan debajo, fuera de la tarjeta. Usa "personaje".
   - 'esquina'           personaje asomado abajo a la derecha. Usa "personaje".
   - 'esquina-izquierda' igual, pero abajo a la izquierda.
   - 'ninguna'           sin personaje.
   personaje: imagen para esa pregunta (en 'abajo' reemplaza la de IMG).
   alinear: 'izquierda' pega el personaje de 'abajo' al borde izquierdo.
   correr: desplazamiento fino del personaje (ej. '7%' o '-20px'): en 'abajo'
   mueve desde la izquierda; en 'lado', desde la derecha.
   vista: 'mosaico' muestra las opciones múltiples como cuadros con logo
   (campo "logo" de cada opción; si no tiene, se ve el nombre).
   alto: alto fijo (px) del personaje de 'esquina'; solo se reduce si
   llegara a tapar el botón.
   Cada opción tiene un id (lo que viaja al CRM) y un texto (lo que se ve).
   valor: número que usa la fórmula (proporción, 0.9 = 90%). */
const PREGUNTAS = [
  { id: 'pedidos_mes', tipo: 'numero', formato: 'cantidad', minimo: 1,
    texto: '¿Cuántos pedidos\n**despachas al mes?**',
    ayuda: 'Promedio de los últimos 3 meses.', sufijo: 'Pedidos' },

  { id: 'contraentrega', tipo: 'unica', escena: 'lado', personaje: 'media/Personaje_Calculadora.webp',
    texto: 'De cada 10 pedidos,\n**¿cuántos cobras contraentrega?**',
    opciones: [
      { id: '9_de_10',   texto: '9 de 10',        valor: 0.9 },
      { id: '5_a_8',     texto: 'Entre 5 y 8',    valor: 0.65 },
      { id: '4_o_menos', texto: '4 o menos',      valor: 0.3 },
    ] },

  { id: 'devoluciones', tipo: 'unica', escena: 'esquina', personaje: 'media/Personaje_Devuelto.webp', alto: 290,
    texto: 'De cada 100 pedidos contraentrega,\n**¿cuántos te devuelven o rechazan?**',
    opciones: [
      { id: 'no_se',     texto: 'No lo sé',        valor: 0.2, noSabe: true },
      { id: 'mas_25',    texto: 'Más de 25',       valor: 0.3 },
      { id: '15_a_25',   texto: 'Entre 15 y 25',   valor: 0.2 },
      { id: 'menos_15',  texto: 'Menos de 15',     valor: 0.1 },
    ] },

  { id: 'flete_devolucion', tipo: 'numero', escena: 'abajo', personaje: 'media/Personaje_Calculadora_Medio.webp', correr: '7%', formato: 'pesos', minimo: 0, valorInicial: 18000,
    texto: '¿Cuánto pagas de flete\n**por un pedido devuelto?**',
    ayuda: 'Dejamos un valor de referencia. Cámbialo por el tuyo si lo conoces.' },

  { id: 'publicidad_devolucion', tipo: 'numero', escena: 'esquina-izquierda', personaje: 'media/Personaje_Anuncios.webp', formato: 'pesos', minimo: 0, valorInicial: 12000,
    texto: '¿Cuánto te cuesta en publicidad conseguir\n**un pedido que luego se devuelve?**',
    ayuda: 'Si no pautas, escribe 0.' },

  { id: 'confirmacion', tipo: 'unica', escena: 'lado', personaje: 'media/Personaje_Checklist.webp', correr: '7%',
    texto: '¿Confirmas los\npedidos **antes de despacharlos?**',
    opciones: [
      { id: 'no',     texto: 'No, despacho todo lo que entra' },
      { id: 'manual', texto: 'Sí, de forma manual' },
      { id: 'bots',   texto: 'Sí, lo hago con bots' },
    ] },

  { id: 'plataformas', tipo: 'multiple', vista: 'mosaico', escena: 'ninguna',
    texto: '¿Con qué **plataformas vendes hoy?**',
    ayuda: 'Puedes elegir varias.',
    opciones: [
      // logo: ruta del logo de cada plataforma (PNG o SVG). En null se ve el nombre.
      { id: 'whatsapp_redes', texto: 'Solo WhatsApp o redes sociales', logo: 'media/logos/whatsapp.webp' },
      { id: 'wordpress',      texto: 'WordPress',     logo: 'media/logos/wordpress.webp' },
      { id: 'chatea_pro',     texto: 'Chatea Pro',    logo: 'media/logos/chatea-pro.webp' },
      { id: 'shopify',        texto: 'Shopify',       logo: 'media/logos/shopify.webp' },
      { id: 'lucidbot',       texto: 'LucidBot',      logo: 'media/logos/lucidbot.webp' },
      { id: 'tienda_fisica',  texto: 'Tienda física', logo: 'media/logos/tienda-fisica.webp' },
      { id: 'marketplace',    texto: 'Marketplace (Mercado Libre, Falabella)', logo: 'media/logos/marketplace.webp' },
      { id: 'dropi',          texto: 'Dropi',         logo: 'media/logos/dropi.webp', logoAncho: true },
      { id: 'otra',           texto: 'Otro', conTexto: true },
    ] },

  { id: 'tiempo_vendiendo', tipo: 'unica', escena: 'abajo', personaje: 'media/Personaje_Portatil.webp',
    texto: '¿Cuánto llevas\n**vendiendo online?**',
    opciones: [
      { id: 'menos_6m', texto: 'Menos de 6 meses' },
      { id: '6_12m',    texto: '6 a 12 meses' },
      { id: '1_2a',     texto: '1 a 2 años' },
      { id: 'mas_2a',   texto: 'Más de 2 años' },
    ] },

  { id: 'confianza', tipo: 'unica', escena: 'abajo', personaje: 'media/Personaje_Gafas.webp', alinear: 'izquierda',
    texto: '¿Qué le muestras a tu cliente\n**para que confíe en ti?**',
    opciones: [
      { id: 'nada',    texto: 'Nada en particular' },
      { id: 'senales', texto: 'Redes activas, algunas reseñas y garantía escrita' },
    ] },

  { id: 'beneficio_prepago', tipo: 'multiple', escena: 'ninguna',
    texto: '¿Le das algún beneficio\n**al cliente que paga antes?**',
    ayuda: 'Puedes elegir varias.',
    opciones: [
      { id: 'envio_gratis', texto: 'Envío gratis' },
      { id: 'descuento',    texto: 'Descuento' },
      { id: 'regalo',       texto: 'Regalo' },
      { id: 'ninguno',      texto: 'No doy ningún beneficio', exclusiva: true },
    ] },

  { id: 'pasarelas', tipo: 'multiple', vista: 'mosaico', escena: 'ninguna',
    texto: '¿Qué **pasarela de pago usas hoy?**',
    ayuda: 'Puedes elegir varias.',
    opciones: [
      // logo: ruta del logo de cada pasarela. logoAncho: true para logos horizontales.
      { id: 'wompi',        texto: 'Wompi',        logo: 'media/logos/wompi.webp', logoAncho: true },
      { id: 'mercado_pago', texto: 'Mercado Pago', logo: 'media/logos/mercado-pago.webp', logoAncho: true },
      { id: 'bold',         texto: 'Bold',         logo: 'media/logos/bold.webp', logoAncho: true },
      { id: 'epayco',       texto: 'ePayco',       logo: 'media/logos/epayco.webp' },
      { id: 'payu',         texto: 'PayU',         logo: 'media/logos/payu.webp', logoAncho: true },
      { id: 'otra',         texto: 'Otra', conTexto: true },
      { id: 'ninguna',      texto: 'Ninguna', exclusiva: true },
    ] },
];

/* ---- Diagnóstico ----
   Pérdida mensual = pedidos al mes × % contraentrega × % devolución
                     × (flete del devuelto + publicidad del devuelto)
   Los porcentajes salen del "valor" de cada opción de arriba.

   Cada regla mira una respuesta y la manda a "bajo control" o a
   "dónde se te escapa la plata". {lista} se reemplaza por las opciones
   elegidas. Las preguntas sin regla (plataformas, tiempo vendiendo)
   solo viajan al CRM. */
const REGLAS = {
  contraentrega: {
    '9_de_10':   { tipo: 'fuga',    texto: 'Casi todas tus ventas son contraentrega: **cada pedido que despachas es plata en riesgo**.' },
    '5_a_8':     { tipo: 'fuga',    texto: 'Más de la mitad de tus ventas siguen siendo contraentrega.' },
    '4_o_menos': { tipo: 'control', texto: 'La mayoría de tus clientes ya paga antes de recibir.' },
  },
  devoluciones: {
    no_se:    { tipo: 'fuga',    texto: 'No sabes cuántos pedidos te devuelven: **lo que no se mide no se puede bajar**.' },
    mas_25:   { tipo: 'fuga',    texto: 'Más de 25 de cada 100 pedidos contraentrega se te devuelven.' },
    '15_a_25':{ tipo: 'fuga',    texto: 'Entre 15 y 25 de cada 100 pedidos contraentrega se te devuelven.' },
    menos_15: { tipo: 'control', texto: 'Tus devoluciones están por debajo del 15%.' },
  },
  confirmacion: {
    no:     { tipo: 'fuga',    texto: 'Despachas sin confirmar: **pagas flete por pedidos que nadie iba a recibir**.' },
    manual: { tipo: 'control', texto: 'Confirmas tus pedidos antes de despacharlos.' },
    bots:   { tipo: 'control', texto: 'Confirmas tus pedidos de forma automática.' },
  },
  confianza: {
    nada:    { tipo: 'fuga',    texto: 'Tu cliente no ve señales para confiar en ti, y **sin confianza nadie paga por adelantado**.' },
    senales: { tipo: 'control', texto: 'Muestras señales de confianza: redes activas, reseñas y garantía.' },
  },
  beneficio_prepago: {
    ninguno:  { tipo: 'fuga',    texto: 'No le das a tu cliente **una razón para pagar antes**.' },
    _otras:   { tipo: 'control', texto: 'Premias al cliente que paga antes: {lista}.', minusculas: true },
  },
  pasarelas: {
    ninguna: { tipo: 'fuga',    texto: 'No tienes pasarela de pago: **a tu cliente solo le queda pagar contraentrega**.' },
    _otras:  { tipo: 'control', texto: 'Ya cobras en línea con {lista}.' },
  },
};

// Nota que aparece cuando la persona no conoce su tasa de devolución.
const NOTA_NO_SABE = 'Como no conoces tu tasa de devolución, usamos un **20% de referencia**.';
