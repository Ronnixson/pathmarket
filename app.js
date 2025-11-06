// Demo product data (UGX)
const PRODUCTS = [
  {id:1, title:'LED TV 32"', price:550000, category:'Home Appliances & Office', img:'assets/product1.png'},
  {id:2, title:'Office Chair Ergonomic', price:220000, category:'Home Appliances & Office', img:'assets/product2.png'},
  {id:3, title:'Kitchen Mixer', price:150000, category:'Kitchen', img:'assets/product3.png'},
  {id:4, title:'King Size Bedding Set', price:180000, category:'Beddings', img:'assets/product4.png'},
  {id:5, title:'CCTV Dome Camera', price:950000, category:'CCTV and security equipment', img:'assets/product11.png'},
  {id:6, title:'Laptop 14"', price:2200000, category:'Phone & Computers', img:'assets/product6.png'},
  {id:7, title:'Fertilizer 50kg', price:90000, category:'Farming section', img:'assets/product7.png'},
  {id:8, title:'Angle Grinder', price:160000, category:'Mechanical Tools', img:'assets/product8.png'},
  {id:9, title:'Brake Pads (Set)', price:45000, category:'Motor Spare parts', img:'assets/product9.png'},
  {id:10, title:'Cement Mixer', price:1200000, category:'Construction Hardware', img:'assets/product10.png'},
  {id:11, title:'Smart Phone X', price:130000, category:'Phone & Computers', img:'assets/product5.png'},
  {id:12, title:'PVC Plumbing Pipes (3m)', price:15000, category:'plumbing', img:'assets/product12.png'}
];

const CATEGORIES = [
  'Home Appliances & Office','Kitchen','Beddings','Phone & Computers','Farming section','Mechanical Tools','Motor Spare parts','Construction Hardware','CCTV and security equipment','plumbing'
];

function navigate(hash){ location.hash = hash; renderRoute(); }
function renderRoute(){
  const h = location.hash.replace('#','') || 'home';
  document.getElementById('home-section').style.display = h.startsWith('home') ? '' : 'none';
  document.getElementById('products-section').style.display = h.startsWith('products') || h.startsWith('category') ? '' : 'none';
  document.getElementById('cart-section').style.display = h.startsWith('cart') ? '' : 'none';
  document.getElementById('checkout-section').style.display = h.startsWith('checkout') ? '' : 'none';

  if(h.startsWith('category/')){
    const cat = decodeURIComponent(h.split('/')[1]);
    document.getElementById('productsTitle').innerText = `Category: ${cat}`;
    renderProducts(PRODUCTS.filter(p => p.category === cat));
  } else if(h.startsWith('products')){
    document.getElementById('productsTitle').innerText = 'All Products';
    renderProducts(PRODUCTS);
  }
}

// cart using localStorage
function getCart(){ return JSON.parse(localStorage.getItem('itpath_cart')||'[]'); }
function saveCart(cart){ localStorage.setItem('itpath_cart', JSON.stringify(cart)); updateCartUI(); }
function addToCart(id){
  const cart = getCart(); const item = cart.find(i=>i.id===id);
  if(item) item.qty++; else { const p = PRODUCTS.find(x=>x.id===id); cart.push({id:id, title:p.title, price:p.price, qty:1}); }
  saveCart(cart);
}
function removeFromCart(id){ let cart=getCart(); cart = cart.filter(i=>i.id!==id); saveCart(cart); }
function updateQty(id, qty){ const cart=getCart(); const item=cart.find(i=>i.id===id); if(!item) return; item.qty = Math.max(1, qty); saveCart(cart); }

function updateCartUI(){
  const cart = getCart();
  const count = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartCount').innerText = count;
  const cartEmpty = document.getElementById('cartEmpty');
  const cartItems = document.getElementById('cartItems');
  if(cart.length===0){ cartEmpty.style.display='block'; cartItems.style.display='none'; cartItems.innerHTML=''; }
  else {
    cartEmpty.style.display='none'; cartItems.style.display='block';
    let html = '<div class="list-group">';
    cart.forEach(it=>{
      html+=`<div class="list-group-item d-flex align-items-center justify-content-between">
        <div><strong>${it.title}</strong><div class="small text-muted">UGX ${formatUGX(it.price)} each</div></div>
        <div class="d-flex align-items-center gap-2">
          <input type="number" min="1" value="${it.qty}" style="width:72px" onchange="(function(){ updateQty(${it.id}, parseInt(this.value)||1); renderRoute(); }) .call(this)">
          <div><strong>UGX ${formatUGX(it.price*it.qty)}</strong></div>
          <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${it.id})">Remove</button>
        </div>
      </div>`;
    });
    html += '</div>';
    cartItems.innerHTML = html;
  }
  renderOrderSummary();
  updateCartTotals();
}

function formatUGX(n){ return Number(n).toLocaleString('en-UG'); }
function renderOrderSummary(){ const cart = getCart(); const summary = document.getElementById('orderSummary'); const totalEl = document.getElementById('orderTotal'); if(!summary) return; if(cart.length===0){ summary.innerHTML='<div class=\"small text-muted\">No items added.</div>'; totalEl.innerText = 'UGX 0'; return; } let html=''; let total=0; cart.forEach(i=>{ html+=`<div class=\"d-flex justify-content-between\"><div>${i.title} <small class=\"text-muted\">x${i.qty}</small></div><div>UGX ${formatUGX(i.price*i.qty)}</div></div>`; total += i.price*i.qty; }); summary.innerHTML = html; totalEl.innerText = 'UGX ' + formatUGX(total); }

// update cart-specific summary & totals (used on cart page)
function updateCartTotals(){
  const cart = getCart();
  const cartTotalEl = document.getElementById('cartTotal');
  const cartSummaryEl = document.getElementById('cartSummary');
  let total = 0;
  let html = '';
  cart.forEach(i=>{
    total += i.price * i.qty;
    html += `<div class="d-flex justify-content-between"><div>${i.title} <small class=\"text-muted\">x${i.qty}</small></div><div>UGX ${formatUGX(i.price*i.qty)}</div></div>`;
  });
  if(cartSummaryEl) cartSummaryEl.innerHTML = html || '<div class="small text-muted">No items added.</div>';
  if(cartTotalEl) cartTotalEl.innerText = 'UGX ' + formatUGX(total || 0);
}

function renderProducts(list){ const grid = document.getElementById('productsGrid'); grid.innerHTML = ''; list.forEach(p=>{ const col = document.createElement('div'); col.className='col-sm-6 col-md-4 col-lg-3'; col.innerHTML = `
      <div class="card product-card">
        <img src="${p.img}" class="card-img-top" alt="${p.title}">
        <div class="card-body">
          <h6 class="card-title">${p.title}</h6>
          <p class="mb-1 small text-muted">${p.category}</p>
          <div class="d-flex justify-content-between align-items-center">
            <div class="price">UGX ${formatUGX(p.price)}</div>
            <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">Add</button>
          </div>
        </div>
      </div>
    `; grid.appendChild(col); }); }

function renderFeatured(){ const f = document.getElementById('featuredGrid'); f.innerHTML=''; const featured = PRODUCTS.slice(0,8); featured.forEach(p=>{ const col = document.createElement('div'); col.className='col-6 col-md-4 col-lg-3'; col.innerHTML = `
      <div class="card p-2 product-card">
        <img src="${p.img}" style="height:140px;object-fit:cover;width:100%" alt="${p.title}">
        <div class="p-2 small">
          <div class="fw-semibold">${p.title}</div>
          <div class="price">UGX ${formatUGX(p.price)}</div>
          <div class="mt-2 d-flex justify-content-between"><button class="btn btn-sm btn-outline-primary" onclick="navigate('#products')">View</button><button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">Add</button></div>
        </div>
      </div>
    `; f.appendChild(col); }); }

function renderCarousel(){ const inner = document.getElementById('carouselInner'); inner.innerHTML=''; const slides = PRODUCTS.slice(0,4); slides.forEach((p,i)=>{ const active = i===0? 'active' : ''; const div = document.createElement('div'); div.className = `carousel-item ${active}`; div.innerHTML = `<img src="${p.img}" class="d-block w-100 slide-img" alt="${p.title}"><div class="carousel-caption d-none d-md-block text-start"><h5>${p.title}</h5><p class="small">UGX ${formatUGX(p.price)}</p></div>`; inner.appendChild(div); }); }

// SVG icon mapping for categories
const CATEGORY_ICONS = {
  'Home Appliances & Office': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="6" width="14" height="10" rx="2" fill="#00bfff"/><rect x="6" y="2" width="8" height="4" rx="1" fill="#ffd700"/></svg>',
  'Kitchen': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="7" fill="#ffd700"/><rect x="9" y="3" width="2" height="8" fill="#00bfff"/></svg>',
  'Beddings': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="8" width="14" height="7" rx="2" fill="#ffd700"/><rect x="5" y="5" width="10" height="4" rx="2" fill="#00bfff"/></svg>',
  'Phone & Computers': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="3" width="10" height="14" rx="2" fill="#00bfff"/><rect x="8" y="16" width="4" height="1.5" rx="0.75" fill="#ffd700"/></svg>',
  'Farming section': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="10" cy="14" rx="7" ry="4" fill="#ffd700"/><rect x="9" y="4" width="2" height="8" fill="#00bfff"/></svg>',
  'Mechanical Tools': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="9" width="12" height="4" rx="2" fill="#00bfff"/><circle cx="10" cy="11" r="3" fill="#ffd700"/></svg>',
  'Motor Spare parts': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="14" r="3" fill="#ffd700"/><circle cx="14" cy="14" r="3" fill="#00bfff"/><rect x="5" y="7" width="10" height="3" rx="1.5" fill="#ffd700"/></svg>',
  'Construction Hardware': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="12" width="14" height="4" rx="2" fill="#ffd700"/><rect x="7" y="4" width="6" height="8" rx="2" fill="#00bfff"/></svg>',
  'CCTV and security equipment': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="7" width="12" height="6" rx="2" fill="#00bfff"/><circle cx="10" cy="10" r="2" fill="#ffd700"/></svg>',
  'plumbing': '<svg class="cat-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="4" width="6" height="12" rx="3" fill="#00bfff"/><rect x="4" y="14" width="12" height="2" rx="1" fill="#ffd700"/></svg>'
};

function renderCategories(){
  const el = document.getElementById('categoryList');
  el.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const col = document.createElement('div');
    col.className = 'col';
    const icon = CATEGORY_ICONS[cat] || '';
    col.innerHTML = `<div class="card p-2"><a href="#category/${encodeURIComponent(cat)}" class="text-decoration-none"><div class="small d-flex align-items-center">${icon}<span class="ms-2">${cat}</span></div></a></div>`;
    el.appendChild(col);
  });
}

function doSearch(){ const q = document.getElementById('searchInput').value.trim().toLowerCase(); const results = PRODUCTS.filter(p=> p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)); navigate('#products'); renderProducts(results); }

document.getElementById('searchBtn').addEventListener('click', doSearch);
document.getElementById('searchInput').addEventListener('keydown', (e)=>{ if(e.key==='Enter') doSearch(); });
document.getElementById('sortSelect').addEventListener('change', function(){ const v = this.value; let list = PRODUCTS.slice(); if(v==='price-asc') list.sort((a,b)=>a.price-b.price); if(v==='price-desc') list.sort((a,b)=>b.price-a.price); renderProducts(list); });

document.getElementById('placeOrderBtn').addEventListener('click', function(){
  const cart = getCart(); if(cart.length===0){ alert('Cart is empty'); return; }
  const name = document.getElementById('nameInput').value.trim();
  const phone = document.getElementById('phoneInput').value.trim();
  const addr = document.getElementById('addressInput').value.trim();
  if(!name || !phone || !addr){ alert('Please enter delivery details'); return; }
  const payment = document.querySelector('input[name=paymentMethod]:checked').value;
  let paymentDetails = '';
  if(payment==='mobile'){
    paymentDetails = `Mobile (${document.getElementById('mobileProvider').value}) to number ${document.getElementById('mobileNumber').value || '[not provided]'}`;
    // Mock of mobile payment flow: show modal/instructions
    alert('Mobile Money selected. After confirming payment on your phone, press OK to finish (demo).');
  } else if(payment==='bank'){
    paymentDetails = 'Bank transfer. Use provided account details and upload receipt (demo).';
    // set bankRef
    document.getElementById('bankRef').innerText = 'ITP' + Date.now();
    alert('Bank transfer selected. Please complete the transfer and upload receipt (demo).');
  } else {
    paymentDetails = 'Pay on Delivery (Cash)';
  }

  const orderId = 'ITP'+Date.now();
  alert(`Order placed!\\nOrder ID: ${orderId}\\nPayment: ${paymentDetails}`);
  localStorage.removeItem('itpath_cart');
  updateCartUI();
  navigate('#home');
});

// show/hide bank mock UI depending on payment method
document.querySelectorAll('input[name=paymentMethod]').forEach(r=> r.addEventListener('change', function(){
  document.getElementById('mobileDetails').style.display = this.value==='mobile' ? '' : 'none';
  document.getElementById('bankMock').style.display = this.value==='bank' ? '' : 'none';
}));

// Initialize
function init(){ renderCarousel(); renderFeatured(); renderCategories(); renderProducts(PRODUCTS); updateCartUI(); renderRoute(); }
window.addEventListener('hashchange', renderRoute);
init();
