/* ==========================================================================
   Lógica compartida: navegación, pie de página, carrito, cookies y catálogo.
   Depende de datos.js (debe cargarse antes que este archivo).
   ========================================================================== */
'use strict';

const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

/* ---------- utilidades ---------- */
const CLAVE_CARRITO = 'aydo_carrito_v1';
const CLAVE_COOKIES = 'aydo_cookies_v1';

/** Formatea un número como pesos colombianos. */
function cop(n){
  return new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n||0);
}
/** Escapa texto que se va a insertar como HTML. */
function esc(s){
  return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
/** Enlace de WhatsApp con mensaje. */
function wa(msg){
  return 'https://wa.me/'+NEGOCIO.telPlano+(msg?'?text='+encodeURIComponent(msg):'');
}
/** Marca visualmente los datos que el dueño todavía no ha completado. */
function dato(v){
  const t = String(v==null?'':v);
  return t.includes('[COMPLETAR') ? '<mark class="todo">'+esc(t)+'</mark>' : esc(t);
}
/** true si quedan datos sin diligenciar en datos.js. */
function hayPendientes(obj){
  return JSON.stringify(obj).includes('[COMPLETAR');
}
function catPorId(id){ return CATEGORIAS.find(c=>c.id===id); }
function prodPorId(id){ return PRODUCTOS.find(p=>p.id===id); }
function prodsDeCat(id){ return PRODUCTOS.filter(p=>p.cat===id); }
/** Categorías que se muestran al público: las que tienen productos y no están ocultas. */
function categoriasVisibles(){
  return CATEGORIAS.filter(c => !c.oculta && prodsDeCat(c.id).length > 0);
}
/** La portada de una categoría es la foto de su primer producto: nunca se desactualiza. */
function portadaDe(catId){
  const p = prodsDeCat(catId).find(x => x.foto);
  return p ? p.foto : '';
}
function param(n){ return new URLSearchParams(location.search).get(n); }

/* ---------- carrito ---------- */
function leerCarrito(){
  try{ const v = JSON.parse(localStorage.getItem(CLAVE_CARRITO)||'[]'); return Array.isArray(v)?v:[]; }
  catch(e){ return []; }
}
function guardarCarrito(items){
  try{ localStorage.setItem(CLAVE_CARRITO, JSON.stringify(items)); }catch(e){}
  pintarContador();
}
function agregarAlCarrito(id, cant){
  cant = Math.max(1, parseInt(cant,10)||1);
  const items = leerCarrito();
  const ya = items.find(i=>i.id===id);
  if(ya) ya.cant += cant; else items.push({id, cant});
  guardarCarrito(items);
}
function quitarDelCarrito(id){ guardarCarrito(leerCarrito().filter(i=>i.id!==id)); }
function cambiarCantidad(id, cant){
  const items = leerCarrito();
  const it = items.find(i=>i.id===id);
  if(!it) return;
  it.cant = Math.max(1, parseInt(cant,10)||1);
  guardarCarrito(items);
}
function unidadesCarrito(){ return leerCarrito().reduce((s,i)=>s+i.cant,0); }
/** Líneas del carrito ya cruzadas con el catálogo. */
function lineasCarrito(){
  return leerCarrito().map(i=>{
    const p = prodPorId(i.id);
    return p ? {...i, prod:p, subtotal:(p.precio||0)*i.cant} : null;
  }).filter(Boolean);
}
function totalCarrito(){ return lineasCarrito().reduce((s,l)=>s+l.subtotal,0); }
/** true si todo lo del carrito tiene precio (se puede pagar en línea). */
function carritoPagable(){
  const l = lineasCarrito();
  return PAGOS.activo && l.length>0 && l.every(x=>typeof x.prod.precio === 'number' && x.prod.precio>0);
}
function pintarContador(){
  $$('.cart-count').forEach(el=>{ const n = unidadesCarrito(); el.textContent = n; el.dataset.n = n; });
}

/* ---------- navegación y pie ---------- */
function renderNav(activa){
  const enlaces = [
    ['index.html','Inicio','inicio'],
    ['catalogo.html','Catálogo','catalogo'],
    ['index.html#nosotros','Nosotros','nosotros'],
    ['garantia.html','Garantía','garantia'],
    ['index.html#contacto','Contacto','contacto']
  ];
  const li = enlaces.map(([h,t,k])=>
    `<li><a href="${h}" class="${k===activa?'act':''}">${t}</a></li>`).join('');
  const movil = enlaces.map(([h,t])=>`<a href="${h}" onclick="cerrarMenu()">${t}</a>`).join('');

  document.body.insertAdjacentHTML('afterbegin', `
  <div class="ann">🏭 <b>Somos fábrica y punto de venta</b> · ${esc(NEGOCIO.ciudad)} · <b>${esc(NEGOCIO.tel)}</b></div>
  <nav>
    <a href="index.html" class="brand">
      <div class="brand-mark"><img src="${esc(NEGOCIO.logo)}" alt="Logo de ${esc(NEGOCIO.nombre)}"/></div>
      <div class="brand-text">${esc(NEGOCIO.nombre)}<small>Muebles Artesanales · Bogotá</small></div>
    </a>
    <ul class="nav-menu">${li}</ul>
    <div class="nav-right">
      <a href="carrito.html" class="cart-link" aria-label="Ver carrito">🛒<span class="cart-count" data-n="0">0</span></a>
      <a href="${wa('¡Hola! Quiero cotizar un mueble.')}" target="_blank" rel="noopener" class="btn-wa">💬 Cotizar ahora</a>
      <button class="ham" onclick="abrirMenu()" aria-label="Abrir menú"><span></span><span></span><span></span></button>
    </div>
  </nav>
  <div class="mob-ov" id="ov" onclick="cerrarMenu()"></div>
  <div class="mob" id="mob">
    <button class="mob-x" onclick="cerrarMenu()" aria-label="Cerrar menú">✕</button>
    ${movil}
    <a href="carrito.html" onclick="cerrarMenu()">🛒 Mi carrito</a>
    <a href="${wa('¡Hola! Quiero cotizar un mueble.')}" target="_blank" rel="noopener"
       style="color:var(--green);font-weight:700">💬 Cotizar ahora</a>
  </div>`);
  pintarContador();
}

function abrirMenu(){ $('#mob').classList.add('open'); $('#ov').classList.add('show'); }
function cerrarMenu(){ $('#mob').classList.remove('open'); $('#ov').classList.remove('show'); }

function renderFooter(){
  const cats = categoriasVisibles().map(c=>`<a href="categoria.html?c=${c.id}">${esc(c.nombre)}</a>`).join('');
  document.body.insertAdjacentHTML('beforeend', `
  <footer>
    <div class="ft-top">
      <div>
        <div class="ft-brand">${esc(NEGOCIO.nombre)}</div>
        <p class="ft-brand-p">Fábrica y punto de venta de muebles artesanales en Bogotá.
           Más de ${NEGOCIO.aniosExp} años transformando hogares.</p>
        <p class="ft-legalinfo">
          ${dato(NEGOCIO.razonSocial)}<br>NIT ${dato(NEGOCIO.nit)}<br>
          ${esc(NEGOCIO.direccion)}, ${esc(NEGOCIO.ciudad)}<br>
          ${esc(NEGOCIO.tel)} · ${esc(NEGOCIO.email)}
        </p>
      </div>
      <div class="ft-col"><h4>Catálogo</h4>${cats}</div>
      <div class="ft-col">
        <h4>Legal</h4>
        <a href="terminos.html">Términos y condiciones</a>
        <a href="privacidad.html">Tratamiento de datos</a>
        <a href="garantia.html">Garantía legal</a>
        <a href="retracto.html">Retracto y reversión de pago</a>
        <a href="envios.html">Envíos y entregas</a>
        <a href="cookies.html">Política de cookies</a>
        <a href="propiedad-intelectual.html">Propiedad intelectual</a>
        <a href="pqrs.html">PQRS</a>
      </div>
      <div class="ft-col">
        <h4>Contacto</h4>
        <a href="${wa('¡Hola!')}" target="_blank" rel="noopener">💬 WhatsApp</a>
        <a href="${esc(NEGOCIO.instagram)}" target="_blank" rel="noopener">📷 Instagram</a>
        <a href="${esc(NEGOCIO.tiktok)}" target="_blank" rel="noopener">🎵 TikTok</a>
        <a href="${esc(NEGOCIO.facebook)}" target="_blank" rel="noopener">👍 Facebook</a>
        <a href="mailto:${esc(NEGOCIO.email)}">✉️ ${esc(NEGOCIO.email)}</a>
      </div>
    </div>
    <div class="ft-bot">
      <span>© ${new Date().getFullYear()} ${esc(NEGOCIO.nombre)}. Todos los derechos reservados.</span>
      <span>Hecho en Colombia · Precios en pesos colombianos (COP)</span>
    </div>
  </footer>
  <a class="wa" href="${wa('¡Hola! Quiero cotizar un mueble.')}" target="_blank" rel="noopener"
     aria-label="Escribir por WhatsApp">💬</a>`);
}

/* ---------- cookies ---------- */
function estadoCookies(){ try{ return localStorage.getItem(CLAVE_COOKIES); }catch(e){ return null; } }
function fijarCookies(v){
  try{ localStorage.setItem(CLAVE_COOKIES, v); }catch(e){}
  $('#ck')?.classList.remove('show');
  if(v==='todas') montarMapa();
}
function bannerCookies(){
  if(estadoCookies()) return;
  document.body.insertAdjacentHTML('beforeend', `
  <div class="ck show" id="ck" role="dialog" aria-label="Aviso de cookies">
    <p>Usamos cookies propias necesarias para el funcionamiento del carrito y, si lo autorizas,
       contenido de terceros como el mapa de Google. Puedes leer nuestra
       <a href="cookies.html">Política de Cookies</a>.</p>
    <div class="ck-btns">
      <button class="no" onclick="fijarCookies('esenciales')">Solo esenciales</button>
      <button class="ok" onclick="fijarCookies('todas')">Aceptar todas</button>
    </div>
  </div>`);
}
/** El mapa de Google solo se carga si el visitante lo autorizó. */
function montarMapa(){
  const caja = $('#mapa');
  if(!caja) return;
  if(estadoCookies()==='todas'){
    caja.innerHTML = `<iframe src="${esc(NEGOCIO.mapa)}" allowfullscreen loading="lazy"
      referrerpolicy="no-referrer-when-downgrade" title="Ubicación de ${esc(NEGOCIO.nombre)}"></iframe>`;
  }else{
    caja.innerHTML = `<div style="height:100%;display:flex;flex-direction:column;align-items:center;
      justify-content:center;gap:.8rem;background:var(--bg);padding:2rem;text-align:center">
      <div style="font-size:2rem">🗺️</div>
      <p class="para" style="margin:0">El mapa lo provee Google y puede instalar cookies de terceros.</p>
      <button class="btn-outline" onclick="fijarCookies('todas')">Mostrar el mapa</button>
      <a class="soc" href="https://maps.google.com/?q=${encodeURIComponent(NEGOCIO.direccion+', '+NEGOCIO.ciudad)}"
         target="_blank" rel="noopener">Abrir en Google Maps ↗</a></div>`;
  }
}

/* ---------- efectos ---------- */
function initReveal(){
  const els = $$('.rv');
  if(!els.length) return;
  if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('on')); return; }
  const obs = new IntersectionObserver(en=>{
    en.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('on'); obs.unobserve(e.target); } });
  },{threshold:.1});
  els.forEach(e=>obs.observe(e));
}
function alternarFaq(btn){
  const item = btn.closest('.fitem');
  const abierto = item.classList.contains('open');
  $$('.fitem.open').forEach(i=>i.classList.remove('open'));
  if(!abierto) item.classList.add('open');
}

/* ---------- tarjetas de producto ---------- */
function precioHTML(p){
  if(typeof p.precio === 'number' && p.precio > 0){
    return `<div class="pc-price">${cop(p.precio)}<small>${PAGOS.ivaIncluido?'IVA incluido':'+ IVA'} · envío aparte</small></div>`;
  }
  return `<div class="pc-price quote">Precio a cotizar<small>Se fabrica a tu medida</small></div>`;
}
function tarjetaProducto(p){
  const cat = catPorId(p.cat);
  const sub = cat?.subs.find(s=>s.id===p.sub);
  const img = p.foto
    ? `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy"/>`
    : `<span>Foto próximamente</span>`;
  const comprable = PAGOS.activo && typeof p.precio==='number' && p.precio>0;
  const accion = comprable
    ? `<button class="btn-solid" onclick="agregarAlCarrito('${p.id}',1);avisoAgregado(this)">Agregar</button>`
    : `<a class="btn-green" href="${wa('¡Hola! Me interesa: '+p.nombre+'.')}" target="_blank" rel="noopener">💬 Cotizar</a>`;
  return `<article class="pc">
    <a class="pc-img${p.foto?'':' no-photo'}" href="producto.html?id=${p.id}">${img}
      ${sub?`<span class="tag">${esc(sub.nombre)}</span>`:''}</a>
    <div class="pc-body">
      <a href="producto.html?id=${p.id}"><div class="pc-name">${esc(p.nombre)}</div></a>
      <div class="pc-cat">${esc(cat?cat.nombre:'')}</div>
      ${precioHTML(p)}
      <div class="pc-actions">
        <a class="btn-outline" href="producto.html?id=${p.id}">Ver</a>
        ${accion}
      </div>
    </div>
  </article>`;
}
function avisoAgregado(btn){
  const t = btn.textContent; btn.textContent = '✓ Agregado'; btn.disabled = true;
  setTimeout(()=>{ btn.textContent = t; btn.disabled = false; }, 1300);
}

/* ---------- bloque "también fabricamos" ---------- */
function bloqueSinFoto(catId){
  const lista = SIN_FOTO[catId];
  if(!lista || !lista.length) return '';
  const cat = catPorId(catId);
  return `<div class="note" style="margin-top:2rem">
    <b>También fabricamos en ${esc(cat.nombre.toLowerCase())}:</b> ${lista.map(esc).join(' · ')}.
    Todavía no tenemos foto propia de estos diseños, así que preferimos no mostrarte una imagen
    que no corresponda. Escríbenos y te enviamos fotos reales de los que tenemos disponibles.
    <div style="margin-top:.8rem">
      <a class="btn-green" href="${wa('¡Hola! Quiero ver más diseños de '+cat.nombre+'.')}"
         target="_blank" rel="noopener">💬 Pedir fotos por WhatsApp</a>
    </div></div>`;
}

/* ---------- arranque común de todas las páginas ---------- */
function iniciarPagina(activa){
  renderNav(activa);
  renderFooter();
  bannerCookies();
  montarMapa();
  initReveal();
  pintarContador();
}
