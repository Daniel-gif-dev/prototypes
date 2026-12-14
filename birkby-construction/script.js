(function(){
var menu=document.querySelector('.menu'),nav=document.getElementById('links');
menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
var form=document.getElementById('quote-form'),note=document.getElementById('note');
form.addEventListener('submit',function(e){e.preventDefault();
var n=form.elements.name.value.trim(),p=form.elements.phone.value.trim();
if(!n||!p){note.textContent='Please add your name and phone number so we can reply.';return}
note.textContent='Thanks, '+n+'. This is a concept form, so nothing was sent. On the live site, your enquiry would go straight to the team.';form.reset()});
document.getElementById('yr').textContent=new Date().getFullYear();
})();
