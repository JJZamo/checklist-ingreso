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
// Solo se aceptan claves de tareas (f1-0-3) y la fecha de ingreso (_start)
const KEY_OK = /^(f[1-9]-\d{1,2}-\d{1,3}|_start)$/;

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
        const v = { d: r.d ? 1 : 0, t: Number(r.t) || 0 };
        if (r.v) v.v = String(r.v).slice(0, 10);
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
