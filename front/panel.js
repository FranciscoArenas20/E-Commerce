const account = $('#account');
const panel = $('#account-content');
const apiOrigin = String(window.ORBITA_CONFIG?.apiUrl || '').replace(/\/$/, '');
const sessionKey = `orbita-session-${apiOrigin}`;
let session = null, activeTab = 'overview', userPage = 1, panelRevision = 0;
try { session = JSON.parse(sessionStorage.getItem(sessionKey) || 'null'); } catch {}
function logout() { session = null; try { sessionStorage.removeItem(sessionKey); } catch {} $('#account-open').textContent = 'Mi cuenta ↗'; }
function validSession() { if (!session || session.expires <= Date.now()) { logout(); return false; } return true; }
function saveSession(data) {
  if (!data.token || !data.user?.id) throw new Error('La API no devolvió una sesión válida.');
  const payload = JSON.parse(atob(data.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
  session = {token:data.token,user:data.user,expires:payload.exp*1000};
  try { sessionStorage.setItem(sessionKey, JSON.stringify(session)); } catch {}
  $('#account-open').textContent = `${session.user.name} ↗`;
}
async function apiRequest(path, {method = 'GET', body, authenticated = true} = {}) {
  if (!apiOrigin) throw new Error('La tienda no está conectada. Configura la API para usar tu cuenta.');
  const headers = {};
  if (authenticated) { if (!validSession()) throw new Error('Inicia sesión para continuar.'); headers.Authorization = `Bearer ${session.token}`; }
  if (body && !(body instanceof FormData)) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(body); }
  let response;
  try { response = await fetch(`${apiOrigin}${path}`, {method,headers,body,signal:AbortSignal.timeout(30000)}); }
  catch { throw new Error('No pudimos conectar con la tienda. Comprueba tu conexión e inténtalo de nuevo.'); }
  const text = await response.text(); let result; try { result = JSON.parse(text); } catch { result = text; }
  if (!response.ok) {
    if (response.status === 401) logout();
    const message = Array.isArray(result?.message) ? result.message.join(' · ') : result?.message;
    throw new Error(message || (response.status === 500 ? 'La operación no se pudo completar. Revisa los datos o inténtalo más tarde.' : `Error ${response.status}`));
  }
  return result;
}
const field = (name,label,{type='text',value='',required=true,attrs=''}={}) => `<label>${escape(label)}<input name="${name}" type="${type}" value="${escape(value)}" ${required?'required':''} ${attrs}></label>`;
const feedback = '<p class="form-feedback" role="status" aria-live="polite"></p>';
const action = (label) => `${feedback}<button class="primary" type="submit">${label} ↗</button>`;
function addressFields(user={}) { return field('address','Dirección',{value:user.address||'',attrs:'minlength="3" maxlength="80" autocomplete="street-address"'})+field('phone','Teléfono',{type:'tel',value:user.phone||'',attrs:'pattern="[0-9]{5,15}" autocomplete="tel"'})+field('country','País',{value:user.country||'',attrs:'minlength="5" maxlength="20" autocomplete="country-name"'})+field('city','Ciudad',{value:user.city||'',attrs:'minlength="5" maxlength="20" autocomplete="address-level2"'}); }
function passwordField(required=true) { return field('password',required?'Contraseña':'Nueva contraseña (opcional)',{type:'password',required,attrs:'minlength="8" maxlength="15" autocomplete="new-password"'})+'<small class="field-help">8–15 caracteres, con mayúscula, minúscula, número y símbolo.</small>'; }
function registrationFields() { return field('name','Nombre',{attrs:'minlength="3" maxlength="8" autocomplete="name"'})+field('email','Correo electrónico',{type:'email',attrs:'maxlength="50" autocomplete="email"'})+passwordField()+field('confirmPassword','Repite la contraseña',{type:'password',attrs:'autocomplete="new-password"'})+addressFields(); }
function authView(register=false) {
  panelRevision++;
  panel.innerHTML = `<div class="auth-panel"><p class="eyebrow">TU UNIVERSO ORBITA</p><h2>${register?'Crea tu cuenta':'Qué bueno verte de nuevo.'}</h2><p class="panel-intro">${register?'Guarda tus datos y empieza a crear tus pedidos.':'Accede a tu perfil y sigue tus pedidos desde un solo lugar.'}</p><div class="panel-tabs"><button data-auth="login" class="${!register?'active':''}">Iniciar sesión</button><button data-auth="register" class="${register?'active':''}">Registrarme</button></div><form data-form="${register?'register':'login'}" class="panel-form">${register?registrationFields():field('email','Correo electrónico',{type:'email',attrs:'autocomplete="email"'})+field('password','Contraseña',{type:'password',attrs:'autocomplete="current-password"'})}${action(register?'Crear cuenta':'Entrar')}</form></div>`;
}
function shell() {
  const admin = session.user.isAdmin;
  const tabs = [['overview','Resumen'],['orders','Pedidos'],['profile','Mi perfil'],...(admin?[['products','Productos'],['categories','Categorías'],['users','Usuarios']]:[])];
  panel.innerHTML = `<div class="panel-header"><p class="eyebrow">${admin?'ADMINISTRACIÓN':'MI ESPACIO'} / ORBITA</p><h2>Hola, ${escape(session.user.name)}.</h2><p class="panel-intro">${admin?'Tu tienda, organizada. Gestiona el catálogo, los clientes y sus pedidos.':'Todo lo que necesitas, dentro de tu órbita.'}</p></div><div class="panel-layout"><aside class="panel-sidebar">${tabs.map(([id,label])=>`<button data-tab="${id}" class="${activeTab===id?'active':''}">${label} <span>↗</span></button>`).join('')}<button data-logout>Cerrar sesión</button></aside><section id="panel-view" aria-live="polite"><p class="empty">Cargando…</p></section></div>`;
}
function orderCards(orders) {
  return orders.length ? orders.map(order=>`<button class="order-card" data-order="${escape(order.id)}"><span><strong>Pedido #${escape(order.id.slice(0,8))}</strong><small>${new Date(order.date).toLocaleString('es')} · Registrado</small></span><strong>${money(order.orderDetail?.price||0)} ↗</strong></button>`).join('') : '<div class="panel-empty">Todavía no hay pedidos. Añade productos a tu bolsa para crear el primero.</div>';
}
async function showPanel(tab=activeTab) {
  if (!validSession()) return authView();
  activeTab=tab; const revision=++panelRevision; shell(); const view=$('#panel-view');
  try {
    let html='';
    if(tab==='overview') {
      const orders=await apiRequest('/orders');
      html=`<div class="stat-grid"><div><span>Pedidos registrados</span><strong>${orders.length}</strong></div><div><span>Total de pedidos</span><strong>${money(orders.reduce((n,o)=>n+Number(o.orderDetail?.price||0),0))}</strong></div><div><span>Tu cuenta</span><strong>${session.user.isAdmin?'Administrador':'Cliente'}</strong></div></div><h3>Tu actividad reciente</h3>${orderCards(orders.slice(0,4))}<p class="field-help">Los pedidos registran tu selección. No incluyen pago en línea ni seguimiento de envíos.</p>`;
    } else if(tab==='orders') {
      const orders=await apiRequest('/orders');
      html=`<div class="panel-section-title"><h3>${session.user.isAdmin?'Todos los pedidos':'Mis pedidos'}</h3><button class="secondary" data-new-order>Nuevo pedido +</button></div><form data-form="lookup" class="inline-form">${field('id','Buscar pedido por ID',{attrs:'placeholder="UUID del pedido"'})}<button class="secondary">Consultar</button></form>${orderCards(orders)}`;
    } else if(tab==='profile') {
      const user=await apiRequest(`/users/${session.user.id}`);
      html=`<h3>Mi perfil</h3><p>${escape(user.name)} · ${escape(user.email)}</p><form class="panel-form two-columns" data-form="profile" data-id="${escape(user.id)}">${addressFields(user)}${passwordField(false)}${action('Guardar cambios')}</form><div class="danger-zone"><h3>Eliminar cuenta</h3><p>La eliminación es permanente. Si tienes pedidos asociados, la cuenta debe conservarse para mantener su historial.</p><button class="danger" data-delete-user="${escape(user.id)}">Eliminar mi cuenta</button></div>`;
    } else if(tab==='products' && session.user.isAdmin) {
      const list=await loadProducts();
      html=`<div class="panel-section-title"><h3>Catálogo · ${list.length}</h3><button class="secondary" data-edit-product="new">Nuevo producto +</button></div><div class="table-wrap"><table><thead><tr><th>Producto</th><th>Precio</th><th>Stock</th><th>Gestionar</th></tr></thead><tbody>${list.map(p=>`<tr><td>${escape(p.name)}<small>${escape(p.category?.name||'')}</small></td><td>${money(p.price)}</td><td>${p.stock}</td><td><button class="text-button" data-edit-product="${escape(p.id)}">Editar</button><button class="text-button" data-image="${escape(p.id)}">Imagen</button><button class="text-button danger" data-delete-product="${escape(p.id)}">Eliminar</button></td></tr>`).join('')}</tbody></table></div>${!list.length?'<p class="panel-empty">Aún no hay productos. Crea el primero.</p>':''}`;
    } else if(tab==='categories' && session.user.isAdmin) {
      const categories=await apiRequest('/categories');
      html=`<h3>Categorías</h3><p class="panel-intro">Categorías disponibles para organizar los productos.</p><div class="category-list">${categories.map(c=>`<div><strong>${escape(c.name)}</strong><span>${c.products?.length||0} productos</span></div>`).join('')}</div><div class="danger-zone"><h3>Catálogo inicial</h3><p>Estas acciones cargan las categorías y productos predefinidos del proyecto. La carga de productos puede actualizar sus precios, imágenes y stock.</p><button class="secondary" data-seed="categories">Cargar categorías iniciales</button><button class="secondary" data-seed="products">Cargar productos iniciales</button></div>`;
    } else if(tab==='users' && session.user.isAdmin) {
      const users=await apiRequest(`/users?page=${userPage}&limit=10`);
      html=`<div class="panel-section-title"><h3>Usuarios</h3><button class="secondary" data-new-user>Nuevo usuario +</button></div><div class="table-wrap"><table><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Acciones</th></tr></thead><tbody>${users.map(u=>`<tr><td>${escape(u.name)}</td><td>${escape(u.email)}</td><td>${u.isAdmin?'Admin':'Cliente'}</td><td><button class="text-button" data-user="${escape(u.id)}">Ver / editar</button><button class="text-button danger" data-delete-user="${escape(u.id)}">Eliminar</button></td></tr>`).join('')}</tbody></table></div><div class="pagination"><button class="secondary" data-page="-1" ${userPage===1?'disabled':''}>Anterior</button><span>Página ${userPage}</span><button class="secondary" data-page="1" ${users.length<10?'disabled':''}>Siguiente</button></div>`;
    }
    if(revision===panelRevision) view.innerHTML=html;
  } catch(error) { if(revision===panelRevision) view.innerHTML=`<p class="form-feedback error" role="alert">${escape(error.message)}</p><button class="secondary" data-tab="${activeTab}">Reintentar</button>`; }
}
async function loadProducts() {
  let result=[],page=1;
  while(page<=100) { const batch=await apiRequest(`/products?page=${page++}&limit=100`,{authenticated:false}); if(!Array.isArray(batch)) throw new Error('Respuesta de catálogo inválida'); result.push(...batch); if(batch.length<100) break; }
  return result;
}
function subview(html) { panelRevision++; $('#panel-view').innerHTML=`<button class="text-button" data-tab="${activeTab}">← Volver</button>${html}`; }
async function orderDetail(id) {
  const order=await apiRequest(`/orders/${encodeURIComponent(id)}`);
  const items=order.orderDetail?.items||order.orderDetail?.products?.map(p=>({...p,quantity:1}))||[];
  subview(`<p class="eyebrow">PEDIDO REGISTRADO</p><h3>#${escape(order.id)}</h3><p>${new Date(order.date).toLocaleString('es')}</p><div class="table-wrap"><table><thead><tr><th>Producto</th><th>Cantidad</th><th>Precio unitario</th><th>Total</th></tr></thead><tbody>${items.map(p=>`<tr><td>${escape(p.name)}</td><td>${p.quantity}</td><td>${money(p.price)}</td><td>${money(p.price*p.quantity)}</td></tr>`).join('')}</tbody></table></div><h3>Total: ${money(order.orderDetail?.price||0)}</h3><p class="field-help">Pedido registrado. No se ha procesado ningún pago.</p>`);
}
async function editProduct(id) {
  const categories=await apiRequest('/categories'); const p=id==='new'?{}:await apiRequest(`/products/${encodeURIComponent(id)}`);
  subview(`<h3>${id==='new'?'Nuevo producto':'Editar producto'}</h3><form class="panel-form two-columns" data-form="product" data-id="${escape(id)}">${field('name','Nombre',{value:p.name||'',attrs:'maxlength="50"'})}<label>Descripción<textarea name="description" required rows="4">${escape(p.description||'')}</textarea></label>${field('price','Precio (USD)',{type:'number',value:p.price??'',attrs:'min="0" step="0.01"'})}${field('stock','Unidades disponibles',{type:'number',value:p.stock??'',attrs:'min="0" step="1"'})}<label>Categoría<select name="category" required><option value="">Selecciona una categoría</option>${categories.map(c=>`<option value="${escape(c.id)}" ${c.id===p.category?.id?'selected':''}>${escape(c.name)}</option>`).join('')}</select></label>${!categories.length?'<p class="field-help">Carga las categorías iniciales en la pestaña Categorías.</p>':''}${action('Guardar producto')}</form>`);
}
async function checkout() {
  if(!apiOrigin || mode==='demo') throw new Error('Los productos de demostración no se pueden pedir. Conecta el catálogo real.');
  if(!Object.keys(cart).length) throw new Error('Añade al menos un producto a tu bolsa.');
  $('#cart').close(); if(!account.open) account.showModal();
  if(!validSession()) { authView(); return; }
  activeTab='orders'; shell();
  const entries=Object.entries(cart).map(([id,quantity])=>({product:products.find(p=>p.id===id),quantity})).filter(e=>e.product);
  subview(`<h3>Confirma tu pedido</h3><p>Revisa las cantidades antes de registrarlo. No se realizará ningún cobro.</p><ul class="checkout-list">${entries.map(({product:p,quantity})=>`<li><span>${escape(p.name)} × ${quantity}</span><strong>${money(p.price*quantity)}</strong></li>`).join('')}</ul><h3>Total: ${money(entries.reduce((sum,e)=>sum+e.product.price*e.quantity,0))}</h3><form data-form="order" class="panel-form">${session.user.isAdmin?field('customer','ID del cliente (opcional)',{required:false,attrs:'placeholder="Vacío: crear para mi cuenta"'}):''}${action('Confirmar pedido')}</form>`);
}
panel.addEventListener('submit', async event=>{
  event.preventDefault(); const form=event.target; const button=form.querySelector('button[type="submit"], button:not([type])'); if(button?.disabled) return;
  const data=Object.fromEntries(new FormData(form)); const message=form.querySelector('.form-feedback');
  if(button) button.disabled=true; if(message){message.textContent='Procesando…';message.className='form-feedback';}
  try {
    if(['register','new-user'].includes(form.dataset.form)) {
      if(data.password!==data.confirmPassword) throw new Error('Las contraseñas no coinciden.'); data.phone=Number(data.phone);
      await apiRequest(form.dataset.form==='register'?'/auth/signup':'/users',{method:'POST',body:data,authenticated:form.dataset.form!=='register'});
      if(form.dataset.form==='register') { saveSession(await apiRequest('/auth/login',{method:'POST',body:{email:data.email,password:data.password},authenticated:false})); await showPanel('overview'); }
      else await showPanel('users'); notify('Cuenta creada');
    } else if(form.dataset.form==='login') { saveSession(await apiRequest('/auth/login',{method:'POST',body:data,authenticated:false})); await showPanel('overview'); }
    else if(form.dataset.form==='profile') { data.phone=Number(data.phone); if(!data.password) delete data.password; await apiRequest(`/users/${form.dataset.id}`,{method:'PUT',body:data}); notify('Datos actualizados'); await showPanel(activeTab); }
    else if(form.dataset.form==='lookup') await orderDetail(data.id.trim());
    else if(form.dataset.form==='product') { data.price=Number(data.price);data.stock=Number(data.stock); await apiRequest(form.dataset.id==='new'?'/products':`/products/${form.dataset.id}`,{method:form.dataset.id==='new'?'POST':'PUT',body:data}); await init(); await showPanel('products');notify('Producto guardado'); }
    else if(form.dataset.form==='image') {
      const file=form.querySelector('input[type="file"]').files[0]; if(!file || file.size>200000) throw new Error('Selecciona una imagen de hasta 200 KB.');
      if(!['image/jpeg','image/png','image/webp'].includes(file.type)) throw new Error('Usa JPG, PNG o WebP.');
      const body=new FormData();body.append('file',file);await apiRequest(`/file/uploadImage/${form.dataset.id}`,{method:'POST',body});await init();await showPanel('products');notify('Imagen actualizada');
    } else if(form.dataset.form==='order') {
      const selected=Object.entries(cart).map(([id,quantity])=>({id,quantity})); if(!selected.length) throw new Error('La bolsa está vacía.');
      const order=await apiRequest('/orders',{method:'POST',body:{id:data.customer?.trim()||session.user.id,products:selected}});
      if(!order?.id) throw new Error('La API no confirmó el pedido.');
      cart={};renderCart();await init();await orderDetail(order.id);notify('Pedido registrado');
    }
  } catch(error) { if(message){message.textContent=error.message;message.classList.add('error');} else notify(error.message); }
  finally { if(button) button.disabled=false; }
});
panel.addEventListener('click', async event=>{
  const b=event.target.closest('button');if(!b || b.type==='submit' && b.closest('form')) return;
  try {
    if(b.dataset.auth) authView(b.dataset.auth==='register');
    if(b.dataset.tab) await showPanel(b.dataset.tab);
    if(b.hasAttribute('data-logout')) { logout();authView(); }
    if(b.dataset.order) await orderDetail(b.dataset.order);
    if(b.hasAttribute('data-new-order')) { account.close();$('#cart').showModal(); }
    if(b.dataset.editProduct) await editProduct(b.dataset.editProduct);
    if(b.dataset.image) subview(`<h3>Imagen del producto</h3><p>JPG, PNG o WebP · máximo 200 KB.</p><form data-form="image" data-id="${escape(b.dataset.image)}" class="panel-form"><label>Seleccionar imagen<input name="file" type="file" accept="image/jpeg,image/png,image/webp" required></label>${action('Subir imagen')}</form>`);
    if(b.dataset.deleteProduct && confirm('¿Eliminar este producto? Esta acción es permanente.')) { await apiRequest(`/products/delete/${b.dataset.deleteProduct}`,{method:'PUT'});await init();await showPanel('products'); }
    if(b.dataset.seed && confirm(b.dataset.seed==='products'?'Se cargarán los productos iniciales y pueden reemplazarse precios y stock. ¿Continuar?':'¿Cargar las categorías iniciales?')) { b.disabled=true;await apiRequest(`/${b.dataset.seed}/seeder`);await init();await showPanel('categories');notify('Carga completada'); }
    if(b.dataset.page) { userPage=Math.max(1,userPage+Number(b.dataset.page));await showPanel('users'); }
    if(b.hasAttribute('data-new-user')) subview(`<h3>Nuevo usuario</h3><form data-form="new-user" class="panel-form two-columns">${registrationFields()}${action('Crear usuario')}</form>`);
    if(b.dataset.user) { const u=await apiRequest(`/users/${b.dataset.user}`);subview(`<h3>${escape(u.name)}</h3><p>${escape(u.email)} · ${u.isAdmin?'Administrador':'Cliente'}</p><p class="field-help">ID: ${escape(u.id)} · ${u.orders?.length||0} pedidos</p><form data-form="profile" data-id="${escape(u.id)}" class="panel-form two-columns">${addressFields(u)}${passwordField(false)}${action('Guardar cambios')}</form>`); }
    if(b.dataset.deleteUser && confirm('¿Eliminar esta cuenta permanentemente?')) { await apiRequest(`/users/${b.dataset.deleteUser}`,{method:'DELETE'});if(b.dataset.deleteUser===session.user.id){logout();authView();}else await showPanel('users');notify('Cuenta eliminada'); }
  } catch(error) { notify(error.message); b.disabled=false; }
});
$('#account-open').addEventListener('click',()=>{account.showModal();showPanel();});
$('#checkout').addEventListener('click',()=>checkout().catch(e=>notify(e.message)));
if(validSession()) $('#account-open').textContent=`${session.user.name} ↗`;
