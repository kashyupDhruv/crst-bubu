const params = new URLSearchParams(window.location.search);

const state = {
  herName: params.get('her') || localStorage.getItem('xmas_her') || 'Beautiful',
  fromName: params.get('from') || localStorage.getItem('xmas_from') || 'Your Dudu',
  customNote: localStorage.getItem('xmas_note') || '',
  openedGifts: JSON.parse(localStorage.getItem('xmas_gifts') || '[]'),
  claimedCoupons: JSON.parse(localStorage.getItem('xmas_coupons') || '[]'),
  toppings: ['⚪', '⚪']
};

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function applyPersonalization() {
  document.querySelectorAll('.her-name-slot').forEach(el => {
    el.textContent = state.herName;
  });
  document.querySelectorAll('.from-name-slot').forEach(el => {
    el.textContent = state.fromName;
  });
  if (state.customNote) {
    document.getElementById('custom-letter-body').textContent = state.customNote;
  }
}

// Toast & Sparkles
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function spawnSparkles(x, y, count = 12, icons = ['🧸', '❤️', '✨', '❄️', '💖']) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'floater';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = (x + (Math.random() - 0.5) * 180) + 'px';
    el.style.top = (y + (Math.random() - 0.5) * 80) + 'px';
    el.style.animationDuration = (1.5 + Math.random() * 1.1) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }
}

const hugMessages = [
  '🫂 Giant Bubu & Dudu squeeze delivered!',
  '🧸 You are so loved today and always!',
  '☕ Sending warm cocoa & forehead kisses!',
  '✨ Everything is going to be okay, I promise!'
];
let hugIdx = 0;
function sendHugBurst(e) {
  const x = (e && e.clientX) || window.innerWidth / 2;
  const y = (e && e.clientY) || window.innerHeight / 2;
  spawnSparkles(x, y, 16);
  showToast(hugMessages[hugIdx]);
  hugIdx = (hugIdx + 1) % hugMessages.length;
}

// Mood Check-In
const moodData = {
  sad: {
    gif: 'gifs/hug.gif',
    title: 'Come here, big Bubu & Dudu hug for you 🫂',
    text: "It's completely okay to feel sad, even on Christmas. You never have to fake a smile for me. Let me hold you close until the heavy feeling melts away."
  },
  tired: {
    gif: 'gifs/cozy.gif',
    title: 'Blanket burrito mode activated 🧸',
    text: "You've been carrying so much lately. Rest your head, close your eyes for a bit, and let me take care of everything else today."
  },
  cold: {
    gif: 'gifs/comfort.gif',
    title: 'Warming you up right now ☕',
    text: 'Imagine two fuzzy bears wrapping you in the warmest blanket with hot cocoa and endless cuddles. Instant warmth!'
  },
  missing: {
    gif: 'gifs/kiss.gif',
    title: 'Sending 1,000 forehead kisses 😘',
    text: "I'm thinking of you too—every single minute. No matter how far or busy things get, my heart is right next to yours."
  },
  smiling: {
    gif: 'gifs/dance.gif',
    title: 'Yay!! Happy Bubu & Dudu dance! 💃🕺',
    text: 'Seeing even a tiny smile on your face is literally my favorite Christmas gift in the entire world.'
  }
};

function selectMood(key, btn) {
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const d = moodData[key];
  document.getElementById('mood-gif-img').src = d.gif;
  document.getElementById('mood-title').textContent = d.title;
  document.getElementById('mood-text').textContent = d.text;
  spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 10);
}

// 12 Christmas Surprises
const surprises = [
  { icon: '🫂', gif: 'gifs/hug.gif', title: 'Surprise #1: Bear Hug', text: 'Whenever today feels heavy, remember you have someone who would drop everything just to hug you.' },
  { icon: '☕', gif: 'gifs/comfort.gif', title: 'Surprise #2: Cocoa Time', text: 'Life is sweeter with you in it—just like hot chocolate with way too many marshmallows.' },
  { icon: '🌟', gif: 'gifs/love.gif', title: 'Surprise #3: Your Spark', text: 'You make ordinary days feel magical without even trying.' },
  { icon: '😘', gif: 'gifs/kiss.gif', title: 'Surprise #4: Forehead Kiss', text: 'One gentle forehead kiss to chase away every single sad thought.' },
  { icon: '🎄', gif: 'gifs/christmas.gif', title: 'Surprise #5: Christmas Wish', text: 'My only Christmas wish is seeing you happy, peaceful, and smiling again.' },
  { icon: '🧸', gif: 'gifs/cozy.gif', title: 'Surprise #6: Cozy Blanket', text: 'Permission granted to do zero chores today and stay wrapped up like a cozy bear.' },
  { icon: '🍫', gif: 'gifs/happy.gif', title: 'Surprise #7: Sweet Treat', text: 'You deserve your favorite dessert, your favorite snacks, and zero stress today.' },
  { icon: '💃', gif: 'gifs/dance.gif', title: 'Surprise #8: Silly Dance', text: 'Bubu and Dudu are doing a goofy dance right now just to make you giggle.' },
  { icon: '🎧', gif: 'gifs/comfort.gif', title: 'Surprise #9: Calm Mind', text: 'Take one slow deep breath in… and let it out. You are safe, loved, and enough.' },
  { icon: '📸', gif: 'gifs/love.gif', title: 'Surprise #10: Future Memories', text: 'We have so many cozy Christmases, trips, and lazy mornings ahead of us.' },
  { icon: '💌', gif: 'gifs/kiss.gif', title: 'Surprise #11: Always Yours', text: 'Good days, bad days, quiet days—I choose you on every single one of them.' },
  { icon: '🎁', gif: 'gifs/christmas.gif', title: 'Surprise #12: The Best Gift', text: 'Having you in my life is the greatest gift I could ever ask for. Merry Christmas!' }
];

function renderAdvent() {
  const grid = document.getElementById('advent-grid');
  grid.innerHTML = '';
  surprises.forEach((s, idx) => {
    const isOpened = state.openedGifts.includes(idx);
    const box = document.createElement('div');
    box.className = 'advent-box' + (isOpened ? ' opened' : '');
    box.innerHTML = `
      <div class="advent-num">#${idx + 1}</div>
      <div class="advent-icon">${s.icon}</div>
      <div class="advent-label">${isOpened ? 'Unwrapped ✓' : 'Tap to open'}</div>
    `;
    box.onclick = () => openSurprise(idx);
    grid.appendChild(box);
  });
  document.getElementById('advent-progress').textContent =
    `${state.openedGifts.length} / ${surprises.length} Surprises Unwrapped`;
}

function openSurprise(idx) {
  if (!state.openedGifts.includes(idx)) {
    state.openedGifts.push(idx);
    localStorage.setItem('xmas_gifts', JSON.stringify(state.openedGifts));
    renderAdvent();
    if (state.openedGifts.length === surprises.length) {
      showToast('🎉 You unwrapped all 12 Christmas surprises!');
      spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 24);
    }
  }
  const s = surprises[idx];
  document.getElementById('modal-gif-img').src = s.gif;
  document.getElementById('modal-title').textContent = s.title;
  document.getElementById('modal-body').textContent = s.text;
  document.getElementById('gift-modal').classList.add('active');
  spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 10);
}

function closeGiftModal() {
  document.getElementById('gift-modal').classList.remove('active');
}

// Mini-Game: Catch Hearts & Marshmallows
let gameRunning = false;
let gameScore = 0;
let gameTimer = null;
let spawnTimer = null;

function toggleGame() {
  const btn = document.getElementById('game-start-btn');
  if (gameRunning) {
    stopGame();
    btn.textContent = '▶ Start Catching Hearts';
  } else {
    startGame();
    btn.textContent = '⏹ Pause Game';
  }
}

function startGame() {
  gameRunning = true;
  const arena = document.getElementById('game-arena');
  const basket = document.getElementById('player-basket');
  const items = ['❤️', '⚪', '🎁', '🧸', '🍪'];

  spawnTimer = setInterval(() => {
    if (!gameRunning) return;
    const item = document.createElement('div');
    item.className = 'falling-item';
    item.textContent = items[Math.floor(Math.random() * items.length)];
    item.style.left = (10 + Math.random() * 82) + '%';
    item.dataset.y = '-30';
    item.dataset.speed = String(2.2 + Math.random() * 1.8);
    arena.appendChild(item);
  }, 650);

  gameTimer = setInterval(() => {
    if (!gameRunning) return;
    const arenaRect = arena.getBoundingClientRect();
    const basketRect = basket.getBoundingClientRect();
    arena.querySelectorAll('.falling-item').forEach(el => {
      let y = parseFloat(el.dataset.y) + parseFloat(el.dataset.speed);
      el.dataset.y = String(y);
      el.style.top = y + 'px';

      const elRect = el.getBoundingClientRect();
      const caught =
        elRect.bottom >= basketRect.top + 8 &&
        elRect.top <= basketRect.bottom &&
        elRect.right >= basketRect.left &&
        elRect.left <= basketRect.right;

      if (caught) {
        gameScore += 1;
        document.getElementById('game-score').textContent = gameScore;
        el.remove();
        if (gameScore % 10 === 0) {
          showToast(`🧸 ${gameScore} hugs & treats caught! You're amazing!`);
        }
      } else if (y > arenaRect.height + 20) {
        el.remove();
      }
    });
  }, 24);
}

function stopGame() {
  gameRunning = false;
  clearInterval(spawnTimer);
  clearInterval(gameTimer);
  document.getElementById('game-arena').querySelectorAll('.falling-item').forEach(e => e.remove());
}

const arenaEl = document.getElementById('game-arena');
function moveBasket(clientX) {
  const rect = arenaEl.getBoundingClientRect();
  const pct = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
  document.getElementById('player-basket').style.left = pct + '%';
}
arenaEl.addEventListener('mousemove', e => moveBasket(e.clientX));
arenaEl.addEventListener('touchmove', e => {
  if (e.touches[0]) moveBasket(e.touches[0].clientX);
}, { passive: true });

// Cozy Date Builder
function addTopping(symbol) {
  if (state.toppings.length >= 10) state.toppings.shift();
  state.toppings.push(symbol);
  document.getElementById('toppings-display').textContent = state.toppings.join(' ');
}

const movies = [
  '🎬 Home Alone + Hot Cocoa',
  '🎬 Klaus (Coziest Christmas Animation!)',
  '🎬 Elf + Extra Blanket Cuddles',
  '🎬 Studio Ghibli Marathon + Snacks',
  '🎬 Your Favorite Comfort Show!'
];
let movieIdx = 0;
function pickMovie() {
  movieIdx = (movieIdx + 1) % movies.length;
  document.getElementById('movie-choice').textContent = movies[movieIdx];
}

// Sealed Love Letter
function openEnvelope() {
  document.getElementById('envelope-sealed').style.display = 'none';
  document.getElementById('letter-content').classList.add('open');
  spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 16);
}

// Coupons
const coupons = [
  { title: '🫂 Unlimited Cuddle Pass', desc: 'Redeem anytime you feel sad, cold, or just want a 20-minute bear hug.' },
  { title: '🍔 Comfort Food Delivery', desc: 'Your favorite meal, boba, or dessert—on me with zero effort from you.' },
  { title: '🎬 Cozy Movie Night', desc: 'You pick the movie, I bring the blankets, snacks, and forehead kisses.' },
  { title: '💆‍♀️ Back Rub & Pamper Session', desc: '15+ minutes of pure relaxation while you just rest.' },
  { title: '📵 Zero-Stress Day', desc: 'I handle the annoying errands so you can just breathe and relax.' },
  { title: '🌟 Mystery Date Adventure', desc: 'A surprise cute outing planned completely for you whenever you want.' }
];

function renderCoupons() {
  const grid = document.getElementById('coupons-grid');
  grid.innerHTML = '';
  coupons.forEach((c, i) => {
    const claimed = state.claimedCoupons.includes(i);
    const card = document.createElement('div');
    card.className = 'coupon-card' + (claimed ? ' claimed' : '');
    card.innerHTML = `
      <div>
        <div class="coupon-title">${c.title}</div>
        <p class="coupon-desc">${c.desc}</p>
      </div>
      <button class="btn ${claimed ? '' : 'btn-primary'}" onclick="claimCoupon(${i})">
        ${claimed ? 'Claimed ✓' : 'Claim Coupon 🎟️'}
      </button>
    `;
    grid.appendChild(card);
  });
}

function claimCoupon(i) {
  if (!state.claimedCoupons.includes(i)) {
    state.claimedCoupons.push(i);
    localStorage.setItem('xmas_coupons', JSON.stringify(state.claimedCoupons));
    renderCoupons();
    showToast('🎟️ Coupon claimed! Screenshot or show me anytime ❤️');
    spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 12);
  }
}

// Personalize Modal
function openCustomize() {
  document.getElementById('input-her').value = state.herName;
  document.getElementById('input-from').value = state.fromName;
  document.getElementById('input-note').value = state.customNote;
  document.getElementById('customize-modal').classList.add('active');
}

function closeCustomize() {
  document.getElementById('customize-modal').classList.remove('active');
}

function savePersonalization() {
  state.herName = document.getElementById('input-her').value.trim() || 'Beautiful';
  state.fromName = document.getElementById('input-from').value.trim() || 'Your Dudu';
  state.customNote = document.getElementById('input-note').value.trim();

  localStorage.setItem('xmas_her', state.herName);
  localStorage.setItem('xmas_from', state.fromName);
  if (state.customNote) localStorage.setItem('xmas_note', state.customNote);
  else localStorage.removeItem('xmas_note');

  applyPersonalization();
  closeCustomize();
  showToast('✨ Personalized with love!');
}

// Cozy Music Box
let audioCtx = null;
let musicPlaying = false;
let musicTimer = null;
const melody = [
  [261.63, 0.4], [349.23, 0.4], [349.23, 0.2], [392.00, 0.2], [349.23, 0.2], [329.63, 0.2],
  [293.66, 0.4], [293.66, 0.4], [293.66, 0.4],
  [392.00, 0.4], [392.00, 0.2], [440.00, 0.2], [392.00, 0.2], [349.23, 0.2],
  [329.63, 0.4], [261.63, 0.4], [261.63, 0.4],
  [440.00, 0.4], [440.00, 0.2], [493.88, 0.2], [440.00, 0.2], [392.00, 0.2],
  [349.23, 0.4], [293.66, 0.4], [261.63, 0.2], [261.63, 0.2],
  [293.66, 0.4], [392.00, 0.4], [329.63, 0.4], [349.23, 0.8]
];

function playNote(freq, duration) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration + 0.05);
}

function toggleMusic() {
  const btn = document.getElementById('music-btn');
  if (musicPlaying) {
    musicPlaying = false;
    clearTimeout(musicTimer);
    btn.textContent = '🎵 Cozy Music Box';
    return;
  }
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  musicPlaying = true;
  btn.textContent = '⏸️ Pause Music';
  let step = 0;
  function nextNote() {
    if (!musicPlaying) return;
    const [freq, dur] = melody[step];
    playNote(freq, dur * 1.4);
    step = (step + 1) % melody.length;
    musicTimer = setTimeout(nextNote, dur * 1000);
  }
  nextNote();
}

// Snowfall
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');
let flakes = [];
function resizeSnow() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeSnow);
resizeSnow();
for (let i = 0; i < 65; i++) {
  flakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3.5 + 1.5,
    speedY: Math.random() * 0.85 + 0.35,
    speedX: (Math.random() - 0.5) * 0.4,
    opacity: Math.random() * 0.5 + 0.35
  });
}
function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const f of flakes) {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
    ctx.fill();
    f.y += f.speedY;
    f.x += f.speedX;
    if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
    if (f.x > canvas.width) f.x = 0;
    if (f.x < 0) f.x = canvas.width;
  }
  requestAnimationFrame(drawSnow);
}
drawSnow();

// Init
applyPersonalization();
renderAdvent();
renderCoupons();
