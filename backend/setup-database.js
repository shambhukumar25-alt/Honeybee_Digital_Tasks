// ============================================
// DATABASE SETUP SCRIPT
// ============================================

const mysql = require('mysql2/promise');

async function setupDatabase() {
    try {
        // First, connect to MySQL without specifying database
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '', // Update if you have a password
            multipleStatements: true
        });

        console.log('✓ Connected to MySQL');

        // Create database and table
        const sql = `
            CREATE DATABASE IF NOT EXISTS internship_db;
            USE internship_db;
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                full_name VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                phone VARCHAR(20) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            );
            CREATE INDEX idx_email ON users(email);
        `;

        await connection.query(sql);

        console.log('✓ Database created successfully');
        console.log('✓ Table "users" created successfully');
        console.log('\n✅ Database setup complete!');
        console.log('You can now submit the registration form.\n');

        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error('❌ Database setup error:');
        console.error(error.message);
        console.error('\n⚠️  Make sure:');
        console.error('1. MySQL is running');
        console.error('2. You can access MySQL with user "root" and no password');
        console.error('3. If you have a MySQL password, edit setup-database.js line 14 and add: password: "your_password"');
        process.exit(1);
    }
}

setupDatabase();
