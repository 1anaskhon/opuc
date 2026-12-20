(() => {
  "use strict";

  /* ---------- Holat va saqlash ---------- */
  const KEY = "algora_state_v1";
  const MAX_HEARTS = 5;
  const REGEN_MS = 20 * 60 * 1000; // har 20 daqiqada 1 jon tiklanadi
  const DEFAULT = { xp: 0, hearts: MAX_HEARTS, heartTs: Date.now(), streak: 0, lastDay: null,
                    done: {}, theme: null, name: "O'quvchi", perfect: 0, sound: true };

  const load = () => {
    try { return Object.assign({}, DEFAULT, JSON.parse(localStorage.getItem(KEY)) || {}); }
    catch (e) { return Object.assign({}, DEFAULT); }
  };
  let S = load();
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  const ALL = UNITS.flatMap(u => u.lessons.map(l => Object.assign({}, l, { unit: u })));
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const norm = s => String(s).replace(/\s+/g, "").replace(/'/g, '"');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const dayDiff = (a, b) => Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 864e5);
  const doneCount = () => ALL.filter(l => S.done[l.id]).length;
  const unlocked = i => i === 0 || !!S.done[ALL[i - 1].id];
  const currentIdx = () => ALL.findIndex((l, i) => unlocked(i) && !S.done[l.id]);
  const level = () => Math.floor(S.xp / 100) + 1;

  function regen() {
    if (S.hearts >= MAX_HEARTS) { S.heartTs = Date.now(); return; }
    const n = Math.floor((Date.now() - S.heartTs) / REGEN_MS);
    if (n > 0) {
      S.hearts = Math.min(MAX_HEARTS, S.hearts + n);
      S.heartTs = S.hearts >= MAX_HEARTS ? Date.now() : S.heartTs + n * REGEN_MS;
      save();
    }
  }
  function checkStreak() {
    if (S.lastDay && dayDiff(S.lastDay, today()) > 1) { S.streak = 0; save(); }
  }

  /* ---------- Mavzu ---------- */
  const curTheme = () => S.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const applyTheme = () => {
    document.documentElement.dataset.theme = curTheme();
    document.querySelector('meta[name="theme-color"]').content = curTheme() === "dark" ? "#0b1220" : "#0ea5e9";
  };

  /* ---------- Tovushlar (Web Audio API) ---------- */
  let ac = null;
  function tone(freqs, dur = 0.12, type = "sine", vol = 0.18) {
    if (!S.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      freqs.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * dur;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ac.destination);
        o.start(t); o.stop(t + dur + 0.03);
      });
    } catch (e) { /* tovush qo'llab-quvvatlanmasa jim ishlaydi */ }
  }
  const sfx = {
    tap: () => tone([520], 0.05, "sine", 0.08),
    ok: () => tone([660, 880], 0.11),
    bad: () => tone([260, 180], 0.18, "triangle", 0.22),
    win: () => tone([523, 659, 784, 1047], 0.13)
  };

  /* ---------- Maskot: do'ppili qaldirg'och (SVG) ---------- */
  function mascot(mood = "idle", size = 100) {
    let eyes;
    if (mood === "happy") {
      eyes = `<path d="M47 57q6-7 12 0M71 57q6-7 12 0" stroke="#0f172a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <ellipse cx="43" cy="68" rx="5" ry="3" fill="#fb7185" opacity=".6"/><ellipse cx="87" cy="68" rx="5" ry="3" fill="#fb7185" opacity=".6"/>`;
    } else if (mood === "sad") {
      eyes = `<circle cx="53" cy="57" r="7" fill="#fff"/><circle cx="77" cy="57" r="7" fill="#fff"/>
        <circle cx="53" cy="59" r="3.5" fill="#0f172a"/><circle cx="77" cy="59" r="3.5" fill="#0f172a"/>
        <path d="M45 48l12 3M85 48l-12 3" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
        <path d="M86 64q3 5 0 8q-3-3 0-8z" fill="#38bdf8"/>`;
    } else {
      eyes = `<circle cx="53" cy="57" r="7.5" fill="#fff"/><circle cx="77" cy="57" r="7.5" fill="#fff"/>
        <circle cx="54" cy="57" r="4" fill="#0f172a"/><circle cx="78" cy="57" r="4" fill="#0f172a"/>
        <circle cx="55.5" cy="55.5" r="1.4" fill="#fff"/><circle cx="79.5" cy="55.5" r="1.4" fill="#fff"/>`;
    }
    return `<div class="mascot m-${mood}" style="width:${size}px;height:${size}px">
<svg viewBox="0 0 130 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Algora qaldirg'ochi">
  <path d="M54 106 L34 128 L60 111Z M76 106 L96 128 L70 111Z" fill="#1b3556"/>
  <g class="wing-l"><ellipse cx="31" cy="84" rx="12" ry="25" transform="rotate(22 31 84)" fill="#1b3556"/></g>
  <g class="wing-r"><ellipse cx="99" cy="84" rx="12" ry="25" transform="rotate(-22 99 84)" fill="#1b3556"/></g>
  <ellipse cx="65" cy="77" rx="36" ry="38" fill="#24507f"/>
  <ellipse cx="65" cy="93" rx="23" ry="20" fill="#f8fafc"/>
  <path d="M50 71q15 11 30 0q-3 11-15 12q-12-1-15-12z" fill="#e4572e"/>
  ${eyes}
  <path d="M60 64l5 6 5-6z" fill="#f59e0b"/>
  <path d
