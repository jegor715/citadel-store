// 1. Исходные данные: список товаров
// NOTE: "Скруты" — это валюта из вселенной Рика и Морти (Schmeckles)
const products = [
    { id: 1, name: "Портальная Пушка", price: 1500, image: "portal-gun.jpg" },
    { id: 2, name: "Сычуаньский Соус (копия)", price: 50, image: "szechuan-sauce.jpg" },
    { id: 3, name: "Костюм Мистера Мисикса", price: 800, image: "mr-meeseeks.jpg" },
    { id: 4, name: "Плюмбус (очищенный)", price: 250, image: "plumbus.jpg" },
    { id: 5, name: "Снагглз (в ошейнике)", price: 1200, image: "snuffles.jpg" },
];

// Переменная для хранения корзины: объект, где ключ - ID товара, значение - количество
let cart = {}; 

// Получаем элементы HTML, с которыми будем работать
const productCatalog = document.getElementById('product-catalog');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout-button');

// 2. Функция для отображения каталога товаров
function renderProducts() {
    productCatalog.innerHTML = '<h2>🛸 Каталог Товаров 👽</h2>'; // Очищаем и добавляем заголовок
    
    products.forEach(product => {
        // Создаем HTML-разметку для одной карточки товара
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="images/${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='images/placeholder.jpg';"> 
            <h3>${product.name}</h3>
            <p class="price">${product.price} Скрутов</p>
            <button data-id="${product.id}" class="add-to-cart-btn">Купить</button>
        `;
        
        // Добавляем карточку в каталог
        productCatalog.appendChild(productCard);
    });
    
    // Добавляем обработчик события для всех кнопок "Купить"
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
}

// 3. Функция, которая срабатывает при нажатии "Купить"
function handleAddToCart(event) {
    const productId = event.target.dataset.id; // Получаем ID товара из кнопки
    
    // Преобразуем ID в число
    const id = parseInt(productId); 
    
    // Добавляем или увеличиваем количество товара в корзине
    if (cart[id]) {
        cart[id]++;
    } else {
        cart[id] = 1;
    }
    
    // Обновляем отображение корзины
    renderCart(); 
}

// 4. Функция для обновления отображения корзины
function renderCart() {
    cartItemsContainer.innerHTML = ''; // Очищаем список товаров в корзине
    let total = 0;

    // Получаем массив ID товаров, которые есть в корзине
    const cartProductIds = Object.keys(cart).map(id => parseInt(id)); 

    if (cartProductIds.length === 0) {
        cartItemsContainer.innerHTML = '<p>Ваша корзина пуста...</p>';
        cartTotalElement.textContent = '0';
        return;
    }

    cartProductIds.forEach(id => {
        const product = products.find(p => p.id === id); // Находим полную информацию о товаре
        const quantity = cart[id];
        const itemTotal = product.price * quantity;
        total += itemTotal;

        // Создаем элемент списка для корзины
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <span class="item-name">${product.name}</span>
            <span class="item-quantity">${quantity} шт.</span>
            <span class="item-price">${itemTotal} С.</span>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Обновляем итоговую сумму
    cartTotalElement.textContent = total;
}

// 5. Обработчик для кнопки "Оформить Заказ"
checkoutButton.addEventListener('click', () => {
    // В реальном магазине здесь была бы отправка данных на сервер
    if (Object.keys(cart).length > 0) {
        alert(`🎉 Спасибо за заказ на сумму ${cartTotalElement.textContent} Скрутов! Мы отправим его через ближайший портал.`);
        // Очищаем корзину после "заказа"
        cart = {};
        renderCart();
    } else {
        alert('Корзина пуста. Нужно купить что-то межгалактически крутое!');
    }
});

// Запускаем отображение каталога при загрузке страницы
renderProducts(); 
renderCart(); // Также инициализируем отображение пустой корзины


