// ============================================
// BACKEND SERVER FOR REGISTRATION (MySQL)
// ============================================

const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL Connection Setup
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'internship_db'   
});

db.connect((err) => {
    if (err) {
        console.error('✗ MySQL Connection Error:', err.message);
        process.exit(1);
    }
    console.log('✓ MySQL Connected!');
});

// ============================================
// ROUTES
// ============================================

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Backend server is running on SQLite!' });
});

// Registration Route (MySQL version)
app.post('/api/register', (req, res) => {
    const { fullName, email, password, phone } = req.body;

    console.log('\n=== REGISTRATION REQUEST ===');
    console.log('📥 Received Data:');
    console.log('   Name:', fullName);
    console.log('   Email:', email);
    console.log('   Phone:', phone);

    // Validation on backend
    if (!fullName || !email || !password || !phone) {
        console.log('❌ Validation Failed: Missing fields');
        return res.status(400).json({ 
            success: false, 
            message: 'All fields are required' 
        });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        console.log('❌ Validation Failed: Invalid email format');
        return res.status(400).json({ 
            success: false, 
            message: 'Invalid email format' 
        });
    }

    // Password length validation
    if (password.length < 6) {
        console.log('❌ Validation Failed: Password too short');
        return res.status(400).json({ 
            success: false, 
            message: 'Password must be at least 6 characters' 
        });
    }

    // Phone validation
    const phoneRegex = /^\d+$/;
    if (!phoneRegex.test(phone) || phone.length < 10) {
        console.log('❌ Validation Failed: Invalid phone number');
        return res.status(400).json({ 
            success: false, 
            message: 'Invalid phone number (must be digits, minimum 10 digits)' 
        });
    }

    // Check if email already exists in database
    console.log('🔍 Checking if email exists in database...');
    db.query('SELECT * FROM users WHERE email = ?', [email], (err, result) => {
        if (err) {
            console.log('❌ Database Error:', err.message);
            return res.status(500).json({ 
                success: false, 
                message: 'Server error',
                error: err.message
            });
        }

        if (result.length > 0) {
            console.log('⛔ Email already registered:', email);
            return res.status(400).json({ 
                success: false, 
                message: 'Email already registered - Dubara registration nahi ho sakta!' 
            });
        }

        console.log('✅ Email is unique - Proceeding with registration');

        // Hash password with bcrypt
        const hashedPassword = bcrypt.hashSync(password, 10);

        // Insert user into database
        const sql = 'INSERT INTO users (full_name, email, password, phone) VALUES (?, ?, ?, ?)';
        db.query(sql, [fullName, email, hashedPassword, phone], (err, result) => {
            if (err) {
                console.log('❌ Insert Error:', err.message);
                return res.status(500).json({ 
                    success: false, 
                    message: 'Error during registration',
                    error: err.message
                });
            }
            console.log('✨ Registration Successful!');
            console.log('   User ID:', result.insertId);
            console.log('   Email:', email);
            console.log('=== END REGISTRATION ===\n');
            
            res.status(201).json({ 
                success: true, 
                message: 'Data MySQL mein save ho gaya! ✅',
                userId: result.insertId
            });
        });
    });
});

// Get all registered users (for verification)
app.get('/api/users', (req, res) => {
    const sql = 'SELECT id, full_name, email, phone, created_at FROM users ORDER BY created_at DESC';
    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ 
                success: false, 
                message: 'Error fetching users',
                error: err.message
            });
        }
        res.json({ 
            success: true, 
            totalUsers: result.length,
            users: result
        });
    });
});

// ============================================
// SERVER START
// ============================================

app.listen(PORT, () => {
    console.log(`✓ Backend server is running on http://localhost:${PORT}`);
    console.log('✓ MySQL database: internship_db');
    console.log('✓ Registration system ready!');
});
