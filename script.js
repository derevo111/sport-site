// =========================================
// FUEL — Sports Nutrition JS
// =========================================

// ---- QUIZ ----
const quizData = {
  mass: {
    text: '💪 Для набору м\'язової маси рекомендуємо: Whey Protein Gold + Creatine Monohydrate + Multi-Sport Vitamin. Приймай протеїн одразу після тренування!'
  },
  loss: {
    text: '🔥 Для схуднення рекомендуємо: Vegan Protein + BCAA 2:1:1 + Omega-3 Sport. Допоможуть зберегти м\'язи при дефіциті калорій.'
  },
  endurance: {
    text: '🏃 Для витривалості рекомендуємо: Pre-Workout BLAST + BCAA 2:1:1 + Multi-Sport Vitamin. Ідеально для бігу, велоспорту та плавання!'
  },
  health: {
    text: '🌿 Для загального здоров\'я рекомендуємо: Multi-Sport Vitamin + Omega-3 Sport + Glutamine Pure. Базовий комплекс для активного способу життя.'
  }
};

function quizAnswer(key) {
  const result = quizData[key];
  document.getElementById('quizOptions').classList.add('hidden');
  document.getElementById('quizQuestion').classList.add('hidden');
  const resultDiv = document.getElementById('quizResult');
  document.getElementById('resultText').textContent = result.text;
  resultDiv.classList.remove('hidden');
}

function resetQuiz() {
  document.getElementById('quizOptions').classList.remove('hidden');
  document.getElementById('quizQuestion').classList.remove('hidden');
  document.getElementById('quizResult').classList.add('hidden');
}

// ---- FILTER PRODUCTS ----
function filterProducts(cat, btn) {
  // Update active button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Show/hide cards
  document.querySelectorAll('.product-card').forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.classList.remove('hidden');
      card.style.animation = 'fadeInUp 0.4s ease both';
    } else {
      card.classList.add('hidden');
    }
  });
}

// ---- ADD TO CART ----
function addToCart(btn, name) {
  // Button feedback
  const original = btn.textContent;
  btn.textContent = '✅ Додано!';
  btn.style.background = '#22c55e';
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = '';
  }, 1800);

  // Toast
  const toast = document.getElementById('cartToast');
  if (toast) {
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 2200);
  }
}

// ---- CONTACT FORM ----
function submitForm() {
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  const agree = document.getElementById('agree');

  if (!name || !email || !message || !agree) return;

  // Simple validation
  if (!name.value.trim()) {
    highlight(name);
    return;
  }
  if (!email.value.trim() || !email.value.includes('@')) {
    highlight(email);
    return;
  }
  if (!message.value.trim()) {
    highlight(message);
    return;
  }
  if (!agree.checked) {
    agree.parentElement.style.color = '#f87171';
    setTimeout(() => agree.parentElement.style.color = '', 2000);
    return;
  }

  // Success
  document.getElementById('formSuccess').classList.remove('hidden');
  name.value = '';
  email.value = '';
  message.value = '';
  agree.checked = false;
  const phone = document.getElementById('phone');
  if (phone) phone.value = '';
}

function highlight(el) {
  el.style.borderColor = '#f87171';
  el.focus();
  setTimeout(() => el.style.borderColor = '', 2000);
}

// ---- FAQ ----
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-q').forEach(q => {
    q.classList.remove('open');
    q.nextElementSibling.classList.remove('open');
  });

  // Toggle clicked
  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}

// ---- FLAVOR SELECT ----
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('flavor')) {
    const siblings = e.target.parentElement.querySelectorAll('.flavor');
    siblings.forEach(f => f.classList.remove('active'));
    e.target.classList.add('active');
  }
});

// ---- HEADER SCROLL EFFECT ----
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 4px 32px rgba(0,0,0,0.4)';
  } else {
    header.style.boxShadow = 'none';
  }
});

// ---- ANIMATE ON SCROLL ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.cat-card, .product-card, .info-card, .stat-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
