const games = [
    { name: "Counter-Strike 2", price: 0, priceText: "Безкоштовно", img: "https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg", cat: "action", online: "1,245,102", desc: "Counter-Strike 2 — це найбільший технічний стрибок в історії серії. Нова система підсвічування та оновлені карти створюють новий рівень геймплею." },
    { name: "Dota 2", price: 0, priceText: "Безкоштовно", img: "https://cdn.akamai.steamstatic.com/steam/apps/570/header.jpg", cat: "action", online: "642,390", desc: "Кожного дня мільйони гравців вступають у битву як один з героїв Dota. Це гра з неймовірною глибиною стратегії." },
    { name: "Rust", price: 1200, priceText: "1200₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/252490/header.jpg", cat: "survival", online: "154,200", desc: "У Rust є тільки одне завдання — вижити. Прокиньтеся голим на острові та почніть будувати свою імперію." },
    { name: "NFS Unbound", price: 1400, priceText: "1400₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/1849500/header.jpg", cat: "racing", online: "12,800", desc: "Мчіть наввипередки з часом, перехитріть поліцію та беріть участь у щотижневих кваліфікаціях." },
    { name: "Forza Horizon 5", price: 1600, priceText: "1600₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/1551360/header.jpg", cat: "racing", online: "22,450", desc: "Досліджуйте яскраві пейзажі Мексики на сотнях найвидатніших автомобілів світу." },
    { name: "Cyberpunk 2077", price: 900, priceText: "900₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg", cat: "rpg", online: "54,100", desc: "Пригодницька рольова гра у відкритому світі майбутнього Найт-Сіті." },
    { name: "Elden Ring", price: 1800, priceText: "1800₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg", cat: "rpg", online: "89,200", desc: "Повстань, Погаслий, і хай благодать веде тебе до того, щоб стати Лордом Елдена." },
    { name: "The Witcher 3", price: 450, priceText: "450₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/292030/header.jpg", cat: "rpg", online: "32,150", desc: "Станьте професійним мисливцем на монстрів Геральтом із Рівії." },
    { name: "Raft", price: 400, priceText: "400₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/648800/header.jpg", cat: "survival", online: "18,400", desc: "Виживайте на маленькому плоті посеред океану, збираючи сміття." },
    { name: "DayZ", price: 1300, priceText: "1300₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/221100/header.jpg", cat: "survival", online: "48,900", desc: "Пост-апокаліптичний світ, де немає точок збереження, тільки ви і зомбі." },
    { name: "Phasmophobia", price: 350, priceText: "350₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/739630/header.jpg", cat: "horror", online: "24,500", desc: "Досліджуйте паранормальні явища та збирайте докази існування привидів." },
    { name: "Resident Evil 4", price: 1500, priceText: "1500₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/2050650/header.jpg", cat: "horror", online: "15,200", desc: "Леон С. Кеннеді рятує викрадену доньку президента в іспанському селі." },
    { name: "Outlast 2", price: 600, priceText: "600₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/414700/header.jpg", cat: "horror", online: "3,800", desc: "У вас немає зброї, тільки камера з режимом нічного бачення." },
    { name: "Apex Legends", price: 0, priceText: "Безкоштовно", img: "https://cdn.akamai.steamstatic.com/steam/apps/1172470/header.jpg", cat: "action", online: "380,400", desc: "Опануйте навички легенд та боріться за славу на межі Фронтиру." },
    { name: "Starfield", price: 1700, priceText: "1700₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/1716740/header.jpg", cat: "rpg", online: "41,200", desc: "Досліджуйте космос та тисячі планет у новій епічній подорожі." },
    { name: "Destiny 2", price: 0, priceText: "Безкоштовно", img: "https://cdn.akamai.steamstatic.com/steam/apps/1085660/header.jpg", cat: "action", online: "112,000", desc: "Пориньте у світ Destiny 2, щоб дослідити таємниці Сонячної системи." },
    { name: "Warframe", price: 0, priceText: "Безкоштовно", img: "https://cdn.akamai.steamstatic.com/steam/apps/230410/header.jpg", cat: "action", online: "78,500", desc: "Станьте нестримним воїном у цьому кооперативному бойовику." },
    { name: "Arma 3", price: 800, priceText: "800₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/107410/header.jpg", cat: "action", online: "25,100", desc: "Реалістичний військовий симулятор у величезному відкритому світі." },
    { name: "SnowRunner", price: 950, priceText: "950₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/1465360/header.jpg", cat: "racing", online: "14,300", desc: "Керуйте потужними вантажівками та долайте екстремальні умови." },
    { name: "Valheim", price: 350, priceText: "350₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/892970/header.jpg", cat: "survival", online: "33,600", desc: "Досліджуйте величезний світ вікінгів, будуйте та перемагайте ворогів Одіна." },
    { name: "Project Zomboid", price: 350, priceText: "350₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/108600/header.jpg", cat: "survival", online: "42,200", desc: "Найбільш реалістичний симулятор виживання серед зомбі." },
    { name: "The Forest", price: 300, priceText: "300₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/242760/header.jpg", cat: "survival", online: "19,800", desc: "Виживайте після авіакатастрофи у лісі з канібалами." },
    { name: "The Evil Within 2", price: 700, priceText: "700₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/601430/header.jpg", cat: "horror", online: "2,400", desc: "Себастьян Кастелланос повинен знову спуститися в пекло." },
    { name: "Dead by Daylight", price: 450, priceText: "450₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/381210/header.jpg", cat: "horror", online: "61,200", desc: "Асиметричний багатокористувацький хорор 4 проти 1." },
    { name: "Assetto Corsa", price: 300, priceText: "300₴", img: "https://cdn.akamai.steamstatic.com/steam/apps/244210/header.jpg", cat: "racing", online: "11,500", desc: "Надзвичайно реалістичний симулятор водіння та гонок." }
];

let myLibrary = [];
let myTrophies = [];
let balance = 5000;
let userLevel = 1;

const friends = [
    { name: "Sniper_UA", game: "CS2", status: "online" },
    { name: "Neo_Matrix", game: "Cyberpunk 2077", status: "online" },
    { name: "Zelda_Fan", game: "Elden Ring", status: "online" }
];

const trophyNames = ["Перша кров", "Майстер швидкості", "Виживший", "Колекціонер", "Легенда", "Мисливець", "Нестримний", "Ас", "Тінь", "Завойовник", "Ерудит", "Снайпер", "Чемпіон", "Вигнанець", "Аристократ", "Нічний жах"];

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-menu a').forEach(a => a.classList.remove('active'));
    const targetPage = document.getElementById('page-' + pageId);
    if(targetPage) targetPage.classList.add('active');
    const navId = (['category', 'login', 'details'].includes(pageId)) ? 'home' : pageId;
    const navLink = document.getElementById('nav-' + navId);
    if(navLink) navLink.classList.add('active');
    if(pageId === 'library') renderLibrary();
    if(pageId === 'stats') renderTrophies();
}

function searchGames() {
    const query = document.getElementById('gameSearch').value.toLowerCase();
    const filtered = games.filter(g => g.name.toLowerCase().includes(query));
    renderCustomGrid('main-games', filtered);
    document.getElementById('main-title').innerText = query ? `РЕЗУЛЬТАТИ ПОШУКУ: ${query.toUpperCase()}` : "ТРЕНДИ ТИЖНЯ";
}

function openGameDetails(gameName) {
    const game = games.find(g => g.name === gameName);
    if(!game) return;
    const content = document.getElementById('game-details-content');
    content.innerHTML = `
        <div class="details-wrapper">
            <div class="details-main">
                <img src="${game.img}" alt="${game.name}">
                <h1 class="details-title">${game.name}</h1>
                <p class="details-description">${game.desc}</p>
                <div class="review-section">
                    <h3>ВІДГУКИ КОРИСТУВАЧІВ</h3>
                    <div class="review-item"><b>Gamer123:</b> Неймовірна гра, рекомендую всім! ⭐⭐⭐⭐⭐</div>
                    <div class="review-item"><b>ProPlayer:</b> Оптимізація могла бути кращою, але сюжет топ. ⭐⭐⭐⭐</div>
                </div>
            </div>
            <div class="details-info-box">
                <h3 style="margin-bottom:15px">ДЕТАЛІ</h3>
                <p>Жанр: <span style="color:var(--accent)">${game.cat.toUpperCase()}</span></p>
                <p style="margin:10px 0">Гравців онлайн: <span style="color:#23d160">${game.online}</span></p>
                <p>Ціна: <span style="font-weight:bold; font-size:18px">${game.priceText}</span></p>
                <button class="btn-neon" style="width:100%; margin-top:25px" 
                    onclick="buyGame('${game.name}', '${game.img}', '${game.online}', ${game.price})">КУПИТИ ЗАРАЗ</button>
            </div>
        </div>
    `;
    showPage('details');
}

function renderCustomGrid(id, list) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = list.length ? '' : '<p>Нічого не знайдено.</p>';
    list.forEach(g => {
        el.innerHTML += `
            <div class="game-card" onclick="openGameDetails('${g.name}')">
                <div class="online-indicator">● ${g.online}</div>
                <img src="${g.img}">
                <div class="game-info">
                    <h3>${g.name}</h3>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px">
                        <span style="color:#00f2ff; font-weight:bold">${g.priceText}</span>
                        <button class="btn-neon" style="padding:4px 10px; font-size:11px">ОГЛЯД</button>
                    </div>
                </div>
            </div>`;
    });
}

function buyGame(name, img, online, cost) {
    if(myLibrary.some(g => g.name === name)) {
        alert("Ця гра вже є у вас!");
        return;
    }
    if(balance < cost) {
        alert("Недостатньо коштів на балансі!");
        return;
    }
    balance -= cost;
    document.getElementById('wallet-balance').innerText = balance;
    myLibrary.push({name, img, online});
    
    userLevel++;
    document.getElementById('user-level').innerText = userLevel;

    const randomCount = Math.floor(Math.random() * 3) + 1;
    for(let i=0; i<randomCount; i++) {
        const randomTrophy = trophyNames[Math.floor(Math.random() * trophyNames.length)];
        myTrophies.push({name: randomTrophy, game: name});
    }
    alert(`Гру ${name} куплено! Ваш рівень підвищено до ${userLevel}!`);

    // Зберігаємо дані для сторінки бібліотеки
    localStorage.setItem('gp_library', JSON.stringify(myLibrary));
    localStorage.setItem('gp_trophies', JSON.stringify(myTrophies));
    localStorage.setItem('gp_level', userLevel);
    localStorage.setItem('gp_balance', balance);
}

function renderLibrary() {
    const el = document.getElementById('library-games');
    el.innerHTML = myLibrary.length ? '' : '<p>Тут порожньо. Купіть щось у магазині!</p>';
    myLibrary.forEach(g => {
        el.innerHTML += `
            <div class="game-card">
                <img src="${g.img}">
                <div class="game-info">
                    <h3>${g.name}</h3>
                    <div style="background:var(--glass); height:4px; border-radius:2px; margin:10px 0">
                        <div style="background:var(--accent); width:70%; height:100%; border-radius:2px"></div>
                    </div>
                    <small style="color:#8b949e">Прогрес: 70%</small>
                    <button class="btn-neon" style="width:100%; margin-top:10px">ГРАТИ</button>
                </div>
            </div>`;
    });
}

function renderTrophies() {
    const el = document.getElementById('trophies-list');
    el.innerHTML = myTrophies.length ? '' : '<p>Трофеїв немає. Отримуйте їх, купуючи та граючи в ігри!</p>';
    myTrophies.forEach(t => {
        el.innerHTML += `<div class="stat-card">🏆 <div><h3>${t.name}</h3><small>${t.game}</small></div></div>`;
    });
}

function renderFriends() {
    const el = document.getElementById('friends-list');
    el.innerHTML = '';
    friends.forEach(f => {
        el.innerHTML += `<div class="dynamic-user-item"><span class="status online"></span> <b>${f.name}</b> <br> <small style="color:#555; margin-left:14px">Грає в ${f.game}</small></div>`;
    });
}

function goToCategory(id, name) {
    const title = document.getElementById('category-title');
    if (title) title.innerText = name;
    showPage('category');
    const filtered = id === 'all' ? games : games.filter(g => g.cat === id);
    renderCustomGrid('category-games', filtered);
}

function updatePlatformStats() {
    const online = Math.floor(Math.random() * (25000000 - 20000000) + 20000000).toLocaleString();
    const ingame = Math.floor(Math.random() * (8000000 - 5000000) + 5000000).toLocaleString();
    document.getElementById('platform-online').innerText = online;
    document.getElementById('platform-ingame').innerText = ingame;
    document.getElementById('total-games-count').innerText = games.length;
}

document.addEventListener('DOMContentLoaded', () => {
    renderCustomGrid('main-games', games);
    updatePlatformStats();
    renderFriends();
    setInterval(updatePlatformStats, 10000);
});