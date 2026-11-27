(() => {
  const games = Array.isArray(window.GAMES) ? window.GAMES : [];
  const grid = document.getElementById("game-grid");
  const filtersEl = document.getElementById("filters");
  const searchEl = document.getElementById("game-search");
  const emptyEl = document.getElementById("empty-state");
  const noResultsEl = document.getElementById("no-results");
  const countEl = document.getElementById("game-count");
  let activeCategory = "All";

  const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const categories = ["All", ...new Set(games.flatMap(game => game.categories || []))];
  filtersEl.innerHTML = categories.map(category =>
    `<button class="filter-button${category === "All" ? " active" : ""}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`
  ).join("");

  filtersEl.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    filtersEl.querySelectorAll("button").forEach(item =>
      item.classList.toggle("active", item === button)
    );
    render();
  });

  searchEl.addEventListener("input", render);

  function gameCard(game) {
    const title = escapeHtml(game.title || "Untitled game");
    const description = escapeHtml(game.description || "");
    const categories = (game.categories || []).map(tag =>
      `<span class="tag">${escapeHtml(tag)}</span>`
    ).join("");
    const status = escapeHtml(game.status || "In development");
    const icon = game.icon
      ? `<img class="game-icon" src="${escapeHtml(game.icon)}" alt="" loading="lazy" onerror="this.style.display='none'">`
      : (game.symbol ? `<span class="game-icon symbol-icon" aria-hidden="true">${escapeHtml(game.symbol)}</span>` : "");
    const cover = game.image
      ? `<img src="${escapeHtml(game.image)}" alt="${title} cover" loading="lazy" onerror="this.remove()">`
      : `<div class="cover-placeholder"><span>${escapeHtml((game.title || "C").trim().charAt(0).toUpperCase())}</span></div>`;
    const play = game.playUrl
      ? `<a class="card-link primary" href="${escapeHtml(game.playUrl)}" target="_blank" rel="noopener noreferrer">Play game ↗</a>`
      : `<span class="card-link disabled">Coming soon</span>`;
    const steam = game.steamUrl
      ? `<a class="card-link" href="${escapeHtml(game.steamUrl)}" target="_blank" rel="noopener noreferrer">Steam ↗</a>`
      : "";
    return `<article class="game-card">
      <div class="game-cover">${cover}<span class="status">${status}</span></div>
      <div class="card-content">
        <div class="card-topline">${icon}<h3 class="game-title">${title}</h3></div>
        <p class="game-description">${description}</p>
        <div class="tag-list">${categories}</div>
        <div class="card-actions">${play}${steam}</div>
      </div>
    </article>`;
  }

  function render() {
    const query = searchEl.value.trim().toLowerCase();
    const filtered = games.filter(game => {
      const categoryMatch = activeCategory === "All" || (game.categories || []).includes(activeCategory);
      const searchText = [game.title, game.description, ...(game.categories || [])].join(" ").toLowerCase();
      return categoryMatch && searchText.includes(query);
    });
    grid.innerHTML = filtered.map(gameCard).join("");
    countEl.textContent = `${games.length} ${games.length === 1 ? "PROJECT" : "PROJECTS"}`;
    emptyEl.hidden = games.length !== 0;
    noResultsEl.hidden = games.length === 0 || filtered.length !== 0;
    grid.hidden = filtered.length === 0;
    filtersEl.hidden = games.length === 0;
    document.getElementById("toolbar").hidden = games.length === 0;
  }

  const books = Array.isArray(window.BOOKS) ? window.BOOKS : [];
  const bookGrid = document.getElementById("book-grid");
  if (bookGrid) {
    bookGrid.innerHTML = books.map(book => {
      const title = escapeHtml(book.title || "Untitled manuscript");
      const description = escapeHtml(book.description || "");
      const symbol = escapeHtml(book.symbol || "✧");
      const status = escapeHtml(book.status || "In progress");
      const safeUrl = /^https:\/\//i.test(book.url || "") ? book.url : "#";
      return `<article class="book-card">
        <div class="book-art"><span>${symbol}</span><small>WORK IN PROGRESS</small></div>
        <div class="book-content">
          <div class="book-status">${status}</div>
          <h3>${title}</h3>
          <p>${description}</p>
          <a class="text-link" href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">Open manuscript <span>↗</span></a>
        </div>
      </article>`;
    }).join("");
    const count = document.getElementById("book-count");
    if (count) count.textContent = `${books.length} ${books.length === 1 ? "MANUSCRIPT" : "MANUSCRIPTS"}`;
  }
  document.getElementById("year").textContent = new Date().getFullYear();
  render();
})();
