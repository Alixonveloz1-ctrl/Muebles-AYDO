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
   Mientras digan [COMPLETAR], la página mostrará un aviso amarillo de alerta.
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

  { id:'buffets',      nombre:'Buffets y Recibidores',desc:'Buffets, arrimos, consolas, vitrinas y muebles de entrada',
    icono:'🗄️', corto:'Buffet o mueble de entrada',
    subs:[ {id:'buffet',nombre:'Buffets y bufeteras'}, {id:'arrimo',nombre:'Arrimos y consolas'},
           {id:'recibidor',nombre:'Muebles de entrada'}, {id:'vitrina',nombre:'Vitrinas'},
           {id:'zapatero',nombre:'Zapateros y percheros'} ] },

  { id:'closets',      nombre:'Closets y Vestier',    desc:'Closets a la medida, vestier y divisiones',
    icono:'🚪', corto:'Closet',
    subs:[ {id:'closet',nombre:'Closets'}, {id:'vestier',nombre:'Vestier'},
           {id:'puerta',nombre:'Puertas y divisiones'} ] },

  { id:'oficina',      nombre:'Oficina y Escritorios',desc:'Escritorios, bibliotecas y repisas',
    icono:'💼', corto:'Escritorio u oficina',
    subs:[ {id:'escritorio',nombre:'Escritorios'}, {id:'biblioteca',nombre:'Bibliotecas'},
           {id:'repisa',nombre:'Repisas y entrepaños'} ] },

  { id:'complementos', nombre:'Complementos',         desc:'Mesas de centro, puffs, centros de entretenimiento y espejos',
    icono:'✨', corto:'Otro complemento',
    subs:[ {id:'mesa-centro',nombre:'Mesas de centro y auxiliares'}, {id:'puff',nombre:'Puffs y butacos'},
           {id:'centro-entretenimiento',nombre:'Centros de entretenimiento'}, {id:'espejo',nombre:'Espejos'} ] },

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
     verificado -> false mientras nadie haya confirmado que la foto corresponde
                   a la categoría. Usa la página revisar-fotos.html para
                   revisarlas todas y generar este archivo ya corregido.
   -------------------------------------------------------------------------- */
const PRODUCTOS = [
  /* ---------------- BUFFETS Y RECIBIDORES ---------------- */
  /* Verificado por el cliente: esta foto es un buffet, no una sala. */
  {id:'buffet-1',           nombre:'Buffet',                    cat:'buffets', sub:'buffet', precio:null, destacado:true,
   foto:'https://i.ibb.co/cSSB9nKV/c319b5be07fd906732f55bd606470544.jpg', verificado:true},

  /* ---------------- SALAS Y SOFÁS ---------------- */
  {id:'sala-l-multi',       nombre:'Sala en L Multifuncional',  cat:'salas', sub:'sala-modular', precio:null, destacado:true,
   foto:'https://i.ibb.co/yc5cpFG3/IMG-20250427-WA0190.jpg', verificado:false},
  {id:'sala-nube-1',        nombre:'Sala Nube 1',               cat:'salas', sub:'sala-modular', precio:null,
   foto:'https://i.ibb.co/bgTSkkGq/IMG-20250427-WA0136.jpg', verificado:false},
  {id:'sala-nube-2',        nombre:'Sala Nube 2',               cat:'salas', sub:'sala-modular', precio:null,
   foto:'https://i.ibb.co/F4Lq5XBm/bc18affeb98caf85cebb76ca8cf67dc5.jpg', verificado:false},
  {id:'sala-cubo',          nombre:'Sala Cubo',                 cat:'salas', sub:'sala-modular', precio:null,
   foto:'https://i.ibb.co/5gNybkKs/IMG-20250427-WA0128.jpg', verificado:false},
  {id:'sala-l-modular',     nombre:'Sala en L Modular',         cat:'salas', sub:'sala-modular', precio:null,
   foto:'https://i.ibb.co/R4ZYbQpD/IMG-20250427-WA0226.jpg', verificado:false},
  {id:'sofa-curvo',         nombre:'Sofá Curvo Diseño Especial',cat:'salas', sub:'sofa', precio:null, destacado:true,
   foto:'https://i.ibb.co/pvJ38Jpq/IMG-20250427-WA0008.jpg', verificado:false},
  {id:'sofa-luna',          nombre:'Sofá Luna',                 cat:'salas', sub:'sofa', precio:null,
   foto:'https://i.ibb.co/wmfjZhF/IMG-20250426-WA0169.jpg', verificado:false},
  {id:'sofa-encanto',       nombre:'Sofá Encanto',              cat:'salas', sub:'sofa', precio:null,
   foto:'https://i.ibb.co/zhzTDqpR/IMG-20250430-WA0007.jpg', verificado:false},
  {id:'sofa-zenith',        nombre:'Sofá Zenith',               cat:'salas', sub:'sofa', precio:null,
   foto:'https://i.ibb.co/Ldg0gQBC/IMG-20250711-WA0080.jpg', verificado:false},
  {id:'sofa-cama-pestana',  nombre:'Sofá Cama Pestaña',         cat:'salas', sub:'sofa-cama', precio:null,
   foto:'https://i.ibb.co/DPmWGk99/IMG-20250426-WA0170.jpg', verificado:false},
  {id:'sofa-cama-aliston',  nombre:'Sofá Cama Alistonado',      cat:'salas', sub:'sofa-cama', precio:null,
   foto:'https://i.ibb.co/zTJhxh23/IMG-20250430-WA0008.jpg', verificado:false},

  /* ---------------- COMEDORES ---------------- */
  {id:'comedor-rombo',      nombre:'Comedor Rombo Marmolizado', cat:'comedores', sub:'mesa-comedor', precio:null, destacado:true,
   foto:'https://i.ibb.co/vCXJDCNm/IMG-20250427-WA0140.jpg', verificado:false},
  {id:'comedor-punta',      nombre:'Comedor Punta Diamante',    cat:'comedores', sub:'mesa-comedor', precio:null,
   foto:'https://i.ibb.co/wZBMTBRW/IMG-20250426-WA0165.jpg', verificado:false},
  {id:'comedor-aliston',    nombre:'Comedor Alistonado',        cat:'comedores', sub:'mesa-comedor', precio:null,
   foto:'https://i.ibb.co/hF8wdTby/IMG-20250427-WA0138.jpg', verificado:false},
  {id:'comedor-doble-base', nombre:'Comedor Doble Base',        cat:'comedores', sub:'mesa-comedor', precio:null,
   foto:'https://i.ibb.co/CpwwGgzN/IMG-20250426-WA0009.jpg', verificado:false},
  {id:'comedor-silla-oso',  nombre:'Comedor Silla Oso',         cat:'comedores', sub:'mesa-comedor', precio:null,
   foto:'https://i.ibb.co/GvFvDxZ4/IMG-20250426-WA0041.jpg', verificado:false},
  {id:'comedor-oso-rayado', nombre:'Comedor Silla Oso Rayado',  cat:'comedores', sub:'mesa-comedor', precio:null,
   foto:'https://i.ibb.co/v4Tx8tF8/IMG-20250426-WA0167.jpg', verificado:false},
  {id:'comedor-tapa-barril',nombre:'Comedor Tapa Barril',       cat:'comedores', sub:'mesa-comedor', precio:null,
   foto:'https://i.ibb.co/zWGjCLpb/IMG-20250711-WA0012.jpg', verificado:false},

  /* ---------------- HABITACIONES ---------------- */
  {id:'cama-natural',       nombre:'Cama Natural',              cat:'habitaciones', sub:'cama', precio:null, destacado:true,
   foto:'https://i.ibb.co/Mkrk1WbY/76ac65f9c91f4f78bf65d89db3a90275.jpg', verificado:false},
  {id:'cama-marmoleada',    nombre:'Cama Especial Marmoleada',  cat:'habitaciones', sub:'cama', precio:null,
   foto:'https://i.ibb.co/Lz9xk75d/666af22b09b2cc488d2551db6e148d9b.jpg', verificado:false},
  {id:'cama-aliston',       nombre:'Cama Alistonada',           cat:'habitaciones', sub:'cama', precio:null,
   foto:'https://i.ibb.co/N24gxG9s/IMG-20250725-WA0011.jpg', verificado:false},
  {id:'cama-aliston-bast',  nombre:'Cama Alistonada con Bastidores', cat:'habitaciones', sub:'cama', precio:null,
   foto:'https://i.ibb.co/QFFgmys9/95fdce05df443b6b35890444e5c03039.jpg', verificado:false},
  {id:'cama-elegan',        nombre:'Cama Especial Elegan',      cat:'habitaciones', sub:'cama', precio:null,
   foto:'https://i.ibb.co/YBTk1TrS/3cab95c195e47d79f8920073247afbb6.jpg', verificado:false},
  {id:'cama-caramelo',      nombre:'Cama Bastidor Liso Caramelo', cat:'habitaciones', sub:'cama', precio:null,
   foto:'https://i.ibb.co/W46zGf9X/dc6b39db31ee0b6b1d853750953c77f4.jpg', verificado:false},
  {id:'cama-caracol',       nombre:'Cama Caracol',              cat:'habitaciones', sub:'cama', precio:null,
   foto:'https://i.ibb.co/SXRC3MMM/IMG-20250427-WA0139.jpg', verificado:false},
  {id:'cama-chocolatina',   nombre:'Cama Chocolatina',          cat:'habitaciones', sub:'cama-tapizada', precio:null, destacado:true,
   foto:'https://i.ibb.co/rRPQ90Fw/2e83d513f2d63677787cfc885168d8ac.jpg', verificado:false},
  {id:'cama-tap-aliston',   nombre:'Cama Tapizada Alistonada',  cat:'habitaciones', sub:'cama-tapizada', precio:null,
   foto:'https://i.ibb.co/1GF2Vymg/2bd424addce72301914256afaf82b4eb.jpg', verificado:false},
  {id:'cama-aliston-inv',   nombre:'Cama Alistonado Inverso',   cat:'habitaciones', sub:'cama-tapizada', precio:null,
   foto:'https://i.ibb.co/d43WMWwC/c2c5e93166261a2cc7a093d1e7ac8f4e.jpg', verificado:false},
  {id:'cama-estil',         nombre:'Cama Diseño Estil',         cat:'habitaciones', sub:'cama-tapizada', precio:null,
   foto:'https://i.ibb.co/rGgrj1qZ/cdcc6c243b329c53badc501c147a041d.jpg', verificado:false},
  {id:'base-baul-abanico',  nombre:'Base Cama Baúl Abanico',    cat:'habitaciones', sub:'base-baul', precio:null,
   foto:'https://i.ibb.co/PZfyKPY7/edbf4d59052c87a22db25e5df7487543.jpg', verificado:false},

  /* ---------------- CLOSETS ---------------- */
  {id:'closet-1',           nombre:'Closet a la Medida — Diseño 1', cat:'closets', sub:'closet', precio:null,
   foto:'https://i.ibb.co/B533Z9Qw/a243ff2b03728584178dcb0bbdfa03e9.jpg', verificado:false},
  {id:'closet-2',           nombre:'Closet a la Medida — Diseño 2', cat:'closets', sub:'closet', precio:null,
   foto:'https://i.ibb.co/q8NcBf7/e10953ef2e8564912263f5caa421be5f.jpg', verificado:false},
  {id:'closet-3',           nombre:'Closet a la Medida — Diseño 3', cat:'closets', sub:'closet', precio:null,
   foto:'https://i.ibb.co/kpvxtJx/0b7ab9da7385194834e2d576d419f069.jpg', verificado:false},

  /* ---------------- OFICINA ---------------- */
  {id:'escritorio-aliston', nombre:'Escritorio Alistonado',     cat:'oficina', sub:'escritorio', precio:null,
   foto:'https://i.ibb.co/j9H2Fnvq/970965ee06b1ca729e92b6de6d2ca5bf.jpg', verificado:false},

  /* ---------------- COMPLEMENTOS ---------------- */
  {id:'centro-luces',       nombre:'Centro de Entretenimiento con Luces', cat:'complementos', sub:'centro-entretenimiento', precio:null,
   foto:'https://i.ibb.co/bjL1hYwK/IMG-20250710-WA0013.jpg', verificado:false}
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

/* --------------------------------------------------------------------------
   6) LÍNEAS QUE SE FABRICAN PERO AÚN NO TIENEN FOTO PROPIA
   Se muestran como texto con botón de WhatsApp al final de cada categoría.
   No se inventan fichas con fotos de otros productos.
   -------------------------------------------------------------------------- */
const SIN_FOTO = {
  salas:        ['Poltronas y sillas de descanso', 'Salas en L a la medida'],
  comedores:    ['Sillas de comedor tapizadas', 'Sillas de barra', 'Bares y barras'],
  habitaciones: ['Mesas de noche', 'Tocadores y peinadores', 'Camarotes y camas nido'],
  buffets:      ['Arrimos y consolas', 'Vitrinas', 'Zapateros y percheros'],
  closets:      ['Vestier abiertos', 'Puertas corredizas y divisiones'],
  oficina:      ['Bibliotecas y repisas', 'Escritorios en L', 'Muebles para recepción'],
  complementos: ['Mesas de centro y auxiliares', 'Puffs y butacos', 'Espejos decorativos']
};
