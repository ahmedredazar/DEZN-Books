(function () {
  const S = {
    ar: {
      'nav.home': 'الرئيسية', 'nav.books': 'الكتب', 'nav.articles': 'معلومات',
      'nav.design': 'أسس التصميم', 'nav.founder': 'أحمد رضا', 'nav.contact': 'تواصل',
      'search.ph': 'ابحث عن كتاب أو موضوع...', 'search.empty': 'مفيش نتائج',
      'hero.kicker': 'مكتبة DEZN', 'hero.title': 'كتب ومعلومات معمارية',
      'hero.sub': 'مساحة للقراءة والمعرفة: كتب كلاسيكية ومعاصرة، ومقالات تشرح مفاهيم العمارة والتصميم.',
      'sec.books': 'كتب مختارة', 'sec.articles': 'معلومات معمارية', 'sec.quotes': 'اقتباسات',
      'sec.allBooks': 'كل الكتب ←', 'sec.allArticles': 'كل المقالات ←',
      'books.title': 'الكتب', 'books.meta': 'مراجع ونصوص في العمارة والتصميم',
      'articles.title': 'معلومات معمارية', 'articles.meta': 'مقالات ومداخل في المفاهيم والتاريخ والاستدامة',
      'design.title': 'أسس التصميم', 'design.meta': 'مبادئ أساسية بالصور والشرح',
      'download': 'تحميل الكتاب', 'openBook': 'صفحة الكتاب', 'back.books': '← العودة للكتب',
      'back.articles': '← العودة للمقالات', 'back.design': '← العودة لأسس التصميم',
      'type.book': 'كتاب', 'type.article': 'مقال', 'type.design': 'أساس',
      'founder.hero': 'مؤسس الموقع', 'founder.meta': 'المهندس أحمد رضا · DEZN',
      'founder.name': 'م. أحمد رضا', 'founder.role': 'مصمم معماري · مؤسس DEZN',
      'founder.p1': 'مهندس معماري ومؤسس منصة DEZN ومكتبة DEZN — مساحة للمشاريع المعمارية والمعرفة.',
      'founder.p2': 'يهتم بالتصميم السكني والتجاري والحلول الوظيفية مع الجمال والاستدامة.',
      'founder.p3': 'المكتبة جزء من رؤية مشاركة المراجع والمفاهيم المعمارية بالعربية.',
      'contact.title': 'تواصل معنا', 'contact.meta': 'للاستفسارات والاقتراحات',
      'contact.intro': 'تواصل مباشرة عبر القنوات التالية',
      'contact.call': 'اتصال', 'contact.channel': 'قناة واتساب', 'contact.channel.val': 'اشترك في القناة',
      'about.title': 'عن المكتبة', 'about.meta': 'مساحة معرفة تابعة لـ DEZN',
      'about.p1': 'مكتبة DEZN منصة للكتب والمقالات المعمارية: من النصوص الكلاسيكية إلى المداخل العملية.',
      'about.p2': 'الهدف تسهيل الوصول لمراجع مختارة ومعلومات واضحة بالعربية، بنفس روح تصميم DEZN.',
      'footer': '© 2026 DEZN. كتب ومعلومات معمارية.',
      'cat.all': 'الكل', 'cat.theory': 'نظريات', 'cat.modern': 'حداثة', 'cat.design': 'تصميم',
      'cat.history': 'تاريخ', 'cat.interior': 'داخلي', 'cat.sustain': 'استدامة',
      'acat.concepts': 'مفاهيم', 'acat.history': 'تاريخ', 'acat.figures': 'شخصيات', 'acat.sustain': 'استدامة'
    },
    en: {
      'nav.home': 'Home', 'nav.books': 'Books', 'nav.articles': 'Articles',
      'nav.design': 'Design basics', 'nav.founder': 'Ahmed Reda', 'nav.contact': 'Contact',
      'search.ph': 'Search books or topics...', 'search.empty': 'No results',
      'hero.kicker': 'DEZN Library', 'hero.title': 'Books & architectural knowledge',
      'hero.sub': 'A space for reading and knowledge: classic and contemporary books, and articles on architecture and design.',
      'sec.books': 'Featured books', 'sec.articles': 'Architectural notes', 'sec.quotes': 'Quotes',
      'sec.allBooks': 'All books →', 'sec.allArticles': 'All articles →',
      'books.title': 'Books', 'books.meta': 'References and texts in architecture and design',
      'articles.title': 'Architectural notes', 'articles.meta': 'Articles on concepts, history, and sustainability',
      'design.title': 'Design basics', 'design.meta': 'Core principles with images and notes',
      'download': 'Download book', 'openBook': 'Book page', 'back.books': '← Back to books',
      'back.articles': '← Back to articles', 'back.design': '← Back to design basics',
      'type.book': 'Book', 'type.article': 'Article', 'type.design': 'Basics',
      'founder.hero': 'Site founder', 'founder.meta': 'Eng. Ahmed Reda · DEZN',
      'founder.name': 'Eng. Ahmed Reda', 'founder.role': 'Architect · Founder of DEZN',
      'founder.p1': 'Architect and founder of DEZN and DEZN Library — a space for projects and architectural knowledge.',
      'founder.p2': 'Focused on residential and commercial design and functional solutions with beauty and sustainability.',
      'founder.p3': 'The library shares selected references and architectural ideas in Arabic and English.',
      'contact.title': 'Contact us', 'contact.meta': 'For inquiries and suggestions',
      'contact.intro': 'Reach us directly via',
      'contact.call': 'Call', 'contact.channel': 'WhatsApp Channel', 'contact.channel.val': 'Join the channel',
      'about.title': 'About the library', 'about.meta': 'A knowledge space by DEZN',
      'about.p1': 'DEZN Library is a platform for architectural books and articles — from classics to practical primers.',
      'about.p2': 'The goal is clear access to selected references, in the same spirit as the DEZN design system.',
      'footer': '© 2026 DEZN. Books & architectural knowledge.',
      'cat.all': 'All', 'cat.theory': 'Theory', 'cat.modern': 'Modernism', 'cat.design': 'Design',
      'cat.history': 'History', 'cat.interior': 'Interior', 'cat.sustain': 'Sustainability',
      'acat.concepts': 'Concepts', 'acat.history': 'History', 'acat.figures': 'Figures', 'acat.sustain': 'Sustainability'
    }
  };

  function getLang() {
    try { return localStorage.getItem('dezn-books-lang') || 'ar'; } catch (e) { return 'ar'; }
  }
  function setLang(lang) {
    try { localStorage.setItem('dezn-books-lang', lang); } catch (e) {}
  }
  function t(key, lang) {
    lang = lang || getLang();
    return (S[lang] && S[lang][key]) || (S.ar && S.ar[key]) || key;
  }
  function isEn() { return getLang() === 'en'; }

  function bookTitle(b) { return isEn() ? b.titleEn : b.titleAr; }
  function bookAuthor(b) { return isEn() ? b.authorEn : b.authorAr; }
  function bookCat(b) { return isEn() ? b.categoryEn : b.categoryAr; }
  function bookQuote(b) { return isEn() ? b.quoteEn : b.quoteAr; }
  function bookBody(b) { return isEn() ? b.bodyEn : b.bodyAr; }
  function bookSpecs(b) { return isEn() ? b.specsEn : b.specsAr; }
  function artTitle(a) { return isEn() ? a.titleEn : a.titleAr; }
  function artCat(a) { return isEn() ? a.categoryEn : a.categoryAr; }
  function artExcerpt(a) { return isEn() ? a.excerptEn : a.excerptAr; }
  function artBody(a) { return isEn() ? a.bodyEn : a.bodyAr; }
  function designTitle(d) { return isEn() ? d.titleEn : d.titleAr; }
  function designBody(d) { return isEn() ? d.bodyEn : d.bodyAr; }

  function updateToggle(lang) {
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.textContent = lang === 'ar' ? 'English' : 'عربي';
      btn.setAttribute('data-lang-next', lang === 'ar' ? 'en' : 'ar');
    });
  }

  function applyLanguage(lang) {
    if (lang !== 'ar' && lang !== 'en') lang = 'ar';
    setLang(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = 'rtl';
    document.body.classList.toggle('lang-en', lang === 'en');
    document.body.classList.toggle('lang-ar', lang === 'ar');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.getAttribute('data-i18n'), lang);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'), lang);
    });
    updateToggle(lang);
    window.dispatchEvent(new CustomEvent('dezn-books-lang', { detail: { lang } }));
  }

  function init() {
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        applyLanguage(btn.getAttribute('data-lang-next') || (getLang() === 'ar' ? 'en' : 'ar'));
      });
    });
    applyLanguage(getLang());
  }

  window.DEZN_BOOKS_I18N = {
    t, getLang, setLang, applyLanguage, isEn,
    bookTitle, bookAuthor, bookCat, bookQuote, bookBody, bookSpecs,
    artTitle, artCat, artExcerpt, artBody, designTitle, designBody
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
