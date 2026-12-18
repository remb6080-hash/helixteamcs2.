/* =====================================================================
   1. ССЫЛКИ — ВПИШИ СВОИ СЮДА (это единственное место для ссылок)
   Пока значение пустое "", при клике появится подсказка.
   ===================================================================== */
const LINKS = {
  discord: "https://discord.gg/AsbZSMbuA",  // Discord сервер команды, например: "https://discord.gg/xxxxxxx"
  tiktok:  "https://www.tiktok.com/@helix.teamcs2",  // TikTok, например: "https://www.tiktok.com/@твой_ник"
  academy: "https://helix-academy.vercel.app/",  // Discord сервер академии, например: "https://discord.gg/yyyyyyy"
};

/* =====================================================================
   2. СОСТАВ КОМАНДЫ — добавь реальных игроков
   Сейчас стоят пустые слоты. Чтобы добавить игрока, заполни поля:
     nick  — никнейм        role — роль        bio — коротко об игроке
     photo — путь к фото, например "img/player1.jpg" ("" = заглушка)
   ===================================================================== */
const ROSTER = [
  { nick: "", role: "In-Game Leader", bio: "", photo: "", color: "#19f0d0" },
  { nick: "", role: "AWPer",          bio: "", photo: "", color: "#6aa8ff" },
  { nick: "", role: "Entry Fragger",  bio: "", photo: "", color: "#ff6b8b" },
  { nick: "", role: "Rifler",         bio: "", photo: "", color: "#ffc857" },
  { nick: "", role: "Support",        bio: "", photo: "", color: "#b79bff" },
];

/* =====================================================================
   3. НОВОСТИ — сейчас это ДЕМО-примеры (demo: true).
   Для реальной новости: demo: false, укажи date, title, text,
   и image (путь к картинке, "" = цветной фон).
   ===================================================================== */
const NEWS = [
  { demo: true, date: "ДД.ММ.ГГГГ", title: "Пример: открыт набор игроков",   text: "Здесь будет объявление о наборе в команду.",        image: "" },
  { demo: true, date: "ДД.ММ.ГГГГ", title: "Пример: изменения в составе",    text: "Здесь будет информация об изменениях в ростере.",   image: "" },
  { demo: true, date: "ДД.ММ.ГГГГ", title: "Пример: участие в турнире",      text: "Здесь будет рассказ об участии в соревновании.",    image: "" },
];

/* =====================================================================
   4. МАТЧИ — сейчас ДЕМО-примеры, не реальные результаты.
   status: "upcoming" | "live" | "finished"
   score: "" для ещё не сыгранных матчей
   ===================================================================== */
const MATCHES = [
  { demo: true, status: "upcoming", opponent: "Соперник (пример)", date: "ДД.ММ.ГГГГ, ЧЧ:ММ", score: "" },
  { demo: true, status: "upcoming", opponent: "Соперник (пример)", date: "ДД.ММ.ГГГГ, ЧЧ:ММ", score: "" },
  { demo: true, status: "finished", opponent: "Соперник (пример)", date: "ДД.ММ.ГГГГ",        score: "0 : 0" },
];

/* ===================== Код ниже менять не нужно ===================== */
document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Подсказка
const toast = $("#toast"); let tt;
function showToast(msg) {
  toast.textContent = msg; toast.classList.add("show");
  clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Привязка ссылок
document.querySelectorAll("[data-link]").forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  else a.addEventListener("click", (e) => { e.preventDefault(); showToast("Ссылка ещё не добавлена (см. LINKS в script.js)"); });
});

// Состав
$("#rosterGrid").innerHTML = ROSTER.map((p) => `
  <article class="player reveal" style="--c:${esc(p.color)}">
    <div class="photo">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.nick)}">` : esc((p.nick || "?")[0].toUpperCase())}</div>
    <div class="pinfo"><h3>${esc(p.nick || "Слот свободен")}</h3><span class="role">${esc(p.role)}</span>
    <p>${esc(p.bio || "Информация об игроке появится здесь.")}</p></div>
  </article>`).join("");

// Новости
$("#newsGrid").innerHTML = NEWS.map((n) => `
  <article class="post reveal">
    ${n.image ? `<img src="${esc(n.image)}" alt="">` : ""}
    ${n.demo ? `<span class="demo">ПРИМЕР</span>` : ""}
    <time>${esc(n.date)}</time><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p>
  </article>`).join("");

// Матчи
const LABEL = { upcoming: "UPCOMING", live: "LIVE", finished: "FINISHED" };
function renderMatches(tab) {
  const rows = MATCHES.filter((m) => (tab === "finished" ? m.status === "finished" : m.status !== "finished"));
  $("#matchList").innerHTML = rows.length ? rows.map((m) => `
    <div class="match">
      <span class="date">${esc(m.date)}${m.demo ? " · пример" : ""}</span>
      <span class="t">HELIX</span><span class="score">${esc(m.score || "VS")}</span><span class="t">${esc(m.opponent)}</span>
      <span class="status ${m.status}">${LABEL[m.status]}</span>
    </div>`).join("") : `<p class="empty">Матчей пока нет.</p>`;
}
renderMatches("upcoming");
document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("on", x === b));
  renderMatches(b.dataset.tab);
}));

// Навигация
const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 40), { passive: true });
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); });

// Появление секций
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

$("#year").textContent = new Date().getFullYear();

// Эмблема: вращающаяся двойная спираль
const cv = $("#emblem"), ctx = cv.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
function draw(t) {
  const W = cv.width, H = cv.height, N = 22, R = 120;
  ctx.clearRect(0, 0, W, H);
  for (let i = 0; i < N; i++) {
    const y = 40 + (i * (H - 80)) / (N - 1), a = t + i * 0.45;
    const x1 = W / 2 + R * Math.sin(a), x2 = W / 2 - R * Math.sin(a);
    const d1 = (Math.cos(a) + 1) / 2, d2 = 1 - d1;
    ctx.strokeStyle = "rgba(244,247,251,.14)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
    [[x1, d1, "25,240,208"], [x2, d2, "244,247,251"]].forEach(([x, d, c]) => {
      ctx.fillStyle = `rgba(${c},${0.35 + 0.65 * d})`;
      ctx.beginPath(); ctx.arc(x, y, 4 + 6 * d, 0, 7); ctx.fill();
    });
  }
  if (!still) requestAnimationFrame((n) => draw(n / 1400));
}
draw(0);
