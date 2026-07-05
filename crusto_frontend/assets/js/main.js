const $ = (sel, scope = document) => scope.querySelector(sel);
const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));
const money = n => `$${Number(n).toFixed(2)}`;
const imgStyle = url => `--img:url('${url.replace(/'/g, '%27')}')`;
const getCart = () => JSON.parse(localStorage.getItem('crusto_cart') || '[]');
const setCart = cart => { localStorage.setItem('crusto_cart', JSON.stringify(cart)); updateCartUI(); };
const getFood = id => CRUSTO.foods.find(f => f.id === Number(id));
const getFavs = () => JSON.parse(localStorage.getItem('crusto_favorites') || '[]');
const setFavs = favs => localStorage.setItem('crusto_favorites', JSON.stringify(favs));
const isFav = id => getFavs().includes(Number(id));
let activeCoupon = JSON.parse(localStorage.getItem('crusto_coupon') || 'null');

function toast(message){
  let t = $('.toast');
  if(!t){ t = document.createElement('div'); t.className='toast'; document.body.appendChild(t); }
  t.textContent = message; t.classList.add('show');
  clearTimeout(window.toastTimer); window.toastTimer = setTimeout(()=>t.classList.remove('show'), 2600);
}
function addToCart(id, qty=1){
  const food = getFood(id); if(!food) return;
  const cart = getCart(); const item = cart.find(i => i.id === food.id);
  item ? item.qty += qty : cart.push({ id: food.id, qty });
  setCart(cart); toast(`${food.name} added to cart`); createCartSparkle();
  const badge = $('.badge-count'); if(badge){ badge.style.animation='none'; badge.offsetHeight; badge.style.animation='pop .35s ease'; }
}
function changeQty(id, delta){
  const cart = getCart().map(i => i.id === Number(id) ? {...i, qty: Math.max(1, i.qty + delta)} : i);
  setCart(cart);
}
function removeCart(id){ setCart(getCart().filter(i => i.id !== Number(id))); toast('Item removed'); }
function clearCart(){ setCart([]); localStorage.removeItem('crusto_coupon'); activeCoupon=null; }
function cartTotals(){
  const cart = getCart();
  const subtotal = cart.reduce((s, i) => s + (getFood(i.id)?.price || 0) * i.qty, 0);
  const delivery = subtotal > 0 ? 4.99 : 0;
  const discount = activeCoupon && subtotal >= activeCoupon.min ? subtotal * activeCoupon.discount / 100 : 0;
  return {subtotal, delivery, discount, total: Math.max(0, subtotal + delivery - discount)};
}
function renderCartItems(container){
  const cart = getCart();
  if(!container) return;
  if(!cart.length){ container.innerHTML = `<div class="card" style="padding:24px;text-align:center"><div style="font-size:54px">🛒</div><h3>Your cart is empty</h3><p class="subtitle" style="margin:0 auto 18px">Explore our menu and add your favorite Crusto items.</p><a class="btn btn-primary" href="menu.html">Explore Menu</a></div>`; return; }
  container.innerHTML = cart.map(i => {
    const f = getFood(i.id); if(!f) return '';
    return `<div class="cart-item">
      <div class="mini-img" style="${imgStyle(f.image)}"></div>
      <div><strong>${f.name}</strong><div style="color:var(--muted);font-size:13px">${money(f.price)} each</div><div class="qty" style="margin-top:8px"><button onclick="changeQty(${f.id},-1)">−</button><span>${i.qty}</span><button onclick="changeQty(${f.id},1)">+</button></div></div>
      <div style="text-align:right"><strong>${money(f.price*i.qty)}</strong><br><button class="close-btn" style="margin-top:8px" onclick="removeCart(${f.id})">×</button></div>
    </div>`;
  }).join('');
}
function renderSummary(container){
  if(!container) return;
  const t = cartTotals();
  container.innerHTML = `<div class="summary-line"><span>Subtotal</span><strong>${money(t.subtotal)}</strong></div>
    <div class="summary-line"><span>Delivery</span><strong>${money(t.delivery)}</strong></div>
    <div class="summary-line"><span>Discount${activeCoupon ? ` (${activeCoupon.code})` : ''}</span><strong>-${money(t.discount)}</strong></div>
    <div class="summary-line total"><span>Total</span><strong>${money(t.total)}</strong></div>`;
}
function updateCartUI(){
  const count = getCart().reduce((s, i) => s + i.qty, 0);
  $$('.badge-count').forEach(b => b.textContent = count);
  $$('.cart-items').forEach(renderCartItems);
  $$('.cart-summary').forEach(renderSummary);
}
function applyCoupon(code){
  const c = CRUSTO.coupons.find(x => x.code.toLowerCase() === code.trim().toLowerCase());
  if(!c){ toast('Invalid coupon code'); return; }
  const sub = cartTotals().subtotal;
  if(sub < c.min){ toast(`Minimum order ${money(c.min)} required`); return; }
  activeCoupon = c; localStorage.setItem('crusto_coupon', JSON.stringify(c)); updateCartUI(); toast(`${c.code} applied successfully`);
}
function toggleFavorite(id, btn){
  const favs = getFavs(); const n = Number(id);
  const exists = favs.includes(n);
  const next = exists ? favs.filter(x=>x!==n) : [...favs,n];
  setFavs(next);
  btn?.classList.toggle('active', !exists);
  toast(exists ? 'Removed from favorites' : 'Added to favorites');
}
function foodCard(f){
  return `<article class="card food-card reveal" data-category="${f.category}">
    <a href="food-details.html?id=${f.id}" class="dish-img" style="${imgStyle(f.image)}"><span class="dish-badge">${f.badge}</span></a>
    <div class="food-content">
      <div class="food-title-row"><h3>${f.name}</h3><button class="fav-btn ${isFav(f.id)?'active':''}" type="button" onclick="toggleFavorite(${f.id},this)">♡</button></div>
      <div class="rating"><span class="material-symbols-outlined" style="font-size:18px;font-variation-settings:'FILL' 1">star</span>${f.rating} • ${f.prep}</div>
      <p class="food-desc">${f.desc}</p>
      <div class="price-row"><div><span class="price">${money(f.price)}</span>${f.oldPrice?`<span class="old-price">${money(f.oldPrice)}</span>`:''}</div><span class="stock-pill">${f.availability}</span></div>
      <div class="food-actions"><button class="btn btn-soft" onclick="showQuickView(${f.id})">Quick View</button><button class="btn btn-primary" onclick="addToCart(${f.id})">Add</button></div>
    </div>
  </article>`;
}
function renderCategories(container){
  if(!container) return;
  container.innerHTML = CRUSTO.categories.map(c => `<article class="card category-card reveal" onclick="location.href='menu.html?category=${encodeURIComponent(c.name)}'"><span class="category-emoji">${c.icon}</span><h3>${c.name}</h3></article>`).join('');
}
function initMenu(){
  const grid = $('#menuGrid'); if(!grid) return;
  const chips = $('#categoryChips'); const params = new URLSearchParams(location.search); let current = params.get('category') || 'All';
  const renderChips = () => {
    chips.innerHTML = ['All',...CRUSTO.categories.map(c=>c.name)].map(c => `<button class="chip ${c===current?'active':''}" data-cat="${c}">${c}</button>`).join('');
    $$('.chip', chips).forEach(btn => btn.addEventListener('click', () => { current = btn.dataset.cat; renderChips(); renderFoods(); }));
  };
  const renderFoods = () => {
    const q = ($('#foodSearch')?.value || '').toLowerCase();
    const price = $('#priceFilter')?.value || 'all'; const rating = $('#ratingFilter')?.value || 'all';
    let foods = CRUSTO.foods.filter(f => (current==='All'||f.category===current) && (f.name.toLowerCase().includes(q)||f.desc.toLowerCase().includes(q)));
    if(price !== 'all'){ const [a,b] = price.split('-').map(Number); foods = foods.filter(f => f.price >= a && f.price <= b); }
    if(rating !== 'all') foods = foods.filter(f => f.rating >= Number(rating));
    grid.innerHTML = foods.length ? foods.map(foodCard).join('') : `<div class="card" style="grid-column:1/-1;padding:42px;text-align:center"><div style="font-size:54px">🔎</div><h3>No food found</h3><p class="subtitle" style="margin-inline:auto">Try a different search or category.</p></div>`;
    observeReveals();
  };
  renderChips(); renderFoods();
  ['foodSearch','priceFilter','ratingFilter'].forEach(id => $('#'+id)?.addEventListener('input', renderFoods));
}
function initHome(){
  renderCategories($('#categoryGrid'));
  const popular = $('#popularGrid'); if(popular) popular.innerHTML = CRUSTO.foods.filter(f=>[1,2,3].includes(f.id)).map(foodCard).join('');
  const reviews = $('#reviewGrid'); if(reviews) reviews.innerHTML = CRUSTO.reviews.map(r => `<article class="card quote reveal"><div class="rating">${'★'.repeat(r.rating)}</div><p>“${r.text}”</p><div class="avatar-row"><div class="avatar">${r.name[0]}</div><strong>${r.name}</strong></div></article>`).join('');
  observeReveals();
}
function initDetails(){
  const wrap = $('#foodDetails'); if(!wrap) return;
  const id = new URLSearchParams(location.search).get('id') || 3; const f = getFood(id) || CRUSTO.foods[2];
  document.title = `${f.name} | Crusto`;
  wrap.innerHTML = `<div class="details-img" style="${imgStyle(f.image)}"></div><div class="card details-panel reveal"><span class="eyebrow">${f.category} • ${f.badge}</span><h1>${f.name}</h1><div class="rating">★★★★★ ${f.rating} / 5.0</div><p class="subtitle">${f.desc} Prepared with premium ingredients and baked fresh in Crusto's signature oven.</p><div class="meta-list"><div class="meta-card">${f.prep}<br><small>Prep Time</small></div><div class="meta-card">${f.availability}<br><small>Status</small></div><div class="meta-card">${money(f.price)}<br><small>Price</small></div></div><h3>The Ingredients</h3><div class="ingredient-grid">${f.ingredients.map(i=>`<span class="ingredient">${i}</span>`).join('')}</div><div class="price-row" style="margin-top:24px"><div><span class="price">${money(f.price)}</span>${f.oldPrice?`<span class="old-price">${money(f.oldPrice)}</span>`:''}</div><div class="qty"><button id="dMinus">−</button><span id="dQty">1</span><button id="dPlus">+</button></div></div><button class="btn btn-primary" style="width:100%;margin-top:20px" id="detailsAdd">Add to Cart</button></div>`;
  let qty=1; $('#dMinus').onclick=()=>{qty=Math.max(1,qty-1);$('#dQty').textContent=qty}; $('#dPlus').onclick=()=>{$('#dQty').textContent=++qty}; $('#detailsAdd').onclick=()=>addToCart(f.id,qty);
  const related = $('#relatedGrid'); if(related) related.innerHTML = CRUSTO.foods.filter(x=>x.id!==f.id).slice(0,3).map(foodCard).join('');
  observeReveals();
}
function initCheckout(){
  const form = $('#checkoutForm');
  if(form){ form.addEventListener('submit', e => { e.preventDefault(); if(!getCart().length){ toast('Cart is empty'); return; } $('#successModal')?.classList.add('open'); $('#orderId').textContent = '#CR-' + Math.floor(1000 + Math.random()*9000); createConfetti(); clearCart(); }); }
  $('#couponBtn')?.addEventListener('click', () => applyCoupon($('#couponInput').value));
}
function initReservation(){
  $('#reservationForm')?.addEventListener('submit', e => { e.preventDefault(); $('#successModal')?.classList.add('open'); createConfetti(); e.target.reset(); });
}
function initContact(){
  $('#contactForm')?.addEventListener('submit', e => { e.preventDefault(); toast('Message sent successfully'); e.target.reset(); });
}
function initAuth(){
  const loginTab=$('#loginTab'), regTab=$('#regTab'), login=$('#loginForm'), reg=$('#registerForm');
  if(!loginTab) return;
  loginTab.onclick=()=>{loginTab.classList.add('active');regTab.classList.remove('active');login.style.display='block';reg.style.display='none'};
  regTab.onclick=()=>{regTab.classList.add('active');loginTab.classList.remove('active');reg.style.display='block';login.style.display='none'};
  [login,reg].forEach(f=>f?.addEventListener('submit',e=>{e.preventDefault();toast('Authentication demo successful');localStorage.setItem('crusto_user','Azeem');setTimeout(()=>location.href='profile.html',700)}));
}
function initProfile(){
  $$('.tabs .chip').forEach(btn => btn.addEventListener('click', () => { $$('.tabs .chip').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); $$('.tab-content').forEach(c=>c.classList.remove('active')); $('#'+btn.dataset.tab)?.classList.add('active'); }));
}
function statusClass(status){ return String(status).toLowerCase(); }
function initAdmin(){
  const stats = $('#adminStats'); if(!stats) return;
  const totals = [
    ['Total Orders',1284,'shopping_bag'],['Today Revenue',24510,'payments'],['Pending Orders',42,'pending_actions'],['Reservations',18,'event_available']
  ];
  stats.innerHTML = totals.map(([label,value,icon]) => `<article class="card stat-card reveal"><p>${label}</p><h3 class="count" data-target="${value}">0</h3><span class="material-symbols-outlined" style="color:var(--primary);font-size:34px">${icon}</span></article>`).join('');
  $('#adminOrders').innerHTML = CRUSTO.orders.map(o => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.phone}</td><td>${money(o.total)}</td><td>${o.method}</td><td><span class="status ${statusClass(o.status)}">${o.status}</span></td><td><button class="btn btn-soft" onclick="toast('Order status updated')">Update</button></td></tr>`).join('');
  $('#adminReservations').innerHTML = CRUSTO.reservations.map(r => `<tr><td>${r.name}</td><td>${r.phone}</td><td>${r.date}</td><td>${r.time}</td><td>${r.guests}</td><td><span class="status ${statusClass(r.status)}">${r.status}</span></td></tr>`).join('');
  $('#adminFoods').innerHTML = CRUSTO.foods.slice(0,6).map(f => `<tr><td>${f.name}</td><td>${f.category}</td><td>${money(f.price)}</td><td><span class="status active">${f.availability}</span></td><td><button class="btn btn-soft" onclick="toast('Edit form placeholder')">Edit</button></td></tr>`).join('');
  $$('.bar').forEach((b,i)=>b.style.setProperty('--h',[52,74,45,88,66,96,70][i]+'%'));
  countUp(); observeReveals();
}
function countUp(){
  $$('.count').forEach(el => { const target = Number(el.dataset.target); let start=0; const step=Math.ceil(target/36); const timer=setInterval(()=>{ start+=step; if(start>=target){start=target;clearInterval(timer)}; el.textContent = target>999 ? start.toLocaleString() : start; },22); });
}
function navActive(){
  const page = location.pathname.split('/').pop() || 'index.html';
  $$('[data-nav]').forEach(a => { if(a.getAttribute('href') === page) a.classList.add('active'); });
}
function initNav(){
  $('#hamburger')?.addEventListener('click', () => $('#mobilePanel')?.classList.toggle('open'));
  $('#cartOpen')?.addEventListener('click', () => openCart()); $('#drawerClose')?.addEventListener('click', closeCart); $('#overlay')?.addEventListener('click', closeCart);
  $('#cartOpen2')?.addEventListener('click', () => openCart());
}
function openCart(){ $('#cartDrawer')?.classList.add('open'); $('#overlay')?.classList.add('open'); updateCartUI(); }
function closeCart(){ $('#cartDrawer')?.classList.remove('open'); $('#overlay')?.classList.remove('open'); }
function observeReveals(){
  const els = $$('.reveal'); if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('visible')); return; }
  const obs = new IntersectionObserver(entries => entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('visible'); obs.unobserve(en.target); } }), {threshold:.12});
  els.forEach(e => { if(!e.classList.contains('visible')) obs.observe(e); });
}

function showQuickView(id){
  const f = getFood(id); if(!f) return;
  let modal = $('#quickViewModal');
  if(!modal){
    modal = document.createElement('div');
    modal.id = 'quickViewModal';
    modal.className = 'quick-view-modal';
    document.body.appendChild(modal);
  }
  modal.innerHTML = `<div class="quick-view-card">
    <button class="close-btn quick-close" onclick="closeQuickView()">×</button>
    <div class="quick-img" style="${imgStyle(f.image)}"><span class="dish-badge">${f.badge}</span></div>
    <div class="quick-info">
      <span class="eyebrow">${f.category} • ${f.prep}</span>
      <h2>${f.name}</h2>
      <div class="rating">★★★★★ ${f.rating}</div>
      <p class="subtitle">${f.desc}</p>
      <div class="ingredient-grid">${f.ingredients.map(i=>`<span class="ingredient">${i}</span>`).join('')}</div>
      <div class="price-row"><span class="price">${money(f.price)}</span><span class="stock-pill">${f.availability}</span></div>
      <div class="quick-actions"><a class="btn btn-outline" href="food-details.html?id=${f.id}">View Details</a><button class="btn btn-primary" onclick="addToCart(${f.id}); closeQuickView();">Add to Cart</button></div>
    </div>
  </div>`;
  modal.classList.add('open');
  document.body.classList.add('modal-open');
}
function closeQuickView(){ $('#quickViewModal')?.classList.remove('open'); document.body.classList.remove('modal-open'); }
function createConfetti(){
  const wrap = document.createElement('div'); wrap.className='confetti-wrap'; document.body.appendChild(wrap);
  for(let i=0;i<32;i++){
    const piece=document.createElement('span'); piece.style.setProperty('--x', `${Math.random()*100}vw`); piece.style.setProperty('--delay', `${Math.random()*0.25}s`); piece.style.setProperty('--rot', `${Math.random()*360}deg`); wrap.appendChild(piece);
  }
  setTimeout(()=>wrap.remove(), 1800);
}
function createCartSparkle(){
  const cartBtn = $('#cartOpen'); if(!cartBtn) return;
  const burst = document.createElement('span'); burst.className = 'cart-burst'; burst.textContent = '🍕'; cartBtn.appendChild(burst);
  setTimeout(()=>burst.remove(), 850);
}
function initScrollProgress(){
  let bar = $('.scroll-progress');
  if(!bar){ bar=document.createElement('div'); bar.className='scroll-progress'; document.body.prepend(bar); }
  const update=()=>{ const h=document.documentElement; const pct=h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100; bar.style.width=pct+'%'; };
  window.addEventListener('scroll', update, {passive:true}); update();
}
function initBackToTop(){
  let btn=$('.back-to-top');
  if(!btn){ btn=document.createElement('button'); btn.className='back-to-top'; btn.setAttribute('aria-label','Back to top'); btn.innerHTML='<span class="material-symbols-outlined">keyboard_arrow_up</span>'; document.body.appendChild(btn); }
  btn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
  const toggle=()=>btn.classList.toggle('show', scrollY>520);
  window.addEventListener('scroll', toggle, {passive:true}); toggle();
}
function initHeaderShadow(){
  const header=$('.header'); if(!header) return;
  const update=()=>header.classList.toggle('scrolled', scrollY>12);
  window.addEventListener('scroll', update, {passive:true}); update();
}
function initRippleEffects(){
  $$('.btn, .icon-btn, .chip').forEach(el=>{
    if(el.dataset.rippleReady) return; el.dataset.rippleReady='1';
    el.addEventListener('click', e=>{
      const r=el.getBoundingClientRect(); const wave=document.createElement('span'); wave.className='ripple';
      wave.style.left=(e.clientX-r.left)+'px'; wave.style.top=(e.clientY-r.top)+'px'; el.appendChild(wave); setTimeout(()=>wave.remove(),650);
    });
  });
}
function initKeyboardClose(){
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeCart(); closeQuickView(); $$('.success-modal.open').forEach(m=>m.classList.remove('open')); } });
}
function initSearchRedirect(){
  $$('.search-mini input').forEach(input=>input.addEventListener('keydown', e=>{ if(e.key==='Enter' && input.value.trim()){ location.href='menu.html?search='+encodeURIComponent(input.value.trim()); } }));
  const q = new URLSearchParams(location.search).get('search');
  if(q && $('#foodSearch')){ $('#foodSearch').value=q; $('#foodSearch').dispatchEvent(new Event('input')); }
}
function initPremiumEnhancements(){ initScrollProgress(); initBackToTop(); initHeaderShadow(); initRippleEffects(); initKeyboardClose(); initSearchRedirect(); }

function boot(){ navActive(); initNav(); initHome(); initMenu(); initDetails(); initCheckout(); initReservation(); initContact(); initAuth(); initProfile(); initAdmin(); updateCartUI(); observeReveals(); initPremiumEnhancements(); }
document.addEventListener('DOMContentLoaded', boot);
