const BS_BRIDGE_SRC = "function bsBridgeMain(e){if(window.__bsBridge)return void window.__bsBridge.hello();const t=e=>new Promise(t=>setTimeout(t,e)),n={headers:{\"x-csrf-protection\":\"1\"}},i=e=>String(e||\"\").match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g)||[],a=document.createElement(\"div\");a.style.cssText=\"position:fixed;left:8px;right:8px;top:8px;z-index:2147483647;background:#1d1c1a;color:#fff;font:13px/1.35 system-ui,sans-serif;padding:9px 12px;border-radius:10px;box-shadow:0 4px 20px rgba(0,0,0,.4);pointer-events:none;opacity:.94\",document.documentElement.appendChild(a);const r={queued:0,running:0,done:0,err:0,last:\"\"},o=()=>{a.textContent=\"Borghi Studio collegato \u00b7 in attesa \"+r.queued+\" \u00b7 in lavorazione \"+r.running+\" \u00b7 pronti \"+r.done+(r.err?\" \u00b7 errori \"+r.err:\"\")+(r.last?\" \u2014 \"+r.last:\"\")+(s||window.opener?\"\":\" \u2014 ATTENZIONE: apri Midjourney dal pulsante dentro Borghi Studio\")},s=\"native\"===e,c=e=>{let t=\"\";const n=new Uint8Array(e);for(let e=0;e<n.length;e+=32768)t+=String.fromCharCode.apply(null,n.subarray(e,e+32768));return btoa(t)};async function l(e,t){const n=[];for(let i=0;i<e.length;i++){const a=String(t).replace(/[^A-Za-z0-9]/g,\"\")+\"_\"+i+\"_\"+Date.now()+\".png\",r=e[i],o=393216;for(let e=0;(e<r.size||0===e)&&(BSNativeMJ.chunk(a,c(await r.slice(e,e+o).arrayBuffer()),0===e),r.size);e+=o);n.push(a)}return n}let d=Promise.resolve();const u=t=>{try{s?d=d.then(async()=>{const e=Object.assign({bs:1},t);e.blobs&&(e.files=await l(e.blobs,e.id),delete e.blobs),Array.isArray(e.result)&&e.result[0]instanceof Blob&&(e.files=await l(e.result,e.id),delete e.result),BSNativeMJ.toApp(JSON.stringify(e))}).catch(()=>{}):window.opener&&window.opener.postMessage(Object.assign({bs:1},t),e)}catch(e){}},p=(e,t)=>{r.last=t,o(),u({type:\"state\",id:e,state:t})};async function f(e){const t=await async function(){let e=sessionStorage.getItem(\"__bs_uid\");if(!e){const t=performance.getEntriesByType(\"resource\").map(e=>e.name).find(e=>e.includes(\"/api/imagine?\")&&e.includes(\"user_id=\"));t&&(e=new URL(t).searchParams.get(\"user_id\"))}if(!e)try{const t=(await(await fetch(\"/api/user-mutable-state\",n)).text()).match(/\"user_id\"\\s*:\\s*\"([0-9a-f-]{36})\"/);t&&(e=t[1])}catch(e){}return e&&sessionStorage.setItem(\"__bs_uid\",e),e}();if(!t)throw new Error(\"Non riesco a leggere il tuo account Midjourney: ricarica la pagina e riavvia il segnalibro.\");const i=await fetch(\"/api/imagine?user_id=\"+t+\"&page_size=\"+(e||40),n);if(!i.ok)throw new Error(\"Midjourney HTTP \"+i.status);const a=await i.json();let r=\"\";try{r=await(await fetch(\"/api/user-queue\",n)).text()}catch(e){}return{jobs:(a.data||[]).map(e=>({id:e.id,t:e.enqueue_time,cmd:e.full_command,n:e.batch_size||4,w:e.width,h:e.height,video:!!e.video_segments})),queue:r}}async function w(e,t){const n=await fetch(\"https://cdn.midjourney.com/\"+e+\"/0_\"+t+\".png\");return n.ok?await n.blob():null}async function g(e){const n=[];for(let i=0;i<(e.n||4);i++){let a=null;for(let n=0;n<3&&!a;n++){try{a=await w(e.id,i)}catch(e){}a||await t(1500)}a&&n.push(a)}return n}const y=()=>document.querySelector(\"textarea#desktop_input_bar\")||[...document.querySelectorAll(\"textarea\")].find(e=>e.offsetParent)||null,m=e=>[...document.querySelectorAll(\"button\")].find(t=>(t.getAttribute(\"aria-label\")||\"\")===e&&t.offsetParent);async function b(e,n,i){if(!location.pathname.startsWith(\"/imagine\"))throw new Error(\"Apri la pagina Create (midjourney.com/imagine) e riavvia il segnalibro.\");let a=null;for(let e=0;e<20&&!a;e++)a=y(),a||await t(500);if(!a)throw new Error(\"Entra nel tuo account Midjourney e riavvia il segnalibro.\");const r=m(\"Clear Attachments\")||(o=\"Clear all\",[...document.querySelectorAll(\"button\")].find(e=>(e.innerText||\"\").trim()===o&&e.offsetParent));var o;if(r&&(r.click(),await t(700)),n){const e=[...document.querySelectorAll(\"button\")].find(e=>(e.getAttribute(\"aria-label\")||\"\").startsWith(\"Attachments\"));if(!e)throw new Error(\"Non trovo il pulsante Attachments di Midjourney\");let a=document.querySelector(\"input[type=file]\");if(!a){e.click();for(let e=0;e<20&&!a;e++)await t(300),a=document.querySelector(\"input[type=file]\")}if(!a)throw new Error(\"Non riesco ad aprire gli allegati di Midjourney\");const r=new DataTransfer;r.items.add(new File([n],i||\"reference.jpg\",{type:n.type||\"image/jpeg\"})),a.files=r.files,a.dispatchEvent(new Event(\"change\",{bubbles:!0})),await t(6e3)}a=y(),Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,\"value\").set.call(a,e),a.dispatchEvent(new Event(\"input\",{bubbles:!0})),a.focus(),await t(500)}async function h(){const e=m(\"Send\");if(e)e.click();else{const e=y();for(const t of[\"keydown\",\"keypress\",\"keyup\"])e.dispatchEvent(new KeyboardEvent(t,{key:\"Enter\",code:\"Enter\",keyCode:13,which:13,bubbles:!0,cancelable:!0}))}await t(1800);const n=y();return!(n&&n.value.trim())}const v=new Set;let j=Promise.resolve(),_=0,E=0;const x=new Map;function S(e){if(x.has(e.id))return q(e.id);const n={state:\"queued\"};x.set(e.id,n),r.queued++,o();const a=()=>async function(e){for(;_>=4;)await t(3e3);const n=5e3+4e3*Math.random()-(Date.now()-E);n>0&&await t(n),p(e.id,\"invio\");const a=await f(40),r=new Set([...a.jobs.map(e=>e.id),...i(a.queue)]);await b(e.prompt,e.image||null,e.name);let o=await h();if(o||(o=await h()),!o)throw new Error(\"Midjourney non ha accettato il prompt (resta scritto nella barra).\");E=Date.now(),_++;let s=null;for(let e=0;e<8&&!s;e++){let e;await t(1500);try{e=await f(40)}catch(e){continue}const n=[...new Set([...i(e.queue),...e.jobs.map(e=>e.id)])].filter(e=>!r.has(e)&&!v.has(e));n.length&&(s=n.find(t=>e.jobs.some(e=>e.id===t))||n[0])}return s&&v.add(s),{before:r,jobId:s}}(e),s=j.then(a,a);j=s.catch(()=>{}),s.then(async i=>{n.state=\"running\",r.queued--,r.running++,o();const a=await async function(e,n){const i=e=>String(e||\"\").replace(/\\s+/g,\" \").trim().toLowerCase(),a=i(e.prompt.split(\" --\")[0]).slice(0,60);try{for(let r=0;r<150;r++){let o;await t(r<4?3e3:5e3);try{o=await f(40)}catch(e){continue}let s=n.jobId?o.jobs.find(e=>e.id===n.jobId):null;if(s||(s=o.jobs.filter(e=>!n.before.has(e.id)&&!e.video&&!v.has(e.id)).reverse().find(e=>i(e.cmd).includes(a))||null,s&&(v.add(s.id),n.jobId=s.id)),s&&!o.queue.includes(s.id)&&await w(s.id,0).catch(()=>null))return s;p(e.id,s?\"in lavorazione\":\"in coda\")}throw new Error(\"Tempo scaduto in attesa del risultato di Midjourney\")}finally{_=Math.max(0,_-1)}}(e,i);p(e.id,\"scarico\");const s=await g(a);if(!s.length)throw new Error(\"Immagini non scaricabili\");n.state=\"done\",n.result={job:{id:a.id,cmd:a.cmd,n:a.n},blobs:s},r.running--,r.done++,p(e.id,\"pronto\"),q(e.id)}).catch(t=>{\"queued\"===n.state?r.queued--:r.running=Math.max(0,r.running-1),n.state=\"error\",n.error=String(t&&t.message||t),r.err++,p(e.id,\"errore\"),q(e.id)})}function q(e){const t=x.get(e);if(!t)return u({type:\"unknown\",id:e});\"done\"===t.state?u({type:\"result\",id:e,job:t.result.job,blobs:t.result.blobs}):\"error\"===t.state?u({type:\"error\",id:e,error:t.error}):u({type:\"state\",id:e,state:\"queued\"===t.state?\"in coda\":\"in lavorazione\"})}const A=async e=>{if(e&&1===e.bs){if(\"string\"==typeof e.image){const t=e.image.indexOf(\",\"),n=atob(e.image.slice(t+1)),i=new Uint8Array(n.length);for(let e=0;e<n.length;e++)i[e]=n.charCodeAt(e);e.image=new Blob([i],{type:e.image.slice(5,t).split(\";\")[0]||\"image/jpeg\"})}if(\"ping\"===e.type)u({type:\"ready\"});else if(\"submit\"===e.type)S(e);else if(\"sync\"===e.type)(e.ids||[]).forEach(q);else if(\"ack\"===e.type){const t=x.get(e.id);t&&(t.result=null,t.state=\"acked\")}else if(\"rpc\"===e.type)try{const t=\"jobs\"===e.fn?await f(e.args&&e.args[0]):\"images\"===e.fn?await g(e.args[0]):null;u({type:\"reply\",id:e.id,result:t})}catch(t){u({type:\"reply\",id:e.id,error:String(t&&t.message||t)})}}};s?window.__bsIn=e=>{A(e)}:window.addEventListener(\"message\",t=>{t.origin===e&&A(t.data)}),setInterval(()=>u({type:\"ready\"}),4e3),document.addEventListener(\"visibilitychange\",()=>{document.hidden||o()}),window.__bsBridge={hello(){o(),u({type:\"ready\"})},enqueue:S,jobs:f,images:g,prepare:b,send:h,st:r},o(),u({type:\"ready\"})}\n";
'use strict';
/* ============ util ============ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const uid = (p='') => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const sleep = ms => new Promise(r => setTimeout(r, ms));
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'value') e.value = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}
function toast(msg, err = false, ms = 3500) {
  const t = $('#toast'); t.textContent = msg; t.className = 'toast' + (err ? ' err' : ''); t.style.display = 'block';
  clearTimeout(toast._t); toast._t = setTimeout(() => t.style.display = 'none', err ? 7000 : ms);
}
function safeName(s, max = 60) {
  return String(s || 'senza-nome').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9._ -]+/g, '').trim().replace(/\s+/g, '-').slice(0, max) || 'file';
}
function safeUrl(u) { try { const x = new URL(u); return (x.protocol === 'https:' || x.protocol === 'http:') ? x.href : null; } catch { return null; } }
async function copyText(t) { try { await navigator.clipboard.writeText(t); toast('Copiato'); } catch { toast('Copia non riuscita', true); } }
function blobToB64(blob) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(blob); });
}
function b64ToBlob(b64, mime = 'image/png') {
  const bin = atob(b64); const a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return new Blob([a], { type: mime });
}
async function shrink(blob, max = 1600, q = 0.9) {
  // scale a reference down for upload to the model, returns jpeg blob
  try {
    const bmp = await createImageBitmap(blob);
    const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
    if (s === 1 && blob.size < 3.5e6 && /jpe?g|png|webp/.test(blob.type)) return blob;
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(r, 'image/jpeg', q));
  } catch { return blob; }
}
function extFor(mime) { return /png/.test(mime) ? 'png' : /webp/.test(mime) ? 'webp' : 'jpg'; }
function downloadBlob(blob, name) {
  if (window.BSNative && BSNative.saveBegin) { nativeSave(blob, name); return; }
  const a = el('a', { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
async function nativeSave(blob, name) {
  const id = BSNative.saveBegin(name, blob.type || ''); if (!id) return toast('Non riesco a salvare ' + name, true);
  const STEP = 393216; let ok = true;
  for (let off = 0; off < blob.size && ok; off += STEP) {
    const a = new Uint8Array(await blob.slice(off, off + STEP).arrayBuffer()); let o = '';
    for (let i = 0; i < a.length; i += 0x8000) o += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000));
    ok = BSNative.saveChunk(id, btoa(o));
  }
  ok = BSNative.saveEnd(id, ok ? 'Salvato in Download/Borghi Studio: ' + name : '') && ok;
  if (!ok) toast('Salvataggio non riuscito: ' + name, true);
}
function parseJSONloose(text) {
  if (!text) return null;
  let t = String(text);
  const m = t.match(/```(?:json)?\s*([\s\S]*?)```/i); if (m) t = m[1];
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a < 0 || b < a) return null;
  t = t.slice(a, b + 1);
  try { return JSON.parse(t); } catch { }
  try { return JSON.parse(t.replace(/,\s*([}\]])/g, '$1')); } catch { return null; }
}

/* ============ IndexedDB ============ */
const DB = {
  db: null,
  open() {
    return new Promise((res, rej) => {
      const r = indexedDB.open('borghi-studio', 1);
      r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('projects', { keyPath: 'id' }); d.createObjectStore('blobs'); d.createObjectStore('kv'); };
      r.onsuccess = () => { DB.db = r.result; res(); }; r.onerror = () => rej(r.error);
    });
  },
  tx(store, mode, fn) {
    return new Promise((res, rej) => {
      const t = DB.db.transaction(store, mode); const s = t.objectStore(store); let out;
      const rq = fn(s); if (rq) rq.onsuccess = () => out = rq.result;
      t.oncomplete = () => res(out); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
    });
  },
  allProjects() { return DB.tx('projects', 'readonly', s => s.getAll()); },
  putProject(p) { return DB.tx('projects', 'readwrite', s => s.put(p)); },
  delProject(id) { return DB.tx('projects', 'readwrite', s => s.delete(id)); },
  putBlob(k, b) { return DB.tx('blobs', 'readwrite', s => s.put(b, k)); },
  getBlob(k) { return DB.tx('blobs', 'readonly', s => s.get(k)); },
  delBlob(k) { return DB.tx('blobs', 'readwrite', s => s.delete(k)); },
  kvGet(k) { return DB.tx('kv', 'readonly', s => s.get(k)); },
  kvSet(k, v) { return DB.tx('kv', 'readwrite', s => s.put(v, k)); },
};

/* ============ settings ============ */
const DEFAULT_STYLE = `Reel verticale per Instagram di Gianluca Traina (artista AI e analogico, moda concettuale).
- Apertura con un GANCIO di ~7 s: azione ironica e immediata, capibile senza parole, legata a un fatto vero del luogo.
- Scene ironiche in luoghi REALI e riconoscibili della località (monumenti e piazze presi da foto vere; le strade generiche possono essere libere). 1-2 inquadrature in movimento (es. camminata da modella e scivolata).
- Abiti di alta moda concettuale e di forte impatto, costruiti con i MATERIALI DEL LUOGO (come la serie Sale: abiti di sale nelle saline; marmo per Custonaci, reti e cassette di pesce per Mazara, doghe di botte per Alcamo). Mai costumi folk banali, mai effetto cartolina.
- 2-4 personaggi ricorrenti e coerenti tra le scene, uomini e donne. Anziani del posto solo come contrappunto comico, non sempre vecchiette.
- Finale CORALE: tutti i personaggi insieme in un luogo simbolo, che si muovono davvero (non una posa statica).
- Niente scritte o testi nel video, nessuno che parla in camera, audio originale d'ambiente di ogni clip, niente musica aggiunta.
- Movimento realistico (mare, tessuti, camminata), niente scene impossibili o artefatti.
- Mai ironia su tragedie, vittime o persone reali.`;
const Settings = {
  key: '', text: '', image: '', mj: '--chaos 5 --ar 3:4 --profile py54e6j f22evta kxdoy2x --stylize 250 --hd --v 9.0', style: DEFAULT_STYLE, models: [], falKey: '', videoModel: 'alibaba/happy-wan/reference-to-video', videoRes: '1080p', videoPrice: 0.10,
  load() { try { Object.assign(this, JSON.parse(localStorage.getItem('bs-settings') || '{}')); } catch { } if (!this.style) this.style = DEFAULT_STYLE; },
  save() { localStorage.setItem('bs-settings', JSON.stringify({ key: this.key, text: this.text, image: this.image, mj: this.mj, style: this.style, models: this.models, falKey: this.falKey, videoModel: this.videoModel, videoRes: this.videoRes, videoPrice: this.videoPrice })); },
};

/* ============ Gemini API ============ */
const API = 'https://generativelanguage.googleapis.com/v1beta';
const Gemini = {
  busy: 0, lock: null,
  async hold() { this.busy++; try { if (!this.lock && navigator.wakeLock) { this.lock = await navigator.wakeLock.request('screen'); this.lock.addEventListener('release', () => { this.lock = null; }); } } catch (e) { } },
  release() { this.busy = Math.max(0, this.busy - 1); if (!this.busy && this.lock) { try { this.lock.release(); } catch (e) { } this.lock = null; } },
  async req(path, body, opt) { await this.hold(); try { return await this.req0(path, body, opt); } finally { this.release(); } },
  async req0(path, body, { method = 'POST', tries = 4, headers = {} } = {}) {
    if (!Settings.key) { openSettings(); throw new Error('Manca la chiave API: aprila in Impostazioni.'); }
    let last;
    for (let i = 0; i < tries; i++) {
      let r;
      try {
        r = await fetch(API + path, { method, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': Settings.key, ...headers }, body: body ? JSON.stringify(body) : undefined });
      } catch (e) { last = new Error('Rete non raggiungibile: ' + e.message); await sleep(1500 * (i + 1)); continue; }
      if (r.ok) return r.json();
      let msg = r.status + ''; try { const j = await r.json(); msg = (j.error && j.error.message) || msg; } catch { }
      last = new Error(msg); last.status = r.status;
      if (r.status === 429 || r.status >= 500) { await sleep(2500 * (i + 1) * (i + 1)); continue; }
      throw last;
    }
    throw last;
  },
  async listModels() {
    const out = []; let token = '';
    for (let i = 0; i < 6; i++) {
      const j = await this.req('/models?pageSize=1000' + (token ? '&pageToken=' + token : ''), null, { method: 'GET', tries: 2 });
      out.push(...(j.models || [])); token = j.nextPageToken; if (!token) break;
    }
    return out.filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => ({ id: m.name.replace(/^models\//, ''), label: m.displayName || m.name, desc: m.description || '' }));
  },
  textOf(resp) {
    const parts = resp?.candidates?.[0]?.content?.parts || [];
    return parts.filter(p => p.text && !p.thought).map(p => p.text).join('');
  },
  sourcesOf(resp) {
    const ch = resp?.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const seen = new Set(); const out = [];
    for (const c of ch) { const w = c.web; if (w && w.uri && !seen.has(w.uri)) { seen.add(w.uri); out.push({ title: w.title || w.uri, uri: w.uri }); } }
    return out;
  },
  imagesOf(resp) {
    // find any base64 image in a response, whatever the API shape
    const out = [];
    const walk = o => {
      if (!o || typeof o !== 'object') return;
      if (Array.isArray(o)) { o.forEach(walk); return; }
      const inl = o.inlineData || o.inline_data;
      if (inl && inl.data) { out.push({ data: inl.data, mime: inl.mimeType || inl.mime_type || 'image/png' }); return; }
      if (o.type === 'image' && typeof o.data === 'string' && o.data.length > 200) { out.push({ data: o.data, mime: o.mime_type || o.mimeType || 'image/png' }); return; }
      for (const k in o) if (k !== 'output_image') walk(o[k]);
    };
    walk(resp);
    if (!out.length && resp?.output_image?.data) out.push({ data: resp.output_image.data, mime: resp.output_image.mime_type || 'image/png' });
    return out;
  },
  // text generation. contents = [{role, parts}] or string
  async text({ prompt, contents, system, search = false, json = false, model, temperature }) {
    model = model || Settings.text;
    if (!model) throw new Error('Scegli un modello di testo in Impostazioni.');
    const body = { contents: contents || [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: {} };
    if (system) body.systemInstruction = { parts: [{ text: system }] };
    if (search) body.tools = [{ googleSearch: {} }];
    if (json && !search) body.generationConfig.responseMimeType = 'application/json';
    if (temperature != null) body.generationConfig.temperature = temperature;
    let r, searchError = null;
    try { r = await this.req(`/models/${model}:generateContent`, body); }
    catch (e) {
      if (!search || (e.status !== 400 && e.status !== 403 && e.status !== 404)) throw e;
      searchError = e.message;
      try { body.tools = [{ google_search: {} }]; r = await this.req(`/models/${model}:generateContent`, body, { tries: 1 }); searchError = null; }
      catch (e2) { delete body.tools; r = await this.req(`/models/${model}:generateContent`, body); }
    }
    const sources = this.sourcesOf(r);
    const gm = r?.candidates?.[0]?.groundingMetadata;
    const searched = !!(gm && ((gm.webSearchQueries || []).length || sources.length));
    return { text: this.textOf(r), sources, raw: r, searched, searchError };
  },
  // image generation / edit. refs = [Blob]
  async image({ prompt, refs = [], aspect = '3:4', size = '2K', model }) {
    model = model || Settings.image;
    if (!model) throw new Error('Scegli un modello immagini in Impostazioni.');
    const inl = [];
    for (const b of refs.slice(0, 14)) { const s = await shrink(b); inl.push({ mime: s.type || 'image/jpeg', data: await blobToB64(s) }); }
    const parts = [{ text: prompt }, ...inl.map(x => ({ inlineData: { mimeType: x.mime, data: x.data } }))];
    const mk = withSize => ({
      contents: [{ role: 'user', parts }],
      generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: Object.assign({ aspectRatio: aspect }, withSize ? { imageSize: size } : {}) },
    });
    let r, err;
    try { r = await this.req(`/models/${model}:generateContent`, mk(true)); }
    catch (e) {
      err = e;
      if (e.status === 400 && /size|imageConfig|image_size/i.test(e.message)) {
        try { r = await this.req(`/models/${model}:generateContent`, mk(false)); err = null; } catch (e2) { err = e2; }
      }
      if (err && (err.status === 400 || err.status === 404)) {
        // newer models may be served only through the Interactions API
        try {
          r = await this.req('/interactions', {
            model, input: [{ type: 'text', text: prompt }, ...inl.map(x => ({ type: 'image', mime_type: x.mime, data: x.data }))],
            response_format: { type: 'image', aspect_ratio: aspect, image_size: size },
          }, { headers: { 'Api-Revision': '2026-05-20' }, tries: 2 });
          err = null;
        } catch (e3) { /* keep the first error */ }
      }
      if (err) throw err;
    }
    const imgs = this.imagesOf(r);
    if (!imgs.length) {
      const why = r?.candidates?.[0]?.finishReason || r?.promptFeedback?.blockReason || '';
      const txt = this.textOf(r);
      throw new Error('Il modello non ha restituito immagini' + (why ? ' (' + why + ')' : '') + (txt ? ': ' + txt.slice(0, 200) : ''));
    }
    return imgs.map(i => b64ToBlob(i.data, i.mime));
  },
};

/* ============ state ============ */
let projects = [];
let P = null; // current project
const urlCache = new Map(); // blobKey -> objectURL
function newProject(place) {
  return { id: uid('p'), name: place, place, extra: '', createdAt: Date.now(), research: null, refs: [], story: null, images: [], videos: [], videoJobs: [], chat: [], genRefs: [], chatAtt: [] };
}
let saveTimer;
function save(now = false) {
  if (!P) return;
  P.updatedAt = Date.now();
  clearTimeout(saveTimer);
  const doit = () => DB.putProject(JSON.parse(JSON.stringify(P))).catch(e => toast('Salvataggio non riuscito: ' + e.message, true));
  if (now) return doit(); saveTimer = setTimeout(doit, 400);
}
async function blobURL(key) {
  if (!key) return '';
  if (urlCache.has(key)) return urlCache.get(key);
  const b = await DB.getBlob(key); if (!b) return '';
  const u = URL.createObjectURL(b); urlCache.set(key, u); return u;
}
/* item = ref or image. Returns a Blob (fetches remote refs and caches them). */
async function itemBlob(it) {
  if (it.blobKey) { const b = await DB.getBlob(it.blobKey); if (b) return b; }
  const url = it.full || it.thumb;
  if (!url) throw new Error('Immagine senza indirizzo');
  let lastErr;
  for (const u of [it.full, it.mid, it.thumb].filter(Boolean)) {
    for (let i = 0; i < 3; i++) {
      try {
        const r = await fetch(u, { mode: 'cors' });
        if (r.status === 429) { await sleep(1500 * (i + 1)); continue; }
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const b = await r.blob();
        if (!/^image\//.test(b.type) && b.size < 1000) throw new Error('non è un\'immagine');
        it.blobKey = uid('b'); await DB.putBlob(it.blobKey, b); save();
        return b;
      } catch (e) { lastErr = e; break; }
    }
  }
  throw new Error('Non riesco a scaricare "' + (it.title || 'immagine') + '" (' + (lastErr ? lastErr.message : '') + ')');
}
async function itemSrc(it) { return it.blobKey ? await blobURL(it.blobKey) : (it.mid || it.thumb || it.full); }
function findItem(id) { return (P.refs.find(r => r.id === id) || P.images.find(i => i.id === id)); }

/* ============ RICERCA ============ */
async function runResearch() {
  const place = $('#placeInput').value.trim(); if (!place) return toast('Scrivi la località', true);
  P.place = place; P.extra = $('#placeExtra').value.trim(); if (P.name !== place && !P.research) P.name = place; save(); renderSide();
  const btn = $('#btnResearch'); btn.disabled = true; btn.textContent = 'Cerco…';
  $('#researchOut').replaceChildren(el('div', { class: 'card' }, el('div', { class: 'spin' }), el('p', { class: 'muted small', style: 'text-align:center', text: 'Gemini sta cercando sul web informazioni su ' + place + '…' })));
  const prompt = `Fai una ricerca approfondita sul web su "${place}" (Sicilia/Italia, se non specificato diversamente) per programmare un reel Instagram di moda concettuale ambientato lì.
${P.extra ? 'Indicazioni: ' + P.extra + '\n' : ''}
Cerca: fatti storici veri e curiosi, luoghi e monumenti riconoscibili (piazze, chiese, castelli, porti, cave, saline, scorci), feste e tradizioni con le date, prodotti e materiali tipici (cibo, artigianato, pietre, tessuti, attrezzi da lavoro), mestieri, leggende, film girati lì, personaggi tipici, cose ironiche o paradossali che si possono trasformare in una gag visiva.
Indica anche gli argomenti da NON usare per l'ironia (tragedie, vittime, persone reali in casi delicati).

Rispondi in italiano SOLO con un oggetto JSON (dentro un blocco \`\`\`json) con questa forma:
{
 "sintesi": "3-4 frasi sul carattere del posto",
 "fatti": [{"titolo": "", "testo": ""}],
 "luoghi": [{"nome": "", "perche": "perché è riconoscibile e cosa si vede", "query_foto": "parole per cercare foto su Wikimedia Commons, es. 'Chiesa Madre Alcamo'"}],
 "tradizioni": [{"nome": "", "quando": "", "testo": ""}],
 "materiali": [{"nome": "", "perche": "legame con il luogo e come diventerebbe un abito"}],
 "gag": ["spunti ironici concreti legati a fatti veri"],
 "da_evitare": [""]
}
Metti 6-10 fatti, 8-12 luoghi, 3-6 tradizioni, 5-8 materiali, 5-8 gag.`;
  try {
    const r = await Gemini.text({ prompt, search: true, system: 'Sei un ricercatore e location scout per un fashion artist. Verifichi i fatti sulle fonti web. Non inventi.' });
    const j = parseJSONloose(r.text);
    const web = { searched: r.searched, error: r.searchError || '', model: Settings.text };
    P.research = j ? Object.assign(j, { fonti: r.sources, at: Date.now(), web }) : { raw: r.text, fonti: r.sources, at: Date.now(), web };
    save(); renderResearch(); renderRefChips();
    toast(r.searched ? 'Ricerca completata con ' + r.sources.length + ' fonti web' : 'Ricerca fatta SENZA web: vedi l\'avviso in alto', !r.searched);
  } catch (e) { toast('Ricerca: ' + e.message, true); renderResearch(); }
  btn.disabled = false; btn.textContent = 'Cerca sul web';
}
function renderResearch() {
  const out = $('#researchOut'); out.replaceChildren();
  const R = P && P.research; if (!R) return;
  if (R.web && !R.web.searched) out.append(el('div', { class: 'card', style: 'border-color:#b5532c;background:#fbeee8' }, el('h2', { text: 'Attenzione: questa ricerca NON ha usato il web' }),
    el('p', { class: 'small', text: 'Il modello ' + (R.web.model || '') + ' ha risposto solo con quello che sapeva già.' + (R.web.error ? ' Motivo dato da Google: ' + R.web.error : ' Google non ha restituito né ricerche né fonti.') }),
    el('p', { class: 'small', text: 'Prova a premere di nuovo "Cerca sul web". Se si ripete, apri Impostazioni e scegli un altro modello di testo (per esempio un Gemini Pro o Flash senza "lite").' }),
    el('button', { class: 'btn pri', text: 'Riprova la ricerca', onclick: runResearch })));
  else if (R.web && R.web.searched) out.append(el('p', { class: 'small muted', text: '✓ Ricerca fatta sul web con ' + (R.fonti || []).length + ' fonti (' + (R.web.model || '') + ').' }));
  if (R.raw) { out.append(el('div', { class: 'card' }, el('h2', { text: 'Risultato' }), el('div', { class: 'pre', text: R.raw }))); }
  if (R.sintesi) out.append(el('div', { class: 'card' }, el('h2', { text: P.place }), el('p', { text: R.sintesi })));
  const list = (title, arr, fn) => (arr && arr.length) ? el('div', { class: 'card' }, el('h2', { text: title }), el('ul', { class: 'facts' }, arr.map(fn))) : null;
  const two = el('div', { class: 'two' });
  two.append(
    el('div', {}, list('Fatti', R.fatti, f => el('li', {}, el('b', { text: (f.titolo || '') + ' ' }), f.testo || (typeof f === 'string' ? f : ''))),
      list('Tradizioni e feste', R.tradizioni, t => el('li', {}, el('b', { text: (t.nome || '') }), t.quando ? el('span', { class: 'muted', text: ' · ' + t.quando + ' ' }) : ' ', t.testo || ''))),
    el('div', {},
      list('Luoghi riconoscibili', R.luoghi, l => el('li', {}, el('b', { text: l.nome || '' }), ' ', l.perche || '', ' ',
        el('button', { class: 'btn sm', onclick: () => { gotoTab('reference'); searchRefs(l.query_foto || (l.nome + ' ' + P.place)); }, text: 'foto ›' }))),
      list('Materiali del luogo (per gli abiti)', R.materiali, m => el('li', {}, el('b', { text: m.nome || m }), m.perche ? ' — ' + m.perche : '')),
      list('Spunti ironici', R.gag, g => el('li', { text: g })),
      list('Da evitare', R.da_evitare, g => el('li', { text: g })))
  );
  out.append(two);
  if (R.fonti && R.fonti.length) out.append(el('div', { class: 'card' }, el('h2', { text: 'Fonti web' }),
    el('ul', { class: 'small' }, R.fonti.map(f => el('li', {}, safeUrl(f.uri) ? el('a', { href: safeUrl(f.uri), target: '_blank', rel: 'noopener', text: f.title }) : f.title)))));
  out.append(el('div', { class: 'row' }, el('button', { class: 'btn pri', text: 'Avanti: cerca le foto dei luoghi ›', onclick: () => { gotoTab('reference'); searchAllPlaces(); } }),
    el('button', { class: 'btn', text: 'Vai allo storytelling ›', onclick: () => gotoTab('story') })));
}

/* ============ REFERENCE ============ */
function stripHtml(h) { const d = new DOMParser().parseFromString(String(h || ''), 'text/html'); return (d.body.textContent || '').trim(); }
async function commonsSearch(q, n = 24) {
  const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6'
    + '&gsrlimit=' + n + '&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap')
    + '&prop=imageinfo&iiprop=url|size|extmetadata|mime&iiurlwidth=1280&iiextmetadatafilter=Artist|LicenseShortName|ImageDescription|DateTimeOriginal';
  let j;
  for (let i = 0; i < 3; i++) { const r = await fetch(u); if (r.status === 429) { await sleep(1500 * (i + 1)); continue; } if (!r.ok) throw new Error('Commons HTTP ' + r.status); j = await r.json(); break; }
  if (!j) throw new Error('Commons occupato, riprova');
  const pages = Object.values((j.query && j.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  return pages.filter(p => p.imageinfo && p.imageinfo[0] && /jpe?g|png|webp|tiff/i.test(p.imageinfo[0].mime || '')).map(p => {
    const ii = p.imageinfo[0], md = ii.extmetadata || {};
    const big = ii.thumburl || ii.url;
    const mid = /\/1280px-/.test(big) ? big.replace('/1280px-', '/500px-') : big;
    return { id: uid('r'), src: 'Wikimedia Commons', query: q, title: p.title.replace(/^File:/, '').replace(/\.[a-z]+$/i, ''), full: big, mid, thumb: mid, original: ii.url,
      page: ii.descriptionurl, author: stripHtml(md.Artist && md.Artist.value), license: md.LicenseShortName && md.LicenseShortName.value,
      desc: stripHtml(md.ImageDescription && md.ImageDescription.value).slice(0, 400), date: stripHtml(md.DateTimeOriginal && md.DateTimeOriginal.value), w: ii.width, h: ii.height, selected: false };
  });
}
async function openverseSearch(q, n = 20) {
  const r = await fetch('https://api.openverse.org/v1/images/?page_size=' + n + '&q=' + encodeURIComponent(q));
  if (!r.ok) throw new Error('Openverse HTTP ' + r.status);
  const j = await r.json();
  return (j.results || []).map(x => ({ id: uid('r'), src: 'Openverse' + (x.source ? ' / ' + x.source : ''), query: q, title: x.title || 'senza titolo', full: x.url, mid: x.thumbnail, thumb: x.thumbnail,
    page: x.foreign_landing_url, author: x.creator, license: (x.license || '').toUpperCase() + ' ' + (x.license_version || ''), w: x.width, h: x.height, selected: false }));
}
let refShowSel = false;
async function searchRefs(q) {
  q = (q || $('#refQuery').value).trim(); if (!q) return;
  $('#refQuery').value = q;
  const srcSel = $('#refSource').value; $('#refStatus').textContent = 'Cerco "' + q + '"…';
  const jobs = [];
  if (srcSel !== 'openverse') jobs.push(commonsSearch(q).catch(e => { toast(e.message, true); return []; }));
  if (srcSel !== 'commons') jobs.push(openverseSearch(q).catch(e => { console.warn(e); return []; }));
  const res = (await Promise.all(jobs)).flat();
  const have = new Set(P.refs.map(r => r.full));
  const fresh = res.filter(r => r.full && !have.has(r.full));
  P.refs.push(...fresh); save();
  $('#refStatus').textContent = fresh.length + ' nuove foto per "' + q + '"';
  refShowSel = false; renderRefs(q);
}
async function searchAllPlaces() {
  const L = (P.research && P.research.luoghi) || [];
  if (!L.length) { toast('Prima fai la ricerca della località', true); return; }
  for (const l of L) { await searchRefs(l.query_foto || (l.nome + ' ' + P.place)); await sleep(400); }
  $('#refStatus').textContent = 'Fatto: ' + P.refs.length + ' foto in collezione. Clicca quelle buone per selezionarle.';
}
function renderRefChips() {
  const c = $('#refChips'); c.replaceChildren();
  const L = (P && P.research && P.research.luoghi) || [];
  if (P) c.append(el('span', { class: 'chip', text: P.place, onclick: () => searchRefs(P.place) }));
  L.forEach(l => c.append(el('span', { class: 'chip', title: l.perche || '', text: l.nome, onclick: () => searchRefs(l.query_foto || (l.nome + ' ' + P.place)) })));
}
let refFilter = null;
async function renderRefs(filterQ) {
  if (filterQ !== undefined) refFilter = filterQ;
  const g = $('#refGrid'); g.replaceChildren();
  let list = P.refs.slice();
  if (refShowSel) list = list.filter(r => r.selected);
  // newest search first, then the rest
  if (refFilter && !refShowSel) list.sort((a, b) => (b.query === refFilter) - (a.query === refFilter));
  $('#nRef').textContent = P.refs.filter(r => r.selected).length;
  if (!list.length) { g.append(el('div', { class: 'empty', text: refShowSel ? 'Nessuna foto selezionata.' : 'Cerca un luogo o trascina le tue foto.' })); return; }
  for (const r of list) {
    const img = el('img', { loading: 'lazy', alt: '', referrerpolicy: 'no-referrer' });
    itemSrc(r).then(s => img.src = s);
    const t = el('div', { class: 'tile' + (r.selected ? ' sel' : ''), title: [r.title, r.author, r.license, r.src].filter(Boolean).join(' · ') },
      img, el('div', { class: 'ck', text: r.selected ? '✓' : '' }), el('div', { class: 'cap', text: r.title }),
      el('div', { class: 'acts' },
        el('button', { title: 'Ingrandisci', text: '🔍', onclick: e => { e.stopPropagation(); openLight(r.id, 'ref'); } }),
        safeUrl(r.page) ? el('button', { title: 'Pagina della foto', text: '↗', onclick: e => { e.stopPropagation(); window.open(safeUrl(r.page), '_blank', 'noopener'); } }) : null));
    t.addEventListener('click', () => { r.selected = !r.selected; t.classList.toggle('sel', r.selected); t.querySelector('.ck').textContent = r.selected ? '✓' : ''; $('#nRef').textContent = P.refs.filter(x => x.selected).length; save(); });
    g.append(t);
  }
}
async function addFiles(files, target = 'ref') {
  const added = [];
  for (const f of files) {
    if (!/^image\//.test(f.type)) continue;
    const k = uid('b'); await DB.putBlob(k, f);
    const it = { id: uid(target === 'ref' ? 'r' : 'g'), src: 'File tuo', title: f.name.replace(/\.[a-z]+$/i, ''), blobKey: k, selected: true, createdAt: Date.now() };
    if (target === 'ref') P.refs.unshift(it); else P.images.unshift(it);
    added.push(it);
  }
  save(); renderRefs(); renderImages(); return added;
}

/* ============ saving files to the PC ============ */
async function pickDir() {
  if (!window.showDirectoryPicker) return null;
  try {
    const prev = await DB.kvGet('dirHandle');
    const h = await window.showDirectoryPicker({ id: 'borghi', mode: 'readwrite', startIn: prev || 'pictures' });
    DB.kvSet('dirHandle', h).catch(() => { });
    return h;
  } catch (e) { if (e.name === 'AbortError') throw e; return null; }
}
async function subdir(h, path) { for (const p of path.split('/').filter(Boolean)) h = await h.getDirectoryHandle(p, { create: true }); return h; }
async function writeFile(root, path, data) {
  const parts = path.split('/'); const name = parts.pop();
  const d = await subdir(root, parts.join('/'));
  const fh = await d.getFileHandle(name, { create: true }); const w = await fh.createWritable();
  await w.write(data); await w.close();
}
/* files = [{path, data: Blob|string}] ; saves to a chosen folder, or zip fallback */
async function saveFiles(files, zipName, { forceZip = false, status } = {}) {
  let root = null;
  if (!forceZip) { try { root = await pickDir(); } catch { return false; } }
  if (root) {
    let i = 0;
    for (const f of files) { i++; if (status) status(`Salvo ${i}/${files.length}…`); try { const d = typeof f.data === 'function' ? await f.data() : f.data; await writeFile(root, fixExt(f.path, d), d); } catch (e) { toast(f.path + ': ' + e.message, true); } }
    toast(files.length + ' file salvati nella cartella "' + root.name + '"'); if (status) status('Salvati in "' + root.name + '"');
    return true;
  }
  const zip = new JSZip(); let i = 0;
  for (const f of files) { i++; if (status) status(`Preparo ZIP ${i}/${files.length}…`); try { const d = typeof f.data === 'function' ? await f.data() : f.data; zip.file(fixExt(f.path, d), d); } catch (e) { toast(f.path + ': ' + e.message, true); } }
  const blob = await zip.generateAsync({ type: 'blob' }); downloadBlob(blob, zipName); if (status) status('ZIP scaricato');
  return true;
}
function fixExt(path, d) { return path.endsWith('.{ext}') ? path.slice(0, -6) + '.' + extFor((d && d.type) || '') : path; }
function refFileEntries(list, folder) {
  return list.map((r, i) => ({ path: `${folder}/R${String(i + 1).padStart(2, '0')}_${safeName(r.title, 50)}.{ext}`, data: async () => itemBlob(r) }));
}
function creditsText(list) {
  return list.map((r, i) => `R${String(i + 1).padStart(2, '0')}  ${r.title}\n     ${[r.author && 'Autore: ' + r.author, r.license && 'Licenza: ' + r.license, r.src].filter(Boolean).join(' · ')}\n     ${r.page || ''}`).join('\n\n');
}
async function downloadSelectedRefs() {
  const sel = P.refs.filter(r => r.selected); if (!sel.length) return toast('Seleziona prima qualche foto', true);
  const base = safeName(P.place);
  const files = refFileEntries(sel, base + '/reference');
  files.push({ path: base + '/reference/crediti-e-fonti.txt', data: creditsText(sel) });
  await saveFiles(files, base + '_reference.zip', { status: s => $('#refStatus').textContent = s });
}

/* ============ STORYTELLING ============ */
function researchBrief() {
  const R = P.research; if (!R) return '(nessuna ricerca: usa quello che sai della località, solo fatti veri)';
  if (R.raw) return R.raw.slice(0, 6000);
  const c = { sintesi: R.sintesi, fatti: R.fatti, luoghi: (R.luoghi || []).map(l => ({ nome: l.nome, perche: l.perche })), tradizioni: R.tradizioni, materiali: R.materiali, gag: R.gag, da_evitare: R.da_evitare };
  return JSON.stringify(c);
}
function selectedRefsList() { return P.refs.filter(r => r.selected); }
async function runStory() {
  const len = +$('#storyLen').value; const brief = $('#storyBrief').value.trim();
  const refs = selectedRefsList();
  const nChars = +$('#storyChars').value || 0, nCapi = +$('#storyCapi').value || 0;
  const btn = $('#btnStory'); btn.disabled = true; btn.textContent = 'Scrivo…';
  $('#storyOut').replaceChildren(el('div', { class: 'card' }, el('div', { class: 'spin' }), el('p', { class: 'muted small', style: 'text-align:center', text: 'Sto scrivendo lo storytelling…' })));
  const refTxt = refs.length ? refs.map((r, i) => `${i + 1}. ${r.title}${r.desc ? ' — ' + r.desc.slice(0, 120) : ''} [ricerca: ${r.query || 'file tuo'}]`).join('\n') : '(nessuna foto selezionata)';
  const shape = len === 7
    ? `Crea 4 GANCI alternativi, ognuno un video autonomo di 7 s (tipo "gancio", durata_s 7). Niente corale.`
    : `Crea UN reel di circa ${len} s: scena 1 = gancio (~7 s), poi 3-5 scene, ultima scena = corale. Le durate sommate fanno ~${len} s. In "ganci_alternativi" proponi anche altri 2 ganci possibili.`;
  const prompt = `Località: ${P.place}
Ricerca sulla località (fatti verificati):
${researchBrief()}

Foto reali selezionate come reference (numerate):
${refTxt}

${brief ? 'Indicazioni del regista: ' + brief + '\n' : ''}${shape}

${nChars ? `Crea ESATTAMENTE ${nChars} personaggi.` : 'Crea da 3 a 5 personaggi.'} ${nCapi ? `Crea ESATTAMENTE ${nCapi} capi` : 'Crea da 4 a 8 capi'} (abiti concettuali di alta moda, ognuno costruito con un materiale diverso del luogo) nell'elenco "capi". I personaggi sono solo PERSONE (volto e corpo): tutti gli abiti stanno nei capi, mai nella descrizione del personaggio. Un personaggio può cambiare capo da una scena all'altra; ogni capo deve comparire in almeno una scena. In ogni scena indica in "capi" gli id dei capi indossati.

Per ogni scena con un luogo riconoscibile scegli in "ref_ids" i numeri delle foto reali da usare (1-3), così l'immagine resta fedele al posto vero.
I prompt immagine e video vanno in INGLESE, descrittivi, senza titoli o etichette. Il prompt immagine descrive un fotogramma fotografico realistico (soggetti, abito con materiali, azione, luogo, luce, inquadratura). Il prompt Midjourney è una frase pulita senza parametri. Il prompt video segue le regole di Happy Wan: shot numerati con i secondi che coprono tutta la durata della scena senza buchi, nella forma "Shot 1 (0.0–3.0 s): ..."; in ogni shot il soggetto chiamato per nome, UNA azione chiara con il tempo per accadere, grandezza dell'inquadratura con UN solo movimento di camera, e alla fine "Sound:" con le sorgenti dei suoni d'ambiente e il momento in cui si sentono. Movimento fisicamente credibile, nessun dialogo, nessuna musica, nessuna scritta. Non usare tag @Image: li aggiunge l'app quando crea la clip.

Rispondi SOLO con JSON:
{
 "titolo": "",
 "concept": "2-3 frasi: l'idea e perché funziona sui social",
 "personaggi": [{"id": "P1", "nome": "", "descrizione": "SOLO la persona: età, volto, capelli, corporatura, atteggiamento (italiano). NESSUN abito qui", "prompt_ritratto": "English full-body casting portrait of this person only (face, hair, build, age, attitude), wearing plain simple black basics, no fashion garment"}],
 "capi": [{"id": "C1", "nome": "", "materiale": "materiale del luogo", "descrizione": "com'è fatto (italiano)", "prompt_capo": "English prompt describing only the garment in detail", "indossato_da": "P1"}],
 "scene": [{"n": 1, "tipo": "gancio|scena|corale", "durata_s": 7, "titolo": "", "luogo": "", "ref_ids": [1], "personaggi": ["P1"], "capi": ["C1"], "abito": "", "azione": "cosa succede, la gag", "camera": "inquadratura e movimento", "luce": "", "audio": "suoni d'ambiente originali", "prompt_immagine": "", "prompt_midjourney": "", "prompt_video": ""}],
 "ganci_alternativi": [{"titolo": "", "fatto": "", "azione": ""}],
 "note_montaggio": ""
}`;
  try {
    const r = await Gemini.text({ prompt, json: true, system: Settings.style, temperature: 1 });
    const j = parseJSONloose(r.text);
    if (!j || !j.scene) throw new Error('Risposta non leggibile, riprova');
    // map ref numbers to ids
    j.scene.forEach(s => { s.id = uid('s'); s.refIds = (s.ref_ids || []).map(n => refs[n - 1] && refs[n - 1].id).filter(Boolean); s.extraRefs = []; s.imageIds = []; });
    (j.personaggi || []).forEach(p => p.imageId = p.imageId || null); j.capi = j.capi || []; j.capi.forEach(c => c.imageId = null);
    // keep character images from the previous story when ids match
    if (P.story && P.story.personaggi) for (const p of j.personaggi || []) { const o = P.story.personaggi.find(x => x.id === p.id && x.imageId); if (o && !p.imageId) p.imageId = o.imageId; }
    j.brief = brief; j.len = len; j.at = Date.now();
    if (P.story) { P.storyHistory = P.storyHistory || []; P.storyHistory.unshift(P.story); P.storyHistory = P.storyHistory.slice(0, 5); }
    P.story = j; save(); renderStory(); toast('Storytelling pronto');
  } catch (e) { toast('Storytelling: ' + e.message, true); renderStory(); }
  btn.disabled = false; btn.textContent = 'Crea storytelling';
}
function sceneTimecodes() {
  let t = 0; return (P.story.scene || []).map(s => { const a = t; t += +s.durata_s || 0; return [a, t]; });
}
const fmtT = s => '0:' + String(Math.round(s)).padStart(2, '0');
function charById(id) { return ((P.story && P.story.personaggi) || []).find(p => p.id === id); }
function sceneRefItems(s) {
  const out = [];
  for (const id of s.refIds || []) { const it = findItem(id); if (it) out.push({ it, role: 'location' }); }
  for (const cid of s.personaggi || []) { const c = charById(cid); if (c && c.imageId) { const it = findItem(c.imageId); if (it) out.push({ it, role: 'char', c }); } }
  for (const cid of s.capi || []) { const c = capoById(cid); if (c && c.imageId) { const it = findItem(c.imageId); if (it && !out.find(x => x.it === it)) out.push({ it, role: 'capo', c }); } }
  for (const id of s.extraRefs || []) { const it = findItem(id); if (it) out.push({ it, role: 'extra' }); }
  return out.slice(0, 14);
}
function scenePrompt(s, items, aspect) {
  const lines = items.map((x, i) => x.role === 'location' ? `Image ${i + 1} is a real photo of ${s.luogo || 'the location'}: keep the architecture, stone, proportions and details faithful to the real place.`
    : x.role === 'char' ? `Image ${i + 1} is the person ${x.c.nome}: take ONLY face, hair, skin, age and build from it${items.some(y => y.role === 'capo') ? '; IGNORE the clothes in that image, the outfit comes from the garment images' : ''}.`
      : x.role === 'capo' ? `Image ${i + 1} is the garment "${x.c.nome}"${x.c.indossato_da ? ' worn by ' + ((charById(x.c.indossato_da) || {}).nome || x.c.indossato_da) : ''}: reproduce this outfit exactly (shape, material, colour).`
      : `Image ${i + 1} is an extra style/subject reference.`);
  return `${s.prompt_immagine || s.azione}\n\n${lines.join('\n')}\nPhotorealistic editorial fashion photograph, ${aspect} frame, real location, natural believable light, no text, no captions, no logos, no watermark.`;
}
function renderStory() {
  const out = $('#storyOut'); out.replaceChildren();
  const S = P && P.story; if (!S) return;
  const tcs = sceneTimecodes();
  out.append(el('div', { class: 'card' },
    el('div', { class: 'row' }, el('h2', { style: 'margin:0', class: 'grow', text: S.titolo || 'Storytelling' }),
      el('button', { class: 'btn sm', title: 'Riscrive i prompt di tutte le scene con le persone e i capi scelti', text: '↻ Aggiorna tutti i prompt', onclick: async e => { e.target.disabled = true; await updateAllPrompts(); e.target.disabled = false; } }),
      el('button', { class: 'btn sm', text: 'Copia tutto il prompt video', onclick: () => copyText(fullVideoPrompt()) }),
      el('button', { class: 'btn sm', text: 'Copia tutti i prompt Midjourney', onclick: () => copyText(allMjPrompts()) }),
      el('button', { class: 'btn sm acc', text: 'Tutte le scene con Midjourney', onclick: mjAllScenes }),
      el('button', { class: 'btn sm pri', text: 'Tutte le scene con Gemini', onclick: genAllScenes }),
      el('button', { class: 'btn sm pri', title: 'Un solo video con tutte le scene (massimo 45 s)', text: '▶ Reel intero con Happy Wan', onclick: reelClip })),
    el('p', { text: S.concept || '' }),
    S.note_montaggio ? el('p', { class: 'small muted', text: 'Montaggio: ' + S.note_montaggio }) : null,
    (P.storyHistory && P.storyHistory.length) ? el('button', { class: 'btn sm', text: '↶ versione precedente', onclick: () => { const prev = P.storyHistory.shift(); P.story = prev; save(); renderStory(); } }) : null));
  // characters and garments
  const entCard = (list, title, hint, kind) => {
    if (!list.length) return;
    const cc = el('div', { class: 'card' }, el('h2', { text: title + ' (' + list.length + ')' }), el('p', { class: 'small muted', text: hint }));
    const grid = el('div', { class: 'three' });
    list.forEach(c => {
      const pk = kind === 'capo' ? 'prompt_capo' : 'prompt_ritratto';
      const label = kind === 'capo' ? 'Capo ' : 'Personaggio ';
      const tailG = kind === 'capo' ? '\nFull-body editorial fashion photograph of this garment worn by a model, photorealistic, plain neutral background, 35mm, no text.' : '\nFull-body casting portrait of the person only, wearing plain simple black t-shirt and black trousers, no fashion garment, no accessories, photorealistic, plain neutral background, 35mm, no text.';
      const tailM = kind === 'capo' ? ', full-body editorial fashion photograph of the garment worn by a model, plain neutral background' : ', full-body casting portrait, wearing plain simple black t-shirt and black trousers, plain neutral background';
      const th = el('div', { class: 'thumbs' });
      const paint = () => {
        th.replaceChildren();
        if (c.imageId && findItem(c.imageId)) {
          const it = findItem(c.imageId); const img = el('img'); itemSrc(it).then(u => img.src = u);
          th.append(el('div', { class: 't', onclick: () => openLight(it.id) }, img, el('button', { class: 'rm', text: '✕', onclick: e => { e.stopPropagation(); c.imageId = null; save(); paint(); } })));
        }
        th.append(el('button', { class: 'add', title: 'Scegli un\'immagine', text: '+', onclick: () => pickImages('Immagine per ' + c.nome, ids => { c.imageId = ids[0]; save(); paint(); }, true) }));
      };
      paint();
      const run = async (e, fn) => { e.target.disabled = true; const ims = await fn(); if (ims && ims[0] && !c.imageId) { c.imageId = ims[0].id; save(); paint(); } e.target.disabled = false; };
      grid.append(el('div', { class: 'scene' },
        el('div', { class: 'scene-h' }, el('b', { text: c.nome || c.id }), kind === 'capo' && c.materiale ? el('span', { class: 'badge', text: c.materiale }) : null, kind === 'capo' && c.indossato_da ? el('span', { class: 'muted small', text: 'per ' + ((charById(c.indossato_da) || {}).nome || c.indossato_da) }) : null),
        el('textarea', { value: c.descrizione || '', oninput: e => { c.descrizione = e.target.value; save(); } }),
        el('div', { class: 'small muted', style: 'margin:6px 0 2px', text: 'Prompt (EN)' }),
        el('textarea', { value: c[pk] || '', oninput: e => { c[pk] = e.target.value; save(); } }),
        el('div', { class: 'row', style: 'margin-top:8px' }, th,
          el('button', { class: 'btn sm acc', text: 'Midjourney', title: 'Genera con Midjourney (prompt + il tuo suffisso)', onclick: e => run(e, () => mjGenerate({ prompt: (c[pk] || c.descrizione) + tailM, title: label + c.nome })) }),
          el('button', { class: 'btn sm', text: 'Gemini', onclick: e => run(e, () => generate({ prompt: (c[pk] || c.descrizione) + tailG, refIds: [], count: 2, aspect: '3:4', title: label + c.nome })) }),
          el('button', { class: 'btn sm', text: '✕', title: 'Elimina', onclick: () => { if (!confirm('Eliminare ' + c.nome + '?')) return; list.splice(list.indexOf(c), 1); save(); renderStory(); } }))));
    });
    cc.append(grid);
    cc.append(el('div', { class: 'row', style: 'margin-top:10px' },
      el('button', { class: 'btn sm', text: '+ Aggiungi ' + (kind === 'capo' ? 'capo' : 'personaggio'), onclick: () => addEntity(kind) }),
      el('button', { class: 'btn sm acc', text: 'Tutti con Midjourney', onclick: async () => { if (!MJ.need()) return; const todo = list.filter(c => !c.imageId); if (!todo.length) return toast('Hanno già tutti un\'immagine'); if (!confirm('Mando a Midjourney ' + todo.length + ' prompt, uno alla volta. Procedo?')) return; await Promise.all(todo.map(async c => { const pk = kind === 'capo' ? 'prompt_capo' : 'prompt_ritratto'; const ims = await mjGenerate({ prompt: (c[pk] || c.descrizione) + (kind === 'capo' ? ', full-body editorial fashion photograph of the garment worn by a model, plain neutral background' : ', full-body casting portrait, wearing plain simple black t-shirt and black trousers, plain neutral background'), title: (kind === 'capo' ? 'Capo ' : 'Personaggio ') + c.nome }); if (ims && ims[0] && !c.imageId) { c.imageId = ims[0].id; save(); } })); renderStory(); } })));
    out.append(cc);
  };
  S.personaggi = S.personaggi || []; S.capi = S.capi || [];
  entCard(S.personaggi, 'Personaggi', 'Solo la persona: volto, capelli, corpo. Il ritratto è in abiti neutri, così non entra in contrasto con i capi. Viene passato come reference in tutte le sue scene.', 'pers');
  entCard(S.capi, 'Capi', 'Gli abiti: è da qui che la scena prende il vestito. L\'immagine del capo viene passata come reference nelle scene dove lo scegli.', 'capo');
  if (!S.personaggi.length || !S.capi.length) out.append(el('div', { class: 'row', style: 'margin-bottom:14px' }, !S.personaggi.length ? el('button', { class: 'btn sm', text: '+ Aggiungi personaggio', onclick: () => addEntity('pers') }) : null, !S.capi.length ? el('button', { class: 'btn sm pri', title: 'Crea l\'elenco dei capi per questa storia senza rifarla', text: 'Separa persone e capi per questa storia', onclick: e => createCapi(e.target) }) : null, !S.capi.length ? el('button', { class: 'btn sm', text: '+ Aggiungi un capo', onclick: () => addEntity('capo') }) : null));
  // scenes
  (S.scene || []).forEach((s, i) => out.append(sceneCard(s, i, tcs[i])));
  if (S.ganci_alternativi && S.ganci_alternativi.length) out.append(el('div', { class: 'card' }, el('h2', { text: 'Ganci alternativi' }),
    el('ul', {}, S.ganci_alternativi.map(g => el('li', {}, el('b', { text: (g.titolo || '') + ' ' }), (g.fatto ? '(' + g.fatto + ') ' : ''), g.azione || '')))));
}
async function createCapi(btn) {
  const S = P.story; const n = +$('#storyCapi').value || Math.max(4, (S.personaggi || []).length + 2);
  if (btn) { btn.disabled = true; btn.textContent = 'Creo i capi…'; }
  try {
    const r = await Gemini.text({ json: true, system: Settings.style, temperature: 1, prompt: `Località: ${P.place}\nRicerca: ${researchBrief()}\nStoria: ${JSON.stringify({ concept: S.concept, personaggi: (S.personaggi || []).map(p => ({ id: p.id, nome: p.nome, descrizione: p.descrizione })), scene: (S.scene || []).map(x => ({ n: x.n, luogo: x.luogo, azione: x.azione, abito: x.abito, personaggi: x.personaggi })) })}\n\nCrea ESATTAMENTE ${n} capi (abiti concettuali di alta moda, ognuno costruito con un materiale diverso del luogo). Parti dagli abiti già descritti nei personaggi e nelle scene (ogni abito descritto dentro un personaggio diventa un capo "indossato_da" quel personaggio), poi aggiungine di nuovi. Per ogni scena indica quali capi si indossano. Riscrivi anche i personaggi come sole PERSONE: descrizione con età, volto, capelli, corporatura, atteggiamento, senza alcun abito.\nRispondi SOLO con JSON: {"personaggi":[{"id":"P1","descrizione":"solo la persona (italiano)","prompt_ritratto":"English full-body casting portrait of the person only, plain black basics"}],"capi":[{"id":"C1","nome":"","materiale":"","descrizione":"(italiano)","prompt_capo":"English prompt describing only the garment in detail","indossato_da":"id personaggio"}],"scene":[{"n":1,"capi":["C1"]}]}` });
    const j = parseJSONloose(r.text); if (!j || !j.capi) throw new Error('risposta non leggibile');
    j.capi.forEach((c, i) => { c.id = c.id || 'C' + (i + 1); c.imageId = null; }); S.capi = j.capi;
    for (const x of j.scene || []) { const sc = (S.scene || []).find(y => y.n === x.n); if (sc) sc.capi = (x.capi || []).filter(id => S.capi.find(c => c.id === id)); }
    for (const p of j.personaggi || []) { const o = (S.personaggi || []).find(y => y.id === p.id); if (o) { if (p.descrizione) o.descrizione = p.descrizione; if (p.prompt_ritratto) o.prompt_ritratto = p.prompt_ritratto; } }
    save(); renderStory(); toast(S.capi.length + ' capi creati. Aggiorno i prompt delle scene…');
    await updateAllPrompts();
  } catch (e) { toast('Capi: ' + e.message, true); if (btn) { btn.disabled = false; btn.textContent = 'Separa persone e capi per questa storia'; } }
}
async function addEntity(kind) {
  const note = prompt(kind === 'capo' ? 'Che capo vuoi aggiungere? (es. "cappotto di reti da pesca per un uomo"; vuoto = proponi tu)' : 'Che personaggio vuoi aggiungere? (es. "un pescatore anziano elegante"; vuoto = proponi tu)', '');
  if (note === null) return;
  const S = P.story; const list = kind === 'capo' ? (S.capi = S.capi || []) : (S.personaggi = S.personaggi || []);
  const pre = kind === 'capo' ? 'C' : 'P'; let n = list.length + 1; while (list.find(x => x.id === pre + n)) n++;
  toast('Aggiungo…');
  try {
    const shape = kind === 'capo' ? '{"nome":"","materiale":"","descrizione":"(italiano)","prompt_capo":"English prompt describing only the garment in detail","indossato_da":"id personaggio o vuoto"}' : '{"nome":"","descrizione":"solo la persona: età, volto, capelli, corporatura (italiano), nessun abito","prompt_ritratto":"English full-body casting portrait of the person only, plain black basics"}';
    const r = await Gemini.text({ json: true, system: Settings.style, temperature: 1, prompt: `Località: ${P.place}\nRicerca: ${researchBrief()}\nGià presenti: ${JSON.stringify({ personaggi: (S.personaggi || []).map(p => ({ id: p.id, nome: p.nome, descrizione: p.descrizione })), capi: (S.capi || []).map(c => ({ id: c.id, nome: c.nome, materiale: c.materiale })) })}\n\nAggiungi UN nuovo ${kind === 'capo' ? 'capo (abito concettuale di alta moda fatto con un materiale del luogo, diverso da quelli presenti)' : 'personaggio (diverso da quelli presenti)'}. ${note ? 'Richiesta: ' + note : ''}\nRispondi SOLO con JSON: ${shape}` });
    const j = parseJSONloose(r.text); if (!j) throw new Error('risposta non leggibile');
    j.id = pre + n; j.imageId = null; list.push(j); save(); renderStory();
  } catch (e) { toast(e.message, true); }
}
const sceneTA = new WeakMap(); const promptTimers = new WeakMap();
function schedulePromptUpdate(s) { clearTimeout(promptTimers.get(s)); const ui = sceneTA.get(s); if (ui && ui._status) ui._status.textContent = 'Tra poco aggiorno i prompt con questa scelta…'; promptTimers.set(s, setTimeout(() => updateScenePrompts(s), 1500)); }
/* rewrite the prompts of a scene so they describe exactly the selected people and garments */
async function updateScenePrompts(s) {
  const ui = sceneTA.get(s) || {}; const say = t => { if (ui._status) ui._status.textContent = t; };
  const chars = (s.personaggi || []).map(charById).filter(Boolean), capi = (s.capi || []).map(capoById).filter(Boolean);
  say('Aggiorno i prompt della scena…');
  try {
    const r = await Gemini.text({ json: true, system: Settings.style, temperature: 0.7, prompt: `Località: ${P.place}
Scena ${s.n} (${s.tipo}) — luogo: ${s.luogo}. Azione: ${s.azione}. Abito attuale: ${s.abito || ''}. Camera: ${s.camera || ''}. Luce: ${s.luce || ''}.
Prompt attuali:
- immagine: ${s.prompt_immagine || ''}
- midjourney: ${s.prompt_midjourney || ''}
- video: ${s.prompt_video || ''}

ORA in questa scena ci sono SOLO queste persone: ${chars.length ? JSON.stringify(chars.map(c => ({ nome: c.nome, descrizione: c.descrizione }))) : '(nessuna scelta: lascia le persone come sono)'}
e indossano SOLO questi capi: ${capi.length ? JSON.stringify(capi.map(c => ({ nome: c.nome, materiale: c.materiale, descrizione: c.descrizione, per: (charById(c.indossato_da) || {}).nome || '' }))) : '(nessun capo scelto: lascia l\'abito attuale della scena)'}
${capi.length ? 'Il capo scelto è L\'UNICO abito della scena: sostituisce qualsiasi abito citato nei prompt attuali o nella descrizione della persona. Della persona tieni solo volto, corpo, età, capelli. Descrivi il capo in modo esplicito e dettagliato (forma, materiale, colore) in tutti e tre i prompt. Se i capi sono meno delle persone, assegnali in modo sensato e vesti le altre con abiti neutri scuri.' : ''}

Il prompt video resta a shot numerati con i secondi ("Shot 1 (0.0–3.0 s): ...", soggetto per nome, una azione, un movimento di camera, "Sound:" con i suoni d'ambiente), senza tag @Image. Riscrivi i tre prompt (in inglese, puliti, senza etichette né parametri) e il campo abito (in italiano) in modo che descrivano esattamente queste persone e questi capi, tenendo uguali luogo, azione, inquadratura e luce. Togli ogni riferimento a persone o abiti non scelti.
Rispondi SOLO con JSON: {"abito":"","prompt_immagine":"","prompt_midjourney":"","prompt_video":""}` });
    const j = parseJSONloose(r.text); if (!j) throw new Error('risposta non leggibile');
    for (const k of ['abito', 'prompt_immagine', 'prompt_midjourney', 'prompt_video']) if (j[k]) { s[k] = j[k]; if (ui[k]) { ui[k].value = j[k]; ui[k].classList.add('flash'); setTimeout(() => ui[k].classList.remove('flash'), 4000); } }
    save(); say('✓ Prompt aggiornati alle ' + new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) + ' con: ' + ([...chars.map(c => c.nome), ...capi.map(c => c.nome)].join(' · ') || 'nessuna scelta')); return true;
  } catch (e) { say('✗ Non sono riuscito ad aggiornare i prompt: ' + e.message); toast('Scena ' + s.n + ': prompt non aggiornati (' + e.message + ')', true); return false; }
}
async function updateAllPrompts() {
  const sc = (P.story && P.story.scene) || []; let ok = 0;
  for (const s of sc) if (await updateScenePrompts(s)) ok++;
  toast('Prompt aggiornati in ' + ok + ' scene su ' + sc.length);
}
function capoById(id) { return ((P.story && P.story.capi) || []).find(c => c.id === id); }
function sceneCard(s, i, tc) {
  const tas = {}; sceneTA.set(s, tas);
  const f = (label, key, rows = 2) => [el('label', { text: label }), tas[key] = el('textarea', { rows, value: s[key] || '', oninput: e => { s[key] = e.target.value; save(); } })];
  const refsBox = el('div', { class: 'thumbs' }); const imgsBox = el('div', { class: 'thumbs' });
  const castBox = el('div', { class: 'thumbs' }), capiBox = el('div', { class: 'thumbs' }); const statusEl = el('span', { class: 'small muted' }); tas._status = statusEl;
  const entTile = (c, onRm) => {
    const it = c.imageId && findItem(c.imageId); const img = el('img'); if (it) itemSrc(it).then(u => img.src = u);
    return el('div', { class: 't ent', title: c.nome + (c.materiale ? ' · ' + c.materiale : ''), onclick: () => it && openLight(it.id) }, it ? img : el('div', { class: 'ph', text: '?' }), el('div', { class: 'nm', text: c.nome || '' }), el('button', { class: 'rm', text: '✕', onclick: e => { e.stopPropagation(); onRm(); } }));
  };
  const changed = () => { save(); paintCast(); paintRefs(); schedulePromptUpdate(s); };
  const paintCast = () => {
    castBox.replaceChildren(); capiBox.replaceChildren();
    for (const id of s.personaggi || []) { const c = charById(id); if (c) castBox.append(entTile(c, () => { s.personaggi = s.personaggi.filter(x => x !== id); changed(); })); }
    castBox.append(el('button', { class: 'add', title: 'Scegli chi c\'è in questa scena', text: '+', onclick: () => pickEntities('pers', s.personaggi || [], ids => { s.personaggi = ids; changed(); }) }));
    for (const id of s.capi || []) { const c = capoById(id); if (c) capiBox.append(entTile(c, () => { s.capi = s.capi.filter(x => x !== id); changed(); })); }
    capiBox.append(el('button', { class: 'add', title: 'Scegli il capo indossato in questa scena', text: '+', onclick: () => pickEntities('capo', s.capi || [], ids => { s.capi = ids; changed(); }) }));
  };
  paintCast();
  const paintRefs = () => {
    refsBox.replaceChildren();
    for (const x of sceneRefItems(s)) {
      if (x.role === 'char' || x.role === 'capo') continue;
      const img = el('img'); itemSrc(x.it).then(u => img.src = u);
      refsBox.append(el('div', { class: 't', title: x.role === 'char' ? 'Personaggio ' + x.c.nome : x.role === 'capo' ? 'Capo ' + x.c.nome : x.it.title, onclick: () => openLight(x.it.id) }, img,
        (x.role !== 'char' && x.role !== 'capo') ? el('button', { class: 'rm', text: '✕', onclick: e => { e.stopPropagation(); s.refIds = (s.refIds || []).filter(k => k !== x.it.id); s.extraRefs = (s.extraRefs || []).filter(k => k !== x.it.id); save(); paintRefs(); } }) : null));
    }
    refsBox.append(el('button', { class: 'add', title: 'Aggiungi reference', text: '+', onclick: () => pickImages('Reference per la scena ' + s.n, ids => { for (const id of ids) { const it = findItem(id); if (it && P.refs.includes(it)) (s.refIds = s.refIds || []).push(id); else (s.extraRefs = s.extraRefs || []).push(id); } save(); paintRefs(); }) }));
  };
  const paintImgs = () => {
    imgsBox.replaceChildren();
    for (const id of s.imageIds || []) { const it = findItem(id); if (!it) continue; const img = el('img'); itemSrc(it).then(u => img.src = u); imgsBox.append(el('div', { class: 't', onclick: () => openLight(id) }, img)); }
  };
  s._paint = () => { paintRefs(); paintImgs(); };
  paintRefs(); paintImgs();
  const tipo = (s.tipo || 'scena').toLowerCase();
  return el('div', { class: 'scene' },
    el('div', { class: 'scene-h' }, el('span', { class: 'badge ' + tipo, text: tipo }), el('b', { text: (s.n || i + 1) + '. ' + (s.titolo || s.luogo || '') }),
      el('span', { class: 'muted small', text: tc ? `${fmtT(tc[0])}–${fmtT(tc[1])} · ${s.durata_s || '?'} s` : '' }), el('span', { class: 'grow' }),
      el('button', { class: 'btn sm', text: 'Copia MJ', onclick: () => copyText((s.prompt_midjourney || '') + ' ' + Settings.mj) }),
      el('button', { class: 'btn sm', text: 'Copia video', onclick: () => copyText(s.prompt_video || '') }),
      el('button', { class: 'btn sm', title: 'Riscrive i prompt con le persone e i capi scelti qui sotto', text: '↻ Aggiorna prompt', onclick: async e => { e.target.disabled = true; clearTimeout(promptTimers.get(s)); await updateScenePrompts(s); e.target.disabled = false; } }),
      el('button', { class: 'btn sm', text: 'Rifai scena', onclick: () => redoScene(s) }),
      el('button', { class: 'btn sm acc', title: 'Genera con Midjourney dal prompt Midjourney della scena', text: 'Midjourney', onclick: e => mjScene(s, e.target, false) }),
      el('button', { class: 'btn sm acc', title: 'Midjourney modifica la foto vera del luogo (prima reference della scena)', text: 'MJ su foto vera', onclick: e => mjScene(s, e.target, true) }),
      el('button', { class: 'btn sm', title: 'Nano Banana adatta le immagini Midjourney di questa scena: persona, capo e luogo vero', text: 'Adatta MJ (persona + luogo)', onclick: e => adaptSceneImages(s, e.target) }),
      el('button', { class: 'btn sm pri', title: 'Genera con Gemini usando foto vere e personaggi come reference', text: 'Genera (Gemini)', onclick: e => genScene(s, e.target) }),
      el('button', { class: 'btn sm pri', title: 'Crea la clip animata di questa scena con Happy Wan', text: '▶ Clip Happy Wan', onclick: () => sceneClip(s) })),
    el('div', { class: 'fields' },
      ...f('Luogo', 'luogo', 1), ...f('Azione / gag', 'azione'), ...f('Abito', 'abito'), ...f('Camera', 'camera', 1), ...f('Luce · audio', 'luce', 1),
      el('label', { text: 'Chi c\'è' }), castBox,
      el('label', { text: 'Capo indossato' }), capiBox,
      el('label', {}), statusEl,
      el('label', { text: 'Reference' }), refsBox,
      ...f('Prompt immagine', 'prompt_immagine', 3), ...f('Prompt Midjourney', 'prompt_midjourney', 2), ...f('Prompt video', 'prompt_video', 3),
      el('label', { text: 'Durata (s)' }), el('input', { type: 'number', value: s.durata_s || 5, style: 'width:90px', onchange: e => { s.durata_s = +e.target.value; save(); renderStory(); } }),
      el('label', { text: 'Immagini' }), imgsBox));
}
async function redoScene(s) {
  const note = prompt('Cosa vuoi cambiare in questa scena? (lascia vuoto per una nuova idea)', '');
  if (note === null) return;
  toast('Riscrivo la scena…');
  try {
    const r = await Gemini.text({
      json: true, system: Settings.style, temperature: 1,
      prompt: `Località: ${P.place}\nRicerca: ${researchBrief()}\nStoria attuale: ${JSON.stringify({ concept: P.story.concept, personaggi: P.story.personaggi, scene: P.story.scene.map(x => ({ n: x.n, tipo: x.tipo, luogo: x.luogo, azione: x.azione })) })}\n\nRiscrivi la scena ${s.n} (${s.tipo}). ${note ? 'Indicazioni: ' + note : 'Proponi un\'idea diversa e più forte.'}\nRispondi SOLO con il JSON della scena, stessi campi: {"n","tipo","durata_s","titolo","luogo","personaggi","abito","azione","camera","luce","audio","prompt_immagine","prompt_midjourney","prompt_video"} (prompt in inglese).`
    });
    const j = parseJSONloose(r.text); if (!j) throw new Error('risposta non leggibile');
    delete j.ref_ids; delete j.id; const keepN = s.n, keepT = s.tipo; Object.assign(s, j); s.n = keepN; if (keepT) s.tipo = keepT; save(); renderStory(); toast('Scena aggiornata');
  } catch (e) { toast('Scena: ' + e.message, true); }
}
async function genScene(s, btn, count = 2) {
  if (btn) btn.disabled = true;
  const aspect = $('#genAspect').value || '3:4';
  const items = sceneRefItems(s);
  const ims = await generate({ prompt: scenePrompt(s, items, aspect), refIds: items.map(x => x.it.id), count, aspect, title: `Scena ${s.n} · ${s.titolo || s.luogo || ''}`, sceneN: s.n });
  if (ims) { s.imageIds = [...(s.imageIds || []), ...ims.map(x => x.id)]; save(); s._paint && s._paint(); }
  if (btn) btn.disabled = false;
}
async function genAllScenes() {
  const sc = (P.story && P.story.scene) || []; if (!sc.length) return;
  if (!confirm(`Genero 2 immagini per ognuna delle ${sc.length} scene (${sc.length * 2} immagini, a pagamento sul tuo account Google). Procedo?`)) return;
  const queue = sc.slice(); const run = async () => { while (queue.length) await genScene(queue.shift(), null); };
  await Promise.all([run(), run()]); toast('Scene generate');
}
function fullVideoPrompt(withRefs) {
  const S = P.story; const tcs = sceneTimecodes();
  const refs = []; const idx = id => { let i = refs.indexOf(id); if (i < 0) { refs.push(id); i = refs.length - 1; } return i + 1; };
  const charLines = (S.personaggi || []).map(c => c.imageId ? `@Image${idx(c.imageId)}: ${c.nome} — ${c.descrizione}` : `${c.nome} — ${c.descrizione}`);
  const shots = (S.scene || []).map((s, i) => {
    const locs = (s.refIds || []).map(id => '@Image' + idx(id)).join(', ');
    return `[${fmtT(tcs[i][0])}-${fmtT(tcs[i][1])}] ${s.prompt_video || s.azione}${locs ? ` (location: ${locs})` : ''}`;
  });
  const refList = refs.map((id, i) => { const it = findItem(id); return `@Image${i + 1} = ${it ? it.title : id}`; });
  const text = `${S.titolo || P.place} — vertical 9:16, ${tcs.length ? tcs[tcs.length - 1][1] : ''} s, realistic motion, original ambient sound only, no music, no dialogue, no on-screen text.\n\nCharacters:\n${charLines.join('\n')}\n\nShots:\n${shots.join('\n')}\n\nReferences (upload in this order):\n${refList.join('\n')}`;
  return withRefs ? { text, refs } : text;
}
function allMjPrompts() { return ((P.story && P.story.scene) || []).map(s => `${s.n}. ${s.prompt_midjourney || ''} ${Settings.mj}`.trim()).join('\n\n'); }

/* ============ IMMAGINI ============ */
let pending = [];
async function generate({ prompt, refIds = [], count = 1, aspect, size, title, sceneN, parentId }) {
  aspect = aspect || $('#genAspect').value; size = size || $('#genSize').value;
  const job = { id: uid('j'), title: title || prompt.slice(0, 40), n: count }; pending.push(job); renderImages();
  try {
    const blobs = []; for (const id of refIds) { const it = findItem(id); if (it) blobs.push(await itemBlob(it)); }
    const calls = Array.from({ length: count }, () => Gemini.image({ prompt, refs: blobs, aspect, size }).catch(e => e));
    const res = await Promise.all(calls);
    const made = []; let lastErr;
    for (const r of res) {
      if (r instanceof Error) { lastErr = r; continue; }
      for (const b of r) {
        const k = uid('b'); await DB.putBlob(k, b);
        const it = { id: uid('g'), blobKey: k, title: title || 'Immagine', prompt, refs: refIds.slice(), aspect, size, model: Settings.image, sceneN, parentId, createdAt: Date.now(), selected: false };
        P.images.unshift(it); made.push(it);
      }
    }
    if (!made.length && lastErr) throw lastErr;
    if (lastErr) toast('Alcune immagini non sono riuscite: ' + lastErr.message, true);
    save(); return made;
  } catch (e) { toast('Immagini: ' + e.message, true); return null; }
  finally { pending = pending.filter(j => j !== job); renderImages(); }
}
function renderGenRefs() {
  const b = $('#genRefs'); b.replaceChildren();
  P.genRefs = (P.genRefs || []).filter(id => findItem(id));
  P.genRefs.forEach((id, i) => {
    const it = findItem(id); const img = el('img'); itemSrc(it).then(u => img.src = u);
    b.append(el('div', { class: 't', title: 'Image ' + (i + 1) + ': ' + (it.title || '') }, img, el('button', { class: 'rm', text: '✕', onclick: () => { P.genRefs.splice(i, 1); save(); renderGenRefs(); } })));
  });
  b.append(el('button', { class: 'add', text: '+', title: 'Aggiungi reference', onclick: () => pickImages('Reference per la generazione', ids => { P.genRefs.push(...ids); save(); renderGenRefs(); }) }));
}
function renderImages() {
  if (!P) return;
  const g = $('#imgGrid'); g.replaceChildren();
  $('#nImg').textContent = P.images.length;
  for (const j of pending) for (let i = 0; i < j.n; i++) g.append(el('div', { class: 'tile loading' }, el('div', {}, el('div', { class: 'spin' }), j.title)));
  if (!P.images.length && !pending.length) { g.append(el('div', { class: 'empty', text: 'Le immagini generate compaiono qui.' })); return; }
  for (const it of P.images) {
    const img = el('img', { loading: 'lazy', alt: '' }); itemSrc(it).then(u => img.src = u);
    const t = el('div', { class: 'tile' + (it.selected ? ' sel' : '') }, img, el('div', { class: 'ck', text: it.selected ? '✓' : '' }), el('div', { class: 'cap', text: it.title || '' }),
      el('div', { class: 'acts' }, el('button', { text: '☐', title: 'Seleziona', onclick: e => { e.stopPropagation(); it.selected = !it.selected; t.classList.toggle('sel', it.selected); t.querySelector('.ck').textContent = it.selected ? '✓' : ''; save(); } }),
        el('button', { text: '⤓', title: 'Scarica', onclick: async e => { e.stopPropagation(); downloadBlob(await itemBlob(it), imgFileName(it)); } })));
    t.addEventListener('click', () => openLight(it.id));
    g.append(t);
  }
}
function imgFileName(it, i) {
  const n = i != null ? 'G' + String(i + 1).padStart(2, '0') + '_' : '';
  const blobType = 'png';
  return `${n}${it.sceneN ? 'scena' + it.sceneN + '_' : ''}${safeName(it.title, 40)}_${it.id.slice(-5)}.${blobType}`;
}
async function downloadSelectedImages() {
  let sel = P.images.filter(i => i.selected); if (!sel.length) { if (!confirm('Nessuna selezionata: scarico tutte le immagini?')) return; sel = P.images; }
  const base = safeName(P.place);
  const files = sel.map((it, i) => ({ path: `${base}/immagini/${imgFileName(it, i).replace(/\.png$/, '.{ext}')}`, data: () => itemBlob(it) }));
  files.push({ path: `${base}/immagini/prompt-immagini.txt`, data: sel.map((it, i) => `${imgFileName(it, i)}\n${it.prompt || ''}\n`).join('\n') });
  await saveFiles(files, base + '_immagini.zip');
}

/* ============ picker & lightbox ============ */
let pkCb = null, pkSingle = false, pkSel = new Set(), pkFilter = 'all';
let pkMode = 'img', pkEnt = null;
function pickEntities(kind, current, cb) {
  const list = (kind === 'capo' ? P.story.capi : P.story.personaggi) || [];
  if (!list.length) return toast(kind === 'capo' ? 'Non ci sono ancora capi: creane uno con "+ Aggiungi capo" sopra le scene.' : 'Non ci sono personaggi: aggiungine uno sopra le scene.', true);
  pkMode = 'ent'; pkEnt = list; pkCb = cb; pkSingle = false; pkSel = new Set(current.filter(id => list.find(x => x.id === id)));
  $('#pkGrid').style.display = ''; $('#pkTitle').textContent = kind === 'capo' ? 'Quale capo si indossa in questa scena?' : 'Chi c\'è in questa scena?'; $('#pkChips').style.display = 'none'; $('#mPicker').classList.add('on');
  const g = $('#pkGrid'); g.replaceChildren();
  for (const c of list) {
    const it = c.imageId && findItem(c.imageId); const img = el('img'); if (it) itemSrc(it).then(u => img.src = u);
    const t = el('div', { class: 'tile' + (pkSel.has(c.id) ? ' sel' : ''), title: c.descrizione || '' }, it ? img : el('div', { style: 'display:grid;place-items:center;height:100%;color:#7a766d;padding:10px;text-align:center', text: 'senza immagine' }), el('div', { class: 'ck', text: pkSel.has(c.id) ? '✓' : '' }), el('div', { class: 'cap', text: (c.nome || '') + (c.materiale ? ' · ' + c.materiale : '') }));
    t.addEventListener('click', () => { pkSel.has(c.id) ? pkSel.delete(c.id) : pkSel.add(c.id); t.classList.toggle('sel'); t.querySelector('.ck').textContent = pkSel.has(c.id) ? '✓' : ''; });
    g.append(t);
  }
}
function pickImages(title, cb, single = false, preselected = []) {
  pkMode = 'img'; $('#pkChips').style.display = '';
  pkCb = cb; pkSingle = single; pkSel = new Set(preselected); $('#pkGrid').style.display = ''; $('#pkTitle').textContent = title; $('#mPicker').classList.add('on'); renderPicker();
}
function renderPicker() {
  const g = $('#pkGrid'); g.replaceChildren();
  $$('[data-pk]').forEach(c => c.classList.toggle('on', c.dataset.pk === pkFilter));
  let items = [];
  if (pkFilter !== 'gen') items.push(...P.refs.filter(r => r.selected || r.blobKey));
  if (pkFilter !== 'ref') items.push(...P.images);
  if (!items.length) g.append(el('div', { class: 'empty', text: 'Nessuna immagine: seleziona delle reference o genera qualcosa.' }));
  for (const it of items) {
    const img = el('img', { loading: 'lazy', referrerpolicy: 'no-referrer' }); itemSrc(it).then(u => img.src = u);
    const t = el('div', { class: 'tile' + (pkSel.has(it.id) ? ' sel' : '') }, img, el('div', { class: 'ck', text: pkSel.has(it.id) ? '✓' : '' }), el('div', { class: 'cap', text: it.title || '' }));
    t.addEventListener('click', () => {
      if (pkSingle) { pkSel = new Set([it.id]); closeModal('mPicker'); pkCb && pkCb([...pkSel]); return; }
      pkSel.has(it.id) ? pkSel.delete(it.id) : pkSel.add(it.id); t.classList.toggle('sel'); t.querySelector('.ck').textContent = pkSel.has(it.id) ? '✓' : '';
    });
    g.append(t);
  }
}
let lbId = null, lbList = [], lbRefs = [];
function renderLbRefs() {
  const b = $('#lbRefs'); b.replaceChildren();
  lbRefs = lbRefs.filter(id => findItem(id));
  lbRefs.forEach((id, i) => { const it = findItem(id); const img = el('img'); itemSrc(it).then(u => img.src = u); b.append(el('div', { class: 't', title: it.title || '' }, img, el('button', { class: 'rm', text: '✕', onclick: () => { lbRefs.splice(i, 1); renderLbRefs(); } }))); });
  b.append(el('button', { class: 'add', text: '+', title: 'Aggiungi foto vere o altre immagini come reference', onclick: () => { const keep = lbId; pickImages('Reference per la modifica', ids => { lbRefs.push(...ids.filter(x => x !== keep && !lbRefs.includes(x))); renderLbRefs(); }); } }));
}
async function openLight(id) {
  const it = findItem(id); if (!it) return;
  if (lbId !== id) { const sc = sceneOf(it); lbRefs = [...new Set([...(sc ? sceneRefItems(sc).map(x => x.it.id) : []), ...(it.refs || [])])].filter(r => r !== id && findItem(r)).slice(0, 10); }
  lbId = id; renderLbRefs(); lbList = P.refs.includes(it) ? P.refs.filter(r => r.selected || r.id === id) : P.images;
  $('#lbImg').src = it.blobKey ? await blobURL(it.blobKey) : (it.full || it.mid);
  $('#lbTitle').textContent = it.title || '';
  $('#lbMeta').textContent = [it.author && 'Autore: ' + it.author, it.license && 'Licenza: ' + it.license, it.src, it.desc, it.date, it.model && 'Modello: ' + it.model, it.prompt].filter(Boolean).join('\n');
  $('#lbCopy').style.display = it.prompt ? '' : 'none';
  $('#lbDel').textContent = P.refs.includes(it) ? 'Togli' : 'Elimina';
  $('#mLight').classList.add('on');
}
function closeModal(id) { $('#' + id).classList.remove('on'); }
/* Nano Banana adapts a (Midjourney) image to the real person, garment and place */
function classifyRef(id) {
  const it = findItem(id); if (!it) return null; const S = P.story || {};
  const c = (S.personaggi || []).find(p => p.imageId === id); if (c) return { it, role: 'char', c };
  const k = (S.capi || []).find(p => p.imageId === id); if (k) return { it, role: 'capo', c: k };
  if (P.refs.includes(it)) return { it, role: 'location' };
  return { it, role: 'extra' };
}
function sceneOf(it) { return it && it.sceneN != null && P.story ? (P.story.scene || []).find(s => s.n === it.sceneN) : null; }
async function adaptImage(id, refIds, count = 1, note = '') {
  const it = findItem(id); if (!it) return null;
  const sc = sceneOf(it);
  const items = (refIds || []).filter(r => r !== id).map(classifyRef).filter(Boolean).slice(0, 12);
  if (!items.some(x => x.role === 'char' || x.role === 'location' || x.role === 'capo')) { toast('Aggiungi almeno il ritratto di un personaggio o una foto vera del luogo tra le reference.', true); return null; }
  const lines = items.map((x, i) => {
    const n = i + 2;
    if (x.role === 'char') return `Image ${n} is the person ${x.c.nome}: the matching person in Image 1 must become exactly this person (same face, hair, skin, age, build). Ignore the clothes in Image ${n}.`;
    if (x.role === 'capo') return `Image ${n} is the garment "${x.c.nome}": the outfit in Image 1 must match it exactly (shape, material, colour).`;
    if (x.role === 'location') return `Image ${n} is a real photo of ${(sc && sc.luogo) || x.it.title || 'the place'} (${x.it.title || ''}): rebuild the setting of Image 1 so it is this real place, faithful in architecture, materials, proportions and details, seen from a viewpoint consistent with Image 1.`;
    return `Image ${n} is an extra reference for consistency.`;
  });
  const hasCapo = items.some(x => x.role === 'capo');
  const promptTxt = `Image 1 is the base photograph. Keep its composition, framing, pose, action, ${hasCapo ? '' : 'outfit, '}photographic style, film look, colour grade and light exactly.\n${lines.join('\n')}\nBlend everything into one coherent, photorealistic photograph with matching light and shadows. Do not add or remove people. No text, no captions, no logos.${note ? '\nAlso: ' + note : ''}`;
  return generate({ prompt: promptTxt, refIds: [id, ...items.map(x => x.it.id)], count, aspect: it.aspect && /^\d+:\d+$/.test(it.aspect) ? it.aspect : $('#genAspect').value, title: 'Adattata · ' + (it.title || '').replace(/^Adattata · /, ''), sceneN: it.sceneN, parentId: id });
}
async function adaptSceneImages(s, btn) {
  const refIds = sceneRefItems(s).map(x => x.it.id);
  const adapted = new Set(P.images.filter(i => i.parentId && /^Adattata/.test(i.title || '')).map(i => i.parentId));
  const todo = (s.imageIds || []).map(findItem).filter(i => i && i.model === 'Midjourney' && !adapted.has(i.id));
  if (!todo.length) return toast('In questa scena non ci sono immagini Midjourney da adattare.', true);
  if (!refIds.length) return toast('Dai prima un\'immagine ai personaggi o una foto vera alla scena.', true);
  if (!confirm(`Adatto ${todo.length} immagini Midjourney con Nano Banana (persona, capo e luogo vero). Si paga a consumo sul tuo account Google. Procedo?`)) return;
  if (btn) btn.disabled = true;
  const q = todo.slice(); const run = async () => { while (q.length) { const ims = await adaptImage(q.shift().id, refIds, 1); if (ims) { s.imageIds.push(...ims.map(x => x.id)); save(); s._paint && s._paint(); } } };
  await Promise.all([run(), run()]);
  if (btn) btn.disabled = false;
}
async function lbEdit() {
  const it = findItem(lbId); const instr = $('#lbEdit').value.trim(); if (!instr) return toast('Scrivi la modifica', true);
  const n = +$('#lbEditN').value; closeModal('mLight'); gotoTab('immagini');
  const extra = lbRefs.slice(0, 10);
  const desc = extra.map((r, i) => { const x = findItem(r); return `Image ${i + 2}${x && P.refs.includes(x) ? ' is a real photo of the place (' + (x.title || '') + '): make the location match it faithfully' : ' is a reference for consistency'}.`; }).join(' ');
  await generate({ prompt: `Edit Image 1: ${instr}. Keep everything else identical (people, faces, outfit, framing) unless the instruction says otherwise. No text unless requested. ` + desc, refIds: [it.id, ...extra], count: n, aspect: it.aspect || $('#genAspect').value, title: 'Modifica · ' + (it.title || ''), sceneN: it.sceneN, parentId: it.id });
  $('#lbEdit').value = '';
}

/* ============ MIDJOURNEY (only inside the Chrome extension) ============ */
const MJ_URL = 'https://www.midjourney.com/imagine';
/* --- functions injected in the midjourney.com tab (must be self-contained) --- */
function mjPagePrepare(prompt, imgDataUrl, imgName) {
  return (async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    if (!location.pathname.startsWith('/imagine')) return { err: 'nav' };
    let ta = null;
    for (let i = 0; i < 40 && !ta; i++) { ta = document.querySelector('textarea#desktop_input_bar') || [...document.querySelectorAll('textarea')].find(t => t.offsetParent); if (!ta) await wait(500); }
    if (!ta) return { err: 'login' };
    const byText = t => [...document.querySelectorAll('button')].find(b => (b.innerText || '').trim() === t && b.offsetParent);
    const clr = byText('Clear all'); if (clr) { clr.click(); await wait(500); }
    if (imgDataUrl) {
      const btn = [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label') || '').startsWith('Attachments'));
      if (!btn) return { err: 'Non trovo il pulsante Attachments di Midjourney' };
      let inp = document.querySelector('input[type=file]');
      if (!inp) { btn.click(); for (let i = 0; i < 20 && !inp; i++) { await wait(300); inp = document.querySelector('input[type=file]'); } }
      if (!inp) return { err: 'Non riesco ad aprire gli allegati di Midjourney' };
      const blob = await (await fetch(imgDataUrl)).blob();
      const dt = new DataTransfer(); dt.items.add(new File([blob], imgName || 'reference.jpg', { type: blob.type || 'image/jpeg' }));
      inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(6000); // upload
    }
    const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
    set.call(ta, prompt); ta.dispatchEvent(new Event('input', { bubbles: true })); ta.focus();
    await wait(400);
    return { ok: true };
  })();
}
function mjPageInputValue() { const ta = document.querySelector('textarea#desktop_input_bar') || document.querySelector('textarea'); if (ta) ta.focus(); return ta ? ta.value : null; }
function mjPageJobs(n) {
  return (async () => {
    const H = { headers: { 'x-csrf-protection': '1' } };
    let uid = sessionStorage.getItem('__bs_uid');
    if (!uid) { const e = performance.getEntriesByType('resource').map(x => x.name).find(x => x.includes('/api/imagine?') && x.includes('user_id=')); if (e) uid = new URL(e).searchParams.get('user_id'); }
    if (!uid) { try { const s = await (await fetch('/api/user-mutable-state', H)).text(); const m = s.match(/"user_id"\s*:\s*"([0-9a-f-]{36})"/); if (m) uid = m[1]; } catch (e) { } }
    if (!uid) return { err: 'uid' };
    sessionStorage.setItem('__bs_uid', uid);
    const r = await fetch('/api/imagine?user_id=' + uid + '&page_size=' + (n || 40), H); if (!r.ok) return { err: 'HTTP ' + r.status };
    const j = await r.json(); let q = '';
    try { q = await (await fetch('/api/user-queue', H)).text(); } catch (e) { }
    return { jobs: (j.data || []).map(x => ({ id: x.id, t: x.enqueue_time, cmd: x.full_command, n: x.batch_size || 4, w: x.width, h: x.height, type: x.job_type, video: !!x.video_segments })), queue: q };
  })();
}
function mjPageImage(jobId, i) {
  return (async () => {
    const r = await fetch('https://cdn.midjourney.com/' + jobId + '/0_' + i + '.png'); if (!r.ok) return { err: r.status };
    const b = await r.blob();
    return await new Promise(res => { const fr = new FileReader(); fr.onload = () => res({ data: fr.result }); fr.onerror = () => res({ err: 'read' }); fr.readAsDataURL(b); });
  })();
}

/* --- controller (extension page) --- */
const MJ = {
  get ext() { return typeof chrome !== 'undefined' && !!(chrome.scripting && chrome.tabs && chrome.debugger); },
  get available() { return this.ext || MJB.capable; },
  tabId: null, chain: Promise.resolve(), inFlight: 0, lastSubmit: 0, claimed: new Set(),
  uuids(s) { return String(s || '').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g) || []; },
  need() { if (!this.ext && MJB.capable) { if (MJB.connected) return true; mjPhoneDialog(); return false; } if (!this.available) { toast('Midjourney automatico funziona solo aprendo Borghi Studio dall\'estensione Chrome (vedi LEGGIMI).', true); return false; } return true; },
  async exec(func, args = []) {
    const r = await chrome.scripting.executeScript({ target: { tabId: this.tabId }, world: 'MAIN', func, args });
    return r && r[0] ? r[0].result : null;
  },
  async waitLoaded(id) { for (let i = 0; i < 60; i++) { const t = await chrome.tabs.get(id); if (t.status === 'complete') return; await sleep(500); } },
  async ensureTab() {
    if (this.tabId != null) { try { const t = await chrome.tabs.get(this.tabId); if (/^https:\/\/www\.midjourney\.com\//.test(t.url || '')) { if (!/\/imagine/.test(t.url)) { await chrome.tabs.update(this.tabId, { url: MJ_URL }); await sleep(800); await this.waitLoaded(this.tabId); } return; } } catch (e) { } this.tabId = null; }
    const tabs = await chrome.tabs.query({ url: 'https://www.midjourney.com/*' });
    const t = tabs.find(x => /\/imagine/.test(x.url || ''));
    if (t) this.tabId = t.id;
    else { const n = await chrome.tabs.create({ url: MJ_URL, active: false }); this.tabId = n.id; await sleep(800); await this.waitLoaded(n.id); await sleep(2500); }
  },
  async pressEnter() {
    const tgt = { tabId: this.tabId };
    await chrome.debugger.attach(tgt, '1.3');
    try {
      try { await chrome.debugger.sendCommand(tgt, 'Emulation.setFocusEmulationEnabled', { enabled: true }); } catch (e) { }
      const k = { key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 };
      await chrome.debugger.sendCommand(tgt, 'Input.dispatchKeyEvent', Object.assign({ type: 'keyDown', text: '\r', unmodifiedText: '\r' }, k));
      await chrome.debugger.sendCommand(tgt, 'Input.dispatchKeyEvent', Object.assign({ type: 'keyUp' }, k));
      await sleep(300);
    } finally { try { await chrome.debugger.detach(tgt); } catch (e) { } }
  },
  async jobs(n) {
    if (!this.ext) return MJB.rpc('jobs', [n || 40]);
    await this.ensureTab(); let r = await this.exec(mjPageJobs, [n || 40]);
    if (r && r.err === 'uid') { await chrome.tabs.reload(this.tabId); await sleep(1000); await this.waitLoaded(this.tabId); await sleep(3000); r = await this.exec(mjPageJobs, [n || 40]); }
    if (!r || r.err) throw new Error('Midjourney: non riesco a leggere i job' + (r && r.err ? ' (' + r.err + ')' : '') + '. Controlla di essere entrato nel tuo account su midjourney.com.');
    return r;
  },
  // one submission at a time, human-like pacing; returns the new job
  submit(prompt, refBlob, refName) {
    const run = async () => {
      while (this.inFlight >= 4) await sleep(3000);
      const gap = 5000 + Math.random() * 4000 - (Date.now() - this.lastSubmit); if (gap > 0) await sleep(gap);
      await this.ensureTab();
      const r0 = await this.jobs(40); const before = new Set([...r0.jobs.map(j => j.id), ...this.uuids(r0.queue)]);
      let dataUrl = null;
      if (refBlob) { const s = await shrink(refBlob, 1920, 0.92); dataUrl = 'data:' + (s.type || 'image/jpeg') + ';base64,' + await blobToB64(s); }
      let p = await this.exec(mjPagePrepare, [prompt, dataUrl, refName || 'reference.jpg']);
      if (p && p.err === 'nav') { await chrome.tabs.update(this.tabId, { url: MJ_URL }); await sleep(800); await this.waitLoaded(this.tabId); await sleep(2500); p = await this.exec(mjPagePrepare, [prompt, dataUrl, refName || 'reference.jpg']); }
      if (!p || p.err) throw new Error(p && p.err === 'login' ? 'Apri midjourney.com in Chrome ed entra nel tuo account, poi riprova.' : 'Midjourney: ' + ((p && p.err) || 'pagina non pronta'));
      await this.pressEnter(); await sleep(1500);
      let v = await this.exec(mjPageInputValue);
      if (v && v.trim()) { await this.pressEnter(); await sleep(2000); v = await this.exec(mjPageInputValue); }
      if (v && v.trim()) throw new Error('Midjourney non ha accettato il prompt (resta scritto nella barra). Controlla la scheda di Midjourney.');
      this.lastSubmit = Date.now(); this.inFlight++;
      // bind the new job id right away, while no other prompt of ours is being sent
      let jobId = null;
      for (let i = 0; i < 8 && !jobId; i++) {
        await sleep(1500); let r; try { r = await this.jobs(40); } catch (e) { continue; }
        const cand = [...new Set([...this.uuids(r.queue), ...r.jobs.map(j => j.id)])].filter(x => !before.has(x) && !this.claimed.has(x));
        if (cand.length) jobId = cand.find(x => r.jobs.some(j => j.id === x)) || cand[0];
      }
      if (jobId) this.claimed.add(jobId);
      return { before, jobId };
    };
    const pr = this.chain.then(run, run); this.chain = pr.catch(() => { }); return pr;
  },
  async waitJob(prompt, sub, onState) {
    const norm = s => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
    const head = norm(prompt.split(' --')[0]).slice(0, 60);
    try {
      let found = null;
      for (let i = 0; i < 150; i++) {            // up to ~12 min
        await sleep(i < 4 ? 3000 : 5000);
        let r; try { r = await this.jobs(40); } catch (e) { continue; }
        if (sub.jobId) found = r.jobs.find(j => j.id === sub.jobId) || null;
        if (!found) {
          const fresh = r.jobs.filter(j => !sub.before.has(j.id) && !j.video && !this.claimed.has(j.id)).reverse();
          found = fresh.find(j => norm(j.cmd).includes(head)) || null;
          if (found) { this.claimed.add(found.id); sub.jobId = found.id; }
        }
        if (found) { if (!r.queue.includes(found.id)) { const probe = await this.exec(mjPageImage, [found.id, 0]); if (probe && probe.data) { found._first = probe.data; return found; } } onState && onState('in lavorazione'); }
        else onState && onState('in coda');
      }
      throw new Error('Midjourney: tempo scaduto in attesa del risultato' + (found ? '' : ' (job non trovato)'));
    } finally { this.inFlight = Math.max(0, this.inFlight - 1); }
  },
  async jobImages(job) {
    if (!this.ext) return MJB.rpc('images', [{ id: job.id, n: job.n }]);
    const out = [];
    for (let i = 0; i < (job.n || 4); i++) {
      let d = i === 0 && job._first ? { data: job._first } : null;
      for (let k = 0; k < 3 && !(d && d.data); k++) { d = await this.exec(mjPageImage, [job.id, i]); if (!(d && d.data)) await sleep(1500); }
      if (d && d.data) out.push(await (await fetch(d.data)).blob());
    }
    return out;
  },
};
/* --- phone / plain browser: talk to a helper started by a bookmark inside the midjourney.com tab --- */
const MJB = {
  ORIGIN: 'https://www.midjourney.com', win: null, lastReady: 0, lastSync: 0, waiters: new Map(), rpcs: new Map(),
  get native() { return !!window.BSNative; },   // inside the Android app
  get capable() { return this.native || (location.protocol === 'https:' && !MJ.ext); },
  get connected() { return !!this.win && Date.now() - this.lastReady < 12000; },
  get standalone() { return !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches); },
  code() { return 'javascript:' + encodeURIComponent('(function(){' + BS_BRIDGE_SRC + ';bsBridgeMain(' + JSON.stringify(location.origin) + ')})()'); },
  open() { if (this.native) BSNative.showMJ(); else this.win = window.open(MJ_URL, 'bs_mj'); },
  async send(m) {
    m = Object.assign({ bs: 1 }, m);
    if (!this.native) return this.win.postMessage(m, this.ORIGIN);
    if (m.image instanceof Blob) m.image = 'data:' + (m.image.type || 'image/jpeg') + ';base64,' + await blobToB64(m.image);
    BSNative.toMJ(JSON.stringify(m));
  },
  async files(names) {
    const out = [];
    for (const n of names || []) { try { const r = await fetch('__mj/' + n, { cache: 'no-store' }); if (r.ok) { const b = await r.blob(); if (b.size) out.push(new Blob([b], { type: 'image/png' })); } } catch (e) { } try { BSNative.fileDone(n); } catch (e) { } }
    return out;
  },
  loadPending() { try { return JSON.parse(localStorage.getItem('bs-mj-pending') || '[]'); } catch (e) { return []; } },
  savePending(a) { localStorage.setItem('bs-mj-pending', JSON.stringify(a)); },
  dropPending(id) { this.savePending(this.loadPending().filter(x => x.id !== id)); },
  init() {
    if (this.native) { window.__bsFromMJ = m => { this.onMsg({ origin: this.ORIGIN, data: m, source: 'native' }).catch(err => console.error(err)); }; BSNative.setBridge(BS_BRIDGE_SRC); }
    else if (this.capable) window.addEventListener('message', e => this.onMsg(e).catch(err => console.error(err)));
  },
  rpc(fn, args) {
    if (!this.connected) return Promise.reject(new Error('Midjourney non è collegato: apri "Collega Midjourney".'));
    const id = uid('r');
    return new Promise((res, rej) => { this.rpcs.set(id, { res, rej }); this.send({ type: 'rpc', id, fn, args }); setTimeout(() => { if (this.rpcs.delete(id)) rej(new Error('Midjourney non risponde: tieni aperta la scheda di Midjourney.')); }, 180000); });
  },
  // returns {job, blobs}; the helper in the Midjourney tab does the pacing, the waiting and the download
  task(t, onState) {
    const pend = this.loadPending(); pend.push({ id: t.id, projId: t.projId, title: t.title, sceneN: t.sceneN, refs: t.refs || [], at: Date.now() }); this.savePending(pend);
    return new Promise((res, rej) => { this.waiters.set(t.id, { res, rej, onState }); this.send({ type: 'submit', id: t.id, prompt: t.prompt, image: t.image || null, name: t.name || null }); });
  },
  async onMsg(e) {
    if (e.origin !== this.ORIGIN) return; const m = e.data; if (!m || m.bs !== 1) return;
    const was = this.connected; this.win = e.source; this.lastReady = Date.now();
    if (!was) mjPhoneStatus();
    if (m.type === 'ready') {
      const ids = this.loadPending().map(x => x.id);
      if (ids.length && Date.now() - this.lastSync > 20000) { this.lastSync = Date.now(); this.send({ type: 'sync', ids }); }
      return;
    }
    if (m.files) { const known = m.type === 'reply' ? this.rpcs.has(m.id) : (this.waiters.has(m.id) || this.loadPending().some(x => x.id === m.id)); const bl = known ? await this.files(m.files) : (m.files.forEach(n => { try { BSNative.fileDone(n); } catch (e) { } }), []); if (m.type === 'reply') m.result = bl; else m.blobs = bl; }
    if (m.type === 'reply') { const r = this.rpcs.get(m.id); if (r) { this.rpcs.delete(m.id); m.error ? r.rej(new Error(m.error)) : r.res(m.result); } return; }
    const w = this.waiters.get(m.id);
    if (m.type === 'state') { if (w && w.onState) w.onState(m.state); return; }
    if (m.type === 'result') {
      this.send({ type: 'ack', id: m.id });
      if (w) { this.waiters.delete(m.id); this.dropPending(m.id); return w.res({ job: m.job, blobs: m.blobs }); }
      // the app was reloaded while Midjourney was working: store the result from the saved note
      const rec = this.loadPending().find(x => x.id === m.id); if (!rec) return; this.dropPending(m.id);
      const proj = P && P.id === rec.projId ? P : (await DB.allProjects()).find(x => x.id === rec.projId); if (!proj) return;
      const made = await mjStore(proj, m.job, m.blobs, { title: rec.title || 'Midjourney', sceneN: rec.sceneN, refs: rec.refs || [] });
      const sc = rec.sceneN != null && proj.story && (proj.story.scene || []).find(x => x.n === rec.sceneN);
      if (sc) { sc.imageIds = [...(sc.imageIds || []), ...made.map(x => x.id)]; if (proj === P) save(); else await DB.putProject(JSON.parse(JSON.stringify(proj))); }
      if (proj === P) { renderImages(); if (curTab === 'story') renderStory(); }
      toast('Midjourney: ' + made.length + ' immagini arrivate (' + (rec.title || '') + ')');
      return;
    }
    if (m.type === 'error' || m.type === 'unknown') {
      const msg = m.type === 'unknown' ? 'La pagina di Midjourney è stata ricaricata e questo prompt è andato perso. Se le immagini esistono già le trovi con "Importa da Midjourney".' : 'Midjourney: ' + m.error;
      const had = this.loadPending().some(x => x.id === m.id); this.dropPending(m.id);
      if (w) { this.waiters.delete(m.id); w.rej(new Error(msg)); } else if (had) toast(msg, true, 9000);
    }
  },
};
function mjPhoneStatus() {
  const s = $('#mjpStatus'); if (!s) return;
  s.textContent = MJB.connected ? '✓ Midjourney è collegato. Puoi chiudere questa finestra e usare i pulsanti Midjourney.' : 'Non ancora collegato.';
  s.style.color = MJB.connected ? 'var(--ok, #2e7d4f)' : '';
}
function mjPhoneDialog() {
  if (MJB.native) { if (confirm('Midjourney non è ancora pronto. Apri la scheda Midjourney (pulsante in basso), entra nel tuo account e torna su Borghi Studio. La apro adesso?')) MJB.open(); return; }
  let m = $('#mMjPhone');
  if (!m) {
    const step = (n, t, ...kids) => el('div', { style: 'margin:0 0 14px' }, el('div', { style: 'font-weight:600;margin-bottom:4px', text: n + '. ' + t }), ...kids);
    const note = t => el('div', { class: 'small muted', text: t });
    m = el('div', { class: 'modal-bg', id: 'mMjPhone' }, el('div', { class: 'modal', style: 'max-width:560px' },
      el('h2', { text: 'Collega Midjourney' }),
      MJB.standalone ? el('p', { class: 'small', style: 'color:#b3261e', text: 'Hai aperto l\'app dall\'icona. Per Midjourney aprila dentro Chrome (stesso indirizzo, i tuoi progetti sono gli stessi), perché serve la barra degli indirizzi.' }) : null,
      el('div', { style: 'border:1px solid var(--line,#ddd);border-radius:10px;padding:10px;margin:0 0 14px' },
        el('div', { style: 'font-weight:600;margin-bottom:4px', text: 'Modo più semplice: Firefox (si collega da solo)' }),
        note('1) Installa Firefox dal Play Store e, dal suo menu ⋮ → Estensioni, aggiungi Violentmonkey. 2) Apri questa app dentro Firefox e tocca il pulsante qui sotto: Violentmonkey chiede di installare lo script, conferma. 3) Entra in Midjourney da Firefox. Da lì in poi basta "Apri Midjourney": la striscia nera compare da sola.'),
        el('a', { class: 'btn', href: 'borghi-mj.user.js', target: '_blank', text: 'Installa lo script', style: 'margin-top:6px;display:inline-block' })),
      el('div', { style: 'font-weight:600;margin:0 0 8px', text: 'Oppure con Chrome (segnalibro)' }),
      step(1, 'Solo la prima volta: salva il segnalibro',
        el('button', { class: 'btn', text: 'Copia il codice', onclick: () => copyText(MJB.code()) }),
        note('Il codice NON va incollato nella barra degli indirizzi. In Chrome, su una pagina qualsiasi, tocca ⋮ in alto a destra e poi la stellina ☆ in cima al menu: la pagina è salvata. Poi ⋮ → Segnalibri, trova quella pagina (di solito in "Segnalibri del cellulare"), tocca i tre puntini accanto e Modifica. Nel campo Nome scrivi borghimj. Nel campo URL cancella tutto e incolla il codice. Torna indietro per salvare.')),
      step(2, 'Apri Midjourney da qui', el('button', { class: 'btn pri', text: 'Apri Midjourney', onclick: () => MJB.open() }), note('Si apre in un\'altra scheda. Entra nel tuo account se serve.')),
      step(3, 'Nella scheda di Midjourney avvia il segnalibro', note('Tocca la barra degli indirizzi e scrivi borghimj SENZA premere Invio. Sotto, tra i suggerimenti, compare una riga con la stellina e il nome borghimj: tocca quella riga. In alto appare la striscia nera "Borghi Studio collegato". Se premi Invio parte una ricerca Google. Va rifatto ogni volta che riapri o ricarichi Midjourney.')),
      step(4, 'Torna qui e lancia i prompt', note('Dopo averli lanciati, tieni sullo schermo la scheda di Midjourney finché la striscia nera dice che sono pronti (oppure usa lo schermo diviso): il telefono mette in pausa le schede nascoste. Quando torni qui le immagini entrano nella galleria.')),
      el('p', { id: 'mjpStatus', style: 'font-weight:600' }),
      el('p', { class: 'small muted', text: 'Funziona sul tuo account, un prompt alla volta con pause. Automatizzare Midjourney è contro le sue regole: resta un rischio per l\'account, come sul PC.' }),
      el('div', { class: 'row', style: 'justify-content:flex-end' }, el('button', { class: 'btn', text: 'Chiudi', onclick: () => m.classList.remove('on') }))));
    m.addEventListener('mousedown', e => { if (e.target === m) m.classList.remove('on'); });
    document.body.append(m);
  }
  m.classList.add('on'); mjPhoneStatus();
}
async function mjStore(proj, job, blobs, meta) {
  const made = [];
  for (let i = 0; i < blobs.length; i++) {
    const k = uid('b'); await DB.putBlob(k, blobs[i]);
    const it = Object.assign({ id: uid('g'), blobKey: k, title: 'Immagine', prompt: job.cmd, model: 'Midjourney', mjJob: job.id, mjIndex: i, createdAt: Date.now(), selected: false }, meta);
    made.push(it);
  }
  proj.images.unshift(...made);
  if (proj === P) save(); else { proj.updatedAt = Date.now(); await DB.putProject(JSON.parse(JSON.stringify(proj))); }
  return made;
}
/* generate (or edit on a real photo when baseId is given) with Midjourney */
async function mjGenerate({ prompt, baseId, title, sceneN }) {
  if (!MJ.need()) return null;
  const full = (prompt.trim() + ' ' + (/ --(ar|profile|v|p)\b/.test(prompt) ? '' : Settings.mj)).trim();
  const job = { id: uid('j'), title: 'MJ · ' + (title || full.slice(0, 30)) + ' · invio', n: baseId ? 1 : 4 }; pending.push(job); renderImages();
  const proj = P;
  try {
    let blob = null, name = null;
    if (baseId) { const it = findItem(baseId); if (it) { blob = await itemBlob(it); name = safeName(it.title, 40) + '.jpg'; } }
    const st = s => { job.title = 'MJ · ' + (title || '') + ' · ' + s; if (curTab === 'immagini') renderImages(); };
    let done, blobs;
    if (MJ.ext) {
      const sub = await MJ.submit(full, blob, name);
      st('in coda');
      done = await MJ.waitJob(full, sub, st);
      st('scarico'); blobs = await MJ.jobImages(done);
    } else {
      if (blob) blob = await shrink(blob, 1920, 0.92);
      st('in coda');
      const r = await MJB.task({ id: job.id, projId: proj.id, prompt: full, image: blob, name, title: title || 'Midjourney', sceneN, refs: baseId ? [baseId] : [] }, st);
      done = r.job; blobs = r.blobs;
    }
    if (!blobs.length) throw new Error('Midjourney: immagini non scaricabili');
    if (P !== proj) toast('Risultato Midjourney salvato in "' + proj.name + '"');
    return await mjStore(proj, done, blobs, { title: title || 'Midjourney', sceneN, refs: baseId ? [baseId] : [] });
  } catch (e) { toast(e.message, true, 9000); return null; }
  finally { pending = pending.filter(j => j !== job); renderImages(); }
}
async function mjScene(s, btn, onReal) {
  if (!MJ.available) return copyText(((s.prompt_midjourney || '') + ' ' + Settings.mj).trim());
  let baseId = null;
  if (onReal) { baseId = (s.refIds || []).find(id => findItem(id)); if (!baseId) return toast('Questa scena non ha una foto vera del luogo: aggiungila nelle Reference della scena.', true); }
  if (btn) btn.disabled = true;
  const ims = await mjGenerate({ prompt: s.prompt_midjourney || s.prompt_immagine || s.azione, baseId, title: `Scena ${s.n} · ${s.titolo || s.luogo || ''}`, sceneN: s.n });
  if (ims) { s.imageIds = [...(s.imageIds || []), ...ims.map(x => x.id)]; save(); s._paint && s._paint(); }
  if (btn) btn.disabled = false;
}
async function mjAllScenes() {
  if (!MJ.need()) return; const sc = (P.story && P.story.scene) || []; if (!sc.length) return;
  if (!confirm(`Mando a Midjourney ${sc.length} prompt, uno alla volta con una pausa tra l'uno e l'altro, sul tuo account. Procedo?`)) return;
  await Promise.all(sc.map(s => mjScene(s, null, false))); toast('Scene Midjourney pronte');
}
async function mjImportDialog() {
  if (!MJ.need()) return;
  $('#pkTitle').textContent = 'Importa da Midjourney (ultimi job)'; $('#mPicker').classList.add('on');
  const g = $('#pkGrid'); g.replaceChildren(el('div', { class: 'empty' }, el('div', { class: 'spin' }), 'Leggo i tuoi ultimi job…'));
  pkCb = null; pkSel = new Set();
  try {
    const r = await MJ.jobs(30); g.replaceChildren(); g.style.display = 'block';
    const have = new Set(P.images.map(i => i.mjJob).filter(Boolean));
    for (const j of r.jobs.filter(x => !x.video)) {
      const row = el('div', { class: 'scene', style: 'cursor:pointer;margin-bottom:8px' }, el('div', { class: 'small muted', text: new Date(j.t).toLocaleString('it-IT') + (have.has(j.id) ? ' · già importato' : '') }), el('div', { text: (j.cmd || '').slice(0, 220) }));
      row.onclick = async () => {
        row.style.opacity = .5; row.onclick = null; toast('Scarico da Midjourney…');
        const blobs = await MJ.jobImages(j);
        if (blobs.length) { await mjStore(P, j, blobs, { title: 'Midjourney · ' + (j.cmd || '').slice(0, 30) }); renderImages(); toast(blobs.length + ' immagini importate'); row.querySelector('.small').textContent += ' · importato'; }
        else toast('Non riesco a scaricare questo job', true);
      };
      g.append(row);
    }
  } catch (e) { g.replaceChildren(el('div', { class: 'empty', text: e.message })); }
}

/* ============ CLIP VIDEO (Happy Wan via fal.ai) ============ */
const Fal = {
  hdr() { return { 'Authorization': 'Key ' + Settings.falKey }; },
  async upload(blob, name) {
    try {
      const r = await fetch('https://rest.fal.ai/storage/upload/initiate?storage_type=fal-cdn-v3', { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, this.hdr()), body: JSON.stringify({ content_type: blob.type || 'image/jpeg', file_name: name }) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json(); if (!j.upload_url || !j.file_url) throw new Error('risposta senza indirizzo');
      const p = await fetch(j.upload_url, { method: 'PUT', headers: { 'Content-Type': blob.type || 'image/jpeg' }, body: blob });
      if (!p.ok) throw new Error('PUT ' + p.status);
      return j.file_url;
    } catch (e) { console.warn('fal upload, uso data URI:', e.message); return 'data:' + (blob.type || 'image/jpeg') + ';base64,' + await blobToB64(blob); }
  },
  async submit(endpoint, input) {
    const r = await fetch('https://queue.fal.run/' + endpoint, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, this.hdr()), body: JSON.stringify(input) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error('fal: ' + (typeof j.detail === 'string' ? j.detail : JSON.stringify(j.detail || j).slice(0, 300)) + ' (' + r.status + ')');
    return j;
  },
  async get(url) { const r = await fetch(url, { headers: this.hdr() }); const j = await r.json().catch(() => ({})); return { ok: r.ok, status: r.status, j }; },
};
let videoPending = []; // {id,title,state}
function videoCost(dur) { return (dur * (+Settings.videoPrice || 0)).toFixed(2); }
async function pollVideoJob(proj, job) {
  const pend = { id: job.id, title: job.title, state: 'in coda' }; videoPending.push(pend); renderVideos();
  const persist = async () => { if (proj === P) save(); else await DB.putProject(JSON.parse(JSON.stringify(proj))); };
  try {
    for (let i = 0; i < 450; i++) {       // up to ~60 min
      await sleep(8000);
      let st; try { st = await Fal.get(job.status_url); } catch (e) { continue; }
      const s = st.j && st.j.status;
      if (s === 'IN_PROGRESS') pend.state = 'in lavorazione'; else if (s === 'IN_QUEUE') pend.state = 'in coda' + (st.j.queue_position != null ? ' (' + st.j.queue_position + ')' : '');
      if (curTab === 'immagini' && i % 2 === 0) renderVideos();
      if (s === 'COMPLETED' || s === 'FAILED' || s === 'ERROR' || (!st.ok && st.status >= 400 && st.status < 500 && st.status !== 429)) break;
    }
    const res = await Fal.get(job.response_url);
    const url = res.j && res.j.video && res.j.video.url;
    if (!url) throw new Error('Happy Wan: ' + (res.j && res.j.detail ? (typeof res.j.detail === 'string' ? res.j.detail : JSON.stringify(res.j.detail).slice(0, 300)) : 'nessun video restituito'));
    pend.state = 'scarico'; renderVideos();
    const vb = await (await fetch(url)).blob();
    const k = uid('b'); await DB.putBlob(k, vb);
    proj.videos = proj.videos || []; proj.videos.unshift({ id: uid('v'), blobKey: k, title: job.title, prompt: job.prompt, dur: (res.j.duration || job.dur), sceneN: job.sceneN, refs: job.refs, url, model: job.model, createdAt: Date.now() });
    toast('Clip pronta: ' + job.title);
  } catch (e) { toast(e.message, true, 10000); }
  finally { proj.videoJobs = (proj.videoJobs || []).filter(x => x.id !== job.id); await persist(); videoPending = videoPending.filter(x => x !== pend); renderVideos(); }
}
/* refIds in order = Image 1..N */
async function makeClip({ prompt, refIds, dur, title, sceneN }) {
  if (!Settings.falKey) { toast('Per le clip serve la chiave di fal.ai: incollala in Impostazioni.', true); openSettings(); return; }
  dur = Math.max(2, Math.min(45, Math.round(+dur || 5)));
  if (!confirm(`Creo la clip "${title}" con Happy Wan: ${dur} s, 9:16, ${Settings.videoRes}, ${refIds.length} reference.\nCosto stimato: circa ${videoCost(dur)} $ sul tuo account fal.ai.\nProcedo?`)) return;
  const proj = P; const pend = { id: uid('vp'), title, state: 'carico le reference' }; videoPending.push(pend); gotoTab('immagini'); renderVideos();
  let job = null;
  try {
    const urls = [];
    for (const id of refIds) { const it = findItem(id); if (!it) continue; const b = await shrink(await itemBlob(it), 2048, 0.92); urls.push(await Fal.upload(b, safeName(it.title || 'ref', 40) + '.' + extFor(b.type))); }
    const input = { prompt, reference_image_urls: urls, duration: dur, aspect_ratio: '9:16', resolution: Settings.videoRes || '1080p', audio: true };
    const r = await Fal.submit(Settings.videoModel, input);
    if (!r.status_url || !r.response_url) throw new Error('fal: risposta senza indirizzo del job');
    job = { id: r.request_id || uid('vj'), status_url: r.status_url, response_url: r.response_url, title, prompt, dur, sceneN, refs: refIds.slice(), model: Settings.videoModel, at: Date.now() };
    proj.videoJobs = proj.videoJobs || []; proj.videoJobs.push(job);
    if (proj === P) save(true); else await DB.putProject(JSON.parse(JSON.stringify(proj)));
  } catch (e) { toast(e.message, true, 10000); }
  videoPending = videoPending.filter(x => x !== pend); renderVideos();
  if (job) pollVideoJob(proj, job);
}
/* ---- video prompt writing: HappyWan rules (reference block with @Image tags, setup, timed shots, sound) ---- */
const VIDEO_RULES = `You write prompts for the HappyWan reference-to-video model. The model has no prompt enhancer: the prompt is executed exactly as written, so it must be complete and concrete. Write in English, plain text, no markdown, no headings with symbols.
Use exactly this structure:

Overview: one sentence with the type of video, the central event and the tone.

References: one line per provided tag, in tag order, in the form "@Image1: <stable name>, <what this image supplies>. Keep: <...>. Ignore: <...>."
- Use ONLY the tags you are given. Never invent, renumber or merge tags.
- A person: one reference per person, described as a character (overall appearance, hairstyle, build, attitude). Never write face-swap wording such as "same face", "keep this exact face" or lists of facial features.
- When a garment reference is given, say that the clothes visible in the person's image are ignored and the outfit comes from the garment reference; for the garment keep silhouette, construction, colour and material, and say how it moves.
- A real place photo: the setting must be this real place, faithful to its layout and architecture; ignore people and vehicles in it.
- A still of the scene: use it for look, composition, outfit and light; it is a reference, not necessarily the first frame.
- Say explicitly what must NOT be carried over from each reference.

Setup: the scene, the subjects with the stable names defined above and the visible facts you can read in the images (colours, materials, construction), light, colour and texture. Then the global rules on one line.

Shots: numbered shots with time ranges that cover 0.0 s to the full duration with no gaps, in the form "Shot 1 (0.0–3.0 s): ...". Each shot states: the subject by stable name (add the tag in brackets the first time it appears, e.g. "Rosa (@Image2)"), ONE clear action or event with enough time to happen, shot size and angle with ONE main camera movement (or "fixed camera"), and a final "Sound:" sentence naming the sound sources and the moment they are heard. Restate continuity between adjacent shots (position, direction, what each hand holds, light). Use 1 to 3 shots up to 8 seconds, more only for longer videos.

Describe only what you can see in the references or were told. Motion must be physically believable. Return ONLY the prompt text.`;
const VC_ROLES = { char: 'Persona', capo: 'Capo', location: 'Luogo vero', still: 'Fotogramma della scena', other: 'Stile / altro' };
const VC_ROLE_EN = { char: 'a person (character)', capo: 'a garment / outfit', location: 'a real photo of the place', still: 'a still of this scene', other: 'style or other reference' };
let VC = null;
function vcGlobalRules() {
  return 'Vertical 9:16. Realistic, physically believable motion. ' + (VC.speech ? 'Dialogue is allowed only where the brief asks for it: name the speaker and write the exact line in quotes, in its original language. ' : 'Nobody speaks. No narration. No dialogue. ') + (VC.music ? 'Music only as described in the brief. ' : 'Sound: only the natural ambient sound of the place and of the actions. No BGM, no music. ') + 'No subtitles. No on-screen text. No captions. No watermark.';
}
async function vcWrite(change) {
  if (!Settings.key) { toast('Serve la chiave Google nelle Impostazioni.', true); return; }
  const say = t => { const e = $('#vcStatus'); if (e) e.textContent = t; };
  VC.brief = $('#vcBrief').value.trim(); VC.dur = Math.max(2, Math.min(45, Math.round(+$('#vcDur').value || 7))); VC.prompt = $('#vcPrompt').value;
  if (!VC.brief && !VC.prompt) return toast('Scrivi prima cosa deve succedere nel video.', true);
  say(change ? 'Applico la modifica…' : 'Scrivo il prompt…'); $('#vcWrite').disabled = true; $('#vcFix').disabled = true;
  try {
    const parts = [];
    const lines = VC.refs.map((r, i) => `@Image${i + 1} = ${VC_ROLE_EN[r.role]}${r.name ? ', name: ' + r.name : ''}${r.note ? ' — ' + r.note : ''}`);
    let text = `Duration: ${VC.dur} seconds.\nGlobal rules to put in the Setup: ${vcGlobalRules()}\n\nReferences provided (${VC.refs.length}), attached below in this order:\n${lines.join('\n') || '(none: do not mention any tag)'}\n\nWhat must happen (brief, may be in Italian):\n${VC.brief}`;
    if (change) text += `\n\nCurrent prompt:\n${VC.prompt}\n\nRewrite the whole prompt applying ONLY this change and keeping the structure and everything else: ${change}`;
    else if (VC.prompt.trim()) text += `\n\nA previous draft exists; write a fresh, better one:\n${VC.prompt}`;
    parts.push({ text });
    for (let i = 0; i < VC.refs.length; i++) { const it = findItem(VC.refs[i].id); if (!it) continue; try { const b = await shrink(await itemBlob(it), 768, 0.85); parts.push({ text: `@Image${i + 1}:` }, { inlineData: { mimeType: b.type || 'image/jpeg', data: await blobToB64(b) } }); } catch (e) { } }
    const r = await Gemini.text({ contents: [{ role: 'user', parts }], system: VIDEO_RULES + (Settings.style ? '\n\nHouse style notes of the author (follow them unless the brief says otherwise):\n' + Settings.style : ''), temperature: 0.6 });
    const out = (r.text || '').trim().replace(/^```[a-z]*\n?|```$/g, '').trim();
    if (!out) throw new Error('risposta vuota');
    VC.prompt = out; const ta = $('#vcPrompt'); ta.value = out; ta.classList.add('flash'); setTimeout(() => ta.classList.remove('flash'), 3000);
    say('Prompt scritto alle ' + new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) + '. Puoi correggerlo a mano o chiedere una modifica.');
    if (change) $('#vcChange').value = '';
  } catch (e) { say(''); toast('Assistente video: ' + e.message, true, 8000); }
  finally { $('#vcWrite').disabled = false; $('#vcFix').disabled = false; }
}
function vcRenderRefs() {
  const box = $('#vcRefs'); box.replaceChildren();
  VC.refs.forEach((r, i) => {
    const it = findItem(r.id); if (!it) return;
    const img = el('img', { loading: 'lazy', referrerpolicy: 'no-referrer', style: 'width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:6px;display:block' }); itemSrc(it).then(u => img.src = u);
    const sel = el('select', { style: 'width:100%;font-size:12px;margin-top:3px' }, ...Object.entries(VC_ROLES).map(([k, v]) => el('option', { value: k, text: v })));
    sel.value = r.role; sel.onchange = () => { r.role = sel.value; };
    const nm = el('input', { type: 'text', placeholder: 'nome', value: r.name || '', style: 'width:100%;font-size:12px;margin-top:3px;padding:3px 5px' }); nm.oninput = () => { r.name = nm.value; };
    box.append(el('div', { style: 'width:104px;flex:none' },
      el('div', { style: 'position:relative' }, img,
        el('span', { text: '@Image' + (i + 1), style: 'position:absolute;left:4px;top:4px;background:rgba(0,0,0,.7);color:#fff;font-size:11px;padding:1px 5px;border-radius:4px' }),
        el('button', { text: '✕', title: 'Togli', style: 'position:absolute;right:3px;top:3px;border:0;border-radius:50%;width:22px;height:22px;background:rgba(255,255,255,.9);cursor:pointer', onclick: () => { VC.refs.splice(i, 1); vcRenderRefs(); } })),
      sel, nm));
  });
  box.append(el('button', { class: 'btn sm', text: '+ Immagini', style: 'align-self:center', onclick: () => pickImages('Reference per il video', ids => { for (const id of ids) if (!VC.refs.find(x => x.id === id)) VC.refs.push(vcRef(id)); vcRenderRefs(); }, false, VC.refs.map(x => x.id)) }));
  $('#vcRefNote').textContent = VC.refs.length ? 'L\'ordine qui è l\'ordine dei tag. Se togli o aggiungi immagini, riscrivi il prompt: i tag cambiano numero.' : 'Senza reference il video nasce solo dal testo.';
}
function vcRef(id, s) {
  const x = classifyRef(id) || {}; const it = x.it || findItem(id) || {};
  if (x.role === 'char') return { id, role: 'char', name: x.c.nome, note: x.c.descrizione || '' };
  if (x.role === 'capo') return { id, role: 'capo', name: x.c.nome, note: [x.c.materiale, x.c.descrizione].filter(Boolean).join(', ') };
  if (x.role === 'location') return { id, role: 'location', name: (s && s.luogo) || it.title || '', note: '' };
  return { id, role: it.sceneN != null || it.mjJob || /^(Scena|Adattata)/.test(it.title || '') ? 'still' : 'other', name: '', note: it.title || '' };
}
/* the one place where a video prompt is written and a clip is launched (scene clip, whole reel, free video) */
function openVideoComposer({ title, brief = '', refIds = [], dur = 7, sceneN, scene, auto = false }) {
  if (!P) return toast('Crea prima una località');
  VC = { title, brief, dur, sceneN, refs: refIds.filter(findItem).slice(0, 50).map(id => vcRef(id, scene)), prompt: '', speech: false, music: false };
  let m = $('#mVideo');
  if (!m) {
    m = el('div', { class: 'modal-bg', id: 'mVideo' }, el('div', { class: 'modal', style: 'max-width:760px' },
      el('div', { class: 'row', style: 'margin-bottom:8px' }, el('h2', { id: 'vcTitle', style: 'margin:0' }), el('span', { class: 'grow' }), el('button', { class: 'btn sm', text: 'Chiudi', onclick: () => m.classList.remove('on') })),
      el('label', { class: 'small muted', text: 'Cosa deve succedere (scrivi come vuoi, anche in italiano)' }),
      el('textarea', { id: 'vcBrief', rows: 4, style: 'width:100%', placeholder: 'Es. Lei cammina da modella sulla scalinata della chiesa con l\'abito di maiolica, inciampa sull\'ultimo gradino e si rialza come se niente fosse. Si sentono i passi e le campane.' }),
      el('div', { class: 'small muted', style: 'margin:10px 0 4px', text: 'Reference: chi è chi' }),
      el('div', { id: 'vcRefs', style: 'display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;align-items:flex-start' }),
      el('div', { class: 'small muted', id: 'vcRefNote' }),
      el('div', { class: 'row', style: 'margin:10px 0;flex-wrap:wrap;gap:10px' },
        el('label', { class: 'small' }, 'Durata (s) ', el('input', { type: 'number', id: 'vcDur', min: 2, max: 45, style: 'width:70px' })),
        el('label', { class: 'small' }, el('input', { type: 'checkbox', id: 'vcSpeech' }), ' Parlato'),
        el('label', { class: 'small' }, el('input', { type: 'checkbox', id: 'vcMusic' }), ' Musica'),
        el('span', { class: 'grow' }),
        el('button', { class: 'btn pri', id: 'vcWrite', text: '✍ Scrivi il prompt', onclick: () => vcWrite('') })),
      el('label', { class: 'small muted', text: 'Prompt video (riferimenti con tag, impostazione, shot con i secondi, suoni)' }),
      el('textarea', { id: 'vcPrompt', rows: 12, style: 'width:100%;font-family:ui-monospace,monospace;font-size:12.5px' }),
      el('div', { class: 'row', style: 'margin-top:6px' },
        el('input', { type: 'text', id: 'vcChange', class: 'grow', placeholder: 'Chiedi una modifica: es. "più lenta la camera", "aggiungi il rumore del mare"' }),
        el('button', { class: 'btn', id: 'vcFix', text: 'Modifica', onclick: () => { const c = $('#vcChange').value.trim(); if (!c) return toast('Scrivi la modifica', true); vcWrite(c); } })),
      el('div', { class: 'small muted', id: 'vcStatus', style: 'min-height:18px;margin:6px 0' }),
      el('div', { class: 'row', style: 'justify-content:flex-end;gap:8px' },
        el('button', { class: 'btn', text: 'Copia prompt', onclick: () => copyText($('#vcPrompt').value) }),
        el('button', { class: 'btn pri', id: 'vcGo', text: '▶ Crea clip con Happy Wan', onclick: () => {
          const prompt = $('#vcPrompt').value.trim(); if (!prompt) return toast('Prima scrivi il prompt (pulsante ✍).', true);
          const tags = [...prompt.matchAll(/@Image(\d+)/g)].map(x => +x[1]); const bad = tags.filter(n => n < 1 || n > VC.refs.length);
          if (bad.length) return toast('Il prompt cita @Image' + bad[0] + ' ma le reference sono ' + VC.refs.length + ': riscrivi il prompt.', true, 7000);
          const dur = Math.max(2, Math.min(45, Math.round(+$('#vcDur').value || 7)));
          m.classList.remove('on'); makeClip({ prompt, refIds: VC.refs.map(r => r.id), dur, title: VC.title, sceneN: VC.sceneN });
        } }))));
    m.addEventListener('mousedown', e => { if (e.target === m) m.classList.remove('on'); });
    m.querySelector('#vcChange').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('#vcFix').click(); } };
    document.body.append(m);
    $('#vcSpeech').onchange = e => { if (VC) VC.speech = e.target.checked; }; $('#vcMusic').onchange = e => { if (VC) VC.music = e.target.checked; };
  }
  $('#vcTitle').textContent = title; $('#vcBrief').value = brief; $('#vcDur').value = dur; $('#vcPrompt').value = ''; $('#vcChange').value = ''; $('#vcStatus').textContent = '';
  $('#vcSpeech').checked = false; $('#vcMusic').checked = false;
  vcRenderRefs(); m.classList.add('on');
  if (auto && Settings.key) vcWrite('');
}
function sceneBrief(s, tc) {
  const chars = (s.personaggi || []).map(charById).filter(Boolean).map(c => c.nome), capi = (s.capi || []).map(capoById).filter(Boolean).map(c => c.nome);
  return [`Scena ${s.n} (${s.tipo}${tc ? ', da ' + tc[0] + ' s a ' + tc[1] + ' s' : ', ' + (s.durata_s || 7) + ' s'}) · luogo: ${s.luogo || ''}`, chars.length ? 'Persone: ' + chars.join(', ') : '', capi.length ? 'Capi indossati: ' + capi.join(', ') : (s.abito ? 'Abito: ' + s.abito : ''), 'Azione: ' + (s.azione || ''), s.camera ? 'Camera: ' + s.camera : '', s.luce ? 'Luce: ' + s.luce : '', s.audio ? 'Suoni: ' + s.audio : '', s.prompt_video ? 'Traccia video: ' + s.prompt_video : ''].filter(Boolean).join('\n');
}
function bestStill(s) { const imgs = (s.imageIds || []).map(findItem).filter(Boolean); return imgs.filter(i => /^Adattata/.test(i.title || '')).pop() || imgs[imgs.length - 1]; }
function sceneClip(s) {
  const best = bestStill(s);
  const ids = [...new Set([...(best ? [best.id] : []), ...sceneRefItems(s).map(x => x.it.id)])];
  openVideoComposer({ title: `Scena ${s.n} · ${s.titolo || s.luogo || ''}`, brief: sceneBrief(s), refIds: ids, dur: s.durata_s || 7, sceneN: s.n, scene: s, auto: true });
}
function reelClip() {
  const S = P.story; if (!S || !(S.scene || []).length) return;
  const tcs = sceneTimecodes(); const tot = Math.min(45, tcs[tcs.length - 1][1]);
  if (tcs[tcs.length - 1][1] > 45) toast('Happy Wan arriva a 45 s: il reel verrà fatto di 45 s.', true);
  const ids = [];
  const add = id => { if (id && findItem(id) && !ids.includes(id)) ids.push(id); };
  for (const c of S.personaggi || []) add(c.imageId);
  for (const c of S.capi || []) add(c.imageId);
  for (const s of S.scene) { for (const id of s.refIds || []) add(id); const b = bestStill(s); if (b) add(b.id); }
  const brief = `Reel intero "${S.titolo || P.place}", ${tot} s, una scena dopo l'altra con questi tempi (ogni scena diventa uno o più shot; il finale è corale):\n\n` + S.scene.map((s, i) => sceneBrief(s, tcs[i])).join('\n\n');
  openVideoComposer({ title: 'Reel intero · ' + (S.titolo || P.place), brief, refIds: ids, dur: tot, auto: true });
}
function freeVideo() { openVideoComposer({ title: 'Video libero · ' + (P ? P.place : ''), brief: '', refIds: (P.genRefs || []).slice(), dur: 7 }); }
function renderVideos() {
  if (!P) return; const g = $('#vidGrid'); if (!g) return; g.replaceChildren();
  P.videos = P.videos || [];
  for (const p of videoPending) g.append(el('div', { class: 'tile loading', style: 'aspect-ratio:9/16' }, el('div', {}, el('div', { class: 'spin' }), p.title, el('div', { class: 'small', text: p.state }))));
  if (!P.videos.length && !videoPending.length) { g.append(el('div', { class: 'empty', text: 'Le clip Happy Wan compaiono qui. Creale dallo Storytelling (su ogni scena o per il reel intero) oppure con "＋ Video libero".' })); return; }
  for (const v of P.videos) {
    const vid = el('video', { controls: true, preload: 'metadata', playsinline: true, style: 'width:100%;aspect-ratio:9/16;background:#111;border-radius:8px;display:block' });
    blobURL(v.blobKey).then(u => vid.src = u);
    g.append(el('div', {}, vid, el('div', { class: 'small', style: 'margin:4px 0', text: v.title + ' · ' + Math.round(v.dur || 0) + ' s' }),
      el('div', { class: 'row' },
        el('button', { class: 'btn sm', text: '⤓ Scarica', onclick: async () => downloadBlob(await DB.getBlob(v.blobKey), videoFileName(v)) }),
        el('button', { class: 'btn sm', text: 'Copia prompt', onclick: () => copyText(v.prompt || '') }),
        el('button', { class: 'btn sm', text: 'Elimina', onclick: () => { if (!confirm('Eliminare questa clip?')) return; P.videos = P.videos.filter(x => x !== v); DB.delBlob(v.blobKey); save(); renderVideos(); } }))));
  }
}
function videoFileName(v, i) { return `${i != null ? 'V' + String(i + 1).padStart(2, '0') + '_' : ''}${v.sceneN ? 'scena' + v.sceneN + '_' : ''}${safeName(v.title, 40)}_${v.id.slice(-4)}.mp4`; }
function resumeVideoJobs(proj) { for (const j of (proj.videoJobs || [])) if (!videoPending.find(p => p.id === j.id)) pollVideoJob(proj, j); }

/* ============ CHAT ============ */
function projectContext() {
  const S = P.story;
  return `${Settings.style}\n\nStai aiutando a programmare il reel su "${P.place}".\nRicerca: ${researchBrief().slice(0, 5000)}\n` +
    (S ? `Storytelling attuale: ${JSON.stringify({ titolo: S.titolo, concept: S.concept, personaggi: (S.personaggi || []).map(p => ({ id: p.id, nome: p.nome, descrizione: p.descrizione })), scene: (S.scene || []).map(s => ({ n: s.n, tipo: s.tipo, durata_s: s.durata_s, luogo: s.luogo, azione: s.azione, abito: s.abito })) })}\n` : '') +
    `Rispondi in italiano, conciso e concreto. Quando scrivi prompt per immagini o video, scrivili in inglese, puliti, senza etichette.`;
}
async function renderChat() {
  const m = $('#msgs'); m.replaceChildren();
  if (!P.chat.length) m.append(el('div', { class: 'empty', text: 'Chat con Gemini sul progetto. Conosce la ricerca e lo storytelling. Esempi: "dammi 3 ganci più cattivi", "che materiali tipici posso usare per un cappotto?", "riscrivi il prompt della scena 3 di notte".' }));
  for (const msg of P.chat) {
    const box = el('div', { class: 'msg ' + msg.role, text: msg.text || '' });
    if (msg.images && msg.images.length) {
      const w = el('div', { class: 'imgs' });
      for (const id of msg.images) { const it = findItem(id); if (!it) continue; const img = el('img', { referrerpolicy: 'no-referrer' }); itemSrc(it).then(u => img.src = u); img.onclick = () => openLight(id); w.append(img); }
      box.append(w);
    }
    if (msg.sources && msg.sources.length) box.append(el('div', { class: 'src' }, 'Fonti: ', ...msg.sources.slice(0, 6).flatMap((s, i) => [i ? ' · ' : '', safeUrl(s.uri) ? el('a', { href: safeUrl(s.uri), target: '_blank', rel: 'noopener', text: s.title }) : s.title])));
    if (msg.role === 'model' && msg.text) box.append(el('div', { class: 'src' }, el('a', { href: '#', text: 'copia', onclick: e => { e.preventDefault(); copyText(msg.text); } })));
    m.append(box);
  }
  m.scrollTop = m.scrollHeight;
  renderChatAtt();
}
function renderChatAtt() {
  const b = $('#chatAtt'); b.replaceChildren();
  for (const id of P.chatAtt || []) { const it = findItem(id); if (!it) continue; const img = el('img'); itemSrc(it).then(u => img.src = u); b.append(el('div', { class: 't' }, img, el('button', { class: 'rm', text: '✕', onclick: () => { P.chatAtt = P.chatAtt.filter(x => x !== id); renderChatAtt(); } }))); }
}
async function sendChat() {
  const text = $('#chatIn').value.trim(); if (!text) return;
  const att = (P.chatAtt || []).slice(); const wantImg = $('#chatImg').checked;
  P.chat.push({ role: 'user', text, images: att }); $('#chatIn').value = ''; P.chatAtt = []; save(); renderChat();
  const wait = el('div', { class: 'msg model' }, el('div', { class: 'spin', style: 'margin:0' })); $('#msgs').append(wait); $('#msgs').scrollTop = 1e9;
  try {
    if (wantImg) {
      const ims = await generate({ prompt: text, refIds: att, count: 1, title: 'Chat · ' + text.slice(0, 30) });
      P.chat.push({ role: 'model', text: ims && ims.length ? 'Ecco l\'immagine (è anche nella Galleria).' : 'Non sono riuscito a generare l\'immagine.', images: (ims || []).map(i => i.id) });
    } else {
      const contents = [];
      const hist = P.chat.slice(-21, -1);
      for (const m of hist) contents.push({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text || '(immagine)' }] });
      const parts = [{ text }];
      for (const id of att) { const it = findItem(id); if (!it) continue; const b = await shrink(await itemBlob(it), 1280); parts.push({ inlineData: { mimeType: b.type || 'image/jpeg', data: await blobToB64(b) } }); }
      contents.push({ role: 'user', parts });
      const r = await Gemini.text({ contents, system: projectContext(), search: $('#chatWeb').checked });
      P.chat.push({ role: 'model', text: r.text || '(nessuna risposta)', sources: r.sources });
    }
  } catch (e) { P.chat.push({ role: 'model', text: 'Errore: ' + e.message }); }
  save(); renderChat();
}

/* ============ EXPORT ============ */
function storyboardMd() {
  const S = P.story; if (!S) return '# Nessuno storytelling ancora\n';
  const tcs = sceneTimecodes();
  let md = `# ${S.titolo || P.place}\n\n${S.concept || ''}\n\n## Personaggi\n`;
  for (const c of S.personaggi || []) md += `- **${c.id} ${c.nome}**: ${c.descrizione}\n`;
  if (S.capi && S.capi.length) { md += `\n## Capi\n`; for (const k of S.capi) md += `- **${k.id} ${k.nome}** (${k.materiale || ''}${k.indossato_da ? ', per ' + k.indossato_da : ''}): ${k.descrizione}\n  Prompt: ${k.prompt_capo || ''}\n`; }
  md += `\n## Scene\n`;
  (S.scene || []).forEach((s, i) => {
    md += `\n### ${s.n}. ${s.titolo || s.luogo} (${s.tipo}, ${fmtT(tcs[i][0])}-${fmtT(tcs[i][1])})\n- Luogo: ${s.luogo}\n- Personaggi: ${(s.personaggi || []).join(', ')}\n- Capi: ${(s.capi || []).join(', ')}\n- Abito: ${s.abito}\n- Azione: ${s.azione}\n- Camera: ${s.camera}\n- Luce: ${s.luce || ''}\n- Audio: ${s.audio || ''}\n- Reference: ${(s.refIds || []).map(id => (findItem(id) || {}).title).filter(Boolean).join('; ')}\n\n**Prompt immagine**\n${s.prompt_immagine}\n\n**Prompt Midjourney**\n${s.prompt_midjourney} ${Settings.mj}\n\n**Prompt video**\n${s.prompt_video}\n`;
  });
  if (S.ganci_alternativi && S.ganci_alternativi.length) md += `\n## Ganci alternativi\n` + S.ganci_alternativi.map(g => `- **${g.titolo}** (${g.fatto || ''}): ${g.azione}`).join('\n') + '\n';
  if (S.note_montaggio) md += `\n## Note di montaggio\n${S.note_montaggio}\n`;
  return md;
}
function researchMd() {
  const R = P.research; if (!R) return '';
  if (R.raw) return `# Ricerca ${P.place}\n\n${R.raw}\n\n## Fonti\n` + (R.fonti || []).map(f => `- ${f.title}: ${f.uri}`).join('\n');
  const sec = (t, a, fn) => a && a.length ? `\n## ${t}\n` + a.map(fn).join('\n') + '\n' : '';
  return `# Ricerca ${P.place}\n\n${R.sintesi || ''}\n` + sec('Fatti', R.fatti, f => `- **${f.titolo}** ${f.testo}`) + sec('Luoghi', R.luoghi, l => `- **${l.nome}**: ${l.perche}`)
    + sec('Tradizioni', R.tradizioni, t => `- **${t.nome}** (${t.quando || ''}): ${t.testo}`) + sec('Materiali', R.materiali, m => `- **${m.nome}**: ${m.perche || ''}`)
    + sec('Spunti ironici', R.gag, g => `- ${g}`) + sec('Da evitare', R.da_evitare, g => `- ${g}`) + sec('Fonti', R.fonti, f => `- ${f.title}: ${f.uri}`);
}
function exportFiles() {
  const base = safeName(P.place); const refs = P.refs.filter(r => r.selected); const files = [];
  files.push(...refFileEntries(refs, base + '/reference'));
  if (refs.length) files.push({ path: base + '/reference/crediti-e-fonti.txt', data: creditsText(refs) });
  P.images.forEach((it, i) => files.push({ path: `${base}/immagini/${imgFileName(it, i).replace(/\.png$/, '.{ext}')}`, data: () => itemBlob(it) }));
  if (P.images.length) files.push({ path: `${base}/immagini/prompt-immagini.txt`, data: P.images.map((it, i) => `${imgFileName(it, i)}\n${it.prompt || ''}\n`).join('\n') });
  (P.videos || []).forEach((v, i) => files.push({ path: `${base}/video/${videoFileName(v, i)}`, data: () => DB.getBlob(v.blobKey) }));
  if (P.research) files.push({ path: base + '/ricerca.md', data: researchMd() });
  if (P.story) {
    files.push({ path: base + '/storyboard.md', data: storyboardMd() });
    files.push({ path: base + '/prompt-midjourney.txt', data: allMjPrompts() });
    files.push({ path: base + '/prompt-video.txt', data: fullVideoPrompt() + '\n\n--- per scena ---\n\n' + P.story.scene.map(s => `${s.n}. ${s.prompt_video}`).join('\n\n') });
  }
  files.push({ path: base + '/progetto.json', data: JSON.stringify(P, null, 1) });
  return files;
}
function renderExport() {
  const f = exportFiles();
  $('#expPreview').textContent = f.map(x => x.path.replace('.{ext}', '.png/.jpg')).join('\n');
}
async function backupAll() {
  const zip = new JSZip(); const all = await DB.allProjects(); zip.file('projects.json', JSON.stringify(all));
  const keys = new Set(); all.forEach(p => [...p.refs, ...p.images, ...(p.videos || [])].forEach(i => i.blobKey && keys.add(i.blobKey)));
  for (const k of keys) { const b = await DB.getBlob(k); if (b) zip.file('blobs/' + k, b); }
  downloadBlob(await zip.generateAsync({ type: 'blob' }), 'borghi-studio-backup-' + new Date().toISOString().slice(0, 10) + '.zip');
}
async function restore(file) {
  try {
    const zip = await JSZip.loadAsync(file); const list = JSON.parse(await zip.file('projects.json').async('string'));
    const vkeys = new Set(); list.forEach(p => (p.videos || []).forEach(v => vkeys.add(v.blobKey)));
    for (const name of Object.keys(zip.files)) if (name.startsWith('blobs/') && !zip.files[name].dir) { const k = name.slice(6); const b = await zip.file(name).async('blob'); await DB.putBlob(k, b.type ? b : new Blob([b], { type: vkeys.has(k) ? 'video/mp4' : 'image/png' })); }
    for (const p of list) await DB.putProject(p);
    await loadProjects(); toast(list.length + ' progetti ripristinati');
  } catch (e) { toast('Ripristino: ' + e.message, true); }
}

/* ============ settings UI ============ */
function fillModelSelects() {
  const ms = Settings.models || [];
  const textM = ms.filter(m => !/image|imagen|tts|embedding|live|audio|veo|aqa|robotics|computer-use|lyria/i.test(m.id));
  const imgM = ms.filter(m => /image/i.test(m.id) && !/imagen/i.test(m.id));
  const fill = (sel, arr, cur) => {
    sel.replaceChildren(); if (cur && !arr.find(m => m.id === cur)) arr = [{ id: cur, label: cur }, ...arr];
    arr.forEach(m => sel.append(el('option', { value: m.id, text: m.id + (m.label && m.label !== m.id ? ' — ' + m.label : '') })));
    if (cur) sel.value = cur;
  };
  fill($('#sText'), textM, Settings.text); fill($('#sImage'), imgM, Settings.image);
}
function verScore(id) {
  const m = id.match(/(\d+(?:\.\d+)?)/); const v = m ? parseFloat(m[1]) : 0;
  return v * 10 + (/pro/.test(id) ? 3 : 0) - (/lite|8b|preview-0|exp/.test(id) ? 2 : 0) - (/latest/.test(id) ? 0 : 0);
}
function pickDefaults() {
  const ms = Settings.models || [];
  const text = ms.filter(m => /^gemini-/.test(m.id) && !/image|tts|embedding|live|audio|lite|customtools|computer|robotics|nano/i.test(m.id));
  const img = ms.filter(m => /image|nano-banana/i.test(m.id) && !/imagen/i.test(m.id));
  if (!Settings.text || !ms.find(m => m.id === Settings.text)) { const b = text.sort((a, b) => verScore(b.id) - verScore(a.id))[0]; if (b) Settings.text = b.id; }
  if (!Settings.image || !ms.find(m => m.id === Settings.image)) {
    const pref = img.find(m => /nano-banana-3/.test(m.id)) || img.find(m => /pro-image/.test(m.id)) || img.sort((a, b) => verScore(b.id) - verScore(a.id))[0];
    if (pref) Settings.image = pref.id;
  }
}
async function loadModels() {
  Settings.key = $('#sKey').value.trim();
  $('#sInfo').textContent = 'Carico i modelli disponibili per la tua chiave…';
  try {
    Settings.models = await Gemini.listModels(); pickDefaults(); fillModelSelects(); Settings.save();
    $('#sInfo').textContent = `Chiave OK: ${Settings.models.length} modelli disponibili. Scelti: testo ${Settings.text}, immagini ${Settings.image}.`;
  } catch (e) { $('#sInfo').textContent = 'Errore: ' + e.message; }
}
function openSettings() {
  $('#sFal').value = Settings.falKey || ''; $('#sVidModel').value = Settings.videoModel || ''; $('#sVidRes').value = Settings.videoRes || '1080p'; $('#sVidPrice').value = Settings.videoPrice;
  $('#sKey').value = Settings.key || ''; $('#sMj').value = Settings.mj || ''; $('#sStyle').value = Settings.style || '';
  fillModelSelects(); $('#mSettings').classList.add('on');
}

/* ============ navigation / projects ============ */
let curTab = 'ricerca';
function gotoTab(v) {
  curTab = v; $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.v === v));
  $$('.view').forEach(x => x.classList.toggle('on', x.id === 'v-' + v && !!P));
  if (!P) return;
  if (v === 'immagini') { renderGenRefs(); renderImages(); renderVideos(); }
  if (v === 'chat') renderChat();
  if (v === 'export') renderExport();
  if (v === 'reference') { renderRefChips(); renderRefs(); }
}
function renderSide() {
  const l = $('#projList'); l.replaceChildren();
  projects.sort((a, b) => (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt));
  for (const p of projects) l.append(el('div', { class: 'proj' + (P && p.id === P.id ? ' on' : ''), onclick: () => openProject(p.id) },
    el('span', { text: p.name }), el('button', { class: 'x', title: 'Elimina', text: '✕', onclick: e => { e.stopPropagation(); delProject(p.id); } })));
}
function openProject(id) {
  P = projects.find(p => p.id === id); if (!P) return;
  P.videos = P.videos || []; P.videoJobs = P.videoJobs || []; resumeVideoJobs(P);
  P.genRefs = P.genRefs || []; P.chatAtt = P.chatAtt || []; P.chat = P.chat || []; P.images = P.images || []; P.refs = P.refs || [];
  localStorage.setItem('bs-last', id);
  $('#noProj').style.display = 'none'; $('#projTitle').textContent = P.name;
  $('#placeInput').value = P.place || ''; $('#placeExtra').value = P.extra || '';
  $('#nRef').textContent = P.refs.filter(r => r.selected).length; $('#nImg').textContent = P.images.length;
  $('#refStatus').textContent = ''; refFilter = null; refShowSel = false;
  renderSide(); renderResearch(); renderStory(); renderRefChips(); renderRefs();
  gotoTab(P.research ? curTab : 'ricerca');
}
async function createProject() {
  const v = $('#newPlace').value.trim(); if (!v) return $('#newPlace').focus();
  const p = newProject(v); projects.push(p); P = p; await save(true); $('#newPlace').value = ''; openProject(p.id);
  if (Settings.key) { gotoTab('ricerca'); runResearch(); }
}
async function delProject(id) {
  const p = projects.find(x => x.id === id); if (!p || !confirm('Eliminare "' + p.name + '" con tutte le sue immagini?')) return;
  for (const it of [...p.refs, ...p.images, ...(p.videos || [])]) if (it.blobKey) await DB.delBlob(it.blobKey).catch(() => { });
  await DB.delProject(id); projects = projects.filter(x => x.id !== id);
  if (P && P.id === id) { P = null; $('#noProj').style.display = ''; $('#projTitle').textContent = 'Nessuna località'; $$('.view').forEach(v => v.classList.remove('on')); }
  renderSide();
}
async function loadProjects() {
  projects = await DB.allProjects(); renderSide();
  const last = localStorage.getItem('bs-last'); if (last && projects.find(p => p.id === last)) openProject(last);
  else if (projects[0]) openProject(projects[0].id);
  else $$('.view').forEach(v => v.classList.remove('on'));
}

/* ============ wiring ============ */
async function init() {
  Settings.load(); await DB.open();
  if (!MJ.available) document.body.classList.add('no-mj');
  MJB.init();
  $('#btnMenu').onclick = () => document.body.classList.toggle('menu-open');
  $('#projList').addEventListener('click', () => document.body.classList.remove('menu-open'));
  $('#btnNew').onclick = createProject; $('#newPlace').onkeydown = e => { if (e.key === 'Enter') createProject(); };
  $$('.tab').forEach(t => t.onclick = () => P ? gotoTab(t.dataset.v) : toast('Crea prima una località'));
  $('#btnSettings').onclick = openSettings;
  $('#sKeyShow').onclick = () => { const k = $('#sKey'); k.type = k.type === 'password' ? 'text' : 'password'; };
  $('#sLoad').onclick = loadModels; $('#sTest').onclick = loadModels;
  $('#sSave').onclick = async () => {
    const newKey = $('#sKey').value.trim(); const changed = newKey !== Settings.key;
    Settings.key = newKey; Settings.text = $('#sText').value || Settings.text; Settings.image = $('#sImage').value || Settings.image;
    Settings.falKey = $('#sFal').value.trim(); Settings.videoModel = $('#sVidModel').value.trim() || 'alibaba/happy-wan/reference-to-video'; Settings.videoRes = $('#sVidRes').value; Settings.videoPrice = +$('#sVidPrice').value || 0;
    Settings.mj = $('#sMj').value.trim(); Settings.style = $('#sStyle').value.trim() || DEFAULT_STYLE; Settings.save();
    if (Settings.key && (changed || !Settings.models.length)) await loadModels();
    closeModal('mSettings'); toast('Impostazioni salvate');
  };
  $$('.modal-bg').forEach(m => m.addEventListener('mousedown', e => { if (e.target === m) m.classList.remove('on'); }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') $$('.modal-bg.on').forEach(m => m.classList.remove('on'));
    if ($('#mLight').classList.contains('on') && document.activeElement.tagName !== 'TEXTAREA') { if (e.key === 'ArrowRight') $('#lbNext').click(); if (e.key === 'ArrowLeft') $('#lbPrev').click(); }
  });
  // research
  $('#btnResearch').onclick = runResearch;
  // refs
  $('#btnRefSearch').onclick = () => searchRefs(); $('#refQuery').onkeydown = e => { if (e.key === 'Enter') searchRefs(); };
  $('#btnRefAuto').onclick = searchAllPlaces;
  $('#btnRefOnlySel').onclick = () => { refShowSel = !refShowSel; $('#btnRefOnlySel').textContent = refShowSel ? 'Mostra tutte' : 'Mostra solo selezionate'; renderRefs(); };
  $('#btnRefSelAll').onclick = () => { P.refs.forEach(r => r.selected = true); save(); renderRefs(); };
  $('#btnRefClear').onclick = () => { if (!confirm('Tolgo dalla collezione le foto non selezionate?')) return; P.refs = P.refs.filter(r => r.selected); save(); renderRefs(); };
  $('#btnRefDl').onclick = downloadSelectedRefs;
  $('#refUpload').onchange = e => { addFiles([...e.target.files]); e.target.value = ''; };
  const drop = $('#refDrop');
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); }; drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); addFiles([...e.dataTransfer.files]); };
  // story
  $('#btnStory').onclick = runStory;
  // images
  $('#btnGen').onclick = () => { const p = $('#genPrompt').value.trim(); if (!p) return toast('Scrivi il prompt', true); generate({ prompt: p, refIds: P.genRefs, count: +$('#genCount').value, title: p.slice(0, 40) }); };
  $('#btnGenMj').onclick = () => { const p = $('#genPrompt').value.trim(); if (!p) return toast('Scrivi il prompt', true); mjGenerate({ prompt: p, baseId: (P.genRefs || [])[0], title: p.slice(0, 40) }); };
  $('#btnMjImport').onclick = mjImportDialog;
  $('#btnFreeVideo').onclick = freeVideo;
  $('#imgUpload').onchange = e => { addFiles([...e.target.files], 'gen'); e.target.value = ''; };
  $('#sMjInfo').textContent = MJ.available ? 'Midjourney automatico attivo: l\'app usa la scheda midjourney.com del tuo Chrome. Togli il chip Personalization dalla barra di Midjourney se vuoi solo i profili scritti qui.' : (MJB.capable ? '' : 'Midjourney automatico: apri l\'app dall\'estensione Chrome (vedi LEGGIMI). Da qui puoi solo copiare i prompt.');
  if (MJB.native) $('#sMjInfo').textContent = 'Midjourney automatico: usa la scheda Midjourney in basso per entrare nel tuo account, poi i pulsanti Midjourney funzionano da qui.';
  else if (!MJ.ext && MJB.capable) $('#sMjInfo').replaceChildren('Midjourney automatico sul telefono: ', el('a', { href: '#', text: 'Collega Midjourney', onclick: e => { e.preventDefault(); closeModal('mSettings'); mjPhoneDialog(); } }));
  $('#btnImgSelAll').onclick = () => { const all = P.images.every(i => i.selected); P.images.forEach(i => i.selected = !all); save(); renderImages(); };
  $('#btnImgDl').onclick = downloadSelectedImages;
  // picker
  $$('[data-pk]').forEach(c => c.onclick = () => { if (pkMode !== 'img') return; pkFilter = c.dataset.pk; renderPicker(); });
  $('#pkOk').onclick = () => { closeModal('mPicker'); if (pkCb && (pkSel.size || pkMode === 'ent')) pkCb(pkMode === 'ent' ? pkEnt.filter(x => pkSel.has(x.id)).map(x => x.id) : [...pkSel]); };
  // lightbox
  $('#lbClose').onclick = () => closeModal('mLight');
  $('#lbDl').onclick = async () => { const it = findItem(lbId); try { const b = await itemBlob(it); downloadBlob(b, safeName(it.title) + '.' + extFor(b.type)); } catch (e) { toast(e.message, true); } };
  $('#lbUse').onclick = () => { P.genRefs.push(lbId); save(); closeModal('mLight'); gotoTab('immagini'); toast('Aggiunta alle reference di generazione'); };
  $('#lbCopy').onclick = () => copyText(findItem(lbId).prompt || '');
  $('#lbEditGo').onclick = lbEdit;
  $('#lbAdapt').onclick = async () => { const id = lbId, refs = lbRefs.slice(), note = $('#lbEdit').value.trim(), n = +$('#lbEditN').value; if (!classifyRef(id)) return; closeModal('mLight'); gotoTab('immagini'); const ims = await adaptImage(id, refs, n, note); const sc = sceneOf(findItem(id)); if (ims && sc) { sc.imageIds = [...(sc.imageIds || []), ...ims.map(x => x.id)]; save(); } };
  const step = d => { const i = lbList.findIndex(x => x.id === lbId); const n = lbList[(i + d + lbList.length) % lbList.length]; if (n) openLight(n.id); };
  $('#lbNext').onclick = () => step(1); $('#lbPrev').onclick = () => step(-1);
  $('#lbDel').onclick = async () => {
    const it = findItem(lbId); if (!it) return;
    if (P.refs.includes(it)) { it.selected = false; renderRefs(); }
    else { if (!confirm('Eliminare questa immagine?')) return; P.images = P.images.filter(x => x !== it); if (it.blobKey) DB.delBlob(it.blobKey); renderImages(); }
    save(); closeModal('mLight');
  };
  // chat
  $('#chatSend').onclick = sendChat;
  $('#chatIn').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); } };
  $('#chatAttach').onclick = () => pickImages('Allega alla chat', ids => { P.chatAtt = [...(P.chatAtt || []), ...ids]; renderChatAtt(); });
  $('#chatClear').onclick = () => { if (confirm('Svuotare la chat?')) { P.chat = []; save(); renderChat(); } };
  // export
  $('#btnExportFolder').onclick = () => saveFiles(exportFiles(), safeName(P.place) + '.zip', { status: s => $('#expStatus').textContent = s });
  $('#btnExportZip').onclick = () => saveFiles(exportFiles(), safeName(P.place) + '.zip', { forceZip: true, status: s => $('#expStatus').textContent = s });
  $('#btnBackup').onclick = backupAll;
  $('#inRestore').onchange = e => { if (e.target.files[0]) restore(e.target.files[0]); e.target.value = ''; };
  await loadProjects();
  if (!Settings.key) openSettings();
}
window.addEventListener('DOMContentLoaded', () => init().catch(e => toast('Avvio: ' + e.message, true)));

