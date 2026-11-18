const $ = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat('es', { style: 'currency', currency: 'USD' }).format(value);
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;
const demo = [
  ['Lámpara Aura', 'Hogar', 59, 'photo-1507473885765-e6ed057f782c'],
  ['Auriculares Studio', 'Tecnología', 89, 'photo-1505740420928-5e560c06d30e'],
  ['Mochila Daily', 'Accesorios', 49, 'photo-1553062407-98eeb64c6a62'],
  ['Silla Nórdica', 'Hogar', 145, 'photo-1503602642458-232111445657'],
  ['Reloj Essential', 'Accesorios', 75, 'photo-1524805444758-089113d48a6d'],
  ['Cámara Instante', 'Tecnología', 129, 'photo-1516035069371-29a1b244cc32'],
  ['Verde Interior', 'Hogar', 28, 'photo-1416879595882-3373a0480b5b'],
  ['Zapatillas Everyday', 'Accesorios', 69, 'photo-1542291026-7eec264c27ff'],
].map(([name, category, price, image], i) => ({id:`demo-${i}`, name, category:{name:category},price,imgUrl:photo(image),stock:10,description:'Una pieza versátil para acompañarte cada día. Producto de demostración: sustituye este contenido por los artículos de tu catálogo.'}));
let products = [], category = 'Todos', cart = {}, mode = 'demo';
let toastTimer;
function notify(text) { const dialog=document.querySelector('dialog[open]'); if(dialog){let note=dialog.querySelector('.dialog-feedback');if(!note){note=document.createElement('p');note.className='dialog-feedback';note.setAttribute('role','status');dialog.appendChild(note);}note.textContent=text;setTimeout(()=>note.remove(),6000);} $('#toast').textContent = text; $('#toast').classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 2400); }
function safeImage(url) { try { const parsed = new URL(url); return ['https:','http:'].includes(parsed.protocol) ? escape(parsed.href) : ''; } catch { return ''; } }
function imageMarkup(p) { return `<img src="${safeImage(p.imgUrl)}" alt="${escape(p.name)}" loading="lazy">`; }
document.addEventListener('error', (event) => { if(event.target.tagName === 'IMG') { event.target.removeAttribute('src'); event.target.style.visibility = 'hidden'; } }, true);
function renderFilters() { const categories = ['Todos', ...new Set(products.map(p => p.category?.name || 'Otros'))]; $('#filters').innerHTML = categories.map(c => `<button data-filter="${escape(c)}" class="${c === category ? 'active' : ''}" aria-pressed="${c === category}">${escape(c)}</button>`).join(''); }
function renderProducts() {
  const query = $('#search').value.trim().toLocaleLowerCase('es');
  let filtered = products.filter(p => (category === 'Todos' || (p.category?.name || 'Otros') === category) && `${p.name} ${p.description}`.toLocaleLowerCase('es').includes(query));
  const sort = $('#sort').value;
  if(sort === 'low') filtered.sort((a,b) => a.price-b.price);
  if(sort === 'high') filtered.sort((a,b) => b.price-a.price);
  if(sort === 'name') filtered.sort((a,b) => a.name.localeCompare(b.name, 'es'));
  $('#result-count').textContent = `${filtered.length} productos`;
  $('#products').innerHTML = filtered.length ? filtered.map(p => `<article><div class="product-image"><button data-detail="${escape(p.id)}" aria-label="Ver ${escape(p.name)}">${imageMarkup(p)}</button><button class="add" data-add="${escape(p.id)}" aria-label="Añadir ${escape(p.name)} a la bolsa" ${p.stock <= 0 ? 'disabled' : ''}>+</button></div><p class="product-category">${escape(p.category?.name || 'Otros')}</p><button class="product-name" data-detail="${escape(p.id)}">${escape(p.name)}</button><p class="price">${money(p.price)}${p.stock <= 0 ? ' · Agotado' : ''}</p></article>`).join('') : '<p class="empty">No encontramos productos. Prueba otra búsqueda o categoría.</p>';
}
function renderCart() {
  const entries = Object.entries(cart).map(([id,quantity]) => ({product:products.find(p => p.id === id),quantity})).filter(e => e.product);
  $('#cart-count').textContent = entries.reduce((sum,e) => sum+e.quantity,0);
  $('#subtotal').textContent = money(entries.reduce((sum,e) => sum+e.quantity*e.product.price,0));
  $('#cart-items').innerHTML = entries.length ? entries.map(({product:p,quantity}) => `<div class="cart-line">${imageMarkup(p)}<div><p>${escape(p.name)}</p><p>${money(p.price)}</p><div class="quantity"><button data-minus="${escape(p.id)}" aria-label="Quitar una unidad de ${escape(p.name)}">−</button><span>${quantity}</span><button data-add="${escape(p.id)}" aria-label="Añadir una unidad de ${escape(p.name)}">+</button></div></div></div>`).join('') : '<p class="empty">Tu bolsa está esperando su primer descubrimiento.</p>';
  try { localStorage.setItem(`orbita-cart-${mode}`, JSON.stringify(cart)); } catch { /* Storage may be unavailable in private mode. */ }
}
function add(id) { const p = products.find(p => p.id === id); if(!p) return; if((cart[id] || 0) >= p.stock) return notify('No hay más unidades disponibles.'); cart[id] = (cart[id] || 0)+1; renderCart(); notify('Añadido a tu bolsa'); }
function showDetail(id) { const p = products.find(p => p.id === id); if(!p) return; $('#detail-content').innerHTML = `<div class="detail-grid">${imageMarkup(p)}<div><p class="eyebrow">${escape(p.category?.name || 'Colección Orbita')}</p><h2>${escape(p.name)}</h2><p>${escape(p.description)}</p><p>${money(p.price)}</p><p>${p.stock > 0 ? `${p.stock} disponibles` : 'Agotado'}</p><button class="primary" data-add="${escape(p.id)}" ${p.stock <= 0 ? 'disabled' : ''}>Añadir a mi bolsa +</button></div></div>`; $('#detail').showModal(); }
document.addEventListener('click', event => {
  const button = event.target.closest('button'); if(!button) return;
  if(button.dataset.add) add(button.dataset.add);
  if(button.dataset.minus) { const id = button.dataset.minus; cart[id]--; if(cart[id] <= 0) delete cart[id]; renderCart(); }
  if(button.dataset.detail) showDetail(button.dataset.detail);
  if(button.dataset.close) document.getElementById(button.dataset.close).close();
  if(button.dataset.filter) { category = button.dataset.filter; renderFilters(); renderProducts(); }
  if(button.dataset.category) { category = button.dataset.category; renderFilters(); renderProducts(); $('#catalogo').scrollIntoView({behavior:'smooth'}); }
});
$('#cart-open').addEventListener('click', () => $('#cart').showModal());
$('#search').addEventListener('input',renderProducts); $('#sort').addEventListener('change',renderProducts);
$('#year').textContent = new Date().getFullYear();
async function init() {
  products = []; cart = {};
  const api = String(window.ORBITA_CONFIG?.apiUrl || '').replace(/\/$/,'');
  if(!api) { products = demo; $('#catalog-status').textContent = 'Catálogo de demostración · Descubre cómo se verá tu tienda.'; }
  else {
    mode = `live-${api}`; $('#catalog-status').textContent = 'Cargando catálogo…';
    try {
      let page = 1;
      while(true) {
        const response = await fetch(`${api}/products?page=${page}&limit=100`, {signal:AbortSignal.timeout(15000)});
        if(!response.ok) throw new Error('API error'); const batch = await response.json();
        if(!Array.isArray(batch)) throw new Error('Invalid catalog');
        products.push(...batch.filter(p => p && typeof p.id === 'string' && typeof p.name === 'string' && Number.isFinite(Number(p.price)) && Number(p.price) >= 0).map(p => ({...p,price:Number(p.price),stock:Math.max(0,Number(p.stock)||0)})));
        if(batch.length < 100) break; if(++page > 100) throw new Error('Catalog limit exceeded');
      }
      $('#catalog-status').textContent = products.length ? '' : 'Tu catálogo está vacío. Añade productos desde la API para empezar.';
    } catch { products = []; $('#catalog-status').textContent = 'No pudimos conectar con la tienda. Comprueba la conexión y recarga la página.'; }
  }
  try { const saved = JSON.parse(localStorage.getItem(`orbita-cart-${mode}`) || '{}'); for(const p of products) { const n = Number(saved?.[p.id]); if(Number.isInteger(n) && n > 0 && p.stock > 0) cart[p.id] = Math.min(n,p.stock); } } catch { cart = {}; }
  renderFilters(); renderProducts(); renderCart();
}
init();
