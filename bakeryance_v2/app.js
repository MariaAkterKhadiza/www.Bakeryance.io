/* ============ CONFIG (change first) ============ */
const PIN = "1234";                 // admin PIN
const KEY = "bakeryance_v5";
const IMG = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
const EMO = {Cakes:"🎂",Donuts:"🍩",Brownies:"🍫",Cookies:"🍪",Chocolates:"🍬"};
const emo = c => EMO[c] || "🧁";
/* sizes format → "label:price, label:price" */
const DEFAULT = {
 settings:{
  hero:IMG("photo-1578985545062-69928b1d9587",1000), about:IMG("photo-1551024601-bec78aea704b",1000), banner:IMG("photo-1586788680434-30d324b2d46f",900),
  cur:"৳", wa:"8801909047892", pay:"01909047892", msgr:"https://m.me/YOUR_PAGE_NAME",
  addr:"Paragram, Ashulia, Savar, Dhaka", phone:"+880 1909-047892", email:"hello@bakeryance.com", hours:"Message reply: 8:00 AM – 11:00 PM"
 },
 products:[
  {id:1,name:"Chocolate Truffle Cake",cat:"Cakes",tag:"Best Seller",sizes:"1 lb:1800, 2 lb:3400, 3 lb:5000",
   desc:"Three layers of cocoa sponge wrapped in silky dark chocolate ganache.",
   details:"This is the cake people order again and again. Three tender layers of deep cocoa sponge are brushed with chocolate syrup so every slice stays moist, then filled with whipped chocolate truffle cream and covered in a glossy dark ganache. Intensely chocolatey but never too sweet, it is made for birthdays, anniversaries and anyone who believes chocolate is a love language.",
   ingredients:"Premium cocoa, dark chocolate, fresh cream, butter, eggs, flour, sugar, vanilla.",care:"Keep refrigerated and serve at room temperature. Best within 3 days.",img:IMG("photo-1578985545062-69928b1d9587")},
  {id:2,name:"Red Velvet Cake",cat:"Cakes",tag:"",sizes:"1 lb:2000, 2 lb:3800, 3 lb:5500",
   desc:"Velvety crimson layers with tangy, creamy cheese frosting.",
   details:"Soft, buttery and beautifully red, our red velvet has a delicate cocoa note and a tender crumb that melts as you bite. Each layer is spread with smooth cream cheese frosting whose light tang balances the sweetness perfectly. A showstopper on any celebration table, and a lovely choice for couples, anniversaries and Eid gatherings.",
   ingredients:"Flour, buttermilk, cocoa, cream cheese, butter, eggs, sugar, natural colour.",care:"Keep refrigerated. Best within 3 days.",img:IMG("photo-1586788680434-30d324b2d46f")},
  {id:3,name:"Strawberry Cream Cake",cat:"Cakes",tag:"",sizes:"1 lb:1900, 2 lb:3600",
   desc:"Cloud-light vanilla sponge with fresh cream and juicy strawberries.",
   details:"Light, fresh and wonderfully fruity. Fluffy vanilla sponge is layered with whipped fresh cream and sweet strawberry filling, then finished with a pretty cream swirl. It is the cake for sunny birthdays, baby showers and anyone who prefers a dessert that feels bright rather than heavy.",
   ingredients:"Flour, eggs, fresh cream, strawberries, butter, sugar, vanilla.",care:"Keep refrigerated. Best on the same or next day.",img:IMG("photo-1565958011703-44f9829ba187")},
  {id:4,name:"Glazed Donuts",cat:"Donuts",tag:"Fan Favorite",sizes:"Box of 4:650, Box of 6:950",
   desc:"Pillowy, golden donuts dipped in a sweet vanilla glaze.",
   details:"Our donuts are made from a slow-rested dough, which gives them that soft, airy, pull-apart texture. Each one is fried fresh, drained and dipped in a thin vanilla glaze that sets with a gentle shine. Simple, nostalgic and impossible to stop at one. Perfect with tea or coffee, or as a treat for the whole office.",
   ingredients:"Flour, milk, butter, yeast, eggs, sugar, vanilla glaze.",care:"Best eaten the same day. Store airtight at room temperature.",img:IMG("photo-1551024601-bec78aea704b")},
  {id:5,name:"Nutella Filled Donuts",cat:"Donuts",tag:"",sizes:"Box of 4:900, Box of 6:1300",
   desc:"Soft sugar-dusted donuts filled to the brim with creamy Nutella.",
   details:"Pillowy donuts rolled in sugar and generously piped full of Nutella, so every bite is warm, creamy and chocolatey right to the centre. A true crowd-pleaser for kids and grown-ups alike. Order a box for a party, or ask for our gift packing for a sweet surprise.",
   ingredients:"Flour, milk, butter, yeast, eggs, Nutella, sugar.",care:"Best eaten the same day.",img:IMG("photo-1514517521153-1be72277b32f")},
  {id:6,name:"Fudge Brownie",cat:"Brownies",tag:"Must Try",sizes:"4 pcs:800, 9 pcs:1700, 16 pcs:2900",
   desc:"Dense, gooey chocolate brownie with a thin, crackly top.",
   details:"A proper fudgy brownie: dense, glossy and deeply chocolatey, with a paper-thin crackly crust and a soft, almost molten centre. We bake it with real dark chocolate and take it out just as it sets, so it stays moist for days. Enjoy it warm with ice cream or cold straight from the fridge.",
   ingredients:"Dark chocolate, butter, eggs, sugar, flour, cocoa.",care:"Store airtight at room temperature for up to 4 days.",img:IMG("photo-1606313564200-e75d5e30476c")},
  {id:7,name:"Loaded Nutella Brownie",cat:"Brownies",tag:"",sizes:"4 pcs:1100, 9 pcs:2300",
   desc:"Our fudge brownie, swirled with Nutella and topped with toasted nuts.",
   details:"Everything you love about our fudge brownie, taken one step further. Ribbons of Nutella are swirled through the batter and roasted nuts are scattered on top for a satisfying crunch. Rich, indulgent and made to share (or not). Contains nuts.",
   ingredients:"Dark chocolate, butter, eggs, Nutella, roasted nuts, flour, sugar.",care:"Store airtight. Contains nuts. Best within 4 days.",img:IMG("photo-1564355808539-22fda35bed7e")},
  {id:8,name:"Choco Chip Cookies",cat:"Cookies",tag:"",sizes:"Box of 6:600, Box of 12:1100",
   desc:"Golden crisp edges, a chewy centre and generous chocolate chips.",
   details:"Baked in small batches, each cookie has golden crisp edges, a soft chewy middle and pockets of melted chocolate in every bite. We use brown sugar and real butter for that bakery-style caramel flavour. Packed fresh in a gift-ready box, they are ideal for tea time, lunchboxes and thank-you gifts.",
   ingredients:"Flour, butter, brown sugar, eggs, chocolate chips, vanilla.",care:"Keep in an airtight box for up to 5 days.",img:IMG("photo-1499636136210-6f4ee915583e")},
  {id:9,name:"Double Chocolate Cookies",cat:"Cookies",tag:"",sizes:"Box of 6:650, Box of 12:1200",
   desc:"Cocoa-rich cookies packed with melty chocolate chunks.",
   details:"For true chocolate lovers: a deep cocoa dough loaded with big chocolate chunks, baked until the edges set and the centre stays soft and fudgy. Slightly crisp outside, almost brownie-like inside. Pair it with a glass of cold milk and enjoy.",
   ingredients:"Flour, cocoa, butter, sugar, eggs, chocolate chunks.",care:"Keep in an airtight box for up to 5 days.",img:IMG("photo-1558961363-fa8fdf82db35")},
  {id:10,name:"Handmade Chocolate Box",cat:"Chocolates",tag:"Gift Idea",sizes:"9 pcs:900, 16 pcs:1600",
   desc:"A hand-picked box of milk, dark and filled chocolates, gift-ready.",
   details:"A beautiful assortment of handmade milk, dark and filled chocolates, made in small batches and packed in an elegant box. Smooth, rich and balanced, it is a thoughtful gift for Eid, birthdays, anniversaries or a simple thank you.",
   ingredients:"Cocoa butter, milk and dark chocolate, nuts, caramel, cream.",care:"Store in a cool, dry place away from sunlight.",img:IMG("photo-1549007994-cb92caebd54b")}
 ]
};
/* ============ CORE ============ */
const $ = (s, r = document) => r.querySelector(s);
const ready = f => document.addEventListener("DOMContentLoaded", f);
let db, cart = [];
function load(){
 try{db=JSON.parse(localStorage.getItem(KEY))}catch(e){db=null}
 if(!db||!db.products)db=JSON.parse(JSON.stringify(DEFAULT));
 db.settings={...DEFAULT.settings,...db.settings};
 try{cart=JSON.parse(localStorage.getItem(KEY+"_cart"))||[]}catch(e){cart=[]}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(db));localStorage.setItem(KEY+"_cart",JSON.stringify(cart))}catch(e){toast("Storage full – use smaller photos or URLs")}}
const money = n => db.settings.cur + Number(n).toLocaleString("en-US");
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sizes = p => String(p.sizes).split(",").map(x=>{const i=x.lastIndexOf(":");return{l:x.slice(0,i).trim(),p:parseFloat(x.slice(i+1))||0}}).filter(x=>x.l);
const priceText = p => {const v=sizes(p).map(s=>s.p);if(!v.length)return"";const a=Math.min(...v),b=Math.max(...v);return a===b?money(a):`${money(a)} – ${money(b)}`};
const getP = id => db.products.find(x=>x.id===+id);
const cats = () => [...new Set(db.products.map(p=>p.cat))];
const imgTag = p => p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" onerror="this.remove()">`:"";
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function card(p){return `<a class="card rv" href="product.html?id=${p.id}"><div class="im">${p.tag?`<span class="tag">${esc(p.tag)}</span>`:""}${emo(p.cat)}${imgTag(p)}</div>
 <div class="in"><span class="cat">${esc(p.cat)}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="cfoot"><b>${priceText(p)}</b><span class="more">View →</span></div></div></a>`}
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".rv:not(.in)").forEach(el=>io.observe(el))}
function readImage(file,max=900){return new Promise(res=>{const r=new FileReader();r.onload=e=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.8))};im.src=e.target.result};r.readAsDataURL(file)})}

/* ============ CART ============ */
function cartTotal(){return cart.reduce((t,i)=>{const p=getP(i.id),s=p&&sizes(p)[i.s];return t+(s?s.p*i.q:0)},0)}
function addCart(id,s,q=1){const i=cart.find(x=>x.id===+id&&x.s===s);i?i.q+=q:cart.push({id:+id,s,q});save();renderCart();toast("Added to cart")}
function qty(n,d){cart[n].q+=d;if(cart[n].q<=0)cart.splice(n,1);save();renderCart()}
function cartLines(){return cart.map((i,n)=>{const p=getP(i.id),s=p&&sizes(p)[i.s];if(!s)return"";
 return`<div class="ci"><div class="t">${emo(p.cat)}${imgTag(p)}</div><div class="m"><b>${esc(p.name)}</b><small>${esc(s.l)}</small><br>${money(s.p)}</div>
 <div class="qty"><button data-q="${n}" data-d="-1">−</button>${i.q}<button data-q="${n}" data-d="1">+</button></div></div>`}).join("")||`<p style="padding:30px 0;color:var(--muted)">Your cart is empty.</p>`}
function renderCart(){
 $("#cartCount").textContent=cart.reduce((t,i)=>t+i.q,0);
 $("#cartItems").innerHTML=cartLines();$("#cartTotal").textContent=money(cartTotal());
 const c=$("#coItems");if(c){c.innerHTML=cartLines();$("#coTotal").textContent=money(cartTotal())}
}
function drawer(o){$("#drawer").classList.toggle("show",o);$("#overlay").classList.toggle("show",o)}
function modal(id,o){$(id).classList.toggle("show",o);$("#overlay").classList.toggle("show",o)}
function closeAll(){document.querySelectorAll(".modal").forEach(m=>m.classList.remove("show"));drawer(false);$("#overlay").classList.remove("show")}

/* ============ LAYOUT (header + footer on every page) ============ */
const NAV=[["index.html","Home","home"],["menu.html","Menu","menu"],["how-to-order.html","How to Order","how"],["about.html","About","about"],["contact.html","Contact","contact"]];
function layout(){
 const pg=document.body.dataset.page,s=db.settings;
 document.body.insertAdjacentHTML("afterbegin",`<header><div class="container nav"><a href="index.html" class="brand">Bakeryance</a>
  <nav id="nav">${NAV.map(n=>`<a href="${n[0]}" class="${n[2]===pg?"on":""}">${n[1]}</a>`).join("")}</nav>
  <div class="actions"><button class="iconbtn" id="cartBtn">🛒 Cart <b id="cartCount">0</b></button><a class="btn sm hide-m" href="${esc(s.msgr)}" target="_blank">Order now</a><button class="burger" id="burger" aria-label="Menu">☰</button></div></div></header>`);
 document.body.insertAdjacentHTML("beforeend",`<footer><div class="container fg">
  <div><img src="logo.png" alt="Bakeryance" class="flogo"><p>Every Bite, A Little Happiness.</p></div>
  <div><h4>Explore</h4>${NAV.map(n=>`<a href="${n[0]}">${n[1]}</a>`).join("")}</div>
  <div><h4>Contact</h4><p>📍 ${esc(s.addr)}</p><p>📞 ${esc(s.phone)}</p><p>✉️ ${esc(s.email)}</p><p>🕒 ${esc(s.hours)}</p><p>💳 bKash / Nagad: ${esc(s.pay)}</p></div>
  <div><h4>Find us</h4><p style="opacity:.8">Search “Bakeryance” on:</p><a href="https://www.instagram.com/explore/search/keyword/?q=bakeryance" target="_blank">Instagram</a><a href="https://www.facebook.com/search/top?q=bakeryance" target="_blank">Facebook</a><a href="https://www.tiktok.com/search?q=bakeryance" target="_blank">TikTok</a><a href="admin.html" style="opacity:.5">Admin</a></div>
 </div><div class="copy">© ${new Date().getFullYear()} Bakeryance. All rights reserved.</div></footer>
 <a class="wa" href="https://wa.me/${esc(s.wa)}" target="_blank">💬 Order on WhatsApp</a><div class="overlay" id="overlay"></div>
 <aside class="drawer" id="drawer"><div class="dh"><h3>Your cart</h3><button class="iconbtn" id="closeCart">✕</button></div><div class="items" id="cartItems"></div>
  <div class="dfoot"><div class="total"><span>Total</span><span id="cartTotal"></span></div><small style="color:var(--muted)">Delivery in Dhaka: ৳100–৳500 by location, confirmed by message.</small><a class="btn wide" style="margin-top:12px" href="checkout.html">Checkout</a></div></aside>
 <div class="toast" id="toast"></div>`);
 $("#burger").onclick=()=>$("#nav").classList.toggle("show");
 $("#cartBtn").onclick=()=>drawer(true);$("#closeCart").onclick=()=>drawer(false);$("#overlay").onclick=closeAll;
 document.addEventListener("click",e=>{const t=e.target.closest("[data-q],[data-close]");if(!t)return;if(t.dataset.q!==undefined)qty(+t.dataset.q,+t.dataset.d);else closeAll()});
 renderCart();reveal();
 if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
}
load();ready(layout);
