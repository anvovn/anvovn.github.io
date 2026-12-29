"use strict";

const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
// HEADER AND HERO — Names and location text are in index.html.
// The project list, technologies and descriptions live in projects.js.
$(".nav-tools").hidden = false;
$(".film-buttons").hidden = false;

const header = $("#header");
function updateBar() {
  header.classList.toggle("scrolled", window.scrollY > 50);
}
window.addEventListener("scroll", updateBar, { passive: true });
updateBar();

// Local clock. Use an IANA time zone to handle daylight saving automatically.
const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZoneName: "short",
});
function updateTime() {
  const now = new Date();
  const el = $(".local-time");
  el.textContent = clock.format(now);
  el.dateTime = now.toISOString();
}
updateTime();
setInterval(updateTime, 1000);

// Hero animation. Start paused when reduced motion is enabled.
const hero = $(".hero");
const motionButton = $("#motion");
function setMotion(running) {
  hero.classList.toggle("still", !running);
  motionButton.setAttribute("aria-label", (running ? "Pause" : "Play") + " background motion");
}
setMotion(!reducedMotion.matches);
reducedMotion.addEventListener("change", (e) => setMotion(!e.matches));
motionButton.onclick = () => setMotion(hero.classList.contains("still"));

// Only pause the animation when the hero scrolls out of view.
new IntersectionObserver(([entry]) => {
  hero.classList.toggle("offstage", !entry.isIntersecting);
}).observe(hero);

// BACKGROUND MUSIC — Wait for the visitor to turn sound on.
const music = $("#lofi");
const audioButton = $("#audio");
const audioNotice = $("#audio-notice");
let soundOn = false;
music.volume = 0.45;

function setSound(enabled) {
  soundOn = enabled;
  audioButton.setAttribute("aria-pressed", String(enabled));
  $(".audio-state").textContent = enabled ? "Sound on" : "Sound off";
}

function syncAudio() {
  if (!soundOn || document.hidden || $("dialog[open]")) {
    if (!music.paused) music.pause();
    return;
  }
  music.play().catch((error) => {
    // Pausing while the track is loading cancels the pending play request.
    if (error.name === "AbortError") return;
    setSound(false);
    audioNotice.textContent = "Music couldn't play. Try turning sound on again.";
  });
}

audioButton.addEventListener("click", () => {
  audioNotice.textContent = "";
  setSound(!soundOn);
  syncAudio();
});
document.addEventListener("visibilitychange", syncAudio);

// EXPERIENCE — Ongoing roles come first, then the latest end and start dates.
const timeline = $("#roles");
const roles = $$(".roles > li");
function roleDates(role) {
  const [start, end] = $$("time", role);
  return (end?.dateTime || "present") + start.dateTime;
}
roles.sort((a, b) => roleDates(b).localeCompare(roleDates(a)));
timeline.append(...roles);

const roleDialog = $("#role-panel");
function openRole(role) {
  $("#role-name").textContent = $("h3", role).textContent;
  for (const selector of [".role-dates", ".role-org", ".responsibilities"]) {
    const copy = $(selector, role).cloneNode(true);
    copy.hidden = false;
    $(selector, roleDialog).replaceWith(copy);
  }
  const next = roles[(roles.indexOf(role) + 1) % roles.length];
  const follow = $(".follow", roleDialog);
  follow.hidden = roles.length < 2;
  $("button", follow).textContent = $("h3", next).textContent;
  $("button", follow).onclick = () => openRole(next);
  openDetails(roleDialog);
}

for (const role of roles) {
  const button = $("#role-action").content.firstElementChild.cloneNode(true);
  button.setAttribute("aria-label", "View responsibilities for " + $("h3", role).textContent);
  button.addEventListener("click", () => openRole(role));
  $(".role-card", role).append(button);
  $(".responsibilities", role).hidden = true;
}

const timelineNav = $(".timeline-nav");
const newer = $(".prev", timelineNav);
const older = $(".next", timelineNav);
function updateTimeline() {
  const limit = timeline.scrollWidth - timeline.clientWidth;
  timelineNav.hidden = limit <= 1;
  newer.disabled = timeline.scrollLeft <= 1;
  older.disabled = timeline.scrollLeft >= limit - 1;
}
function moveTimeline(direction) {
  const step = roles[1].offsetLeft - roles[0].offsetLeft;
  timeline.scrollBy({ left: direction * step, behavior: reducedMotion.matches ? "auto" : "smooth" });
}
newer.onclick = () => moveTimeline(-1);
older.onclick = () => moveTimeline(1);
timeline.addEventListener("scroll", updateTimeline, { passive: true });
new ResizeObserver(updateTimeline).observe(timeline);

// PROJECT ARTWORK — Procedural wireframe for the OpenMP project.
function drawField(canvas) {
  const bounds = { width: canvas.clientWidth, height: canvas.clientHeight };
  if (!bounds.width) return;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const w = (canvas.width = Math.round(bounds.width * scale));
  const h = (canvas.height = Math.round(bounds.height * scale));
  const ctx = canvas.getContext("2d");
  const ground = ctx.createLinearGradient(0, 0, w, h);
  ground.addColorStop(0, "#263021");
  ground.addColorStop(1, "#566847");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, w, h);
  const n = 95,
    m = 46;
  const point = (i, j) => {
    const x = i / n,
      y = j / m;
    const peak = (cx, cy, width) => Math.exp(-(Math.pow(x - cx, 2) * 2 + Math.pow(y - cy, 2)) / width);
    const z =
      0.44 * peak(0.73, 0.29, 0.046) +
      0.3 * peak(0.94, 0.6, 0.073) +
      0.21 * peak(0.46, 0.62, 0.047) +
      0.12 * peak(0.72, 0.8, 0.03) +
      0.037 * Math.sin(7 * x + 18 * y) +
      0.038 * Math.cos(16 * x - 7 * y);
    return [w * ((x - 0.72) * (0.95 + 0.63 * y) + 0.72), h * (0.43 + y * 0.8 - z * 1.25)];
  };
  let back = [];
  for (let j = 0; j <= m; j++) {
    const row = Array.from({ length: n + 1 }, (_, i) => point(i, j));
    const outline = () => {
      ctx.beginPath();
      row.forEach(([x, y]) => ctx.lineTo(x, y));
    };
    outline();
    ctx.lineTo(row[n][0], h * 2);
    ctx.lineTo(row[0][0], h * 2);
    ctx.fillStyle = ground;
    ctx.fill();
    outline();
    ctx.lineWidth = Math.max(0.6, w / 1950);
    ctx.strokeStyle = "rgba(232,234,199,.48)";
    ctx.stroke();
    if (j) {
      ctx.beginPath();
      row.forEach(([x, y], i) => {
        ctx.moveTo(x, y);
        ctx.lineTo(...back[i]);
      });
      ctx.strokeStyle = "rgba(225,233,195,.4)";
      ctx.stroke();
    }
    if (!(j % 5))
      row.forEach(([x, y], i) => {
        if (i % 5) return;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.8, w / 660), 0, Math.PI * 2);
        ctx.fillStyle = "#f8f1d8";
        ctx.fill();
      });
    back = row;
  }
}
const resizeField = new ResizeObserver((entries) => entries.forEach((entry) => drawField(entry.target)));

// All three views use the same records, so editing a title or a link updates every view.
function coverFor(project) {
  if (project.cover === "terrain") {
    const canvas = document.createElement("canvas");
    canvas.className = "field";
    canvas.setAttribute("aria-hidden", "true");
    resizeField.observe(canvas);
    return canvas;
  }
  const image = new Image();
  image.alt = "";
  image.loading = "lazy";
  image.src = project.cover;
  return image;
}

function projectButton(project) {
  const button = document.createElement("button");
  button.textContent = project.name;
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", () => openProject(project));
  return button;
}

// INDEX AND MENU — Include every project, even those without a showcase tab.
const projectIndex = $("#project-index");
for (const project of projects) {
  const row = $("#index-entry").content.firstElementChild.cloneNode(true);
  $(".entry-name", row).textContent = project.name;
  $(".index-type", row).textContent = project.type;
  $(".icon", row).before(coverFor(project));
  row.addEventListener("click", () => openProject(project));
  projectIndex.append(row);
  $(".menu-projects").append(projectButton(project));
}

// FEATURED PROJECTS — Only records with a tab label appear in the carousel.
const featured = projects.filter((project) => project.tab);
const feature = $("#feature");
const featureBody = $(".feature-body");
const indexSwitch = $(".index-switch");
const tabList = $(".tabs");
const covers = $(".covers");
let selected = 0;
const tabs = featured.map((project, i) => {
  const tab = document.createElement("button");
  tab.id = "project-tab-" + i;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", feature.id);
  tab.textContent = project.tab;
  tab.addEventListener("click", () => selectSlide(i));
  tabList.append(tab);
  covers.append(coverFor(project));
  return tab;
});

function selectSlide(i, focus = false) {
  selected = (i + featured.length) % featured.length;
  const project = featured[selected];
  tabs.forEach((tab, index) => {
    const active = index === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    covers.children[index].classList.toggle("current", active);
  });
  if (focus) tabs[selected].focus({ preventScroll: true });
  feature.setAttribute("aria-labelledby", tabs[selected].id);
  $(".project-kind", featureBody).textContent = project.type;
  $("h3", featureBody).textContent = project.headline || project.name;
  $("p", featureBody).textContent = project.short;
  const twoDigits = (n) => String(n).padStart(2, "0");
  $(".count").textContent = twoDigits(selected + 1) + " / " + twoDigits(featured.length);
  if (!reducedMotion.matches && !feature.hidden) {
    featureBody.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 360, easing: "cubic-bezier(.22, 1, .36, 1)" },
    );
  }
}

function showIndex(showAll) {
  projectIndex.hidden = !showAll;
  feature.hidden = showAll;
  tabList.hidden = showAll;
  indexSwitch.setAttribute("aria-label", showAll ? "Show featured projects" : "Show all projects");
  indexSwitch.setAttribute("aria-expanded", String(showAll));
  $("use", indexSwitch).setAttribute("href", showAll ? "#panel" : "#list");
  $("span", indexSwitch).textContent = showAll ? "Showcase" : "All projects";
}
$(".work-nav").hidden = !featured.length;
if (featured.length) selectSlide(0);
showIndex(!featured.length);
indexSwitch.addEventListener("click", () => showIndex(projectIndex.hidden));
$(".read-project").addEventListener("click", () => openProject(featured[selected]));
$(".slider .prev").onclick = () => selectSlide(selected - 1);
$(".slider .next").onclick = () => selectSlide(selected + 1);

// Keyboard and touch navigation. Vertical swipes keep scrolling the page.
tabList.addEventListener("keydown", (e) => {
  const moves = { ArrowRight: selected + 1, ArrowLeft: selected - 1, Home: 0, End: featured.length - 1 };
  if (Object.hasOwn(moves, e.key)) {
    e.preventDefault();
    selectSlide(moves[e.key], true);
  }
});
let touchStart;
feature.addEventListener(
  "touchstart",
  (e) => {
    touchStart = e.touches.length === 1 ? e.touches[0] : null;
  },
  { passive: true },
);
feature.addEventListener(
  "touchend",
  (e) => {
    if (!touchStart) return;
    const end = e.changedTouches[0];
    const dx = end.clientX - touchStart.clientX;
    const dy = end.clientY - touchStart.clientY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5)
      selectSlide(selected + (dx < 0 ? 1 : -1));
    touchStart = null;
  },
  { passive: true },
);

// VIEW PROJECT — Update the reusable panel and rebuild the technology boxes on each open.
const projectDialog = $("#project");
const nextButton = $(".follow button", projectDialog);
function openProject(project) {
  $("#project-name").textContent = project.name;
  $(".detail-title .small", projectDialog).textContent = project.type;
  const image = $(".detail-image");
  image.hidden = project.cover === "terrain";
  if (!image.hidden) image.src = project.cover;
  $(".lead").textContent = project.lead;
  $(".story").textContent = project.story;

  const badges = project.tools.map((tool) => {
    const box = document.createElement("li");
    box.textContent = tool;
    return box;
  });
  $(".tech-list").replaceChildren(...badges);
  $(".tech").hidden = badges.length === 0;

  const source = $(".source-link");
  source.hidden = !project.source;
  if (project.source) source.href = project.source;
  else source.removeAttribute("href");

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  nextButton.textContent = next.headline || next.name;
  nextButton.onclick = () => openProject(next);
  openDetails(projectDialog);
}

// SEARCH — Match project names, descriptions, technology boxes and section text.
const query = $("#query");
const hits = $("#hits");
const sections = [
  ["About me", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Selected Work", "projects"],
  ["Contact", "contact"],
];

function searchPortfolio() {
  const terms = query.value.trim().toLowerCase().split(/\s+/);
  const matches = (text) => terms.every((term) => text.toLowerCase().includes(term));
  hits.replaceChildren();

  function addResult(element, category) {
    const caption = document.createElement("span");
    caption.className = "small";
    caption.textContent = category;
    element.append(caption);
    hits.append(element);
  }

  for (const item of projects) {
    const text = [
      item.name,
      item.tab,
      item.type,
      item.short,
      item.lead,
      item.story,
      ...item.tools,
      "project",
    ].join(" ");
    if (matches(text)) addResult(projectButton(item), "Project");
  }
  for (const [title, id] of sections) {
    const text = id === "projects" ? "projects showcase index" : document.getElementById(id).textContent;
    if (!matches(title + " " + text)) continue;
    const link = document.createElement("a");
    link.href = "#" + id;
    link.textContent = title;
    addResult(link, "Section");
  }
  const count = hits.children.length;
  const empty = "No matches. Try “Python”, “OpenMP” or “experience”.";
  $("#result-status").textContent = count ? count + (count === 1 ? " result" : " results") : empty;
  if (!count) {
    const p = document.createElement("p");
    p.textContent = empty;
    hits.append(p);
  }
}

query.addEventListener("input", searchPortfolio);
query.addEventListener("keydown", (event) => {
  if (event.key === "Enter") $("a,button", hits)?.click();
  if (event.key === "ArrowDown") {
    event.preventDefault();
    $("a,button", hits)?.focus();
  }
});
hits.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  const item = event.target.closest("button,a");
  const next =
    event.key === "ArrowDown" ? item.nextElementSibling : item.previousElementSibling || query;
  next?.focus();
});

// DIALOGS — Native dialogs handle focus and Escape. Ctrl/Command + K opens search.
function openDetails(dialog) {
  openPanel(dialog);
  dialog.scrollTop = 0;
  $(".dismiss", dialog).focus({ preventScroll: true });
}
function openPanel(dialog) {
  if (dialog.open) return;
  if (dialog.id === "search") {
    query.value = "";
    searchPortfolio();
  }
  $("dialog[open]")?.close();
  dialog.showModal();
  dialog.scrollTop = 0;
  syncAudio();
}
document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
  event.preventDefault();
  const search = $("#search");
  if (search.open) search.close();
  else openPanel(search);
});
$$("[data-open]").forEach((button) => {
  button.addEventListener("click", () => openPanel(document.getElementById(button.dataset.open)));
});
$$("dialog").forEach((dialog) => {
  dialog.addEventListener("close", syncAudio);
  dialog.addEventListener("click", (event) => {
    if (event.target.closest(".dismiss,a")) {
      dialog.close();
      return;
    }
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY > rect.bottom ||
      event.clientY < rect.top;
    if (outside) dialog.close();
  });
});
