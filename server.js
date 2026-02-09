// server.js - Backend для DelivAI с исправленной аутентификацией
const express = require('express');
const cors = require('cors');
const auth = require('./auth');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Request logging
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

// In-memory database (в продакшене используйте PostgreSQL/MongoDB)
const database = {
    restaurants: [
        {
            id: 1,
            name: 'Итальянская пиццерия',
            category: 'Итальянская кухня',
            rating: 4.8,
            deliveryTime: '30-40 мин',
            minOrder: 500,
            menu: [
                { id: 101, name: 'Маргарита', price: 890, ingredients: ['томаты', 'моцарелла', 'базилик'], allergens: ['глютен', 'лактоза'], image: '🍕' },
                { id: 102, name: 'Пепперони', price: 1090, ingredients: ['пепперони', 'моцарелла', 'томатный соус'], allergens: ['глютен', 'лактоза'], image: '🍕' },
                { id: 103, name: 'Четыре сыра', price: 1190, ingredients: ['моцарелла', 'горгонзола', 'пармезан', 'дор блю'], allergens: ['глютен', 'лактоза'], image: '🍕' }
            ]
        },
        {
            id: 2,
            name: 'Суши Мастер',
            category: 'Японская кухня',
            rating: 4.9,
            deliveryTime: '40-50 мин',
            minOrder: 800,
            menu: [
                { id: 201, name: 'Филадельфия', price: 590, ingredients: ['лосось', 'сыр филадельфия', 'огурец', 'рис'], allergens: ['рыба', 'лактоза'], image: '🍣' },
                { id: 202, name: 'Калифорния', price: 490, ingredients: ['краб', 'авокадо', 'огурец', 'икра'], allergens: ['морепродукты'], image: '🍣' },
                { id: 203, name: 'Сашими сет', price: 1200, ingredients: ['лосось', 'тунец', 'окунь'], allergens: ['рыба'], image: '🍣' }
            ]
        },
        {
            id: 3,
            name: 'Бургер Кинг',
            category: 'Фастфуд',
            rating: 4.5,
            deliveryTime: '20-30 мин',
            minOrder: 300,
            menu: [
                { id: 301, name: 'Воппер', price: 350, ingredients: ['говядина', 'салат', 'томаты', 'лук', 'соус'], allergens: ['глютен', 'соя'], image: '🍔' },
                { id: 302, name: 'Чикен бургер', price: 290, ingredients: ['курица', 'салат', 'майонез'], allergens: ['глютен', 'яйца'], image: '🍔' }
            ]
        },
        {
            id: 4,
            name: 'Вегетарианский рай',
            category: 'Веганская кухня',
            rating: 4.7,
            deliveryTime: '35-45 мин',
            minOrder: 600,
            menu: [
                { id: 401, name: 'Веган боул', price: 650, ingredients: ['киноа', 'авокадо', 'тофу', 'овощи'], allergens: [], image: '🥗' },
                { id: 402, name: 'Смузи боул', price: 450, ingredients: ['ягоды', 'банан', 'овсянка', 'орехи'], allergens: ['орехи'], image: '🥗' }
            ]
        }
    ],
    groceries: [
        {
            id: 5,
            store: 'Свежий рынок',
            category: 'Фрукты и овощи',
            items: [
                { id: 501, name: 'Яблоки красные', price: 120, unit: 'кг', inStock: true, image: '🍎' },
                { id: 502, name: 'Бананы', price: 80, unit: 'кг', inStock: true, image: '🍌' },
                { id: 503, name: 'Апельсины', price: 150, unit: 'кг', inStock: true, image: '🍊' },
                { id: 504, name: 'Помидоры', price: 200, unit: 'кг', inStock: true, image: '🍅' }
            ]
        },
        {
            id: 6,
            store: 'Молочный дом',
            category: 'Молочные продукты',
            items: [
                { id: 601, name: 'Молоко 3.2%', price: 85, unit: 'л', inStock: true, image: '🥛' },
                { id: 602, name: 'Сыр российский', price: 450, unit: 'кг', inStock: true, image: '🧀' },
                { id: 603, name: 'Йогурт натуральный', price: 65, unit: 'шт', inStock: true, image: '🥛' }
            ]
        }
    ],
    pharmacies: [
        {
            id: 7,
            name: 'Здоровье+',
            openHours: '24/7',
            medicines: [
                { 
                    id: 701, 
                    name: 'Парацетамол 500мг', 
                    price: 45, 
                    prescription: false,
                    symptoms: ['головная боль', 'температура', 'боль в мышцах'],
                    contraindications: ['печёночная недостаточность'],
                    image: '💊'
                },
                { 
                    id: 702, 
                    name: 'Ибупрофен 400мг', 
                    price: 120, 
                    prescription: false,
                    symptoms: ['воспаление', 'боль', 'температура'],
                    contraindications: ['язва желудка', 'астма'],
                    image: '💊'
                },
                { 
                    id: 703, 
                    name: 'Витамин D3', 
                    price: 350, 
                    prescription: false,
                    symptoms: ['усталость', 'слабость костей', 'депрессия'],
                    contraindications: [],
                    image: '🧪'
                },
                { 
                    id: 704, 
                    name: 'Назальный спрей', 
                    price: 180, 
                    prescription: false,
                    symptoms: ['насморк', 'заложенность носа'],
                    contraindications: [],
                    image: '🩹'
                }
            ]
        }
    ],
    orders: []
};

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Register new user
app.post('/api/auth/register', async (req, res) => {
    try {
        const result = await auth.registerUser(req.body);
        res.status(201).json(result);
    } catch (error) {
        console.error('Registration error:', error.message);
        res.status(400).json({ error: error.message });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(`Login attempt for: ${email}`);
        
        const result = await auth.loginUser(email, password);
        console.log(`Login successful for: ${email}, role: ${result.user.role}`);
        
        res.json(result);
    } catch (error) {
        console.error('Login error:', error.message);
        res.status(401).json({ error: error.message });
    }
});

// Get current user
app.get('/api/auth/me', auth.authenticateToken, (req, res) => {
    try {
        const user = auth.getUserById(req.user.id);
        res.json(user);
    } catch (error) {
        console.error('Get user error:', error.message);
        res.status(404).json({ error: error.message });
    }
});

// ============================================
// PUBLIC ROUTES (No authentication required)
// ============================================

// Get all restaurants
app.get('/api/restaurants', (req, res) => {
    res.json(database.restaurants);
});

// Get restaurant by ID
app.get('/api/restaurants/:id', (req, res) => {
    const restaurant = database.restaurants.find(r => r.id === parseInt(req.params.id));
    if (restaurant) {
        res.json(restaurant);
    } else {
        res.status(404).json({ error: 'Ресторан не найден' });
    }
});

// Filter restaurants by allergens and preferences
app.post('/api/restaurants/filter', (req, res) => {
    const { allergens, preferences, maxPrice } = req.body;
    
    let filtered = database.restaurants.map(restaurant => {
        const filteredMenu = restaurant.menu.filter(item => {
            if (allergens && allergens.length > 0) {
                const hasAllergen = allergens.some(a => item.allergens.includes(a));
                if (hasAllergen) return false;
            }
            if (maxPrice && item.price > maxPrice) return false;
            return true;
        });
        
        return {
            ...restaurant,
            menu: filteredMenu,
            matchCount: filteredMenu.length
        };
    }).filter(r => r.matchCount > 0);
    
    res.json(filtered);
});

// Get groceries
app.get('/api/groceries', (req, res) => {
    res.json(database.groceries);
});

// Search groceries for recipe
app.post('/api/groceries/recipe', (req, res) => {
    const { ingredients } = req.body;
    
    const foundItems = [];
    database.groceries.forEach(store => {
        store.items.forEach(item => {
            if (ingredients.some(ing => item.name.toLowerCase().includes(ing.toLowerCase()))) {
                foundItems.push({
                    ...item,
                    store: store.store
                });
            }
        });
    });
    
    res.json(foundItems);
});

// Get pharmacies
app.get('/api/pharmacy', (req, res) => {
    res.json(database.pharmacies);
});

// AI Medicine recommendation by symptoms
app.post('/api/pharmacy/recommend', (req, res) => {
    const { symptoms } = req.body;
    
    const recommendations = [];
    database.pharmacies.forEach(pharmacy => {
        pharmacy.medicines.forEach(medicine => {
            const matchScore = symptoms.filter(s => 
                medicine.symptoms.some(ms => ms.toLowerCase().includes(s.toLowerCase()))
            ).length;
            
            if (matchScore > 0) {
                recommendations.push({
                    ...medicine,
                    pharmacy: pharmacy.name,
                    matchScore,
                    warning: medicine.contraindications.length > 0 
                        ? `Противопоказания: ${medicine.contraindications.join(', ')}` 
                        : null
                });
            }
        });
    });
    
    recommendations.sort((a, b) => b.matchScore - a.matchScore);
    res.json(recommendations);
});

// ============================================
// PROTECTED ROUTES (Authentication required)
// ============================================

// Create order
app.post('/api/orders', auth.authenticateToken, (req, res) => {
    try {
        const order = {
            id: database.orders.length + 1,
            userId: req.user.id,
            ...req.body,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        
        database.orders.push(order);
        res.status(201).json(order);
    } catch (error) {
        console.error('Create order error:', error.message);
        res.status(400).json({ error: error.message });
    }
});

// Get user's orders
app.get('/api/orders/my', auth.authenticateToken, (req, res) => {
    const userOrders = database.orders.filter(o => o.userId === req.user.id);
    res.json(userOrders);
});

// Get order by ID
app.get('/api/orders/:id', auth.authenticateToken, (req, res) => {
    const order = database.orders.find(o => o.id === parseInt(req.params.id));
    
    if (!order) {
        return res.status(404).json({ error: 'Заказ не найден' });
    }
    
    // Check access rights
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Доступ запрещён' });
    }
    
    res.json(order);
});

// ============================================
// AI ASSISTANT
// ============================================

// AI Assistant endpoint
app.post('/api/ai/chat', async (req, res) => {
    try {
        const { message, context } = req.body;
        
        let response = '';
        const lowerMessage = message.toLowerCase();
        
        if (context === 'pharmacy' || lowerMessage.includes('симптом') || lowerMessage.includes('болит') || lowerMessage.includes('температура')) {
            const symptoms = extractSymptoms(message);
            const medicines = await getMedicineRecommendations(symptoms);
            
            response = `По вашим симптомам рекомендую:\n\n${medicines.map(m => 
                `💊 ${m.name} - ${m.price}₸\nПоказания: ${m.symptoms.join(', ')}\n${m.warning || ''}`
            ).join('\n\n')}`;
            
        } else if (context === 'groceries' || lowerMessage.includes('рецепт') || lowerMessage.includes('приготовить') || lowerMessage.includes('продукт')) {
            response = `Предлагаю рецепт! Какие у вас есть продукты или что хотите приготовить?`;
            
        } else if (context === 'restaurants' || lowerMessage.includes('ресторан') || lowerMessage.includes('еда') || lowerMessage.includes('аллергия')) {
            response = `Подберу ресторан под ваши предпочтения! Есть ли у вас:\n- Аллергии?\n- Любимая кухня?\n- Бюджет на заказ?`;
            
        } else {
            response = `Чем могу помочь?\n\n💊 Подобрать лекарства по симптомам\n🛒 Найти продукты для рецепта\n🍽️ Выбрать ресторан с учётом аллергий`;
        }
        
        res.json({ response });
    } catch (error) {
        console.error('AI chat error:', error.message);
        res.status(500).json({ error: 'Ошибка AI-ассистента' });
    }
});

// ============================================
// ADMIN ROUTES
// ============================================

// Get all orders (admin only)
app.get('/api/admin/orders', auth.authenticateToken, auth.requireAdmin, (req, res) => {
    res.json(database.orders);
});

// Approve order (admin only)
app.patch('/api/admin/orders/:id/approve', auth.authenticateToken, auth.requireAdmin, (req, res) => {
    const order = database.orders.find(o => o.id === parseInt(req.params.id));
    
    if (!order) {
        return res.status(404).json({ error: 'Заказ не найден' });
    }
    
    order.status = 'approved';
    order.approvedAt = new Date().toISOString();
    order.approvedBy = req.user.id;
    
    res.json(order);
});

// Reject order (admin only)
app.patch('/api/admin/orders/:id/reject', auth.authenticateToken, auth.requireAdmin, (req, res) => {
    const order = database.orders.find(o => o.id === parseInt(req.params.id));
    
    if (!order) {
        return res.status(404).json({ error: 'Заказ не найден' });
    }
    
    order.status = 'rejected';
    order.rejectedAt = new Date().toISOString();
    order.rejectedBy = req.user.id;
    order.rejectionReason = req.body.reason || '';
    
    res.json(order);
});

// Add restaurant (admin only)
app.post('/api/admin/restaurants', auth.authenticateToken, auth.requireAdmin, (req, res) => {
    const newRestaurant = {
        id: database.restaurants.length + 1,
        ...req.body,
        menu: req.body.menu || []
    };
    
    database.restaurants.push(newRestaurant);
    res.status(201).json(newRestaurant);
});

// Add grocery item (admin only)
app.post('/api/admin/groceries/:storeId/items', auth.authenticateToken, auth.requireAdmin, (req, res) => {
    const store = database.groceries.find(g => g.id === parseInt(req.params.storeId));
    
    if (!store) {
        return res.status(404).json({ error: 'Магазин не найден' });
    }
    
    const newItem = {
        id: Date.now(),
        ...req.body
    };
    
    store.items.push(newItem);
    res.status(201).json(newItem);
});

// Add medicine (admin only)
app.post('/api/admin/pharmacy/:pharmacyId/medicines', auth.authenticateToken, auth.requireAdmin, (req, res) => {
    const pharmacy = database.pharmacies.find(p => p.id === parseInt(req.params.pharmacyId));
    
    if (!pharmacy) {
        return res.status(404).json({ error: 'Аптека не найдена' });
    }
    
    const newMedicine = {
        id: Date.now(),
        ...req.body
    };
    
    pharmacy.medicines.push(newMedicine);
    res.status(201).json(newMedicine);
});

// Get all users (admin only)
app.get('/api/admin/users', auth.authenticateToken, auth.requireAdmin, (req, res) => {
    res.json(auth.getAllUsers());
});

// ============================================
// HELPER FUNCTIONS
// ============================================

function extractSymptoms(message) {
    const symptomsDict = {
        'голова': 'головная боль',
        'температура': 'температура',
        'кашель': 'кашель',
        'насморк': 'насморк',
        'горло': 'боль в горле',
        'живот': 'боль в животе',
        'усталость': 'усталость'
    };
    
    const symptoms = [];
    Object.keys(symptomsDict).forEach(key => {
        if (message.toLowerCase().includes(key)) {
            symptoms.push(symptomsDict[key]);
        }
    });
    
    return symptoms.length > 0 ? symptoms : ['общее недомогание'];
}

async function getMedicineRecommendations(symptoms) {
    const recommendations = [];
    database.pharmacies.forEach(pharmacy => {
        pharmacy.medicines.forEach(medicine => {
            const matches = symptoms.filter(s => 
                medicine.symptoms.some(ms => ms.includes(s))
            );
            if (matches.length > 0) {
                recommendations.push({
                    ...medicine,
                    pharmacy: pharmacy.name
                });
            }
        });
    });
    return recommendations;
}

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// Start server
app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log(`🚀 DelivAI Server running on http://localhost:${PORT}`);
    console.log('='.repeat(50));
    console.log(`📦 Database initialized:`);
    console.log(`   - ${database.restaurants.length} restaurants`);
    console.log(`   - ${database.groceries.length} grocery stores`);
    console.log(`   - ${database.pharmacies.length} pharmacies`);
    console.log('='.repeat(50));
    console.log(`🔐 Login credentials:`);
    console.log(`   Admin: admin@delivai.com / admin123`);
    console.log(`   User:  user@delivai.com / admin123`);
    console.log('='.repeat(50));
});

module.exports = app;