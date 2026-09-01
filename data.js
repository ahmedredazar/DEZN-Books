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
    tags: 'تعريف عمارة architecture concepts وظيفة جمال بيئة',
    img: 'https://images.unsplash.com/photo-1487958449943-2429e8be8624?w=800&h=500&fit=crop',
    excerptAr: 'العمارة فن وعلم تصميم المباني والفراغات — بين الجمال والوظيفة والبيئة والمعنى الثقافي.',
    excerptEn: 'Architecture is the art and science of designing buildings and spaces.',
    bodyAr: '<p>العمارة ليست رسم واجهات فقط. هي ممارسة تجمع الفن والعلم والتقنية لتصميم فراغات للحياة والعمل.</p><h2>أبعاد العمارة</h2><ul><li><strong>الوظيفة:</strong> الحركة والجلوس والضوء والهواء.</li><li><strong>المواد والإنشاء:</strong> خرسانة، حديد، طوب، خشب، مواد محلية.</li><li><strong>المناخ والطاقة:</strong> توجيه وتظليل وتهوية طبيعية.</li><li><strong>المعنى الثقافي:</strong> هوية المكان.</li><li><strong>السلامة والتكلفة:</strong> معايير وميزانية واقعية.</li></ul><h2>المبنى والمدينة</h2><p>العمارة الجيدة تخدم الحياة اليومية وعلاقتها بالشارع والجار والمناخ.</p>',
    bodyEn: '<p>Architecture is not only façades. It joins art, science, and technique.</p><h2>Dimensions</h2><ul><li>Function</li><li>Materials</li><li>Climate</li><li>Culture</li><li>Safety and budget</li></ul>'
  },
  {
    id: 'modernism',
    titleAr: 'الحداثة المعمارية باختصار', titleEn: 'Modern architecture in brief',
    categoryAr: 'تاريخ', categoryEn: 'History', date: '2026',
    tags: 'حداثة modernism كوربوزييه باوهاوس ميس',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=500&fit=crop',
    excerptAr: 'من «الشكل يتبع الوظيفة» إلى الخرسانة والزجاج والوحدات السكنية.',
    excerptEn: 'From form follows function to concrete, glass, and housing.',
    bodyAr: '<p>الحداثة تيار رئيسي في القرن العشرين ارتبط بالتصنيع والمدينة.</p><h2>أفكار</h2><ul><li>الشكل يتبع الوظيفة</li><li>رفض الزخرفة الزائدة</li><li>مواد حديثة</li><li>مخطط حر وواجهة حرة</li></ul><h2>أسماء</h2><p>لو كوربوزييه، الباوهاوس، ميس، رايت.</p><h2>نقد</h2><p>تشابه المباني؛ فنتوري: «الأقل ممل».</p>',
    bodyEn: '<p>Modernism was a major twentieth-century movement.</p><h2>Ideas</h2><ul><li>Form follows function</li><li>Less ornament</li><li>Modern materials</li><li>Free plan</li></ul>'
  },
  {
    id: 'islamic-architecture',
    titleAr: 'ملامح العمارة الإسلامية', titleEn: 'Features of Islamic architecture',
    categoryAr: 'تاريخ', categoryEn: 'History', date: '2026',
    tags: 'إسلامي islamic قبة مشربية فناء عقد',
    img: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&h=500&fit=crop',
    excerptAr: 'القبة والعقد والمشربية والفناء — مناخ وخصوصية وجمال هندسي.',
    excerptEn: 'Dome, arch, mashrabiya, courtyard.',
    bodyAr: '<p>تقاليد متنوعة تشترك في حلول للمناخ والخصوصية.</p><h2>عناصر</h2><ul><li>الفناء</li><li>المشربية</li><li>العقد والقبة</li><li>الزخرفة الهندسية</li></ul>',
    bodyEn: '<p>Diverse traditions of climate and privacy solutions.</p><h2>Elements</h2><ul><li>Courtyard</li><li>Mashrabiya</li><li>Arch and dome</li><li>Geometry</li></ul>'
  },
  {
    id: 'fathy-legacy',
    titleAr: 'إرث حسن فتحي', titleEn: 'Hassan Fathy’s legacy',
    categoryAr: 'شخصيات', categoryEn: 'Figures', date: '2026',
    tags: 'حسن فتحي fathy قرنة طوب استدامة',
    img: 'https://images.unsplash.com/photo-1590073844006-3339b2f0b1f1?w=800&h=500&fit=crop',
    excerptAr: 'من القرنة إلى «عمارة الفقراء».',
    excerptEn: 'From Gourna to Architecture for the Poor.',
    bodyAr: '<p>حسن فتحي (1900–1989) مرجع في العمارة للفقراء والمناخ الحار.</p><h2>أفكاره</h2><ul><li>طوب نيء ومواد محلية</li><li>قبو وعقد</li><li>إشراك الأهالي</li><li>تهوية وأفنية</li></ul>',
    bodyEn: '<p>Hassan Fathy (1900–1989): architecture for the poor and hot climates.</p>'
  },
  {
    id: 'climate-design',
    titleAr: 'التصميم والمناخ في المنطقة العربية', titleEn: 'Design and climate in the Arab region',
    categoryAr: 'استدامة', categoryEn: 'Sustainability', date: '2026',
    tags: 'مناخ climate تظليل تهوية استدامة',
    img: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&h=500&fit=crop',
    excerptAr: 'التوجيه والتظليل والتهوية قبل التكييف.',
    excerptEn: 'Orientation, shading, ventilation before AC.',
    bodyAr: '<p>التصميم الجيد يقلل الحاجة للتكييف.</p><h2>مبادئ</h2><ul><li>توجيه</li><li>تظليل</li><li>تهوية متقاطعة</li><li>كتلة حرارية</li><li>مواد محلية</li></ul>',
    bodyEn: '<p>Good design reduces AC need.</p><h2>Principles</h2><ul><li>Orientation</li><li>Shading</li><li>Cross-ventilation</li><li>Thermal mass</li></ul>'
  },
  {
    id: 'symmetry',
    titleAr: 'التناظر (السيمترية) في العمارة', titleEn: 'Symmetry in architecture',
    categoryAr: 'مفاهيم', categoryEn: 'Concepts', date: '2026',
    tags: 'تناظر سيمترية symmetry balance محور axial',
    img: 'https://images.unsplash.com/photo-1511818966702-67b199c0e4c8?w=800&h=500&fit=crop',
    excerptAr: 'التناظر: توازن ووضوح وهيبة — ومتى يُكسر.',
    excerptEn: 'Symmetry: balance, clarity — and when broken.',
    bodyAr: '<p>التناظر توازن مرئي حول محور أو نقطة. من أقدم أدوات التصميم.</p><h2>أنواع</h2><ul><li><strong>محوري:</strong> نصفان متماثلان</li><li><strong>مركزي:</strong> حول نقطة</li><li><strong>تكراري:</strong> وحدات على الواجهة</li></ul><h2>لماذا؟</h2><ul><li>وضوح</li><li>هيبة</li><li>تنظيم الحركة</li></ul><h2>متى يُكسر؟</h2><p>عند وظيفة غير متماثلة أو لإبراز عنصر. التناظر وسيلة لا غاية.</p>',
    bodyEn: '<p>Symmetry is balance around an axis or point.</p><h2>Types</h2><ul><li>Axial</li><li>Central</li><li>Repetitive</li></ul><h2>When to break?</h2><p>Asymmetrical programmes. Symmetry is a means, not an end.</p>'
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
    architectId: 'hassan-fathy',
    whoAr: 'حسن فتحي', whoEn: 'Hassan Fathy',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'العمارة يجب أن تكون من الناس وللناس، بمواد يفهمونها ويقدرون على بنائها.',
    textEn: 'Architecture must be of the people and for the people, with materials they understand and can build with.',
    link: 'book.html?id=architecture-poor',
    linkLabelAr: 'عمارة الفقراء', linkLabelEn: 'Architecture for the Poor'
  },
  {
    id: 'q-corb',
    architectId: 'le-corbusier',
    whoAr: 'لو كوربوزييه', whoEn: 'Le Corbusier',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'البيت آلة للسكن.',
    textEn: 'A house is a machine for living in.',
    link: 'book.html?id=towards-architecture',
    linkLabelAr: 'نحو عمارة', linkLabelEn: 'Towards a New Architecture'
  },
  {
    id: 'q-venturi',
    architectId: 'robert-venturi',
    whoAr: 'روبرت فنتوري', whoEn: 'Robert Venturi',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'الأقل ممل.',
    textEn: 'Less is a bore.',
    link: 'book.html?id=complexity',
    linkLabelAr: 'التعقيد والتناقض', linkLabelEn: 'Complexity and Contradiction'
  },
  {
    id: 'q-zumthor',
    architectId: 'peter-zumthor',
    whoAr: 'بيتر زومثور', whoEn: 'Peter Zumthor',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'المعمارية تُبنى من الإحساس قبل الصورة.',
    textEn: 'Architecture is built from sensation before image.',
    link: 'book.html?id=thinking-architecture',
    linkLabelAr: 'التفكير المعماري', linkLabelEn: 'Thinking Architecture'
  },
  {
    id: 'q-alexander',
    architectId: 'christopher-alexander',
    whoAr: 'كريستوفر ألكسندر', whoEn: 'Christopher Alexander',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'كل مكان حي يتكوّن من أنماط مترابطة يمكن تكرارها بوعي.',
    textEn: 'Every living place is made of related patterns that can be repeated consciously.',
    link: 'book.html?id=pattern-language',
    linkLabelAr: 'لغة النمط', linkLabelEn: 'A Pattern Language'
  },
  {
    id: 'q-wright',
    architectId: 'frank-lloyd-wright',
    whoAr: 'فرانك لويد رايت', whoEn: 'Frank Lloyd Wright',
    kindAr: 'معماري', kindEn: 'Architect',
    textAr: 'العمارة الجيدة هي التي تنمو من الأرض وتخدم الحياة.',
    textEn: 'Good architecture grows from the ground and serves life.',
    link: 'articles.html',
    linkLabelAr: 'معلومات معمارية', linkLabelEn: 'Articles'
  }
];

const ARCHITECTS = [
  { id:'imhotep', nameAr:'إمحوتب', nameEn:'Imhotep', years:'حوالي 2650 ق.م', countryAr:'مصر القديمة', countryEn:'Ancient Egypt', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&h=500&fit=crop',
    bioAr:'يُنسب إليه هرم زوسر المدرّج في سقارة.', bioEn:'Credited with the Step Pyramid of Djoser.',
    works:[{titleAr:'هرم زوسر',titleEn:'Step Pyramid of Djoser',placeAr:'سقارة',placeEn:'Saqqara',year:'حوالي 2650 ق.م',noteAr:'أول هرم مدرّج حجري كبير.',noteEn:'First major stone step pyramid.'}] },
  { id:'sinan', nameAr:'معمار سنان', nameEn:'Mimar Sinan', years:'حوالي 1489–1588', countryAr:'عثماني', countryEn:'Ottoman', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1541432901042-2d8bd2f3a5a5?w=800&h=500&fit=crop',
    bioAr:'أشهر معماري عثماني؛ السليمانية والسليمية.', bioEn:'Greatest Ottoman architect.',
    works:[
      {titleAr:'جامع السليمانية',titleEn:'Süleymaniye',placeAr:'إسطنبول',placeEn:'Istanbul',year:'1550–1557',noteAr:'مجمع حضري ضخم.',noteEn:'Vast complex.'},
      {titleAr:'جامع السليمية',titleEn:'Selimiye',placeAr:'أدرنة',placeEn:'Edirne',year:'1568–1575',noteAr:'أعظم أعماله.',noteEn:'His masterpiece.'}
    ]},
  { id:'brunelleschi', nameAr:'برونليسكي', nameEn:'Brunelleschi', years:'1377–1446', countryAr:'إيطاليا', countryEn:'Italy', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1543424154-1d89b62be0f8?w=800&h=500&fit=crop',
    bioAr:'قبة كاتدرائية فلورنسا وعمارة النهضة.', bioEn:'Florence dome and Renaissance architecture.',
    works:[{titleAr:'قبة فلورنسا',titleEn:'Florence Cathedral Dome',placeAr:'فلورنسا',placeEn:'Florence',year:'1420–1436',noteAr:'إنجاز هندسي.',noteEn:'Engineering feat.'}] },
  { id:'gaudi', nameAr:'غاودي', nameEn:'Gaudí', years:'1852–1926', countryAr:'إسبانيا', countryEn:'Spain', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&h=500&fit=crop',
    bioAr:'عمارة عضوية؛ ساغرادا فاميليا.', bioEn:'Organic architecture; Sagrada Família.',
    works:[
      {titleAr:'ساغرادا فاميليا',titleEn:'Sagrada Família',placeAr:'برشلونة',placeEn:'Barcelona',year:'1882–',noteAr:'كنيسة فريدة.',noteEn:'Unique church.'},
      {titleAr:'كازا ميلا',titleEn:'Casa Milà',placeAr:'برشلونة',placeEn:'Barcelona',year:'1906–1912',noteAr:'واجهات متموجة.',noteEn:'Undulating façades.'}
    ]},
  { id:'hassan-fathy', nameAr:'حسن فتحي', nameEn:'Hassan Fathy', years:'1900–1989', countryAr:'مصر', countryEn:'Egypt', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1590073844006-3339b2f0b1f1?w=800&h=500&fit=crop',
    bioAr:'عمارة الفقراء والطوب النيء والمناخ الحار.', bioEn:'Architecture for the Poor and local materials.',
    works:[
      {titleAr:'القرنة الجديدة',titleEn:'New Gourna',placeAr:'الأقصر',placeEn:'Luxor',year:'1945–1948',noteAr:'قرية بمواد محلية.',noteEn:'Local-materials village.'},
      {titleAr:'عمارة الفقراء',titleEn:'Architecture for the Poor',placeAr:'كتاب',placeEn:'Book',year:'1969',noteAr:'توثيق التجربة.',noteEn:'Documents the experiment.'}
    ]},
  { id:'le-corbusier', nameAr:'لو كوربوزييه', nameEn:'Le Corbusier', years:'1887–1965', countryAr:'سويسرا / فرنسا', countryEn:'Switzerland / France', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=500&fit=crop',
    bioAr:'الحداثة والنقاط الخمس.', bioEn:'Modernism and the Five Points.',
    works:[
      {titleAr:'فيلا سافوا',titleEn:'Villa Savoye',placeAr:'فرنسا',placeEn:'France',year:'1928–1931',noteAr:'أيقونة النقاط الخمس.',noteEn:'Five Points icon.'},
      {titleAr:'مارسيليا',titleEn:'Unité d’Habitation',placeAr:'مارسيليا',placeEn:'Marseille',year:'1947–1952',noteAr:'إسكان جماعي.',noteEn:'Collective housing.'},
      {titleAr:'رونشان',titleEn:'Ronchamp',placeAr:'فرنسا',placeEn:'France',year:'1955',noteAr:'كنيسة الضوء.',noteEn:'Chapel of light.'}
    ]},
  { id:'frank-lloyd-wright', nameAr:'فرانك لويد رايت', nameEn:'Frank Lloyd Wright', years:'1867–1959', countryAr:'أمريكا', countryEn:'USA', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop',
    bioAr:'عمارة عضوية وبيوت البراري.', bioEn:'Organic architecture and Prairie houses.',
    works:[
      {titleAr:'منزل الشلال',titleEn:'Fallingwater',placeAr:'أمريكا',placeEn:'USA',year:'1935–1939',noteAr:'منزل فوق شلال.',noteEn:'House over waterfall.'},
      {titleAr:'غوغنهايم',titleEn:'Guggenheim',placeAr:'نيويورك',placeEn:'New York',year:'1959',noteAr:'متحف حلزوني.',noteEn:'Spiral museum.'}
    ]},
  { id:'robert-venturi', nameAr:'روبرت فنتوري', nameEn:'Robert Venturi', years:'1925–2018', countryAr:'أمريكا', countryEn:'USA', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=500&fit=crop',
    bioAr:'التعقيد والتناقض: الأقل ممل.', bioEn:'Complexity and Contradiction.',
    works:[
      {titleAr:'منزل فاينا',titleEn:'Vanna Venturi House',placeAr:'فيلادلفيا',placeEn:'Philadelphia',year:'1964',noteAr:'بيت رمزي.',noteEn:'Symbolic house.'},
      {titleAr:'التعقيد والتناقض',titleEn:'Complexity and Contradiction',placeAr:'كتاب',placeEn:'Book',year:'1966',noteAr:'نص تأسيسي.',noteEn:'Foundational text.'}
    ]},
  { id:'peter-zumthor', nameAr:'بيتر زومثور', nameEn:'Peter Zumthor', years:'وُلد 1943', countryAr:'سويسرا', countryEn:'Switzerland', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=500&fit=crop',
    bioAr:'جو المكان والمواد.', bioEn:'Atmosphere and materials.',
    works:[{titleAr:'حمامات فالس',titleEn:'Therme Vals',placeAr:'سويسرا',placeEn:'Switzerland',year:'1996',noteAr:'حجر وماء.',noteEn:'Stone and water.'}] },
  { id:'christopher-alexander', nameAr:'كريستوفر ألكسندر', nameEn:'Christopher Alexander', years:'1936–2022', countryAr:'أمريكا', countryEn:'USA', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1487958449943-2429e8be8624?w=800&h=500&fit=crop',
    bioAr:'لغة النمط.', bioEn:'A Pattern Language.',
    works:[{titleAr:'لغة النمط',titleEn:'A Pattern Language',placeAr:'كتاب',placeEn:'Book',year:'1977',noteAr:'أنماط تصميم.',noteEn:'Design patterns.'}] },
  { id:'zaha-hadid', nameAr:'زها حديد', nameEn:'Zaha Hadid', years:'1950–2016', countryAr:'العراق / بريطانيا', countryEn:'Iraq / UK', roleAr:'معمارية', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1487958449943-2429e8be8624?w=800&h=500&fit=crop',
    bioAr:'أشكال انسيابية؛ أول امرأة تفوز ببريتزكر.', bioEn:'Fluid forms; first woman Pritzker winner.',
    works:[
      {titleAr:'مركز حيدر علييف',titleEn:'Heydar Aliyev Center',placeAr:'باكو',placeEn:'Baku',year:'2012',noteAr:'أسطح منحنية.',noteEn:'Curved surfaces.'},
      {titleAr:'ماكسسي',titleEn:'MAXXI',placeAr:'روما',placeEn:'Rome',year:'2009',noteAr:'متحف مسارات متداخلة.',noteEn:'Interwoven museum paths.'}
    ]},
  { id:'tadao-ando', nameAr:'تاداو أندو', nameEn:'Tadao Ando', years:'وُلد 1941', countryAr:'اليابان', countryEn:'Japan', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=500&fit=crop',
    bioAr:'خرسانة ناعمة وضوء وظلال.', bioEn:'Smooth concrete, light and shadow.',
    works:[{titleAr:'كنيسة النور',titleEn:'Church of the Light',placeAr:'أوساكا',placeEn:'Osaka',year:'1989',noteAr:'صليب ضوئي.',noteEn:'Cross of light.'}] },
  { id:'norman-foster', nameAr:'نورمان فوستر', nameEn:'Norman Foster', years:'وُلد 1935', countryAr:'بريطانيا', countryEn:'UK', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=500&fit=crop',
    bioAr:'تقنية عالية ومبانٍ أيقونية.', bioEn:'High tech and iconic buildings.',
    works:[
      {titleAr:'قبة الرايخستاغ',titleEn:'Reichstag Dome',placeAr:'برلين',placeEn:'Berlin',year:'1999',noteAr:'قبة زجاجية.',noteEn:'Glass dome.'},
      {titleAr:'الخيارة',titleEn:'The Gherkin',placeAr:'لندن',placeEn:'London',year:'2003',noteAr:'برج بيضاوي.',noteEn:'Oval tower.'}
    ]},
  { id:'mies', nameAr:'ميس فان در روه', nameEn:'Mies van der Rohe', years:'1886–1969', countryAr:'ألمانيا / أمريكا', countryEn:'Germany / USA', roleAr:'معماري', roleEn:'Architect',
    img:'https://images.unsplash.com/photo-1487958449943-2429e8be8624?w=800&h=500&fit=crop',
    bioAr:'الأقل هو الأكثر.', bioEn:'Less is more.',
    works:[
      {titleAr:'جناح برشلونة',titleEn:'Barcelona Pavilion',placeAr:'برشلونة',placeEn:'Barcelona',year:'1929',noteAr:'رخام وزجاج.',noteEn:'Marble and glass.'},
      {titleAr:'سيغرام',titleEn:'Seagram Building',placeAr:'نيويورك',placeEn:'New York',year:'1958',noteAr:'برج مكتبي.',noteEn:'Office tower.'}
    ]}
];
