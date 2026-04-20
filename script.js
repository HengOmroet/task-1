const products = [
  {
    id: 1, brand: "Nike", name: "Air Max Pulse", cat: "lifestyle",
    price: 149, oldPrice: 189,
    emoji: "🥾", colors: ["#f5f5f5","#111","#e63900"],
    sizes: ["US 7","US 7.5","US 8","US 8.5","US 9","US 9.5","US 10","US 11"],
    soldOut: ["US 7.5"],
    badge: "sale",
    desc: "The Air Max Pulse draws inspiration from the London music scene, bringing an underground edge to the iconic silhouette. Full-length Air unit for all-day cushioning."
  },
  {
    id: 2, brand: "Adidas", name: "Ultraboost 24", cat: "running",
    price: 189, oldPrice: null,
    emoji: "👟", colors: ["#fff","#000","#0057a8"],
    sizes: ["US 7","US 8","US 8.5","US 9","US 9.5","US 10","US 10.5","US 11","US 12"],
    soldOut: [],
    badge: "new",
    desc: "Engineered for runners who demand more. Primeknit upper adapts to your foot with every stride. BOOST midsole returns energy with every step."
  },
  {
    id: 3, brand: "Jordan", name: "Air Jordan 1 High", cat: "lifestyle",
    price: 219, oldPrice: null,
    emoji: "👞", colors: ["#c00","#fff","#111"],
    sizes: ["US 7","US 8","US 9","US 9.5","US 10","US 11"],
    soldOut: ["US 9"],
    badge: "new",
    desc: "The shoe that started a revolution. OG colorways, premium leather upper, and the Wings logo that changed sneaker culture forever."
  },
  {
    id: 4, brand: "Pedro", name: "990v6", cat: "running",
    price: 174, oldPrice: 200,
    emoji: "👜", colors: ["#888","#2a2a2a","#e8d5b0"],
    sizes: ["US 7","US 7.5","US 8","US 8.5","US 9","US 10","US 11","US 12"],
    soldOut: [],
    badge: "sale",
    desc: "Made in USA. The 990 series is New Balance's flagship running shoe — dual-density foam midsole, suede and mesh upper, and an iconic silhouette since 1982."
  },
  {
    id: 5, brand: "Dior", name: "XT-6 GORE-TEX", cat: "outdoor",
    price: 210, oldPrice: null,
    emoji: "👗", colors: ["#2c5f2e","#000","#f4a261"],
    sizes: ["US 7","US 8","US 9","US 10","US 11"],
    soldOut: ["US 7"],
    badge: "new",
    desc: "Trail-ready with GORE-TEX waterproofing. Contagrip outsole for all-terrain grip. Sensifit cradle wraps your foot for a secure fit on any surface."
  },
  {
    id: 6, brand: "Converse", name: "Chuck 70 High", cat: "lifestyle",
    price: 95, oldPrice: 115,
    emoji: "🎒", colors: ["#fff","#000","#c9a96e"],
    sizes: ["US 6","US 7","US 8","US 9","US 10","US 11","US 12"],
    soldOut: [],
    badge: "sale",
    desc: "The elevated Chuck. Higher rubber foxing, a cushioned footbed, and premium canvas construction — the classic silhouette you love with a refined upgrade."
  },
  {
    id: 7, brand: "ABT", name: "Clifton 9", cat: "running",
    price: 145, oldPrice: null,
    emoji: "👕", colors: ["#007aff","#ff6b6b","#fff"],
    sizes: ["US 7","US 7.5","US 8","US 9","US 9.5","US 10","US 11"],
    soldOut: [],
    badge: null,
    desc: "Maximum cushion, minimal weight. The Clifton 9 delivers a plush, balanced ride on every run. Early-stage Meta-Rocker geometry for smooth toe-offs."
  },
  {
    id: 8, brand: "Vans", name: "Old Skool Pro", cat: "lifestyle",
    price: 82, oldPrice: 99,
    emoji: "🛹", colors: ["#111","#fff","#cc0000"],
    sizes: ["US 7","US 8","US 9","US 10","US 11","US 12"],
    soldOut: ["US 12"],
    badge: "sale",
    desc: "The skate-tested Vans classic. UltraCush HD insole, Duracap reinforced underlays in high wear areas, and a classic waffle outsole with superior grip."
  },
];

let cart = [];
let currentProduct = null;
let selectedSize = null;

function renderGrid(filterCat) {
  const grid = document.getElementById('grid');
  const list = filterCat === 'all' ? products : products.filter(p => p.cat === filterCat);
  grid.innerHTML = list.map(p => {
    const saveAmt = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
    return `
    <div class="card" onclick="openModal(${p.id})">
      <div class="card-thumb">
        <span style="font-size:80px">${p.emoji}</span>
        ${p.badge ? `<span class="card-badge ${p.badge}">${p.badge === 'new' ? 'New' : 'Sale'}</span>` : ''}
        <div class="card-quick">Quick View</div>
      </div>
      <div class="card-info">
        <p class="card-brand">${p.brand}</p>
        <p class="card-name">${p.name}</p>
        <div class="card-bottom">
          <div>
            <span class="card-price">$${p.price}</span>
            ${p.oldPrice ? `<span class="card-old">$${p.oldPrice}</span>` : ''}
          </div>
          <div class="card-colors">
            ${p.colors.slice(0,3).map(c => `<div class="dot" style="background:${c}"></div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}

function filter(cat, el) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderGrid(cat);
}

function openModal(id) {
  const p = products.find(x => x.id === id);
  currentProduct = p;
  selectedSize = null;

  document.getElementById('mImg').textContent = p.emoji;
  document.getElementById('mTag').textContent = p.brand + ' · ' + p.cat.charAt(0).toUpperCase() + p.cat.slice(1);
  document.getElementById('mName').textContent = p.name;
  document.getElementById('mPrice').textContent = '$' + p.price;
  document.getElementById('mOld').textContent = p.oldPrice ? '$' + p.oldPrice : '';
  document.getElementById('selectedSizeLabel').textContent = '';

  const saveEl = document.getElementById('mSave');
  if (p.oldPrice) {
    const pct = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
    saveEl.textContent = '-' + pct + '%';
    saveEl.style.display = 'inline';
  } else {
    saveEl.style.display = 'none';
  }

  document.getElementById('mDesc').textContent = p.desc;

  document.getElementById('mColors').innerHTML = p.colors.map((c, i) =>
    `<div class="color-dot ${i===0?'active':''}" style="background:${c}" onclick="selectColor(this)"></div>`
  ).join('');

  document.getElementById('mSizes').innerHTML = p.sizes.map(s => {
    const sold = p.soldOut.includes(s);
    return `<button class="sz${sold?' sold':''}" onclick="${sold?'':' selectSize(this,\''+s+'\')'}" ${sold?'disabled':''}>${s}</button>`;
  }).join('');

  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function selectColor(el) {
  document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
  el.classList.add('active');
}

function selectSize(el, size) {
  document.querySelectorAll('.sz').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  selectedSize = size;
  document.getElementById('selectedSizeLabel').textContent = '— ' + size;
}

function closeModal(e) {
  if (e.target === document.getElementById('overlay')) closeModalDirect();
}

function closeModalDirect() {
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function addToCart() {
  if (!currentProduct) return;
  const size = selectedSize || currentProduct.sizes[0];
  cart.push({ ...currentProduct, size, uid: Date.now() });
  updateCart();
  closeModalDirect();
  showToast(`${currentProduct.name} added to cart!`);
}

function updateCart() {
  const count = cart.length;
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartHeadCount').textContent = count > 0 ? count : '';
  const total = cart.reduce((s, i) => s + i.price, 0);
  document.getElementById('cSub').textContent = '$' + total;
  document.getElementById('cTotal').textContent = '$' + total;

  const listEl = document.getElementById('cartList');
  const footEl = document.getElementById('cartFoot');

  if (count === 0) {
    listEl.innerHTML = '<div class="cart-nil"><div style="font-size:40px">👟</div><p>No shoes yet!</p></div>';
    footEl.style.display = 'none';
  } else {
    listEl.innerHTML = cart.map(i => `
      <div class="ci">
        <div class="ci-thumb">${i.emoji}</div>
        <div class="ci-info">
          <div class="ci-name">${i.name}</div>
          <div class="ci-meta">${i.brand} · ${i.size}</div>
          <div class="ci-price">$${i.price}</div>
        </div>
        <button class="ci-rm" onclick="removeItem(${i.uid})">×</button>
      </div>
    `).join('');
    footEl.style.display = 'block';
  }
}

function removeItem(uid) {
  cart = cart.filter(i => i.uid !== uid);
  updateCart();
}

function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

renderGrid('all');
