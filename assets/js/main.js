const PHONE='919726407267';
const $=(s,r=document)=>r.querySelector(s);
const navToggle=$('.menu-btn'); if(navToggle) navToggle.addEventListener('click',()=>$('.nav-links')?.classList.toggle('open'));
const wa=(text='Hello BidTender4U, I need assistance with your consultancy services.')=>`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa||undefined));
const form=$('#quick-enquiry'); if(form) form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello BidTender4U, I have an enquiry.\nName: ${d.get('name')}\nMobile: ${d.get('mobile')}\nCompany: ${d.get('company')||'Not provided'}\nService: ${d.get('service')}\nCity: ${d.get('city')||'Not provided'}\nRequirement: ${d.get('message')||'Please contact me.'}`;window.open(wa(msg),'_blank','noopener');});
const year=$('#year');if(year)year.textContent=new Date().getFullYear();
