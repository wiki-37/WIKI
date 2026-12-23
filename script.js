window.addEventListener("scroll", () => {
  const banner = document.getElementById("banner");
  if (banner) banner.style.top = window.scrollY * 0.5 + "px";
});

/* Поиск по вики */
let searchIndex = [];
try {
  searchIndex = JSON.parse(
    document.getElementById("searchIndex")?.textContent || "[]"
  );
} catch (error) {
  console.error("Не удалось прочитать индекс поиска", error);
}

const searchInput = document.getElementById("siteSearch");
const searchResults = document.getElementById("siteSearchResults");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function renderResults(query) {
  const text = query.trim().toLowerCase();
  if (!text) {
    searchResults.hidden = true;
    searchResults.innerHTML = "";
    return;
  }

  const matches = searchIndex
    .filter((item) =>
      `${item.title} ${item.section}`.toLowerCase().includes(text)
    )
    .slice(0, 8);

  searchResults.innerHTML = matches.length
    ? matches
        .map(
          (item) =>
            `<a href="${item.file}">${escapeHtml(item.title)}<br><small>${escapeHtml(item.section)}</small></a>`
        )
        .join("")
    : '<p class="search-empty">Ничего не найдено</p>';
  searchResults.hidden = false;
}

searchInput?.addEventListener("input", (event) => {
  renderResults(event.target.value);
});

searchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const first = searchResults.querySelector("a");
    if (first) window.location.href = first.getAttribute("href");
  }
  if (event.key === "Escape") {
    searchInput.value = "";
    renderResults("");
    searchInput.blur();
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-search")) searchResults.hidden = true;
});

document.querySelectorAll("[data-focus-search]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput?.focus();
    searchInput?.scrollIntoView({ block: "center" });
  });
});
