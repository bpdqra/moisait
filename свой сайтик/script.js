document.addEventListener("DOMContentLoaded", function () {
    initMenuAnimation();
    initPageAnimation();
    loadNewsFromFile();
    initSlideshow();
    renderSavedAppeals();
});

// 1. Анимация пунктов меню с помощью JavaScript
function initMenuAnimation() {
    const links = document.querySelectorAll(".nav-link");
    links.forEach(function (link) {
        if (link.classList.contains("active")) return;

        link.addEventListener("mouseover", function () {
            this.style.backgroundColor = "#D7DFE4";
            this.style.borderColor = "#B3929B";
            this.style.transform = "translateY(-2px)";
            this.style.transition = "all 0.25s ease";
        });

        link.addEventListener("mouseout", function () {
            this.style.backgroundColor = "transparent";
            this.style.borderColor = "transparent";
            this.style.transform = "translateY(0)";
        });
    });
}

// 2. Плавная анимация появления элементов при загрузке и наведении на карточки
function initPageAnimation() {
    const blocks = document.querySelectorAll(".anim-block");
    blocks.forEach(function (block, index) {
        setTimeout(function () {
            block.style.transition = "opacity 0.6s ease, transform 0.6s ease";
            block.style.opacity = "1";
            block.style.transform = "translateY(0)";
        }, 120 * index);
    });

    const cards = document.querySelectorAll(".card, .card-slate");
    cards.forEach(function (card) {
        card.addEventListener("mouseover", function () {
            this.style.transition = "transform 0.25s ease, box-shadow 0.25s ease";
            this.style.transform = "scale(1.015)";
            this.style.boxShadow = "0 6px 16px rgba(179, 146, 155, 0.25)";
        });
        card.addEventListener("mouseout", function () {
            this.style.transform = "scale(1)";
            this.style.boxShadow = "none";
        });
    });
}

// 3. Задание повышенной сложности: чтение новостей из файла news.txt
function loadNewsFromFile() {
    const newsContainer = document.getElementById("news-container");
    if (!newsContainer) return;

    const fallbackText =
        "25.11.2026 | Заболела\n" +
        "16.11.2026 | Отметила день рождения\n" +
        "02.11.2026 | Собрала информационную модель жилого этажа в nanoCAD BIM Строительство и протестировала вайбкодинг при создании этого сайта.";

    fetch("news.txt")
        .then(function (response) {
            if (!response.ok) throw new Error("Не удалось загрузить news.txt");
            return response.text();
        })
        .then(function (text) {
            if (!text.trim()) throw new Error("Файл пустой");
            displayNewsLines(text, newsContainer);
        })
        .catch(function () {
            // Если сайт открыт двойным кликом (file:///) без локального сервера
            displayNewsLines(fallbackText, newsContainer);
        });
}

function displayNewsLines(rawText, container) {
    container.innerHTML = "";
    const lines = rawText.trim().split("\n");
    lines.forEach(function (line) {
        if (!line.trim()) return;
        const parts = line.split("|");
        const date = parts[0] ? parts[0].trim() : "Новость";
        const content = parts[1] ? parts[1].trim() : line;

        const div = document.createElement("div");
        div.className = "news-item";
        div.innerHTML = '<span class="news-date">' + date + "</span>" + content;
        container.appendChild(div);
    });
}

// 4. Слайд-шоу на странице галереи (5 фотографий)
let currentSlide = 0;
let slideTimer = null;

const slidesData = [
    {
        src: "slide1.jpg",
        caption: "3D-модель жилого дома, выполненная в nanoCAD BIM Строительство",
        fallbackText: "Не найден файл slide1.jpg"
    },
    {
        src: "slide2.jpg",
        caption: "3D-рендер моего рабочего места в программе Blender",
        fallbackText: "Не найден файл slide2.jpg"
    },
    {
        src: "slide3.jpg",
        caption: "Мой кот Барсик — главный инспектор проектов",
        fallbackText: "Не найден файл slide3.jpg"
    },
    {
        src: "slide4.jpg",
        caption: "Пушистый кот Туча отдыхает после проверки чертежей",
        fallbackText: "Не найден файл slide4.jpg"
    },
    {
        src: "slide6.jpg",
        caption: "Проектирование и эргономика жилого дома в игре The Sims 4",
        fallbackText: "Не найден файл slide6.jpg"
    }
];

function initSlideshow() {
    const imgEl = document.getElementById("slide-img");
    if (!imgEl) return;

    showSlide(0);
    slideTimer = setInterval(function () {
        changeSlide(1);
    }, 4000);
}

function showSlide(index) {
    const imgEl = document.getElementById("slide-img");
    const capEl = document.getElementById("slide-caption");
    const fallbackEl = document.getElementById("slide-fallback");
    if (!imgEl) return;

    if (index >= slidesData.length) currentSlide = 0;
    else if (index < 0) currentSlide = slidesData.length - 1;
    else currentSlide = index;

    const item = slidesData[currentSlide];
    imgEl.style.display = "block";
    fallbackEl.style.display = "none";
    imgEl.src = item.src;
    capEl.textContent = (currentSlide + 1) + " / " + slidesData.length + " — " + item.caption;

    imgEl.onerror = function () {
        imgEl.style.display = "none";
        fallbackEl.style.display = "block";
        fallbackEl.textContent = item.fallbackText;
    };
}

function changeSlide(step) {
    showSlide(currentSlide + step);
}

function toggleAutoSlide(btn) {
    if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
        btn.textContent = "Включить автопрокрутку";
    } else {
        slideTimer = setInterval(function () {
            changeSlide(1);
        }, 4000);
        btn.textContent = "Пауза";
    }
}

// 5. Проверка формы и сохранение обращений в файл (Задание повышенной сложности)
function handleFeedbackSubmit(event) {
    event.preventDefault();

    const form = document.forms["feedbackForm"];
    const name = form.userName.value.trim();
    const email = form.userEmail.value.trim();
    const topic = form.topic.value;
    const message = form.message.value.trim();

    if (name.length < 2) {
        alert("Пожалуйста, введите ваше имя (минимум 2 символа)!");
        form.userName.focus();
        return false;
    }

    if (email === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        alert("Введите корректный электронный адрес (с символом @ и точкой)!");
        form.userEmail.focus();
        return false;
    }

    if (message.length < 10) {
        alert("Текст обращения должен содержать не менее 10 символов!");
        form.message.focus();
        return false;
    }

    const now = new Date().toLocaleString("ru-RU");
    const recordText =
        "Дата: " + now + "\n" +
        "Отправитель: " + name + " (" + email + ")\n" +
        "Тема: " + topic + "\n" +
        "Сообщение: " + message + "\n" +
        "----------------------------------------\n";

    let history = localStorage.getItem("yulia_appeals") || "";
    history += recordText;
    localStorage.setItem("yulia_appeals", history);

    downloadAppealsFile(history);

    renderSavedAppeals();
    alert("Спасибо, " + name + "! Ваше обращение проверено и сохранено в файл appeals.txt.");
    form.reset();
    return false;
}

function downloadAppealsFile(content) {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "appeals.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function renderSavedAppeals() {
    const box = document.getElementById("saved-appeals-box");
    if (!box) return;

    const history = localStorage.getItem("yulia_appeals");
    if (!history) {
        box.innerHTML = "<p>Пока нет сохранённых обращений.</p>";
        return;
    }

    box.innerHTML = "<pre style='white-space: pre-wrap; font-family: inherit; font-size: 13px;'>" + history + "</pre>";
}
