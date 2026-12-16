const catalogue=[
{id:1,name:"Casque Nova",category:"Audio",price:79.90,icon:"🎧",wash:"#eef1ff",summary:"Un casque polyvalent pour écouter au quotidien.",features:["Confort pour les longues écoutes","Connexion sans fil (exemple)","Format pliable (exemple)"]},
{id:2,name:"Écouteurs Pulse",category:"Audio",price:49.90,icon:"🎵",wash:"#fceef1",summary:"Des écouteurs compacts pour les déplacements.",features:["Format léger","Boîtier de rangement","Commandes tactiles (exemple)"]},
{id:3,name:"Clavier Studio",category:"Informatique",price:89.00,icon:"⌨️",wash:"#edf7f0",summary:"Un clavier pensé pour le travail et la création.",features:["Touches confortables","Disposition compacte","Connexion USB (exemple)"]},
{id:4,name:"Lampe Halo",category:"Maison",price:34.50,icon:"💡",wash:"#fff5e8",summary:"Une lampe simple pour aménager un espace de travail.",features:["Éclairage réglable (exemple)","Design minimaliste","Faible encombrement"]}
];
let category="Tous";
const grid=document.querySelector("#products"),search=document.querySelector("#search");
const euros=n=>new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}).format(n);
function render(){
 const q=search.value.trim().toLocaleLowerCase("fr");
 const items=catalogue.filter(p=>(category==="Tous"||p.category===category)&&[p.name,p.category,p.summary].join(" ").toLocaleLowerCase("fr").includes(q));
 document.querySelector("#result-count").textContent=items.length+" produit"+(items.length>1?"s":"")+" à découvrir";
 document.querySelector("#empty").hidden=items.length>0;
 grid.innerHTML=items.map(p=>`<article class="card"><div class="product-art" style="--wash:${p.wash}">${p.icon}</div><div class="card-body"><span class="tag">${p.category}</span><h3>${p.name}</h3><p>${p.summary}</p><div class="price-row"><span class="price">${euros(p.price)}</span><button class="details" data-id="${p.id}">Détails ↗</button></div></div></article>`).join("");
 grid.querySelectorAll("[data-id]").forEach(btn=>btn.addEventListener("click",()=>showDetails(Number(btn.dataset.id))));
}
function showDetails(id){
 const p=catalogue.find(x=>x.id===id);
 document.querySelector("#detail-content").innerHTML=`<span class="tag">${p.category} · EXEMPLE</span><h2>${p.icon} ${p.name}</h2><p>${p.summary}</p><strong>Prix indicatif fictif : ${euros(p.price)}</strong><ul>${p.features.map(x=>"<li>"+x+"</li>").join("")}</ul><p>Ces informations sont uniquement illustratives. Vérifiez les caractéristiques et le prix auprès du vendeur avant tout achat.</p>`;
 document.querySelector("#details").showModal();
}
search.addEventListener("input",render);
document.querySelector("#clear").addEventListener("click",()=>{search.value="";render();search.focus()});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{category=btn.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===btn));render()}));
document.querySelector("#close").addEventListener("click",()=>document.querySelector("#details").close());
document.querySelector("#details").addEventListener("click",e=>{if(e.target.id==="details")e.target.close()});
document.querySelector("#year").textContent=new Date().getFullYear();
render();