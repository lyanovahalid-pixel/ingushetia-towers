const towers = [
    { name: 'ВОВНУШКИ', cat: 'castle', layout: 'card--right', tag: 'XIV–XVI ВЕКА', img: 'images/vovnushki.jpg', short: 'Скальный оборонный комплекс в ущелье реки Гулой-Хи. Финалист «Семи чудес России».', title: 'Башенный комплекс Вовнушки', date: 'Постройка: XIV–XVI века', restor: 'Реставрация: 2009–2010 гг. (противоаварийные и восстановительные работы)', meta: 'Джейрахский район • Ущелье реки Гулой-Хи', desc: 'Вовнушки (ингуш. ВӀовнашке — «место боевых башен») возводились на вершинах сланцевых скал. Состоит из трёх основных башен, которые в древности соединялись подвесным мостом.' },
    { name: 'ЭРЗИ', cat: 'watch', layout: 'card--left', tag: 'XII–XVI ВЕКА', img: 'images/erzi.jpg', short: 'Крупнейший комплекс из 8 боевых башен с пирамидально-ступенчатой кровлей в Армхинском ущелье.', title: 'Башенный комплекс Эрзи', date: 'Постройка: XII–XVI века (расцвет — XIV–XV вв.)', restor: 'Реставрация: 2012–2015 гг. и 2023–2024 гг. (комплексная реставрация башен)', meta: 'Джейрахский район • Армхинское ущелье', desc: 'Эрзи («Орёл») включает 8 классических боевых башен высотой до 30 метров, 2 полубоевые и 47 жилых башен. Здесь был найден знаменитый бронзовый «Орёл Сулеймана» (VIII в.).' },
    { name: 'ЭГИКАЛ', cat: 'settlement', layout: 'card--right card--wide', tag: 'XI–XVII ВЕКА', img: 'images/egikal.jpg', short: 'Крупнейший средневековый культурный и экономический центр у подножия горы Цей-Лоам.', title: 'Башенное поселение Эгикал', date: 'Постройка: XI–XVII века', restor: 'Реставрация: 2013–2016 гг. (укрепление кладки и кровель боевых башен)', meta: 'Таргимская котловина • Склон горы Цей-Лоам', desc: 'Крупнейший средневековый город горной Ингушетии. Сохранились 5 боевых, 6 полубоевых и более 50 жилых башен, а также свыше ста склепов и святилищ.' },
    { name: 'ТАРГИМ', cat: 'settlement', layout: 'card--left', tag: 'XV–XVII ВЕКА', img: 'images/targim.jpg', short: 'Древний аул на правом берегу реки Асса, давший название всей горной Таргимской котловине.', title: 'Башенный комплекс Таргим', date: 'Постройка: XV–XVII века (ранние постройки — XII в.)', restor: 'Реставрация: 2014–2017 гг. (консервация и реставрация боевых башен)', meta: 'Таргимская котловина • Правый берег реки Асса', desc: 'Укреплённый аул замкового типа. Включает 4 стройные боевые башни с пирамидальными крышами, 4 полубоевые и 16 жилых башен, соединённых стенами.' },
    { name: 'ПЯЛИНГ', cat: 'castle', layout: 'card--right', tag: 'XII–XVI ВЕКА', img: 'images/pyaling.jpg', short: 'Мощный замковый ансамбль на скалистом гребне у реки Асса с древними петроглифами на стенах.', title: 'Башенный комплекс Пялинг', date: 'Постройка: XII–XVI века', restor: 'Реставрация: поэтапная консервация и обследование памятника', meta: 'Джейрахский район • Ущелье реки Асса', desc: 'Пялинг представляет собой единый неприступный замок из 4 боевых, 5 полубоевых и 16 жилых башен со множеством средневековых петроглифов на фасадах.' },
    { name: 'ХАМХИ', cat: 'watch', layout: 'card--left', tag: 'XII–XVI ВЕКА', img: 'images/khamkhi.jpg', short: 'Древний башенный аул на левом берегу Ассы с классическими боевыми башнями и склепами.', title: 'Башенный комплекс Хамхи', date: 'Постройка: XII–XVI века', restor: 'Реставрация: 2015–2018 гг. (противоаварийные и реставрационные работы)', meta: 'Таргимская котловина • Левый берег реки Асса', desc: 'Хамхи вместе с Эгикалом и Таргимом образует исторический «треугольник» крупнейших центров горной Ингушетии. Сохранились 4 боевые и около 20 жилых башен.' },
    { name: 'ФУРТОУГ', cat: 'settlement', layout: 'card--right card--wide', tag: 'XVI–XVII ВЕКА', img: 'images/furtoug.jpg', short: 'Родовой башенный аул у подножия Столовой горы, известный знаменитым Фуртоугским водопадом.', title: 'Башенный комплекс Фуртоуг', date: 'Постройка: XVI–XVII века', restor: 'Реставрация: 2014–2016 гг. (реставрация построек и дома-музея Гапура Ахриева)', meta: 'Джейрахский район • Подножие горы Мят-Лоам', desc: 'Фуртоуг расположен у входа в Джейрахское ущелье. Включает боевую и жилые башни, склепы, а также дом-музей Гапура Ахриева; в 1880-х гг. здесь останавливался Д. И. Менделеев.' },
    { name: 'НИЙ', cat: 'settlement', layout: 'card--left', tag: 'XIV–XVII ВЕКА', img: 'images/niy.jpg', short: 'Величественный башенный аул на горном склоне с четырьмя стройными боевыми башнями.', title: 'Башенный комплекс Ний', date: 'Постройка: XIV–XVII века', restor: 'Реставрация: 2022–2024 гг. (крупномасштабная реставрация боевых и жилых башен)', meta: 'Джейрахский район • Ущелье реки Асса', desc: 'Ний выделяется своей террасной застройкой: 4 боевые башни высотой до 26 метров возвышаются над десятками жилых башен, образуя ступенчатый силуэт на фоне гор.' },
    { name: 'ЦОРИ', cat: 'castle', layout: 'card--right', tag: 'XIV–XVI ВЕКА', img: 'images/tsori.jpg', short: 'Труднодоступный замковый комплекс в Цоринском ущелье с мощной оборонной стеной.', title: 'Башенный комплекс Цори', date: 'Постройка: XIV–XVI века', restor: 'Реставрация: 2019–2021 гг. (укрепление фундаментов и кладки стен)', meta: 'Джейрахский район • Цоринское ущелье', desc: 'Цори расположен на высоком скалистом уступе и окружён остатками крепостных стен. Включает 3 боевые башни с пирамидально-ступенчатыми кровлями, полубоевую и около 20 жилых башен.' },
    { name: 'ЛЯЖГИ', cat: 'watch', layout: 'card--left', tag: 'XII–XVI ВЕКА', img: 'images/lyazhgi.jpg', short: 'Живописный горный комплекс в Армхинском ущелье неподалёку от знаменитого Ляжгинского водопада.', title: 'Башенный комплекс Ляжги', date: 'Постройка: XII–XVI века', restor: 'Реставрация: 2016–2018 гг. (восстановление боевой башни и прилегающей территории)', meta: 'Джейрахский район • Армхинское ущелье', desc: 'Ляжги состоит из высокой боевой башни классической пропорции и нескольких жилых построек, органично вписанных в зелёные склоны ущелья реки Армхи.' },
    { name: 'ТХАБА-ЕРДЫ', cat: 'castle', layout: 'card--right', tag: 'VIII–XII ВЕКА', img: 'images/thaba-erdy.jpg', short: 'Один из древнейших христианских храмов на территории России, уникальный памятник каменной резьбы.', title: 'Древний храм Тхаба-Ерды', date: 'Постройка: VIII–XII века (перестраивался в XIV–XVI вв.)', restor: 'Реставрация: 1969–1971 гг. (архитектор Л. Химшиашвили) и 2012–2014 гг.', meta: 'Ассинское ущелье • Между аулами Хайрах и Пуй', desc: 'Тхаба-Ерды («Храм нашей веры») — выдающийся памятник средневекового зодчества с уникальными каменными барельефами на фасаде, сочетающий кавказские и закавказские традиции.' }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('cardsGrid');
    grid.innerHTML = towers.map((t, i) => `
        <article class="card ${t.layout}" data-category="${t.cat}">
            <div class="card__img-wrap"><img src="${t.img}" alt="${t.name}" class="card__img" onerror="this.style.display='none'"></div>
            <div>
                <div class="card__top"><h3 class="card__title">${t.name}</h3><span class="card__tag">${t.tag}</span></div>
                <p class="card__text">${t.short}</p>
                <button class="link-btn open-modal" data-idx="${i}">Подробнее →</button>
            </div>
        </article>`).join('');

    const burgerBtn = document.getElementById('burgerBtn'), navMenu = document.getElementById('navMenu');
    burgerBtn.addEventListener('click', () => navMenu.classList.toggle('open'));
    document.querySelectorAll('.nav__link').forEach(l => l.addEventListener('click', () => navMenu.classList.remove('open')));

    const filterBtns = document.querySelectorAll('.filter-btn'), searchInput = document.getElementById('searchInput'), cards = document.querySelectorAll('.card');
    let currentCat = 'all';
    function filterCards() {
        const q = searchInput.value.toLowerCase().trim();
        cards.forEach(c => {
            const matchCat = currentCat === 'all' || c.dataset.category === currentCat;
            const matchText = c.textContent.toLowerCase().includes(q);
            c.style.display = (matchCat && matchText) ? 'flex' : 'none';
        });
    }
    filterBtns.forEach(b => b.addEventListener('click', () => {
        filterBtns.forEach(x => x.classList.remove('active')); b.classList.add('active');
        currentCat = b.dataset.filter; filterCards();
    }));
    searchInput.addEventListener('input', filterCards);

    const modal = document.getElementById('modal');
    grid.addEventListener('click', (e) => {
        if (!e.target.classList.contains('open-modal')) return;
        const t = towers[e.target.dataset.idx];
        document.getElementById('modalTitle').textContent = t.title;
        document.getElementById('modalMeta').textContent = t.meta;
        document.getElementById('modalDate').textContent = t.date;
        document.getElementById('modalRestor').textContent = t.restor;
        document.getElementById('modalDesc').textContent = t.desc;
        const img = document.getElementById('modalImg'); img.style.display = 'block'; img.src = t.img;
        modal.classList.add('open');
    });
    document.getElementById('closeModal').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('open'); });

    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('formStatus').textContent = `Баркал, ${document.getElementById('userName').value.trim()}! Сообщение отправлено.`;
        e.target.reset();
    });
});
