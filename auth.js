// auth.js - Fixed Authentication System
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'delivai_secret_key_change_in_production';
const JWT_EXPIRES_IN = '7d';

// In-memory user storage (in production use a database)
// Pre-hashed passwords for admin123
const users = [];

// Initialize default users with properly hashed passwords
async function initializeDefaultUsers() {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    users.push({
        id: 1,
        email: 'admin@delivai.com',
        password: hashedPassword,
        role: 'admin',
        name: 'Admin User',
        createdAt: new Date().toISOString()
    });
    
    users.push({
        id: 2,
        email: 'user@delivai.com',
        password: hashedPassword,
        role: 'user',
        name: 'Test User',
        phone: '+7 999 123 45 67',
        createdAt: new Date().toISOString()
    });
    
    console.log('✅ Default users initialized');
}

// Initialize users immediately
initializeDefaultUsers();

// Generate JWT token
function generateToken(user) {
    return jwt.sign(
        { 
            id: user.id, 
            email: user.email, 
            role: user.role 
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );
}

// Register new user
async function registerUser(userData) {
    // Check if email already exists
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
        throw new Error('Пользователь с таким email уже существует');
    }

    // Validate required fields
    if (!userData.email || !userData.password) {
        throw new Error('Email и пароль обязательны');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // Create new user
    const newUser = {
        id: users.length + 1,
        email: userData.email,
        password: hashedPassword,
        role: userData.role || 'user',
        name: userData.name || 'User',
        phone: userData.phone || null,
        address: userData.address || null,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Generate token
    const token = generateToken(newUser);

    // Return user data without password
    const { password, ...userWithoutPassword } = newUser;
    
    return {
        user: userWithoutPassword,
        token
    };
}

// Login user
async function loginUser(email, password) {
    // Validate input
    if (!email || !password) {
        throw new Error('Email и пароль обязательны');
    }

    // Find user by email
    const user = users.find(u => u.email === email);
    if (!user) {
        throw new Error('Неверный email или пароль');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error('Неверный email или пароль');
    }

    // Generate token
    const token = generateToken(user);

    // Return user data without password
    const { password: _, ...userWithoutPassword } = user;

    return {
        user: userWithoutPassword,
        token
    };
}

// Verify JWT token
function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        throw new Error('Недействительный токен');
    }
}

// Middleware: Authenticate token
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ error: 'Требуется авторизация' });
    }

    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ error: 'Недействительный токен' });
    }
}

// Middleware: Require admin role
function requireAdmin(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ error: 'Требуется авторизация' });
    }
    
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Доступ запрещён. Требуются права администратора' });
    }
    
    next();
}

// Get user by ID
function getUserById(id) {
    const user = users.find(u => u.id === id);
    if (!user) {
        throw new Error('Пользователь не найден');
    }
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
}

// Get all users (admin only)
function getAllUsers() {
    return users.map(({ password, ...userWithoutPassword }) => userWithoutPassword);
}

// Update user
async function updateUser(id, updates) {
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
        throw new Error('Пользователь не найден');
    }

    // If password is being updated, hash it
    if (updates.password) {
        updates.password = await bcrypt.hash(updates.password, 10);
    }

    // Update user
    users[userIndex] = {
        ...users[userIndex],
        ...updates,
        updatedAt: new Date().toISOString()
    };

    const { password, ...userWithoutPassword } = users[userIndex];
    return userWithoutPassword;
}

// Delete user
function deleteUser(id) {
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
        throw new Error('Пользователь не найден');
    }

    users.splice(userIndex, 1);
    return { success: true, message: 'Пользователь удалён' };
}

module.exports = {
    registerUser,
    loginUser,
    verifyToken,
    authenticateToken,
    requireAdmin,
    getUserById,
    getAllUsers,
    updateUser,
    deleteUser,
    users // Export for access from other modules
};