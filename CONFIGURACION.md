# Guía de configuración — Arte y Diseños Obed

Todo lo que hay que tocar está en **un solo archivo**: `assets/js/datos.js`.
No necesitas saber programar: son datos entre comillas.

---

## 1. Lo primero (obligatorio por ley)

Abre `assets/js/datos.js` y reemplaza todo lo que diga `[COMPLETAR: ...]`.
Mientras no lo hagas, esos textos salen **resaltados en amarillo** en la web,
porque el artículo 50 de la Ley 1480 de 2011 obliga a que un negocio que vende
por internet publique su identidad completa.

| Campo | Qué poner |
|---|---|
| `razonSocial` | Tu nombre completo (si eres persona natural) o la razón social de la empresa |
| `tipoPersona` | `Persona natural comerciante` o `Sociedad por acciones simplificada (S.A.S.)`, según el caso |
| `nit` | NIT con dígito de verificación, o tu cédula |
| `matricula` | Número de matrícula mercantil de la Cámara de Comercio de Bogotá |

Si además vas a recibir transferencias, completa el bloque `PAGOS.transferencia`
(banco, tipo de cuenta, número y titular).

---

## 2. Organizar las fotos ⚠️ pendiente

**Esto es lo más importante que queda por hacer.**

El catálogo anterior tenía 84 fichas de producto pero solo **36 fotos distintas**:
la misma imagen se repetía hasta 6 veces con nombres diferentes y en categorías
que se contradecían entre sí. Por eso las camas aparecían en salas y al revés.

Ya se dejó **una foto = un producto**, pero la categoría de cada foto quedó
marcada como `verificado:false` porque solo tú sabes qué mueble es cada una.

**Cómo arreglarlo en unos minutos:**

1. Abre `revisar-fotos.html` en tu navegador.
2. Verás las 36 fotos en grande. En cada una:
   - corrige el nombre si hace falta,
   - elige la categoría correcta (Salas, Comedores, Habitaciones, Closets, Oficina, Complementos),
   - elige el tipo específico (cama, sofá, mesa de comedor…),
   - marca «Ya la revisé y está correcta»,
   - si quieres, ponle precio y marca si va en la página de inicio.
3. Pulsa **«Generar el archivo corregido»**.
4. Copia el texto y pégalo en `assets/js/datos.js`, reemplazando el bloque que va
   desde `const PRODUCTOS = [` hasta el `];` que lo cierra.
5. Guarda y recarga: el catálogo queda organizado.

Tu avance se guarda solo en el navegador, así que puedes hacerlo en varias tandas.

### La regla de oro

**Nunca uses la misma foto en dos productos distintos.** Además de verse
desordenado, mostrar una foto que no corresponde al producto es publicidad
engañosa (Ley 1480 de 2011, artículos 29 y 30) y la SIC puede sancionarlo.

Si te faltan fotos para una línea de productos, no la inventes: agrégala a la
lista `SIN_FOTO`, que aparece como texto con un botón de WhatsApp al final de
cada categoría.

---

## 3. Poner precios

En cada producto de `PRODUCTOS`:

```js
precio: 1250000     // se muestra "$ 1.250.000" y se puede comprar en línea
precio: null        // se muestra "Precio a cotizar" con botón de WhatsApp
```

Si `PAGOS.ivaIncluido` es `true`, la web dice que el precio ya incluye IVA.
El envío se cotiza aparte y así se informa en todas las pantallas.

---

## 4. Activar los pagos en línea

Hoy la tienda funciona **sin pasarela**: el pedido se arma en la web y se cierra
por WhatsApp. Para cobrar en línea, en `datos.js`:

```js
const PAGOS = {
  activo:   true,          // 1) enciende la tienda
  pasarela: 'link',        // 2) elige el método
  ...
}
```

### Opciones, de la más fácil a la más completa

| `pasarela` | Qué necesitas | ¿Requiere servidor? |
|---|---|---|
| `'link'` | Un link de pago fijo de tu banco o pasarela → `PAGOS.linkPago` | No |
| `'epayco'` | Tu llave pública de ePayco → `PAGOS.epayco.publicKey` | No |
| `'wompi'` | Llave pública + una URL que genere la firma de integridad | **Sí** |
| `'mercadopago'` | Una URL que cree la preferencia de pago | **Sí** |

> **Seguridad:** en `datos.js` va únicamente la llave **pública**. La llave
> secreta o privada **nunca** debe ponerse ahí: ese archivo lo puede leer
> cualquiera que visite la página.

### Por qué Wompi y Mercado Pago piden un servidor

Ambos exigen firmar el pedido con tu llave secreta para que nadie pueda alterar
el monto. Eso debe ocurrir en un servidor. La opción más barata es una función
gratuita en Vercel, Netlify o Cloudflare Workers que reciba
`{referencia, monto, moneda}` y devuelva `{firma}`. Pega su URL en
`PAGOS.wompi.urlFirma`. Todo el resto del código ya está escrito en
`assets/js/pagos.js`.

Si prefieres no complicarte, usa `'link'` o `'epayco'`: funcionan sin servidor.

### Al activar cobros en línea, revisa que se cumpla

- Precio total visible antes de pagar, incluidos impuestos → ya está.
- Costo de envío informado antes de pagar → ya está.
- Derecho de retracto y reversión del pago explicados → `retracto.html`.
- Constancia de la transacción para el cliente → `gracias.html` + mensaje del pedido.
- Canal de PQRS visible → `pqrs.html`.

---

## 5. Testimonios

En `datos.js`, el arreglo `TESTIMONIOS`.

⚠️ Los tres que están ahí venían de la página original y **no sabemos si son
reales**. Publicar reseñas inventadas es publicidad engañosa. Reemplázalos por
comentarios reales de clientes que te hayan autorizado a publicarlos, o déjalo
vacío (`const TESTIMONIOS = [];`) y la sección desaparece sola.

---

## 6. Derechos sobre las fotos

Varias imágenes del catálogo tienen nombres de archivo tipo
`c319b5be07fd906732f55bd606470544.jpg`, típicos de imágenes descargadas de
internet o Pinterest, mientras que otras se llaman `IMG-20250427-WA0139.jpg`
(fotos propias tomadas por WhatsApp).

**Verifica que todas las fotos del catálogo sean tuyas.** Usar fotos de otro
fabricante puede acarrear una demanda por derechos de autor y por competencia
desleal, y además incumple lo que tú mismo declaras en
`propiedad-intelectual.html`. Si alguna no es tuya, reemplázala por una foto
real de tu taller.

---

## 7. Mapa de estructura

```
index.html                    Portada
catalogo.html                 Las 6 categorías
categoria.html?c=salas        Productos de una categoría
producto.html?id=...          Ficha del producto
carrito.html                  Carrito
checkout.html                 Datos, forma de pago y aceptaciones legales
gracias.html                  Confirmación del pedido
revisar-fotos.html            Herramienta interna (no aparece en el menú)

terminos.html                 Términos y condiciones
privacidad.html               Tratamiento de datos personales (Ley 1581)
garantia.html                 Garantía legal, cambios y devoluciones
retracto.html                 Derecho de retracto y reversión del pago
envios.html                   Envíos, entregas e instalación
cookies.html                  Política de cookies
propiedad-intelectual.html    Aviso legal y derechos reservados
pqrs.html                     Peticiones, quejas y reclamos

assets/css/estilo.css         Todo el diseño
assets/js/datos.js            ← LO ÚNICO QUE NECESITAS EDITAR
assets/js/tienda.js           Menú, pie, carrito, cookies
assets/js/pagos.js            Conexión con las pasarelas de pago
```

---

## 8. Advertencia importante

Los documentos legales se redactaron siguiendo la normativa colombiana vigente
(Ley 1480 de 2011, Ley 1581 de 2012, Decreto 1074 de 2015, Ley 527 de 1999,
Ley 23 de 1982 y concordantes), pero **no reemplazan la asesoría de un abogado**.

Antes de publicarlos en firme:

1. Completa todos los `[COMPLETAR: ...]`.
2. Verifica que los plazos que prometes sean los que realmente puedes cumplir
   (garantía de 12 meses, respuesta a PQRS en 15 días hábiles, fabricación de 1 a 4 semanas).
3. Pide a un abogado que los revise frente a tu operación real.

Recuerda: la garantía legal es **irrenunciable** y las cláusulas que limiten tus
obligaciones legales son **ineficaces de pleno derecho** (Ley 1480, art. 43).
Por eso el sitio no promete lo imposible: invoca solo las causales de exoneración
que la propia ley reconoce (art. 16), que es hasta donde la ley permite protegerse.
