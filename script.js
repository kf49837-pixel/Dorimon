const dorimon = document.getElementById('dorimon');
const eyes = document.querySelectorAll('.eye');
const bubble = document.getElementById('bubble');
const feedBtn = document.getElementById('feedBtn');
const petBtn = document.getElementById('petBtn');

let happiness = Number(localStorage.getItem('dorimon_happy') || 70);
let blinkTimeout;

function save(){ localStorage.setItem('dorimon_happy', String(happiness)); }
function show(msg){ bubble.textContent = msg; }
function random(min, max){ return Math.floor(Math.random()*(max-min+1))+min; }

function blink(){
  eyes.forEach(e=>e.classList.add('blink'));
  setTimeout(()=>eyes.forEach(e=>e.classList.remove('blink')),120);
  scheduleBlink();
}

function scheduleBlink(){ clearTimeout(blinkTimeout); blinkTimeout = setTimeout(blink, random(2500, 6000)); }

function updateMood(){
  if(happiness>80) show('So happy! 😊');
  else if(happiness>50) show('Feeling good!');
  else if(happiness>30) show('A bit sleepy...');
  else show('Please feed me... 😿');
}

feedBtn.addEventListener('click', (e)=>{
  e.stopPropagation(); happiness = Math.min(100, happiness + 14); save(); updateMood(); spawnHeart('💖');
});
petBtn.addEventListener('click', (e)=>{
  e.stopPropagation(); dorimon.classList.add('pet'); happiness = Math.min(100, happiness + 6); save(); updateMood(); setTimeout(()=>dorimon.classList.remove('pet'), 420);
});

dorimon.addEventListener('click', ()=>{ happiness = Math.min(100, happiness + 4); save(); updateMood(); spawnHeart('✨'); });

dorimon.addEventListener('mouseenter', ()=>{ bubble.style.transform = 'translateY(0) scale(1)'; });

dorimon.addEventListener('mouseleave', ()=>{ bubble.style.transform = 'translateY(6px) scale(0.98)'; });

function spawnHeart(ch){
  const el = document.createElement('div'); el.className = 'heart'; el.textContent = ch; document.body.appendChild(el);
  const rect = dorimon.getBoundingClientRect(); el.style.right = (window.innerWidth - rect.right + 20) + 'px'; el.style.bottom = (window.innerHeight - rect.top + 12) + 'px';
  setTimeout(()=>el.remove(),900);
}

// init
updateMood(); scheduleBlink();
// small welcome when page loads
setTimeout(()=>{
  show('Hi! I am Dorimon — click to pet or feed me!');
},500);
