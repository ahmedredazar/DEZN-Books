const BOOKS = [
  {
    id: 'architecture-poor',
    titleAr: 'عمارة الفقراء', titleEn: 'Architecture for the Poor',
    authorAr: 'حسن فتحي', authorEn: 'Hassan Fathy',
    year: '1969', categoryAr: 'نظريات', categoryEn: 'Theory',
    tags: 'حسن فتحي fathy استدامة طوب قرنة gourna architecture poor',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=520&fit=crop',
    download: 'https://drive.google.com/file/d/1n_ZlCmXIh5r3lE1DQTXBdiKFgjRG6RXm/view?usp=drive_link',
    quoteAr: 'العمارة يجب أن تكون من الناس وللناس، بمواد يفهمونها ويقدرون على بنائها.',
    quoteEn: 'Architecture must be of the people and for the people, with materials they understand and can build with.',
    specsAr: [['المؤلف','حسن فتحي'],['السنة','1969'],['اللغة','عربي / إنجليزي'],['الموضوع','عمارة اجتماعية']],
    specsEn: [['Author','Hassan Fathy'],['Year','1969'],['Language','Arabic / English'],['Topic','Social architecture']],
    bodyAr: '<p>من أهم الكتب في العمارة العربية والعالمية. يروي حسن فتحي تجربة قرية القرنة الجديدة ويدافع عن عمارة مناسبة للمناخ والمواد المحلية.</p><h2>لماذا يُقرأ؟</h2><p>لمن يهتم بالاستدامة والعمارة بالمواد المحلية والعلاقة بين المعماري والمجتمع.</p>',
    bodyEn: '<p>One of the most important books in Arab and world architecture. Hassan Fathy recounts the New Gourna experiment and argues for climate-appropriate architecture with local materials.</p><h2>Why read it?</h2><p>Essential for sustainability, local materials, and the architect–society relationship.</p>'
  },
  {
    id: 'towards-architecture',
    titleAr: 'نحو عمارة', titleEn: 'Towards a New Architecture',
    authorAr: 'لو كوربوزييه', authorEn: 'Le Corbusier',
    year: '1923', categoryAr: 'حداثة', categoryEn: 'Modernism',
    tags: 'كوربوزييه corbusier حداثة five points modernism',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=520&fit=crop',
    download: 'https://drive.google.com/file/d/15Qv5wh7aqhF7__RC-SI0ComsIpArz_66/view?usp=sharing',
    quoteAr: 'البيت آلة للسكن.', quoteEn: 'A house is a machine for living in.',
    specsAr: [['المؤلف','لو كوربوزييه'],['السنة','1923'],['الأصل','Vers une architecture'],['الموضوع','عمارة حديثة']],
    specsEn: [['Author','Le Corbusier'],['Year','1923'],['Original','Vers une architecture'],['Topic','Modern architecture']],
    bodyAr: '<p>نص تأسيسي للحدثة المعمارية. يطرح أفكارًا عن الآلة والبيت كنظام واضح للبناء.</p>',
    bodyEn: '<p>A foundational text of modern architecture. Ideas about the machine and the house as a clear system for building.</p>'
  },
  {
    id: 'complexity',
    titleAr: 'كتاب نيوفرت Nuefert المعماري  نسخة عربية PDF', titleEn: 'Complexity and Contradiction in Architecture',
    authorAr: 'روبرت فنتوري', authorEn: 'Robert Venturi',
    year: '1966', categoryAr: 'نظريات', categoryEn: 'Theory',
    tags: 'فنتوري venturi ما بعد الحداثة complexity contradiction',
    cover: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=520&fit=crop',
    download: 'https://drive.google.com/file/d/1-ts_BdBENVkPq-Yuia-hm-yTPWpXVAz8/view?usp=sharing',
    quoteAr: 'الأقل ممل.', quoteEn: 'Less is a bore.',
    specsAr: [['المؤلف','روبرت فنتوري'],['السنة','1966'],['الموضوع','نقد الحداثة']],
    specsEn: [['Author','Robert Venturi'],['Year','1966'],['Topic','Critique of modernism']],
    bodyAr: '<p>كتاب أساسي في نقد الحداثة الصارمة. يدافع عن التعقيد والتناقض والغنى البصري.</p>',
    bodyEn: '<p>A key critique of strict modernism. Argues for complexity, contradiction, and visual richness.</p>'
  },
  {
    id: 'pattern-language',
    titleAr: 'التصميم المعماري عربي ', titleEn: 'A Pattern Language',
    authorAr: ' مهندس ياسر عثمان', authorEn: 'Christopher Alexander',
    year: '1977', categoryAr: 'تصميم', categoryEn: 'Design',
    tags: 'ألكسندر alexander pattern language مدينة design',
    cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=520&fit=crop',
    download: 'https://www.slideshare.net/slideshow/architectural-design-book-arabic/28664981?utm_source=clipboard_share_button&utm_campaign=slideshare_make_sharing_viral_v2&utm_variation=variant&utm_medium=share',
    quoteAr: 'كل مكان حي يتكوّن من أنماط مترابطة يمكن تكرارها بوعي.',
    quoteEn: 'Every living place is made of related patterns that can be repeated consciously.',
    specsAr: [['المؤلف','كريستوفر ألكسندر وآخرون'],['السنة','1977'],['الموضوع','أنماط تصميم']],
    specsEn: [['Author','Christopher Alexander et al.'],['Year','1977'],['Topic','Design patterns']],
    bodyAr: '<p>يقدم أنماطًا من المقياس الحضري حتى تفاصيل الغرفة — كيف تتشكل الأماكن الحية.</p>',
    bodyEn: '<p>Patterns from the urban scale down to the room — how living places are formed.</p>'
  },
  {
    id: 'thinking-architecture',
    titleAr: 'التخطيط العمراني', titleEn: 'Thinking Architecture',
    authorAr: 'عنتر عبد العال ', authorEn: 'Peter Zumthor',
    year: '1998', categoryAr: 'تصميم', categoryEn: 'Design',
    tags: 'زومثور zumthor atmosphere مواد materials',
    cover: 'image.png',
    download: 'https://drive.google.com/file/d/1dBvHroeREvJ8Rzx_Pfzui034LeQhCRAH/view?usp=sharing',
    quoteAr: 'المعمارية تُبنى من الإحساس قبل الصورة.', quoteEn: 'Architecture is built from sensation before image.',
    specsAr: [['المؤلف','بيتر زومثور'],['السنة','1998'],['الموضوع','جو المكان والمواد']],
    specsEn: [['Author','Peter Zumthor'],['Year','1998'],['Topic','Atmosphere and materials']],
    bodyAr: '<p>نصوص عن الإحساس بالمكان والضوء والصوت وملمس المواد.</p>',
    bodyEn: '<p>Texts on place, light, sound, and the feel of materials.</p>'
  },
  {
    id: 'egyptian-architecture',
    titleAr: ' العمارة في مصرالقديمة', titleEn: 'Architecture in Egypt',
    authorAr: 'مراجع تاريخية', authorEn: 'Historical references',
    year: '—', categoryAr: 'تاريخ', categoryEn: 'History',
    tags: 'مصر egypt تاريخ إسلامي قاهري islamic',
    cover: '260279.jpg',
    download: 'https://drive.google.com/file/d/1zEqbYuB43HLGOuBklL2khtq_UGCd98jl/view?usp=sharing',
    quoteAr: ' استخدم المصريون القدماء الطوب والحجر في البناء. وتضمنت أهم الأمثلة على ذلك الأهرامات والمعابد .',
    quoteEn: 'Egypt is layers of architecture: from stone to wood to concrete.',
    specsAr: [['المجال','تاريخ العمارة'],['المنطقة','مصر']],
    specsEn: [['Field','Architectural history'],['Region','Egypt']],
    bodyAr: '<p>مدخل لطبقات العمارة في مصر من الفرعوني إلى المعاصر.</p>',
    bodyEn: '<p>An introduction to layers of architecture in Egypt from Pharaonic to contemporary.</p>'
  },
  {
    id: 'interior-basics',
    titleAr: 'أساسيات التصميم الداخلي', titleEn: 'Interior Design Basics',
    authorAr: 'مراجع تعليمية', authorEn: 'Educational references',
    year: '—', categoryAr: 'داخلي', categoryEn: 'Interior',
    tags: 'تصميم داخلي interior ألوان إضاءة أثاث',
    cover: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=520&fit=crop',
    download: 'https://drive.google.com/file/d/1XDfv0gRIteqKKajK2dZHtTLC5ct5NJCf/view?usp=sharing',
    quoteAr: 'الفراغ الداخلي يُقاس بالراحة قبل الموضة.', quoteEn: 'Interior space is measured by comfort before fashion.',
    specsAr: [['المجال','تصميم داخلي'],['الموضوع','مبادئ وأدوات']],
    specsEn: [['Field','Interior design'],['Topic','Principles and tools']],
    bodyAr: '<p>مبادئ المقياس والإضاءة والألوان والخامات وتوزيع الأثاث.</p>',
    bodyEn: '<p>Principles of scale, lighting, color, materials, and furniture layout.</p>'
  },
  {
    id: 'sustainable',
    titleAr: 'عمارة مستدامة', titleEn: 'Sustainable Architecture',
    authorAr: 'مراجع معاصرة', authorEn: 'Contemporary references',
    year: '—', categoryAr: 'استدامة', categoryEn: 'Sustainability',
    tags: 'استدامة sustainable طاقة مناخ climate energy',
    cover: '1711090059.webp',
    download: 'https://drive.google.com/file/d/1HSr8GxGmUxZR_IqvpZn1PnhFGP2Xu8p2/view?usp=sharing',
    quoteAr: 'أفضل تبريد هو التصميم قبل الجهاز.', quoteEn: 'The best cooling is design before equipment.',
    specsAr: [['المجال','استدامة'],['الموضوع','طاقة ومناخ ومواد']],
    specsEn: [['Field','Sustainability'],['Topic','Energy, climate, materials']],
    bodyAr: '<p>التوجيه والتظليل والتهوية الطبيعية والمواد المحلية وتقليل استهلاك الطاقة.</p>',
    bodyEn: '<p>Orientation, shading, natural ventilation, local materials, and reducing energy use.</p>'
  }
];

const ARTICLES = [
  {
    id: 'what-is-architecture',
    titleAr: 'ما هي العمارة؟', titleEn: 'What is architecture?',
    categoryAr: 'مفاهيم', categoryEn: 'Concepts', date: '2026',
    tags: 'تعريف عمارة architecture concepts',
    img: 'https://images.unsplash.com/photo-1487958449943-2429e8be8624?w=800&h=500&fit=crop',
    excerptAr: 'العمارة فن وعلم تصميم المباني والفراغات — بين الجمال والوظيفة والبيئة.',
    excerptEn: 'Architecture is the art and science of designing buildings and spaces — beauty, function, environment.',
    bodyAr: '<p>العمارة ليست رسم واجهات فقط. هي تنظيم لحركة الناس والضوء والتهوية والتكلفة والسلامة والمعنى الثقافي.</p>',
    bodyEn: '<p>Architecture is not only drawing facades. It organizes movement, light, ventilation, cost, safety, and cultural meaning.</p>'
  },
  {
    id: 'modernism',
    titleAr: 'الحداثة المعمارية باختصار', titleEn: 'Modern architecture in brief',
    categoryAr: 'تاريخ', categoryEn: 'History', date: '2026',
    tags: 'حداثة modernism كوربوزييه',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=500&fit=crop',
    excerptAr: 'من «الشكل يتبع الوظيفة» إلى الخرسانة والزجاج والوحدات السكنية.',
    excerptEn: 'From “form follows function” to concrete, glass, and housing units.',
    bodyAr: '<p>الحداثة ارتبطت بالتصنيع والخرسانة والزجاج والوضوح الوظيفي.</p>',
    bodyEn: '<p>Modernism linked industry, concrete, glass, and functional clarity.</p>'
  },
  {
    id: 'islamic-architecture',
    titleAr: 'ملامح العمارة الإسلامية', titleEn: 'Features of Islamic architecture',
    categoryAr: 'تاريخ', categoryEn: 'History', date: '2026',
    tags: 'إسلامي islamic قبة مشربية',
    img: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&h=500&fit=crop',
    excerptAr: 'القبة والعقد والمشربية والفناء — مناخ وخصوصية وجمال هندسي.',
    excerptEn: 'Dome, arch, mashrabiya, courtyard — climate, privacy, geometry.',
    bodyAr: '<p>مفردات واضحة: المسجد والبيت ذو الفناء والخصوصية والتهوية.</p>',
    bodyEn: '<p>Clear vocabulary: mosque, courtyard house, privacy, and ventilation.</p>'
  },
  {
    id: 'fathy-legacy',
    titleAr: 'إرث حسن فتحي', titleEn: 'Hassan Fathy’s legacy',
    categoryAr: 'شخصيات', categoryEn: 'Figures', date: '2026',
    tags: 'حسن فتحي fathy قرنة',
    img: 'https://images.unsplash.com/photo-1590073844006-3339b2f0b1f1?w=800&h=500&fit=crop',
    excerptAr: 'من القرنة إلى «عمارة الفقراء» — إلهام الاستدامة الاجتماعية.',
    excerptEn: 'From Gourna to Architecture for the Poor — social sustainability.',
    bodyAr: '<p>فتحي ربط العمارة بالناس والمواد المحلية. إرثه يُقرأ اليوم في أزمة المناخ والسكن.</p>',
    bodyEn: '<p>Fathy linked architecture to people and local materials. His legacy is read today amid climate and housing crises.</p>'
  },
  {
    id: 'climate-design',
    titleAr: 'التصميم والمناخ في المنطقة العربية', titleEn: 'Design and climate in the Arab region',
    categoryAr: 'استدامة', categoryEn: 'Sustainability', date: '2026',
    tags: 'مناخ climate تظليل تهوية',
    img: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&h=500&fit=crop',
    excerptAr: 'التوجيه والتظليل والتهوية الطبيعية قبل التبريد الميكانيكي.',
    excerptEn: 'Orientation, shading, and natural ventilation before mechanical cooling.',
    bodyAr: '<p>التصميم الذكي يبدأ من التوجيه وشكل الكتلة والفتحات.</p>',
    bodyEn: '<p>Smart design starts with orientation, massing, and openings.</p>'
  }
];

const DESIGN_BASICS = [
  {
    id: 'proportion',
    titleAr: 'النسب والمقياس', titleEn: 'Proportion and scale',
    img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=500&fit=crop',
    bodyAr: '<p>النسب تربط أجزاء المبنى ببعضها وبجسم الإنسان. المقياس يحدد إن كان الفراغ حميميًا أو مهيبًا.</p><ul><li>نسبة الذهب والموديول</li><li>مقياس الأثاث والفتحات</li><li>العلاقة مع الشارع والمدينة</li></ul>',
    bodyEn: '<p>Proportion links parts of the building to each other and to the human body. Scale sets whether a space feels intimate or grand.</p><ul><li>Golden ratio and modules</li><li>Furniture and opening scale</li><li>Relation to street and city</li></ul>'
  },
  {
    id: 'light',
    titleAr: 'الضوء والظل', titleEn: 'Light and shadow',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=500&fit=crop',
    bodyAr: '<p>الضوء الطبيعي يوجّه الحركة ويكشف الخامات. الظل يخفف الحرارة ويصنع عمقًا بصريًا.</p><ul><li>توجيه الفتحات</li><li>إضاءة مباشرة وغير مباشرة</li><li>التظليل والمناخ</li></ul>',
    bodyEn: '<p>Natural light guides movement and reveals materials. Shadow reduces heat and creates depth.</p><ul><li>Opening orientation</li><li>Direct and indirect light</li><li>Shading and climate</li></ul>'
  },
  {
    id: 'materials',
    titleAr: 'المواد والملمس', titleEn: 'Materials and texture',
    img: 'https://images.unsplash.com/photo-1487958449943-2429e8be8624?w=800&h=500&fit=crop',
    bodyAr: '<p>اختيار المادة يؤثر على التكلفة والعمر والمناخ والشعور. الملمس القريب من اليد يختلف عن الملمس عن بُعد.</p>',
    bodyEn: '<p>Material choice affects cost, lifespan, climate response, and feeling. Near-hand texture differs from distant texture.</p>'
  },
  {
    id: 'circulation',
    titleAr: 'الحركة والوظيفة', titleEn: 'Circulation and function',
    img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=500&fit=crop',
    bodyAr: '<p>مسارات واضحة من المدخل إلى الغرف تقلل الازدحام وتزيد الأمان. افصل الحركة العامة عن الخاصة عند الحاجة.</p>',
    bodyEn: '<p>Clear paths from entrance to rooms reduce congestion and improve safety. Separate public and private movement when needed.</p>'
  },
  {
    id: 'space',
    titleAr: 'الفراغ والكتلة', titleEn: 'Space and mass',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop',
    bodyAr: '<p>الكتلة هي ما يُبنى؛ الفراغ هو ما يُعاش. التوازن بينهما يصنع هوية المبنى من الخارج والداخل.</p>',
    bodyEn: '<p>Mass is what is built; space is what is lived. Balance between them shapes identity outside and inside.</p>'
  },
  {
    id: 'color',
    titleAr: 'اللون والهوية', titleEn: 'Color and identity',
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=500&fit=crop',
    bodyAr: '<p>الألوان الهادئة توسّع الإحساس بالفراغ؛ الألوان القوية تحدّد نقاط التركيز. اربط اللون بالسياق الثقافي والمناخ.</p>',
    bodyEn: '<p>Calm colors expand the sense of space; strong colors set focus. Link color to cultural context and climate.</p>'
  }
];

const ARCH_QUOTES = [
  {
    id: 'q-fathy',
    whoAr: 'حسن فتحي', whoEn: 'Hassan Fathy',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'العمارة يجب أن تكون من الناس وللناس، بمواد يفهمونها ويقدرون على بنائها.',
    textEn: 'Architecture must be of the people and for the people, with materials they understand and can build with.',
    link: 'book.html?id=architecture-poor',
    linkLabelAr: 'عمارة الفقراء', linkLabelEn: 'Architecture for the Poor'
  },
  {
    id: 'q-corb',
    whoAr: 'لو كوربوزييه', whoEn: 'Le Corbusier',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'البيت آلة للسكن.',
    textEn: 'A house is a machine for living in.',
    link: 'book.html?id=towards-architecture',
    linkLabelAr: 'نحو عمارة', linkLabelEn: 'Towards a New Architecture'
  },
  {
    id: 'q-venturi',
    whoAr: 'روبرت فنتوري', whoEn: 'Robert Venturi',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'الأقل ممل.',
    textEn: 'Less is a bore.',
    link: 'book.html?id=complexity',
    linkLabelAr: 'التعقيد والتناقض', linkLabelEn: 'Complexity and Contradiction'
  },
  {
    id: 'q-zumthor',
    whoAr: 'بيتر زومثور', whoEn: 'Peter Zumthor',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'المعمارية تُبنى من الإحساس قبل الصورة.',
    textEn: 'Architecture is built from sensation before image.',
    link: 'book.html?id=thinking-architecture',
    linkLabelAr: 'التفكير المعماري', linkLabelEn: 'Thinking Architecture'
  },
  {
    id: 'q-alexander',
    whoAr: 'كريستوفر ألكسندر', whoEn: 'Christopher Alexander',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'كل مكان حي يتكوّن من أنماط مترابطة يمكن تكرارها بوعي.',
    textEn: 'Every living place is made of related patterns that can be repeated consciously.',
    link: 'book.html?id=pattern-language',
    linkLabelAr: 'لغة النمط', linkLabelEn: 'A Pattern Language'
  },
  {
    id: 'q-wright',
    whoAr: 'فرانك لويد رايت', whoEn: 'Frank Lloyd Wright',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'العمارة الجيدة هي التي تنمو من الأرض وتخدم الحياة.',
    textEn: 'Good architecture grows from the ground and serves life.',
    link: 'articles.html',
    linkLabelAr: 'معلومات معمارية', linkLabelEn: 'Articles'
  }
];
