'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
if(menu&&nav){
 const media=matchMedia('(max-width:850px)');
 function toggle(open){nav.hidden=!open;menu.setAttribute('aria-expanded',String(open));}
 function sync(){menu.hidden=!media.matches;toggle(!media.matches);}
 sync();media.addEventListener('change',sync);
 menu.addEventListener('click',()=>toggle(nav.hidden));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&media.matches&&!nav.hidden){toggle(false);menu.focus();}});
 nav.addEventListener('click',e=>{if(media.matches&&e.target.closest('a')){toggle(false);menu.focus();}});
}
const form=document.querySelector('#quote');
if(form){
 form.hidden=false;
 const phone=form.elements.phone,email=form.elements.email,status=document.querySelector('#status'),copy=document.querySelector('#copy');
 phone.setAttribute('aria-describedby','contact-hint');email.setAttribute('aria-describedby','contact-hint');
 function clear(){phone.setCustomValidity('');}
 phone.addEventListener('input',clear);email.addEventListener('input',clear);
 function message(){
   clear();
   if(!phone.value.trim()&&!email.value.trim()){phone.setCustomValidity('Enter a phone number or email.');}
   if(!form.reportValidity())return null;
   const data=new FormData(form);
   return ['Name: '+data.get('name'),'Phone: '+data.get('phone'),'Email: '+data.get('email'),'Town / ZIP: '+data.get('city'),'Service: '+data.get('service'),'','Project details:',data.get('details')].join('\n');
 }
 form.addEventListener('submit',e=>{e.preventDefault();const body=message();if(body===null)return;status.textContent='Your email app should open. Send the draft there, or call or text us if it does not open.';location.href='mailto:guzgardening@gmail.com?subject='+encodeURIComponent('Landscaping quote inquiry')+'&body='+encodeURIComponent(body);});
 if(navigator.clipboard&&window.isSecureContext){copy.hidden=false;copy.addEventListener('click',async()=>{const body=message();if(body===null)return;try{await navigator.clipboard.writeText(body);status.textContent='Inquiry copied. Paste it into your email or text message.';}catch{status.textContent='Copy was unavailable. Use the email draft or call us.';}});}
}
