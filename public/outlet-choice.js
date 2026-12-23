(()=>{'use strict';
const select=document.getElementById('orderOutlet'),status=document.getElementById('outletStatus');
if(!select)return;
const key='sandwedges-outlet',ref=[{id:'rdc',name:'RDC, Raj Nagar'},{id:'rne',name:'Raj Nagar Extension'}];
let locations=ref,known=false,preferred='rdc';
try{preferred=localStorage.getItem(key)||preferred}catch{}
const incoming=new URLSearchParams(location.search).get('outlet');
if(incoming&&/^[a-zA-Z0-9_-]{1,80}$/.test(incoming))preferred=incoming;
if(!/^[a-zA-Z0-9_-]{1,80}$/.test(preferred))preferred='rdc';
if(!ref.some(o=>o.id===preferred)){const option=document.createElement('option');option.value=preferred;option.textContent='Selected outlet';select.append(option)}
const current=()=>select.value;
const active=()=>locations.find(o=>o.id===current());
const canOrder=()=>known&&active()?.open_now===true;
function save(){try{localStorage.setItem(key,current())}catch{}}
function show(){const item=active();status.textContent=!known?'Live availability will be checked before ordering.':!item?'This outlet is not available. Choose another outlet.':item.open_now?'Accepting orders at this outlet.':'This outlet is not taking online orders now. Choose another outlet or try later.';}
function changed(){save();show();window.dispatchEvent(new Event('sw-outlet-change'))}
select.value=preferred;save();show();
select.addEventListener('change',changed);
window.swOutletChoice={current,canOrder};
window.addEventListener('sw-live-catalogue',e=>{
 const data=e.detail?.outlets;if(!Array.isArray(data))return;
 const previous=current();locations=data.filter(o=>o&&typeof o.id==='string'&&typeof o.name==='string');known=true;
 select.replaceChildren();
 for(const o of locations){const option=document.createElement('option');option.value=o.id;option.textContent=o.name+(o.open_now?'':' · Not taking orders');select.append(option)}
 if(!locations.some(o=>o.id===previous)){const option=document.createElement('option');option.value=previous;option.textContent=(ref.find(o=>o.id===previous)?.name||'Selected outlet')+' · Unavailable';select.append(option)}
 select.value=previous;changed();
});
})();