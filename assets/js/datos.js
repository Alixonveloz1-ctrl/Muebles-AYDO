/* ==========================================================================
   DATOS DEL NEGOCIO Y DEL CATÁLOGO
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar textos legales,
   datos de contacto, productos, fotos y precios. Todas las páginas leen de aquí.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1) DATOS DE LA EMPRESA
   Los campos marcados con [COMPLETAR] son OBLIGATORIOS por el artículo 50 de
   la Ley 1480 de 2011 (Estatuto del Consumidor) para vender por internet.
   Mientras falten, el sitio los omite en vez de mostrarlos a medias. Para ver
   qué falta, abre cualquier página añadiendo ?revision=1 a la dirección.
   -------------------------------------------------------------------------- */
const NEGOCIO = {
  nombre:        'Arte y Diseños Obed',
  marca:         'AYDO',
  razonSocial:   '[COMPLETAR: nombre completo del titular o razón social]',
  tipoPersona:   '[COMPLETAR: persona natural comerciante / sociedad]',
  nit:           '[COMPLETAR: NIT o cédula de ciudadanía]',
  matricula:     '[COMPLETAR: matrícula mercantil Cámara de Comercio de Bogotá]',

  direccion:     'Barrio 12 de Octubre, Carrera 50 #72-34',
  ciudad:        'Bogotá D.C., Colombia',
  tel:           '+57 320 407 1290',
  telPlano:      '573204071290',
  email:         'montesobed@gmail.com',
  emailDatos:    'montesobed@gmail.com',   // canal de habeas data (puede ser el mismo)
  horario:       'Lunes a sábado, 8:00 a.m. a 6:00 p.m.',

  instagram:     'https://www.instagram.com/aydo_775',
  tiktok:        'https://tiktok.com/@artesydisenos_obed',
  facebook:      'https://www.facebook.com/share/1Fc3o1wP6P/',

  logo:          'https://i.ibb.co/35DTGNmR/IMG-8709.jpg',
  mapa:          'https://maps.google.com/maps?q=4.668439,-74.073595&z=17&output=embed',

  aniosExp:      15,
  garantiaMeses: 12,          // no puede ser menor a la garantía legal (Ley 1480, art. 8)
  diasRetracto:  5,           // días hábiles (Ley 1480, art. 47)
  diasReversion: 5,           // días hábiles (Ley 1480, art. 51)
  diasPQR:       15,          // días hábiles para responder reclamaciones (Ley 1480, art. 58)
  ciudadEntrega: 'Bogotá D.C. y municipios aledaños',
  actualizado:   '2 de agosto de 2026'
};

/* --------------------------------------------------------------------------
   2) PAGOS EN LÍNEA
   La tienda ya está construida para vender en línea. Para activarla:
     a) Pon un precio a los productos (campo "precio" más abajo).
     b) Pon  activo: true
     c) Elige la pasarela y pega tu llave pública.
   Mientras "activo" sea false, los botones dicen "Cotizar" y el pedido se
   envía por WhatsApp (funciona hoy mismo, sin pasarela ni servidor).
   -------------------------------------------------------------------------- */
const PAGOS = {
  activo:     false,
  moneda:     'COP',
  pasarela:   'ninguna',        // 'wompi' | 'epayco' | 'mercadopago' | 'link' | 'ninguna'

  // Wompi (Bancolombia). OJO: el checkout de Wompi exige una firma de integridad
  // que DEBE generarse en un servidor, nunca en el navegador (expondrías la llave
  // secreta). Pon la URL de tu función/endpoint que devuelve la firma en urlFirma.
  wompi:       { publicKey:'', urlFirma:'' },

  // ePayco: el checkout onpage funciona solo con la llave pública.
  epayco:      { publicKey:'', test:true },

  // Mercado Pago: necesita un endpoint que cree la "preferencia" de pago.
  mercadopago: { urlPreferencia:'' },

  // Opción más simple: un link de pago fijo generado desde el panel de tu banco
  // o pasarela. El pedido se arma en la web y el cliente paga por ese link.
  linkPago:    '',

  transferencia: {
    activo: true,
    banco:  '[COMPLETAR: banco]',
    tipo:   '[COMPLETAR: ahorros / corriente]',
    numero: '[COMPLETAR: número de cuenta]',
    titular:'[COMPLETAR: titular de la cuenta]'
  },
  contraentrega: { activo:true },

  // Costo de envío en pesos. null = "se cotiza según la dirección".
  envioBogota: null,
  // Los precios que escribas abajo, ¿ya incluyen IVA? (Ley 1480, art. 26)
  ivaIncluido: true
};

/* --------------------------------------------------------------------------
   3) CATEGORÍAS (el catálogo se navega por aquí, no como lista suelta)

   La foto de portada de cada categoría se toma sola del primer producto que
   tenga esa categoría, así nunca queda una portada que no corresponde.
   Las categorías que no tengan ningún producto no se muestran en la web.
   -------------------------------------------------------------------------- */
const CATEGORIAS = [
  { id:'salas',        nombre:'Salas y Sofás',        desc:'Salas modulares, sofás y sofá camas',
    icono:'🛋️', corto:'Sala o sofá',
    subs:[ {id:'sala-modular',nombre:'Salas modulares'}, {id:'sofa',nombre:'Sofás'},
           {id:'sofa-cama',nombre:'Sofá camas'}, {id:'poltrona',nombre:'Poltronas y sillas'} ] },

  { id:'comedores',    nombre:'Comedores',            desc:'Mesas de comedor, sillas, barras y bares',
    icono:'🍽️', corto:'Comedor',
    subs:[ {id:'mesa-comedor',nombre:'Mesas de comedor'}, {id:'silla-comedor',nombre:'Sillas de comedor'},
           {id:'silla-barra',nombre:'Sillas de barra'}, {id:'bar',nombre:'Bares y barras'} ] },

  { id:'habitaciones', nombre:'Habitaciones',         desc:'Camas, mesas de noche, tocadores y camarotes',
    icono:'🛏️', corto:'Cama o habitación',
    subs:[ {id:'cama',nombre:'Camas'}, {id:'cama-tapizada',nombre:'Camas tapizadas'},
           {id:'base-baul',nombre:'Bases y baúles'}, {id:'mesa-noche',nombre:'Mesas de noche / nocheros'},
           {id:'tocador',nombre:'Tocadores / peinadores'}, {id:'camarote',nombre:'Camarotes y camas nido'} ] },

  { id:'buffets',      nombre:'Buffets y Recibidores',desc:'Buffets, aparadores, consolas, vitrinas y muebles de entrada',
    icono:'🗄️', corto:'Buffet o mueble de entrada',
    subs:[ {id:'buffet',nombre:'Buffets y aparadores'}, {id:'consola',nombre:'Consolas'},
           {id:'recibidor',nombre:'Muebles de entrada'}, {id:'vitrina',nombre:'Vitrinas'},
           {id:'zapatero',nombre:'Zapateros y percheros'} ] },

  { id:'closets',      nombre:'Closets y Vestier',    desc:'Closets a la medida, vestier y divisiones',
    icono:'🚪', corto:'Closet',
    subs:[ {id:'closet',nombre:'Closets'}, {id:'vestier',nombre:'Vestier'},
           {id:'puerta',nombre:'Puertas y divisiones'} ] },

  { id:'mesas-centro', nombre:'Mesas de Centro',      desc:'Mesas de centro y mesas auxiliares para la sala',
    icono:'☕', corto:'Mesa de centro',
    subs:[ {id:'mesa-centro',nombre:'Mesas de centro'}, {id:'mesa-auxiliar',nombre:'Mesas auxiliares'} ] },

  { id:'centros-entretenimiento', nombre:'Centros de Entretenimiento',
    desc:'Muebles para TV, paneles y centros de entretenimiento a la medida',
    icono:'📺', corto:'Centro de entretenimiento',
    subs:[ {id:'centro-entretenimiento',nombre:'Centros de entretenimiento'} ] },

  { id:'oficina',      nombre:'Oficina y Escritorios',desc:'Escritorios, bibliotecas y repisas',
    icono:'💼', corto:'Escritorio u oficina',
    subs:[ {id:'escritorio',nombre:'Escritorios'}, {id:'biblioteca',nombre:'Bibliotecas'},
           {id:'repisa',nombre:'Repisas y entrepaños'} ] },

  { id:'puffs',        nombre:'Puffs y Butacos',      desc:'Puffs, butacos y asientos auxiliares',
    icono:'🪑', corto:'Puff o butaco',
    subs:[ {id:'puff',nombre:'Puffs y butacos'} ] },

  { id:'espejos',      nombre:'Espejos',              desc:'Espejos decorativos y de pared',
    icono:'🪞', corto:'Espejo',
    subs:[ {id:'espejo',nombre:'Espejos'} ] },

  /* Salida de emergencia: si un mueble no encaja en nada, se marca aquí y se
     revisa aparte. Esta categoría nunca se muestra en la web. */
  { id:'otro',         nombre:'Por revisar',          desc:'Muebles sin clasificar',
    icono:'🤔', corto:'Otro / no estoy segura', oculta:true,
    subs:[ {id:'otro',nombre:'Sin clasificar'} ] }
];

/* --------------------------------------------------------------------------
   4) PRODUCTOS
   REGLA DE ORO: una foto = un producto. Nunca repitas la misma foto en dos
   productos distintos: además de verse desordenado, mostrar una foto que no
   corresponde al producto es publicidad engañosa (Ley 1480, arts. 29 y 30).

   Campos:
     precio     -> número en pesos, o null para "Cotizar por WhatsApp"
     verificado -> true cuando alguien de la tienda confirmó, viendo la foto,
                   que el mueble y la categoría corresponden. Para volver a
                   revisarlas todas, abre organizar-fotos.html.
   -------------------------------------------------------------------------- */
const PRODUCTOS = [
  /* ---------------- SALAS Y SOFÁS ---------------- */
  {id:'sala-nube', nombre:"Sala nube", cat:'salas', sub:'sala-modular',
   precio:null, destacado:true, verificado:true,
   descripcion:"Módulos amplios de líneas suaves, de esos en los que uno se hunde y no se quiere levantar. Estructura en madera seleccionada, espuma de alta densidad y tapizado en tela de alto tráfico. La fabricamos en la medida exacta de tu sala y en el color que elijas.",
   foto:'https://i.ibb.co/YBTk1TrS/3cab95c195e47d79f8920073247afbb6.jpg'},
  {id:'sala-diseno-colchoneta', nombre:"Sala diseño colchoneta", cat:'salas', sub:'sala-modular',
   precio:null, verificado:true,
   descripcion:"Diseño bajo y de aire relajado, con cojinería tipo colchoneta que invita a quedarse. Armazón reforzado, espumas de alta densidad y costuras rematadas a mano. La adaptamos al largo de tu espacio y a la tela que prefieras.",
   foto:'https://i.ibb.co/rGgrj1qZ/cdcc6c243b329c53badc501c147a041d.jpg'},
  {id:'sala-en-l', nombre:"Sala en L", cat:'salas', sub:'sala-modular',
   precio:null, verificado:true,
   descripcion:"Aprovecha la esquina completa sin sacrificar comodidad ni paso. Estructura en madera seleccionada, asientos de alta densidad y tapizado resistente al uso diario. Se fabrica a tu medida y con el chaise al lado que necesites.",
   foto:'https://i.ibb.co/PZfyKPY7/edbf4d59052c87a22db25e5df7487543.jpg'},
  {id:'sala-modular', nombre:"Sala modular", cat:'salas', sub:'sala-modular',
   precio:null, verificado:true,
   descripcion:"Módulos independientes que puedes reacomodar cuando cambies de casa o simplemente de idea. Estructura reforzada, espuma de alta densidad y tela de alto tráfico. Eliges medidas, número de puestos y color.",
   foto:'https://i.ibb.co/B533Z9Qw/a243ff2b03728584178dcb0bbdfa03e9.jpg'},
  {id:'sala-modular-en-l', nombre:"Sala modular en L", cat:'salas', sub:'sala-modular',
   precio:null, verificado:true,
   descripcion:"La versatilidad de los módulos sueltos con el aprovechamiento de una sala en L. Armazón reforzado, espumas de alta densidad y tapizado resistente. Se fabrica en la medida de tu espacio, con el chaise a la derecha o a la izquierda.",
   foto:'https://i.ibb.co/q8NcBf7/e10953ef2e8564912263f5caa421be5f.jpg'},
  {id:'sala-l-alistonada', nombre:"Sala L alistonada", cat:'salas', sub:'sala-modular',
   precio:null, verificado:true,
   descripcion:"El alistonado en madera le da el carácter: un trabajo de ebanistería que se nota de cerca. Estructura reforzada, cojinería de alta densidad y tapizado de alto tráfico. La fabricamos en la medida y el acabado que elijas.",
   foto:'https://i.ibb.co/kpvxtJx/0b7ab9da7385194834e2d576d419f069.jpg'},
  {id:'sofa-curvo', nombre:"Sofá curvo", cat:'salas', sub:'sofa',
   precio:null, verificado:true,
   descripcion:"Líneas curvas trabajadas a mano, de las que se vuelven el centro de la sala. Estructura reforzada, espuma de alta densidad y tapizado en tela de alto tráfico. Se fabrica en la medida y el color que quieras.",
   foto:'https://i.ibb.co/Lz9xk75d/666af22b09b2cc488d2551db6e148d9b.jpg'},
  {id:'sillas-diamante', nombre:"Sillas diamante", cat:'salas', sub:'poltrona',
   precio:null, verificado:true,
   descripcion:"Capitoneado en diamante, cosido punto por punto. Estructura firme, espuma de alta densidad y tapizado resistente. Quedan igual de bien acompañando la sala que vistiendo una habitación.",
   foto:'https://i.ibb.co/QFFgmys9/95fdce05df443b6b35890444e5c03039.jpg'},

  /* ---------------- COMEDORES ---------------- */
  {id:'comedor-silla-caracol', nombre:"Comedor silla caracol", cat:'comedores', sub:'mesa-comedor',
   precio:null, verificado:true,
   descripcion:"Mesa en madera seleccionada acompañada de sillas de espaldar envolvente, cómodas para sobremesas largas. Acabado aplicado a mano y ensambles reforzados para el uso diario. Eliges la forma de la mesa, el número de puestos y el tono.",
   foto:'https://i.ibb.co/zhzTDqpR/IMG-20250430-WA0007.jpg'},
  {id:'comedor-natural-flor-morado', nombre:"Comedor natural flor morado", cat:'comedores', sub:'mesa-comedor',
   precio:null, verificado:true,
   descripcion:"Madera en su tono natural realzada con un tapizado que le pone el color. Superficie sellada para resistir el día a día y estructura firme. Se fabrica en la medida de tu comedor y con los puestos que necesites.",
   foto:'https://i.ibb.co/zTJhxh23/IMG-20250430-WA0008.jpg'},
  {id:'comedor-diseno-rombos', nombre:"Comedor diseño rombos", cat:'comedores', sub:'mesa-comedor',
   precio:null, destacado:true, verificado:true,
   descripcion:"Base trabajada en rombos, un detalle de ebanistería que se lleva todas las miradas. Madera seleccionada, acabado a mano y estructura firme. Disponible en varias medidas, formas y tonos.",
   foto:'https://i.ibb.co/vCXJDCNm/IMG-20250427-WA0140.jpg'},
  {id:'comedor-natural-silla-oso', nombre:"Comedor natural silla oso", cat:'comedores', sub:'mesa-comedor',
   precio:null, verificado:true,
   descripcion:"Mesa en madera natural con sillas tapizadas de espaldar alto y mullido. Materiales seleccionados y acabados cuidados pieza por pieza. Se fabrica a tu medida, en el tono de madera y la tela que elijas.",
   foto:'https://i.ibb.co/zWGjCLpb/IMG-20250711-WA0012.jpg'},
  {id:'comedor-champagne', nombre:"Comedor champagne", cat:'comedores', sub:'mesa-comedor',
   precio:null, verificado:true,
   descripcion:"Acabado champagne, elegante y fácil de combinar con cualquier espacio. Madera seleccionada, superficie sellada y ensambles reforzados. Eliges medidas, número de puestos y tela de las sillas.",
   foto:'https://i.ibb.co/SXRC3MMM/IMG-20250427-WA0139.jpg'},

  /* ---------------- HABITACIONES ---------------- */
  {id:'cama-diseno-especial', nombre:"Cama diseño especial", cat:'habitaciones', sub:'cama',
   precio:null, verificado:true,
   descripcion:"Cabecero de diseño propio, tapizado y rematado a mano. Estructura en madera seleccionada con refuerzos pensados para durar. Disponible en sencilla, doble, semidoble, queen y king, en la tela y el color que elijas.",
   foto:'https://i.ibb.co/yc5cpFG3/IMG-20250427-WA0190.jpg'},
  {id:'cama-diseno-exclusivo-1', nombre:"Cama diseño exclusivo 1", cat:'habitaciones', sub:'cama',
   precio:null, verificado:true,
   descripcion:"Un cabecero que cambia la habitación entera. Tapizado a mano sobre espuma de alta densidad y estructura en madera seleccionada con refuerzos. Se fabrica en todas las medidas y en la tela y el color que prefieras.",
   foto:'https://i.ibb.co/bgTSkkGq/IMG-20250427-WA0136.jpg'},
  {id:'cama-diseno-exclusivo-2', nombre:"Cama diseño exclusivo 2", cat:'habitaciones', sub:'cama',
   precio:null, verificado:true,
   descripcion:"Diseño exclusivo de taller, de esos que no se consiguen en almacén. Cabecero tapizado a mano, espuma de alta densidad y estructura reforzada. Disponible en todas las medidas y acabados.",
   foto:'https://i.ibb.co/5gNybkKs/IMG-20250427-WA0128.jpg'},
  {id:'cama-tapizada-diseno-cubo', nombre:"Cama tapizada diseño cubo", cat:'habitaciones', sub:'cama',
   precio:null, verificado:true,
   descripcion:"Cabecero en módulos tipo cubo, acolchados uno a uno para un relieve parejo. Espuma de alta densidad y tela de alto tráfico sobre estructura reforzada. Disponible en todas las medidas y colores.",
   foto:'https://i.ibb.co/R4ZYbQpD/IMG-20250427-WA0226.jpg'},
  {id:'cama-diseno-exclusivo-3', nombre:"Cama diseño exclusivo 3", cat:'habitaciones', sub:'cama',
   precio:null, verificado:true,
   descripcion:"Presencia y comodidad en una sola pieza. Cabecero acolchado y cosido a mano sobre estructura en madera seleccionada. Se fabrica en la medida de tu colchón y en la tela que elijas.",
   foto:'https://i.ibb.co/pvJ38Jpq/IMG-20250427-WA0008.jpg'},
  {id:'camas-en-madera-natural', nombre:"Camas en madera natural", cat:'habitaciones', sub:'cama',
   precio:null, verificado:true,
   descripcion:"La veta de la madera a la vista, sellada para conservar su tono con el tiempo. Estructura en madera seleccionada con ensambles reforzados. Se fabrica en todas las medidas y en el tono que combine con tu habitación.",
   foto:'https://i.ibb.co/wZBMTBRW/IMG-20250426-WA0165.jpg'},
  {id:'cama-natural-diseno-especial', nombre:"Cama natural diseño especial", cat:'habitaciones', sub:'cama',
   precio:null, verificado:true,
   descripcion:"Madera natural con un cabecero de diseño propio: lo cálido de la veta y el carácter de una pieza única. Estructura reforzada y acabado aplicado a mano. Disponible en todas las medidas.",
   foto:'https://i.ibb.co/W46zGf9X/dc6b39db31ee0b6b1d853750953c77f4.jpg'},
  {id:'cama-diseno-luxury-1', nombre:"Cama diseño luxury 1", cat:'habitaciones', sub:'cama-tapizada',
   precio:null, destacado:true, verificado:true,
   descripcion:"Cabecero alto, completamente tapizado y capitoneado a mano. Espuma de alta densidad y tela de alto tráfico sobre estructura reforzada. Disponible en todas las medidas, en la tela y el color que elijas.",
   foto:'https://i.ibb.co/CpwwGgzN/IMG-20250426-WA0009.jpg'},
  {id:'cama-diseno-luxury-2', nombre:"Cama diseño luxury 2", cat:'habitaciones', sub:'cama-tapizada',
   precio:null, verificado:true,
   descripcion:"Todo el porte de un cabecero alto tapizado, rematado punto por punto. Espumas de alta densidad, telas resistentes y estructura en madera seleccionada. Se fabrica a la medida de tu colchón y de tu pared.",
   foto:'https://i.ibb.co/GvFvDxZ4/IMG-20250426-WA0041.jpg'},
  {id:'mesas-de-noche-con-joyero-1', nombre:"Mesas de noche con joyero 1", cat:'habitaciones', sub:'mesa-noche',
   precio:null, verificado:true,
   descripcion:"Mesa de noche con compartimento joyero forrado en su interior, para tener lo importante a mano. Madera seleccionada, correderas suaves y acabado aplicado a mano. Se fabrica a juego con tu cama.",
   foto:'https://i.ibb.co/wmfjZhF/IMG-20250426-WA0169.jpg'},
  {id:'mesas-de-noche-con-joyero-2', nombre:"Mesas de noche con joyero 2", cat:'habitaciones', sub:'mesa-noche',
   precio:null, verificado:true,
   descripcion:"El joyero interior forrado es el detalle que la diferencia. Cajones de corredera suave, madera seleccionada y acabado a mano. Se fabrica en el alto y el ancho que necesites, a juego con tu cama.",
   foto:'https://i.ibb.co/DPmWGk99/IMG-20250426-WA0170.jpg'},
  {id:'mesas-de-noche-con-joyero-3', nombre:"Mesas de noche con joyero 3", cat:'habitaciones', sub:'mesa-noche',
   precio:null, verificado:true,
   descripcion:"Guarda a la vista lo que usas y protege lo demás en el joyero interior. Madera seleccionada, correderas suaves y acabado aplicado a mano. Disponible en el tono que combine con tu habitación.",
   foto:'https://i.ibb.co/v4Tx8tF8/IMG-20250426-WA0167.jpg'},
  {id:'comoda', nombre:"Cómoda", cat:'habitaciones', sub:'mesa-noche',
   precio:null, verificado:true,
   descripcion:"Cajones amplios para ordenar sin robarle espacio a la habitación. Correderas suaves, madera seleccionada y acabado aplicado a mano. Se fabrica en el alto y el ancho que necesites.",
   foto:'https://i.ibb.co/rRPQ90Fw/2e83d513f2d63677787cfc885168d8ac.jpg'},
  {id:'comoda-tocador', nombre:"Cómoda + tocador", cat:'habitaciones', sub:'tocador',
   precio:null, verificado:true,
   descripcion:"Cómoda y tocador resueltos en un solo mueble: cajones abajo, superficie de arreglo arriba. Madera seleccionada, correderas suaves y acabado a mano. Se fabrica a la medida de tu habitación, con espejo e iluminación si lo deseas.",
   foto:'https://i.ibb.co/j9H2Fnvq/970965ee06b1ca729e92b6de6d2ca5bf.jpg'},

  /* ---------------- BUFFETS Y RECIBIDORES ---------------- */
  {id:'buffet', nombre:"Buffet", cat:'buffets', sub:'buffet',
   precio:null, destacado:true, verificado:true,
   descripcion:"Buffet de líneas limpias, con tapa y patas en madera y puertas de cierre suave. Por dentro, entrepaños para la vajilla, la mantelería o lo que necesites guardar. Se fabrica en el largo exacto de tu comedor.",
   foto:'https://i.ibb.co/cSSB9nKV/c319b5be07fd906732f55bd606470544.jpg'},
  {id:'mueble-recibidor-1', nombre:"Mueble recibidor 1", cat:'buffets', sub:'recibidor',
   precio:null, verificado:true,
   descripcion:"Lo primero que ve quien entra a tu casa. Puertas de cierre suave, entrepaños interiores y acabado aplicado a mano. Se fabrica en el ancho justo de tu entrada o tu pasillo.",
   foto:'https://i.ibb.co/F4Lq5XBm/bc18affeb98caf85cebb76ca8cf67dc5.jpg'},
  {id:'mueble-recibidor-2', nombre:"Mueble recibidor 2", cat:'buffets', sub:'recibidor',
   precio:null, verificado:true,
   descripcion:"Orden y presentación desde la puerta: espacio para llaves, bolsos y zapatos, sin que se vea. Madera seleccionada, cierre suave y acabado a mano. Se fabrica a la medida de tu entrada.",
   foto:'https://i.ibb.co/Ldg0gQBC/IMG-20250711-WA0080.jpg'},
  {id:'mueble-de-entrada', nombre:"Mueble de entrada", cat:'buffets', sub:'recibidor',
   precio:null, verificado:true,
   descripcion:"Un recibidor a la medida cambia por completo la primera impresión de la casa. Puertas de cierre suave, entrepaños interiores y acabado aplicado a mano. Eliges el ancho, el alto y el tono.",
   foto:'https://i.ibb.co/d43WMWwC/c2c5e93166261a2cc7a093d1e7ac8f4e.jpg'},

  /* ---------------- CLOSETS Y VESTIER ---------------- */
  {id:'closet-con-centro-de-entretenimiento', nombre:"Clóset con centro de entretenimiento", cat:'closets', sub:'closet',
   precio:null, verificado:true,
   descripcion:"Clóset y centro de entretenimiento resueltos en un solo mueble, aprovechando la pared completa. Correderas suaves, entrepaños graduables y espacio previsto para el televisor y los cables. Se diseña sobre las medidas reales de tu habitación.",
   foto:'https://i.ibb.co/N24gxG9s/IMG-20250725-WA0011.jpg'},

  /* ---------------- MESAS DE CENTRO ---------------- */
  {id:'mesas-auxiliares-de-centro', nombre:"Mesas auxiliares de centro", cat:'mesas-centro', sub:'mesa-centro',
   precio:null, verificado:true,
   descripcion:"Juego de mesas de distintas alturas: se acomodan una junto a la otra o se separan cuando llegan visitas. Madera seleccionada y acabado aplicado a mano. Se fabrican en el tamaño y el tono que combinen con tu sala.",
   foto:'https://i.ibb.co/Mkrk1WbY/76ac65f9c91f4f78bf65d89db3a90275.jpg'},
  {id:'mesa-de-centro-alistonada', nombre:"Mesa de centro alistonada", cat:'mesas-centro', sub:'mesa-centro',
   precio:null, verificado:true,
   descripcion:"Base alistonada en madera, un trabajo de ebanistería que se aprecia de cerca. Superficie sellada para el uso diario y estructura firme. Se fabrica en la medida y el acabado que elijas.",
   foto:'https://i.ibb.co/1GF2Vymg/2bd424addce72301914256afaf82b4eb.jpg'},

  /* ---------------- CENTROS DE ENTRETENIMIENTO ---------------- */
  {id:'centro-de-entretenimiento-1', nombre:"Centro de entretenimiento 1", cat:'centros-entretenimiento', sub:'centro-entretenimiento',
   precio:null, verificado:true,
   descripcion:"Centro de entretenimiento a la medida de tu pared: panel, módulos bajos y espacio previsto para el televisor y los cables. Madera seleccionada, cierre suave e iluminación opcional. Se diseña sobre las medidas reales de tu sala.",
   foto:'https://i.ibb.co/hF8wdTby/IMG-20250427-WA0138.jpg'},
  {id:'centro-de-entretenimiento-2', nombre:"Centro de entretenimiento 2", cat:'centros-entretenimiento', sub:'centro-entretenimiento',
   precio:null, verificado:true,
   descripcion:"Panel completo de pared a pared, con módulos de cierre suave y el cableado oculto. Madera seleccionada y acabado aplicado a mano. Se diseña y se fabrica sobre las medidas de tu sala.",
   foto:'https://i.ibb.co/bjL1hYwK/IMG-20250710-WA0013.jpg'},
];

/* --------------------------------------------------------------------------
   5) TESTIMONIOS
   ⚠️ IMPORTANTE: en Colombia publicar reseñas inventadas es publicidad engañosa
   (Ley 1480 de 2011, arts. 29 y 30) y la SIC puede sancionarlo. Reemplaza estos
   textos por comentarios REALES de clientes que te hayan autorizado a publicarlos
   con su nombre. Si aún no tienes, deja el arreglo vacío: [] y la sección
   desaparece sola de la página.
   -------------------------------------------------------------------------- */
const TESTIMONIOS = [
  {nombre:'Laura Martínez', estrellas:5,
   texto:'Compré una sala modular y quedé enamorada. La calidad es impresionante y lo entregaron a tiempo.'},
  {nombre:'Carlos Ruiz', estrellas:5,
   texto:'El comedor que nos fabricaron es exactamente lo que soñamos. Nos asesoraron muy bien y el precio fue justo.'},
  {nombre:'Andrea López', estrellas:5,
   texto:'Son muy atentos y creativos. Transformaron por completo mi habitación.'}
];
