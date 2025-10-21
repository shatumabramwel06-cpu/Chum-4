
/* script.js - shared across pages */
const WHATSAPP_NUMBER = '254708895688'; // without +

const PRODUCTS = {
  electricals: [
    {id: 'E1', name: 'LED Bulb (9W) - Pack of 2', price:'KSh 600', img:'https://source.unsplash.com/600x400/?led,lightbulb'},
    {id: 'E2', name: 'Extension Cable 3m', price:'KSh 850', img:'https://source.unsplash.com/600x400/?extension,cable'},
    {id: 'E3', name: 'Socket Outlet (Double)', price:'KSh 450', img:'https://source.unsplash.com/600x400/?socket,switch'},
    {id: 'E4', name: 'Electrical Wire (Roll)', price:'KSh 1600', img:'https://source.unsplash.com/600x400/?electrical,wire'},
    {id: 'E5', name: 'Light Switch (Single)', price:'KSh 120', img:'https://source.unsplash.com/600x400/?light,switch'},
    {id: 'E6', name: 'Electric Kettle 1.7L', price:'KSh 2800', img:'https://source.unsplash.com/600x400/?kettle,electric'},
    {id: 'E7', name: 'Circuit Breaker (Mini)', price:'KSh 900', img:'https://source.unsplash.com/600x400/?circuit,breaker'}
  ],
  building: [
    {id:'B1', name:'Cement (50kg)', price:'KSh 700', img:'https://source.unsplash.com/600x400/?cement,construction'},
    {id:'B2', name:'Sawn Timber (per pc)', price:'KSh 450', img:'https://source.unsplash.com/600x400/?timber,wood'},
    {id:'B3', name:'Concrete Blocks (per pc)', price:'KSh 40', img:'https://source.unsplash.com/600x400/?concrete,block'},
    {id:'B4', name:'Nails (1kg)', price:'KSh 180', img:'https://source.unsplash.com/600x400/?nails,hardware'},
    {id:'B5', name:'Exterior Paint (5L)', price:'KSh 3200', img:'https://source.unsplash.com/600x400/?paint,roller'},
    {id:'B6', name:'Spade', price:'KSh 850', img:'https://source.unsplash.com/600x400/?spade,tool'}
  ]
};

function renderProductsList(list, containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML='';
  list.forEach(p=>{
    const card = document.createElement('div');
    card.className='product';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <h4>${p.name}</h4>
      <div class="price">${p.price}</div>
      <div style="margin-top:auto;display:flex;gap:8px;align-items:center">
        <button onclick="openWhatsAppOrder('${p.id}','${p.name}','${p.price}')" style="flex:1;background:var(--blue-500);color:white;padding:8px 10px;border-radius:8px;border:0;cursor:pointer">Order on WhatsApp</button>
        <a href="#" onclick="shareProduct('${p.name}');return false" style="padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.04);text-decoration:none;color:var(--muted)">Share</a>
      </div>
    `;
    container.appendChild(card);
  });
}

function openWhatsAppOrder(id, name, price){
  const text = encodeURIComponent(`Hello Chuma Hardware and Electronics, I would like to order: ${name} (ID:${id}). Price: ${price}. Please confirm availability and delivery/collection options. - [Your name]`);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,'_blank');
}

function shareProduct(name){
  if(navigator.share){
    navigator.share({title:'Chuma Hardware and Electronics', text:`Check out ${name} at Chuma Hardware and Electronics — Kamkuywa. Order via WhatsApp +254708895688`}).catch(()=>{});
  } else {
    alert('Copy this text to share: ' + `Check out ${name} — Order via WhatsApp +254708895688`);
  }
}

/* Auto-render depending on page */
document.addEventListener('DOMContentLoaded',()=>{
  // homepage featured (mix)
  const featuredList = [
    ...PRODUCTS.electricals.slice(0,3),
    ...PRODUCTS.building.slice(0,2)
  ];
  renderProductsList(featuredList, 'featuredProducts');

  // render product grids if present
  renderProductsList(PRODUCTS.electricals, 'electricalsGrid');
  renderProductsList(PRODUCTS.building, 'buildingGrid');
});
