// api-examples.js - Примеры использования API

// ============================================
// 1. РЕСТОРАНЫ
// ============================================

// Получить все рестораны
async function getAllRestaurants() {
    const response = await fetch('http://localhost:3000/api/restaurants');
    const restaurants = await response.json();
    console.log('Все рестораны:', restaurants);
    return restaurants;
}

// Получить ресторан по ID
async function getRestaurantById(id) {
    const response = await fetch(`http://localhost:3000/api/restaurants/${id}`);
    const restaurant = await response.json();
    console.log('Ресторан:', restaurant);
    return restaurant;
}

// Фильтр ресторанов по аллергенам и цене
async function filterRestaurants() {
    const response = await fetch('http://localhost:3000/api/restaurants/filter', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            allergens: ['глютен', 'лактоза'],
            maxPrice: 1000
        })
    });
    const filtered = await response.json();
    console.log('Отфильтрованные рестораны:', filtered);
    return filtered;
}

// ============================================
// 2. ПРОДУКТОВЫЕ МАГАЗИНЫ
// ============================================

// Получить все магазины
async function getAllGroceries() {
    const response = await fetch('http://localhost:3000/api/groceries');
    const groceries = await response.json();
    console.log('Все магазины:', groceries);
    return groceries;
}

// Найти продукты для рецепта
async function findRecipeIngredients() {
    const response = await fetch('http://localhost:3000/api/groceries/recipe', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            ingredients: ['яблоки', 'молоко', 'сыр', 'помидоры']
        })
    });
    const items = await response.json();
    console.log('Найденные продукты:', items);
    
    // Подсчёт общей стоимости
    const totalCost = items.reduce((sum, item) => sum + item.price, 0);
    console.log(`Общая стоимость: ${totalCost}₸`);
    
    return items;
}

// ============================================
// 3. АПТЕКИ
// ============================================

// Получить все аптеки
async function getAllPharmacies() {
    const response = await fetch('http://localhost:3000/api/pharmacy');
    const pharmacies = await response.json();
    console.log('Все аптеки:', pharmacies);
    return pharmacies;
}

// Получить рекомендации лекарств по симптомам
async function getMedicineRecommendations() {
    const response = await fetch('http://localhost:3000/api/pharmacy/recommend', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            symptoms: ['головная боль', 'температура', 'усталость']
        })
    });
    const recommendations = await response.json();
    
    console.log('Рекомендуемые лекарства:');
    recommendations.forEach((med, index) => {
        console.log(`${index + 1}. ${med.name} - ${med.price}₸`);
        console.log(`   Аптека: ${med.pharmacy}`);
        console.log(`   Релевантность: ${med.matchScore}/3`);
        if (med.warning) {
            console.log(`   ⚠️ ${med.warning}`);
        }
        console.log('');
    });
    
    return recommendations;
}

// ============================================
// 4. ЗАКАЗЫ
// ============================================

// Создать заказ
async function createOrder() {
    const order = {
        userId: 123,
        type: 'restaurant',
        restaurantId: 1,
        items: [
            { id: 101, quantity: 2, price: 890 },
            { id: 102, quantity: 1, price: 1090 }
        ],
        totalAmount: 2870,
        deliveryAddress: {
            street: 'ул. Пушкина',
            house: '10',
            apartment: '25',
            city: 'Москва'
        },
        deliveryTime: 'asap',
        paymentMethod: 'card'
    };
    
    const response = await fetch('http://localhost:3000/api/orders', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(order)
    });
    
    const createdOrder = await response.json();
    console.log('Заказ создан:', createdOrder);
    return createdOrder;
}

// Получить заказ по ID
async function getOrderById(orderId) {
    const response = await fetch(`http://localhost:3000/api/orders/${orderId}`);
    const order = await response.json();
    console.log('Детали заказа:', order);
    return order;
}

// ============================================
// 5. AI-АССИСТЕНТ
// ============================================

// Чат с AI - Аптека
async function aiPharmacyConsultation() {
    const response = await fetch('http://localhost:3000/api/ai/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            message: 'У меня болит голова и температура 38 градусов',
            context: 'pharmacy'
        })
    });
    
    const result = await response.json();
    console.log('AI Ответ (Аптека):', result.response);
    return result;
}

// Чат с AI - Продукты
async function aiGroceryHelper() {
    const response = await fetch('http://localhost:3000/api/ai/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            message: 'Хочу приготовить пасту карбонара, что нужно купить?',
            context: 'groceries'
        })
    });
    
    const result = await response.json();
    console.log('AI Ответ (Продукты):', result.response);
    return result;
}

// Чат с AI - Рестораны
async function aiRestaurantSelector() {
    const response = await fetch('http://localhost:3000/api/ai/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            message: 'У меня аллергия на глютен и лактозу, какой ресторан подойдёт?',
            context: 'restaurants'
        })
    });
    
    const result = await response.json();
    console.log('AI Ответ (Рестораны):', result.response);
    return result;
}

// ============================================
// 6. КОМПЛЕКСНЫЕ СЦЕНАРИИ
// ============================================

// Сценарий 1: Поиск лекарств и создание заказа
async function scenarioPharmacyOrder() {
    console.log('=== СЦЕНАРИЙ: Заказ в аптеке ===\n');
    
    // 1. Получить рекомендации
    const medicines = await getMedicineRecommendations();
    
    // 2. Выбрать лучшие варианты
    const selected = medicines.slice(0, 2);
    
    // 3. Создать заказ
    const order = {
        userId: 456,
        type: 'pharmacy',
        pharmacyId: 7,
        items: selected.map(m => ({
            id: m.id,
            quantity: 1,
            price: m.price
        })),
        totalAmount: selected.reduce((sum, m) => sum + m.price, 0),
        deliveryAddress: {
            street: 'пр. Ленина',
            house: '5',
            apartment: '12',
            city: 'Москва'
        },
        deliveryTime: 'urgent',
        paymentMethod: 'cash'
    };
    
    const response = await fetch('http://localhost:3000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
    });
    
    const createdOrder = await response.json();
    console.log('\n✅ Заказ в аптеке создан:', createdOrder);
    console.log(`Сумма: ${createdOrder.totalAmount}₸`);
}

// Сценарий 2: Планирование ужина с учётом аллергий
async function scenarioDinnerPlanning() {
    console.log('=== СЦЕНАРИЙ: Планирование ужина ===\n');
    
    // 1. Фильтр ресторанов по аллергенам
    const restaurants = await filterRestaurants();
    
    console.log(`Найдено ${restaurants.length} подходящих ресторанов`);
    
    // 2. Консультация с AI
    await aiRestaurantSelector();
    
    // 3. Выбор блюда и заказ
    if (restaurants.length > 0) {
        const bestRestaurant = restaurants[0];
        const order = {
            userId: 789,
            type: 'restaurant',
            restaurantId: bestRestaurant.id,
            items: bestRestaurant.menu.slice(0, 2).map(item => ({
                id: item.id,
                quantity: 1,
                price: item.price
            })),
            totalAmount: bestRestaurant.menu.slice(0, 2).reduce((sum, item) => sum + item.price, 0),
            deliveryAddress: {
                street: 'ул. Советская',
                house: '88',
                apartment: '45',
                city: 'Москва'
            },
            deliveryTime: '19:00',
            paymentMethod: 'card'
        };
        
        const response = await fetch('http://localhost:3000/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
        });
        
        const createdOrder = await response.json();
        console.log('\n✅ Заказ ужина создан:', createdOrder);
    }
}

// Сценарий 3: Покупка продуктов для рецепта
async function scenarioRecipeShopping() {
    console.log('=== СЦЕНАРИЙ: Покупка продуктов для рецепта ===\n');
    
    // 1. Консультация с AI
    await aiGroceryHelper();
    
    // 2. Поиск продуктов
    const items = await findRecipeIngredients();
    
    // 3. Создание заказа
    const order = {
        userId: 321,
        type: 'groceries',
        storeId: 5,
        items: items.map(item => ({
            id: item.id,
            quantity: 1,
            price: item.price
        })),
        totalAmount: items.reduce((sum, item) => sum + item.price, 0),
        deliveryAddress: {
            street: 'ул. Мира',
            house: '33',
            apartment: '8',
            city: 'Москва'
        },
        deliveryTime: 'today',
        paymentMethod: 'card'
    };
    
    const response = await fetch('http://localhost:3000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
    });
    
    const createdOrder = await response.json();
    console.log('\n✅ Заказ продуктов создан:', createdOrder);
}

// ============================================
// ЗАПУСК ПРИМЕРОВ
// ============================================

async function runAllExamples() {
    console.log('🚀 Запуск примеров API DelivAI\n');
    console.log('='.repeat(50) + '\n');
    
    try {
        // Базовые примеры
        await getAllRestaurants();
        await getAllGroceries();
        await getAllPharmacies();
        
        console.log('\n' + '='.repeat(50) + '\n');
        
        // Комплексные сценарии
        await scenarioPharmacyOrder();
        console.log('\n' + '='.repeat(50) + '\n');
        
        await scenarioDinnerPlanning();
        console.log('\n' + '='.repeat(50) + '\n');
        
        await scenarioRecipeShopping();
        
        console.log('\n✅ Все примеры выполнены успешно!');
        
    } catch (error) {
        console.error('❌ Ошибка:', error.message);
    }
}

// Экспорт функций для использования
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getAllRestaurants,
        getRestaurantById,
        filterRestaurants,
        getAllGroceries,
        findRecipeIngredients,
        getAllPharmacies,
        getMedicineRecommendations,
        createOrder,
        getOrderById,
        aiPharmacyConsultation,
        aiGroceryHelper,
        aiRestaurantSelector,
        scenarioPharmacyOrder,
        scenarioDinnerPlanning,
        scenarioRecipeShopping,
        runAllExamples
    };
}

// Запуск при прямом вызове файла
// Используйте: node api-examples.js
// runAllExamples();