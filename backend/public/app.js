const API = window.location.origin;

const money = value => new Intl.NumberFormat('th-TH', {
  style: 'currency',
  currency: 'THB'
}).format(Number(value || 0));

const userId = () => localStorage.getItem('expenseUserId') || '1';

const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, character => {
  const entities = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  };

  return entities[character];
});

function activateNav() {
  const page = location.pathname.split('/').pop();

  document.querySelectorAll('.nav a').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === page);
  });
}

async function getJson(path) {
  const response = await fetch(API + path);

  if (!response.ok) {
    throw new Error('ไม่สามารถโหลดข้อมูลได้');
  }

  return response.json();
}

async function getCategories() {
  return getJson('/categories');
}

function logout() {
  localStorage.removeItem('expenseUserId');
  localStorage.removeItem('expenseUserName');
  location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', activateNav);
