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
  const list = (typeof BOOKS !== 'undefined' ? BOOKS : []).filter(b => b.quoteAr).slice(0, count || 4);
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
  var input = document.getElementById('searchInput');
  var btn = document.getElementById('searchBtn');
  if (!input) return;
  if (input.dataset.searchReady === '1' && document.getElementById('searchDropdown')) return;
  input.dataset.searchReady = '1';
  var box = input.closest('.search-box') || input.parentElement;
  if (box) box.style.position = 'relative';
  var dropdown = document.getElementById('searchDropdown');
  if (!dropdown) {
    dropdown = document.createElement('div');
    dropdown.id = 'searchDropdown';
    dropdown.className = 'search-dropdown';
    if (box) box.appendChild(dropdown);
  }
  function stripHtml(s) { return String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(); }
  function items() {
    var i = (typeof I==='function')?I():null;
    var en = i && i.isEn && i.isEn();
    var list = [];
    var books = (typeof BOOKS!=='undefined'&&BOOKS)?BOOKS:[];
    var articles = (typeof ARTICLES!=='undefined'&&ARTICLES)?ARTICLES:[];
    var designs = (typeof DESIGN_BASICS!=='undefined'&&DESIGN_BASICS)?DESIGN_BASICS:[];
    var quotes = (typeof ARCH_QUOTES!=='undefined'&&ARCH_QUOTES)?ARCH_QUOTES:[];
    var architects = (typeof ARCHITECTS!=='undefined'&&ARCHITECTS)?ARCHITECTS:[];
    var k,b;
    for (k=0;k<books.length;k++){ b=books[k];
      list.push({type:en?'Book':'كتاب', title:en?(b.titleEn||b.titleAr):(b.titleAr||b.titleEn),
        tags:[b.tags,b.titleAr,b.titleEn,b.authorAr,b.authorEn,b.categoryAr,b.categoryEn,b.quoteAr,b.quoteEn,stripHtml(b.bodyAr),stripHtml(b.bodyEn)].join(' '),
        url:'book.html?id='+b.id}); }
    for (k=0;k<articles.length;k++){ b=articles[k];
      list.push({type:en?'Article':'مقال', title:en?(b.titleEn||b.titleAr):(b.titleAr||b.titleEn),
        tags:[b.tags,b.titleAr,b.titleEn,b.excerptAr,b.excerptEn,b.categoryAr,b.categoryEn,stripHtml(b.bodyAr),stripHtml(b.bodyEn)].join(' '),
        url:'article.html?id='+b.id}); }
    for (k=0;k<designs.length;k++){ b=designs[k];
      list.push({type:en?'Basics':'أساس', title:en?(b.titleEn||b.titleAr):(b.titleAr||b.titleEn),
        tags:[b.titleAr,b.titleEn,stripHtml(b.bodyAr),stripHtml(b.bodyEn),'design تصميم'].join(' '),
        url:'design.html#'+b.id}); }
    for (k=0;k<quotes.length;k++){ b=quotes[k];
      list.push({type:en?'Quote':'اقتباس', title:en?(b.textEn||b.textAr):(b.textAr||b.textEn),
        tags:[b.whoAr,b.whoEn,b.textAr,b.textEn,'اقتباس quote'].join(' '),
        url:b.architectId?('architect.html?id='+b.architectId):(b.link||'index.html')}); }
    for (k=0;k<architects.length;k++){ b=architects[k];
      var wt=(b.works||[]).map(function(w){return [w.titleAr,w.titleEn,w.placeAr,w.year,w.noteAr].join(' ');}).join(' ');
      list.push({type:en?'Architect':'معماري', title:en?b.nameEn:b.nameAr,
        tags:[b.nameAr,b.nameEn,b.bioAr,b.bioEn,b.countryAr,b.years,wt,'معماري'].join(' '),
        url:'architect.html?id='+b.id}); }
    return list;
  }
  function run(q) {
    q = String(q||'').trim().toLowerCase();
    if (!q) { dropdown.className='search-dropdown'; dropdown.innerHTML=''; return; }
    var words = q.split(/\s+/).filter(Boolean);
    var all = items(), results = [], ri, it, hay, ok, wi;
    for (ri=0;ri<all.length;ri++){
      it=all[ri]; hay=(it.title+' '+it.tags+' '+it.type).toLowerCase();
      ok = hay.indexOf(q)!==-1;
      if(!ok){ ok=true; for(wi=0;wi<words.length;wi++){ if(hay.indexOf(words[wi])===-1){ok=false;break;} } }
      if(ok){ results.push(it); if(results.length>=12) break; }
    }
    if(!results.length){
      dropdown.innerHTML='<div class="search-empty">مفيش نتائج</div>';
    } else {
      var html='';
      for(ri=0;ri<results.length;ri++){
        html+='<a href="'+results[ri].url+'" class="search-item"><span class="search-item-type">'+results[ri].type+'</span><span class="search-item-title">'+results[ri].title+'</span></a>';
      }
      dropdown.innerHTML=html;
    }
    dropdown.className='search-dropdown open';
  }
  input.oninput=function(){ run(input.value); };
  input.onkeyup=function(){ run(input.value); };
  input.addEventListener('focus', function(){ if(input.value.trim()) run(input.value); });
  input.addEventListener('keydown', function(e){
    if(e.key==='Enter'){ e.preventDefault(); run(input.value); var f=dropdown.querySelector('.search-item'); if(f) location.href=f.getAttribute('href'); }
    if(e.key==='Escape'){ dropdown.className='search-dropdown'; input.blur(); }
  });
  if(btn){ btn.onclick=function(e){ e.preventDefault(); run(input.value); }; }
  document.addEventListener('click', function(e){ if(!e.target.closest('.search-box')) dropdown.className='search-dropdown'; });
  window.addEventListener('dezn-books-lang', function(){ if(input.value.trim()) run(input.value); });
}


function initBookFilters() {
  const grid = document.getElementById('booksGrid');
  if (!grid) return;
  let catKey = 'all';
  const mapAr = { all: 'الكل', theory: 'نظريات', modern: 'حداثة', design: 'تصميم', history: 'تاريخ', interior: 'داخلي', sustain: 'استدامة' };
  const mapEn = { all: 'All', theory: 'Theory', modern: 'Modernism', design: 'Design', history: 'History', interior: 'Interior', sustain: 'Sustainability' };
  function apply() {
    const i = I();
    const q = (document.getElementById('searchInput') && document.getElementById('searchInput').value || '').trim().toLowerCase();
    const list = (typeof BOOKS !== 'undefined' ? BOOKS : []).filter(function (b) {
      const cat = i && i.isEn() ? b.categoryEn : b.categoryAr;
      const want = i && i.isEn() ? mapEn[catKey] : mapAr[catKey];
      const okCat = catKey === 'all' || cat === want;
      const hay = (b.titleAr + ' ' + b.titleEn + ' ' + b.authorAr + ' ' + b.authorEn + ' ' + b.tags).toLowerCase();
      return okCat && (!q || hay.includes(q));
    });
    renderBookCards('booksGrid', list);
  }
  document.querySelectorAll('.filter-btn[data-cat]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn[data-cat]').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      catKey = btn.getAttribute('data-cat');
      apply();
    });
  });
  var si = document.getElementById('searchInput');
  if (si) si.addEventListener('input', apply);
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
    const q = (document.getElementById('searchInput') && document.getElementById('searchInput').value || '').trim().toLowerCase();
    const list = (typeof ARTICLES !== 'undefined' ? ARTICLES : []).filter(function (a) {
      const cat = i && i.isEn() ? a.categoryEn : a.categoryAr;
      const want = i && i.isEn() ? mapEn[catKey] : mapAr[catKey];
      const okCat = catKey === 'all' || cat === want;
      const hay = (a.titleAr + ' ' + a.titleEn + ' ' + a.tags + ' ' + a.excerptAr + ' ' + a.excerptEn).toLowerCase();
      return okCat && (!q || hay.includes(q));
    });
    renderArticleCards('articlesGrid', list);
  }
  document.querySelectorAll('.filter-btn[data-cat]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn[data-cat]').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      catKey = btn.getAttribute('data-cat');
      apply();
    });
  });
  var si = document.getElementById('searchInput');
  if (si) si.addEventListener('input', apply);
  window.addEventListener('dezn-books-lang', apply);
  apply();
}

function renderFeed(containerId) {
  var el = document.getElementById(containerId);
  if (!el || typeof ARCH_QUOTES === 'undefined') return;
  var i = I();
  var en = i && i.isEn && i.isEn();
  el.innerHTML = ARCH_QUOTES.map(function (q) {
    var who = en ? q.whoEn : q.whoAr;
    var kind = en ? q.kindEn : q.kindAr;
    var text = en ? q.textEn : q.textAr;
    var label = en ? q.linkLabelEn : q.linkLabelAr;
    var initials = (en ? q.whoEn : q.whoAr).split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2);
    var archHref = q.architectId ? ('architect.html?id=' + q.architectId) : 'architects.html';
    var bookHref = q.link || '#';
    return '<div class="post-card">' +
      '<div class="post-top"><div class="post-avatar">' + initials + '</div><div><div class="post-who">' + who + '</div><div class="post-kind">' + kind + '</div></div></div>' +
      '<p class="post-text">“' + text + '”</p>' +
      '<div class="post-foot">' +
        '<a href="' + archHref + '">' + who + '</a>' +
        '<a href="' + bookHref + '">' + label + '</a>' +
      '</div></div>';
  }).join('');
}


function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.querySelector('.header-inner > .nav');
  if (!toggle || !nav) return;
  if (toggle.dataset.menuReady === '1') return;
  toggle.dataset.menuReady = '1';

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.header-inner')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function renderDesignPage() {
  const el = document.getElementById('designBlocks');
  if (!el || typeof DESIGN_BASICS === 'undefined') return;
  const i = I();
  el.innerHTML = DESIGN_BASICS.map(function (d) {
    const title = i ? i.designTitle(d) : d.titleAr;
    const body = i ? i.designBody(d) : d.bodyAr;
    return `<div class="design-block" id="${d.id}">
      <img src="${d.img}" alt="${title}" loading="lazy">
      <div class="design-text">
        <h2>${title}</h2>
        ${body}
      </div>
    </div>`;
  }).join('');
}

function bootShared() {
  initSearch();
  initMobileMenu();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootShared);
} else {
  bootShared();
}
