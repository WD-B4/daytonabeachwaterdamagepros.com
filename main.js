(function(){
var b=document.querySelector('.burger'),m=document.getElementById('mobmenu');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});}
document.querySelectorAll('.menu > li > button').forEach(function(t){
t.addEventListener('click',function(){var p=t.parentElement;document.querySelectorAll('.menu > li.open').forEach(function(x){if(x!==p){x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false');}});var o=p.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.menu > li.open').forEach(function(p){p.classList.remove('open');p.firstElementChild.setAttribute('aria-expanded','false');});}});
document.addEventListener('click',function(e){if(!e.target.closest('.menu')){document.querySelectorAll('.menu > li.open').forEach(function(p){p.classList.remove('open');p.firstElementChild.setAttribute('aria-expanded','false');});}});
})();
