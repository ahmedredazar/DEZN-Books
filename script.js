function renderBookCards(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = '<p class="no-results">لا توجد نتائج</p>';
    return;
  }
  el.innerHTML = list.map(b => `
    <a href="book.html?id=${b.id}" class="book-card">
      <div class="book-cover"><img src="${b.cover}" alt="${b.title}" loading="lazy"></div>
      <div class="book-info">
        <span class="book-cat">${b.category}</span>
        <h3>${b.title}</h3>
        <span class="book-author">${b.author}</span>
        <span class="book-year">${b.year}</span>
      </div>
    </a>
  `).join('');
}

function renderArticleCards(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = '<p class="no-results">لا توجد نتائج</p>';
    return;
  }
  el.innerHTML = list.map(a => `
    <a href="article.html?id=${a.id}" class="article-card">
      <div class="article-img"><img src="${a.img}" alt="${a.title}" loading="lazy"></div>
      <div class="article-body">
        <div class="article-meta">${a.category} · ${a.date}</div>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
      </div>
    </a>
  `).join('');
}

function initSearch() {
  const input = document.getElementById('searchInput');
  const btn = document.getElementById('searchBtn');
  if (!input) return;

  let dropdown = document.getElementById('searchDropdown');
  if (!dropdown) {
    dropdown = document.createElement('div');
    dropdown.id = 'searchDropdown';
    dropdown.className = 'search-dropdown';
    const box = input.closest('.search-box');
    if (box) {
      box.style.position = 'relative';
      box.appendChild(dropdown);
    }
  }

  const items = [
    ...BOOKS.map(b => ({ type: 'كتاب', title: b.title, tags: b.tags + ' ' + b.author, url: 'book.html?id=' + b.id })),
    ...ARTICLES.map(a => ({ type: 'مقال', title: a.title, tags: a.tags + ' ' + a.category, url: 'article.html?id=' + a.id }))
  ];

  function run(q) {
    q = (q || '').trim().toLowerCase();
    if (!q) {
      dropdown.classList.remove('open');
      dropdown.innerHTML = '';
      return;
    }
    const results = items.filter(it => {
      const hay = (it.title + ' ' + it.tags + ' ' + it.type).toLowerCase();
      return hay.includes(q) || q.split(/\s+/).every(w => w && hay.includes(w));
    }).slice(0, 8);

    if (!results.length) {
      dropdown.innerHTML = '<div class="search-empty">مفيش نتائج</div>';
    } else {
      dropdown.innerHTML = results.map(r => `
        <a href="${r.url}" class="search-item">
          <span class="search-item-type">${r.type}</span>
          <span class="search-item-title">${r.title}</span>
        </a>
      `).join('');
    }
    dropdown.classList.add('open');
  }

  input.addEventListener('input', () => run(input.value));
  input.addEventListener('focus', () => { if (input.value.trim()) run(input.value); });
  btn && btn.addEventListener('click', () => run(input.value));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) dropdown.classList.remove('open');
  });
}

function initBookFilters() {
  const grid = document.getElementById('booksGrid');
  if (!grid || typeof BOOKS === 'undefined') return;
  let cat = 'الكل';
  const btns = document.querySelectorAll('.filter-btn[data-cat]');
  function apply() {
    const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
    const list = BOOKS.filter(b => {
      const okCat = cat === 'الكل' || b.category === cat;
      const hay = (b.title + ' ' + b.author + ' ' + b.tags + ' ' + b.category).toLowerCase();
      const okQ = !q || hay.includes(q);
      return okCat && okQ;
    });
    renderBookCards('booksGrid', list);
  }
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      cat = btn.getAttribute('data-cat');
      apply();
    });
  });
  document.getElementById('searchInput')?.addEventListener('input', apply);
  apply();
}

function initArticleFilters() {
  const grid = document.getElementById('articlesGrid');
  if (!grid || typeof ARTICLES === 'undefined') return;
  let cat = 'الكل';
  const btns = document.querySelectorAll('.filter-btn[data-cat]');
  function apply() {
    const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
    const list = ARTICLES.filter(a => {
      const okCat = cat === 'الكل' || a.category === cat;
      const hay = (a.title + ' ' + a.excerpt + ' ' + a.tags + ' ' + a.category).toLowerCase();
      const okQ = !q || hay.includes(q);
      return okCat && okQ;
    });
    renderArticleCards('articlesGrid', list);
  }
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      cat = btn.getAttribute('data-cat');
      apply();
    });
  });
  document.getElementById('searchInput')?.addEventListener('input', apply);
  apply();
}
