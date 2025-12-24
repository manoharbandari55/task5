const p=PRODUCTS.find(x=>x.id==localStorage.pid);
document.getElementById('pdp').innerHTML=`
<img src="${p.image}" style="width:300px">
<h2>${p.title}</h2>
<p>${p.desc}</p>
<h3>₹${p.price}</h3>
<button onclick="alert('Added to cart')">Add to Cart</button>
`;
