const navButtons = document.querySelectorAll('.nav-btn');

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const direction = btn.dataset.direction;
    const carousel = document.getElementById(targetId);
    const slideWidth = carousel.clientWidth;
    carousel.scrollBy({
      left: direction === 'next' ? slideWidth : -slideWidth,
      behavior: 'smooth',
    });
  });
});

['food-track', 'drink-track'].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      el.scrollBy({ left: el.clientWidth, behavior: 'smooth' });
    }
    if (e.key === 'ArrowLeft') {
      el.scrollBy({ left: -el.clientWidth, behavior: 'smooth' });
    }
  });
});

const stockIds = ['stok-ayam', 'stok-pasta', 'stok-pizza', 'stok-kopi'];
setInterval(() => {
  const id = stockIds[Math.floor(Math.random() * stockIds.length)];
  const el = document.getElementById(id);
  const current = Number(el.textContent);
  const delta = Math.random() > 0.5 ? 1 : -1;
  const next = Math.min(30, Math.max(2, current + delta));
  el.textContent = next;
}, 3500);

const rewards = ['Diskon 10%', 'Gratis Dessert', 'Buy 1 Get 1 Kopi', 'Voucher 25K', 'Diskon 20%', 'Gratis Kentang'];
const wheel = document.getElementById('wheel');
const spinBtn = document.getElementById('spin-btn');
const spinResult = document.getElementById('spin-result');
let currentRotation = 0;
let spinning = false;

spinBtn.addEventListener('click', () => {
  if (spinning) return;
  spinning = true;

  const rewardIndex = Math.floor(Math.random() * rewards.length);
  const baseRotation = 360 * (4 + Math.floor(Math.random() * 3));
  const segmentAngle = 360 / rewards.length;
  const offset = rewardIndex * segmentAngle + segmentAngle / 2;
  const final = baseRotation + (360 - offset);

  currentRotation += final;
  wheel.style.transform = `rotate(${currentRotation}deg)`;

  setTimeout(() => {
    spinResult.textContent = `Selamat! Kamu mendapatkan: ${rewards[rewardIndex]} 🎉`;
    spinning = false;
  }, 4600);
});

const riddles = [
  { question: 'Aku hangat, berkuah, dan bikin hati tenang. Siapa aku?', answer: 'sop' },
  { question: 'Aku bulat, bertopping, dan cocok rame-rame. Siapa aku?', answer: 'pizza' },
  { question: 'Aku dingin, manis, dan sering jadi teman ngobrol. Siapa aku?', answer: 'es kopi' },
];

const riddleText = document.getElementById('riddle-text');
const answerInput = document.getElementById('riddle-answer');
const checkAnswerBtn = document.getElementById('check-answer');
const nextRiddleBtn = document.getElementById('next-riddle');
const quizResult = document.getElementById('quiz-result');

let riddleIndex = 0;

function loadRiddle(index) {
  riddleText.textContent = riddles[index].question;
  answerInput.value = '';
  quizResult.textContent = '';
}

checkAnswerBtn.addEventListener('click', () => {
  const userAnswer = answerInput.value.trim().toLowerCase();
  const isCorrect = userAnswer.includes(riddles[riddleIndex].answer);

  quizResult.textContent = isCorrect
    ? 'Benar! Kamu dapet bonus poin loyalti 🍽️'
    : 'Belum tepat, coba lagi ya!';
  quizResult.style.color = isCorrect ? '#34d399' : '#f87171';
});

nextRiddleBtn.addEventListener('click', () => {
  riddleIndex = (riddleIndex + 1) % riddles.length;
  loadRiddle(riddleIndex);
});

loadRiddle(riddleIndex);
