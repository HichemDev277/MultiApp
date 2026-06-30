const themeButton = document.getElementById('theme');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
    document.body.classList.add('dark');
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    document.querySelector(`a[data-page="${pageId}"]`).classList.add('active');
    window.location.hash = pageId;
}

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        showPage(pageId);
    });
});

const initialPage = window.location.hash.slice(1) || 'home';
showPage(initialPage);

const calculateButton = document.getElementById('calculate');
const displayInput = document.getElementById('display');

calculateButton.addEventListener('click', () => {
    try {
        const result = eval(displayInput.value);
        displayInput.value = result;
    } catch (error) {
        displayInput.value = 'Error';
    }
});

const timeDisplay = document.getElementById('time');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');

let timerInterval;
let milliseconds = 0;

function updateDisplay() {
    const mins = String(Math.floor(milliseconds / 60000)).padStart(2, '0');
    const secs = String(Math.floor((milliseconds % 60000) / 1000)).padStart(2, '0');
    const ms = String(Math.floor((milliseconds % 1000) / 10)).padStart(2, '0');
    timeDisplay.textContent = `${mins}:${secs}:${ms}`;
}

startButton.addEventListener('click', () => {
    if (!timerInterval) {
        timerInterval = setInterval(() => {
            milliseconds += 10;
            updateDisplay();
        }, 10);
    }
});

stopButton.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetButton.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    milliseconds = 0;
    updateDisplay();
});

const addButton = document.getElementById('add');
const taskInput = document.getElementById('task');
const taskList = document.getElementById('task-list');

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.forEach(task => {
        addTaskToDOM(task);
    });
}

function saveTasks() {
    const tasks = Array.from(taskList.children).map(li => li.textContent.slice(0, -6));
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTaskToDOM(text) {
    const li = document.createElement('li');
    li.textContent = text;
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => {
        li.remove();
        saveTasks();
    });
    li.appendChild(deleteButton);
    taskList.appendChild(li);
}

addButton.addEventListener('click', () => {
    if (taskInput.value.trim()) {
        addTaskToDOM(taskInput.value.trim());
        saveTasks();
        taskInput.value = '';
    }
});

loadTasks();

const convertButton = document.getElementById('convert');
const weightInput = document.getElementById('weight');
const unitSelect = document.getElementById('unit');

convertButton.addEventListener('click', () => {
    const weight = parseFloat(weightInput.value);
    if (isNaN(weight)) return;
    const unit = unitSelect.value;
    
    let kg, lb, g;
    
    if (unit === 'kg') {
        kg = weight;
        lb = weight * 2.20462;
        g = weight * 1000;
    } else if (unit === 'lb') {
        kg = weight / 2.20462;
        lb = weight;
        g = (weight / 2.20462) * 1000;
    } else {
        kg = weight / 1000;
        lb = (weight / 1000) * 2.20462;
        g = weight;
    }
    
    weightInput.value = `${kg.toFixed(2)} kg, ${lb.toFixed(2)} lb, ${g.toFixed(2)} g`;
});

const generateButton = document.getElementById('generate');
const copyButton = document.getElementById('copy');
const passwordDisplay = document.getElementById('password-display');
const lengthInput = document.getElementById('length');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');

function generatePassword() {
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    let chars = '';
    if (uppercaseCheckbox.checked) chars += uppercaseChars;
    if (lowercaseCheckbox.checked) chars += lowercaseChars;
    if (numbersCheckbox.checked) chars += numberChars;
    if (symbolsCheckbox.checked) chars += symbolChars;
    
    if (chars === '') {
        alert('Please select at least one character type!');
        return;
    }
    
    let password = '';
    const length = parseInt(lengthInput.value);
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    passwordDisplay.value = password;
}

generateButton.addEventListener('click', generatePassword);

copyButton.addEventListener('click', async () => {
    if (passwordDisplay.value) {
        try {
            await navigator.clipboard.writeText(passwordDisplay.value);
            alert('Password copied to clipboard!');
        } catch (err) {
            alert('Failed to copy password');
        }
    }
});
