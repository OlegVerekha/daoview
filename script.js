const TELEGRAM_USERNAME = "OlegVerekha";
const WHATSAPP_PHONE = "79525599846";

function getTgBaseUrl() {
  const cleanUser = TELEGRAM_USERNAME.replace('@', '').trim();
    return 'https://t.me' + String.fromCharCode(47) + cleanUser;
}


function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function openTab(idx, btn) {
  document.querySelectorAll('.f-tab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.format-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.format-panel')[idx].classList.add('active');
}

const daySchedule = [
  { t: "10:00", d: "10:00 — Прибытие, утренний чай или кофе на веранде с видом на пойму реки." },
  { t: "10:30", d: "10:30 — Вводная беседа, настройка внимания и мягкая суставная гимнастика Цигун." },
  { t: "11:30", d: "11:30 — Глубокая практика Тайцзицюань 13 движений, медитация и работа с внутренней структурой." },
  { t: "13:00", d: "13:00 — Китайская чайная церемония: пуэр или улун, ответы на вопросы и спокойная беседа." },
  { t: "14:00", d: "14:00 — Горячий авторский обед от Мастера (настоящий плов или домашний лагман)." },
  { t: "15:30", d: "15:30 — Личное время гостей: прогулка к песчаному берегу реки Воронеж, Усманский бор или тишина на участке." },
  { t: "18:00", d: "18:00 — Жаркая баня на дубовых дровах для глубокого прогревания и расслабления." },
  { t: "Вечер", d: "Вечер — Свободный ритм: самостоятельный ужин в зоне барбекю или на кухне (из привезённых продуктов), беседы у камина и глубокий сон." }
];


function updateDay(val) {
  const item = daySchedule[Number(val)];
  document.getElementById('dayTime').textContent = item.t;
  document.getElementById('dayDesc').textContent = item.d;
}

const practicesList = [
  { title: "Тайцзицюань 13 движений — внутренняя структура", desc: "Базовая матрица тайцзи: 8 врат (Пэн, Люй, Цзи, Ань, Цай, Ле, Чжоу, Као) и 5 шагов. Учит двигаться из центра без мышечного зажима и чувствовать опору в земле." },
  { title: "Медитации даосов", desc: "Традиционные техники сбора внимания, остановки внутреннего диалога и наполнения нижнего даньтяня." },
  { title: "6 целительных звуков", desc: "Древняя даосская практика очищения внутренних органов от накопленного стресса и эмоционального напряжения через вибрацию звука." },
  { title: "Внутренняя улыбка", desc: "Мягкая медитативная настройка, запускающая глубокое расслабление нервной системы и гармонизацию всего тела." },
  { title: "Философские аспекты даосизма", desc: "Живые беседы о принципах У-вэй (недеяния), естественности и применении древней мудрости в современной жизни." },
  { title: "Железная рубашка", desc: "Структурные статические и дыхательные упражнения для укрепления фасций, сухожилий и устойчивости к нагрузкам." },
  { title: "Поза обхватывая дерева", desc: "Фундаментальный столбовой (Чжан Чжуан) — ключ к выстраиванию оси тела и пробуждению внутренней силы." },
  { title: "Теория энергетических каналов (акупунктура)", desc: "Понимание движения Ци по меридианам и практические приёмы саморегуляции." },
  { title: "Цигун", desc: "Оздоровительные дыхательно-двигательные комплексы для гибкости позвоночника, ясности ума и восстановления ресурса." },
  { title: "Крия-йога (индийская традиция)", desc: "Тонкая медитативная практика концентрации в верхнем центре с целью трансформации энергии и глубокого внутреннего выравнивания. Доступна при любом уровне подготовки." },

  { title: "Синтезированная форма Syn Dao", desc: "Авторская система Олега Верехи, объединяющая 34-летний опыт боевых, оздоровительных и медитативных школ." }
];

function selectPractice(idx, btn) {
  document.querySelectorAll('.dao-tag').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const p = practicesList[idx];
  document.getElementById('pracBox').innerHTML =
    `<h4>${p.title}</h4><p style="color:var(--text-light-muted); font-size:15px;">${p.desc}</p>`;
}

// Слайдеры фотографий по 14 папкам
const folderCounts = {
  "room-view": 4,
  "room-cozy": 6,
  "room-vintage": 15,
  "house": 12,
  "fireplace": 7,
  "bathroom": 7,
  "views": 4,
  "bath": 4,
  "river": 5,
  "pool": 3,
  "kitchen": 8,
  "swing": 3,
  "territory": 7,
  "parking": 3,
  "winter": 5

};

const sliderState = {};

function slideCard(folder, dir) {
  const total = folderCounts[folder] || 1;
  if (!sliderState[folder]) sliderState[folder] = 1;
  sliderState[folder] += dir;
  if (sliderState[folder] > total) sliderState[folder] = 1;
  if (sliderState[folder] < 1) sliderState[folder] = total;

  const current = sliderState[folder];
  const box = document.querySelector(`.card-slider[data-folder="${folder}"]`);
  if (box) {
    box.querySelector('img').src = `images/${folder}/${current}.jpg`;
    box.querySelector('.c-count').textContent = `${current} / ${total}`;
  }
}

function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.faq-plus').textContent = '+';
  });
  if (!isOpen) {
    item.classList.add('open');
    btn.querySelector('.faq-plus').textContent = '−';
  }
}

let lastBookingText = "";

function recalc() {
  const sel = document.getElementById('calcFormat');
  const opt = sel.options[sel.selectedIndex];
  const basePrice = Number(opt.dataset.price);
  const per = opt.dataset.per;
  const nightsWrap = document.getElementById('nightsWrap');
  nightsWrap.style.display = (per === 'night') ? 'block' : 'none';
  const nights = Math.max(2, Number(document.getElementById('calcNights').value) || 2);
    const guestsInput = document.getElementById('calcGuests');
  const val = opt.value || '';
  const dStr = document.getElementById('calcDate').value;
    let isWinter = false;
  if (dStr) {
    const dt = new Date(dStr);
    const md = (dt.getMonth() + 1) * 100 + dt.getDate();
    isWinter = (md >= 1015 || md <= 415);
  }

 
  
  const txt = (opt.text || '').toLowerCase();
  let maxG = 6;
  if (txt.includes('видовая') && !txt.includes('уютная')) maxG = 1;
  else if (txt.includes('уютная') && !txt.includes('видовая')) maxG = 2;
  else if (txt.includes('винтажная') || txt.includes('2 комнаты')) maxG = 3;
  else if (txt.includes('ретрит') && txt.includes('ноч') && isWinter) maxG = 3;
guestsInput.max = maxG;

  if (Number(guestsInput.value) > maxG) guestsInput.value = maxG;
  const guests = Math.max(1, Number(guestsInput.value) || 1);

  const masterHours = Math.max(0, Number(document.getElementById('calcMasterHours').value) || 0);
  const hasBath = document.getElementById('calcBath').checked;
  const dateVal = document.getElementById('calcDate').value;

  let staySum = (per === 'person_once') ? basePrice * guests : basePrice * nights;
  let masterSum = masterHours * 1400;
  let bathSum = hasBath ? 2500 : 0;
  let total = staySum + masterSum + bathSum;

  document.getElementById('resTotal').textContent = total.toLocaleString('ru-RU') + ' ₽';
  document.getElementById('resSub').textContent = total.toLocaleString('ru-RU') + ' ₽';
  document.getElementById('resLabel').textContent =
    (per === 'person_once') ? `${opt.text.split(' (')[0]} · ${guests} чел.` : `${opt.text.split(' (')[0]} · ${nights} сут.`;

  let det = `Дата заезда: ${dateVal}. База: ${staySum.toLocaleString('ru-RU')} ₽`;
  if (masterSum > 0) det += ` · Занятия с Мастером (${masterHours} ч.): ${masterSum.toLocaleString('ru-RU')} ₽`;
  if (bathSum > 0) det += ` · Баня на дровах: 2 500 ₽`;
  document.getElementById('resDetails').textContent = det;

  lastBookingText = `Здравствуйте, Олег! Заявка на бронирование DAO VIEW.\nФормат: ${opt.text}\nДата заезда: ${dateVal}\nГостей: ${guests}${per === 'night' ? ', суток: ' + nights : ''}\nЗанятий с Мастером: ${masterHours} ч.\nБаня: ${hasBath ? 'да' : 'нет'}\nИтого: ${total.toLocaleString('ru-RU')} ₽`;
  const encoded = encodeURIComponent(lastBookingText);

  document.getElementById('tgBookBtn').href = `${getTgBaseUrl()}?text=${encoded}`;
  const waBtn = document.getElementById('waBookBtn');
  if (waBtn) waBtn.href = `https://wa.me{WHATSAPP_PHONE}?text=${encoded}`;
}

function copyBookingText() {
  if (!lastBookingText) recalc();
  navigator.clipboard.writeText(lastBookingText).then(() => {
    const btn = document.getElementById('copyBookBtn');
    const oldText = btn.textContent;
    btn.textContent = '✓ Текст заявки скопирован!';
    setTimeout(() => { btn.textContent = oldText; }, 2500);
  });
}

recalc();

// Яндекс Карта для д. Писаревка (52.064812, 39.351375)
const mapFrame = document.querySelector('.map-frame');
if (mapFrame) {
  mapFrame.src = 'https://yandex.ru';
}

const destinationChapters = [
  {
    type: "Глава · Размышления",
    isNew: true,
    title: "Диалектический Фрактал: Вселенная как Самосозидающее Сознание",
    body: "Первый постулат. Вселенная, по своей фундаментальной природе, устроена таким образом, что не может не породить сознание. Это означает, что ее существование разворачивается в двух неразрывных воплощениях, подобно двум сторонам одной медали. С одной стороны, мы имеем инертную Вселенную, которая служит основой для возникновения разума. С другой стороны, именно этот разум, порожденный инертной материей, способен осмысливать Вселенную, делая ее реальной. Ведь вне сознания человека, вне его восприятия, Вселенная не может присутствовать как осмысленная и структурированная реальность.\n\nВторой постулат. Каков же следующий этап развития этого противоречия? Если на первом этапе Вселенная, через сознание, лишь наблюдает и анализирует себя, то на втором этапе она переходит к активному конструированию собственного здания. Это уже не пассивное отражение, а целенаправленное созидание, где Вселенная, осознав себя, начинает активно формировать свою дальнейшую эволюцию, воплощая новые формы и структуры.\n\nТретий постулат. Если принять взгляд, что Вселенная всегда существует в виде Диалектического Фрактала, постоянно порождая и разрешая противоречия, то необходимо также принять и то, что существует состояние, где в ней нет противоречий. Это парадоксальное утверждение является ключевым для понимания Диалектического Фрактала. На другой стороне «монеты» присутствия противоречий всегда будет их отсутствие. Иначе Вселенная, как цельная и самодостаточная система, не могла бы существовать. Именно в этом единстве противоположностей — наличии и отсутствии противоречий — заключается ее динамическая стабильность.\n\nЭти циклы развития можно представить в виде колец, соединенных между собой и имеющих вид спирали. Тогда наша реальность предстанет в виде уходящей в бесконечность воронки. На другом конце нашего мира, в этой воронке, существует другой мир — отрицающий законы нашего. Это не просто следующий фрактал в привычном понимании, так как он предполагает иначе организованную реальность, где наши законы не действуют. Однако, с нашей точки зрения, где присутствие противоречия обязательно для осмысления, этот «другой мир» будет восприниматься как следующий этап, как иное проявление Диалектического Фрактала.\n\nМожно предположить, что выбор той или иной реальности, того или иного аспекта Диалектического Фрактала, зависит исключительно от предрасположенности данной личности, реализующей актуальный для себя этап развития. Каждый индивидуум, в своем уникальном пути, выбирает, какой из бесконечных фракталов Вселенной он будет осмысливать и созидать, тем самым активно участвуя в ее бесконечном диалектическом развитии. Собственно большинство духовных учений учат нас выйти за пределы противоречий, а это значит, что концепция пустоты или недеяния направляет нас к исходной точке этого бесконечного пути."
  },
  {
    type: "Глава · Внутренний выбор",
    isNew: false,
    title: "Выбор между светлой и тёмной сторонами",
    body: "Выбор между светлой и тёмной сторонами — это не просто вопрос силы, а глубокое внутреннее противостояние, отражающее борьбу между мгновенным удовлетворением и долгосрочным развитием. Тёмная сторона кажется более доступной и привлекательной, потому что она предлагает быстрый путь к могуществу через эмоции — гнев, страх, агрессию. Она не требует терпения или самоконтроля, а обещает силу здесь и сейчас, позволяя поддаться своим импульсам и желаниям. Это путь, который кажется лёгким, но на самом деле ведёт к разрушению и потере себя.\n\nСветлая сторона, напротив, требует постоянной работы над собой. Она основана на самоограничении, отказе от эгоистичных страстей и контроле над эмоциями. Здесь нет места для агрессии или импульсивных действий — светлая сторона чаще проявляется в защите, сострадании и терпении. Этот путь сложен и требует дисциплины, но именно он ведёт к внутреннему росту, гармонии и истинному пониманию себя и мира.\n\nКогда человек выбирает тёмную сторону, он вступает в цепочку причин и следствий, где каждое действие вызывает противодействие. Часто это воспринимается как влияние внешних сил — судьбы или рока, как в древнегреческих трагедиях, где неизбежность судьбы становится ключевой темой. В то же время путь светлой стороны — это осознанный поиск духовных основ, обращение к накопленным знаниям человечества и стремление к просветлению. В глубине души именно этого хочет каждый, даже если не всегда осознаёт.\n\nТаким образом, выбор — между лёгкостью разрушения и трудом созидания, между мгновенной силой и долгосрочной мудростью. И хотя тёмная сторона может казаться заманчивой, только светлая ведёт к настоящему развитию и внутреннему покою."
  },

  {
    type: "История и практика",
    isNew: false,
    title: "Даосская традиция: системный подход к жизненной силе Ци",
    body: "В молодости мы редко задумываемся о том, что именно поддерживает нашу жизненную энергию, и воспринимаем ее как нечто само собой разумеющееся. Лишь с возрастом, когда силы начинают угасать, мы начинаем осознавать, насколько важен этот невидимый источник, и как трудно его восполнить в полной мере.\n\nВ даосской традиции работа с энергией имеет глубокие корни и основана на системном, почти научном подходе, несмотря на то, что изначально эти практики окружены ореолом мистики и древних верований. Это неудивительно, ведь конечной целью многих из них было достижение бессмертия. Такое сочетание рационального и загадочного делает даосские учения уникальными и не имеющими аналогов в других культурах. Мастера этих практик пользовались почетом, сравнимым с божественным, ведь они могли жить до 150 лет, сохраняя при этом здоровье, бодрость и даже продолжая заниматься боевыми искусствами в преклонном возрасте.\n\nОсновой их системы служила трансформация энергии, описанной в древних текстах, в жизненную силу Ци, которую они умели усиливать с помощью специальных упражнений и медитаций. Кроме того, они активно использовали природные ресурсы — экстракты растений, минералы, энергию окружающей среды, живых существ и даже космические влияния. За тысячелетия они накопили огромный объем знаний, включающий сотни школ, разнообразные техники медитации, боевые стили, медицинские системы и глубокую философию жизни. Современный человек, как правило, видит лишь малую часть этого наследия, не осознавая всей его глубины и силы.\n\nДаосские мудрецы следовали своим убеждениям не только на протяжении всей жизни, но и в момент перехода, отправляя свою душу, согласно учению, к Полярной звезде, которую они считали прародиной всего сущего. По сути, они выходили за рамки обычного человека, хотя внешне часто выглядели вполне обыденно. Это были Демиурги, воплощение Вселенной в отдельном человеке, подобно капле воды, отражающей весь океан.\n\nИх взгляды, конечно, могут показаться нам сегодня несколько наивными, но их вера в безграничные возможности разума поражает воображение. И стоит отметить, что некоторые современные научные факты, например, о том, что наши тела состоят из элементов, образовавшихся при взрывах сверхновых звезд, заставляют наш скептицизм пошатнуться. Так ли уж далеки они были от истины, когда рассматривали человека как мистическое существо, неразрывно связанное с космосом и его энергиями?\n\nИх учение о трансформации энергии, о гармонии с природой, о поиске внутреннего равновесия и долголетия сегодня приобретает особую актуальность. В мире, где стресс и болезни стали нормой, а поиск смысла жизни часто приводит в тупик, даосские практики предлагают не просто набор упражнений, а целостную философию, способную вернуть человеку его истинное место во Вселенной. Они учили не просто жить долго, но жить полноценно, осознанно, в единстве с окружающим миром, черпая силы из неиссякаемых источников, доступных каждому, кто готов открыть свой разум и сердце."
  },
  {
    type: "Практика медитации",
    isNew: false,
    title: "Медитация как ясность и защита личного поля",
    body: "Медитация, несмотря на свою растущую популярность, часто вызывает скептицизм. Многие воспринимают ее как нечто чуждое, не имеющее отношения к реальной жизни. Однако, если взглянуть глубже, становится ясно, что это не просто модное увлечение, а скорее необходимость в современном мире.\n\nМы живем в окружении энергий. Каждый человек, с которым мы взаимодействуем, обладает своим уникальным энергетическим полем. Эти поля постоянно соприкасаются, обмениваются информацией и влияют друг на друга, порой определяя ход всей нашей жизни. Игнорируя эти невидимые связи, мы становимся более уязвимыми, ведь невозможно управлять тем, чего не осознаешь.\n\nКаждое энергетическое поле неповторимо, как отпечаток пальца, и формируется нашими мыслями и поступками. Не все эти поля оказывают на нас положительное влияние; некоторые могут быть вредными или даже опасными. Осознавая эту разницу, мы получаем возможность выбирать те взаимодействия, которые соответствуют нашим внутренним ценностям, и избегать деструктивных связей.\n\nИменно здесь на помощь приходят медитативные практики. Они позволяют нам научиться «сканировать» окружающий мир на предмет энергетического взаимодействия. Регулярная практика помогает очищать нашу собственную энергетическую структуру, которая, по сути, является нашим самым надежным инструментом для оценки энергетической среды. Обладая таким инструментом, мы становимся более проницательными и укрепляем свою личную силу, что позволяет нам защищаться от нежелательных влияний. Теоретически, медитация проста: она направлена на очищение нашей энергии, возвращая ее к первоначальному, чистому состоянию.\n\nКаждый из нас подобен Священному Граалю, который, подобно стеклянному телу, преломляет свет Вселенной, раскладывая его на спектр цветов. Этот процесс, известный как дисперсия, объясняет, как показатель преломления материала зависит от длины световой волны. В контексте человека каждая чакра получает свой уникальный цвет и формирует соответствующее энергетическое поле. Например, корневая чакра (Муладхара), отвечающая за физическое здоровье, излучает красный цвет, а коронная чакра (Сахасрара), связанная с духовным прозрением, сияет ярко-фиолетовым светом.\n\nКогда какая-либо из чакр оказывается заблокированной, загрязненной или деформированной, она начинает генерировать темную, дегенеративную энергию. Эта энергия накапливается, уплотняя наше энергетическое поле и делая нас менее восприимчивыми к целительному воздействию Вселенной. Медитация помогает противостоять этой неконтролируемой изоляции, давая нам больше власти над формированием нашей личной энергетической структуры. В результате мы достигаем более крепкого здоровья и гармонии."
  }
];

function renderToc(filterText = "") {
  const list = document.getElementById('tocList');
  if (!list) return;
  const q = filterText.trim().toLowerCase();
  list.innerHTML = "";
  destinationChapters.forEach((ch, idx) => {
    if (q && !ch.title.toLowerCase().includes(q) && !ch.type.toLowerCase().includes(q)) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toc-item' + (idx === 0 && !q ? ' active' : '');
    btn.dataset.idx = idx;
    const badge = ch.isNew ? '<span class="badge-new">НОВАЯ</span>' : '';
    btn.innerHTML = `<span class="toc-meta">${ch.type}${badge}</span><span>${idx + 1}. ${ch.title}</span>`;
    btn.onclick = () => selectChapter(idx);
    list.appendChild(btn);
  });
}

function selectChapter(idx) {
  document.querySelectorAll('.toc-item').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.idx) === idx);
  });
  const ch = destinationChapters[idx];
  const vp = document.getElementById('noteViewport');
  if (vp && ch) {
    const paragraphs = ch.body.split('\n\n').map(p => `<p>${p}</p>`).join('');
    vp.innerHTML = `<div class="note-viewport-head"><div class="dao-stamp" style="flex-shrink:0;">道</div><div><span class="note-tag">${ch.type}</span><h3>${ch.title}</h3></div></div>${paragraphs}`;
    vp.scrollTop = 0;
  }
}

function postChatMessage(platform) {
  const name = (document.getElementById('chatName').value || '').trim() || 'Читатель';
  const text = (document.getElementById('chatInput').value || '').trim();
  if (!text) {
    alert('Напишите ваше замечание или вопрос по главе.');
    return;
  }
  const activeBtn = document.querySelector('.toc-item.active');
  const chIdx = activeBtn ? Number(activeBtn.dataset.idx) : 0;
  const chTitle = destinationChapters[chIdx] ? destinationChapters[chIdx].title : 'Заметки Мастера';

  const feed = document.getElementById('chatFeed');
  const div = document.createElement('div');
  div.className = 'chat-msg guest';
  div.innerHTML = `<span class="chat-author">${name} · к главе «${chTitle}»</span>${text}`;
  feed.appendChild(div);
  feed.scrollTop = feed.scrollHeight;
  document.getElementById('chatInput').value = '';

  const fullMsg = `Здравствуйте, Олег! Реплика к главе «${chTitle}» на сайте DAO VIEW от ${name}:\n\n${text}`;
  const encoded = encodeURIComponent(fullMsg);

  if (platform === 'tg') {
    window.open(`${getTgBaseUrl()}?text=${encoded}`, '_blank');
  } else if (platform === 'wa') {
        window.open('https://wa.me' + String.fromCharCode(47) + WHATSAPP_PHONE + '?text=' + encoded, '_blank');

  }
}

renderToc();
selectChapter(0);
function sendCalcTo(channel) {
  const total = document.getElementById('resTotal') ? document.getElementById('resTotal').textContent : '';
  const label = document.getElementById('resLabel') ? document.getElementById('resLabel').textContent : '';
  const dateInput = document.getElementById('calcDate');
  const dateText = (dateInput && dateInput.value) ? dateInput.value.split('-').reverse().join('.') : 'по согласованию';

  const message = [
    'Здравствуйте, Олег! Заявка с сайта DAO VIEW — Ясные просторы:',
    '• Выбрано: ' + label,
    '• Дата заезда: ' + dateText,
    '• Расчёт: ' + total
  ].join('\n');

  const encoded = encodeURIComponent(message);

  if (channel === 'tg') {
    window.open('https://' + 't.me/OlegVerekha?text=' + encoded, '_blank');
  } else if (channel === 'wa') {
    window.open('https://' + 'wa.me/79525599846?text=' + encoded, '_blank');
    } else if (channel === 'max') {
    if (navigator.clipboard) navigator.clipboard.writeText(message);
        const maxProfile = 'https://max.ru' + '/u/f9LHodD0cOInu_OhzUifW4-QxDBnRTCAgBvvWkD1vqHtmvzuTxK92skpqt0';
    window.open(maxProfile, '_blank');


  } else if (channel === 'mail') {
    window.location.href = 'mailto:domnadrekoj' + String.fromCharCode(64) + 'gmail.' + 'com?subject=' + encodeURIComponent('Заявка с сайта DAO VIEW') + '&body=' + encoded;
  }
}
  (function() {
  const mapFrame = document.getElementById('yandexMapFrame');
  if (mapFrame) {
    mapFrame.src = 'https://' + 'yandex.ru/map-widget/v1/?ll=39.351826%2C52.062620&z=16&pt=39.351826,52.062620,pm2rdm';
  }
  const navBtn = document.getElementById('yandexNavBtn');
  if (navBtn) {
    navBtn.href = 'https://' + 'yandex.ru/maps/?rtext=~52.062620,39.351826';
  }
})();
const allCalcOptions = Array.from(document.querySelectorAll('#calcFormat option')).map(opt => opt.cloneNode(true));

function switchCalcGroup(mode) {
  const select = document.getElementById('calcFormat');
  const btnRetreat = document.getElementById('calcModeRetreat');
  const btnStay = document.getElementById('calcModeStay');
  if (!select || !allCalcOptions.length) return;

  select.innerHTML = '';
  allCalcOptions.forEach(opt => {
    const isRetreat = opt.value.startsWith('retreat_');
    if ((mode === 'retreat' && isRetreat) || (mode === 'stay' && !isRetreat)) {
      select.appendChild(opt.cloneNode(true));
    }
  });

  if (btnRetreat && btnStay) {
    btnRetreat.className = (mode === 'retreat') ? 'btn-terra' : 'btn-copy';
    btnStay.className = (mode === 'stay') ? 'btn-terra' : 'btn-copy';
  }

  if (typeof recalc === 'function') recalc();
}

switchCalcGroup('retreat');
window.addEventListener('scroll', function() {
  const topBtn = document.getElementById('scrollTopBtn');
  if (topBtn) {
    topBtn.style.display = (window.scrollY > 500) ? 'block' : 'none';
  }
});
document.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('calcDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');

    const formattedTomorrow = `${yyyy}-${mm}-${dd}`;
    dateInput.value = formattedTomorrow;
    dateInput.min = formattedTomorrow;
    if (typeof recalc === 'function') recalc();
  }
});



