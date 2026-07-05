// Personalization from URL
const urlParams = new URLSearchParams(window.location.search);
const name = urlParams.get('name') || 'Love';
document.getElementById('greeting').textContent = `Happy Birthday, ${name}! 🎉🐱`;

// Loading
setTimeout(() => {
  document.getElementById('loading').classList.add('hidden');
  document.getElementById('passcode-screen').classList.remove('hidden');
}, 1800);

// Passcode (add your codes)
function checkPasscode() {
  const input = document.getElementById('passcode').value.toLowerCase().trim();
  const codes = ['meowmeow', 'iloveyou', '0807', 'yourdate', 'password']; // customize
  if (codes.includes(input)) {
    document.getElementById('passcode-screen').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    triggerConfetti();
    setTimeout(triggerFireworks, 800);
    document.getElementById('bg-music').play().catch(()=>{});
  } else {
    document.getElementById('error').innerHTML = "Oops! Try again 🐱<br><small>Hint: Our favorite thing</small>";
  }
}

// Confetti + Hearts
function triggerConfetti() {
  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.textContent = ['🐱','💖','🎀','🐾','🌸'][Math.floor(Math.random()*5)];
      el.style.cssText = `position:fixed; left:${Math.random()*100}vw; font-size:2.5rem; z-index:9999; transition:all 4s;`;
      document.body.appendChild(el);
      setTimeout(() => { el.style.top = '100vh'; el.style.opacity = '0'; }, 100);
      setTimeout(() => el.remove(), 5000);
    }, i * 30);
  }
}

function triggerFireworks() {
  // Simple fireworks via more particles - can be extended
  triggerConfetti();
}

// Music
const audio = document.getElementById('bg-music');
document.getElementById('play-btn').addEventListener('click', () => {
  audio.paused ? audio.play() : audio.pause();
});

// Sample Memories (customize)
const memories = [
  {date: "Jan 2025", text: "Our first coffee date ☕", img: "https://picsum.photos/id/201/300/200"},
  {date: "Mar 2025", text: "That rainy day we danced 🐱", img: "https://picsum.photos/id/237/300/200"}
  // add more
];
const timelineEl = document.getElementById('timeline');
memories.forEach(m => {
  timelineEl.innerHTML += `<div class="timeline-item"><strong>\( {m.date}</strong><br> \){m.text}<br><img src="${m.img}" style="max-width:100%;border-radius:15px;margin-top:10px;"></div>`;
});

// Sample Messages
const messages = [
  {title: "Your smile", text: "Lights up my whole world every single day."},
  {title: "Your hugs", text: "Feel like home."}
  // add more
];
const carouselEl = document.getElementById('carousel');
messages.forEach(m => {
  carouselEl.innerHTML += `<div class="carousel-item"><h3>\( {m.title}</h3><p> \){m.text}</p></div>`;
});

// Gift Box
function openGift() {
  const gift = document.getElementById('gift-content');
  gift.classList.toggle('hidden');
  gift.innerHTML = `<h3>🎁 Surprise inside!</h3><p>A lifetime of love, cuddles, and cat videos just for you. I’m so grateful you’re in my life.</p><img src="https://picsum.photos/id/1015/400/300" style="border-radius:20px;">`;
  triggerConfetti();
}

// Theme toggle
function toggleTheme() {
  document.body.style.background = document.body.style.background.includes('ffe4e1') ? 
    'linear-gradient(135deg, #1a0033, #4b0082)' : 'linear-gradient(135deg, #ffe4e1, #ff99cc)';
}

// Countdown example (set your date)
function countdown() {
  const target = new Date('2026-07-20').getTime(); // change date
  setInterval(() => {
    const now = Date.now();
    const diff = target - now;
    if (diff > 0) {
      const days = Math.floor(diff / (1000*60*60*24));
      document.getElementById('countdown').textContent = `${days} days until our next adventure!`;
    }
  }, 1000);
}
countdown();

// Share
function shareSite() {
  if (navigator.share) {
    navigator.share({title: 'Birthday Surprise!', url: window.location.href});
  } else {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied! Send it with love 💌');
  }
}

// Click anywhere for hearts
document.addEventListener('click', (e) => {
  if (Math.random() > 0.7) {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.position = 'fixed';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.fontSize = '2rem';
    heart.style.zIndex = 9999;
    heart.style.pointerEvents = 'none';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1200);
  }
});
