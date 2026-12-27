(function(){var b=document.querySelector('.menu-b'),m=document.getElementById('menu');if(!b||!m)return;
function set(o){m.classList.toggle('abierto',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',function(){set(!m.classList.contains('abierto'))});
m.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});})();
