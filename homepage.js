const products = [
  {id:1,name:"Alternator Assembly",category:"Electrical",price:6800,stock:7,img:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400",desc:"Charging system, for Toyota Vios / Innova"},
  {id:2,name:"Starter Motor",category:"Electrical",price:5400,stock:6,img:"https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400",desc:"Heavy duty starter, quick start"},
  {id:3,name:"Engine Oil 4L Fully Synthetic",category:"Engine",price:1800,stock:22,img:"https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=400",desc:"5W-30, protects engine, pang-change oil"},
  {id:4,name:"Radiator Assembly",category:"Engine",price:4200,stock:9,img:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400",desc:"Aluminum radiator, anti-overheat"},
  {id:5,name:"Water Pump",category:"Engine",price:2100,stock:11,img:"https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400",desc:"Coolant pump, prevents overheat"},
  {id:6,name:"Timing Belt Kit",category:"Engine",price:2800,stock:13,img:"https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400",desc:"With tensioner & bearing"},
  {id:7,name:"Fuel Pump Assembly",category:"Engine",price:3600,stock:8,img:"https://images.unsplash.com/photo-1632731354492-4f1e4f0e0b1e?w=400",desc:"Fuel delivery, for gasoline engine"},
  {id:8,name:"Fuel Injector Set 4pcs",category:"Engine",price:4900,stock:10,img:"https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400",desc:"Better fuel spray, tipid sa gas"},
  {id:9,name:"Brake Caliper Front",category:"Brakes",price:3200,stock:10,img:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400",desc:"Front caliper, pang-preno"},
  {id:10,name:"Brake Master Cylinder",category:"Brakes",price:2600,stock:8,img:"https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400",desc:"Brake pressure, safe preno"},
  {id:11,name:"Brake Hose Set",category:"Brakes",price:950,stock:22,img:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400",desc:"Brake fluid hose, durable"},
  {id:12,name:"Shock Absorber Front Pair",category:"Tires",price:5200,stock:12,img:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400",desc:"Smooth ride, no tagtag"},
  {id:13,name:"CV Joint Axle",category:"Tires",price:3100,stock:10,img:"https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400",desc:"No more lagutok pag liliko"},
  {id:14,name:"Wheel Bearing Hub",category:"Tires",price:1750,stock:16,img:"https://images.unsplash.com/photo-1542362567-b07e54358753?w=400",desc:"No ugong, smooth ikot"},
  {id:15,name:"AC Compressor",category:"Accessories",price:8900,stock:5,img:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400",desc:"Malamig agad, pang-car aircon"},
  {id:16,name:"Condenser Fan Motor",category:"Accessories",price:2400,stock:12,img:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400",desc:"For car aircon system"},
  {id:17,name:"Side Mirror Power Adjust",category:"Accessories",price:1850,stock:15,img:"https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=400",desc:"Left / Right, with signal light"},
  {id:18,name:"Tail Light Assembly LED",category:"Accessories",price:2950,stock:11,img:"https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=400",desc:"LED, mas maliwanag sa gabi"},
  {id:19,name:"Exhaust Muffler Stainless",category:"Accessories",price:3300,stock:8,img:"https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400",desc:"Deep sound, stainless"},
  {id:20,name:"Horn Bosch Dual Tone",category:"Accessories",price:950,stock:30,img:"https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400",desc:"Malakas, pang-warning"}
];

let cart = [];
let discountType = "";
let currentCat = "All";
let orders = [];
let users = [{name:"Demo Bes",email:"bes@gmail.com",pass:"1234",isFirst:true,orderCount:0}];
let currentUser = null;

try {
  const savedUsers = JSON.parse(localStorage.getItem('carsentials_users'));
  const savedOrders = JSON.parse(localStorage.getItem('carsentials_orders'));
  const savedCurrent = JSON.parse(localStorage.getItem('carsentials_current'));
  if (savedUsers && savedUsers.length) users = savedUsers;
  if (savedOrders) orders = savedOrders;
  if (savedCurrent) currentUser = users.find(u => u.email === savedCurrent.email) || null;
} catch(e){}

function saveData(){
  try {
    localStorage.setItem('carsentials_users', JSON.stringify(users));
    localStorage.setItem('carsentials_orders', JSON.stringify(orders));
    localStorage.setItem('carsentials_current', JSON.stringify(currentUser));
  } catch(e){}
}

function isDecember(){ return new Date().getMonth() === 11; }

function getTotals(){
  let sub = cart.reduce((a,c)=>a+c.price*c.qty,0);
  let disc = 0;
  if(discountType==="SANTA20") disc = Math.round(sub*0.20);
  if(discountType==="FIRST15") disc = Math.round(sub*0.15);
  return {sub, disc, total: sub-disc};
}

function openAuth(mode){ document.getElementById('authOverlay').style.display="flex"; switchAuth(mode||'login'); }
function closeAuth(){ document.getElementById('authOverlay').style.display="none"; document.getElementById('authMsg').innerText=""; }
function switchAuth(mode){
  document.getElementById('tabLogin').classList.toggle('active',mode==='login');
  document.getElementById('tabRegister').classList.toggle('active',mode==='register');
  document.getElementById('loginForm').style.display = mode==='login' ? "block" : "none";
  document.getElementById('registerForm').style.display = mode==='register' ? "block" : "none";
  document.getElementById('authTitle').innerText = mode==='login' ? "LOGIN, BES!" : "REGISTER, BES!";
  document.getElementById('authSub').innerText = mode==='login' ? "Welcome back, bes!" : "Bago ka, bes? Register ka, bes! May FIRST15 ka, bes!";
  document.getElementById('authMsg').innerText="";
}

function doRegister(){
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const pass = document.getElementById('regPass').value;
  const pass2 = document.getElementById('regPass2').value;
  const agree = document.getElementById('regAgree').checked;
  const msg = document.getElementById('authMsg');
  if(!name||!email||!pass){ msg.innerText="Bes, fill up mo lahat, bes!"; msg.style.color="#e60000"; return; }
  if(pass.length<4){ msg.innerText="Bes, password mo at least 4 chars, bes!"; msg.style.color="#e60000"; return; }
  if(pass!==pass2){ msg.innerText="Bes, hindi magkapareho password, bes!"; msg.style.color="#e60000"; return; }
  if(!agree){ msg.innerText="Bes, check mo agree, bes!"; msg.style.color="#e60000"; return; }
  if(users.find(u=>u.email===email)){ msg.innerText="Bes, may account na yan, bes! Login ka na, bes!"; msg.style.color="#e60000"; return; }
  const newUser = {name, email, pass, isFirst:true, orderCount:0};
  users.push(newUser); currentUser = newUser; saveData(); updateAuthUI();
  msg.innerText="Yehey, bes! Registered ka na, bes!"; msg.style.color="green";
  document.getElementById('firstTimeCheck').checked = true;
  setTimeout(()=>{ closeAuth(); showToast("Welcome, "+name+", bes!"); },800);
}

function doLogin(){
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass = document.getElementById('loginPass').value;
  const msg = document.getElementById('authMsg');
  if(!email||!pass){ msg.innerText="Bes, lagay mo email at password, bes!"; msg.style.color="#e60000"; return; }
  const user = users.find(u=>u.email===email && u.pass===pass);
  if(!user){ msg.innerText="Mali, bes! Check mo email/password, bes!"; msg.style.color="#e60000"; return; }
  currentUser = user; saveData(); updateAuthUI();
  msg.innerText="Yehey, bes! Naka-login ka na, bes!"; msg.style.color="green";
  setTimeout(()=>{ closeAuth(); showToast("Welcome back, "+user.name+", bes!"); },600);
}

function logout(){ currentUser=null; saveData(); updateAuthUI(); showToast("Logged out ka na, bes!"); }

function updateAuthUI(){
  const authBtns = document.getElementById('authButtons');
  const userBox = document.getElementById('userBox');
  const heroWelcome = document.getElementById('heroWelcome');
  if(currentUser){
    authBtns.style.display="none"; userBox.style.display="flex";
    document.getElementById('userName').innerText = currentUser.name.split(" ")[0];
    heroWelcome.innerText = "Hi, "+currentUser.name+", bes! • "+(currentUser.isFirst ? "First Time ka, bes! May FIRST15 ka, bes!" : "Welcome back, bes!");
    document.getElementById('cartUserLine').innerText = "Logged in as: "+currentUser.name+" ("+currentUser.email+")";
    document.getElementById('firstTimeCheck').checked = currentUser.isFirst;
  } else {
    authBtns.style.display="flex"; userBox.style.display="none";
    heroWelcome.innerText = "Checkered Flag Theme • Automotive Parts • Pang-Karera, Bes!";
    document.getElementById('cartUserLine').innerText = "Guest ka, bes! Login ka, bes!";
  }
  updateCart();
}

function goHome(){
  currentCat="All";
  document.getElementById('category').value="All";
  document.getElementById('search').value="";
  document.getElementById('backBar').style.display="none";
  document.querySelectorAll('.cat-btn').forEach(b=>{ b.classList.toggle('active', b.dataset.cat==="All"); });
  render(); window.scrollTo({top:0, behavior:"smooth"});
}

function selectCategory(cat){
  currentCat=cat;
  document.getElementById('category').value=cat;
  document.querySelectorAll('.cat-btn').forEach(b=>{ b.classList.toggle('active', b.dataset.cat===cat); });
  const backBar = document.getElementById('backBar');
  if(cat==="All"){ backBar.style.display="none"; } else { backBar.style.display="flex"; document.getElementById('currentCat').innerText=cat; }
  render();
  document.getElementById('productGrid').scrollIntoView({behavior:"smooth"});
}

function clickSanta(){ applyDiscountType('SANTA20', true); }

function applyDiscountType(code, fromSanta=false){
  const msg = document.getElementById('promoMsg');
  if(code==="SANTA20"){
    if(!isDecember()){
      document.getElementById('popupTitle').innerText="SORRY, BES!";
      document.getElementById('santaPopupText').innerText="December lang, bes! Dec 1-31 lang, bes!";
      document.getElementById('popupCode').innerText="SANTA20 • Dec 1-31";
      document.getElementById('santaPopup').classList.add('show');
      return;
    }
    discountType="SANTA20";
    document.getElementById('promoCode').value="SANTA20";
    msg.innerText="Yehey! SANTA20 20% OFF na, bes!"; msg.style.color="green";
    document.getElementById('popupTitle').innerText="YEHEY, BES!";
    document.getElementById('santaPopupText').innerText="Nakuha mo Santa Discount, bes! 20% OFF na!";
    document.getElementById('popupCode').innerText="SANTA20 • Dec 1-31";
    if(fromSanta) document.getElementById('santaPopup').classList.add('show');
    updateDiscountButtons(); updateCart(); showToast("Santa Discount 20% OFF, Bes!");
  }
  if(code==="FIRST15"){
    const sub = cart.reduce((a,c)=>a+c.price*c.qty,0);
    if(sub<15000){
      msg.innerText="Bes, need P15,000 minimum, bes! Kulang ka pa P"+(15000-sub).toLocaleString()+", bes!"; msg.style.color="#e60000";
      document.getElementById('popupTitle').innerText="KULANG PA, BES!";
      document.getElementById('santaPopupText').innerText="Need P15,000 minimum, bes!";
      document.getElementById('popupCode').innerText="FIRST15 • Min P15,000";
      document.getElementById('santaPopup').classList.add('show');
      return;
    }
    if(currentUser && !currentUser.isFirst){
      msg.innerText="Bes, hindi ka na first time, bes!"; msg.style.color="#e60000"; return;
    }
    discountType="FIRST15";
    document.getElementById('promoCode').value="FIRST15";
    msg.innerText="Yehey! FIRST15 15% OFF na, bes!"; msg.style.color="green";
    updateDiscountButtons(); updateCart(); showToast("First Time Discount 15% OFF, Bes!");
  }
}

function updateDiscountButtons(){
  document.getElementById('btnSanta').classList.toggle('active',discountType==="SANTA20");
  document.getElementById('btnFirst').classList.toggle('active',discountType==="FIRST15");
}
function closeSantaPopup(){ document.getElementById('santaPopup').classList.remove('show'); document.getElementById('cartBox').style.display="block"; }
function showToast(text){
  const t=document.getElementById('toast');
  t.innerText=text||"Discount Applied, Bes!";
  t.classList.add('show');
  setTimeout(()=>{t.classList.remove('show')},2500);
}
function render(){
  const q=document.getElementById('search').value.toLowerCase();
  const grid=document.getElementById('productGrid');
  grid.innerHTML="";
  products.filter(p=>(currentCat==="All"||p.category===currentCat)&&p.name.toLowerCase().includes(q)).forEach(p=>{
    grid.innerHTML+=`<div class="card"><div class="card-top"></div><img src="${p.img}" onerror="this.src='https://via.placeholder.com/300?text=Car+Part'"><span class="cat">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="price">P${p.price.toLocaleString()}</div><div class="stock">Stock: ${p.stock} pcs</div><button class="add" onclick="addToCart(${p.id})">Add to Cart</button></div>`;
  });
  if(grid.innerHTML===""){
    grid.innerHTML=`<p style="grid-column:1/-1;text-align:center;padding:20px">Walang nahanap, bes! <button onclick="goHome()" style="padding:8px 12px;background:#000;color:#fff;border:none;font-weight:900;cursor:pointer">BACK TO HOMEPAGE</button></p>`;
  }
}
function addToCart(id){
  const prod=products.find(p=>p.id===id);
  if(!prod || prod.stock<=0){ showToast("Out of stock, bes!"); return; }
  const item=cart.find(c=>c.id===id);
  if(item) item.qty++; else cart.push({...prod,qty:1});
  prod.stock--; updateCart(); render();
}
function updateCart(){
  document.getElementById('cartCount').innerText=cart.reduce((a,c)=>a+c.qty,0);
  const box=document.getElementById('cartItems');
  const t=getTotals();
  box.innerHTML=cart.length===0?"<p>Empty pa cart mo, bes!</p>":"";
  cart.forEach(c=>{
    box.innerHTML+=`<div class="cart-item"><span>${c.name} x${c.qty}</span><span>P${(c.price*c.qty).toLocaleString()} <button class="remove" onclick="removeItem(${c.id})">X</button></span></div>`;
  });
  document.getElementById('subtotalLine').innerText=cart.length>0?"Subtotal: P"+t.sub.toLocaleString():"";
  let discLabel="";
  if(discountType==="SANTA20") discLabel="Santa Discount -20%: -P"+t.disc.toLocaleString();
  if(discountType==="FIRST15") discLabel="First Time Discount -15%: -P"+t.disc.toLocaleString();
  document.getElementById('discountLine').innerText=discountType&&cart.length>0?discLabel:"";
  if(discountType==="FIRST15"&&t.sub<15000){
    document.getElementById('minMsg').innerText="Bumaba ka sa P15k, bes!";
    discountType=""; updateDiscountButtons();
  } else { document.getElementById('minMsg').innerText=""; }
  if(t.sub<15000&&t.sub>0){ document.getElementById('minMsg').innerText+=" • Para sa FIRST15, need mo pa P"+(15000-t.sub).toLocaleString()+", bes!"; }
  document.getElementById('total').innerText="Total: P"+t.total.toLocaleString();
}
function removeItem(id){
  const idx=cart.findIndex(c=>c.id===id);
  if(idx===-1) return;
  const prod=products.find(p=>p.id===id);
  if(prod) prod.stock+=cart[idx].qty;
  cart.splice(idx,1); updateCart(); render();
}
function applyPromo(){
  const code=document.getElementById('promoCode').value.trim().toUpperCase();
  if(code==="SANTA20"||code==="FIRST15"){ applyDiscountType(code); }
  else { document.getElementById('promoMsg').innerText="Mali code, bes! SANTA20 o FIRST15 lang, bes!"; document.getElementById('promoMsg').style.color="#e60000"; }
}
function toggleCart(){
  const b=document.getElementById('cartBox');
  document.getElementById('supportBox').style.display="none";
  document.getElementById('historyBox').style.display="none";
  b.style.display=b.style.display==="block"?"none":"block";
}
function toggleSupport(){
  const s=document.getElementById('supportBox');
  document.getElementById('cartBox').style.display="none";
  document.getElementById('historyBox').style.display="none";
  s.style.display=s.style.display==="block"?"none":"block";
}
function toggleHistory(){
  const h=document.getElementById('historyBox');
  document.getElementById('cartBox').style.display="none";
  document.getElementById('supportBox').style.display="none";
  const box=document.getElementById('historyItems');
  let myOrders=orders;
  if(currentUser){ myOrders=orders.filter(o=>o.userEmail===currentUser.email); }
  if(myOrders.length===0){ box.innerHTML="<p>Walang order pa, bes!</p>"; }
  else { box.innerHTML=myOrders.map(o=>`<div style="border:2px solid #000;padding:10px;margin-bottom:8px"><b>${o.id}</b> • ${o.date}<br>${o.items} • <b>P${o.total.toLocaleString()}</b><br><small>${o.discount}</small></div>`).join(""); }
  h.style.display=h.style.display==="block"?"none":"block";
}
function sendChat(){
  const input=document.getElementById('chatInput');
  const text=input.value.trim();
  if(!text) return;
  const box=document.getElementById('chatBox');
  box.innerHTML+=`<div class="chat-msg">Bes: ${text}</div><div class="chat-msg agent">Noted, bes!</div>`;
  input.value="";
}
function quickHelp(type){
  const box=document.getElementById('chatBox');
  let reply="";
  if(type==='login') reply="Click LOGIN sa taas, bes!";
  if(type==='order') reply="Click Add to Cart, bes! Tapos Checkout, bes!";
  box.innerHTML+=`<div class="chat-msg agent">${reply}</div>`;
}
function checkout(){
  if(cart.length===0){ showToast("Empty pa cart mo, bes!"); return; }
  const t=getTotals();
  let html="";
  cart.forEach(c=>{ html+=`<div class="receipt-item"><span>${c.name}<br><small>x${c.qty} • P${c.price.toLocaleString()}</small></span><span>P${(c.price*c.qty).toLocaleString()}</span></div>`; });
  document.getElementById('rItems').innerHTML=html;
  document.getElementById('rSub').innerText="P"+t.sub.toLocaleString();
  document.getElementById('rDisc').innerText="-P"+t.disc.toLocaleString();
  document.getElementById('rTotal').innerText="P"+t.total.toLocaleString();
  let label="No Discount";
  if(discountType==="SANTA20") label="SANTA20 - 20% OFF";
  if(discountType==="FIRST15") label="FIRST15 - 15% OFF (First Time, Min 15k)";
  document.getElementById('rDiscountLabel').innerText=label;
  const custName=currentUser?currentUser.name+" ("+currentUser.email+")":"Bes / Walk-in (Guest)";
  document.getElementById('rCustomer').innerText=custName;
  const orderId="CS-"+Math.floor(1000+Math.random()*9000);
  document.getElementById('rOrder').innerText=orderId;
  document.getElementById('rDate').innerText=new Date().toLocaleString();
  document.getElementById('receiptOverlay').style.display="flex";
  document.getElementById('cartBox').style.display="none";
  orders.unshift({id:orderId,date:new Date().toLocaleString(),items:cart.map(c=>c.name+" x"+c.qty).join(", "),total:t.total,discount:label,userEmail:currentUser?currentUser.email:"guest"});
  if(currentUser){ currentUser.isFirst=false; currentUser.orderCount++; document.getElementById('firstTimeCheck').checked=false; }
  cart=[]; discountType=""; updateDiscountButtons();
  document.getElementById('promoCode').value=""; document.getElementById('promoMsg').innerText="";
  saveData(); updateCart(); updateAuthUI();
}
function closeReceipt(){ document.getElementById('receiptOverlay').style.display="none"; }

updateAuthUI();
render();
