# Web Developer Internship Assignment

A complete web development project showcasing 4 key features: Portfolio, To-Do List, User Registration, and Dynamic Color Changer.

## 📁 Project Structure

```
.
├── index-home.html          ✓ Home page with navigation
├── portfolio.html           ✓ Portfolio section
├── todo.html               ✓ To-do list app
├── register.html           ✓ User registration form
├── color-changer.html      ✓ Color changer app
├── style.css               ✓ Combined stylesheet (all pages)
├── script.js               ✓ Combined JavaScript (all pages)
└── backend/
    ├── package.json        ✓ Node.js dependencies
    ├── server.js           ✓ Express backend server
    └── DATABASE_SETUP.sql  ✓ MySQL database setup
```

## 🎯 Features

### Task 1: Responsive Portfolio Section ✓
- Circular profile image with hover effect
- Name and bio section
- Skills grid with 6 technical skills
- Responsive design (desktop, tablet, mobile)
- Contact button with confirmation message

### Task 2: To-Do List App (Vanilla JS) ✓
- Add tasks with Enter key or button
- Mark tasks as completed
- Delete tasks
- Show task count
- Auto-save to localStorage

### Task 3: User Registration & Validation ✓
- **Frontend Validation:**
  - Required fields check
  - Email format validation
  - Password minimum 6 characters
  - Phone number validation (digits only, min 10)

- **Backend Features:**
  - Input validation on server
  - Password hashing with bcrypt
  - MySQL database storage
  - Email uniqueness check

### Task 4: Dynamic Color Changer ✓
- Random background color generation
- Display hex color code
- Color history tracking
- Click history to reuse colors
- Persistent storage with localStorage

## 🚀 Setup Instructions

### Frontend Only (No Backend)

1. **Open in Browser:**
   ```bash
   # Simply open any HTML file in your browser
   # Or use a local server:
   python -m http.server 8000
   # OR
   npx http-server
   ```

2. **Files loaded correctly:**
   - ✓ style.css - All styling for all pages
   - ✓ script.js - All functionality for all pages

### Full Setup (With Backend)

#### Step 1: Install Node.js
Download from https://nodejs.org/

#### Step 2: Install MySQL
Download from https://www.mysql.com/downloads/

#### Step 3: Setup Database
```bash
# Open MySQL Command Line Client
mysql -u root -p

# Paste contents of backend/DATABASE_SETUP.sql
# Or run:
mysql -u root -p internship_assignment < backend/DATABASE_SETUP.sql
```

#### Step 4: Install Backend Dependencies
```bash
cd backend
npm install
```

#### Step 5: Configure Database Connection
Edit `backend/server.js` and update:
```javascript
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'YOUR_PASSWORD',  // Add your MySQL password
    database: 'internship_assignment',
    // ...
});
```

#### Step 6: Start Backend Server
```bash
cd backend
npm start
```

You should see:
```
✓ Backend server is running on http://localhost:3000
✓ Make sure MySQL is running and database is configured
```

#### Step 7: Open Frontend
Open `index-home.html` in your browser or use:
```bash
# In the main directory
python -m http.server 8000
```

## 📋 CSS File Structure

The `style.css` file contains:
- **General Styles & Variables** - Colors, fonts, spacing
- **Navigation Bar** - Sticky navbar with gradient
- **Footer** - Consistent footer across all pages
- **Home Section** - Welcome page and task grid
- **Portfolio Section** - Profile card, skills grid, contact button
- **To-Do List Section** - Input, task list, task counter
- **Registration Section** - Form fields and validation messages
- **Color Changer Section** - Color display, button, history
- **Responsive Design** - Mobile-first breakpoints (768px, 480px)

## 📜 JavaScript File Structure

The `script.js` file contains:
- **To-Do List Functions** - Add, delete, complete, render, save
- **Portfolio Functions** - Contact button handler
- **Registration Functions** - Form validation, error handling, API submission
- **Color Changer Functions** - Generate colors, set background, history management
- **Page Initialization** - DOMContentLoaded event handlers
- **Utilities** - HTML escaping, nav link highlighting

## 🔗 File Linking

All HTML files correctly link:
```html
<!-- CSS -->
<link rel="stylesheet" href="style.css">

<!-- JavaScript -->
<script src="script.js"></script>
```

## ✅ Validation Rules

### Registration Form

| Field | Rules |
|-------|-------|
| Full Name | Required, non-empty |
| Email | Required, valid email format |
| Password | Required, minimum 6 characters |
| Phone | Required, digits only, minimum 10 digits |

## 💾 Data Storage

- **To-Do Tasks** - Stored in browser `localStorage`
- **Color History** - Stored in browser `localStorage`
- **User Registration** - Stored in MySQL database (backend)

## 🔒 Security Features

- Password hashing with bcrypt (10 salt rounds)
- Email uniqueness validation
- Input sanitization
- XSS prevention (HTML escaping)
- Backend validation on all fields

## 📱 Responsive Breakpoints

- **Desktop** - 1200px and above
- **Tablet** - 768px to 1199px
- **Mobile** - 480px to 767px
- **Small Mobile** - Below 480px

## 🎨 Color Scheme

- **Primary Color** - `#6c5ce7` (Purple)
- **Secondary Color** - `#00b894` (Green)
- **Dark Background** - `#1a1a1a` (Near black)
- **Light Background** - `#f5f5f5` (Off white)

## 📚 Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Security:** bcrypt for password hashing
- **APIs:** REST API with CORS

## 🐛 Troubleshooting

### "Cannot reach backend" error
- Make sure MySQL is running
- Run `npm install` in backend folder
- Check if backend server started successfully
- Verify database is created

### Tasks not saving
- Check if browser allows localStorage
- Try clearing browser cache
- Check browser console for errors

### Styles not loading
- Make sure `style.css` is in the same directory as HTML files
- Check file name spelling (case-sensitive on Linux/Mac)
- Clear browser cache

### Form not submitting
- Check if backend server is running on port 3000
- Verify all validation rules are met
- Check browser console for errors

## 📞 Support

For issues or questions, check:
1. Browser console (F12 → Console tab)
2. Backend console output
3. MySQL error logs
4. File paths and linking

## 📄 License

This project is created as part of an internship assignment.

---

**Happy Coding! 🚀**
