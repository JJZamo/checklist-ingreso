/**
 * Servicio de sincronización del checklist de ingreso.
 * Guarda el avance en las propiedades del script (en tu cuenta de Google).
 * Publicar como: Implementar > Nueva implementación > Aplicación web
 *   Ejecutar como: Yo   ·   Quién tiene acceso: Cualquier usuario
 * Clave: cambia CLAVE por una cadena larga al azar. La app la manda como ?k=CLAVE al final
 * de la dirección /exec; sin ella el servicio no responde datos.
 */
const CLAVE = 'CAMBIA_ESTA_CLAVE';
const P = PropertiesService.getScriptProperties();
// Claves aceptadas: tareas base (f1-0-3), tareas agregadas (c-…) y la fecha de ingreso (_start)
const KEY_OK = /^(f[1-9]-\d{1,2}-\d{1,3}|c-[a-z0-9]{4,16}|_start)$/;

// Deja solo los campos conocidos y recorta textos
function limpia(r) {
  const v = { d: r.d ? 1 : 0, t: Number(r.t) || 0 };
  if (r.v) v.v = String(r.v).slice(0, 10);
  if (r.x) v.x = String(r.x).slice(0, 200);
  if (r.n) v.n = String(r.n).slice(0, 200);
  if (r.p) v.p = String(r.p).slice(0, 3);
  if (r.g !== undefined) v.g = Math.max(0, Math.min(30, Number(r.g) || 0));
  if (r.c) v.c = Number(r.c) || 0;
  if (r.z) v.z = 1;
  return v;
}

function permitido(e) {
  return CLAVE !== 'CAMBIA_ESTA_CLAVE' && e && e.parameter && e.parameter.k === CLAVE;
}

function denegado() {
  return ContentService.createTextOutput(JSON.stringify({ error: 'forbidden' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  if (!permitido(e)) return denegado();
  return out(read());
}

function doPost(e) {
  if (!permitido(e)) return denegado();
  const lock = LockService.getScriptLock();
  lock.waitLock(15000); // evita que dos teléfonos escriban al mismo tiempo
  try {
    let inc = {};
    try { inc = (JSON.parse((e && e.postData && e.postData.contents) || '{}').items) || {}; } catch (err) {}
    const cur = read();
    const upd = {};
    Object.keys(inc).forEach(function (k) {
      const r = inc[k];
      if (!KEY_OK.test(k) || !r || typeof r !== 'object') return;
      const c = cur[k];
      if (!c || (Number(r.t) || 0) > (Number(c.t) || 0)) { // gana el cambio más reciente de cada tarea
        const v = limpia(r);
        cur[k] = v;
        upd[k] = JSON.stringify(v);
      }
    });
    if (Object.keys(upd).length) P.setProperties(upd);
    return out(cur);
  } finally {
    lock.releaseLock();
  }
}

function read() {
  const all = P.getProperties();
  const o = {};
  Object.keys(all).forEach(function (k) {
    if (!KEY_OK.test(k)) return;
    try { o[k] = JSON.parse(all[k]); } catch (err) {}
  });
  return o;
}

function out(items) {
  return ContentService
    .createTextOutput(JSON.stringify({ app: 'checklist-ingreso', v: 3, items: items }))
    .setMimeType(ContentService.MimeType.JSON);
}
