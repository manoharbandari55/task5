let cart=[];
const box=document.getElementById('products');

function render(list){
 box.innerHTML='';
 list.forEach(p=>{
  box.innerHTML+=`
   <div class="card">
    <img src="${p.image}" alt="${p.title}">
    <h4>${p.title}</h4>
    <p>₹${p.price}</p>
    <button onclick="view(${p.id})">View</button>
    <button onclick="addCart(${p.id})">Add to Cart</button>
   </div>`;
 });
}

function filter(cat){
 if(cat==='All') render(PRODUCTS);
 else render(PRODUCTS.filter(p=>p.category===cat));
}

function view(id){
 localStorage.pid=id;
 location.href='pdp.html';
}

function addCart(id){
 cart.push(PRODUCTS.find(p=>p.id===id));
 document.getElementById('cartCount').innerText=cart.length;
}

function openCart(){
 const c=document.getElementById('cartItems');
 c.innerHTML='';
 cart.forEach(i=>c.innerHTML+=`<p>${i.title} - ₹${i.price}</p>`);
 document.getElementById('cart').style.display='block';
}

function closeCart(){
 document.getElementById('cart').style.display='none';
}

render(PRODUCTS);
