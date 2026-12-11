/* Renders every page from data.js. Pages set <body data-page="home|projects|project|profile|contact">. */
const MEDIA = "multimedia/";
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const sorted = () => [...PROJECTS].sort((a, b) => b.date.localeCompare(a.date)); // newest first
const projUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;

/* ---------- shared pieces ---------- */
const PAGES = [["index.html", "Home"], ["projects.html", "Projects"], ["profile.html", "Profile"], ["contact.html", "Contact"]];
function topbar(active) {
  return `<header class="topbar"><div class="wrap">
    <div class="logo"><!-- logo goes here --></div>
    <nav>${PAGES.map(([h, t]) => `<a href="${h}" class="${t === active ? "on" : ""}">${t}</a>`).join("")}</nav>
  </div></header>`;
}
function footer() {
  return `<footer><div class="wrap"><span>© ${new Date().getFullYear()} ${esc(PROFILE.name)}</span><span>Illustration by <a href="https://www.freepik.com" target="_blank" rel="noopener">Freepik</a></span></div></footer>`;
}
function pageHead(label, title, extra = "") {
  return `<div class="sec-head page-head"><div><div class="label">${label}</div><h2>${title}</h2></div>${extra}</div>`;
}
function media(p, { hover = true, autoplay = false } = {}) {
  const base = MEDIA + p.id + "/";
  const vid = p.video ? `<video src="${base + p.video}" muted loop playsinline preload="${autoplay ? "auto" : "none"}" ${autoplay ? "autoplay controls" : ""} onerror="this.remove()"></video>` : "";
  return `<div class="media${autoplay ? " playing" : ""}" ${hover ? "data-hover" : ""}>
    <div class="ph">${esc(p.title.split(":")[0])}</div>
    <img src="${base}main.png" alt="${esc(p.title)}" loading="lazy" onerror="this.remove()" />${vid}</div>`;
}
function linkButtons(l) {
  const out = [];
  if (l.demo) out.push(`<a class="btn primary" href="${l.demo}" target="_blank" rel="noopener">▶ Play demo</a>`);
  if (l.source) out.push(`<a class="btn" href="${l.source}" target="_blank" rel="noopener">Source code</a>`);
  if (!out.length) return "";
  return out.join("");
}
function bindHoverVideos(root = document) {
  root.querySelectorAll("[data-hover]").forEach((m) => {
    const v = m.querySelector("video");
    if (!v) return;
    const host = m.closest("a") || m;
    host.addEventListener("mouseenter", () => { v.play().then(() => m.classList.add("playing")).catch(() => {}); });
    host.addEventListener("mouseleave", () => { v.pause(); m.classList.remove("playing"); });
  });
}
function shell(active, inner) {
  document.body.innerHTML = `${topbar(active)}<main class="wrap">${inner}</main>${footer()}`;
}

/* ---------- HOME: main menu only ---------- */
function renderHome() {
  const P = PROFILE, L = P.links;
  const menu = [
    ["projects.html", "Projects", `${PROJECTS.length} games · company & personal`],
    ["profile.html", "Profile", "Experience · skills · education"],
    ["contact.html", "Contact", "Email · GitHub · LinkedIn"],
    ...(L.cv ? [[L.cv, "Résumé", "Download PDF"]] : []),
  ];
  document.body.innerHTML = `
  ${topbar("Home")}
  <section class="menu-screen">
    <div class="wrap">
      <div class="menu-title">
        <h1>${esc(P.name)}</h1>
        <div class="role"><b>${esc(P.role)}</b> · ${esc(P.engines)}</div>
        <p>${esc(P.tagline)}</p>
        <ul class="main-menu">${menu.map(([h, t, n], i) => `<li><a href="${h}" class="${i === 0 ? "sel" : ""}"><span class="mi">${t}<small>${n}</small></span><i>▸</i></a></li>`).join("")}</ul>
      </div>
      <aside class="frame player-card">
        ${P.photo ? `<div class="photo"><img src="${P.photo}" alt="${esc(P.name)}" onerror="this.remove()" /></div>` : ""}
        <div class="label" style="margin-bottom:.6rem">Focus</div><div class="chips">${P.focus.map((f) => `<span>${esc(f)}</span>`).join("")}</div>
      </aside>
    </div>
    <div class="hint"><div class="wrap"><span>Click a menu item, or use <span class="key">↑</span><span class="key">↓</span> + <span class="key">Enter</span></span><span class="hint-r">© ${new Date().getFullYear()} ${esc(P.name)} · Illustration by <a href="https://www.freepik.com" target="_blank" rel="noopener">Freepik</a></span></div></div>
  </section>`;

  const items = [...document.querySelectorAll(".main-menu a")];
  let sel = 0;
  const select = (i) => { sel = (i + items.length) % items.length; items.forEach((a, k) => a.classList.toggle("sel", k === sel)); };
  items.forEach((a, i) => a.addEventListener("mouseenter", () => select(i)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); select(sel + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); select(sel - 1); }
    else if (e.key === "Enter" && document.activeElement === document.body) items[sel].click();
  });
}

/* ---------- PROJECTS: centered timeline ---------- */
const NDA = "Company project · visuals not shown";
function timelineCard(p) {
  return `<a class="tl-card${p.confidential ? " text-only" : ""}" href="${projUrl(p)}">
    ${p.confidential ? "" : media(p)}
    <div class="info">
      <div class="meta">${esc(p.category)} · ${esc(p.engine)} · ${esc(p.genre)}</div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      ${p.confidential ? `<div class="nda">🔒 ${NDA}</div>` : ""}
      <div class="foot">${p.status ? `<span class="badge ${p.status.toLowerCase()}">${esc(p.status)}</span>` : ""}<span class="go">View project ▸</span></div>
    </div></a>`;
}
function renderProjects() {
  const filters = [["All", () => true]];
  const add = (label, fn) => { if (PROJECTS.some(fn)) filters.push([label, fn]); };
  [...new Set(PROJECTS.map((p) => p.category))].forEach((c) => add(c, (p) => p.category === c));

  shell("Projects", `
    ${pageHead("Works", "Projects")}
    <div class="filters">${filters.map(([l, fn], i) => `<button data-i="${i}" class="${i ? "" : "on"}">${esc(l)}<span>${PROJECTS.filter(fn).length}</span></button>`).join("")}</div>
    <div class="timeline" id="tl"></div>`);

  const tl = $("#tl");
  const show = (i) => {
    const list = sorted().filter(filters[i][1]);
    let year = "", side = 0, html = "";
    list.forEach((p) => {
      const [y, m] = p.date.split("-");
      if (y !== year) { year = y; html += `<div class="tl-year"><span>${y}</span></div>`; }
      html += `<div class="tl-row ${side++ % 2 ? "right" : "left"}"><div class="tl-dot"><span>${MONTHS[+m - 1]}</span></div>${timelineCard(p)}</div>`;
    });
    tl.innerHTML = html + `<div class="tl-end"></div>`;
    document.querySelectorAll(".filters button").forEach((b) => b.classList.toggle("on", +b.dataset.i === i));
    bindHoverVideos(tl);
  };
  $(".filters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
  show(0);
}

/* ---------- PROJECT DETAIL ---------- */
function renderProject() {
  const list = sorted();
  const i = list.findIndex((p) => p.id === new URLSearchParams(location.search).get("id"));
  if (i < 0) { location.replace("projects.html"); return; }
  const p = list[i], newer = list[i - 1], older = list[i + 1];
  const [y, m] = p.date.split("-");
  document.title = `${p.title} · ${PROFILE.name}`;

  shell("Projects", `
    <a class="crumb" href="projects.html">◂ All projects</a>
    <div class="detail-hero${p.confidential ? " text-only" : ""}">
      ${p.confidential ? "" : media(p, { hover: false, autoplay: true })}
      <div class="frame detail-title">
        <div class="label">${esc(p.category)} · ${MONTHS[+m - 1]} ${y}</div>
        <h1>${esc(p.title)}</h1>
        ${p.status ? `<span class="badge ${p.status.toLowerCase()}">${esc(p.status)}</span>` : ""}
        ${p.note ? `<p class="notice">${esc(p.note)}</p>` : ""}
        ${p.confidential ? `<p class="notice">🔒 ${NDA}.</p>` : ""}
        <ul class="spec">
          ${[["Role", p.role], ["Period", p.period], ["Engine", p.engine], ["Genre", p.genre], ["Platform", p.platform]].map(([k, v]) => `<li><span>${k}</span><span>${esc(v)}</span></li>`).join("")}
        </ul>
        ${linkButtons(p.links) ? `<div class="btn-row">${linkButtons(p.links)}</div>` : ""}
      </div>
    </div>
    <div class="detail-body">
      <div>
        <div class="label">Overview</div>
        <p class="lead" style="margin:.6rem 0 2rem">${esc(p.summary)}</p>
        ${p.highlights.length ? `<div class="label">What I did</div><ul class="points" style="margin-top:.8rem">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="frame"><h3>Tech stack</h3><div class="chips">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div></div>
    </div>
    ${p.gallery.length ? `<section class="block"><div class="sec-head"><div><div class="label">Screenshots</div><h2>Gallery</h2></div></div>
      <div class="gallery">${p.gallery.map((g) => `<a href="${MEDIA + p.id}/${g}" target="_blank"><img src="${MEDIA + p.id}/${g}" alt="" loading="lazy" /></a>`).join("")}</div></section>` : ""}
    <nav class="pager">
      ${newer ? `<a href="${projUrl(newer)}"><small>◂ Newer project</small><b>${esc(newer.title)}</b></a>` : "<span></span>"}
      ${older ? `<a class="next" href="${projUrl(older)}"><small>Older project ▸</small><b>${esc(older.title)}</b></a>` : ""}
    </nav>`);
}

/* ---------- PROFILE ---------- */
function renderProfile() {
  const P = PROFILE;
  shell("Profile", `
    ${pageHead("About me", "Profile")}
    <div class="profile-grid">
      <div class="frame profile-id">
        ${P.photo ? `<div class="photo"><img src="${P.photo}" alt="${esc(P.name)}" onerror="this.remove()" /></div>` : ""}
        <h4>${esc(P.name)}</h4><div class="ui mute" style="font-size:.8rem">${esc(P.role)} · ${esc(P.engines)}</div>
        <div class="chips" style="margin-top:1.25rem">${P.focus.map((f) => `<span>${esc(f)}</span>`).join("")}</div>
      </div>
      <div class="frame"><h3>About</h3>${P.about.map((x) => `<p>${esc(x)}</p>`).join("")}
        <h3 style="margin-top:1.75rem">Education</h3>
        <p><b>${esc(P.education.school)}</b><br><span class="mute">${esc(P.education.sub)} · ${esc(P.education.period)}</span></p>
      </div>
      <div class="frame span"><h3>Experience</h3>
        ${P.experience.map((e) => `<div class="job-head"><h4>${esc(e.role)} <span>@ ${esc(e.company)}</span></h4><span class="ui mute" style="font-size:.8rem">${esc(e.period)}</span></div>
          <ul class="points">${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
      </div>
      <div class="frame span"><h3>Skills</h3><div class="skills-cols">
        ${Object.entries(P.skills).map(([g, list]) => `<div class="skill-group"><h5>${esc(g)}</h5><div class="chips">${list.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>`).join("")}
      </div></div>
    </div>`);
}

/* ---------- CONTACT ---------- */
function renderContact() {
  const L = PROFILE.links;
  const rows = [
    ["Email", L.email, `mailto:${L.email}`],
    ...(L.phone ? [["Phone", L.phone, `tel:${L.phone.replace(/\s/g, "")}`]] : []),
    ["GitHub", L.github.replace("https://", ""), L.github],
    ["LinkedIn", L.linkedin.replace("https://", ""), L.linkedin],
    ...(L.cv ? [["Résumé", "Download PDF", L.cv]] : []),
  ];
  shell("Contact", `
    ${pageHead("Get in touch", "Contact")}
    <div class="contact-grid">
      <div class="frame contact">
        <div class="label">Continue?</div>
        <h2>Let's make a game together</h2>
        <p class="mute">Open to game developer roles and collaborations.</p>
        <div class="row"><a class="btn primary" href="mailto:${L.email}">✉ Email me</a></div>
      </div>
      <ul class="frame contact-list">${rows.map(([k, v, h]) => `<li><span>${k}</span><a href="${h}" target="_blank" rel="noopener">${esc(v)} ↗</a></li>`).join("")}</ul>
    </div>`);
}

({ home: renderHome, projects: renderProjects, project: renderProject, profile: renderProfile, contact: renderContact })[document.body.dataset.page]?.();
