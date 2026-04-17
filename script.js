// ============================================
// TO-DO LIST FUNCTIONALITY WITH FILTERS
// ============================================

// DOM Elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');

// State
let tasks = [];
let currentFilter = 'all';

// Sample tasks to pre-load
const sampleTasks = [
    { id: 1, text: 'Learn HTML, CSS, and JavaScript', completed: true },
    { id: 2, text: 'Build a responsive portfolio website', completed: false },
    { id: 3, text: 'Master web development fundamentals', completed: false }
];

// ============================================
// INITIALIZATION
// ============================================

function initializeTodoList() {
    // Check if we're on the todo page
    if (!todoInput || !addBtn || !todoList) return;
    
    // Load tasks from localStorage or use sample tasks
    const savedTasks = localStorage.getItem('todoTasks');
    tasks = savedTasks ? JSON.parse(savedTasks) : sampleTasks;
    
    // Set up event listeners
    addBtn.addEventListener('click', addTask);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    // Filter button listeners
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            render();
        });
    });
    
    todoInput.focus();
    render();
}

// ============================================
// ADD TASK
// ============================================

function addTask() {
    const taskText = todoInput.value.trim();
    
    if (taskText === '') {
        alert('Please enter a task');
        return;
    }
    
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };
    
    tasks.push(newTask);
    saveTasks();
    render();
    todoInput.value = '';
    todoInput.focus();
}

// ============================================
// DELETE TASK
// ============================================

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    render();
}

// ============================================
// TOGGLE TASK COMPLETION
// ============================================

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        render();
    }
}

// ============================================
// RENDER
// ============================================

function render() {
    // Filter tasks based on current filter
    let filteredTasks = tasks;
    
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }
    
    // Update statistics
    updateStats();
    
    // Clear list
    todoList.innerHTML = '';
    
    // Show empty state if no tasks
    if (filteredTasks.length === 0) {
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }
    
    // Render tasks
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="checkbox-wrapper">
                <input 
                    type="checkbox" 
                    class="checkbox" 
                    ${task.completed ? 'checked' : ''}
                    onchange="toggleTask(${task.id})"
                >
            </div>
            <span class="todo-text">${escapeHtml(task.text)}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;
        
        todoList.appendChild(li);
    });
}

// ============================================
// UPDATE STATISTICS
// ============================================

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;
    
    if (totalCount) totalCount.textContent = total;
    if (activeCount) activeCount.textContent = active;
    if (completedCount) completedCount.textContent = completed;
}

// ============================================
// SAVE TASKS
// ============================================

function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ============================================
// REGISTRATION FORM VALIDATION & SUBMISSION
// ============================================

const registrationForm = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');

function initializeRegistration() {
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistrationSubmit);
    }
}

function handleRegistrationSubmit(e) {
    e.preventDefault();
    
    
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const phone = document.getElementById('phone').value.trim();
    
  
    clearErrors();
    
   
    let isValid = true;
    
    
    if (fullName === '') {
        showError('fullNameError', 'Full name is required');
        isValid = false;
    }
    
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
   
    if (password === '') {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError('passwordError', 'Password must be at least 6 characters');
        isValid = false;
    }
    

    const phoneRegex = /^\d+$/;
    if (phone === '') {
        showError('phoneError', 'Phone number is required');
        isValid = false;
    } else if (!phoneRegex.test(phone) || phone.length < 10) {
        showError('phoneError', 'Please enter a valid phone number (digits only, minimum 10 digits)');
        isValid = false;
    }
    
    if (!isValid) {
        return;
    }

    // Check if email already registered
    const registeredEmails = JSON.parse(localStorage.getItem('registeredEmails')) || [];
    if (registeredEmails.includes(email)) {
        showError('emailError', 'This email is already registered!');
        alert('⚠️ Yeh email pehle se register hai. Dubara registration nahi ho sakta!');
        return;
    }
   
    submitRegistration(fullName, email, password, phone);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        
        const inputId = elementId.replace('Error', '');
        const inputElement = document.getElementById(inputId);
        if (inputElement) {
            inputElement.classList.add('error');
        }
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
    
    const inputElements = document.querySelectorAll('.form-input');
    inputElements.forEach(element => {
        element.classList.remove('error');
    });
}

function submitRegistration(fullName, email, password, phone) {
    console.log('=== REGISTRATION START ===');
    console.log('fullName:', fullName);
    console.log('email:', email);
    console.log('password:', password);
    console.log('phone:', phone);
   
    const formData = {
        fullName: fullName,
        email: email,
        password: password,
        phone: phone
    };
    
    console.log('📤 Sending to backend:', formData);
    console.log('📍 URL: http://localhost:3000/api/register');
    
    fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        console.log('📥 Response Status:', response.status);
        console.log('📥 Response Type:', response.type);
        return response.json();
    })
    .then(data => {
        console.log('✅ Success Response:', data);
        
        if (data.success) {
            console.log('✨ Registration successful!');
            // Store registered email in localStorage to prevent duplicate registration
            const registeredEmails = JSON.parse(localStorage.getItem('registeredEmails')) || [];
            if (!registeredEmails.includes(email)) {
                registeredEmails.push(email);
                localStorage.setItem('registeredEmails', JSON.stringify(registeredEmails));
                console.log('💾 Email saved to localStorage');
            }
            
            if (successMessage) {
                successMessage.style.display = 'block';
            }
            
            registrationForm.reset();
            
            setTimeout(() => {
                if (successMessage) {
                    successMessage.style.display = 'none';
                }
            }, 3000);
        }
    })
    .catch((error) => {
        console.error('❌ ERROR:', error);
        console.error('Error message:', error.message);
        alert('Error submitting form. Make sure the backend server is running on http://localhost:3000');
    });
}



const changeColorBtn = document.getElementById('changeColorBtn');
const colorChangerSection = document.getElementById('colorChangerSection');

function initializeColorChanger() {
    if (changeColorBtn) {
        changeColorBtn.addEventListener('click', changeBackgroundColor);
    }
}

function generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function changeBackgroundColor() {
    const randomColor = generateRandomColor();
    setBackgroundColor(randomColor);
}

function setBackgroundColor(color) {
    if (colorChangerSection) {
        colorChangerSection.style.backgroundColor = color;
    }
}



document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features on every page
    initializeTodoList();
    initializeRegistration();
    initializeColorChanger();
    
    
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index-home.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}



document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
