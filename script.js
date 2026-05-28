// Floating hearts & puppies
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

function spawnHeart() {
    spawnFloating(heartEmojis[Math.floor(Math.random() * heartEmojis.length)]);
}

function spawnPuppy() {
    spawnFloating(puppyEmojis[Math.floor(Math.random() * puppyEmojis.length)], 'puppy');
}

// Spawn mix af hjerter og hvalpe
setInterval(spawnHeart, 400);
setInterval(spawnPuppy, 900);
for (let i = 0; i < 8; i++) spawnHeart();
for (let i = 0; i < 4; i++) spawnPuppy();

// NEJ-knappen flyver væk
const noBtn = document.getElementById('noBtn');
let noBtnFixed = false;

function moveNo() {
    if (!noBtnFixed) {
        // Første gang: skift til fixed og beregn nuværende position
        const rect = noBtn.getBoundingClientRect();
        noBtn.style.position = 'fixed';
        noBtn.style.left = rect.left + 'px';
        noBtn.style.top = rect.top + 'px';
        noBtn.style.margin = '0';
        noBtnFixed = true;
    }

    const margin = 80;
    const maxX = window.innerWidth - noBtn.offsetWidth - margin;
    const maxY = window.innerHeight - noBtn.offsetHeight - margin;
    const x = Math.random() * maxX + margin / 2;
    const y = Math.random() * maxY + margin / 2;
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

// JA-knappen
function sayYes() {
    window.location.href = 'calendar.html';
}
