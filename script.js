function I() { return window.DEZN_BOOKS_I18N || null; }

function renderBookCards(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const i = I();
  if (!list.length) {
    el.innerHTML = '<p class="no-results">' + (i ? i.t('search.empty') : '—') + '</p>';
    return;
  }
  el.innerHTML = list.map(b => {
    const title = i ? i.bookTitle(b) : b.titleAr;
    const author = i ? i.bookAuthor(b) : b.authorAr;
    const cat = i ? i.bookCat(b) : b.categoryAr;
    const dl = i ? i.t('download') : 'تحميل';
    return `<article class="book-card">
      <a href="book.html?id=${b.id}" class="book-cover"><img src="${b.cover}" alt="${title}" loading="lazy"></a>
      <div class="book-info">
        <span class="book-cat">${cat}</span>
        <h3><a href="book.html?id=${b.id}">${title}</a></h3>
        <span class="book-author">${author}</span>
        <span class="book-year">${b.year}</span>
        <div class="book-actions">
          <a class="btn-dl" href="${b.download}" target="_blank" rel="noopener">${dl}</a>
          <a class="btn-open" href="book.html?id=${b.id}">${i ? i.t('openBook') : 'صفحة الكتاب'}</a>
        </div>
      </div>
    </article>`;
  }).join('');
}

function renderArticleCards(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const i = I();
  if (!list.length) {
    el.innerHTML = '<p class="no-results">' + (i ? i.t('search.empty') : '—') + '</p>';
    return;
  }
  el.innerHTML = list.map(a => {
    const title = i ? i.artTitle(a) : a.titleAr;
    const cat = i ? i.artCat(a) : a.categoryAr;
    const excerpt = i ? i.artExcerpt(a) : a.excerptAr;
    return `<a href="article.html?id=${a.id}" class="article-card">
      <div class="article-img"><img src="${a.img}" alt="${title}" loading="lazy"></div>
      <div class="article-body">
        <div class="article-meta">${cat} · ${a.date}</div>
        <h3>${title}</h3>
        <p>${excerpt}</p>
      </div>
    </a>`;
  }).join('');
}

function renderQuotes(containerId, count) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const i = I();
  const list = BOOKS.filter(b => b.quoteAr).slice(0, count || 4);
  el.innerHTML = list.map(b => {
    const q = i ? i.bookQuote(b) : b.quoteAr;
    const title = i ? i.bookTitle(b) : b.titleAr;
    const author = i ? i.bookAuthor(b) : b.authorAr;
    return `<a href="book.html?id=${b.id}" class="quote-card">
      <blockquote>${q}</blockquote>
      <cite>${author} — <span>${title}</span></cite>
    </a>`;
  }).join('');
}

function renderDesignCards(containerId) {
  const el = document.getElementById(containerId);
  if (!el || typeof DESIGN_BASICS === 'undefined') return;
  const i = I();
  el.innerHTML = DESIGN_BASICS.map(d => {
    const title = i ? i.designTitle(d) : d.titleAr;
    return `<a href="design.html#${d.id}" class="article-card">
      <div class="article-img"><img src="${d.img}" alt="${title}" loading="lazy"></div>
      <div class="article-body"><h3>${title}</h3></div>
    </a>`;
  }).join('');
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
    if (box) { box.style.position = 'relative'; box.appendChild(dropdown); }
  }

  function items() {
    const i = I();
    return [
      ...BOOKS.map(b => ({
        type: i ? i.t('type.book') : 'كتاب',
        title: i ? i.bookTitle(b) : b.titleAr,
        tags: b.tags + ' ' + b.titleAr + ' ' + b.titleEn + ' ' + b.authorAr + ' ' + b.authorEn,
        url: 'book.html?id=' + b.id
      })),
      ...ARTICLES.map(a => ({
        type: i ? i.t('type.article') : 'مقال',
        title: i ? i.artTitle(a) : a.titleAr,
        tags: a.tags + ' ' + a.titleAr + ' ' + a.titleEn,
        url: 'article.html?id=' + a.id
      })),
      ...(typeof DESIGN_BASICS !== 'undefined' ? DESIGN_BASICS.map(d => ({
        type: i ? i.t('type.design') : 'أساس',
        title: i ? i.designTitle(d) : d.titleAr,
        tags: d.titleAr + ' ' + d.titleEn + ' design basics',
        url: 'design.html#' + d.id
      })) : [])
    ];
  }

  function run(q) {
    q = (q || '').trim().toLowerCase();
    if (!q) { dropdown.classList.remove('open'); dropdown.innerHTML = ''; return; }
    const results = items().filter(it => {
      const hay = (it.title + ' ' + it.tags + ' ' + it.type).toLowerCase();
      return hay.includes(q) || q.split(/\s+/).every(w => w && hay.includes(w));
    }).slice(0, 8);
    const empty = I() ? I().t('search.empty') : '—';
    dropdown.innerHTML = results.length
      ? results.map(r => `<a href="${r.url}" class="search-item"><span class="search-item-type">${r.type}</span><span class="search-item-title">${r.title}</span></a>`).join('')
      : `<div class="search-empty">${empty}</div>`;
    dropdown.classList.add('open');
  }

  input.addEventListener('input', () => run(input.value));
  input.addEventListener('focus', () => { if (input.value.trim()) run(input.value); });
  btn && btn.addEventListener('click', () => run(input.value));
  document.addEventListener('click', e => { if (!e.target.closest('.search-box')) dropdown.classList.remove('open'); });
}

function initBookFilters() {
  const grid = document.getElementById('booksGrid');
  if (!grid) return;
  let catKey = 'all';
  const mapAr = { all: 'الكل', theory: 'نظريات', modern: 'حداثة', design: 'تصميم', history: 'تاريخ', interior: 'داخلي', sustain: 'استدامة' };
  const mapEn = { all: 'All', theory: 'Theory', modern: 'Modernism', design: 'Design', history: 'History', interior: 'Interior', sustain: 'Sustainability' };
  function apply() {
    const i = I();
    const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
    const list = BOOKS.filter(b => {
      const cat = i && i.isEn() ? b.categoryEn : b.categoryAr;
      const want = i && i.isEn() ? mapEn[catKey] : mapAr[catKey];
      const okCat = catKey === 'all' || cat === want;
      const hay = (b.titleAr + ' ' + b.titleEn + ' ' + b.authorAr + ' ' + b.authorEn + ' ' + b.tags).toLowerCase();
      return okCat && (!q || hay.includes(q));
    });
    renderBookCards('booksGrid', list);
  }
  document.querySelectorAll('.filter-btn[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn[data-cat]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      catKey = btn.getAttribute('data-cat');
      apply();
    });
  });
  document.getElementById('searchInput')?.addEventListener('input', apply);
  window.addEventListener('dezn-books-lang', apply);
  apply();
}

function initArticleFilters() {
  const grid = document.getElementById('articlesGrid');
  if (!grid) return;
  let catKey = 'all';
  const mapAr = { all: 'الكل', concepts: 'مفاهيم', history: 'تاريخ', figures: 'شخصيات', sustain: 'استدامة' };
  const mapEn = { all: 'All', concepts: 'Concepts', history: 'History', figures: 'Figures', sustain: 'Sustainability' };
  function apply() {
    const i = I();
    const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
    const list = ARTICLES.filter(a => {
      const cat = i && i.isEn() ? a.categoryEn : a.categoryAr;
      const want = i && i.isEn() ? mapEn[catKey] : mapAr[catKey];
      const okCat = catKey === 'all' || cat === want;
      const hay = (a.titleAr + ' ' + a.titleEn + ' ' + a.tags + ' ' + a.excerptAr + ' ' + a.excerptEn).toLowerCase();
      return okCat && (!q || hay.includes(q));
    });
    renderArticleCards('articlesGrid', list);
  }
  document.querySelectorAll('.filter-btn[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn[data-cat]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      catKey = btn.getAttribute('data-cat');
      apply();
    });
  });
  document.getElementById('searchInput')?.addEventListener('input', apply);
  window.addEventListener('dezn-books-lang', apply);
  apply();
}

function renderFeed(containerId) {
  const el = document.getElementById(containerId);
  if (!el || typeof ARCH_QUOTES === 'undefined') return;
  const i = I();
  const en = i && i.isEn();
  el.innerHTML = ARCH_QUOTES.map(q => {
    const who = en ? q.whoEn : q.whoAr;
    const kind = en ? q.kindEn : q.kindAr;
    const text = en ? q.textEn : q.textAr;
    const label = en ? q.linkLabelEn : q.linkLabelAr;
    const initials = (en ? q.whoEn : q.whoAr).split(/\s+/).map(w => w[0]).join('').slice(0, 2);
    return `<a href="${q.link}" class="post-card">
      <div class="post-top">
        <div class="post-avatar">${initials}</div>
        <div>
          <div class="post-who">${who}</div>
          <div class="post-kind">${kind}</div>
        </div>
      </div>
      <p class="post-text">“${text}”</p>
      <div class="post-foot">
        <span>${label}</span>
      </div>
    </a>`;
  }).join('');
}
