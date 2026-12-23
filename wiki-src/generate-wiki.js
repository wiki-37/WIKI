/*
 * Генератор вики SCP Site-37 из исходников wiki-src/*.md.
 * Запуск: node wiki-src/generate-wiki.js  (из корня проекта)
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SRC = __dirname;

/* ------------------------------------------------------------------ */
/* Документы служб */
/* ------------------------------------------------------------------ */

const GOOGLE_DOC_MS =
  "https://docs.google.com/document/d/188qTw2pzvx6gKptRRgEvndwbUOv2Bt3VKWNxl88Vdz8/edit?tab=t.0";

const DOCS = {
  general: [],
  science: [
    {
      name: "Регламент Научной Службы",
      desc: "Регламент Работы Научной Службы",
      link: "Регламенты",
      status: "В разработке",
      updated: "27.10.2026",
      owner: "Hellbug_U",
      regulations: "regulations-science-regulation.html",
      text: "reglament-nauchnaya-sluzhba.md",
    },
  ],
  its: [],
  security: [
    { name: "РОПТ", desc: "Регламент обыска помещений и тел.", link: "РОПТ[SCP]", status: "Действительный", updated: "—", owner: "lokotai" },
    { name: "РППС", desc: "Регламент постовой/патрульной службы", link: "РППС[SCP]", status: "Действительный", updated: "4.11", owner: "lokotai" },
    { name: "Устав", desc: "Основные правила службы", link: "Устав", status: "В разработке", updated: "16.12", owner: "lokotai", regulations: "regulations-security-ustav.html", text: "reglament-sluzhba-bezopasnosti.md" },
    { name: "Строевой устав", desc: "Основные строевые правила", link: "Строевой устав СБ", status: "В разработке", updated: "16.12", owner: "lokotai" },
    { name: "Боевой устав", desc: "Основные правила боя", link: "Боевой устав СБ", status: "В разработке", updated: "16.12", owner: "lokotai" },
    { name: "\"Основа-1\"", desc: "Документ с курсами СБ", link: "KOMIIJIEKC", status: "Не используется", updated: "06.11", owner: "lokotai" },
    { name: "РЗ", desc: "Регламент Задержания и Изоляции", link: "РЗ [SCP]", status: "В разработке", updated: "4.11", owner: "lokotai" },
    { name: "СКП", desc: "Система класс-ций правонарушений", link: "СКП", status: "В разработке", updated: "—", owner: "Iokotai" },
    { name: "РОсО", desc: "Регламент Обращения с Оружием", link: "—", status: "В разработке", updated: "16.12", owner: "Iokotai" },
    { name: "Порядок пропуска на КПП", desc: "—", link: "—", status: "Действительный", updated: "—", owner: "—" },
  ],
  medical: [
    {
      name: "Регламент МС",
      desc: "регламент",
      link: GOOGLE_DOC_MS,
      status: "В разработке",
      updated: "—",
      owner: "Эл",
      regulations: "regulations-medical-regulation.html",
      text: "reglament-mc.md",
    },
  ],
  dclass: [
    { name: "Права и обязанности", desc: "Права и обязанности служб", link: "Права и обязанности", status: "Действительный", updated: "—", owner: "миша про" },
    { name: "Правила зонального допуска", desc: "Правила допуска сотрудников в Д-Блок", link: "Правила зонального допуска", status: "Действительный", updated: "—", owner: "миша про" },
    { name: "Правила поведения при ЧС", desc: "Правила поведения при разных угрозах", link: "Правила поведения при ЧС", status: "Действительный", updated: "—", owner: "миша про" },
    { name: "Система повышений", desc: "—", link: "—", status: "В разработке", updated: "—", owner: "PLacidLamb и pineapple__juice" },
    { name: "Система обучения", desc: "—", link: "—", status: "В разработке", updated: "—", owner: "PLacidLamb и pineapple__juice" },
  ],
  tribunal: [
    { name: "Кодекс СВТ", desc: "Кодекс отвечающий за всё", link: "Кодекс СВТ", status: "В разработке", updated: "До акта II", owner: "Satreys" },
    { name: "Процесуальный Кодекс СВТ", desc: "Кодекс отвечающий за дейсвия СВТ", link: "ПРОЦЕССУАЛЬНЫЙ КОДЕКС СВТ", status: "В разработке", updated: "До акта II", owner: "Satreys" },
    { name: "Положение о правах и обязанностях сотрудников СВТ", desc: "Права и обязанности сотрудников СВТ", link: "Положение СВТ", status: "В разработке", updated: "28.10.2026", owner: "Satreys" },
    { name: "Положение Судейского корпуса", desc: "Что делает именно судьи", link: "Положение Судейского корпуса", status: "В разработке", updated: "19.09.2026", owner: "Satreys" },
    { name: "Положение ОСО", desc: "Что делает именно следственный отдел", link: "Положение ОСО", status: "В разработке", updated: "19.09.2026", owner: "Satreys" },
    { name: "Инструкция по взаимодействию СВТ и СБ", desc: "Как следственный отдел взаимодействует с СБ", link: "инструкция по взаимодействию СВТ и СБ", status: "В разработке", updated: "—", owner: "Satreys" },
    { name: "Инструкция о взаимодействии Судеского корпуса и СБ", desc: "Как судейский корпус взаимодействует с СБ", link: "Инструкция о взаимодействии Судейского корпуса и СБ", status: "В разработке", updated: "20.06.2026", owner: "Satreys" },
    { name: "Положение о статусе «особое назначение»", desc: "—", link: "—", status: "В разработке", updated: "—", owner: "Satreys" },
    { name: "Устав ГИН", desc: "—", link: "—", status: "В разработке", updated: "—", owner: "Satreys" },
  ],
  reference: [],
};

const SERVICES = [
  { key: "science", name: "Научная служба", file: "docs-service-science.html", regulationFile: "regulations-science-regulation.html", regulationLabel: "Регламент Научной Службы", docsKey: "science" },
  { key: "its", name: "Инженерно-техническая служба", file: "docs-service-its.html", regulationFile: "regulations-its.html", regulationLabel: "Регламент ИТС", docsKey: "its" },
  { key: "security", name: "Служба Безопасности", file: "docs-service-security.html", regulationFile: "regulations-security-ustav.html", regulationLabel: "Устав Службы Безопасности", docsKey: "security" },
  { key: "medical", name: "Медицинская служба", file: "docs-service-medical.html", regulationFile: "regulations-medical-regulation.html", regulationLabel: "Регламент МС", docsKey: "medical" },
  { key: "dclass", name: "Персонал класса D", file: "docs-service-d-class.html", regulationFile: "regulations-d-class.html", regulationLabel: "Регламент персонала класса D", docsKey: "dclass" },
  { key: "tribunal", name: "Служба Внутреннего Трибунала", file: "docs-service-tribunal.html", regulationFile: "regulations-tribunal.html", regulationLabel: "Регламент СВТ", docsKey: "tribunal" },
  { key: "reference", name: "Справочные", file: "docs-service-reference.html", regulationFile: "regulations-reference.html", regulationLabel: "Справочные регламенты", docsKey: "reference" },
];

/* ------------------------------------------------------------------ */
/* Навигация по вики                                                    */
/* ------------------------------------------------------------------ */

const REGULATION_ARTICLES = [
  { label: "Регламент Научной Службы", file: "regulations-science-regulation.html" },
  { label: "Устав Службы Безопасности", file: "regulations-security-ustav.html" },
  { label: "Регламент МС", file: "regulations-medical-regulation.html" },
  { label: "Регламент ИТС", file: "regulations-its.html" },
  { label: "Регламент СВТ", file: "regulations-tribunal.html" },
  { label: "Регламент персонала класса D", file: "regulations-d-class.html" },
  { label: "Справочные регламенты", file: "regulations-reference.html" },
  { label: "Специальные роли", file: "regulations-special-roles.html" },
  { label: "Роли Обслуживающего Персонала", file: "regulations-service-personnel.html" },
  { label: "Роли Службы Внутреннего Трибунала", file: "regulations-tribunal-roles.html" },
];

const NAV_TREE = [
  { label: "Главная", file: "index.html" },
  {
    label: "О организации",
    file: "about.html",
    children: [
      { label: "Краткий лор", file: "about-lore.html" },
      { label: "Что такое Фонд?", file: "about-fund.html" },
      { label: "Глобальная структура Фонда", file: "about-structure.html" },
      { label: "Объекты на содержании", file: "about-objects.html" },
    ],
  },
  {
    label: "Регламенты",
    file: "regulations.html",
    children: REGULATION_ARTICLES,
  },
  {
    label: "Новичкам",
    file: "newcomers.html",
    children: [
      { label: "Правила РП", file: "newcomers-rp-rules.html" },
      { label: "Основы РП", file: "newcomers-rp-basics.html" },
      { label: "Создание РП персонажа", file: "newcomers-character.html" },
    ],
  },
  {
    label: "Документация",
    file: "documentation.html",
    children: [
      { label: "Правовой кодекс Фонда", file: "docs-legal-code.html" },
      { label: "Классификация сотрудников", file: "docs-classification.html" },
      ...SERVICES.map((s) => ({ label: s.name, file: s.file })),
    ],
  },
  { label: "Гайды & Правила", file: "guides.html" },
  { label: "Канон-хаб", file: "canon-hub.html" },
];

function searchEntries(items, section) {
  const out = [];
  for (const it of items) {
    out.push({ title: it.label, file: it.file, section });
    if (it.children) out.push(...searchEntries(it.children, it.label));
  }
  return out;
}

const SEARCH_INDEX = searchEntries(NAV_TREE, "Вики");

/* ------------------------------------------------------------------ */
/* Markdown -> HTML (сохранены цитаты, списки, таблицы, <details> и т.д.) */
/* ------------------------------------------------------------------ */

const LINK_REWRITE = {
  "https://scp-sp.gitbook.io/scp-info/novichkam/pravila-rp.md": "newcomers-rp-rules.html",
};

function inline(text) {
  const tags = [];
  let s = text
    .replace(/&(?!(?:#\d+|#x[0-9a-f]+|[a-zA-Z]+);)/gi, "&amp;")
    .replace(/<\/?[a-zA-Z][^>]*>/g, (m) => {
      tags.push(m);
      return `\u0000${tags.length - 1}\u0000`;
    })
    .replace(/\\\[/g, "\u0001").replace(/\\\]/g, "\u0002")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (all, label, url) => {
      const target = LINK_REWRITE[url] || url;
      const external = /^https?:\/\//.test(target);
      return `<a href="${target}"${external ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
    })
    .replace(/\u0001/g, "[").replace(/\u0002/g, "]");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => tags[Number(i)]);
}

function isSpecial(line) {
  const t = line.trim();
  return (
    /^#{1,6}\s/.test(t) ||
    /^([-*+]|\d+\.)\s/.test(t) ||
    /^>\s?/.test(t) ||
    /^\|/.test(t) ||
    /^(\*\*\*|---)$/.test(t) ||
    /^\{%/.test(t) ||
    /^<\/?[a-zA-Z]/.test(t)
  );
}

function parseList(lines, start) {
  const items = [];
  let i = start;
  while (i < lines.length) {
    const m = lines[i].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
    if (!m) break;
    items.push({ indent: m[1].length, ordered: /\d/.test(m[2]), text: m[3] });
    i++;
  }
  function render(level, from) {
    let out = "";
    let j = from;
    const ordered = items[j] && items[j].ordered;
    const tag = ordered ? "ol" : "ul";
    let opened = false;
    while (j < items.length && items[j].indent >= level) {
      if (!opened) {
        out += `<${tag}>`;
        opened = true;
      }
      if (items[j].indent > level) {
        const nested = render(items[j].indent, j);
        out = out.replace(/<\/li>$/, `${nested}</li>`);
        while (j < items.length && items[j].indent > level) j++;
        continue;
      }
      out += `<li>${inline(items[j].text)}</li>`;
      j++;
    }
    if (opened) out += `</${tag}>`;
    return out;
  }
  return { html: render(items[0].indent, 0), next: i };
}

function parseTable(lines, start) {
  const rows = [];
  let i = start;
  while (i < lines.length && /^\|/.test(lines[i].trim())) {
    rows.push(lines[i].trim());
    i++;
  }
  const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  let html = "<table>";
  rows.forEach((r, idx) => {
    if (/^\|[\s:\-|]+\|$/.test(r)) return;
    const c = cells(r);
    html += "<tr>";
    c.forEach((cell) => {
      html += idx === 0 ? `<th>${inline(cell)}</th>` : `<td>${inline(cell)}</td>`;
    });
    html += "</tr>";
  });
  return { html: html + "</table>", next: i };
}

function parseMarkdown(md) {
  let lines = md.split(/\r?\n/);
  if (lines[0] && lines[0].startsWith("> For the complete documentation index")) lines.shift();
  return parseLines(lines);
}

function parseLines(lines) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) {
      i++;
      continue;
    }

    // GitBook-подсказки
    const hint = t.match(/^\{%\s*hint\s+style="([^"]+)"[^%]*%\}/);
    if (hint) {
      const style = hint[1];
      i++;
      const inner = [];
      while (i < lines.length && !/\{%\s*endhint\s*%\}/.test(lines[i])) inner.push(lines[i++]);
      i++;
      out.push('<div class="addendum">');
      inner.filter((x) => x.trim()).forEach((x) => out.push(`<p>${inline(x.trim())}</p>`));
      out.push("</div>");
      continue;
    }

    // Блоки <details> / <summary> — содержимое внутри тоже переводим из markdown
    if (/^<details>/.test(t)) {
      i++;
      const inner = [];
      while (i < lines.length && !/^<\/details>/.test(lines[i].trim())) inner.push(lines[i++]);
      i++;
      out.push("<details>");
      out.push(parseLines(inner));
      out.push("</details>");
      continue;
    }

    // Строки с готовым HTML (summary, h3 align="center", ссылки) оставляем как есть
    if (/^<\/?[a-zA-Z]/.test(t) && />$/.test(t)) {
      out.push(t);
      i++;
      continue;
    }

    // Заголовки
    const h = t.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      out.push(`<h${level}>${inline(h[2])}</h${level}>`);
      i++;
      continue;
    }

    if (/^(\*\*\*|---)$/.test(t)) {
      out.push("<hr>");
      i++;
      continue;
    }

    // Цитаты
    if (/^>\s?/.test(t)) {
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      out.push(`<div class="addendum quote">${parseLines(quote)}</div>`);
      continue;
    }

    // Таблицы
    if (/^\|/.test(t)) {
      const res = parseTable(lines, i);
      out.push(res.html);
      i = res.next;
      continue;
    }

    // Списки
    if (/^(\s*)([-*+]|\d+\.)\s+/.test(line)) {
      const res = parseList(lines, i);
      out.push(res.html);
      i = res.next;
      continue;
    }

    // Абзац
    const para = [t.replace(/\\\s*$/, "")];
    i++;
    while (i < lines.length && lines[i].trim() && !isSpecial(lines[i])) {
      para.push(lines[i].replace(/\\\s*$/, "").trim());
      i++;
    }
    out.push(`<p>${inline(para.filter(Boolean).join("<br>"))}</p>`);
  }
  return out.join("\n");
}

/* ------------------------------------------------------------------ */
/* Шаблон страницы                                                     */
/* ------------------------------------------------------------------ */

function page(title, currentFile, breadcrumbs, content) {
  const searchIndex = JSON.stringify(SEARCH_INDEX).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, user-scalable=no">
    <link href="style.css" rel="stylesheet">
    <link href="icon.png" rel="icon">
    <title>${title} — SCP Site-37</title>
</head>
<body>
    <header class="site-header">
        <a href="index.html" class="brand"><img src="shapka.png" id="banner"></a>
    </header>
    <main id="main">
        <div class="content-wrap">
            <div class="search-bar">
                <div class="nav-search">
                    <input type="search" id="siteSearch" class="search-input" placeholder="Поиск по вики" autocomplete="off" aria-label="Поиск по вики">
                    <div class="search-results" id="siteSearchResults" hidden></div>
                </div>
            </div>
            <article>
                ${breadcrumbs.length
                  ? `<p class="breadcrumbs">${breadcrumbs
                      .map((b, idx) =>
                        idx === breadcrumbs.length - 1
                          ? `<span>${b.label}</span>`
                          : `<a href="${b.file}">${b.label}</a> → `
                      )
                      .join("")}</p>`
                  : ""}
                ${content}
            </article>
        </div>
    </main>
    <footer class="site-footer">
        <span>SCP Site-37 · внутренняя вики сообщества</span>
        <a href="index.html">На главную</a>
    </footer>
    <script id="searchIndex" type="application/json">${searchIndex}</script>
    <script src="script.js"></script>
</body>
</html>
`;
}

function crumbs(...items) {
  return items;
}
const HOME_CRUMB = { label: "Вики", file: "index.html" };

/* ------------------------------------------------------------------ */
/* Страницы из markdown                                                */
/* ------------------------------------------------------------------ */

const ARTICLES = [
  { file: "about-lore.html", title: "Краткий лор", src: "o-organizacii_kratkii-lor.md", crumbs: [HOME_CRUMB, { label: "О организации", file: "about.html" }] },
  { file: "about-fund.html", title: "Что такое Фонд?", src: "o-organizacii_chto-takoe-fond.md", crumbs: [HOME_CRUMB, { label: "О организации", file: "about.html" }] },
  { file: "about-structure.html", title: "Глобальная структура Фонда", src: "o-organizacii_globalnaya-struktura-fonda.md", crumbs: [HOME_CRUMB, { label: "О организации", file: "about.html" }] },
  { file: "about-objects.html", title: "Объекты на содержании", src: "o-organizacii_obekty-na-soderzhanii.md", crumbs: [HOME_CRUMB, { label: "О организации", file: "about.html" }] },
  { file: "regulations-special-roles.html", title: "Специальные роли", src: "roli_specialnye-roli.md", crumbs: [HOME_CRUMB, { label: "Регламенты", file: "regulations.html" }] },
  { file: "regulations-service-personnel.html", title: "Роли Обслуживающего Персонала", src: "roli_roli-obsluzhivayushego-personala.md", crumbs: [HOME_CRUMB, { label: "Регламенты", file: "regulations.html" }] },
  { file: "regulations-tribunal-roles.html", title: "Роли Службы Внутреннего Трибунала", src: "roli_roli-sluzhby-vnutrennego-tribunala.md", crumbs: [HOME_CRUMB, { label: "Регламенты", file: "regulations.html" }] },
  { file: "newcomers-rp-rules.html", title: "Правила РП", src: "novichkam_pravila-rp.md", crumbs: [HOME_CRUMB, { label: "Новичкам", file: "newcomers.html" }] },
  { file: "newcomers-rp-basics.html", title: "Основы РП", src: "novichkam_rp_rules.md", crumbs: [HOME_CRUMB, { label: "Новичкам", file: "newcomers.html" }] },
  { file: "newcomers-character.html", title: "Создание РП персонажа", src: "novichkam_sozdanie-rp-personazha.md", crumbs: [HOME_CRUMB, { label: "Новичкам", file: "newcomers.html" }] },
  { file: "docs-legal-code.html", title: "Правовой кодекс Фонда", src: "dokumentaciya_pravovoi-kodeks-fonda.md", crumbs: [HOME_CRUMB, { label: "Документация", file: "documentation.html" }] },
  { file: "docs-classification.html", title: "Классификация сотрудников", src: "dokumentaciya_klassifikaciya-sotrudnikov.md", crumbs: [HOME_CRUMB, { label: "Документация", file: "documentation.html" }] },
];

/* ------------------------------------------------------------------ */
/* Сводные и индексные страницы                                        */
/* ------------------------------------------------------------------ */

function simpleList(items) {
  return `<ul>${items.map((i) => `<li><a href="${i.file}">${i.label}</a>${i.note ? ` — ${i.note}` : ""}</li>`).join("")}</ul>`;
}

const HOME_CONTENT = `
<section class="hero addendum">
    <h1>Вики SCP Site-37</h1>
    <p><strong>SCP Site-37</strong> - Коммьюнити и сообщество РПшеров и фанатов SCP, представляющие РП сервер основанный по образу вселенной SCP. В первую очередь мы друзья, во вторую мы РПшеры.</p>
    <p>Этот сайт - вики, нрп свод информации, о том, как обосноваться в сообществе, как правильно РПшить, и прочая подобная информация необходимая для комфортного время проведения в нашем сообществе.</p>
    <p><a class="start-playing" href="newcomers.html">Начать играть на проекте</a></p>
</section>

<h2>Разделы вики</h2>
<div class="card-grid">
    <a class="wiki-card" href="newcomers.html">
        <h3>Новичкам</h3>
        <p>Правила РП, основы и создание персонажа.</p>
        <span>3 статьи →</span>
    </a>
    <a class="wiki-card" href="regulations.html">
        <h3>Регламенты</h3>
        <p>Регламенты и уставы всех служб, а также должностные роли.</p>
        <span>10 статей →</span>
    </a>
    <a class="wiki-card" href="documentation.html">
        <h3>Документация</h3>
        <p>Кодексы, классификации и документация служб.</p>
        <span>9 страниц →</span>
    </a>
    <a class="wiki-card" href="about.html">
        <h3>О организации</h3>
        <p>Лор Зоны-37, структура Фонда и объекты на содержании.</p>
        <span>4 статьи →</span>
    </a>
    <a class="wiki-card" href="guides.html">
        <h3>Гайды &amp; Правила</h3>
        <p>Полезные материалы и правила проекта.</p>
        <span>Открыть раздел →</span>
    </a>
    <a class="wiki-card" href="canon-hub.html">
        <h3>Канон-хаб</h3>
        <p>Материалы канона и связанные страницы.</p>
        <span>Открыть раздел →</span>
    </a>
</div>

<h2>Часто нужно</h2>
<div class="addendum">
    <ul class="link-columns">
        <li><a href="newcomers-rp-rules.html">Правила РП</a></li>
        <li><a href="newcomers-rp-basics.html">Основы РП</a></li>
        <li><a href="newcomers-character.html">Создание РП персонажа</a></li>
        <li><a href="regulations-science-regulation.html">Регламент Научной Службы</a></li>
        <li><a href="regulations-medical-regulation.html">Регламент МС</a></li>
        <li><a href="regulations-security-ustav.html">Устав СБ</a></li>
        <li><a href="regulations-special-roles.html">Специальные роли</a></li>
        <li><a href="docs-legal-code.html">Правовой кодекс Фонда</a></li>
        <li><a href="documentation.html">Документация</a></li>
        <li><a href="about-lore.html">Краткий лор</a></li>
    </ul>
</div>`;

const ORG_INDEX = `
<p>Материалы о вселенной Зоны-37, Фонде и объектах на содержании.</p>
<div class="addendum">
    <h2>Статьи раздела</h2>
    ${simpleList([
      { label: "Краткий лор", file: "about-lore.html" },
      { label: "Что такое Фонд?", file: "about-fund.html" },
      { label: "Глобальная структура Фонда", file: "about-structure.html" },
      { label: "Объекты на содержании", file: "about-objects.html" },
    ])}
</div>`;

const REGULATIONS_INDEX = `
<p>Регламенты, уставы и должностные роли служб Зоны-37.</p>
<div class="addendum">
    <h2>Регламенты и уставы</h2>
    <ul>
        ${SERVICES.map((s) => `<li><a href="${s.regulationFile}">${s.regulationLabel}</a></li>`).join("\n        ")}
    </ul>
</div>
<div class="addendum">
    <h2>Должностные роли</h2>
    ${simpleList([
      { label: "Специальные роли", file: "regulations-special-roles.html" },
      { label: "Роли Обслуживающего Персонала", file: "regulations-service-personnel.html" },
      { label: "Роли Службы Внутреннего Трибунала", file: "regulations-tribunal-roles.html" },
    ])}
</div>`;

const NEWCOMERS_INDEX = `
<div class="addendum">
    <h2>Статьи раздела</h2>
    ${simpleList([
      { label: "Правила РП", file: "newcomers-rp-rules.html" },
      { label: "Основы РП", file: "newcomers-rp-basics.html" },
      { label: "Создание РП персонажа", file: "newcomers-character.html" },
    ])}
</div>`;

const DOCS_INDEX = `
<div class="addendum">
    <h2>Общая документация</h2>
    ${simpleList([
      { label: "Правовой кодекс Фонда", file: "docs-legal-code.html" },
      { label: "Классификация сотрудников", file: "docs-classification.html" },
    ])}
</div>
<div class="addendum">
    <h2>Документация служб</h2>
    <ul>${SERVICES.map((s) => `<li><a href="${s.file}">${s.name}</a></li>`).join("")}</ul>
</div>
<div class="addendum">
    <h2>Регламенты и уставы</h2>
    <ul>${SERVICES.map((s) => `<li><a href="${s.regulationFile}">${s.regulationLabel}</a></li>`).join("")}</ul>
</div>`;

const GUIDES_INDEX = `
<div class="addendum">
    <p>текст</p>
</div>
<div class="addendum">
    <h2>Материалы</h2>
    <ul>
        <li><a href="#">Ссылка</a></li>
    </ul>
</div>`;

const CANON_INDEX = `
<div class="addendum">
    <p>текст</p>
</div>
<div class="addendum">
    <h2>Материалы</h2>
    <ul>
        <li><a href="#">Ссылка</a></li>
    </ul>
</div>`;

function docCard(doc) {
  const text = doc.text ? parseMarkdown(readSrc(doc.text)) : `<p>${doc.desc}</p>`;
  return `<div class="addendum doc-card">
    <h3>${doc.name}</h3>
    ${text}
</div>`;
}

function servicePage(service) {
  const docs = DOCS[service.docsKey] || [];
  const files = docs.map((doc, i) => ({
    label: doc.name,
    file: `docs-${service.docsKey}-${i + 1}.html`,
    note: doc.desc && doc.desc !== "—" ? doc.desc : "",
  }));
  return `
<div class="addendum">
    <h2>Документы службы</h2>
    ${files.length ? simpleList(files) : "<p>Статья в разработке.</p>"}
</div>
<div class="addendum">
    <h2>Регламент службы</h2>
    <ul>${simpleList([{ label: service.regulationLabel, file: service.regulationFile }]).replace(/^<ul>|<\/ul>$/g, "")}</ul>
</div>`;
}

/* ------------------------------------------------------------------ */
/* Запись файлов                                                       */
/* ------------------------------------------------------------------ */

function write(file, html) {
  fs.writeFileSync(path.join(ROOT, file), html, "utf8");
}

function readSrc(name) {
  return fs.readFileSync(path.join(SRC, name), "utf8");
}

function generate() {
  // Статьи из markdown
  ARTICLES.forEach((a) => {
    write(a.file, page(a.title, a.file, a.crumbs, parseMarkdown(readSrc(a.src))));
  });

  // Индексные страницы
  const indexPages = [
    { file: "index.html", title: "Вики SCP Site-37", crumbs: [], body: HOME_CONTENT },
    { file: "about.html", title: "О организации", crumbs: [HOME_CRUMB], body: ORG_INDEX },
    { file: "regulations.html", title: "Регламенты", crumbs: [HOME_CRUMB], body: REGULATIONS_INDEX },
    { file: "newcomers.html", title: "Новичкам", crumbs: [HOME_CRUMB], body: NEWCOMERS_INDEX },
    { file: "documentation.html", title: "Документация", crumbs: [HOME_CRUMB], body: DOCS_INDEX },
    { file: "guides.html", title: "Гайды & Правила", crumbs: [HOME_CRUMB], body: GUIDES_INDEX },
    { file: "canon-hub.html", title: "Канон-хаб", crumbs: [HOME_CRUMB], body: CANON_INDEX },
  ];
  indexPages.forEach((p) => write(p.file, page(p.title, p.file, p.crumbs, p.body)));

  // Страницы документации служб
  SERVICES.forEach((s) => {
    write(
      s.file,
      page(
        `Документация: ${s.name}`,
        s.file,
        [HOME_CRUMB, { label: "Документация", file: "documentation.html" }],
        servicePage(s)
      )
    );
  });

  // Страницы регламентов (по одной на каждую службу)
  SERVICES.forEach((s) => {
    const doc = (DOCS[s.docsKey] || []).find((d) => d.regulations === s.regulationFile || (d.text && d.name === s.regulationLabel));
    const content = doc
      ? `${docCard(doc)}\n<div class="addendum"><p>Документация службы: <a href="${s.file}">${s.name}</a>.</p></div>`
      : `<div class="addendum">
    <h1>${s.regulationLabel}</h1>
    <p>Статья в разработке.</p>
</div>`;
    write(
      s.regulationFile,
      page(s.regulationLabel, s.regulationFile, [HOME_CRUMB, { label: "Регламенты", file: "regulations.html" }], content)
    );
  });

  // Страницы документов служб (по одному документу на страницу)
  SERVICES.forEach((s) => {
    (DOCS[s.docsKey] || []).forEach((doc, i) => {
      const file = `docs-${s.docsKey}-${i + 1}.html`;
      const text = doc.text ? parseMarkdown(readSrc(doc.text)) : `<p>${doc.desc && doc.desc !== "—" ? doc.desc : "Статья в разработке."}</p>`;
      write(
        file,
        page(
          doc.name,
          file,
          [HOME_CRUMB, { label: "Документация", file: "documentation.html" }, { label: s.name, file: s.file }],
          `<div class="addendum">
    <h1>${doc.name}</h1>
    ${text}
</div>`
        )
      );
    });
  });

  console.log(`Создано страниц: ${ARTICLES.length + indexPages.length + SERVICES.length + SERVICES.length}`);
}

generate();
