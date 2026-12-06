const products = [
  {id:1,name:'Polo Essential',category:'Polos',style:'casual',price:39.90,tag:'BÁSICO',sizes:['S','M','L','XL'],description:'Algodón suave para acompañarte a diario.',image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80'},
  {id:2,name:'Camisa Oxford',category:'Camisas',style:'elegante',price:89.90,tag:'FAVORITO',sizes:['S','M','L'],description:'Un clásico versátil con acabado limpio.',image:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80'},
  {id:3,name:'Hoodie Urban',category:'Abrigos',style:'casual',price:109.90,tag:'NUEVO',sizes:['M','L','XL'],description:'Abrigo ligero con un toque urbano.',image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80'},
  {id:4,name:'Pantalón Relax',category:'Pantalones',style:'casual',price:79.90,tag:'CÓMODO',sizes:['S','M','L','XL'],description:'Corte relajado para looks cotidianos.',image:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80'},
  {id:5,name:'Blazer Modern',category:'Abrigos',style:'elegante',price:159.90,tag:'DESTACADO',sizes:['S','M','L'],description:'Una silueta elegante para ocasiones especiales.',image:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80'},
  {id:6,name:'Polo Sport',category:'Polos',style:'deportivo',price:49.90,tag:'ACTIVO',sizes:['S','M','L','XL'],description:'Ligero y cómodo para moverte con libertad.',image:'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=80'},
  {id:7,name:'Camisa Casual',category:'Camisas',style:'casual',price:69.90,tag:'VERSÁTIL',sizes:['S','M','L','XL'],description:'Una prenda fácil de combinar y llevar.',image:'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=80'},
  {id:8,name:'Jogger Active',category:'Pantalones',style:'deportivo',price:99.90,tag:'MOVIMIENTO',sizes:['S','M','L','XL'],description:'Ajuste cómodo para entrenar o descansar.',image:'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80'}
];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const cartPanel = document.getElementById('cartPanel');
const overlay = document.getElementById('overlay');
const toast = document.getElementById('toast');
let activeCategory = 'Todos';
let cart = loadCart();
let toastTimer;

function loadCart(){
  try { return JSON.parse(localStorage.getItem('puntoModaCart') || '[]'); }
  catch { return []; }
}
function saveCart(){
  try { localStorage.setItem('puntoModaCart', JSON.stringify(cart)); }
  catch { /* El carrito sigue funcionando durante la sesión aunque el navegador bloquee el almacenamiento. */ }
}
function money(value){return `S/ ${value.toFixed(2)}`;}
function safeImage(url,name){return `<img src="${url}" alt="${name}" loading="lazy" onerror="this.style.display='none'">`;}

function renderProducts(list = products){
  const term = searchInput.value.trim().toLocaleLowerCase('es');
  let visible = list.filter(p => (activeCategory === 'Todos' || p.category === activeCategory) && `${p.name} ${p.category} ${p.description}`.toLocaleLowerCase('es').includes(term));
  const sort = sortSelect.value;
  if(sort === 'low') visible.sort((a,b)=>a.price-b.price);
  if(sort === 'high') visible.sort((a,b)=>b.price-a.price);
  if(sort === 'name') visible.sort((a,b)=>a.name.localeCompare(b.name,'es'));
  productGrid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <div class="product-image-wrap">${safeImage(p.image,p.name)}<span class="product-tag">${p.tag}</span></div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <div class="product-name-row"><span class="product-name">${p.name}</span><span class="product-price">${money(p.price)}</span></div>
        <p class="product-desc">${p.description}</p>
        <div class="product-bottom"><span class="size-label">Tallas: ${p.sizes.join(' · ')}</span><button class="add-button" data-add="${p.id}">+ AGREGAR</button></div>
      </div>
    </article>`).join('') : `<div class="no-results"><b>No encontramos esa prenda.</b><span>Prueba con otra búsqueda o categoría.</span></div>`;
}

function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'),2300);
}
function addToCart(id){
  const product = products.find(p=>p.id===Number(id));
  if(!product) return;
  const existing = cart.find(item=>item.id===product.id);
  if(existing) existing.quantity += 1;
  else cart.push({id:product.id,quantity:1});
  saveCart(); renderCart(); showToast(`${product.name} se agregó a tu bolsa.`);
}
function updateQuantity(id,change){
  const item = cart.find(i=>i.id===Number(id));
  if(!item) return;
  item.quantity += change;
  if(item.quantity <= 0) cart = cart.filter(i=>i.id!==Number(id));
  saveCart(); renderCart();
}
function removeFromCart(id){cart=cart.filter(i=>i.id!==Number(id));saveCart();renderCart();}
function renderCart(){
  const count = cart.reduce((sum,item)=>sum+item.quantity,0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTitleCount').textContent = `(${count})`;
  const total = cart.reduce((sum,item)=>{const p=products.find(x=>x.id===item.id);return sum+(p?p.price*item.quantity:0);},0);
  document.getElementById('cartSubtotal').textContent = money(total);
  document.getElementById('cartEmpty').hidden = count>0;
  document.getElementById('cartSummary').hidden = count===0;
  document.getElementById('cartItems').innerHTML = cart.map(item=>{
    const p=products.find(x=>x.id===item.id); if(!p) return '';
    return `<div class="cart-row">${safeImage(p.image,p.name)}<div><h4>${p.name}</h4><small>${p.category}</small><strong>${money(p.price*item.quantity)}</strong><div class="quantity-control"><button data-quantity="${p.id}" data-change="-1" aria-label="Quitar una unidad">−</button><span>${item.quantity}</span><button data-quantity="${p.id}" data-change="1" aria-label="Agregar una unidad">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Eliminar ${p.name}">×</button></div>`;
  }).join('');
}
function openCart(){cartPanel.classList.add('open');cartPanel.setAttribute('aria-hidden','false');overlay.classList.add('show');document.body.style.overflow='hidden';}
function closeCart(){cartPanel.classList.remove('open');cartPanel.setAttribute('aria-hidden','true');overlay.classList.remove('show');document.body.style.overflow='';}

// Árbol de decisiones: estilo → presupuesto → talla → productos compatibles.
function decisionTree({style,budget,size}){
  let candidateProducts;
  if(style === 'elegante'){
    candidateProducts = products.filter(p=>p.style==='elegante' || (p.style==='casual' && p.category==='Camisas'));
  } else if(style === 'deportivo'){
    candidateProducts = products.filter(p=>p.style==='deportivo');
  } else {
    candidateProducts = products.filter(p=>p.style==='casual');
  }
  const maxBudget = Number(budget);
  if(maxBudget === 60) candidateProducts = candidateProducts.filter(p=>p.price<=60);
  else if(maxBudget === 120) candidateProducts = candidateProducts.filter(p=>p.price<=120);
  candidateProducts = candidateProducts.filter(p=>p.sizes.includes(size));
  if(candidateProducts.length < 2){
    const additional = products.filter(p=>p.sizes.includes(size) && p.price<=maxBudget && !candidateProducts.some(c=>c.id===p.id));
    candidateProducts = [...candidateProducts,...additional];
  }
  return candidateProducts.slice(0,4);
}

filterButtons.forEach(button=>button.addEventListener('click',()=>{
  filterButtons.forEach(b=>b.classList.remove('active'));
  button.classList.add('active'); activeCategory=button.dataset.category; renderProducts();
}));
searchInput.addEventListener('input',()=>renderProducts());
sortSelect.addEventListener('change',()=>renderProducts());
productGrid.addEventListener('click',event=>{const button=event.target.closest('[data-add]');if(button)addToCart(button.dataset.add);});
document.getElementById('openCart').addEventListener('click',openCart);
document.getElementById('closeCart').addEventListener('click',closeCart);
document.getElementById('continueShopping').addEventListener('click',closeCart);
overlay.addEventListener('click',closeCart);
document.getElementById('cartItems').addEventListener('click',event=>{
  const quantityButton=event.target.closest('[data-quantity]');
  const removeButton=event.target.closest('[data-remove]');
  if(quantityButton) updateQuantity(quantityButton.dataset.quantity,Number(quantityButton.dataset.change));
  if(removeButton) removeFromCart(removeButton.dataset.remove);
});
document.getElementById('checkoutButton').addEventListener('click',()=>{
  showToast('Demostración: conecta un medio de pago o WhatsApp para recibir pedidos reales.');
});

document.getElementById('recommendForm').addEventListener('submit',event=>{
  event.preventDefault();
  const style=document.getElementById('styleChoice').value;
  const budget=document.getElementById('budgetChoice').value;
  const size=document.getElementById('sizeChoice').value;
  const results=decisionTree({style,budget,size});
  const styleLabels={casual:'casual',elegante:'elegante',deportivo:'deportivo'};
  document.getElementById('resultMessage').textContent=`Estilo ${styleLabels[style]}, talla ${size}.`;
  const grid=document.getElementById('recommendGrid');
  grid.innerHTML=results.length ? results.map(p=>`<div class="recommend-item">${safeImage(p.image,p.name)}<div><b>${p.name}</b><small>${money(p.price)}</small><button type="button" data-recommend-add="${p.id}">+ AGREGAR</button></div></div>`).join('') : `<p class="product-desc">No encontramos coincidencias exactas. Prueba con otro presupuesto o talla.</p>`;
  document.getElementById('decisionResult').hidden=false;
  document.querySelector('.privacy-note').hidden=true;
});
document.getElementById('recommendGrid').addEventListener('click',event=>{const button=event.target.closest('[data-recommend-add]');if(button)addToCart(button.dataset.recommendAdd);});
document.getElementById('resetQuiz').addEventListener('click',()=>{
  document.getElementById('decisionResult').hidden=true;
  document.querySelector('.privacy-note').hidden=false;
});
const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const isOpen=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(isOpen));menuToggle.textContent=isOpen?'×':'☰';});
mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';}));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeCart();});

renderProducts();
renderCart();
