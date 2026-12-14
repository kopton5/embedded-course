(function(){
var d=document,root=d.documentElement,hdr=d.querySelector('header');
var bar=d.createElement('div');bar.className='readbar';d.body.appendChild(bar);
var up=d.createElement('button');up.className='totop';up.setAttribute('aria-label','回到顶部');up.textContent='↑';
up.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};d.body.appendChild(up);
function onScroll(){var y=root.scrollTop||d.body.scrollTop,h=root.scrollHeight-root.clientHeight;
 bar.style.transform='scaleX('+(h>0?Math.min(1,y/h):0)+')';if(hdr)hdr.classList.toggle('scrolled',y>8);up.classList.toggle('show',y>600)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
var toc=d.getElementById('toc'),wrap=d.querySelector('.docwrap');
if(toc){var items=[].slice.call(d.querySelectorAll('main.doc h2, main.doc details.kp>summary'));
 if(items.length>=3){var h='<div class="toct">本页目录</div><ol>';
  items.forEach(function(el,i){var t=el.tagName==='SUMMARY'?el.parentNode:el;if(!t.id)t.id='s'+(i+1);
   var b=el.querySelector('b');h+='<li class="'+(el.tagName==='H2'?'l2':'l3')+'"><a href="#'+t.id+'">'+(b||el).textContent.trim()+'</a></li>'});
  toc.innerHTML=h+'</ol>';
  toc.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var t=d.getElementById(a.getAttribute('href').slice(1));if(t&&t.tagName==='DETAILS')t.open=true});
  if('IntersectionObserver' in window){var links=toc.querySelectorAll('a');
   var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+en.target.id)})}})},{rootMargin:'-90px 0px -70% 0px'});
   items.forEach(function(el){io.observe(el.tagName==='SUMMARY'?el.parentNode:el)})}
 }else{toc.parentNode.removeChild(toc);if(wrap)wrap.classList.add('notoc')}}
var kps=d.querySelectorAll('main.doc details.kp');
if(kps.length>1){var bt=d.createElement('button');bt.className='expall';bt.textContent='全部展开';kps[0].parentNode.insertBefore(bt,kps[0]);
 bt.onclick=function(){var o=bt.getAttribute('data-o')!=='1';for(var i=0;i<kps.length;i++)kps[i].open=o;bt.setAttribute('data-o',o?'1':'0');bt.textContent=o?'全部收起':'全部展开'}}
if(location.hash){var t=d.getElementById(location.hash.slice(1));if(t&&t.tagName==='DETAILS')t.open=true}
var trs=d.querySelectorAll('.chipmap .tr');if(trs.length){setTimeout(function(){root.classList.add('drawn')},60)}
})();