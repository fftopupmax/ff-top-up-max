// Edit these demo package names and prices before publishing.
// Prices below are examples only, not official Garena prices.
const packages = [
  {id:"p1",name:"100 Diamonds",detail:"Starter pack",price:"0.99"},
  {id:"p2",name:"310 Diamonds",detail:"Popular choice",price:"2.99"},
  {id:"p3",name:"520 Diamonds",detail:"Value pack",price:"4.99"},
  {id:"p4",name:"1060 Diamonds",detail:"Big saver",price:"9.99"},
  {id:"p5",name:"2180 Diamonds",detail:"Premium pack",price:"19.99"},
  {id:"p6",name:"Weekly Membership",detail:"Membership pack",price:"1.99"}
];
const grid = document.getElementById("packageGrid");
const select = document.getElementById("selectedPackage");
packages.forEach((p,i)=>{
  const card=document.createElement("article");
  card.className="package";
  card.innerHTML=`<div class="gem">◆</div><h3>${p.name}</h3><p>${p.detail}</p><strong>$${p.price}</strong><button type="button" data-id="${p.id}">Select package →</button>`;
  grid.appendChild(card);
  const opt=document.createElement("option");
  opt.value=p.id; opt.textContent=`${p.name} — $${p.price}`;
  select.appendChild(opt);
});
grid.addEventListener("click",e=>{
  const btn=e.target.closest("button[data-id]");
  if(!btn)return;
  select.value=btn.dataset.id;
  document.getElementById("order").scrollIntoView({behavior:"smooth"});
});
document.getElementById("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const uid=document.getElementById("playerUid").value.trim();
  const email=document.getElementById("email").value.trim();
  const chosen=packages.find(p=>p.id===select.value);
  if(!chosen)return;
  // Demo only: no data is sent to a server and no payment is taken.
  const demoId="DEMO-"+Math.random().toString(36).slice(2,8).toUpperCase();
  document.getElementById("orderResult").textContent=
    `Demo order created: ${demoId}. Package: ${chosen.name} ($${chosen.price}). UID: ${uid}. No payment was taken and this order was not sent to an admin.`;
  e.target.reset();
});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
