(function () {
  const SITE = window.SITE || {};
  const SECTIONS = window.SECTIONS || [];

  const LABELS = {
    pdf: "PDF", doc: "DOC", slides: "PPT", sheet: "XLS",
    video: "▶", image: "IMG", archive: "ZIP", link: "↗",
  };
  const EXT = {
    pdf: "pdf", doc: "doc", docx: "doc", txt: "doc", md: "doc", rtf: "doc", odt: "doc",
    ppt: "slides", pptx: "slides", key: "slides", odp: "slides",
    xls: "sheet", xlsx: "sheet", csv: "sheet", ods: "sheet",
    mp4: "video", mov: "video", webm: "video", mkv: "video",
    png: "image", jpg: "image", jpeg: "image", gif: "image", webp: "image", svg: "image",
    zip: "archive", rar: "archive", "7z": "archive",
  };

  function guessType(url) {
    if (!url) return "link";
    if (/youtube\.com|youtu\.be|vimeo\.com/.test(url)) return "video";
    if (/docs\.google\.com\/presentation/.test(url)) return "slides";
    if (/docs\.google\.com\/spreadsheets/.test(url)) return "sheet";
    if (/docs\.google\.com\/document/.test(url)) return "doc";
    const m = url.split(/[?#]/)[0].match(/\.([a-z0-9]+)$/i);
    return (m && EXT[m[1].toLowerCase()]) || "link";
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function highlight(text, q) {
    const safe = esc(text);
    if (!q) return safe;
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    return safe.replace(re, "<mark>$1</mark>");
  }
  function plural(n) {
    const a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return n + " матеріал";
    if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return n + " матеріали";
    return n + " матеріалів";
  }

  // Header
  document.getElementById("site-title").textContent = SITE.title || "Підготовка до сесії";
  document.getElementById("site-subtitle").textContent = SITE.subtitle || "";
  document.title = SITE.title || document.title;

  if (SITE.sessionDate) {
    const target = new Date(SITE.sessionDate + "T00:00:00");
    const days = Math.ceil((target - new Date()) / 86400000);
    const el = document.getElementById("countdown");
    if (days > 0) { el.textContent = "⏳ До сесії: " + days + " дн."; el.hidden = false; }
  }

  // Nav
  const nav = document.getElementById("nav");
  nav.innerHTML = SECTIONS.map((s) => `<a href="#${esc(s.id)}">${esc(s.emoji || "")} ${esc(s.title)}</a>`).join("");

  // Sections
  const main = document.getElementById("sections");
  const empty = document.getElementById("empty");

  function render(q) {
    q = (q || "").trim().toLowerCase();
    let shown = 0;
    main.innerHTML = SECTIONS.map((s) => {
      const items = (s.items || []).filter((it) =>
        !q || [it.title, it.note, it.tag, s.title].some((v) => v && v.toLowerCase().includes(q))
      );
      if (q && !items.length) return "";
      shown++;
      const list = items.length
        ? `<ul class="items">${items.map((it) => {
            const t = it.type || guessType(it.url);
            const external = /^https?:/.test(it.url || "");
            return `<li class="item"><a href="${esc(it.url || "#")}" ${external ? 'target="_blank" rel="noopener"' : ""}>
              <span class="icon t-${t}">${LABELS[t] || "↗"}</span>
              <span class="item-body">
                <span class="item-title">${highlight(it.title, q)}${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : ""}</span>
                ${it.note ? `<span class="item-note">${highlight(it.note, q)}</span>` : ""}
              </span>
              <span class="arrow">→</span>
            </a></li>`;
          }).join("")}</ul>`
        : `<p class="section-desc">Матеріали скоро з'являться ✍️</p>`;
      return `<section class="section" id="${esc(s.id)}">
        <div class="section-head">
          <div class="section-emoji">${esc(s.emoji || "📁")}</div>
          <div><h2>${esc(s.title)}</h2><div class="section-count">${plural((s.items || []).length)}</div></div>
        </div>
        ${s.description ? `<p class="section-desc">${esc(s.description)}</p>` : ""}
        ${list}
      </section>`;
    }).join("");
    empty.hidden = shown > 0;
  }

  render("");
  document.getElementById("search").addEventListener("input", (e) => render(e.target.value));

  // Active nav link on scroll
  const links = [...nav.querySelectorAll("a")];
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  main.querySelectorAll(".section").forEach((s) => obs.observe(s));
})();
