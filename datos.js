// Tablero de trabajo Bermejo. Todo el contenido está acá: cambiar, revisar y publicar.
// Fechas AAAA-MM-DD. Estados: "hecho", "en curso", "próximo", "a definir".
window.TABLERO = {
  actualizado: "2026-12-18",
  // URL /exec del Apps Script de la planilla de comentarios (ver comentarios-apps-script.js)
  comentariosURL: "https://script.google.com/macros/s/AKfycbzubBb8_A2jRBBQZoXZ1Ag61lmYvxE88OoTxen2guirQDR983J6Bz-zgmxvsYy2xKlK/exec",
  apertura: "2027-03-01",
  desde: "2026-12-14",
  hasta: "2027-03-07",

  hitos: [
    { f: "2026-12-16", t: "Arranque", estado: "hecho" },
    { f: "2026-12-18", t: "Reunión de tablero y cronograma · 9 a 10 h" },
    { f: "2026-12-21", t: "Llega la carne a San Fernando" },
    { f: "2027-01-05", t: "Inducción de marca + briefing (a confirmar)" },
    { f: "2027-01-22", t: "Guion de origen y styling aprobados" },
    { f: "2027-01-29", t: "90 % encaminado" },
    { f: "2027-02-19", t: "Piezas finales" },
    { f: "2027-03-01", t: "Apertura del primer local" }
  ],

  ausencias: [
    { d: "2027-02-03", h: "2027-02-15", t: "Alejandra de vacaciones" }
  ],

  // piezas: lo contratado [hechas, total, "nombre"]. Sin montos: esto lo ve el cliente.
  frentes: [
    { id: "registro", titulo: "Registro de producto", estado: "en curso", quien: "Nosotros con Alejandra y Fernando",
      que: "Fotos y escaneo 3D de los 22 cortes, crudos y en toda la cocción, en una parrilla de verdad. Es la base para que cada corte generado sea fiel al producto.",
      barras: [{ d: "2026-12-16", h: "2026-12-21", t: "Logística" }, { d: "2026-12-22", h: "2026-12-23", t: "Parrilla" }, { d: "2026-12-28", h: "2027-01-08", t: "Entrenamiento del modelo IA" }] },
    { id: "brief", titulo: "Brief y estrategia", estado: "próximo", quien: "Evolución → nosotros",
      que: "Para esta fecha necesitamos que Evolución llegue con la inducción completa a la marca, el brief estratégico completo, los materiales gráficos existentes (el manual actual) e, idealmente, los planos o renders del local, para ir contemplando los formatos de las piezas a desarrollar.",
      barras: [{ d: "2027-01-04", h: "2027-01-08", t: "Inducción de marca + briefing" }] },
    { id: "marca", titulo: "Ampliación del manual de marca", estado: "próximo", quien: "Nosotros",
      que: "Recursos gráficos, tramas, hasta 12 íconos, jerarquías de información y lineamientos fotográficos sobre la identidad existente. Complemento del manual en PDF y biblioteca editable.",
      piezas: [0, 1, "complemento del manual"],
      barras: [{ d: "2027-01-05", h: "2027-01-15", t: "Primera vuelta" }, { d: "2027-01-18", h: "2027-01-22", t: "Entrega final" }] },
    { id: "styling", titulo: "Styling y PPM", estado: "próximo", quien: "Nosotros",
      que: "Vajilla, superficies, luz y encuadres de fotos y videos. Cerramos todo en una PPM antes de producir.",
      barras: [{ d: "2027-01-11", h: "2027-01-22", t: "Styling · PPM" }] },
    { id: "origen", titulo: "Video institucional de origen", estado: "próximo", quien: "Nosotros, con la gente de campo",
      que: "La pieza clave del lanzamiento: unos 60 segundos sobre la historia y la procedencia de Bermejo, en su formato principal y adaptado a 16:9. Guion, storyboard cuadro por cuadro para aprobar antes de animar y realización. Cada detalle del campo lo validamos con quienes saben.",
      piezas: [0, 1, "video de 60 s + 16:9"],
      barras: [{ d: "2027-01-11", h: "2027-01-22", t: "Guion" }, { d: "2027-01-18", h: "2027-01-29", t: "Storyboard" }, { d: "2027-02-01", h: "2027-02-19", t: "Realización" }] },
    { id: "videos", titulo: "Videos originales", estado: "próximo", quien: "Nosotros",
      que: "Seis videos de hasta 15 segundos sobre origen y confianza, producto y conservación, preparación y disfrute, y experiencia Bermejo. Guion, guía visual, realización y sonido.",
      piezas: [0, 6, "videos de hasta 15 s"],
      barras: [{ d: "2027-01-25", h: "2027-01-29", t: "Guiones" }, { d: "2027-02-01", h: "2027-02-19", t: "Realización" }] },
    { id: "fotos", titulo: "Imágenes", estado: "próximo", quien: "Nosotros",
      que: "Cuarenta imágenes de producto, preparación, consumo y experiencia, generadas a partir del registro real. Se entregan preparadas para imprimir a 300 dpi y también en formatos digitales (9:16 y 1:1) a 72 dpi.",
      piezas: [0, 40, "imágenes (300 dpi + digitales)"],
      barras: [{ d: "2027-01-18", h: "2027-01-29", t: "Primeras imágenes" }, { d: "2027-02-01", h: "2027-02-19", t: "Realización" }] },
    { id: "local", titulo: "Gráfica y arquigráfica", estado: "próximo", quien: "Nosotros con el estudio de arquitectura",
      que: "Cartelería, señalización, paredes, vidrieras, información comercial y medios digitales: 8 originales y 20 adaptaciones, con archivos finales para producción.",
      piezas: [0, 28, "piezas (8 originales + 20 adaptaciones)"],
      barras: [{ d: "2027-02-01", h: "2027-02-08", t: "Originales" }, { d: "2027-02-10", h: "2027-02-18", t: "Adaptaciones" }, { d: "2027-02-22", h: "2027-02-26", t: "Imprenta" }] },
    { id: "animaciones", titulo: "Animaciones", estado: "próximo", quien: "Nosotros",
      que: "Seis animaciones de hasta 15 segundos sobre gráficas aprobadas, para las pantallas del local y digital.",
      piezas: [0, 6, "animaciones de hasta 15 s"],
      barras: [{ d: "2027-02-08", h: "2027-02-19", t: "Animaciones" }] }
  ],

  // lado: "nos" (Salva y Ale) o "ustedes" (equipo de marca y Bermejo)
  tareas: [
    { t: "Confirmar parrillero y lugar en heladeras y freezer de la parrilla vecina", quien: "Ale · en la reunión", lado: "nos", f: "2026-12-18", estado: "en curso" },
    { t: "Mandar el Excel con el listado de cortes", quien: "Alejandra", lado: "ustedes", f: "2026-12-16", estado: "hecho" },
    { t: "Mandar el mail para el alta de proveedor", quien: "Ale", lado: "nos", f: "2026-12-16", estado: "hecho" },
    { t: "Indicar qué cortes van por duplicado", quien: "Ale · en la reunión", lado: "nos", f: "2026-12-18", estado: "en curso" },
    { t: "Confirmar con Fernando cantidades y envío del 21", quien: "Alejandra · después de la reunión", lado: "ustedes", f: "2026-12-18" },
    { t: "Gestionar el alta de proveedor", quien: "Alejandra", lado: "ustedes", f: "2026-12-18", estado: "en curso" },
    { t: "Tablero de trabajo y cronograma", quien: "Salva y Ale", lado: "nos", f: "2026-12-18", estado: "en curso" },
    { t: "Peso total del envío en kg, para prever el frío", quien: "A definir", lado: "ustedes", f: "2026-12-18" },
    { t: "Mandar el video de referencia del campo", quien: "Alejandra", lado: "ustedes", f: "2026-12-16", estado: "hecho" },
    { t: "Conseguir conservadoras de telgopor", quien: "Salva", lado: "nos", f: "2026-12-21" },
    { t: "Retirar la carne en San Fernando y llevarla en frío a La Paternal", quien: "Salva y Ale, con Alejandra", lado: "nos", f: "2026-12-21" },
    { t: "Registro en la parrilla: crudo, cocción y escaneo 3D", quien: "Salva y Ale", lado: "nos", f: "2026-12-22" }
  ],

  preguntas: [
    { id: "brief", t: "¿Qué día hacemos la inducción de marca y el briefing?", d: "Proponemos la semana del 4 de enero, para arrancar la preproducción con todo." },
    { id: "llegada", t: "¿A qué hora llega la carne a San Fernando el 21?", d: "Para coordinar el retiro y que la carne no pierda frío." },
    { id: "aprobaciones", t: "¿Quién aprueba mientras Alejandra está de vacaciones?", d: "Del 3 al 15 de febrero. Y del lado de Bermejo: ¿las vacaciones son desde el 14 de enero o el 14 de febrero?" },
    { id: "campo", t: "¿Con quién del campo hablamos para el video de origen?", d: "Alguien que nos cuente la hacienda, la alimentación y el lugar, y que pueda mandarnos videos con el teléfono." },
    { id: "piezas", t: "¿Qué piezas necesita el local para la apertura?", d: "Tenemos 8 gráficas originales, 20 adaptaciones y 6 animaciones. Con el estudio de arquitectura definimos cuáles son y en qué formatos." }
  ]
};
