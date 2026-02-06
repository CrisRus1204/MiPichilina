let emojis = ['❤️', '💖', '🧸', '🌹', '✨', '🍫', '💘', '💌'];
const bgMusic = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
let isMuted = false;
let isNightMode = false;

const stickerBank = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3Z5MG54aW54aW54aW54aW54aW54aW54aW54aW54aW54aSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cLS1cfxvGOPVpf9g3y/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMDJ6Z3Z6Z3Z6Z3Z6Z3Z6Z3Z6Z3Z6Z3Z6Z3Z6Z3Z6ZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/3o7TKoWXm3okO1kgHC/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHZ5MG54aW54aW54aW54aW54aW54aW54aW54aW54aSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/26FLdmIp6wJr91JAI/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHZ5MG54aW54aW54aW54aW54aW54aW54aW54aW54aSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/MDJ9IbxxvDUQM/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnZ5MG54aW54aW54aW54aW54aW54aW54aW54aW54aSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/3o7TKoWXm3okO1kgHC/giphy.gif",
    "https://media.giphy.com/media/108M7gCS1JSoO4/giphy.gif",
    "https://media.giphy.com/media/xT0xeuOy2Fcl9vDGiA/giphy.gif",
    "https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif",
    "https://media.giphy.com/media/l4pTfx2qLszoacZRS/giphy.gif",
    "https://media.giphy.com/media/3o7TKDkDbIDJieKbVm/giphy.gif"
];

const reasonsList = [
    "Eres preciosa desde el momento en que te acabas de despertar.",
    "Tu risa escandalosa que me encanta y me mata de risa.",
    "La forma en que me buscas la mano cuando vamos caminando.",
    "Lo bien que hueles, incluso cuando no te pones perfume, me mueroo.",
    "Que me apoyes en momentos difíciles y en mis cosas de niño loquito.",
    "Tus mensajes de \"buenos días\" sin falta todas las mañanas.",
    "Que seas mi persona favorita para no hacer absolutamente nada jajaja.",
    "Lo bonita que te ves cuando te ríes, me encanta tu sonrisa.",
    "Tus bonitos y tenebrosos cambios de humor que ni tú conoces.",
    "El mismo humor para reírnos de memes a cada rato.",
    "Lo fuerte y decidida que eres cuando te propones algo.",
    "Que uses más mí ropa que tu ropa.",
    "Que me escuches aunque no entiendas absolutamente de que diablos estoy hablando.",
    "Tu forma de verle el lado bueno a las cosas.",
    "Tu forma también de ver el lado malo de las cosas jajaja.",
    "Mi criticona a morír :) .",
    "Los abrazos que me reinician la vida siempre.",
    "Que me conozcas tan bien que sepas qué me pasa con solo mirarme.",
    "Tus ganas de comerte el mundo literalmente.",
    "Que seas mi lugar seguro, mi casita.",
    "Cómo te preocupas por las personas que quieres.",
    "Tu voz por teléfono cuando estás medio dormida.",
    "Que no te da pena ser tú misma conmigo, bueno a veces si te da jajaja.",
    "Lo bien que bailas absolutamente cualquier ruido y ya estas perreando.",
    "Que siempre tienes muchos consejos cuando estoy estresado o tite.",
    "Tus besitos con esa boquita tan linda que tienes.",
    "Que siempre me incluyas en tus planes.",
    "La paciencia que me tienes (que a veces es muchísima).",
    "Que siempre siempre estemos comiendo y viendo puculas.",
    "Lo inteligente que eres y lo mucho que aprendo de ti.",
    "Que me hagas sentir especial con simplemente ser tu.",
    "Tu manía de cantar absolutamente todo el día.",
    "Tu sonrisa, literal es lo mejor de mi día.",
    "Los planes que salen de la nada cuando estamos muy aburridos.",
    "Que confíes en mí para contarme tus problemas y penas.",
    "Lo tierna que te pones cuando tienes sueño.",
    "Lo preciosa que te ves cuando estas durmiendo.",
    "Me encanta y amo lo berrinchuda y caprichosa que eres.",
    "Tu outfits, siempre te ves aesthetic.",
    "Que te fijes en los pequeños detalles.",
    "La forma en que me miras cuando crees que no me doy cuenta.",
    "Lo mucho que disfruto cualquier tontería si es contigo.",
    "Simplemente que seas tú, así tal cual."
];

function resetPage() { location.reload(); }

function toggleMute() {
    if (bgMusic.paused && bgMusic.currentTime === 0) return;
    isMuted = !isMuted;
    bgMusic.muted = isMuted;
    musicIcon.classList.toggle('fa-volume-high', !isMuted);
    musicIcon.classList.toggle('fa-volume-xmark', isMuted);
}

function toggleTheme() {
    isNightMode = !isNightMode;
    document.body.classList.toggle('night-mode', isNightMode);
    const icon = document.getElementById('theme-icon');
    if (isNightMode) {
        icon.classList.remove('fa-moon'); icon.classList.add('fa-sun');
        emojis.splice(0, emojis.length, '🌙', '⭐', '🌟', '💫', '🦉', '🌌', '💙', '✨');
        if (!bgMusic.paused) bgMusic.playbackRate = 0.8;
    } else {
        icon.classList.remove('fa-sun'); icon.classList.add('fa-moon');
        emojis.splice(0, emojis.length, '❤️', '💖', '🧸', '🌹', '✨', '🍫', '💘', '💌');
        if (!bgMusic.paused) bgMusic.playbackRate = 1.0;
    }
}

document.addEventListener('mousemove', (e) => {
    const layers = document.querySelectorAll('.parallax-layer');
    layers.forEach(layer => {
        const speed = layer.getAttribute('data-speed');
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;
        layer.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });
});

window.addEventListener('deviceorientation', (e) => {
    const layers = document.querySelectorAll('.parallax-layer');
    layers.forEach(layer => {
        const speed = layer.getAttribute('data-speed');
        const x = (e.gamma * speed) / 2; 
        const y = (e.beta * speed) / 2;
        layer.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });
});

function switchScreen(hideId, showId) {
    const hideEl = document.getElementById(hideId);
    const showEl = document.getElementById(showId);
    hideEl.style.opacity = '0';
    hideEl.style.transform = 'translateY(-50px)';
    setTimeout(() => {
        hideEl.style.display = 'none';
        showEl.style.display = 'block';
        setTimeout(() => {
            showEl.classList.remove('hidden');
            showEl.style.opacity = '1';
            showEl.style.transform = 'scale(1)';
        }, 50);
        spawnExplosion(30);
    }, 800);
}

function goToLetter() {
    if (bgMusic.paused) { 
        bgMusic.play().catch(e => console.log("Audio", e)); 
        bgMusic.volume = 0.5;
        if(isNightMode) bgMusic.playbackRate = 0.8;
    }
    switchScreen('screen-envelope', 'screen-letter');
}
function goToGallery() { switchScreen('screen-letter', 'screen-gallery'); }
function goToMailbox() {
    switchScreen('screen-gallery', 'screen-mailbox');
    setTimeout(spawnKeys, 1000); 
}
function goToSecret() { switchScreen('screen-mailbox', 'screen-secret'); }
function goToValentine() { switchScreen('screen-secret', 'screen-valentine'); }

// --- SAN VALENTÍN LOGIC ---
let noCount = 0;
const noTexts = [
    "¿Segura? 🥺", "Piénsalo bien...", "¡Anda, di que sí! 💖",
    "Mi corazón se rompería 💔", "¡No puedes decir que no! 😂",
    "¡Te daré muchos chocolates! 🍫", "¡Mira el SÍ esta gigante! 😍",
    "¡Di que sí por favor! 🙏", "¡Apues pichilina bonita! 😢",
    "Ya dale al si ya porfa paro"
];

function moveNo() {
    noCount++;
    const btnNo = document.getElementById('btn-no');
    const btnYes = document.getElementById('btn-yes');

    // Cambiar texto
    btnNo.innerText = noTexts[Math.floor(Math.random() * noTexts.length)];

    // CAMBIO CRUCIAL: Mover el botón al <body> para que flote sobre todo
    if (btnNo.parentNode !== document.body) {
        document.body.appendChild(btnNo);
    }

    // Aseguramos position: fixed
    btnNo.style.position = 'fixed';

    // Dimensiones de la ventana y botón
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const btnWidth = btnNo.offsetWidth || 100;
    const btnHeight = btnNo.offsetHeight || 50;

    // Zona Segura (80% central)
    const minX = viewportWidth * 0.1;
    const maxX = (viewportWidth * 0.9) - btnWidth;
    const minY = viewportHeight * 0.1;
    const maxY = (viewportHeight * 0.9) - btnHeight;

    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;

    btnNo.style.left = newX + 'px';
    btnNo.style.top = newY + 'px';

    // Aumentar SÍ
    let currentSize = parseFloat(window.getComputedStyle(btnYes).fontSize);
    btnYes.style.fontSize = (currentSize + 15) + 'px';
    btnYes.style.padding = (currentSize + 5) + 'px ' + (currentSize * 2) + 'px';

    // Mensaje Destino
    if (noCount >= 4) {
        document.getElementById('destiny-text').classList.remove('hidden');
    }
}

function sayYes() {
    // 1. Explosiones
    for(let i=0; i<150; i++) {
        setTimeout(createHeartSparkle, i * 5);
    }
    spawnExplosion(100);

    // 2. Modificar la pantalla actual
    document.querySelector('.valentine-title').innerText = "¡SABÍA QUE DIRÍAS QUE SÍ! 💖";
    
    // 3. Eliminar el botón NO si se movió al body
    const btnNo = document.getElementById('btn-no');
    if(btnNo) btnNo.style.display = 'none';
    
    // 4. Reemplazar botones originales
    document.querySelector('.valentine-buttons').innerHTML = `
        <div class="final-msg-container" style="animation: popUp 0.5s forwards;">
            <p style="font-size: 1.5rem; margin-top: 20px; font-weight: bold; color: #333;">Me haces el hombre más feliz del mundo. Te amo mucho, mi niña preciosa. 🌹</p>
            <button class="path-btn" style="margin-top:20px; background:#ff85a1;" onclick="resetPage()">Volver a empezar ↺</button>
        </div>
    `;
    
    const destinyText = document.getElementById('destiny-text');
    if(destinyText) destinyText.style.display = 'none';
}

function createHeartSparkle() {
    const heart = document.createElement('div');
    heart.classList.add('heart-sparkle');
    heart.innerHTML = Math.random() > 0.5 ? '❤️' : '✨';
    heart.style.left = '50%';
    heart.style.top = '50%';
    heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
    
    const moveX = (Math.random() - 0.5) * window.innerWidth * 1.5;
    const moveY = (Math.random() - 0.5) * window.innerHeight * 1.5;
    
    heart.style.setProperty('--mx', `${moveX}px`);
    heart.style.setProperty('--my', `${moveY}px`);
    
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
}

// --- JUEGO LLAVES ---
let correctKeyId = null;
function spawnKeys() {
    const container = document.getElementById('keys-container');
    container.innerHTML = '';
    const totalKeys = 10;
    correctKeyId = Math.floor(Math.random() * totalKeys);
    for (let i = 0; i < totalKeys; i++) {
        const key = document.createElement('div');
        key.classList.add('draggable-key');
        key.innerText = Math.random() > 0.5 ? '🗝️' : '🔑';
        key.id = `key-${i}`;
        makeDraggable(key, i);
        container.appendChild(key);
    }
}
function makeDraggable(el, index) {
    let isDragging = false;
    let startX, startY, initialX = 0, initialY = 0, currentX = 0, currentY = 0;
    const startHandler = (e) => {
        e.preventDefault(); isDragging = true;
        const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
        startX = clientX; startY = clientY;
        el.style.zIndex = 1000; el.style.cursor = 'grabbing'; el.style.transition = 'none'; 
    };
    const moveHandler = (e) => {
        if (!isDragging) return;
        const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
        const deltaX = clientX - startX; const deltaY = clientY - startY;
        currentX = initialX + deltaX; currentY = initialY + deltaY;
        el.style.transform = `translate(${currentX}px, ${currentY}px)`;
        const hole = document.getElementById('key-hole-target');
        const r1 = el.getBoundingClientRect(); const r2 = hole.getBoundingClientRect();
        const overlap = !(r1.right < r2.left || r1.left > r2.right || r1.bottom < r2.top || r1.top > r2.bottom);
        if(overlap) hole.classList.add('hovered'); else hole.classList.remove('hovered');
    };
    const endHandler = (e) => {
        if (!isDragging) return; isDragging = false;
        el.style.zIndex = 50; el.style.cursor = 'grab'; el.style.transition = 'transform 0.3s'; 
        document.getElementById('key-hole-target').classList.remove('hovered');
        const hole = document.getElementById('key-hole-target');
        const r1 = el.getBoundingClientRect(); const r2 = hole.getBoundingClientRect();
        const overlap = !(r1.right < r2.left || r1.left > r2.right || r1.bottom < r2.top || r1.top > r2.bottom);
        if (overlap) { checkWin(index, el); } else { currentX = 0; currentY = 0; el.style.transform = `translate(0px, 0px)`; }
    };
    el.addEventListener('mousedown', startHandler); el.addEventListener('touchstart', startHandler, {passive: false});
    document.addEventListener('mousemove', moveHandler); document.addEventListener('touchmove', moveHandler, {passive: false});
    document.addEventListener('mouseup', endHandler); document.addEventListener('touchend', endHandler);
}
function checkWin(index, el) {
    if (index === correctKeyId) {
        document.getElementById('mailbox-door').classList.add('open');
        document.getElementById('instruction-text').innerText = "¡Correcto! ❤️";
        document.getElementById('keys-container').style.display = 'none';
        setTimeout(() => { showNotes(); }, 800);
    } else {
        el.classList.add('wrong-shake');
        document.getElementById('instruction-text').innerText = "Esa no es... intenta otra";
        setTimeout(() => { el.classList.remove('wrong-shake'); el.style.transform = `translate(0px, 0px)`; }, 500);
    }
}

// --- 3. SWIPE ---
let currentCardIndex = 0;
function showNotes() {
    const overlay = document.getElementById('notes-wall');
    overlay.classList.remove('hidden'); overlay.style.display = 'flex';
    updateCardContent(); spawnExplosion(50);
}
function updateCardContent() {
    const card = document.getElementById('active-card');
    const textEl = document.getElementById('card-text');
    const stickerEl = document.getElementById('card-sticker');
    card.classList.remove('slide-out-right', 'slide-out-left'); card.classList.add('slide-in'); 
    textEl.innerText = reasonsList[currentCardIndex];
    const randomSticker = stickerBank[Math.floor(Math.random() * stickerBank.length)];
    stickerEl.src = randomSticker;
    const colors = ['#fff3cd', '#ffe5ec', '#e0f7fa', '#e8f5e9'];
    card.style.background = colors[Math.floor(Math.random() * colors.length)];
}
function nextCard() {
    const card = document.getElementById('active-card');
    card.classList.add('slide-out-right'); 
    setTimeout(() => { currentCardIndex = (currentCardIndex + 1) % reasonsList.length; updateCardContent(); }, 300);
}
function prevCard() {
    const card = document.getElementById('active-card');
    card.classList.add('slide-out-left'); 
    setTimeout(() => { currentCardIndex = (currentCardIndex - 1 + reasonsList.length) % reasonsList.length; updateCardContent(); }, 300);
}
let touchStartX = 0; let touchEndX = 0;
const cardEl = document.getElementById('active-card');
cardEl.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; });
cardEl.addEventListener('touchend', e => { touchEndX = e.changedTouches[0].screenX; handleSwipe(); });
function handleSwipe() { if (touchEndX < touchStartX - 50) nextCard(); if (touchEndX > touchStartX + 50) prevCard(); }

// --- 4. SECRETO ---
let currentInput = "";
const secretCode = "200124"; 
const hints = ["Nueva Etapa ✨", "6 Dígitos 🔢", "Fecha Importante 📅"];
let currentHintIndex = 0;
function addDigit(digit) { if (currentInput.length < 6) { currentInput += digit; updateDots(); if (currentInput.length === 6) checkCode(); } }
function deleteDigit() { currentInput = currentInput.slice(0, -1); updateDots(); }
function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => { if (index < currentInput.length) dot.classList.add('filled'); else dot.classList.remove('filled'); });
}
function revealHint() {
    const hintText = document.getElementById('hint-text'); const hintCount = document.getElementById('hint-count');
    if (currentHintIndex < hints.length) { hintText.innerText = hints[currentHintIndex]; currentHintIndex++; hintCount.innerText = currentHintIndex; } 
    else { hintText.innerText = "¡Ya no hay más pistas! Tú puedes ❤️"; }
}
function checkCode() {
    if (currentInput === secretCode) {
        document.querySelector('.lock-wrapper').style.display = 'none';
        const content = document.getElementById('unlocked-content');
        content.classList.remove('hidden');
        startLoveTimer(); spawnExplosion(100);
    } else {
        const lock = document.querySelector('.lock-wrapper');
        lock.classList.add('shake-lock');
        setTimeout(() => { lock.classList.remove('shake-lock'); currentInput = ""; updateDots(); }, 500);
    }
}
function startLoveTimer() {
    const startDate = new Date('2024-01-20T00:00:00');
    const updateTimer = () => {
        const now = new Date(); const diff = now - startDate;
        if (diff < 0) return; 
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        document.getElementById('t-days').innerText = days;
        document.getElementById('t-hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('t-minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('t-seconds').innerText = seconds.toString().padStart(2, '0');
    };
    updateTimer(); setInterval(updateTimer, 1000); 
}

// --- UTILS ---
function openScanner() { 
    const modal = document.getElementById('scanner-modal');
    modal.classList.remove('hidden'); 
    modal.style.display = 'flex';
    spawnExplosion(50); // Emojis al abrir
}

function openJukebox() { 
    const modal = document.getElementById('jukebox-modal');
    modal.classList.remove('hidden'); 
    modal.style.display = 'flex';
    spawnExplosion(50); // Emojis al abrir
}

function closeModal(id) { const modal = document.getElementById(id); modal.classList.add('hidden'); setTimeout(() => modal.style.display = 'none', 300); }
let currentAudio = null;
function playAudio(id) {
    if(currentAudio) { currentAudio.pause(); currentAudio.currentTime = 0; }
    const audio = document.getElementById(id);
    audio.play().catch(e => alert("Sube los audios a la carpeta 'audios'"));
    currentAudio = audio;
}
const fpBtn = document.getElementById('fingerprint-btn');
const scanBar = document.getElementById('scan-bar');
const statusText = document.getElementById('scan-status');
const resultDiv = document.getElementById('scan-result');
let scanTimer = null; let progress = 0;
const startScan = (e) => {
    e.preventDefault(); fpBtn.classList.add('scanning'); statusText.innerText = "Escaneando..."; resultDiv.classList.add('hidden'); progress = 0; scanBar.style.width = '0%';
    scanTimer = setInterval(() => {
        progress += 2; scanBar.style.width = `${progress}%`;
        if(progress >= 100) { clearInterval(scanTimer); fpBtn.classList.remove('scanning'); statusText.innerText = "¡Escaneo Completo!"; resultDiv.classList.remove('hidden'); spawnExplosion(50); }
    }, 50);
};
const stopScan = () => { clearInterval(scanTimer); fpBtn.classList.remove('scanning'); if(progress < 100) { statusText.innerText = "Escaneo cancelado"; scanBar.style.width = '0%'; } };
fpBtn.addEventListener('mousedown', startScan); fpBtn.addEventListener('touchstart', startScan);
fpBtn.addEventListener('mouseup', stopScan); fpBtn.addEventListener('touchend', stopScan); fpBtn.addEventListener('mouseleave', stopScan);
const petPhrases = ["¿Sabías que él te ama mucho? ❤️", "¡Eres la más bonita! 😻", "Hoy te ves increíble ✨", "Miau miau (Te quiero) 🐾", "¡Sonríe! 📸"];
function petInteraction() {
    const bubble = document.getElementById('pet-speech');
    bubble.innerText = petPhrases[Math.floor(Math.random() * petPhrases.length)];
    bubble.classList.remove('hidden');
    setTimeout(() => bubble.classList.add('hidden'), 3000);
}
function openLightbox(element) {
    const lightbox = document.getElementById('lightbox'); const img = element.querySelector('img');
    document.getElementById('lightbox-img').src = img.src; document.getElementById('lightbox-title').innerText = element.getAttribute('data-title');
    document.getElementById('lightbox-caption').innerText = element.getAttribute('data-caption');
    lightbox.classList.remove('hidden'); lightbox.style.display = 'flex';
}
function closeLightbox() { const lightbox = document.getElementById('lightbox'); lightbox.classList.add('hidden'); setTimeout(() => lightbox.style.display = 'none', 300); }
function createCrazyEmoji() {
    const emoji = document.createElement('div'); emoji.classList.add('crazy-emoji');
    emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    const angle = Math.random() * Math.PI * 2; const distance = Math.random() * 600 + 200; const duration = Math.random() * 3 + 2;
    emoji.style.left = '50%'; emoji.style.top = '50%';
    emoji.style.setProperty('--x', `${Math.cos(angle) * distance}px`); emoji.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    emoji.style.setProperty('--duration', `${duration}s`); emoji.style.setProperty('--size', `${Math.random() * 20 + 20}px`);
    emoji.style.setProperty('--rot', `${Math.random() * 720}deg`);
    document.getElementById('particles-container').appendChild(emoji); setTimeout(() => emoji.remove(), duration * 1000);
}
function spawnExplosion(count) { for(let i = 0; i < count; i++) setTimeout(createCrazyEmoji, i * 30); }
setInterval(createCrazyEmoji, 300);