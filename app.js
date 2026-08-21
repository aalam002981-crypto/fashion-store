const products=[
{id:1,name:"Classic Black T-Shirt",cat:"T-Shirts",price:499,emoji:"👕"},
{id:2,name:"Premium White T-Shirt",cat:"T-Shirts",price:549,emoji:"👕"},
{id:3,name:"Blue Slim Jeans",cat:"Jeans",price:999,emoji:"👖"},
{id:4,name:"Black Regular Jeans",cat:"Jeans",price:899,emoji:"👖"},
{id:5,name:"Cotton Lower",cat:"Lower",price:599,emoji:"🩳"},
{id:6,name:"Sports Lower",cat:"Lower",price:649,emoji:"🩳"},
{id:7,name:"Casual Shirt",cat:"Shirts",price:799,emoji:"👔"},
{id:8,name:"Checked Shirt",cat:"Shirts",price:749,emoji:"👔"},
{id:9,name:"Winter Hoodie",cat:"Hoodies",price:1099,emoji:"🧥"},
{id:10,name:"Street Jacket",cat:"Jackets",price:1499,emoji:"🧥"}];
let cart=JSON.parse(localStorage.getItem("fashion_cart")||"[]"),category="";
function renderProducts(){const q=(document.getElementById("search").value||"").toLowerCase();const list=products.filter(p=>(!category||p.cat===category)&&p.name.toLowerCase().includes(q));document.getElementById("grid").innerHTML=list.map(p=>`<article class="card"><div class="photo">${p.emoji}</div><div class="info"><span class="muted">${p.cat}</span><h3>${p.name}</h3><div class="price">₹${p.price}</div><button class="add" onclick="addToCart(${p.id})">Add to Cart</button></div></article>`).join("")}
function setCategory(c){category=c;document.getElementById("products").scrollIntoView();renderProducts()}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();openCart()}
function saveCart(){localStorage.setItem("fashion_cart",JSON.stringify(cart));document.getElementById("cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0)}
function openCart(){document.getElementById("cartModal").style.display="flex";const el=document.getElementById("cartItems");el.innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="row"><span>${p.emoji} ${p.name} × ${x.qty}</span><b>₹${p.price*x.qty}</b></div>`}).join(""):"<p>Your cart is empty.</p>";document.getElementById("cartTotal").textContent=cart.reduce((a,x)=>a+products.find(p=>p.id===x.id).price*x.qty,0)}
function closeCart(){document.getElementById("cartModal").style.display="none"}
function checkout(){if(!cart.length)return alert("Cart is empty");closeCart();document.getElementById("checkoutModal").style.display="flex"}
function closeCheckout(){document.getElementById("checkoutModal").style.display="none"}
function placeOrder(e){e.preventDefault();const total=cart.reduce((a,x)=>a+products.find(p=>p.id===x.id).price*x.qty,0);const order={id:"FASH"+Date.now(),customer:document.getElementById("customerName").value,phone:document.getElementById("customerPhone").value,address:document.getElementById("customerAddress").value,payment:document.getElementById("payment").value,items:cart,total,createdAt:new Date().toISOString()};const orders=JSON.parse(localStorage.getItem("fashion_orders")||"[]");orders.push(order);localStorage.setItem("fashion_orders",JSON.stringify(orders));cart=[];saveCart();closeCheckout();alert("Order placed! Order ID: "+order.id)}
renderProducts();saveCart();