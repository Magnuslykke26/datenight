// EmailJS config — udfyld med dine egne værdier fra emailjs.com
const EMAILJS_PUBLIC_KEY  = 'JpUtQe5eKrmPSWsXX';
const EMAILJS_SERVICE_ID  = 'service_g6aak7k';
const EMAILJS_TEMPLATE_ID = 'template_h5cs3fn';
const MODTAGER_MAIL       = 'magnuslykkesteensen@gmail.com';

emailjs.init(EMAILJS_PUBLIC_KEY);

// Floating hearts & puppies (same as index)
const heartsContainer = document.getElementById('heartsBg');
const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '🌸', '💞'];
const puppyEmojis = ['🐶', '🐾', '🐕', '🦴', '🐩'];

function spawnFloating(emoji, extraClass) {
    const el = document.createElement('span');
    el.classList.add('heart');
    if (extraClass) el.classList.add(extraClass);
    el.textContent = emoji;
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
    const duration = Math.random() * 6 + 5;
    el.style.animationDuration = duration + 's';
    el.style.animationDelay = Math.random() * 3 + 's';
    heartsContainer.appendChild(el);
    setTimeout(() => el.remove(), (duration + 3) * 1000);
}

setInterval(() => spawnFloating(heartEmojis[Math.floor(Math.random() * heartEmojis.length)]), 400);
setInterval(() => spawnFloating(puppyEmojis[Math.floor(Math.random() * puppyEmojis.length)], 'puppy'), 900);
for (let i = 0; i < 8; i++) spawnFloating(heartEmojis[Math.floor(Math.random() * heartEmojis.length)]);
for (let i = 0; i < 4; i++) spawnFloating(puppyEmojis[Math.floor(Math.random() * puppyEmojis.length)], 'puppy');

// Calendar
const dayNames = ['Man', 'Tir', 'Ons', 'Tor', 'Fre', 'Lør', 'Søn'];
const monthNames = ['Januar','Februar','Marts','April','Maj','Juni','Juli','August','September','Oktober','November','December'];

const today = new Date();
let current = new Date(today.getFullYear(), today.getMonth(), 1);
let selectedDate = null;

function renderCalendar() {
    const grid = document.getElementById('calGrid');
    const label = document.getElementById('monthLabel');
    grid.innerHTML = '';

    label.textContent = monthNames[current.getMonth()] + ' ' + current.getFullYear();

    // Day name headers (Monday first)
    dayNames.forEach(d => {
        const cell = document.createElement('div');
        cell.classList.add('cal-day-name');
        cell.textContent = d;
        grid.appendChild(cell);
    });

    const firstDay = new Date(current.getFullYear(), current.getMonth(), 1);
    // Monday = 0, Sunday = 6
    let startOffset = (firstDay.getDay() + 6) % 7;

    const daysInMonth = new Date(current.getFullYear(), current.getMonth() + 1, 0).getDate();

    // Empty cells before first day
    for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement('div');
        empty.classList.add('cal-day', 'empty');
        grid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const cell = document.createElement('div');
        cell.classList.add('cal-day');
        cell.textContent = d;

        const cellDate = new Date(current.getFullYear(), current.getMonth(), d);
        const isToday = cellDate.toDateString() === today.toDateString();
        const isPast = cellDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const isSelected = selectedDate && cellDate.toDateString() === selectedDate.toDateString();

        if (isPast) cell.classList.add('past');
        if (isToday) cell.classList.add('today');
        if (isSelected) cell.classList.add('selected');

        if (!isPast) {
            cell.addEventListener('click', () => selectDay(cellDate));
        }

        grid.appendChild(cell);
    }
}

function selectDay(date) {
    selectedDate = date;
    renderCalendar();
    document.getElementById('confirmBtn').classList.add('visible');
    document.getElementById('confirmedMsg').textContent = '';
}

const foodThemes = [
    { emoji: '🍔', label: 'Burger' },
    { emoji: '🍕', label: 'Pizza' },
    { emoji: '🍽️', label: 'Fancy mad' },
    { emoji: '🥗', label: 'Grøntrovet' },
    { emoji: '🥩🔥', label: 'Korean BBQ' },
    { emoji: '🍣', label: 'Sushi' },
    { emoji: '💨', label: 'En prut at pille i' },
];

function confirmDate() {
    if (!selectedDate) return;
    const d = selectedDate.getDate();
    const m = monthNames[selectedDate.getMonth()];
    document.getElementById('confirmedMsg').textContent = `Det er en aftale! ${d}. ${m} 🎉💕`;
    document.getElementById('confirmBtn').classList.remove('visible');
    showFoodSection();
}

function showFoodSection() {
    const section = document.getElementById('foodSection');
    const grid = document.getElementById('foodGrid');
    grid.innerHTML = '';

    foodThemes.forEach(({ emoji, label }) => {
        const item = document.createElement('div');
        item.classList.add('food-item');
        item.innerHTML = `<span class="food-emoji">${emoji}</span>${label}`;
        item.addEventListener('click', () => pickFood(label, item));
        grid.appendChild(item);
    });

    section.classList.add('visible');
}

function pickFood(label, el) {
    document.querySelectorAll('.food-item').forEach(i => i.classList.remove('picked'));
    el.classList.add('picked');

    const msg = label === 'En prut at pille i'
        ? 'det få du når du kommer hjem min skat 😏💕'
        : `Perfekt valg! Vi spiser ${label} 😍💕`;
    document.getElementById('foodConfirmed').textContent = msg;

    sendEmail(label);
}

function sendEmail(madValg) {
    const d = selectedDate.getDate();
    const m = monthNames[selectedDate.getMonth()];
    const y = selectedDate.getFullYear();

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: MODTAGER_MAIL,
        dato:     `${d}. ${m} ${y}`,
        mad:      madValg,
    }).then(() => {
        document.getElementById('foodConfirmed').textContent += ' — besked sendt! 📬';
    }).catch(() => {
        document.getElementById('foodConfirmed').textContent += ' — (kunne ikke sende mail)';
    });
}

document.getElementById('prevBtn').addEventListener('click', () => {
    current.setMonth(current.getMonth() - 1);
    renderCalendar();
});

document.getElementById('nextBtn').addEventListener('click', () => {
    current.setMonth(current.getMonth() + 1);
    renderCalendar();
});

renderCalendar();
