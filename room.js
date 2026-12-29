// The Crunch Pembroke Pines team room. Built the same way as Kalombo's own meeting rooms, and kept apart from them.
// The page holds nothing private: the link that opens it carries the agents' numbers after the # sign,
// which browsers never send to a website. One person has the floor at a time. Nothing here contacts anyone.
(async () => {
  const $ = id => document.getElementById(id), room = $("room");
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const OK = /^wss:\/\/([a-z0-9-]+\.)*elevenlabs\.io\//;
  const plain = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  // The seven seats, in the order the link lists them. The last three stay empty until those agents are built.
  const SEATS = [
    { k: "kick",  n: "Kick",  en: "NMU Welcome",                   es: "Bienvenida NMU",                       c: "#ed7424", alias: ["kick", "kik", "quick"] },
    { k: "rosa",  n: "Rosa",  en: "PT Retention Manager",          es: "Gerente de retención de PT",                        c: "#e2536b", alias: ["rosa", "rose", "rosie"] },
    { k: "marco", n: "Marco", en: "PT Support",                    es: "Apoyo de PT",             c: "#f2b134", alias: ["marco", "marcos", "mark"] },
    { k: "sofia", n: "Sofía", en: "PT Desk Manager",               es: "Gerente del escritorio de PT",     c: "#d9415a", alias: ["sofia", "sophia", "sofie"] },
    { k: "maya",  n: "Maya",  en: "PT Sales Training",             es: "Entrenamiento de ventas de PT",    c: "#f08a4b", alias: ["maya", "maia", "mia"] },
    { k: "elena", n: "Elena", en: "Corporate Wellness / Outreach", es: "Bienestar corporativo",            c: "#c9a227", alias: ["elena", "helena", "elaina"] },
    { k: "luna",  n: "Luna",  en: "Content and Member Stories",    es: "Contenido e historias de miembros", c: "#ff7a59", alias: ["luna", "loona"] },
  ];
  const FACE = k => ["kick", "rosa", "marco", "sofia", "maya", "elena", "luna"].includes(k) ? "img/" + k + ".jpg?v=2" : "img/empty.svg";

  const WORDS = {
    en: { closed: "This room opens from a private link.", ready: n => n + " will join. All of them are AI. Tap Talk, speak, and tap it again when you finish.", start: "Start the meeting", bringing: "Bringing everyone in", allow: "If your browser asks for the microphone, choose Allow.",
          nobody: "Nobody could join. Ask Claude for a fresh link.", retry: "Try again", talk: "Talk", done: "Done talking", wait: "One moment", round: "Hear from everyone", next: "Next", type: "Or type", ph: "Say something to the team", phoff: "Type to the team (voice isn't available in this browser)", send: "Send",
          said: "What was said", copy: "Copy", copied: "Copied", close: "Close", end: "End meeting", listening: "Listening.", floor: "The floor is yours.", missed: "I didn't catch that. Tap Talk and try again, or type it.",
          thinking: "Thinking", speaking: "Speaking", left: "Left", soon: "Voice coming soon", noanswer: "Didn't answer", over: "Meeting over", copyfirst: " Copy what was said before you close this tab.", allleft: "Everyone has left.", timeup: "The time ran out.", gone: "Everyone has left. The time may have run out." },
    es: { closed: "Esta sala se abre con un enlace privado.", ready: n => "Se unirán " + n + ". Todos son IA. Toca Hablar, habla, y tócalo otra vez al terminar.", start: "Empezar la reunión", bringing: "Llamando a todos", allow: "Si el navegador pide el micrófono, elige Permitir.",
          nobody: "Nadie pudo entrar. Pídele a Claude un enlace nuevo.", retry: "Intentar otra vez", talk: "Hablar", done: "Terminé", wait: "Un momento", round: "Escuchar a todos", next: "Siguiente", type: "O escribe", ph: "Dile algo al equipo", phoff: "Escríbele al equipo (la voz no funciona en este navegador)", send: "Enviar",
          said: "Lo que se dijo", copy: "Copiar", copied: "Copiado", close: "Cerrar", end: "Terminar reunión", listening: "Escuchando.", floor: "Tienes la palabra.", missed: "No te entendí. Toca Hablar y prueba otra vez, o escríbelo.",
          thinking: "Pensando", speaking: "Hablando", left: "Se fue", soon: "Voz muy pronto", noanswer: "No respondió", over: "Reunión terminada", copyfirst: " Copia lo que se dijo antes de cerrar esta pestaña.", allleft: "Todos se fueron.", timeup: "Se acabó el tiempo.", gone: "Todos se fueron. Puede que se haya acabado el tiempo." },
  };
  let lang = localStorage.getItem("crunch-room-lang") === "es" ? "es" : "en";
  const W = () => WORDS[lang];

  /* ---------- reading the link ---------- */
  const b64 = h => atob(h.replace(/-/g, "+").replace(/_/g, "/"));
  async function unpack(h) {
    const b = Uint8Array.from(b64(h), c => c.charCodeAt(0));
    return JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text());
  }
  // #room=... is the room that stays: just the agents' numbers, kept in the address bar so it can be bookmarked.
  // Any other # is a one-time pack of short-lived passes, taken out of the address bar straight away.
  function standing(h) {
    const ids = b64(h).split(",").map(x => x.trim().replace(/^agent_/, ""));
    if (!ids.length || ids.length > SEATS.length || !ids.every(x => x === "" || /^[a-z0-9]{20,40}$/.test(x))) return null;
    return { team: ids.map((id, i) => id ? { k: SEATS[i].k, url: "wss://api.elevenlabs.io/v1/convai/conversation?agent_id=agent_" + id } : null).filter(Boolean) };
  }
  let pack = null;
  const raw = location.hash.slice(1), kept = /^room=/.test(raw);
  if (kept) { try { pack = standing(raw.slice(5)); } catch (e) { pack = null; } }
  else {
    if (raw) history.replaceState(null, "", location.pathname);
    try { if (raw) { pack = await unpack(raw); sessionStorage.setItem("crunch-team", JSON.stringify(pack)); } else pack = JSON.parse(sessionStorage.getItem("crunch-team")); } catch (e) { pack = null; }
  }
  const valid = pack && Array.isArray(pack.team) && pack.team.length && pack.team.every(p => p && OK.test(p.url) && SEATS.some(s => s.k === p.k));

  const host = "Kalombo", LIMIT = (pack && pack.limit) || 600;
  const team = valid ? SEATS.filter(s => pack.team.some(p => p.k === s.k)).map(s => ({ ...s, url: pack.team.find(p => p.k === s.k).url, seen: 0, turn: null, floorId: 0, ws: null, rate: 16000 })) : [];
  const empty = SEATS.filter(s => !team.some(p => p.k === s.k));
  const log = [];
  let queue = [], current = null, ahead = null, t0 = 0, tick = 0, ctx = null, over = false, live = false;

  /* ---------- the line to each person ---------- */
  function connect(p, onEvent) {
    return new Promise((res, rej) => {
      const ws = new WebSocket(p.url, ["convai"]); p.ws = ws; let ready = false;
      const t = setTimeout(() => { if (!ready) { ws.close(); rej(new Error("slow")); } }, 15000);
      ws.onopen = () => ws.send(JSON.stringify({ type: "conversation_initiation_client_data" }));
      ws.onmessage = e => {
        let m; try { m = JSON.parse(e.data); } catch (_) { return; }
        if (m.type === "ping") { ws.send(JSON.stringify({ type: "pong", event_id: m.ping_event.event_id })); return; }
        if (m.type === "conversation_initiation_metadata") {
          const f = /pcm_(\d+)/.exec(m.conversation_initiation_metadata_event.agent_output_audio_format || ""); if (f) p.rate = +f[1];
          ready = true; clearTimeout(t); res(p); return;
        }
        onEvent(p, m);
      };
      ws.onclose = e => { clearTimeout(t); p.ws = null; p.why = e.reason || String(e.code); if (!ready) rej(new Error(p.why)); else left(p); };
    });
  }
  const send = (p, o) => { if (p.ws && p.ws.readyState === 1) { p.ws.send(JSON.stringify(o)); return true; } return false; };
  const pcm = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Int16Array(u.buffer, 0, u.length >> 1); };

  // Anything an agent says outside its turn (its own greeting, a "still there?") is not played.
  function heardFrom(p, m) {
    const t = p.turn;
    if (m.type === "interruption") { p.floorId = m.interruption_event.event_id; return; }
    if (!t || t.dead) return;
    if (m.type === "audio") {
      const a = m.audio_event; if (a.event_id < p.floorId || !a.audio_base_64) return;
      if (t.after == null) t.after = a.event_id - 1;
      t.chunks.push(pcm(a.audio_base_64)); t.last = Date.now(); if (t === current) feed();
    } else if (m.type === "agent_response") {
      const s = (m.agent_response_event.agent_response || "").replace(/\[[a-z ]+\]/gi, "").replace(/^\s*(team meeting|reunión de equipo)[.:]\s*/i, "").replace(/\s+/g, " ").trim(); if (!s) return;
      t.text = t.text && !s.startsWith(t.text) ? t.text + " " + s : s; t.said = t.last = Date.now();
      if (!t.entry) { t.entry = { who: p.n, text: t.text, c: p.c, heard: false }; log.push(t.entry); } else t.entry.text = t.text;
      if (t === current) show(t);
      next();
    } else if (m.type === "agent_response_complete") { if (t.said) { t.complete = true; settle(); } }
  }

  /* ---------- whose turn it is ---------- */
  function about() {
    return "Today is " + new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) + ". " +
      "This is a team huddle for Crunch Pembroke Pines in the team room. " + host + ", the assistant general manager, runs it and makes every final call. " +
      "The team's goal is to drive personal training revenue. Speak to " + host + " directly, in two to four short spoken sentences. " +
      "Nothing starts by itself, and nobody outside this room is contacted. No member names or details are shared here.";
  }
  const tongue = () => lang === "es"
    ? "Kalombo está hablando en español. Responde en español latinoamericano neutro y cálido."
    : "Kalombo is speaking English right now. Answer in English.";
  function ask(p, why) {
    const news = log.slice(p.seen).filter(x => x.who !== p.n).map(x => x.who + ": " + x.text + (x.cut ? " (cut short)" : "")).join("\n");
    const first = !p.met; p.met = true; p.seen = log.length;
    const parts = ["Team meeting."];
    if (first) parts.push(host + " is here in person, with " + team.map(x => x.n + " (" + x.en + ")").join(", ") + ". You are " + p.n + ", " + p.en + ". " + about());
    if (news) parts.push("Said since you last spoke:\n" + news);
    if (p.unheard) parts.push(host + " spoke up before anyone heard your last answer. Say it again only if it still matters.");
    p.unheard = false;
    parts.push(tongue());
    parts.push((why ? why + " " : "") + "It's your turn.");
    const t = { p, chunks: [], text: "", at: Date.now(), last: 0 }; p.turn = t;
    if (!send(p, { type: "user_message", text: parts.join("\n\n") })) t.failed = true;
    return t;
  }
  function next() {
    if (over) return;
    if (!current) {
      if (ahead) { current = ahead; ahead = null; } else if (queue.length) { const q = queue.shift(); current = ask(q.p, q.why); }
      if (current) { seats(); current.shown = false; show(current); feed(); settle(); }
      else if (!talking && !closing) quiet();
    }
    if (current && current.said && !ahead && queue.length) { const q = queue.shift(); ahead = ask(q.p, q.why); }
  }
  function stopTurn(t, unheard) { if (!t) return; t.dead = true; if (t.p.turn === t) t.p.turn = null; if (unheard && t.entry) { log.splice(log.indexOf(t.entry), 1); team.forEach(x => { x.seen = Math.min(x.seen, log.length); }); t.p.unheard = true; } else if (unheard) t.p.unheard = true; }
  function clearFloor() {
    if (current) { if (current.entry && !current.finished) current.entry.cut = true; stopTurn(current, !current.entry || !current.entry.heard); }
    stopTurn(ahead, true); current = ahead = null; queue = []; hush();
  }
  function call(people, why) { queue = people.filter(p => p.ws).map(p => ({ p, why })); next(); }
  function pick(text) {
    const s = " " + plain(text).replace(/[^a-z0-9 ]/g, " ") + " ";
    if (/ (everyone|everybody|all of you|each of you|the team|you all|y all|todos|todas|todo el equipo|cada uno|ustedes) /.test(s)) return team;
    const hit = team.filter(p => p.alias.some(a => s.includes(" " + a + " ")));
    return hit.length ? hit : team;
  }
  function hostSays(text) {
    text = text.replace(/\s+/g, " ").trim(); if (!text) return;
    clearFloor(); write({ who: host, text, heard: true }); call(pick(text));
  }

  /* ---------- sound ---------- */
  let playing = [], cursor = 0;
  function feed() {
    const t = current; if (!t || !ctx) return;
    while (t.chunks.length) {
      const c = t.chunks.shift(); if (!c.length) continue;
      const b = ctx.createBuffer(1, c.length, t.p.rate), d = b.getChannelData(0); for (let i = 0; i < c.length; i++) d[i] = c[i] / 32768;
      const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination);
      cursor = Math.max(cursor, ctx.currentTime + 0.06); s.start(cursor); cursor += b.duration; playing.push(s);
      s.onended = () => { playing = playing.filter(x => x !== s); };
    }
  }
  function hush() { playing.forEach(s => { try { s.stop(); } catch (e) {} }); playing = []; cursor = 0; }
  function settle() {
    const t = current; if (!t || over) return;
    const now = Date.now(), quietFor = now - (t.last || t.at);
    let done = false;
    if (t.failed || (!t.said && now - t.at > 30000)) { t.p.note = "noanswer"; done = true; }
    else if (t.said) done = (!ctx || ctx.currentTime >= cursor + 0.25) && !t.chunks.length && (t.complete ? quietFor > 700 : quietFor > 3000);
    if (done) { t.finished = true; if (t.p.turn === t) t.p.turn = null; current = null; seats(); next(); }
  }

  /* ---------- the microphone ---------- */
  // The browser's own speech recognition writes down what Kalombo says, in English or Spanish, and the room passes it on as words.
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let talking = false, closing = false, rec = null, finals = [], interim = "", waitDone = 0;
  function talk() {
    if (closing || !SR) return;
    if (!talking) {
      clearFloor(); seats(); talking = true; busy(true); finals = []; interim = "";
      $("talk").setAttribute("aria-pressed", "true"); $("talk").textContent = W().done; $("name").textContent = host; $("name").style.color = ""; $("role").textContent = ""; $("words").textContent = W().listening; face(null);
      rec = new SR(); rec.lang = lang === "es" ? "es-US" : "en-US"; rec.continuous = true; rec.interimResults = true;
      rec.onresult = e => { interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) finals.push(r[0].transcript.trim()); else interim += r[0].transcript; } $("words").textContent = [...finals, interim].join(" ") || W().listening; };
      rec.onerror = () => {};
      rec.onend = () => { if (talking) { try { rec.start(); } catch (e) {} } else finish(); };
      try { rec.start(); } catch (e) {}
      return;
    }
    talking = false; closing = true; $("talk").disabled = true; $("talk").textContent = W().wait;
    try { rec.stop(); } catch (e) {}
    waitDone = setTimeout(finish, 2500);
  }
  function finish() {
    clearTimeout(waitDone); if (!closing) return; closing = false; busy(false);
    $("talk").disabled = false; $("talk").setAttribute("aria-pressed", "false"); $("talk").textContent = W().talk;
    const s = [...finals, interim].join(" ").trim();
    if (s) hostSays(s); else quiet(W().missed);
  }
  const busy = on => { $("round").disabled = $("skip").disabled = $("line").disabled = on; };

  /* ---------- what is on the screen ---------- */
  function face(p) {
    $("face").src = p ? FACE(p.k) : "img/crunch-pt-logo.png"; $("face").alt = p ? p.n : "Crunch";
    $("screen").style.setProperty("--c", p ? p.c : "#ed7424"); $("screen").className = p ? "" : "logo";
    $("tag").textContent = p ? p.n : "";
  }
  function seats() {
    const shown = live ? team : [...team, ...empty];
    $("seats").replaceChildren(...shown.map(p => {
      const there = team.includes(p);
      const b = el("button", null, (current && current.p === p ? "on" : "") + (!there ? " soon" : live && !p.ws ? " gone" : ""));
      b.style.setProperty("--c", p.c);
      const pic = el("img"); pic.src = FACE(p.k); pic.alt = "";
      const status = !there ? p[lang] + " · " + W().soon : live && !p.ws ? W().left : current && current.p === p ? (current.said ? W().speaking : W().thinking) : p.note ? W()[p.note] : p[lang];
      b.append(pic, el("span", p.n), el("small", status));
      b.disabled = !there || (live && !p.ws);
      b.onclick = () => { if (!live || talking || closing) return; clearFloor(); call([p], host + " turned to you."); };
      return b;
    }));
    $("faces").replaceChildren(...[...team, ...empty].map(p => { const f = el("figure", null, team.includes(p) ? "" : "soon"); f.style.setProperty("--c", p.c); const i = el("img"); i.src = FACE(p.k); i.alt = ""; f.append(i, el("figcaption", p.n), el("small", team.includes(p) ? p[lang] : p[lang] + " · " + W().soon)); return f; }));
  }
  function write(x) {
    if (!log.includes(x)) log.push(x);
    const li = el("li"); li.style.setProperty("--c", x.c || ""); li.append(el("b", x.who), x.node = el("span", x.text)); $("log").append(li); $("log").scrollTop = 1e9;
  }
  function show(t) {
    face(t.p); $("name").textContent = t.p.n; $("name").style.color = t.p.c; $("role").textContent = t.p[lang]; $("words").textContent = t.text || "…";
    if (t.entry && !t.entry.heard) { t.entry.heard = true; write(t.entry); } else if (t.entry && t.entry.node) t.entry.node.textContent = t.text;
    if (t.said && !t.shown) { t.shown = true; seats(); }
  }
  function quiet(msg) { seats(); face(null); $("name").textContent = ""; $("role").textContent = ""; $("words").textContent = msg || W().floor; }
  function left(p) { if (over) return; if (p.turn) { p.turn.failed = true; if (ahead === p.turn) ahead = null; } seats(); if (!team.some(x => x.ws)) finishAll(W().gone); }
  const notes = () => log.filter(x => x.heard).map(x => x.who + ": " + x.text + (x.cut ? " (cut short)" : "")).join("\n\n");

  function labels() {
    document.documentElement.lang = lang;
    document.querySelectorAll("#lang button").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
    $("title").textContent = lang === "es" ? "Sala del equipo" : "Team room";
    $("talk").textContent = talking ? W().done : W().talk; $("round").textContent = W().round; $("skip").textContent = W().next;
    document.querySelector("#form label").textContent = W().type; $("line").placeholder = SR ? W().ph : W().phoff; $("sendb").textContent = W().send;
    $("said").textContent = $("saidh").textContent = W().said; $("copy").textContent = W().copy; $("shut").textContent = W().close; $("end").textContent = W().end;
    if (!live && !over) { $("why").textContent = valid ? W().ready(team.map(p => p.n).join(", ")) : W().closed; $("go").textContent = W().start; }
    if (live && current) $("role").textContent = current.p[lang];
    seats();
  }

  async function start() {
    $("go").disabled = true; $("go").textContent = W().bringing; $("why").textContent = W().allow;
    ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
    if (SR) { try { const s = await navigator.mediaDevices.getUserMedia({ audio: true }); s.getTracks().forEach(t => t.stop()); } catch (e) {} }
    const got = await Promise.allSettled(team.map(p => connect(p, heardFrom)));
    if (got.every(g => g.status === "rejected")) { $("why").textContent = W().nobody; $("go").textContent = W().retry; $("go").disabled = false; return; }
    $("talk").hidden = !SR; live = true; over = false; t0 = Date.now(); room.className = "live";
    $("door").hidden = true; $("table").hidden = false; $("clock").hidden = false;
    tick = setInterval(() => {
      settle(); const s = Math.floor((Date.now() - t0) / 1000); $("clock").textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); $("clock").className = s > LIMIT - 120 ? "late" : "";
      if (s >= LIMIT - 5) finishAll(W().timeup);
    }, 200);
    labels();
    call([team[0]], lang === "es" ? "Da la bienvenida a Kalombo en una frase corta y pregúntale en qué quiere trabajar hoy." : "Welcome Kalombo in one short sentence, and ask what he wants to work on today.");
  }
  function finishAll(msg) {
    if (over) return; over = true; live = false; clearInterval(tick); clearFloor(); team.forEach(p => { if (p.ws) p.ws.close(1000); });
    if (talking) { talking = false; try { rec.stop(); } catch (e) {} }
    room.className = "over"; $("table").hidden = true; $("door").hidden = false; $("go").hidden = true;
    $("why").textContent = W().over + ". " + msg + W().copyfirst; $("side").hidden = false; sessionStorage.removeItem("crunch-team");
  }

  document.querySelectorAll("#lang button").forEach(b => b.onclick = () => { lang = b.dataset.l; localStorage.setItem("crunch-room-lang", lang); labels(); });
  labels(); face(null);
  if (!valid) return;
  $("go").hidden = false; $("go").onclick = start;
  $("talk").onclick = talk; $("end").onclick = () => finishAll(W().allleft);
  $("round").onclick = () => { clearFloor(); call(team, host + " wants to hear from everyone."); };
  $("skip").onclick = () => { if (current) { const t = current; if (t.entry) t.entry.cut = true; stopTurn(t, !t.entry); hush(); current = null; next(); } };
  $("form").onsubmit = e => { e.preventDefault(); const v = $("line").value; $("line").value = ""; hostSays(v); };
  $("said").onclick = () => { const open = $("side").hidden; $("side").hidden = !open; $("said").setAttribute("aria-expanded", String(open)); };
  $("shut").onclick = () => { $("side").hidden = true; $("said").setAttribute("aria-expanded", "false"); };
  $("copy").onclick = async () => { try { await navigator.clipboard.writeText(notes()); $("copy").textContent = W().copied; } catch (e) { const r = document.createRange(); r.selectNodeContents($("log")); getSelection().removeAllRanges(); getSelection().addRange(r); } setTimeout(() => { $("copy").textContent = W().copy; }, 2000); };
  addEventListener("pagehide", () => team.forEach(p => { if (p.ws) p.ws.close(1000); }));
})();
