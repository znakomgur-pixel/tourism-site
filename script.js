// toursData - имитация базы данных туров
const toursData = [
    {
        id: 1,
        title: "Путешествие по Золотому кольцу",
        type: "russia",
        category: "weekend",
        price: 25000,
        image: "https://images.unsplash.com/photo-1543722538-5e481c9f7a91?w=300&h=200&fit=crop",
        description: "Увлекательное путешествие по древним городам России"
    },
    {
        id: 2,
        title: "Отдых в Сочи",
        type: "russia",
        category: "month",
        price: 45000,
        image: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=300&h=200&fit=crop",
        description: "Лучшие пляжи и горы на черноморском побережье"
    },
    {
        id: 3,
        title: "Тур по Таиланду",
        type: "asia",
        category: "month",
        price: 85000,
        image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=300&h=200&fit=crop",
        description: "Экзотические пляжи и древние храмы"
    },
    {
        id: 4,
        title: "Выходные в Питере",
        type: "russia",
        category: "weekend",
        price: 18000,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop",
        description: "Культурная столица России в двухдневном туре"
    },
    {
        id: 5,
        title: "Париж - город любви",
        type: "europe",
        category: "month",
        price: 95000,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&h=200&fit=crop",
        description: "Романтическое путешествие в сердце Франции"
    },
    {
        id: 6,
        title: "Горящий тур в Италию",
        type: "europe",
        category: "weekend",
        price: 55000,
        image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=300&h=200&fit=crop",
        description: "Выходные в Риме и Флоренции"
    },
    {
        id: 7,
        title: "Бали - остров богов",
        type: "asia",
        category: "month",
        price: 120000,
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=300&h=200&fit=crop",
        description: "Индонезийский рай для отдыха и духовных практик"
    },
    {
        id: 8,
        title: "Экскурсия в Камчатку",
        type: "russia",
        category: "weekend",
        price: 75000,
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
        description: "Дикая природа и вулканы Дальнего Востока"
    }
];

// Функция для отображения туров с фильтрацией
function renderTours(filterType = 'all', categoryFilter = 'all', searchQuery = '') {
    const toursContainer = document.querySelector('.tours-grid');
    toursContainer.innerHTML = ''; // Очищаем контейнер

    // Фильтрация туров
    let filteredTours = toursData;

    if (filterType !== 'all') {
        filteredTours = filteredTours.filter(tour => tour.type === filterType);
    }

    if (categoryFilter !== 'all') {
        if (categoryFilter === 'ideas') {
            // "Идеи для отпуска" могут включать все, что не "weekend" и не "month"
            // В данном случае, просто покажем все, т.к. нет такой категории
        } else if (categoryFilter === 'hotels' || categoryFilter === 'cities' || categoryFilter === 'countries') {
            // Для этих категорий покажем все туры, т.к. у нас нет такой фильтрации
        } else {
            filteredTours = filteredTours.filter(tour => tour.category === categoryFilter);
        }
    }

    // Поиск по названию и описанию
    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        filteredTours = filteredTours.filter(tour => 
            tour.title.toLowerCase().includes(query) || 
            tour.description.toLowerCase().includes(query)
        );
    }

    // Отображение отфильтрованных туров
    filteredTours.forEach(tour => {
        const tourCard = document.createElement('div');
        tourCard.className = 'tour-card';
        tourCard.innerHTML = `
            <img src="${tour.image}" alt="${tour.title}">
            <div class="tour-card-content">
                <h3>${tour.title}</h3>
                <p>${tour.description}</p>
                <div class="price">${tour.price.toLocaleString()} ₽</div>
            </div>
        `;
        toursContainer.appendChild(tourCard);
    });
}

// Функция для переключения страниц (SPA навигация)
function switchPage(targetPageId) {
    // Скрываем все страницы
    const allPages = document.querySelectorAll('.page-section');
    allPages.forEach(page => {
        page.classList.remove('active-page');
    });

    // Показываем выбранную страницу
    const targetPage = document.getElementById(targetPageId);
    if (targetPage) {
        targetPage.classList.add('active-page');
    }

    // Обновляем активные вкладки/ссылки
    const allTabButtons = document.querySelectorAll('[data-target]');
    allTabButtons.forEach(button => {
        button.classList.remove('active');
        if (button.getAttribute('data-target') === targetPageId) {
            button.classList.add('active');
        }
    });
}

// Функция для переключения кабинетных секций
function switchCabinet(sectionId) {
    // Скрываем все основные страницы
    const allPages = document.querySelectorAll('.page-section');
    allPages.forEach(page => {
        page.classList.remove('active-page');
    });

    // Скрываем все кабинетные секции
    hideAllCabinetSections();

    // Показываем выбранную кабинетную секцию
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Функция для скрытия всех кабинетных секций
function hideAllCabinetSections() {
    const allCabinetSections = document.querySelectorAll('.cabinet-section');
    allCabinetSections.forEach(section => {
        section.classList.remove('active');
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Отображаем туры по умолчанию (фильтр "month" для вкладки "Новинки")
    renderTours('all', 'month');

    // Обработчики для навигации
    const navButtons = document.querySelectorAll('[data-target]');
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPageId = this.getAttribute('data-target');
            const categoryFilter = this.getAttribute('data-category-filter');
            
            // При клике на "Главная" скрываем кабинетные секции
            hideAllCabinetSections();
            
            // Переключаем страницу
            switchPage(targetPageId);

            // Если это страница туров, применяем фильтр
            if (targetPageId === 'page-tours' && categoryFilter) {
                renderTours('all', categoryFilter);
            }
        });
    });

    // Обработчики для кнопок кабинета (4 верхние иконки)
    const cabinetButtons = document.querySelectorAll('[data-cabinet]');
    cabinetButtons.forEach(button => {
        button.addEventListener('click', function() {
            const cabinetId = 'cabinet-' + this.getAttribute('data-cabinet');
            switchCabinet(cabinetId);
        });
    });

    // Обработчик для кнопки поиска
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchInput = document.querySelector('.search-box input');
            if (searchInput) {
                const searchQuery = searchInput.value;
                // Переключаем на страницу туров и применяем поиск
                switchPage('page-tours');
                renderTours('all', 'all', searchQuery);
            }
        });
    }

    // Обработчик для поиска
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchQuery = this.value;
            // Определяем текущие фильтры
            const activeTab = document.querySelector('.tab-btn.active');
            const currentCategory = activeTab ? activeTab.getAttribute('data-category-filter') || 'all' : 'all';
            const typeFilter = document.getElementById('type-filter') ? document.getElementById('type-filter').value : 'all';
            
            // Применяем поиск с текущими фильтрами
            renderTours(typeFilter, currentCategory, searchQuery);
        });
    }

    // Обработчик для выпадающего списка "Направления"
    const typeFilterSelect = document.getElementById('type-filter');
    if (typeFilterSelect) {
        typeFilterSelect.addEventListener('change', function() {
            const selectedType = this.value;
            // Определяем текущий фильтр категории из активной вкладки
            const activeTab = document.querySelector('.tab-btn.active');
            const currentCategory = activeTab ? activeTab.getAttribute('data-category-filter') || 'all' : 'all';
            // Определяем текущий поисковый запрос
            const searchQuery = searchInput ? searchInput.value : '';
            
            renderTours(selectedType, currentCategory, searchQuery);
        });
    }

    // Обработчики для вкладок "Новинки" и "На выходные"
    const tabButtons = document.querySelectorAll('.tab-btn[data-category-filter]');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Убираем активный класс у всех вкладок
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Добавляем активный класс текущей вкладке
            this.classList.add('active');

            // Получаем фильтры
            const categoryFilter = this.getAttribute('data-category-filter');
            const typeFilter = typeFilterSelect ? typeFilterSelect.value : 'all';
            const searchQuery = searchInput ? searchInput.value : '';

            // Переключаем на страницу туров и применяем фильтр
            switchPage('page-tours');
            renderTours(typeFilter, categoryFilter, searchQuery);
        });
    });

    // Обработчики для карточек категорий
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            switchPage('page-tours');
            renderTours('all', category);
        });
    });
});