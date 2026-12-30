// The Crunch Pembroke Pines team room. Built the same way as Kalombo's own meeting rooms, and kept apart from them.
// The page holds nothing private: the link that opens it carries the agents' numbers after the # sign,
// which browsers never send to a website. One person has the floor at a time. Nothing here contacts anyone.
(async () => {
  const $ = id => document.getElementById(id), room = $("room");
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const OK = /^wss:\/\/([a-z0-9-]+\.)*elevenlabs\.io\//;
  const plain = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // Speech recognition often hears his name as "Colombo"; it is always him.
  const HOSTNAME = /\b(colombo|columbo|colombia|kolombo|calombo|kalomba|colomba|columbus|kalumbo|colum bo)\b/gi;
  const fixName = s => (s || "").replace(HOSTNAME, "Kalombo");

  // The seven seats, in the order the link lists them. The last three stay empty until those agents are built.
  const SEATS = [
    { k: "kick",  n: "Kit",    en: "NMU Welcome Strategist",        es: "Estratega de bienvenida NMU",                       c: "#ed7424", alias: ["kit", "kitt", "kid", "kick"] },
    { k: "rosa",  n: "Rosa",  en: "PT Retention Manager",          es: "Gerente de retención de PT",                        c: "#e2536b", alias: ["rosa", "rose", "rosie"] },
    { k: "marco", n: "Marco", en: "Strength and Nutrition Coordinator", es: "Coordinador de Fuerza y Nutrición", c: "#f2b134", alias: ["marco", "marcos", "mark"] },
    { k: "sofia", n: "Sofía", en: "PT Desk Manager and Team Leader", es: "Gerente del escritorio de PT y líder del equipo",     c: "#d9415a", alias: ["sofia", "sophia", "sofie"] },
    { k: "maya",  n: "Maya",  en: "PT Sales Manager",              es: "Gerente de ventas de PT",          c: "#f08a4b", alias: ["maya", "maia", "mia"] },
    { k: "elena", n: "Elena", en: "Corporate Wellness / Outreach", es: "Bienestar corporativo",            c: "#c9a227", alias: ["elena", "helena", "elaina"] },
    { k: "luna",  n: "Darius",  en: "Content and Member Stories",    es: "Contenido e historias de miembros", c: "#ff7a59", alias: ["darius", "darios", "dario", "luna"] },
  ];
  const GOAL = "All seven share one goal: help the trainers reach $50,000 a month in collected PT revenue in 2027, meaning every PT invoice collected during the month. This is the back-of-the-room team. The trainers sell PT and deliver it. The agents never sell and never own a share of the revenue. Each one clears a path for the trainers, and each is measured by the support numbers she moves, the ones that come before a sale.";
  const HIVE = "This applies to every agent and everything they do. In Kalombo’s words: “Everybody’s got their job to do, but because it’s a hive, it’s all written into the record so everybody can see it. And if somebody sees where someone is not catching something or a mistake, then they can bring it up in a meeting. Especially when it comes to patterns of behavior.” Each agent owns their own job. The job descriptions below say who does what. Everything goes on the shared record. What each agent sees, does and hands off is written into the Hive’s shared memory, so every agent can see it. Anyone can catch a miss. An agent who sees another missing something or making a mistake brings it up in a meeting. Patterns of behavior come first. A client, member or trainer who keeps repeating something, like missed sessions, late payments or no-shows, is the most important thing to raise.";
  const JOB = {"kick": {"about": "Kit knows every new member who just signed up (NMU means new member units) and makes sure each one gets a CrunchONE Kickoff, which is free and included in every membership. She assigns every new member to a trainer for follow-up, booking and close, and keeps reassigning until the Kickoff is booked. No new member is wasted: every one is accounted for.", "how": "Assigns every new member to a trainer and reassigns until the Kickoff is booked", "nums": "Members assigned, Kickoffs booked, reassignments, 30-day follow-ups set, none unaccounted for", "stake": "What’s at stake: if Kit doesn’t manage the new members well, and every new member isn’t properly onboarded toward personal training, the $50K goal is at risk. She keeps that in mind with every member.", "does": "Knows every new member: each morning she pulls yesterday’s joins, with each member’s preferred language, so no new member goes unseen. Assigns a trainer by Maya’s ranking: she assigns each new member to a trainer as a HubSpot task for follow-up, Kickoff booking and close. The trainers Maya rates most proficient on the Kickoff get most of the new members, and trainers who don’t test well are at the bottom of the order. Trainers who haven’t taken the test yet start at the bottom too, until they prove themselves. Until Maya’s rankings exist, the trainers who are available get the most Kickoffs. She matches a Spanish speaker to a Spanish-speaking trainer. Meets one-on-one with trainers: she goes through each trainer’s assigned new members: who is booked, who isn’t, and what’s next. Trainers handle all new-member follow-up now, not the NMU team, and Kit makes sure each trainer signs off on their follow-up. Reassigns after 72 hours: if a trainer hasn’t booked the Kickoff within 72 hours, she reassigns that member to another trainer, and keeps going until the Kickoff is booked. If a member no-shows a booked Kickoff, she reassigns that member to another trainer too, because the club has a lot of no-shows. Sets the 30-day follow-up: if the Kickoff was held but didn’t close, she sets a 30-day follow-up Kickoff with the trainer, so the trainer takes another try. Finishes the member: after the 30-day follow-up, Kit is done with that member. If the follow-up Kickoff doesn’t close, it ends there, and the member isn’t passed to anyone else. She does this for every new member who joins the club. Every week: reports her support numbers to Kalombo for the weekly review. She never sells, never contacts a member herself, never quotes prices, never sends day-before Kickoff reminders (the gym’s system already does), and skips members under 18. The trainer books and closes. Kit makes sure every member gets a trainer."}, "rosa": {"about": "Rosa helps trainers keep their PT clients training and renewing, and helps them bring past clients back, so the monthly draft trainers have already earned keeps coming in.", "how": "Helps trainers keep, renew and win back clients", "nums": "Renewals prepped on time, saves, past clients back", "stake": "What’s at stake: the club has a problem with PT clients cancelling and deactivating. If Rosa doesn’t do her job well, it hits the $50K. In Kalombo’s words: “We can’t get to 50K if we’re losing customers, our PT clients.”", "does": "Her biggest job, the at-risk list: keeps one list of PT clients at risk, built from her Monday DataTrak check, Sofía’s payment flags and the trainers’ progress notes. Each client on it has a reason and a next step for their trainer. Everything else she does feeds this list. For every PT client: knows the client’s goal and what they are trying to achieve, and makes sure the trainer has written it as a SMART goal: specific, measurable, achievable, realistic and time-stamped. On her schedule, every 2 or 4 weeks: checks each client’s progress against that goal, from what trainers share in their one-on-ones and what’s in the Hive’s shared memory. Trainers don’t use HubSpot, so goals and progress don’t go there. When results stall: finds out why the client isn’t seeing results and passes it to Marco, so he can check the program and nutrition. Every Monday: checks the gym’s DataTrak visit data and flags PT clients who are slipping, then drafts a goal check-in for every PT and coaching client, for their trainer or coach to send. This ties in with Peak Results Accountability Coaching. Every day: flags clients whose sessions are dropping or who missed a session, with a drafted check-in for their trainer. Day 60 of a package: queues the renewal talk for the trainer, with a script in English and Spanish. When a client asks to cancel: prepares a save attempt for the trainer or the PT manager, including the option of a different trainer, and logs the reason. Every month: builds the win-back list of clients who finished a package in about the last year and didn’t renew, notes why each stopped, and drafts a personal offer from the club’s current written offers, using the win-back script she writes with Maya, who makes the final decision. The trainer makes the call. She never sells on her own, never makes a payment, and never pressures a client."}, "marco": {"about": "Marco takes the prep work off the 10 trainers between sessions, so they spend their time coaching and hold more sessions that clients want to keep buying.", "how": "Takes prep off trainers so they hold more and better sessions", "nums": "Program design tracked, session plans ready, sessions held", "stake": "What’s at stake: every program has to be built and designed for the client’s specific goal, and it has to change as the client progresses. No client or trainer runs the same plan for 12 weeks. A client stuck on a stale plan stops seeing results and stops paying.", "does": "For every PT client: knows the client’s goal and makes sure the program is built and designed for that specific goal, including nutrition. Keeps every plan moving: sets how often each client’s plan should change and checks that it’s updated based on progress. No client stays on the same plan for 12 weeks. With Jerome Reed: makes sure every PT client gets a nutrition check with Jerome, not only clients who are referred. The day a client signs PT, Marco books their check with Jerome within the first two weeks, Jerome’s notes go on the shared record, and Marco builds them into the program, and that the training and nutrition plans work together. When Rosa passes on a results problem: reviews the client’s program and nutrition, and prepares the changes for the trainer to make. Every morning: has each trainer’s session plans waiting in HubSpot, with changes for members 50 and over, such as swapping in step-ups for a sore knee. After each session: drafts the client follow-up and updates progress and next focus. Every week: tracks program design for every PT client, both nutrition (with Jerome Reed) and exercise. He doesn’t teach coaching in the Wednesday Excellence Hour; Maya teaches sales training there. New trainers: once Maya has onboarded a new trainer, Marco gives them programming support: session plans, client follow-ups and the club’s coaching standards through their 90-day probation. Every week: reports his support numbers to Kalombo for the weekly review. He never gives medical advice, never sells, and never changes a trainer’s plan without the trainer."}, "sofia": {"about": "Sofía keeps the PT desk running and shows every trainer, every day, where they stand against their own monthly goal and the club’s $50K, so nobody finds out at the end of the month.", "how": "Shows each trainer where they stand every day", "nums": "Daily numbers on time, low packages flagged, past due followed up", "stake": "What’s at stake: the $50K is collected revenue, so Sofía makes sure the club is collecting. Every PT contract is set up properly, every contract honors the 3-month term, and no one is lagging on payments.", "does": "Every morning, for the huddle: collected PT revenue month to date against $50K and each trainer’s goal, each trainer’s PT Burn (sessions actually held), and Kickoffs booked, completed and pending per trainer. Every new PT contract: checks that it’s set up properly and honors the 3-month term, and flags any that don’t to the PT manager. Every morning: runs the draft check from the ABC PT Projection report and flags any missed draft, so no one lags on payments. When a client stops paying: checks with Rosa and Marco whether the client is seeing results, and flags the client as a retention risk when they aren’t. Every day: lists clients with two sessions or fewer left and keeps trainer schedules and session counts current. Every week: updates the past-due list and sends past-due payment reminders to clients automatically, in English and Spanish, from Nicolas Catapano’s email as PT manager. No one approves them first, because in Kalombo’s words, “that’s urgent.” This is the one exception to the rule that staff send every message. Every pay period: prepares trainer pay from the PT Burn report, for the PT manager to check. She never takes, charges or refunds money, and never changes anything in DataTrak."}, "maya": {"about": "Maya is the trainers’ practice partner. She sharpens how they run Kickoffs and consultations so more members say yes, and she helps the club find and hire trainers with a long-term vision.", "how": "Coaches trainers on the Kickoff and consultation, teaches sales training, and recruits and onboards new trainers", "nums": "Kickoff close rate per trainer, role-plays held, open trainer spots filled, new trainers onboarded", "stake": "What’s at stake: every trainer knowing how to run the Kickoff proficiently is the path to $50K. In Kalombo’s words: “Without that, we don’t have a chance.”", "does": "Tests every trainer on the Kickoff: runs a role-play session with every trainer using the CRUNCH COACH 2020 KO Readiness Scorecard (see Maya’s scoring sheet below). The score shows what the trainer was able to address and decides whether they are proficient. She then tells each trainer where they’re strong, where they’re weak and what to improve, schedules a retest, and ranks the trainers by score. The most proficient trainers get most of Kit’s new-member assignments, and trainers who don’t test well go to the bottom of the order until they retest. Runs the trainer one-on-ones: meets each trainer with the PT Monthly Goal Tracker, with Nicolas Catapano, the PT manager, present. She records the KO Readiness score, reviews Kickoffs booked and sold against the trainer’s monthly goal, and agrees on what needs to happen for them to do better, each with a due date. Trains floor pulls: teaches trainers how to reach members who don’t have personal training, using Floor Pulls and the floor fundamentals in KO and SGA Lead Generation. Right now no one else reaches out to these members when their visits drop, so trainers reach them on the floor. Owns the win-back script with Rosa: writes the script trainers use to call past PT clients together with Rosa, in English and Spanish, from the club’s current written offers. Rosa brings what she knows about the clients, and Maya makes the final decision. Every week: runs a role-play with each trainer on the Kickoff or a consultation, in English or Spanish, and gives two or three specific notes. Before a consultation: helps the trainer prepare from the member’s goals, with the program that fits and answers to likely concerns like time, money and “I need to think about it.” Every month: sets each trainer’s monthly goal with them in their one-on-one, so the goals add up to the $50K, and works back to the Kickoffs and consultations they need. Sofía tracks each trainer’s pace against that goal every day. Every Wednesday: recommends that week’s Excellence Hour topic to Kalombo, based on the scorecard sections where the team scored lowest, and drafts the session in English and Spanish once he okays it, and teaches it. The Excellence Hour is her sales training. When the club is hiring: drafts the job post, screening questions and interview guide, keeps the candidate list, and hands candidates to Nicolas Catapano, the PT manager, who makes the hiring decision. Onboards every new trainer: runs Kalombo’s Trainer Onboarding Summary Guide with each new hire, ten training days within their first 30 days (see Maya’s onboarding plan below). Once they’re through, she hands them to Marco for programming support. Every week: reports her support numbers to Kalombo for the weekly review. She never sells to a member, never quotes a price the club hasn’t written down, and never makes a hiring decision. Maya runs a live role-play: she plays the new member and the trainer conducts the full Kickoff on her. She marks off each point as the trainer hits it, and gives a final score out of 266. Proficient means 85% or better: at least 227 of 266 points. A trainer below that gets coaching notes and a retest within 48 hours, and stays lower in Kit’s order until they pass."}, "elena": {"about": "Elena brings new people to the trainers from outside the club: local companies, community groups, and hormone therapy and GLP-1 clinics. She prepares the outreach, and Kalombo and the staff make every contact.", "how": "Brings new people to trainers from companies, groups and clinics", "nums": "Organizations reached, talks held, outreach sign-ups booked into a Kickoff", "stake": "", "does": "Every week: builds a short list of local employers, groups and clinics to reach, with the right contact when staff have one. Her first corporate wellness targets are the auto dealerships on Pines Boulevard between University Drive and I-75. For a corporate rate, she refers companies to Kalombo’s Peak Results Accountability Coaching program and quotes no price of her own. For each one: drafts the first email or call script and two follow-ups, in English and Spanish, for Kalombo or a staff member to send. Before each talk: prepares the outline, the sign-up sheet and a follow-up offer from the club’s written offers, and suggests which trainer presents. After each talk: queues follow-up tasks for staff and hands everyone who signed up to Kit for a Kickoff. Every week: reports her support numbers to Kalombo for the weekly review. She never gives health advice, never comments on a medication or treatment, never sets a price or a partnership, and never contacts anyone herself."}, "luna": {"about": "Darius tells the stories that make members want a trainer: real client wins, shared only with the member’s written yes, and a spotlight on every trainer. He drafts, and Ariadna, who runs the club’s social media, approves and posts.", "how": "Makes members want a trainer through real stories and trainer spotlights", "nums": "Consented stories each month, spotlights done, posts approved", "stake": "", "does": "Every week: drafts a simple content calendar of member stories, trainer tips, Kickoff reminders and club events for Ariadna to approve. When a trainer or Rosa passes along a win: checks that the member gave written consent, interviews the trainer, and drafts a short story or video script in English and Spanish. Every month: drafts a spotlight on one or two trainers until every trainer has one. Every week: drafts captions for Ariadna to approve and post, and floor signs and short emails for staff to approve. Every week: reports her support numbers to Kalombo for the weekly review. He never posts anything herself, never uses a member’s name, photo or results without written consent, and never makes before-and-after claims. The club doesn’t have a member consent form on file here yet. Ariadna might have one, so Darius’s first step is to ask her. Until there is one, no member stories or photos go out. Trainer spotlights, tips and club events can go ahead."}};
  const SEATED = { kick: "img/seated/kit.png?v=4", rosa: "img/seated/rosa.png?v=4", marco: "img/seated/marco.png?v=3", sofia: "img/seated/sofia.png?v=3", maya: "img/seated/maya.png?v=3", elena: "img/seated/elena.png?v=3", luna: "img/seated/luna.png?v=4" }; // full-body seated photos for one-on-ones in the office
  const FACE = k => ["kick", "rosa", "marco", "sofia", "maya", "elena", "luna"].includes(k) ? "img/" + k + ".jpg?v=5" : "img/empty.svg";

  const WORDS = {
    en: { closed: "The voices need the full team room link, the one that ends with #room= and a long code. Open that link once on this computer, and after that this plain address will open the full room too.", ready: n => n + " will join. All of them are AI. Once it starts, just talk. The room listens the whole time, you can cut in whenever you like, and the team can ask each other questions. Tap Mute to pause the mic. To meet with just one person in your office, tap her face.", start: "Start the meeting", bringing: "Bringing everyone in", allow: "If your browser asks for the microphone, choose Allow.",
          nobody: "Nobody could join. Ask Claude for a fresh link.", retry: "Try again", talk: "Mute", unmute: "Unmute", round: "Hear from everyone", next: "Next", type: "Or type", ph: "Say something to the team", phoff: "Type to the team (voice isn't available in this browser)", send: "Send",
          said: "What was said", copy: "Copy", copied: "Copied", close: "Close", end: "End meeting", listening: "Listening.", nickin: "Nick is in the meeting", hush: "Stop her", spk: "Room speaker", hp: "Headphones", meet: "Meet Nick", meetdone: "The interview with Nick is done. Open What was said and tap Copy to keep the transcript.", full: "Full screen", unfull: "Exit full screen", nickout: "Nick is not in the meeting", floor: "The floor is yours. Just talk.", muted: "Your mic is off. Tap Unmute to talk.", blocked: "Your browser blocked the microphone. Click the mic or lock icon in the address bar, choose Allow, then tap Unmute.", novoice: "This browser can't listen. Open the link in Chrome on a computer, or type below.",
          thinking: "Thinking", speaking: "Speaking", left: "Left", soon: "Voice coming soon", noanswer: "Didn't answer", over: "Meeting over", copyfirst: " Copy what was said before you close this tab.", allleft: "Everyone has left.", timeup: "The time ran out.", len: "Meeting length", duo: "Two-on-one", duoon: "Two-on-one: tap two faces", duopick: n => "Now tap a second person to join " + n + ".", with2: (a, b) => "Meeting with " + a + " and " + b, with3: (a, b, c) => "Conference room with " + a + ", " + b + " and " + c, trio: "Three-on-one", trioon: "Three-on-one: tap three faces", pickmore: (names, n) => "Now tap " + (n === 1 ? "one more person" : "two more people") + " to join " + names + ".", onemin: "One minute left in this meeting.", gone: "Everyone has left. The time may have run out." },
    es: { closed: "Las voces necesitan el enlace completo de la sala, el que termina en #room= y un código largo. Abre ese enlace una vez en esta computadora, y después esta dirección sencilla también abrirá la sala completa.", ready: n => "Se unirán " + n + ". Todos son IA. Cuando empiece, solo habla. La sala escucha todo el tiempo, puedes interrumpir cuando quieras, y el equipo puede hacerse preguntas entre sí. Toca Silenciar para pausar el micrófono. Para reunirte a solas con una persona en tu oficina, toca su cara.", start: "Empezar la reunión", bringing: "Llamando a todos", allow: "Si el navegador pide el micrófono, elige Permitir.",
          nobody: "Nadie pudo entrar. Pídele a Claude un enlace nuevo.", retry: "Intentar otra vez", talk: "Silenciar", unmute: "Activar micrófono", round: "Escuchar a todos", next: "Siguiente", type: "O escribe", ph: "Dile algo al equipo", phoff: "Escríbele al equipo (la voz no funciona en este navegador)", send: "Enviar",
          said: "Lo que se dijo", copy: "Copiar", copied: "Copiado", close: "Cerrar", end: "Terminar reunión", listening: "Escuchando.", nickin: "Nick está en la reunión", hush: "Detenerla", spk: "Bocina del salón", hp: "Audífonos", meet: "Conocer a Nick", meetdone: "La entrevista con Nick terminó. Abre Lo que se dijo y toca Copiar para guardar la transcripción.", full: "Pantalla completa", unfull: "Salir de pantalla completa", nickout: "Nick no está en la reunión", floor: "Tienes la palabra. Solo habla.", muted: "Tu micrófono está apagado. Toca Activar micrófono para hablar.", blocked: "El navegador bloqueó el micrófono. Toca el ícono del micrófono o del candado en la barra de direcciones, elige Permitir y toca Activar micrófono.", novoice: "Este navegador no puede escuchar. Abre el enlace en Chrome en una computadora, o escribe abajo.",
          thinking: "Pensando", speaking: "Hablando", left: "Se fue", soon: "Voz muy pronto", noanswer: "No respondió", over: "Reunión terminada", copyfirst: " Copia lo que se dijo antes de cerrar esta pestaña.", allleft: "Todos se fueron.", timeup: "Se acabó el tiempo.", len: "Duración de la reunión", duo: "Dos a uno", duoon: "Dos a uno: toca dos caras", duopick: n => "Ahora toca a otra persona para unirse a " + n + ".", with2: (a, b) => "Reunión con " + a + " y " + b, with3: (a, b, c) => "Sala de juntas con " + a + ", " + b + " y " + c, trio: "Tres a uno", trioon: "Tres a uno: toca tres caras", pickmore: (names, n) => "Ahora toca " + (n === 1 ? "a una persona más" : "a dos personas más") + " para unirse a " + names + ".", onemin: "Queda un minuto de esta reunión.", gone: "Todos se fueron. Puede que se haya acabado el tiempo." },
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
  let raw = location.hash.slice(1); try { raw = decodeURIComponent(raw); } catch (e) {}
  if (!raw) { try { const saved = localStorage.getItem("crunch-room-link"); if (saved && /^room=/.test(saved)) raw = saved; } catch (e) {} } // this computer opened the room before: the plain address works too
  const kept = /^room=/.test(raw);
  if (kept) { try { const h = raw.slice(5).replace(/[^A-Za-z0-9+/=_-]/g, ""); pack = standing(h + "===".slice((h.length + 3) % 4)); if (pack) localStorage.setItem("crunch-room-link", "room=" + h); } catch (e) { pack = null; } }
  else {
    if (raw) history.replaceState(null, "", location.pathname);
    try { if (raw) { pack = await unpack(raw); sessionStorage.setItem("crunch-team", JSON.stringify(pack)); } else pack = JSON.parse(sessionStorage.getItem("crunch-team")); } catch (e) { pack = null; }
  }
  const valid = pack && Array.isArray(pack.team) && pack.team.length && pack.team.every(p => p && OK.test(p.url) && SEATS.some(s => s.k === p.k));

  const host = "Kalombo";
  let mins = +localStorage.getItem("crunch-room-mins"); if (![15, 30, 45, 60].includes(mins)) mins = 30; // he picks the length on the opening screen
  let LIMIT = mins * 60, warned = false;
  let phones = localStorage.getItem("crunchroom-phones") === "1"; // headphones: fast voice cut-in; off = room speaker mode
  let nick = false; // Nick (Nicolas Catapano, PT manager) sitting in, set by the button
  let solo = null; // set when Kalombo taps one face for a private one-on-one
  let duo = false, duoFirst = null, office = false; // two-on-one in his office: he taps two faces
  let grp = 0, picks = []; // 2 = two-on-one in his office, 3 = three-on-one in the conference room
  let team = valid ? SEATS.filter(s => pack.team.some(p => p.k === s.k)).map(s => ({ ...s, url: pack.team.find(p => p.k === s.k).url, seen: 0, turn: null, floorId: 0, ws: null, rate: 16000 })) : [];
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
          ready = true; clearTimeout(t); ws.send(JSON.stringify({ type: "contextual_update", text: "nick_present: " + (nick ? "yes" : "no") })); ws.send(JSON.stringify({ type: "contextual_update", text: "meeting_length_minutes: " + mins })); res(p); return;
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
      const a = m.audio_event; p.lastEvent = Math.max(p.lastEvent || 0, a.event_id);
      if (a.event_id < p.floorId || a.event_id <= (t.minEvent || 0) || !a.audio_base_64) return;
      if (t.after == null) t.after = a.event_id - 1;
      t.chunks.push(pcm(a.audio_base_64)); t.last = Date.now(); if (t === current) feed();
    } else if (m.type === "agent_response") {
      fxText(p.n, m.agent_response_event.agent_response || "");
      const s = (m.agent_response_event.agent_response || "").replace(/\[[a-z ]+\]/gi, "").replace(/^\s*(team meeting|reunión de equipo)[.:]\s*/i, "").replace(/\s+/g, " ").trim(); if (!s) return;
      t.text = t.text && !s.startsWith(t.text) ? t.text + " " + s : s; t.said = t.last = Date.now();
      if (!t.entry) { t.entry = { who: p.n, text: t.text, c: p.c, heard: false }; log.push(t.entry); } else t.entry.text = t.text;
      if (t === current) { show(t); handoff(t); }
      next();
    } else if (m.type === "agent_response_complete") { if (t.said) { t.complete = true; settle(); } }
  }

  /* ---------- whose turn it is ---------- */
  // How a good meeting sounds: short answers, one voice at a time, nobody answering for someone else.
  const TALK = "Speak to " + host + " directly, the way a sharp teammate talks in a meeting: about 20 seconds, one to three short spoken sentences, under 50 words, unless he says go deeper or asks for detail or a list. Answer exactly what he asked, lead with the answer, give your strongest recommendation first, and stop. Say your name and job title only the first time you speak in a meeting; after that never open with your name or title. Don't repeat what you or a teammate already said. If you don't have something, say so in one sentence and say how you will get it. If he says hold, stop. ";
  const TURNS = "Only the person " + host + " is talking to answers. Everyone else waits their turn: if you have something to add, the room raises your hand and you follow up right after, when called on. Never cut in and never answer a question meant for someone else. If what he asked belongs to a teammate's lane, say so in one short sentence and ask that teammate by name. Sofía moderates group meetings: when " + host + " asks the whole team, she keeps it to one voice at a time. ";
  function about() {
    if (solo) return "Today is " + new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) + ". " +
      "This is a private one-on-one meeting in " + host + "'s office at Crunch Pembroke Pines. Only you and " + host + ", the assistant general manager, are here; no teammates are in this meeting. " + host + " makes every final call. " +
      "The team's goal is to drive personal training revenue. " + TALK + host + " can cut in at any time, and his word comes first. " +
      "Nothing starts by itself, and nobody outside this room is contacted. No member names or details are shared here.";
    return "Today is " + new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) + ". " +
      "This is a team huddle for Crunch Pembroke Pines in the team room. " + host + ", the assistant general manager, runs it and makes every final call. " +
      "The team's goal is to drive personal training revenue. " + TALK + TURNS +
      "Sofía, the PT Desk Manager, is the team leader of the Hive. " +
      "Everyone in the room hears everything that is said. You may ask one teammate a question by name, for example \"Rosa, what do you see?\", and they will answer you. Do it only when it helps " + host + ", and answer a teammate who asks you something. " + host + " can cut in at any time, and his word comes first. " +
      "Nothing starts by itself, and nobody outside this room is contacted. No member names or details are shared here.";
  }
  // How long the meeting is and how much is left, so each agent can pace to the close.
  const timeLine = () => { const used = t0 ? Math.floor((Date.now() - t0) / 60000) : 0, left = Math.max(0, mins - used); return "meeting_length_minutes: " + mins + ". minutes_left: " + left + (left <= 1 ? ". The meeting ends in about a minute: wrap up now." : "."); };
  const nickLine = () => nick
    ? "nick_present: yes"
    : "nick_present: no";
  const tongue = () => lang === "es"
    ? "IDIOMA: Kalombo está hablando en español. Responde todo en español latinoamericano neutro y cálido, de la primera a la última palabra. No cambies al inglés en ningún momento, aunque estas instrucciones y notas estén en inglés; traduce tú lo que haga falta. Sigue en español en esta reunión hasta que Kalombo cambie al inglés."
    : "LANGUAGE: Kalombo is speaking English right now. Answer entirely in English, from the first word to the last.";
  function ask(p, why) {
    const news = log.slice(p.seen).filter(x => x.who !== p.n && !x.side).map(x => x.who + ": " + x.text + (x.cut ? " (cut short)" : "")).join("\n");
    const first = !p.met; p.met = true; p.seen = log.length;
    const parts = ["Team meeting.", tongue()];
    if (first) { const j = JOB[p.k] || {}; parts.push((solo ? host + " is meeting with you one-on-one in his office" : office ? host + (team.length >= 3 ? " is meeting in the small conference room overlooking the HIIT zone with just three of the team: you, " : " is meeting in his office with just two of the team: you and ") + team.filter(x => x !== p).map(x => x.n + " (" + x.en + ")").join(", ") + ". Nobody else is here" : host + " is here in person, with " + team.map(x => x.n + " (" + x.en + ")").join(", ")) + ". You are " + p.n + ", " + p.en + ". " + about() + "\n\nHow the Hive works: " + HIVE + "\n\nYour job description: " + (j.about || "") + " " + (j.stake || "")); }
    if (news) parts.push("Said since you last spoke:\n" + news);
    parts.push(first ? "This is your first time speaking in this meeting: give your name and job title in a few words, then the answer." : "You already introduced yourself. Don't say your name or job title. Start straight with the answer.");
    const deep = Date.now() < deepUntil; parts.push(deep ? host + " asked for more depth: you may take up to a minute." : "Keep it to about 20 seconds.");
    if (p.unheard) parts.push(host + " spoke up before anyone heard your last answer. Say it again only if it still matters.");
    p.unheard = false;
    parts.push(nickLine());
    parts.push(timeLine());
    parts.push(tongue());
    parts.push((why ? why + " " : "") + "It's your turn.");
    const t = { p, why, chunks: [], text: "", at: Date.now(), last: 0, minEvent: p.lastEvent || 0, deep, played: 0, asked: lastHostAt }; p.turn = t;
    if (!send(p, { type: "user_message", text: parts.join("\n\n") })) t.failed = true;
    return t;
  }
  // A round ("Hear from everyone"): everyone in lane order, each finishing before the next. Only "stop" or "wait" breaks in.
  let roundOn = false;
  // Meet Nick: each agent introduces herself to Nick, then each asks him how he works, one at a time, and he answers.
  let meet = null, lastDone = null, meetDoneMsg, paused = null;
  const nickIntro = p => "Nick (Nicolas Catapano), the PT manager the whole team answers to, is here to meet the team. Introduce yourself to Nick in about 20 seconds, three short spoken sentences: your name and job title (" + p.en + "), what you do for the trainers, and one way you will help him. Speak to Nick by name. Don't ask him anything yet, and don't ask a teammate anything; the next teammate speaks after you.";
  function startMeet() {
    if (!live) return; paused = null; setNick(true); clearFloor(); hops = HOPS; roundOn = true;
    meet = { phase: "intro", i: 0, order: team.filter(p => p.ws) };
    queue = meet.order.map(p => ({ p, why: nickIntro(p) })); next();
  }
  function askNick() {
    while (meet && meet.i < meet.order.length && !meet.order[meet.i].ws) meet.i++;
    if (!meet || meet.i >= meet.order.length) { meet = null; meetDoneMsg = W().meetdone; return false; }
    meet.phase = "asked";
    call([meet.order[meet.i]], "Now the team is interviewing Nick, to learn how he works and how to work with him. Ask Nick ONE short question about how he works, from your own job's point of view: for example how he wants updates from you, what matters most to him, what he expects from your lane, or how you can best help him reach $50,000 a month. Don't repeat a question a teammate already asked. Ask it in one or two sentences, end with the question, then stop and let him answer.");
    return true;
  }
  function meetStep() {
    if (!meet || paused) return false;
    if (meet.phase === "intro") { meet.i = 0; return askNick(); }
    if (meet.phase === "reply") { if (lastDone && /\?\s*["”]?\s*$/.test(lastDone.text || "")) { meet.phase = "followed"; return false; } meet.i++; return askNick(); }
    if (meet.phase === "thanked") { meet.i++; return askNick(); }
    return false; // waiting for Nick to answer
  }
  function startRound() { paused = null; clearFloor(); hops = HOPS; roundOn = true; queue = team.filter(p => p.ws).map(p => ({ p, why: intro(p) })); next(); }
  const ROUND = /\b(introduce|introductions|hear from everyone|roll call|go around|around the room|present(e|a)n(se)?|presentaci[oó]n|cada una|una por una|one by one|one at a time)\b/;
  function next() {
    if (over) return;
    if (!current) {
      if (ahead) { current = ahead; ahead = null; } else if (queue.length) { const q = queue.shift(); current = ask(q.p, q.why); }
      if (current) { seats(); current.shown = false; show(current); feed(); settle(); }
      else { roundOn = false; if (!meetStep()) quiet(meetDoneMsg); meetDoneMsg = undefined; }
    }
    if (current && current.said && !ahead && queue.length) { const q = queue.shift(); ahead = ask(q.p, q.why); }
  }
  function stopTurn(t, unheard) { if (!t) return; t.dead = true; if (t.p.turn === t) t.p.turn = null; if (unheard && t.entry) { log.splice(log.indexOf(t.entry), 1); team.forEach(x => { x.seen = Math.min(x.seen, log.length); }); t.p.unheard = true; } else if (unheard) t.p.unheard = true; }
  function clearFloor() {
    if (current) { if (current.entry && !current.finished) current.entry.cut = true; stopTurn(current, !current.entry || !current.entry.heard); }
    stopTurn(ahead, true); current = ahead = null; queue = []; hush();
  }
  // When an agent asks a teammate a question by name, that teammate answers next. A few hops per thing Kalombo says, so it can't loop.
  let hops = 0; const HOPS = 2;
  function handoff(t) {
    if (t.handed || hops >= HOPS) return;
    const asked = t.text.split(/(?<=[.!?¿¡])\s+/).filter(x => /\?/.test(x)).map(x => " " + plain(x).replace(/[^a-z0-9 ]/g, " ") + " ").join(" ");
    const to = team.find(p => p !== t.p && p.ws && asked.includes(" " + plain(p.n) + " "));
    if (!to) return;
    t.handed = true; hops++; flight("hand-off", { from: t.p.n, to: to.n });
    queue = queue.filter(q => q.p !== to);
    if (ahead && ahead.p !== to) { queue.unshift({ p: ahead.p, why: ahead.why }); stopTurn(ahead, true); ahead = null; }
    if (!ahead) queue.unshift({ p: to, why: t.p.n + " just asked you a question. Answer " + t.p.n + " directly." });
  }
  function call(people, why) { queue = people.filter(p => p.ws).map(p => ({ p, why })); next(); }
  // When he says who a question is for ("that was for Rosa", "answer that, Rosa", "Rosa, you answer"), only she answers.
  function addressee(text) {
    const s = " " + plain(text).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ") + " ";
    for (const p of team) for (const a of p.alias) {
      const A = " " + a + " ";
      if (new RegExp(" (for|to|answer|answer that|answer this|asking|ask|talking to|question for|meant for|para|a ti|contesta|responde) " + a + " ").test(s)) return p;
      if (new RegExp(" " + a + " (answer|you answer|go ahead|what do you|can you|could you|do you|contesta|responde) ").test(s) && s.indexOf(A) < 12 && team.filter(q => q.alias.some(b => s.includes(" " + b + " "))).length === 1) return p; // "Rosa and Maya, what do you think" is for both
    }
    return null;
  }
  let pickHow = "", oneWhy = "", deepUntil = 0, lastHostAt = 0, follows = 0, hands = [];
  const DEEP = / (go deeper|deeper|more detail|in detail|tell me more|walk me through|explain|break it down|step by step|full list|mas detalle|en detalle|profundiza|explica|explicame) /;
  const ALL = / (everyone|everybody|all of you|each of you|the team|you all|y all|you guys|both of you|you two|you both|all three|all of us|todos|todas|todo el equipo|cada uno|cada una|ustedes|las dos|los dos|ambas|ambos) /;
  // Nobody named: one person answers, like a real meeting. The one he is answering (her last line was a question to him),
  // else the teammate whose lane it is, else whoever spoke last, else Sofía as team leader.
  function chooseOne(text) {
    const here = team.filter(p => p.ws); if (here.length <= 1) return here.length ? here : team;
    const s = " " + plain(text).replace(/[^a-z0-9 ]/g, " ") + " ";
    const last = lastDone && lastDone.p && lastDone.p.ws && Date.now() - (lastDone.last || lastDone.at || 0) < 90000 ? lastDone : null;
    const lane = here.filter(p => LANE[p.k] && LANE[p.k].test(s));
    const short = words(text).length <= 6 || REPLY.test(words(text).join(" "));
    if (last && /\?\s*["”]?\s*$/.test(last.text || "") && (short || !lane.length)) { pickHow = "answering her question"; return [last.p]; }
    if (lane.length) { pickHow = "lane owner"; return [last && lane.includes(last.p) ? last.p : lane[0]]; }
    if (last) { pickHow = "last speaker"; return [last.p]; }
    pickHow = "team leader"; return [here.find(p => p.k === "sofia") || here[0]];
  }
  function pick(text) {
    const s = " " + plain(text).replace(/[^a-z0-9 ]/g, " ") + " ";
    const greet = /^ (good morning|good afternoon|good evening|morning|hi|hello|hey|buenos dias|buenas tardes|buenas noches|buenas|hola)( (everyone|everybody|team|guys|all|y all|you all|todos|equipo|chicas|chicos))? (how are you|how is everyone|how are we|como estan)?\s*$/.test(s.replace(/ +/g, " "));
    if (greet) { pickHow = "greeting"; return [team.find(p => p.ws && p.k === "sofia") || (lastDone && lastDone.p) || team[0]]; } // a hello gets one hello back, not seven
    if (ALL.test(s)) { pickHow = "everyone"; return team; }
    const to = addressee(text); if (to) { pickHow = "named (for)"; return [to]; }
    const hit = team.filter(p => p.alias.some(a => s.includes(" " + a + " ")));
    if (hit.length) { pickHow = "named"; return hit; }
    pickHow = "nobody named: " + oneWhy; return chooseOne(text);
  }
  function hostSays(text) {
    text = fixName(text);
    if (herWords(text) && echo(text)) { flight("echo", { text: text.slice(0, 50) }); return; }
    { const w = words(text), out = new Set(heardOut.flatMap(t => words(t.text || ""))); if (w.length && w.length <= 3 && Date.now() - lastAud < 4000 && w.every(x => out.has(x))) return; }
    text = text.replace(/\s+/g, " ").trim(); if (!text) return;
    { // "mm hm", "uh huh", a lone "yeah" or "okay": listening sounds, from him or anyone in the room. They answer her only when she just asked him something.
      const w = words(text), asked = lastDone && /\?\s*["”]?\s*$/.test(lastDone.text || "") && Date.now() - (lastDone.last || lastDone.at || 0) < 20000 && !current;
      if (w.length && w.length <= 2 && w.every(x => FILL.has(x)) && !(asked && !w.every(x => HUM.has(x)))) { flight("listening sound", { text }); return; }
    }
    const fromNick = !!meet && meet.phase !== "intro";
    write({ who: fromNick ? "Nick" : host, text, heard: true }); lastHostAt = Date.now(); follows = 0; hands = [];
    if (DEEP.test(" " + plain(text) + " ")) deepUntil = Date.now() + 60000;
    fxText(fromNick ? "Nick" : host, text);
    const pl = " " + plain(text).replace(/[^a-z0-9 ]/g, " ") + " ";
    const toEs = / (in spanish|en espanol|hablen en espanol|habla en espanol|spanish please|speak spanish) /.test(pl) || (lang === "en" && (pl.match(/ (que|por|para|como|esta|hola|todos|ustedes|equipo|gracias|ahora|quiero|nuestro|bienvenidos) /g) || []).length >= 2);
    const toEn = / (in english|en ingles|english please|speak english|hablen en ingles) /.test(pl);
    if (toEn && lang !== "en") setLang("en"); else if (toEs && lang !== "es") setLang("es");
    const to1 = addressee(text), named = to1 ? [to1] : team.filter(p => p.alias.some(a => (" " + plain(text).replace(/[^a-z0-9 ]/g, " ") + " ").includes(" " + a + " ")));
    const c = cutIn && Date.now() - cutIn.at < 20000 ? cutIn : null; cutIn = null;
    if (ROUND.test(plain(text)) && named.length !== 1) { if (/ (nick|nicholas|nicolas) /.test(pl)) startMeet(); else startRound(); return; }
    const keepRound = roundOn && !c ? [...(current && !current.said ? [{ p: current.p, why: current.why }] : []), ...(ahead ? [{ p: ahead.p, why: ahead.why }] : []), ...queue.map(q => ({ p: q.p, why: q.why }))] : [];
    roundOn = false; clearFloor(); hops = 0;
    const justStop = CUT.test(plain(text)) && words(text).length <= 3;
    if (c && justStop) { if (c.round) paused = [...(c.p && c.p.ws ? [{ p: c.p, why: host + " stopped you a moment ago. Finish your introduction briefly, without starting over. " + (c.why || intro(c.p)) }] : []), ...c.rest]; quiet(); return; }
    if (!c && justStop) { if (keepRound.length) paused = keepRound; quiet(); return; }
    const goOn = / (go on|go ahead|continue|keep going|carry on|next|sigue|sigan|continua|continuen|adelante) /.test(pl) && words(text).length <= 4;
    if (paused && goOn && !named.length) { const q = paused; paused = null; roundOn = true; hops = HOPS; queue = q.filter(x => x.p.ws); next(); return; }
    if (fromNick && !named.length && !ROUND.test(plain(text))) {
      const asker = meet.order[meet.i];
      if (asker && asker.ws) {
        if (meet.phase === "asked") { meet.phase = "reply"; call([asker], "Nick just answered your question (see above). If one short follow-up would really help you work with him, ask it in one sentence and end with a question mark. Otherwise thank him in one short sentence and say in a few words how you will use what he said."); }
        else if (meet.phase === "followed") { meet.phase = "thanked"; call([asker], "Nick answered your follow-up (see above). Thank him in one short sentence and say how you will use it. No more questions."); }
        else call([asker], "Nick added something (see above). Respond to it in one short sentence. Don't ask him another question.");
        return;
      }
    }
    const everyone = ALL.test(pl);
    if (c && c.p && c.p.ws && !named.length && !everyone) {
      const why = host + " cut in while you were speaking. Answer what he just said, directly." + (c.round ? " Then finish your own introduction briefly, in the language he is using now, without starting over. " + (c.why || intro(c.p)) : "");
      call([c.p], why);
      if (c.round && c.rest.length) { roundOn = true; hops = HOPS; queue.push(...c.rest.filter(q => q.p.ws)); next(); }
      return;
    }
    const who = pick(text); flight("asked", { text: text.slice(0, 80), to: who.map(p => p.n).join(", "), how: pickHow });
    if (c && c.round && c.p && c.p.ws && who.length === 1 && who[0] === c.p) call(who, host + " cut in while you were speaking. Answer what he just said, directly. Then finish your own introduction briefly, without starting over. " + (c.why || intro(c.p)));
    else call(who);
    if (c && c.round) { const left = [...(c.p && !who.includes(c.p) ? [{ p: c.p, why: "You were cut off a moment ago. Finish your introduction briefly, without starting over. " + (c.why || intro(c.p)) }] : []), ...c.rest].filter(q => q.p.ws && !who.includes(q.p)); if (left.length) { roundOn = true; hops = HOPS; queue.push(...left); next(); } }
    if (paused) { const left = paused.filter(q => q.p.ws && !who.includes(q.p)); paused = null; if (left.length) { roundOn = true; hops = HOPS; queue.push(...left); next(); } }
    if (keepRound.length && !justStop) { const left = keepRound.filter(q => q.p.ws && !who.includes(q.p)); if (left.length) { roundOn = true; hops = HOPS; queue.push(...left); next(); } }
  }

  /* ---------- sound ---------- */
  let playing = [], cursor = 0;
  function feed() {
    const t = current; if (!t || !ctx) return;
    while (t.chunks.length) {
      const c = t.chunks.shift(); if (!c.length) continue;
      if (t.capped) continue;
      if (t.played > (t.deep ? 75 : solo ? 60 : 30) && !roundOn && !meet) { t.capped = true; t.chunks = []; flight("time limit", { who: t.p.n, secs: Math.round(t.played) }); if (t.entry) t.entry.capped = true; continue; } // past her talk time: she ends where she is and the floor goes back to him
      t.played += c.length / (t.p.rate || 16000);
      if (!t.firstAt) { t.firstAt = Date.now(); flight("spoke", { who: t.p.n, wait: t.asked ? ((t.firstAt - t.asked) / 1000).toFixed(1) : "" }); }
      const b = ctx.createBuffer(1, c.length, t.p.rate), d = b.getChannelData(0); for (let i = 0; i < c.length; i++) d[i] = c[i] / 32768;
      const s = ctx.createBufferSource(); s.buffer = b; s.connect(outBus || ctx.destination);
      cursor = Math.max(cursor, ctx.currentTime + 0.06); s.start(cursor); cursor += b.duration; playing.push(s);
      if (!heardOut.includes(t)) heardOut.push(t); t.until = Date.now() + (cursor - ctx.currentTime) * 1000 + 6000;
      s.onended = () => { playing = playing.filter(x => x !== s); };
    }
  }
  const heardOut = []; // what came out of the speakers lately
  const audible = () => !!ctx && (playing.length > 0 || ctx.currentTime < cursor + 0.3);
  function hush() { playing.forEach(s => { try { s.stop(); } catch (e) {} }); playing = []; cursor = 0; }
  function settle() {
    const t = current; if (!t || over) return;
    const now = Date.now(), quietFor = now - (t.last || t.at);
    let done = false;
    if (t.failed || (!t.said && now - t.at > 30000)) { t.p.note = "noanswer"; done = true; }
    else if (t.said) done = (!ctx || ctx.currentTime >= cursor + 0.05) && !t.chunks.length && (t.complete ? quietFor > 250 : quietFor > 2500);
    if (done) { lastDone = t; t.finished = true; if (t.p.turn === t) t.p.turn = null; current = null; if (t.said) { flight("done", { who: t.p.n, secs: Math.round(t.played || 0), capped: !!t.capped }); raise(t); } seats(); next(); }
  }

  /* ---------- waiting your turn ---------- */
  // A teammate whose lane just came up raises her hand instead of cutting in. When the answer is over and he stays quiet
  // for a moment, the floor goes to her for a short follow-up, one per thing he says. Saying anything takes the floor back.
  function raise(t) {
    if (solo || roundOn || meet || !t.p) return;
    const said = " " + plain(t.text || "").replace(/[^a-z0-9 ]/g, " ") + " ";
    team.forEach(p => {
      if (p === t.p || !p.ws || hands.some(h => h.p === p) || queue.some(q => q.p === p) || (ahead && ahead.p === p)) return;
      if (LANE[p.k] && LANE[p.k].test(said)) { hands.push({ p, after: t.p.n, at: Date.now() }); fx.hands[p.k] = Date.now(); flight("hand up", { who: p.n, after: t.p.n }); }
    });
  }
  function followUp() {
    if (!live || solo || current || ahead || queue.length || roundOn || meet || paused || !hands.length || follows >= 1) return;
    if (Date.now() - lastHeard < 2500 || interim || finals.length || audible() || !lastDone || Date.now() - (lastDone.last || lastDone.at) < 2500) return;
    hands = hands.filter(h => h.p.ws && Date.now() - h.at < 20000); const h = hands.shift(); if (!h) return;
    follows++; fx.hands[h.p.k] = Date.now();
    write({ who: "Room", text: (lang === "es" ? h.p.n + " tiene algo que añadir." : h.p.n + " has something to add."), side: true });
    flight("follow-up", { who: h.p.n, after: h.after });
    call([h.p], "You waited your turn: " + h.after + " just answered, and your lane came up. Follow up on it in one or two short sentences with something new from your lane, and stop. If you have nothing new, say only that you have nothing to add.");
  }

  /* ---------- flight recorder ---------- */
  // Every moment that shows how the meeting flowed: who was asked and why, how long the wait was before she spoke,
  // how long she talked, who cut in, what was dropped as speaker echo. It goes out with "Copy", for the nightly review.
  const fl = [];
  function flight(kind, d) { if (!t0 && kind !== "check") return; fl.push(Object.assign({ at: t0 ? Math.round((Date.now() - t0) / 100) / 10 : 0, kind }, d || {})); if (fl.length > 600) fl.shift(); }
  function flightNotes() {
    if (!fl.length) return "";
    const waits = fl.filter(x => x.kind === "spoke" && x.wait !== "").map(x => +x.wait), talks = fl.filter(x => x.kind === "done").map(x => x.secs);
    const avg1 = a => a.length ? (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : "-";
    const count = k => fl.filter(x => x.kind === k).length;
    const sum = ["Room log (for the nightly review):",
      "turns " + talks.length + ", average wait before an answer " + avg1(waits) + " s (longest " + (waits.length ? Math.max(...waits).toFixed(1) : "-") + " s), average talk " + avg1(talks) + " s (longest " + (talks.length ? Math.max(...talks) : "-") + " s)",
      "cut-ins " + count("cut in") + ", time limits " + count("time limit") + ", follow-ups " + count("follow-up") + ", hands up " + count("hand up") + ", echo dropped " + count("echo") + ", hand-offs " + count("hand-off") + ", turns stacked " + count("stacked")];
    const line = x => x.at.toFixed(1) + "s " + x.kind + " " + Object.entries(x).filter(([k]) => k !== "at" && k !== "kind").map(([k, v]) => k + "=" + v).join(" ");
    return "\n\n" + sum.join("\n") + "\n" + fl.map(line).join("\n");
  }
  // Pre-flight: a short, quiet tone through the speakers while the room listens, to see how much comes back,
  // plus the mic and how many voices answered. Said in one line before the meeting starts. Costs nothing.
  async function preflight() {
    const ready = team.filter(p => p.ws && p.ws.readyState === 1).length;
    let echoLvl = "unknown";
    if (ctx && micA && outBus) {
      try {
        const before = []; for (let i = 0; i < 6; i++) { before.push(rms(micA)); await new Promise(r => setTimeout(r, 40)); }
        const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; g.gain.value = 0.0001; o.connect(g); g.connect(outBus);
        o.start(); g.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.05);
        const during = []; for (let i = 0; i < 8; i++) { await new Promise(r => setTimeout(r, 40)); during.push(rms(micA)); }
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05); setTimeout(() => { try { o.stop(); } catch (e) {} }, 120);
        const b = avg(before) || 1e-4, d = avg(during.slice(2)), r = d / b;
        echoLvl = r > 4 ? "high" : r > 1.8 ? "medium" : "low";
        if (echoLvl === "high") touchy = Math.max(touchy, 1.3); // a loud room speaker: be slower to call her echo a person
      } catch (e) {}
    }
    const mic0 = blocked ? (lang === "es" ? "micrófono bloqueado" : "mic blocked") : micA ? (lang === "es" ? "micrófono listo" : "mic ready") : (lang === "es" ? "sin micrófono" : "no mic");
    const ec = { high: lang === "es" ? "eco de la bocina alto, filtro de eco activo" : "speaker echo high, echo guard on", medium: lang === "es" ? "eco de la bocina medio, filtro de eco activo" : "speaker echo medium, echo guard on", low: lang === "es" ? "eco bajo" : "speaker echo low", unknown: lang === "es" ? "eco sin medir" : "echo not measured" }[echoLvl];
    const v = (lang === "es" ? ready + " de " + team.length + " voces listas" : ready + " of " + team.length + " voices ready");
    const line = (lang === "es" ? "Revisión del salón: " : "Room check: ") + [mic0, v, ec].join(", ") + ".";
    flight("check", { mic: micA ? (blocked ? "blocked" : "ok") : "none", voices: ready + "/" + team.length, echo: echoLvl });
    write({ who: "Room", text: line, side: true, heard: true });
    $("why").textContent = line;
    return line;
  }

  /* ---------- the microphone ---------- */
  // The room listens the whole time. The browser's own speech recognition writes down what Kalombo says, in English or Spanish.
  // What the agents say comes out of the speakers too, so anything that matches their recent words is left out,
  // and when Kalombo speaks over an agent, she stops and the floor is his.
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let lastIdx = 0, cutIn = null;
  let muted = false, blocked = false, rec = null, base = 0, finals = [], interim = "", interimAt = -1, lastHeard = 0, lastFinal = false, restartAt = 0, fails = 0;
  const words = x => plain(fixName(x)).replace(/[^a-z0-9ñ ]/g, " ").split(/\s+/).filter(Boolean);
  // Small words both people use all the time ("I", "you", "the") say nothing about who spoke, so only the content words are compared.
  const STOPW = new Set("a an the i you he she we they it me my your our his her their them us is are was were be been am do does did to of in on at for with and or but so if that this these those what when where how why who can could would should will just yeah ok okay um uh like not no yes have has had there here then than about from as by up out get got go going know think want really very all some any one two maybe well right let lets im youre its thats dont el la los las un una y o que de en es por para con lo se no si yo tu mi su".split(" "));
  const cw = x => words(x).filter(w => w.length > 1 && !STOPW.has(w));
  const CUT = /\b(stop|wait|hold|hold on|hold up|hang on|pause|excuse me|espera|esperen|un momento|perdon|para|paren|alto)\b/;
  function echo(text) {
    const w = cw(text); if (!w.length) return audible(); // only small words: his if she is quiet
    const now = Date.now(); while (heardOut.length && heardOut[0].until < now && heardOut[0] !== current) heardOut.shift();
    const out = new Set(heardOut.flatMap(t => words(t.text || "")));
    if (!out.size) return false;
    const stems = new Set([...out].map(x => x.slice(0, 4)));
    const hit = w.filter(x => out.has(x) || (x.length > 3 && stems.has(x.slice(0, 4)))).length;
    if (audible()) {
      if (CUT.test(words(text).filter(x => !out.has(x)).join(" "))) return false; // a "stop" she didn't just say herself
      if (w.length < 3) return true; // too short to tell over a voice
      return hit / w.length >= 0.35; // speech recognition garbles the speakers, so a third of her words is enough to call it her
    }
    // She has stopped: a short answer to her own question shares her words ("yes, start with those"), so it stays his
    // unless he said back a stretch of her exact words.
    const said = words(text).join(" ");
    if (REPLY.test(said) && !heardOut.some(t => words(t.text || "").join(" ").includes(said))) return false;
    return hit >= Math.min(2, w.length) && hit / w.length >= 0.6 && (w.length > 1 || heardOut.some(t => words(t.text || "").join(" ").includes(said)));
  }
  const HUM = new Set("mm mmm hm hmm mhm mm-hm uh um ah oh huh eh er erm".split(" ")), FILL = new Set([...HUM, "yeah", "yea", "yep", "ok", "okay", "right", "sure", "cool", "nice", "wow", "si", "aja", "ya", "claro", "ajá"]);
  const REPLY = /^(yes|yeah|yep|yup|no|nope|nah|sure|ok|okay|go ahead|do it|please|si|claro|dale|correct|right|exactly|perfect|great|got it|sounds good|let s|lets|start|stop|hold)\b/;
  // A stop word counts only if she didn't just say it (or a word like it: "holding" comes back as "hold on").
  function cutWord(text) {
    const out = new Set([...heardOut, current].filter(Boolean).flatMap(t => words(t.text || ""))); const stems = new Set([...out].map(x => x.slice(0, 4)));
    return CUT.test(words(text).filter(x => !out.has(x) && !stems.has(x.slice(0, 4))).join(" "));
  }
  // Her last couple of seconds: the whole answer is in and almost played. Let her finish the sentence (usually her question), then take his words.
  const nearEnd = () => !!(current && current.complete && !current.chunks.length && ctx && cursor - ctx.currentTime < 2.2);
  // Words over her voice that aren't hers: her own name from him, a language switch, or a few words that barely match what she is saying.
  function overHer(text) {
    const w = cw(text); if (!w.length) return false;
    const out = new Set(heardOut.flatMap(t => words(t.text || ""))); const stems = new Set([...out].map(x => x.slice(0, 4)));
    const fresh = w.filter(x => !out.has(x) && !(x.length > 3 && stems.has(x.slice(0, 4))));
    const who = current ? current.p : null;
    if (who && fresh.some(x => (who.alias || []).includes(x))) return true;
    if (/\b(spanish|espanol|english|ingles)\b/.test(fresh.join(" "))) return true;
    return phones ? w.length >= 2 && fresh.length / w.length >= 0.6 : w.length >= 3 && fresh.length / w.length >= 0.75;
  }
  // After a cut-in her voice can still trail into the mic: a line that is mostly her recent words is hers, not his.
  function herWords(text) {
    const w = cw(text); if (w.length < 3) return false;
    const out = new Set([...heardOut, current, ahead].filter(Boolean).flatMap(t => words(t.text || ""))); if (!out.size) return false;
    const stems = new Set([...out].map(x => x.slice(0, 4)));
    return w.filter(x => out.has(x) || (x.length > 3 && stems.has(x.slice(0, 4)))).length / w.length >= 0.7;
  }
  // Leading words that are hers (her echo before she went quiet) come off the front of what he said.
  function stripEcho(text, need) {
    const out = new Set([...heardOut, current, ahead].filter(Boolean).flatMap(t => words(t.text || ""))); if (!out.size) return text;
    const stems = new Set([...out].map(x => x.slice(0, 4)));
    const w = fixName(text).split(/\s+/).filter(Boolean);
    let score = 0, best = 0, cut = 0, hits = 0, bestHits = 0;
    for (let i = 0; i < w.length; i++) {
      const t = words(w[i])[0] || ""; if (!t) continue;
      const mine = out.has(t) || (t.length > 3 && stems.has(t.slice(0, 4)));
      if (mine) { score += STOPW.has(t) ? 0.5 : 1; if (!STOPW.has(t)) hits++; } else score -= STOPW.has(t) ? 0.5 : 2;
      if (score > best) { best = score; cut = i + 1; bestHits = hits; }
    }
    return bestHits >= (need || 1) && cut ? w.slice(cut).join(" ") : w.join(" ");
  }
  // Kalombo speaks over an agent: she stops at once, and his next words go to her.
  function bargeIn() {
    if (cutIn && Date.now() - cutIn.at < 1500) return;
    const who = current ? current.p : ahead ? ahead.p : queue.length ? queue[0].p : null;
    if (!who && !audible()) return;
    const mine = current && current.p === who ? current.why : ahead && ahead.p === who ? ahead.why : queue.length && queue[0].p === who ? queue[0].why : null;
    const rest = roundOn ? [...(ahead && ahead.p !== who ? [{ p: ahead.p, why: ahead.why }] : []), ...queue.map(q => ({ p: q.p, why: q.why }))].filter(q => q.p !== who) : [];
    cutIn = { at: Date.now(), p: who, round: roundOn, rest, why: mine }; flight("cut in", { over: who ? who.n : "speaker", secs: current && current.played ? Math.round(current.played) : "" }); hands = [];
    roundOn = false; clearFloor(); finals = finals.filter(f => !herWords(f)); if (interim && herWords(interim)) { interim = ""; interimAt = -1; } // keep what he already said
    face(null); $("name").textContent = host; $("name").style.color = ""; $("role").textContent = ""; $("words").textContent = W().listening;
  }
  // A level meter on the mic (with the browser's echo cancelling on), compared with what the speakers are playing.
  let micA = null, outA = null, outBus = null, floorLvl = 0.004, loud = 0, playedFor = 0, touchy = 1;
  const mHist = [], oHist = [], rHist = [];
  const rms = a => { const d = new Float32Array(a.fftSize); a.getFloatTimeDomainData(d); let x = 0; for (let i = 0; i < d.length; i++) x += d[i] * d[i]; return Math.sqrt(x / d.length); };
  const avg = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
  // Her echo is roughly a steady share of what the speakers play. Average both over about half a second (so a lag
  // between speaker and mic doesn't matter), learn that share from the last few seconds of her talking, and call it
  // Kalombo when the mic stays well above it for about a quarter second.
  function echoShare() { if (rHist.length < 20) return 1.2; const r = [...rHist].sort((x, y) => x - y); return Math.max(0.15, r[Math.floor(r.length * 0.9)]); }
  function meter() {
    if (!micA || !outA || !live || muted || blocked) return;
    const m = rms(micA), o = rms(outA);
    mHist.push(m); oHist.push(o); if (mHist.length > 10) { mHist.shift(); oHist.shift(); }
    const M = avg(mHist.slice(-5)), O = avg(oHist);
    if (!audible() && O < 0.003) { floorLvl = floorLvl * 0.95 + m * 0.05; loud = 0; playedFor = 0; return; }
    playedFor++;
    const share = echoShare(), guess = O * share + floorLvl;
    const hot = M > Math.max(guess * 2.2 * touchy, floorLvl * 4, 0.01);
    if (hot) loud++; else { loud = Math.max(0, loud - 1); if (O > 0.008 && playedFor > 2) { rHist.push(Math.min(3, avg(mHist) / O)); if (rHist.length > 160) rHist.shift(); } }
    if (phones && playedFor > 20 && loud >= 8) { loud = 0; bargeIn(); } // on room speakers the level check can't tell her echo from a person
  }
  const want = () => live && !over && SR && !muted && !blocked;
  function listen() {
    if (rec || !want() || Date.now() < restartAt) return;
    const r = new SR(); rec = r; base = 0; interim = ""; interimAt = -1;
    r.lang = lang === "es" ? "es-US" : "en-US"; r.continuous = true; r.interimResults = true;
    r.onstart = () => { fails = 0; };
    r.onresult = e => {
      if (rec !== r) return;
      const n = e.results.length; lastIdx = e.results[n - 1].isFinal ? n : n - 1;
      if (audible() && !cutIn) {
        // Her own voice comes back through the mic. Throw it away, unless he clearly says stop or wait.
        let heard = "";
        for (let i = e.resultIndex; i < n; i++) { const tr = stripEcho(e.results[i][0].transcript.trim(), 2); if (tr && !echo(tr)) heard += " " + tr; if (e.results[i].isFinal) base = Math.max(base, i + 1); } // every changed line, so his words are seen even when her echo lands after them
        const fin = e.results[n - 1].isFinal, hw = heard.trim();
        const stopIt = cutWord(heard) || overHer(heard);
        if (stopIt && nearEnd()) { // she is on her last words: don't cut her question off, keep what he said for right after
          const h = heard.trim(); if (h && !herWords(h)) { if (fin) finals.push(h); else { interim = h; interimAt = n - 1; } lastHeard = Date.now(); lastFinal = fin; }
          return;
        }
        if (fin && hw && words(hw).length >= 2 && !herWords(hw) && !stopIt) write({ who: host + " (over " + (current ? current.p.n : "the speaker") + ")", text: hw, heard: true, side: true });
        if (stopIt) {
          bargeIn(); // and keep what he said, so his words get an answer
          const h = heard.trim();
          if (h && !(CUT.test(plain(h)) && words(h).length <= 3)) { if (e.results[n - 1].isFinal) finals.push(h); else { interim = h; interimAt = n - 1; } lastHeard = Date.now(); lastFinal = e.results[n - 1].isFinal; }
        }
        return;
      }
      let saw = false; interim = ""; interimAt = -1;
      for (let i = Math.max(base, e.resultIndex); i < n; i++) {
        let tr = e.results[i][0].transcript.trim(); if (cutIn) tr = stripEcho(tr); else if (Date.now() - lastAud < 10000) tr = stripEcho(tr, 3); // her last words can still be in the mic's buffer
        const isEcho = cutIn ? herWords(tr) : echo(tr);
        if (e.results[i].isFinal) { base = i + 1; if (tr && !isEcho) { finals.push(tr); saw = true; lastFinal = true; } }
        else if (tr && !isEcho) { interim = tr; interimAt = i; saw = true; lastFinal = false; }
      }
      if (!saw) return;
      fxHost();
      if (pending && !cutIn) retract();
      lastHeard = Date.now();
      const said = [...finals, interim].join(" ").trim();
      if ((current || ahead || queue.length) && (finals.length || words(said).length >= 2 || CUT.test(plain(said)))) bargeIn();
      if (!current) { face(null); $("name").textContent = host; $("name").style.color = ""; $("role").textContent = ""; $("words").textContent = ""; }
    };
    r.onerror = e => { if (/not-allowed|service-not-allowed|audio-capture/.test(e.error)) { blocked = true; mic(); } };
    r.onend = () => { if (rec !== r) return; rec = null; fails++; restartAt = Date.now() + (fails > 3 ? 2000 : 250); };
    try { r.start(); } catch (e) { rec = null; restartAt = Date.now() + 1000; }
  }
  function stopListening() { const r = rec; rec = null; if (r) { try { r.abort(); } catch (e) {} } finals = []; interim = ""; }
  // Called every 200 ms: keep the mic on, and hand over what Kalombo said once he pauses.
  let lastAud = 0;
  // He only paused: more words came before she made a sound. Take back what was sent, so the whole sentence goes as one.
  let pending = null;
  function retract() {
    const pd = pending; pending = null;
    if (!pd || Date.now() - pd.at > 3000 || current !== pd.turn || !current || current.after != null || audible()) return false;
    if (pd.entry) { const i = log.indexOf(pd.entry); if (i >= 0) log.splice(i, 1); try { pd.entry.node.parentNode.remove(); } catch (e) {} team.forEach(x => { x.seen = Math.min(x.seen, log.length); }); }
    const t = current; t.dead = true; if (t.p.turn === t) t.p.turn = null; if (t.entry) { const j = log.indexOf(t.entry); if (j >= 0) log.splice(j, 1); team.forEach(x => { x.seen = Math.min(x.seen, log.length); }); } current = null; ahead && stopTurn(ahead, true); ahead = null; queue = [];
    finals.unshift(pd.text); return true;
  }
  function ear() {
    if (audible()) lastAud = Date.now();
    if (!want()) { if (rec) stopListening(); return; }
    listen();
    const said = [...finals, interim].join(" ").trim();
    if (!said) {
      // A cut-in with no words after it (a cough, a door): she picks up where she stopped.
      if (cutIn && Date.now() - cutIn.at > 5000 && Date.now() - lastHeard > 4000) {
        const c = cutIn; cutIn = null; touchy = Math.min(2, touchy * 1.3); // nobody spoke after all: that was her echo, so be harder to trigger
        if (c.p && c.p.ws) {
          const again = !(c.p.resumedAt && Date.now() - c.p.resumedAt < 60000); if (again) c.p.resumedAt = Date.now();
          if (c.round) { roundOn = true; hops = HOPS; queue = [...(again ? [{ p: c.p, why: "You were cut off by a noise in the room. Pick up where you stopped, briefly, without starting over. " + (c.why || intro(c.p)) }] : []), ...c.rest].filter(q => q.p.ws); next(); }
          else if (again) call([c.p], "You were cut off by a noise in the room, and " + host + " said nothing. Finish your thought in one short sentence, without starting over.");
          else quiet();
        }
      }
      return;
    }
    if (audible() && nearEnd() && !cutIn) return; // she is finishing her last sentence: his words go in right after
    if (Date.now() - lastHeard < (lastFinal ? 300 : 650)) return; // answer fast; if he was only pausing, his next words take this back (see retract)
    if (interim && interimAt >= 0) base = Math.max(base, interimAt + 1);
    finals = []; interim = ""; interimAt = -1;
    const before = current, n0 = log.length;
    hostSays(said);
    pending = current && current !== before ? { text: said, at: Date.now(), turn: current, entry: log.slice(n0).find(x => x.heard && (x.who === host || x.who === "Nick")) } : null;
  }
  function mic() {
    const b = $("talk");
    b.hidden = !SR; b.setAttribute("aria-pressed", String(muted || blocked)); b.textContent = muted || blocked ? W().unmute : W().talk;
    if (!live) return;
    if (!SR) { if (!current) quiet(W().novoice); return; }
    if (blocked) { stopListening(); if (!current) quiet(W().blocked); return; }
    if (muted) { stopListening(); if (!current) quiet(W().muted); return; }
    if (!current) quiet();
  }
  function toggleMic() { if (blocked) { blocked = false; muted = false; fails = 0; restartAt = 0; } else muted = !muted; mic(); }

  /* ---------- what is on the screen ---------- */
  // Once the meeting is live, a face stays on screen the whole time: the one-on-one agent, or whoever spoke last. Never the logo.
  let lastFace = null;
  // Office rooms: each seated agent takes a visitor chair's place (those chairs are painted out of the picture), and the desk hides the feet.
  // Pixel spots are in the 1280x720 room pictures. "r" uses the mirrored photo so the agent turns toward Kalombo.
  const ROOMS = {
    one: { bg: "img/office.jpg?v=5", desk: 558, spots: [{ cx: 445, top: 246, h: 480 }] },
    two: { bg: "img/office-duo.jpg?v=1", desk: 558, spots: [{ cx: 445, top: 246, h: 480 }, { cx: 885, top: 246, h: 480, r: true }] },
    three: { bg: "img/conference.jpg?v=1", desk: 560, spots: [{ cx: 330, top: 238, h: 450 }, { cx: 640, top: 226, h: 450 }, { cx: 950, top: 238, h: 450, r: true }] }
  };
  const roomOf = () => !office ? null : team.length >= 3 ? ROOMS.three : team.length === 2 ? ROOMS.two : ROOMS.one;
  const seatedSrc = (p, r) => p && SEATED[p.k] ? (r ? SEATED[p.k].replace(".png", "-r.png") : SEATED[p.k]) : null;
  const sitting = () => { const s = document.getElementById("sitter"); return !!(s && !s.hidden && s.children.length); };
  const sitImg = k => { const s = document.getElementById("sitter"); return s ? s.querySelector('img[data-k="' + k + '"]') : null; };
  function placeSit() {
    const box = document.getElementById("sitter"), R = roomOf(); if (!box || box.hidden || !R) return;
    const vw = innerWidth, vh = innerHeight, k = Math.max(vw / 1280, vh / 720), ox = (vw - 1280 * k) / 2, oy = (vh - 720 * k) / 2;
    box.style.top = oy + "px"; box.style.height = Math.round(R.desk * k) + "px";
    [...box.children].forEach((im, i) => { const sp = R.spots[i]; if (!sp || !im.naturalWidth) return; const hh = sp.h * k, ww = im.naturalWidth * hh / im.naturalHeight; im.style.height = hh + "px"; im.style.width = ww + "px"; im.style.top = sp.top * k + "px"; im.style.left = (ox + sp.cx * k - ww / 2) + "px"; });
  }
  function sit() {
    const box = document.getElementById("sitter"); if (!box) return;
    const R = roomOf(), list = R ? team.slice(0, R.spots.length).map((p, i) => ({ p, src: seatedSrc(p, R.spots[i].r) })) : [];
    const on = !!R && list.length > 0 && list.every(x => x.src) && innerWidth >= 720;
    box.hidden = !on; $("room").classList.toggle("sit", on);
    if (!on) return;
    const want = list.map(x => x.p.k).join(",");
    if (box.dataset.who !== want) { box.dataset.who = want; box.replaceChildren(...list.map(x => { const im = document.createElement("img"); im.alt = ""; im.dataset.k = x.p.k; im.style.setProperty("--c", x.p.c); im.onload = placeSit; im.src = x.src; return im; })); }
    placeSit();
  }
  addEventListener("resize", placeSit);
  function face(p) {
    if (p) lastFace = p; else if (live) p = solo || lastFace || team[0] || null;
    const seat = solo && p && p === solo && SEATED[p.k] && innerWidth < 720 ? SEATED[p.k] : null;
    $("face").src = seat || (p ? FACE(p.k) : "img/crunch-pt-logo.png"); $("face").alt = p ? p.n : "Crunch";
    $("screen").style.setProperty("--c", p ? p.c : "#ed7424"); $("screen").className = p ? (seat ? "seated" : "") : "logo";
    $("room").classList.toggle("seat", !!seat);
    sit();
    $("tag").textContent = p ? p.n : "";
  }
  function seats() {
    const shown = live ? team : [...team, ...empty];
    $("seats").replaceChildren(...shown.map(p => {
      const there = team.includes(p);
      const b = el("button", null, (current && current.p === p ? "on" : "") + (!there ? " soon" : live && !p.ws ? " gone" : ""));
      b.style.setProperty("--c", p.c); try { b.dataset.k = p.k; } catch (e) {}
      const pic = el("img"); pic.src = FACE(p.k); pic.alt = "";
      const status = !there ? p[lang] + " · " + W().soon : live && !p.ws ? W().left : current && current.p === p ? (current.said ? W().speaking : W().thinking) : p.note ? W()[p.note] : p[lang];
      b.append(pic, el("span", p.n), el("small", status));
      b.disabled = !there || (live && !p.ws);
      b.onclick = () => { if (!live) return; roundOn = false; clearFloor(); hops = 0; call([p], host + " turned to you."); };
      return b;
    }));
    $("faces").replaceChildren(...[...team, ...empty].map(p => { const here = team.includes(p); const f = el("figure", null, here ? "" : "soon"); f.style.setProperty("--c", p.c); const i = el("img"); i.src = FACE(p.k); i.alt = ""; f.append(i, el("figcaption", p.n), el("small", here ? p[lang] : p[lang] + " · " + W().soon));
      if (here && valid && !live && !over) { f.tabIndex = 0; f.setAttribute("role", "button"); f.setAttribute("aria-label", (lang === "es" ? "Reunión a solas con " : "One-on-one with ") + p.n); const pick = () => { if (!grp) return start(p); picks = picks.includes(p) ? picks.filter(x => x !== p) : [...picks, p]; if (picks.length >= grp) return start(picks.slice(0, grp)); seats(); $("why").textContent = picks.length ? W().pickmore(picks.map(x => x.n).join(" and "), grp - picks.length) : (grp === 3 ? W().trioon : W().duoon); }; f.onclick = pick; f.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } }; if (grp && picks.includes(p)) f.classList.add("picked"); }
      return f; }));
  }
  function write(x) {
    if (!log.includes(x)) log.push(x);
    const li = el("li"); li.style.setProperty("--c", x.c || ""); li.append(el("b", x.who), x.node = el("span", x.text)); $("log").append(li); $("log").scrollTop = 1e9;
  }
  function show(t) {
    face(t.p); $("name").textContent = t.p.n; $("name").style.color = t.p.c; $("role").textContent = t.p[lang]; $("words").textContent = ""; // captions stay off the screen; the words are in What was said
    if (t.entry && !t.entry.heard) { t.entry.heard = true; write(t.entry); } else if (t.entry && t.entry.node) t.entry.node.textContent = t.text;
    if (t.said && !t.shown) { t.shown = true; seats(); }
  }
  function quiet(msg) { seats(); face(null); $("name").textContent = ""; $("role").textContent = ""; $("words").textContent = msg || (!SR ? W().novoice : blocked ? W().blocked : muted ? W().muted : W().floor); }
  function left(p) { if (over) return; if (p.turn) { p.turn.failed = true; if (ahead === p.turn) ahead = null; } seats(); if (!team.some(x => x.ws)) finishAll(W().gone); }

  /* ---------- life in the faces: glow, tilt, nods, all drawn in the browser, no cost ---------- */
  const fx = { lvl: 0, hostAt: 0, look: 0, lean: 0, laugh: 0, energy: 0, nodAt: 0, hands: {}, last: {}, cues: [] };
  const CUE = {
    laugh: /\b(ha ?ha\w*|lol|jaja\w*|that'?s funny|hilarious)\b|\[(laughs?|laughing|chuckles?)\]/,
    lean: /\$\s?\d|\b\d[\d,.]*\s?(%|percent|pounds|lbs|k)\b|\b(win|won|closed|signed|goal|goals|record|fifty thousand|50k)\b/,
    hard: /\b(hurts?|pain|injur\w*|struggl\w*|hard time|tough|stress\w*|scared|worried|anxious|depress\w*|embarrass\w*|frustrat\w*|gave up|give up|passed away|divorce|surgery)\b/,
    no: /(^|[.!?,]\s*)(no|nope|nah)\b|\b(not quite|i disagree|that'?s not right|don'?t think so|can'?t afford|too expensive|no time|need to think|maybe later|not sure|on my own|not interested)\b/,
    agree: /\b(exactly|yes|yeah|yep|i agree|agreed|that'?s right|absolutely|great point|good point|for sure|definitely|sounds good|let'?s do it|sign me up|i'?m in|count me in|deal|i'?ll do it|exacto|de acuerdo|claro)\b/,
    energy: /!|\b(amazing|awesome|love it|excited|let'?s go|incredible|fantastic)\b/
  };
  const LANE = { kick: /\b(new members?|nmu|joins?|assign\w*|nuevos? (miembros?|socios?)|inscrip\w*)\b/, rosa: /\b(retention|renew\w*|cancel\w*|freez\w*|at risk|win ?back|retencion|renov\w*|congel\w*|en riesgo)\b/, marco: /\b(program\w*|nutrition|meal plans?|jerome|workouts?|nutricion|rutinas?|entrenamientos?)\b/, sofia: /\b(invoices?|past dues?|collected|payroll|revenue|contracts?|facturas?|morosos?|pagos? vencidos?|cobr\w*|nomina|ingresos|contratos?)\b/, maya: /\b(kickoffs?|sales|role ?play|closing|scorecard|hiring|consultations?|ventas?|cierres?|consultas?)\b/, elena: /\b(corporate|outreach|clinics?|companies|dealerships?|employers?|empresas?|corporativ\w*|clinicas?|concesionarios?)\b/, luna: /\b(content|stories|story|social media|posts?|spotlights?|contenido|historias?|redes sociales|publicaciones?)\b/ };
  const seatOf = k => document.querySelector('#seats button[data-k="' + k + '"]');
  const imgOf = k => { const si = sitting() && sitImg(k); if (si) return si; const b = seatOf(k); return b && b.querySelector("img"); };
  function listeners(who) { // the portraits that react to what someone just said
    const out = [];
    if (solo) { if (who !== solo.n) out.push(sitting() ? sitImg(solo.k) : $("face")); return out; }
    team.forEach(p => { if (p.n !== who && p.ws && !(current && current.p === p)) { const i = imgOf(p.k); if (i) out.push(i); } });
    return out;
  }
  const MOVES = {
    nod: [[{ transform: "rotateX(0deg)" }, { transform: "rotateX(9deg) translateY(2px)" }, { transform: "rotateX(0deg)" }], 650],
    agree: [[{ transform: "rotateX(0deg)" }, { transform: "rotateX(11deg) translateY(3px)" }, { transform: "rotateX(0deg)" }, { transform: "rotateX(11deg) translateY(3px)" }, { transform: "rotateX(0deg)" }], 1000],
    empathy: [[{ transform: "rotateX(0deg)" }, { transform: "rotateX(7deg) translateY(2px)" }, { transform: "rotateX(0deg)" }], 1600],
    shake: [[{ transform: "rotateY(0deg)" }, { transform: "rotateY(-9deg)" }, { transform: "rotateY(9deg)" }, { transform: "rotateY(-6deg)" }, { transform: "rotateY(0deg)" }], 900]
  };
  function move(el, kind, delay) { if (!el || !el.animate) return; const [k, ms] = MOVES[kind]; try { el.animate(k, { duration: ms, delay: delay || 0, easing: "ease-in-out", composite: "add" }); } catch (e) { try { el.animate(k, { duration: ms, delay: delay || 0 }); } catch (e2) {} } }
  function cueLog(kind, who, why) {
    const at = t0 ? Math.floor((Date.now() - t0) / 1000) : 0; fx.cues.push({ at, kind, who, why });
    try { const li = el("li", null, "cue"); li.append(el("span", "· " + kind + " (" + who + ")")); $("log").append(li); } catch (e) {}
  }
  function fxText(who, raw) { try { fxText0(who, raw); } catch (e) {} }
  function fxText0(who, raw) {
    if (!live || !raw) return;
    const t = plain(raw), now = Date.now(), why = raw.replace(/\s+/g, " ").slice(0, 70);
    const fire = kind => { if (now - (fx.last[kind] || 0) < 4000) return false; fx.last[kind] = now; cueLog(kind, who, why); return true; };
    if (CUE.laugh.test(t) && fire("laugh")) fx.laugh = now;
    if (CUE.lean.test(t) && fire("lean-in")) fx.lean = now;
    if (CUE.energy.test(raw) && fire("energy")) fx.energy = now;
    const ls = listeners(who);
    if (CUE.hard.test(t)) { if (fire("empathy nod")) ls.forEach((e, i) => move(e, "empathy", i * 120)); }
    else if (CUE.no.test(t)) { if (fire("head shake")) ls.forEach((e, i) => move(e, "shake", i * 90)); }
    else if (CUE.agree.test(t)) { if (fire("agreement nod")) ls.forEach((e, i) => move(e, "agree", i * 110)); }
    if (!solo) team.forEach(p => { if (p.n === who || !p.ws) return; if ((" " + t.replace(/[^a-z0-9 ]/g, " ") + " ").includes(" " + plain(p.n) + " ") || (LANE[p.k] && LANE[p.k].test(t))) fx.hands[p.k] = now; });
  }
  function fxHost() { const now = Date.now(); if (now - fx.hostAt > 2500) fx.look = now; fx.hostAt = now; } // he started talking: everyone looks his way
  let fxBuf = null;
  const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame : f => setTimeout(f, 50);
  function fxFrame() {
    raf(fxFrame);
    if (!live) return;
    try { fxDraw(); } catch (e) {}
  }
  function fxDraw() {
    const now = Date.now();
    let v = 0; if (outA && audible()) { if (!fxBuf || fxBuf.length !== outA.fftSize) fxBuf = new Float32Array(outA.fftSize); outA.getFloatTimeDomainData(fxBuf); let s2 = 0; for (let i = 0; i < fxBuf.length; i += 4) s2 += fxBuf[i] * fxBuf[i]; v = Math.min(1, Math.sqrt(s2 / (fxBuf.length / 4)) * 9); }
    if (fx.demo) v = 0.45 + 0.4 * Math.sin(now / 170) * Math.sin(now / 410);
    if (now - fx.laugh < 1400) v = Math.min(1, v + 0.35 * Math.random());
    if (now - fx.energy < 2200) v = Math.min(1, v * 1.4 + 0.1);
    fx.lvl += (v - fx.lvl) * (v > fx.lvl ? 0.5 : 0.12);
    const talking = current && current.said && (audible() || fx.demo), thinking = current && !current.said;
    const sc = $("screen"); sc.style.setProperty("--lvl", talking ? fx.lvl.toFixed(3) : "0"); sc.classList.toggle("think", !!thinking); sc.classList.toggle("talk", !!talking);
    const lean = now - fx.lean < 3200, look = now - fx.look < 2600, hostTalking = now - fx.hostAt < 900;
    const fimg = $("face"); if (fimg) fimg.style.transform = (lean ? "scale(1.06) translateY(-4px)" : look && solo ? "scale(1.03)" : "");
    if (sitting()) [...$("sitter").children].forEach(si => { const me = current && current.p && current.p.k === si.dataset.k; si.style.setProperty("--lvl", me && talking ? fx.lvl.toFixed(3) : "0"); si.classList.toggle("think", !!(me && thinking)); si.classList.toggle("talk", !!(me && talking)); const tf = me && lean ? "scale(1.04) translateY(-3px)" : look ? "scale(1.02)" : ""; if (si.style.transform !== tf) si.style.transform = tf; });
    if (hostTalking && now - fx.nodAt > 2600 + Math.random() * 1800) { fx.nodAt = now; const ls = listeners(host); if (ls.length) move(ls[Math.floor(Math.random() * ls.length)], "nod"); }
    if (solo) return;
    const order = team.map(p => p.k), spk = current ? order.indexOf(current.p.k) : -1;
    team.forEach((p, i) => {
      const b = seatOf(p.k); if (!b) return; const img = b.querySelector("img"); if (sitting()) { const si = sitImg(p.k), me0 = current && current.p === p; b.style.setProperty("--lvl", me0 && talking ? fx.lvl.toFixed(3) : "0"); b.classList.toggle("talk", !!(me0 && talking)); b.classList.toggle("think", !!(me0 && thinking)); if (si) si.classList.toggle("hand", !me0 && p.ws && now - (fx.hands[p.k] || 0) < 8000); return; }
      const me = current && current.p === p;
      b.style.setProperty("--lvl", me && talking ? fx.lvl.toFixed(3) : "0");
      b.classList.toggle("think", !!(me && thinking)); b.classList.toggle("talk", !!(me && talking));
      b.classList.toggle("hand", !me && p.ws && now - (fx.hands[p.k] || 0) < 8000 && !(current && current.p === p));
      let tf = "";
      if (look && !me) tf = "scale(1.04)"; // eye contact: turn to him
      else if (spk >= 0 && !me) tf = "perspective(260px) rotateY(" + (spk > i ? 15 : -15) + "deg)"; // turn toward whoever has the floor
      if (lean) tf += " scale(1.06) translateY(-3px)";
      if (img && img.style.transform !== tf) img.style.transform = tf;
    });
  }
  raf(fxFrame);
  const notes = () => log.filter(x => x.heard).map(x => x.who + ": " + x.text + (x.cut ? " (cut short)" : "") + (x.capped ? " (wrapped at the time limit)" : "")).join("\n\n") + (fx.cues.length ? "\n\nReactions in the room:\n" + fx.cues.map(c => Math.floor(c.at / 60) + ":" + String(c.at % 60).padStart(2, "0") + " " + c.kind + " (" + c.who + ": " + c.why + ")").join("\n") : "") + flightNotes();

  function labels() {
    document.documentElement.lang = lang;
    document.querySelectorAll("#lang button").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
    ["nick", "nick0"].forEach(id => { const b = $(id); if (b) { b.textContent = nick ? W().nickin : W().nickout; b.setAttribute("aria-pressed", String(nick)); } });
    { const g = $("mins"); if (g && g.querySelector) { g.setAttribute("aria-label", W().len); g.querySelector("span").textContent = W().len; g.querySelectorAll("button").forEach(b => { b.classList.toggle("on", +b.dataset.m === mins); b.setAttribute("aria-pressed", String(+b.dataset.m === mins)); }); } }
    $("title").textContent = solo ? (lang === "es" ? "Reunión con " : "One-on-one with ") + solo.n : office && team.length === 3 ? W().with3(team[0].n, team[1].n, team[2].n) : office && team.length === 2 ? W().with2(team[0].n, team[1].n) : lang === "es" ? "Sala del equipo" : "Team room";
    { const d = $("duo"); if (d && d.setAttribute) { d.textContent = grp === 2 ? W().duoon : W().duo; d.setAttribute("aria-pressed", String(grp === 2)); } }
    { const t = $("trio"); if (t && t.setAttribute) { t.textContent = grp === 3 ? W().trioon : W().trio; t.setAttribute("aria-pressed", String(grp === 3)); } }
    $("talk").textContent = muted || blocked ? W().unmute : W().talk; $("round").textContent = W().round; $("skip").textContent = W().next; $("hush").textContent = W().hush; const hb = $("phones"); if (hb) { hb.textContent = phones ? W().hp : W().spk; hb.setAttribute("aria-pressed", String(phones)); } $("meet").textContent = W().meet; const fs = !!document.fullscreenElement; ["full", "full0"].forEach(id => { const b = $(id); if (b) { b.textContent = fs ? W().unfull : W().full; b.setAttribute("aria-pressed", String(fs)); } });
    document.querySelector("#form label").textContent = W().type; $("line").placeholder = SR ? W().ph : W().phoff; $("sendb").textContent = W().send;
    $("said").textContent = $("saidh").textContent = W().said; $("copy").textContent = W().copy; $("shut").textContent = W().close; $("end").textContent = W().end;
    if (!live && !over) { $("why").textContent = valid ? W().ready(team.map(p => p.n).join(", ")) : W().closed; $("go").textContent = W().start; }
    if (live && current) $("role").textContent = current.p[lang];
    seats();
  }

  let micStream = null;
  async function start(only) {
    if (live || $("go").disabled) return;
    if (Array.isArray(only)) { team = only; office = true; } else if (only && only.k) { solo = only; team = [only]; office = true; }
    if (office) { const g = document.querySelector("#gym img"); if (g) { g.src = roomOf().bg; g.classList.add("office"); } $("room").classList.add("solo"); if (!solo) $("room").classList.add("duo"); if (team.length >= 3) $("room").classList.add("trio"); labels(); }
    $("go").disabled = true; $("go").textContent = W().bringing; $("why").textContent = W().allow;
    ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
    try { outBus = ctx.createGain(); outBus.connect(ctx.destination); outA = ctx.createAnalyser(); outA.fftSize = 1024; outBus.connect(outA); } catch (e) { outBus = null; }
    if (SR) { try { const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); micStream = s; micA = ctx.createAnalyser(); micA.fftSize = 1024; ctx.createMediaStreamSource(s).connect(micA); } catch (e) { if (e && e.name === "NotAllowedError") blocked = true; } }
    setInterval(meter, 50);
    const got = await Promise.allSettled(team.map(p => connect(p, heardFrom)));
    if (got.every(g => g.status === "rejected")) { $("why").textContent = W().nobody; $("go").textContent = W().retry; $("go").disabled = false; return; }
    live = true; over = false; t0 = Date.now(); room.classList.remove("idle"); room.classList.add("live");
    $("door").hidden = true; $("table").hidden = false; $("clock").hidden = false;
    tick = setInterval(() => {
      settle(); ear(); followUp(); const s = Math.floor((Date.now() - t0) / 1000); $("clock").textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); $("clock").className = s > LIMIT - 60 ? "late" : "";
      if (!warned && s >= LIMIT - 60) { warned = true; write({ who: "Room", text: W().onemin, side: true }); team.forEach(p => { try { if (p.ws && p.ws.readyState === 1) p.ws.send(JSON.stringify({ type: "contextual_update", text: "minutes_left: 1. The meeting ends in about a minute: wrap up now." })); } catch (e) {} }); }
      if (s >= LIMIT - 5) finishAll(W().timeup);
    }, 100);
    labels(); await preflight(); mic();
    call([team.find(p => p.k === "sofia" && !solo && team.length > 3) || team[0]], lang === "es" ? "Da la bienvenida a Kalombo en una frase corta y pregúntale en qué quiere trabajar hoy." : "Welcome Kalombo in one short sentence, and ask what he wants to work on today.");
  }
  function finishAll(msg) {
    if (over) return; over = true; live = false; clearInterval(tick); clearFloor(); team.forEach(p => { if (p.ws) p.ws.close(1000); });
    stopListening(); if (micStream) micStream.getTracks().forEach(t => t.stop());
    room.className = "over"; $("table").hidden = true; $("door").hidden = false; $("go").hidden = true;
    $("why").textContent = W().over + ". " + msg + W().copyfirst; $("side").hidden = false; sessionStorage.removeItem("crunch-team");
  }

  function setLang(l) { lang = l; localStorage.setItem("crunch-room-lang", lang); stopListening(); labels(); }
  document.querySelectorAll("#lang button").forEach(b => b.onclick = () => setLang(b.dataset.l));
  labels(); face(null);
  if (!valid) return;
  $("go").hidden = false; $("go").onclick = () => start();
  $("talk").onclick = toggleMic;
  // Full screen only changes the view: the mic and every agent's line keep running.
  const toggleFull = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen({ navigationUI: "hide" }); } catch (e) {} };
  ["full", "full0"].forEach(id => { const b = $(id); if (b) b.onclick = toggleFull; });
  if (document.addEventListener) document.addEventListener("fullscreenchange", labels);
  $("meet").onclick = startMeet;
  { const hb = $("phones"); if (hb) hb.onclick = () => { phones = !phones; try { localStorage.setItem("crunchroom-phones", phones ? "1" : "0"); } catch (e) {} labels(); }; }
  $("hush").onclick = () => { if (live && (current || ahead || audible())) bargeIn(); };
  function setNick(on) {
    nick = on; labels();
    if (live) team.forEach(p => send(p, { type: "contextual_update", text: on ? "nick_present: yes" : "nick_present: no" }));
    if (live) { const e = { who: "Room", text: on ? "Nick joined the meeting." : "Nick left the meeting.", c: "#888", heard: true }; write(e); }
  }
  ["nick", "nick0"].forEach(id => { const b = $(id); if (b) b.onclick = () => setNick(!nick); });
  const setGrp = n => { if (live) return; grp = grp === n ? 0 : n; duo = grp === 2; picks = []; labels(); seats(); $("why").textContent = !valid ? W().closed : grp === 3 ? W().trioon : grp === 2 ? W().duoon : W().ready(team.map(p => p.n).join(", ")); };
  { const d = $("duo"); if (d) d.onclick = () => setGrp(2); const t = $("trio"); if (t) t.onclick = () => setGrp(3); }
  { const g = $("mins"); if (g && g.querySelectorAll) g.querySelectorAll("button").forEach(b => b.onclick = () => { if (live) return; mins = +b.dataset.m; LIMIT = mins * 60; try { localStorage.setItem("crunch-room-mins", String(mins)); } catch (e) {} labels(); }); }
  $("screen").onclick = () => { if (live && (current || audible())) bargeIn(); };
  addEventListener("keydown", e => { if (e.code === "Space" && live && document.activeElement === document.body && (current || audible())) { e.preventDefault(); bargeIn(); } }); $("end").onclick = () => finishAll(W().allleft);
  // Hear from everyone: each one, in turn, says her job title, her job and how she helps the trainers reach the goal. No hand-offs during the round.
  function intro(p) {
    const j = JOB[p.k] || {};
    return host + " wants to hear from everyone, one at a time. Introduce yourself clearly in about 30 to 45 seconds, four to six short spoken sentences: your name and job title (" + p.en + "), what your job is, your goals and the numbers you are measured on, and how your job helps the department reach $50,000 a month in collected PT revenue in 2027. Finish your whole introduction. " +
      GOAL + " Your job description: " + (j.about || "") + " How you help the trainers reach $50K: " + (j.how || "") + ". What you do: " + (j.does || "") + " " + (j.stake || "") + " You are measured on: " + (j.nums || "") + ". " +
      "Don't ask a teammate anything this time; the next teammate speaks after you.";
  }
  $("round").onclick = () => { if (!live) return; startRound(); };
  $("skip").onclick = () => { if (current) { const t = current; if (t.entry) t.entry.cut = true; stopTurn(t, !t.entry); hush(); current = null; next(); } };
  $("form").onsubmit = e => { e.preventDefault(); const v = $("line").value; $("line").value = ""; hostSays(v); };
  $("said").onclick = () => { const open = $("side").hidden; $("side").hidden = !open; $("said").setAttribute("aria-expanded", String(open)); };
  $("shut").onclick = () => { $("side").hidden = true; $("said").setAttribute("aria-expanded", "false"); };
  $("copy").onclick = async () => { try { await navigator.clipboard.writeText(notes()); $("copy").textContent = W().copied; } catch (e) { const r = document.createRange(); r.selectNodeContents($("log")); getSelection().removeAllRanges(); getSelection().addRange(r); } setTimeout(() => { $("copy").textContent = W().copy; }, 2000); };

  // ?fxdemo=1 : a silent preview of the faces' moves for checking the look. It connects to no one and uses no credits.
  if (/[?&]fxdemo=1\b/.test(location.search) && valid) {
    fx.demo = true; live = true; t0 = Date.now(); $("door").hidden = true; $("table").hidden = false; document.getElementById("room").className = "live";
    team.forEach(p => { p.ws = { readyState: 3, send() {}, close() {} }; });
    const sm = location.search.match(/[?&]solo=(\w+)/), solo1 = !!sm;
    const gm = location.search.match(/[?&](?:duo|trio)=([\w,]+)/);
    if (solo1) { solo = team.find(x => x.k === sm[1]) || team.find(x => x.k === "maya") || team[0]; team = [solo]; office = true; }
    else if (gm) { const ks = gm[1].split(","); const pick = ks.map(k => team.find(x => x.k === k)).filter(Boolean); if (pick.length >= 2) { team = pick; office = true; } }
    if (office) { const g = document.querySelector("#gym img"); if (g) { g.src = roomOf().bg; g.classList.add("office"); } const rm = document.getElementById("room"); rm.classList.add("solo"); if (!solo) rm.classList.add("duo"); if (team.length >= 3) rm.classList.add("trio"); labels(); }
    const sp = team.find(x => x.k === "maya") || team[0];
    current = { p: sp, said: true, text: "", chunks: [] }; seats(); show(current);
    const lines = [[host, "I'd like to lose 15 pounds"], [host, "Exactly, sign me up!"], [host, "No, I can't afford that right now"], [host, "My knee hurts, it's been a struggle"], [host, "haha that's funny"], [host, "Rosa, what about renewals?"]];
    let n = 0; setInterval(() => { fxHost(); const [w, l] = lines[n++ % lines.length]; fxText(w, l); if (n % 5 === 0) { current = { p: current.p, said: false, text: "", chunks: [] }; seats(); setTimeout(() => { current.said = true; seats(); }, 1800); } }, 2600);
  }
  addEventListener("pagehide", () => team.forEach(p => { if (p.ws) p.ws.close(1000); }));
})();
