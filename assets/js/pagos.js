/* ==========================================================================
   PAGOS EN LÍNEA
   --------------------------------------------------------------------------
   Cómo funciona hoy: si PAGOS.activo es false (valor por defecto), el pedido
   se envía por WhatsApp y no se cobra nada por la web. Esto ya funciona.

   Para cobrar en línea, en datos.js pon activo:true, elige la pasarela y pega
   tu llave PÚBLICA. Nunca escribas aquí una llave privada o secreta: este
   archivo lo puede leer cualquiera que visite la página.

   AVISO IMPORTANTE SOBRE SEGURIDAD
   Wompi y Mercado Pago exigen un paso en servidor (firma de integridad o
   creación de la preferencia). Una página estática como esta no puede hacerlo
   sola sin exponer tu llave secreta. Tienes dos caminos:
     1) Publicar una función pequeña en Vercel, Netlify o Cloudflare Workers
        que devuelva la firma, y poner su URL en PAGOS.wompi.urlFirma.
     2) Usar un "link de pago" fijo (PAGOS.pasarela = 'link'), que se genera
        desde el panel de tu banco o pasarela y no requiere servidor.
   ========================================================================== */
'use strict';

/** Referencia única del pedido: la usarás para conciliar con la pasarela. */
function referenciaPedido(){
  const d = new Date();
  const f = d.toISOString().slice(0,10).replace(/-/g,'');
  return 'AYDO-' + f + '-' + Math.random().toString(36).slice(2,7).toUpperCase();
}

/** Convierte pesos a centavos (Wompi y otras pasarelas cobran en centavos). */
function aCentavos(pesos){ return Math.round(Number(pesos) * 100); }

/**
 * Dirige el pedido al medio de pago configurado.
 * @param {{ref:string,total:number,cliente:object,items:Array,mensaje:string}} pedido
 * @returns {Promise<{ok:boolean, motivo?:string}>}
 */
async function iniciarPago(pedido){
  // Pagos en línea apagados -> el pedido se cierra por WhatsApp.
  if(!PAGOS.activo) return porWhatsApp(pedido);

  switch(PAGOS.pasarela){
    case 'link':        return porLinkDePago(pedido);
    case 'wompi':       return porWompi(pedido);
    case 'epayco':      return porEpayco(pedido);
    case 'mercadopago': return porMercadoPago(pedido);
    default:            return porWhatsApp(pedido);
  }
}

/* -------------------------------------------------------------------------
   Opción 0 — WhatsApp (siempre disponible, no requiere pasarela)
   ------------------------------------------------------------------------- */
function porWhatsApp(pedido){
  window.open(wa(pedido.mensaje), '_blank', 'noopener');
  return {ok:true, motivo:'whatsapp'};
}

/* -------------------------------------------------------------------------
   Opción 1 — Link de pago fijo (lo más simple, sin servidor)
   ------------------------------------------------------------------------- */
function porLinkDePago(pedido){
  if(!PAGOS.linkPago) return {ok:false, motivo:'Falta configurar PAGOS.linkPago en datos.js'};
  // El link fijo no lleva el monto: primero se envía el detalle por WhatsApp
  // para dejar constancia del pedido y luego se abre la pasarela.
  window.open(wa(pedido.mensaje), '_blank', 'noopener');
  location.href = PAGOS.linkPago;
  return {ok:true, motivo:'link'};
}

/* -------------------------------------------------------------------------
   Opción 2 — Wompi (Bancolombia). Checkout Web por formulario.
   Requiere una firma de integridad generada en servidor.
   ------------------------------------------------------------------------- */
async function porWompi(pedido){
  const cfg = PAGOS.wompi;
  if(!cfg.publicKey) return {ok:false, motivo:'Falta la llave pública de Wompi en datos.js'};
  if(!cfg.urlFirma)  return {ok:false, motivo:'Falta PAGOS.wompi.urlFirma: Wompi exige una firma generada en servidor'};

  const centavos = aCentavos(pedido.total);
  let firma;
  try{
    const r = await fetch(cfg.urlFirma, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({referencia:pedido.ref, monto:centavos, moneda:PAGOS.moneda})
    });
    if(!r.ok) throw new Error('HTTP ' + r.status);
    firma = (await r.json()).firma;
  }catch(e){
    return {ok:false, motivo:'No se pudo obtener la firma de pago: ' + e.message};
  }
  if(!firma) return {ok:false, motivo:'El servidor no devolvió la firma de integridad'};

  const campos = {
    'public-key':        cfg.publicKey,
    'currency':          PAGOS.moneda,
    'amount-in-cents':   centavos,
    'reference':         pedido.ref,
    'signature:integrity': firma,
    'redirect-url':      location.origin + location.pathname.replace(/[^/]*$/, '') + 'gracias.html',
    'customer-data:email':      pedido.cliente.email || '',
    'customer-data:full-name':  pedido.cliente.nombre || '',
    'customer-data:phone-number': pedido.cliente.tel || ''
  };
  enviarFormulario('https://checkout.wompi.co/p/', campos);
  return {ok:true, motivo:'wompi'};
}

/* -------------------------------------------------------------------------
   Opción 3 — ePayco (funciona con la llave pública, sin servidor propio)
   ------------------------------------------------------------------------- */
async function porEpayco(pedido){
  const cfg = PAGOS.epayco;
  if(!cfg.publicKey) return {ok:false, motivo:'Falta la llave pública de ePayco en datos.js'};
  try{
    await cargarScript('https://checkout.epayco.co/checkout.js');
  }catch(e){
    return {ok:false, motivo:'No se pudo cargar el checkout de ePayco'};
  }
  if(typeof ePayco === 'undefined') return {ok:false, motivo:'El checkout de ePayco no quedó disponible'};

  ePayco.checkout.configure({key:cfg.publicKey, test:!!cfg.test}).open({
    name:        NEGOCIO.nombre,
    description: 'Pedido ' + pedido.ref,
    invoice:     pedido.ref,
    currency:    PAGOS.moneda.toLowerCase(),
    amount:      String(pedido.total),
    tax:         '0',
    tax_base:    String(pedido.total),
    country:     'co',
    lang:        'es',
    external:    'false',
    name_billing:    pedido.cliente.nombre || '',
    email_billing:   pedido.cliente.email  || '',
    mobilephone_billing: pedido.cliente.tel || '',
    address_billing: pedido.cliente.direccion || ''
  });
  return {ok:true, motivo:'epayco'};
}

/* -------------------------------------------------------------------------
   Opción 4 — Mercado Pago (requiere endpoint que cree la preferencia)
   ------------------------------------------------------------------------- */
async function porMercadoPago(pedido){
  const url = PAGOS.mercadopago.urlPreferencia;
  if(!url) return {ok:false, motivo:'Falta PAGOS.mercadopago.urlPreferencia en datos.js'};
  try{
    const r = await fetch(url, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({referencia:pedido.ref, total:pedido.total, items:pedido.items, cliente:pedido.cliente})
    });
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const data = await r.json();
    if(!data.init_point) throw new Error('respuesta sin init_point');
    location.href = data.init_point;
    return {ok:true, motivo:'mercadopago'};
  }catch(e){
    return {ok:false, motivo:'No se pudo crear la preferencia de pago: ' + e.message};
  }
}

/* -------------------------------------------------------------------------
   Ayudantes
   ------------------------------------------------------------------------- */
function enviarFormulario(accion, campos){
  const f = document.createElement('form');
  f.method = 'POST';
  f.action = accion;
  Object.entries(campos).forEach(([k,v]) => {
    const i = document.createElement('input');
    i.type = 'hidden'; i.name = k; i.value = v;
    f.appendChild(i);
  });
  document.body.appendChild(f);
  f.submit();
}

function cargarScript(src){
  return new Promise((res, rej) => {
    if(document.querySelector(`script[src="${src}"]`)) return res();
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = res;
    s.onerror = () => rej(new Error('no se pudo cargar ' + src));
    document.head.appendChild(s);
  });
}
