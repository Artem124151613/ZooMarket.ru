// Переключение между вкладками
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Убираем активный класс у всех ссылок
        document.querySelectorAll('.nav-link').forEach(item => {
            item.classList.remove('active');
        });
        
        // Добавляем активный класс к текущей ссылке
        this.classList.add('active');
        
        // Скрываем все секции
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Показываем нужную секцию
        const targetId = this.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
        
        // Прокрутка к началу секции
        document.getElementById(targetId).scrollIntoView({behavior: 'smooth'});
    });
});

// Данные продуктов
const products = [
    {
        id: 1,
        name: "Корм для кошек Premium",
        category: "Кошки",
        price: 1200,
        image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        description: "Сбалансированный корм для взрослых кошек"
    },
    {
        id: 2,
        name: "Корм для собак Energy",
        category: "Собаки",
        price: 1800,
        image: "https://i.okcdn.ru/i?r=CICTQJv1RQZIqEhgaodSTBIBMCxAxpEaBUnF3H6zft6KSoOSj_2nO8gHZyqoXF1acS5efn4gqt7eu3EEc8w8AyvrPBh9uXVG9K7LUywCZgbIAGjOZiwhzwQq8GPJYfs48q2iQh_Ai33YIbeOd_mdUHzXSA1N0uWw5o_By5Tf8z_Ay0FKtnaiI_H4yMGTKNR6jaoeXtsAAAAp",
        description: "Высокоэнергетический корм для активных собак"
    },
    {
        id: 3,
        name: "Корм для грызунов Veggie",
        category: "Грызуны",
        price: 600,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Octodon_degus_-Heidelberg_Zoo%2C_Germany-8a.jpg/960px-Octodon_degus_-Heidelberg_Zoo%2C_Germany-8a.jpg",
        description: "Натуральный корм на основе овощей и злаков"
    },
    {
        id: 4,
        name: "Корм для птиц Tropical",
        category: "Птицы",
        price: 450,
        image: "https://avatars.mds.yandex.net/i?id=fed6c27715662aecfed69fd22e37a8ec_l-5305831-images-thumbs&n=13",
        description: "Смесь семян и фруктов для попугаев и канареек"
    },
    {
        id: 5,
        name: "Корм для кошек Light",
        category: "Кошки",
        price: 1100,
        image: "https://avatars.mds.yandex.net/i?id=a69aa136f5f925959c85f1d432824377_l-5337299-images-thumbs&n=13",
        description: "Диетический корм для кошек с избыточным весом"
    },
    {
        id: 6,
        name: "Корм для собак Puppy",
        category: "Собаки",
        price: 1500,
        image: "https://i.pinimg.com/736x/2c/1c/2a/2c1c2a8bfe0b8136a4ef792892409005.jpg",
        description: "Специальный корм для щенков до 1 года"
    }
];

// Функция отображения продуктов
function displayProducts(productsToShow) {
    const container = document.getElementById('productsContainer');
    container.innerHTML = '';
    
    productsToShow.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        
        col.innerHTML = `
            <div class="card product-card">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="price">${product.price} руб.</span>
                        <button class="btn btn-primary btn-sm">В корзину</button>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
}

// Изначальное отображение всех продуктов
displayProducts(products);

// Сортировка продуктов
document.getElementById('sortSelect').addEventListener('change', function() {
    const sortedProducts = [...products];
    
    if (this.value === 'asc') {
        sortedProducts.sort((a, b) => a.price - b.price);
    } else if (this.value === 'desc') {
        sortedProducts.sort((a, b) => b.price - a.price);
    }
    
    displayProducts(sortedProducts);
});