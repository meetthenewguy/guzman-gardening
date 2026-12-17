'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
if(menu&&nav){
 const media=matchMedia('(max-width:850px)');
 function toggle(open){nav.hidden=!open;menu.setAttribute('aria-expanded',String(open));}
 function sync(){menu.hidden=!media.matches;toggle(!media.matches);}
 sync();media.addEventListener('change',sync);
 menu.addEventListener('click',()=>toggle(nav.hidden));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&media.matches&&!nav.hidden){toggle(false);menu.focus();}});
 nav.addEventListener('click',e=>{if(media.matches&&e.target.closest('a'))toggle(false);});
}
const form=document.querySelector('#quote');
if(form){
 form.hidden=false;
 const phone=form.elements.phone,email=form.elements.email,name=form.elements.name,details=form.elements.details,service=form.elements.service,status=document.querySelector('#status'),copy=document.querySelector('#copy');
 const requested=new URLSearchParams(location.search).get('service');
 if(requested&&[...service.options].some(o=>o.value===requested))service.value=requested;
 phone.setAttribute('aria-describedby','contact-hint');email.setAttribute('aria-describedby','contact-hint');
 function clear(){phone.setCustomValidity('');name.setCustomValidity('');details.setCustomValidity('');status.textContent='';}
 for(const field of [phone,email,name,details])field.addEventListener('input',clear);
 function message(){
   clear();
   if(!name.value.trim())name.setCustomValidity('Enter your name.');
   if(!details.value.trim())details.setCustomValidity('Tell us briefly about your project.');
   if(!phone.value.trim()&&!email.value.trim())phone.setCustomValidity('Enter a phone number or email.');
   if(!form.reportValidity()){status.textContent='Please complete the highlighted field before continuing.';return null;}
   const data=new FormData(form);
   return ['Name: '+data.get('name').trim(),'Phone: '+data.get('phone').trim(),'Email: '+data.get('email').trim(),'Town / ZIP: '+data.get('city').trim(),'Service: '+service.options[service.selectedIndex].text,'','Project details:',data.get('details').trim()].join('\n');
 }
 form.addEventListener('submit',e=>{e.preventDefault();const body=message();if(body===null)return;status.textContent='Your email app should open. Send the draft there, or call or text us if it does not open.';location.href='mailto:guzgardening@gmail.com?subject='+encodeURIComponent('Landscaping quote inquiry')+'&body='+encodeURIComponent(body);});
 if(navigator.clipboard&&window.isSecureContext){copy.hidden=false;copy.addEventListener('click',async()=>{const body=message();if(body===null)return;try{await navigator.clipboard.writeText(body);status.textContent='Inquiry copied. Paste it into your email or text message.';}catch{status.textContent='Copy was unavailable. Use the email draft or call us.';}});}
}
const quick=document.querySelector('.mobile-actions'),hero=document.querySelector('.hero');
if(quick){
 const mobileMedia=matchMedia('(max-width:850px)');
 function updateQuick(){quick.hidden=!mobileMedia.matches||!!(hero&&hero.getBoundingClientRect().bottom>70);}
 updateQuick();mobileMedia.addEventListener('change',updateQuick);
 if(hero&&'IntersectionObserver' in window){const observer=new IntersectionObserver(updateQuick,{rootMargin:'-70px 0px 0px 0px'});observer.observe(hero);}else if(hero){window.addEventListener('scroll',updateQuick,{passive:true});}
}
