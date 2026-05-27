// ===== MENU DATA =====
const menuData = [
  // STARTERS
  { id:1, name:"Paneer Chilli", cat:"starters", price:50, desc:"Crispy paneer tossed with bell peppers and chilli sauce.", img:"https://www.cookclickndevour.com/wp-content/uploads/2016/05/chilli-paneer-recipe-1.jpg", popular:true },
  { id:2, name:"French Fries", cat:"starters", price:80, desc:"Golden crispy fries seasoned with chaat masala.", img:"https://www.kuchpakrahahai.in/wp-content/uploads/2023/05/Air-fryer-french-fries-recipe.jpg", popular:true },
  { id:3, name:"Masala Papad", cat:"starters", price:40, desc:"Roasted papad topped with onion, tomato and spices.", img:"https://profusioncurry.com/wp-content/uploads/2021/09/Masala-papad-recipe-pinterest-image-with-text-overlay.jpg", popular:false },
  { id:4, name:"Veg Manchurian", cat:"starters", price:99, desc:"Soft veggie balls in a tangy Manchurian gravy.", img:"https://www.yummytummyaarthi.com/wp-content/uploads/2022/08/veg-manchurian-1.jpeg", popular:true },
  // MAINS
  { id:5, name:"Poha", cat:"mains", price:20, desc:"Light and fluffy flattened rice with mustard and curry leaves.", img:"https://www.spiceupthecurry.com/wp-content/uploads/2014/04/batata-poha-recipe-1.jpg", popular:true },
  { id:6, name:"Samosa", cat:"mains", price:15, desc:"Crispy pastry filled with spiced potato stuffing.", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80", popular:true },
  { id:7, name:"Momos", cat:"mains", price:40, desc:"Steamed dumplings with spicy dipping chutney.", img:"https://tarasmulticulturaltable.com/wp-content/uploads/2019/07/Meat-Filled-Momos-9-of-10.jpg", popular:true },
  { id:8, name:"Vada Pav", cat:"mains", price:15, desc:"Mumbai's street food star — spiced potato patty in a bun.", img:"https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/schezwan_vada_pav.webp", popular:true },
  { id:9, name:"Pulav", cat:"mains", price:30, desc:"Fragrant basmati rice cooked with mixed vegetables.", img:"https://madhurasrecipe.com/wp-content/uploads/2022/01/tawa_pulao_2.jpg", popular:false },
  // DESSERTS
  { id:10, name:"Gulab Jamun", cat:"desserts", price:40, desc:"Soft milk-solid balls soaked in rose-flavoured sugar syrup.", img:"https://www.spiceupthecurry.com/wp-content/uploads/2020/08/gulab-jamun-recipe-1.jpg", popular:true },
  { id:11, name:"Soan Papdi", cat:"desserts", price:10, desc:"Flaky, melt-in-your-mouth cardamom sweet.", img:"https://goldenbakerymusiri.com/wp-content/uploads/2025/10/Soan-Papdi.jpg", popular:false },
  { id:12, name:"Ice Cream", cat:"desserts", price:15, desc:"Creamy vanilla ice cream with chocolate drizzle.", img:"https://www.havmor.com/sites/default/files/styles/502x375/public/gallery/yummy-strawberry-cone-1.jpg?itok=j-C5UVB2", popular:true },
  // DRINKS
  { id:13, name:"Chai", cat:"drinks", price:10, desc:"Masala tea brewed with ginger, cardamom and milk.", img:"https://i0.wp.com/cookingfromheart.com/wp-content/uploads/2018/07/Masala-Chai-5.jpg?w=683&ssl=1", popular:true },
  { id:14, name:"Water Bottle", cat:"drinks", price:20, desc:"Fresh chilled mineral water, 500ml.", img:"https://www.bbassets.com/media/uploads/p/l/412087_1-bisleri-mineral-water.jpg", popular:false },
  { id:15, name:"Cold Coffee", cat:"drinks", price:60, desc:"Chilled blended coffee with ice cream and cream.", img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80", popular:true },
];

const catLabels = { all:"All", starters:"Starters 🍟", mains:"Main Course 🍛", desserts:"Desserts 🍮", drinks:"Drinks ☕" };
let cart = [];
let activeFilter = "all";
let searchQuery = "";

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 900);
});

// ===== THEME =====
function toggleTheme() {
  const html = document.documentElement;
  const icon = document.getElementById('themeIcon');
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  icon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
}

// ===== POPULAR ROW =====
function renderPopular() {
  const row = document.getElementById('popularRow');
  const popular = menuData.filter(i => i.popular);
  row.innerHTML = popular.map(i => `
    <div class="popular-chip" onclick="addToCart(${i.id})">
      <img src="${i.img}" alt="${i.name}">
      <span>${i.name}</span>
      <span style="color:var(--accent);font-weight:700;">₹${i.price}</span>
    </div>
  `).join('');
}

// ===== FILTER ROW =====
function renderFilters() {
  const row = document.getElementById('filterRow');
  row.innerHTML = Object.entries(catLabels).map(([k,v]) =>
    `<button class="filter-btn${activeFilter===k?' active':''}" onclick="setFilter('${k}')">${v}</button>`
  ).join('');
}

function setFilter(cat) {
  activeFilter = cat;
  renderFilters();
  renderMenu();
}

// ===== MENU GRID =====
function renderMenu() {
  const grid = document.getElementById('menuGrid');
  let items = menuData;
  if (activeFilter !== 'all') items = items.filter(i => i.cat === activeFilter);
  if (searchQuery) items = items.filter(i => i.name.toLowerCase().includes(searchQuery) || i.desc.toLowerCase().includes(searchQuery));
  if (!items.length) {
    grid.innerHTML = '<div class="no-results"><i class="fas fa-search" style="font-size:2rem;opacity:.3;display:block;margin-bottom:8px;"></i>No dishes found. Try another search!</div>';
    return;
  }
  grid.innerHTML = items.map(i => `
    <div class="menu-card">
      <div class="card-img">
        <img src="${i.img}" alt="${i.name}" loading="lazy">
        ${i.popular ? '<span class="badge">Popular</span>' : ''}
        <span class="badge veg" style="left:auto;right:12px;">VEG</span>
      </div>
      <div class="card-body">
        <h3>${i.name}</h3>
        <p class="card-desc">${i.desc}</p>
        <div class="card-footer">
          <span class="price">₹${i.price}</span>
          <button class="add-btn" onclick="addToCart(${i.id})" title="Add to cart"><i class="fas fa-plus"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

function handleSearch() {
  searchQuery = document.getElementById('searchInput').value.toLowerCase().trim();
  renderMenu();
}

// ===== CART =====
function addToCart(id) {
  const item = menuData.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...item, qty: 1 });
  updateBadge();
  renderCartBody();
  showToast(`${item.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateBadge();
  renderCartBody();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { updateBadge(); renderCartBody(); }
}

function clearCart() {
  if (!cart.length) return;
  if (confirm('Clear all items?')) { cart = []; updateBadge(); renderCartBody(); }
}

function updateBadge() {
  const total = cart.reduce((s,i) => s + i.qty, 0);
  document.getElementById('cartBadge').textContent = total;
}

function getTotal() { return cart.reduce((s,i) => s + i.price * i.qty, 0); }

function renderCartBody() {
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if (!cart.length) {
    body.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><br>Your cart is empty<br><small style="margin-top:8px;display:block;">Add something delicious!</small></div>`;
    foot.innerHTML = '';
    return;
  }
  body.innerHTML = cart.map(i => `
    <div class="cart-item">
      <img src="${i.img}" alt="${i.name}">
      <div class="ci-info">
        <h4>${i.name}</h4>
        <div class="ci-price">₹${i.price} × ${i.qty} = ₹${i.price * i.qty}</div>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(${i.id}, -1)">−</button>
          <span class="qty-val">${i.qty}</span>
          <button class="qty-btn" onclick="changeQty(${i.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${i.id})"><i class="fas fa-trash-alt"></i></button>
    </div>
  `).join('');
  const total = getTotal();
  const freeLeft = total >= 299 ? 0 : 299 - total;
  foot.innerHTML = `
    <div class="cart-total-row">
      <span class="label">Total</span>
      <span class="amount">₹${total}</span>
    </div>
    <div class="free-del-note">${freeLeft > 0 ? `Add ₹${freeLeft} more for FREE delivery! 🚀` : '🎉 You qualify for FREE delivery!'}</div>
    <button class="wa-btn" onclick="openOrderModal()"><i class="fab fa-whatsapp"></i> Order on WhatsApp</button>
    <button class="clear-btn" onclick="clearCart()">Clear Cart</button>
  `;
}

function openCart() { document.getElementById('cartSidebar').classList.add('open'); document.getElementById('cartOverlay').classList.add('open'); renderCartBody(); }
function closeCart() { document.getElementById('cartSidebar').classList.remove('open'); document.getElementById('cartOverlay').classList.remove('open'); }

// ===== ORDER MODAL =====
function openOrderModal() {
  if (!cart.length) { showToast('Cart is empty!'); return; }
  closeCart();
  document.getElementById('orderModal').classList.add('open');
}
function closeModal() { document.getElementById('orderModal').classList.remove('open'); }

function sendWhatsApp() {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  if (!name || !phone || !address) { showToast('Please fill all fields!'); return; }

  const itemsText = cart.map(i => `• ${i.name} × ${i.qty} = ₹${i.price * i.qty}`).join('\n');
  const total = getTotal();
  const msg = `🍽 *New Order – Deva Restaurant*\n\n👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n📍 *Address:* ${address}\n\n📋 *Order Details:*\n${itemsText}\n\n💰 *Total: ₹${total}*\n\n⏰ Order Time: ${new Date().toLocaleString('en-IN')}\n\nThank you! 🙏`;

  closeModal();
  window.open(`https://wa.me/8459315419?text=${encodeURIComponent(msg)}`, '_blank');

  cart = [];
  updateBadge();
  renderCartBody();
  document.getElementById('successModal').classList.add('open');
}

function closeSuccess() { document.getElementById('successModal').classList.remove('open'); }

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== MOBILE MENU =====
function openMobMenu() { document.getElementById('mobMenu').classList.add('open'); }
function closeMobMenu() { document.getElementById('mobMenu').classList.remove('open'); }


// ===== TABLE BOOKING =====
let memberCount = 2;
function changeMember(d) {
  memberCount = Math.max(1, Math.min(20, memberCount + d));
  document.getElementById('memberCount').textContent = memberCount;
}
function switchBookingTab(tab) {
  document.getElementById('tableForm').style.display = tab === 'table' ? 'block' : 'none';
  document.getElementById('orderQuickForm').style.display = tab === 'order' ? 'block' : 'none';
  document.getElementById('btab-table').classList.toggle('active', tab === 'table');
  document.getElementById('btab-order').classList.toggle('active', tab === 'order');
}
function sendTableBooking() {
  const name = document.getElementById('tb-name').value.trim();
  const phone = document.getElementById('tb-phone').value.trim();
  const date = document.getElementById('tb-date').value;
  const time = document.getElementById('tb-time').value;
  const note = document.getElementById('tb-note').value.trim();
  if (!name || !phone || !date || !time) { showToast('Please fill all required fields!'); return; }
  const dateFormatted = new Date(date).toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  const [h, m] = time.split(':');
  const timeFormatted = new Date(0,0,0,h,m).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', hour12:true });
  const msg = [
    '🪑 *Table Booking Request – Deva Restaurant*',
    '',
    '👤 *Name:* ' + name,
    '📞 *Phone:* ' + phone,
    '📅 *Date:* ' + dateFormatted,
    '⏰ *Time:* ' + timeFormatted,
    '👥 *Members:* ' + memberCount + ' guest' + (memberCount > 1 ? 's' : ''),
    note ? '📝 *Special Requests:* ' + note : '',
    '',
    '📌 *Type: TABLE BOOKING*',
    '⏱ Requested at: ' + new Date().toLocaleString('en-IN'),
    '',
    'Please confirm my table. Thank you! 🙏'
  ].filter(Boolean).join('\n');
  window.open('https://wa.me/8459315419?text=' + encodeURIComponent(msg), '_blank');
  document.getElementById('tb-name').value = '';
  document.getElementById('tb-phone').value = '';
  document.getElementById('tb-date').value = '';
  document.getElementById('tb-time').value = '';
  document.getElementById('tb-note').value = '';
  memberCount = 2;
  document.getElementById('memberCount').textContent = '2';
  document.getElementById('successModal').classList.add('open');
  document.getElementById('successModal').querySelector('h2').textContent = 'Table Booking Sent!';
  document.getElementById('successModal').querySelector('p').textContent = 'Your table booking request has been sent to WhatsApp. We will confirm shortly!';
}
// ===== INIT =====
renderPopular();
renderFilters();
renderMenu();