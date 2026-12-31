/* RMIRA · comportamento do site. Cada bloco só roda onde o elemento existe. */
(function(){
'use strict';
var R=document.documentElement,nav=document.querySelector('nav'),calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
function todos(s,e){return [].slice.call((e||document).querySelectorAll(s))}

/* Menu do celular */
var ham=nav.querySelector('.ham'),ul=nav.querySelector('ul');
function menu(v){ul.classList.toggle('aberto',v);ham.setAttribute('aria-expanded',ul.classList.contains('aberto'))}
ham.onclick=function(){menu()};
todos('a',ul).forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(ul.classList.contains('aberto'))ham.focus();menu(false)}});

/* Áreas: uma aberta por vez; tocar de novo recolhe */
var A=todos('.areas>input');
A.forEach(function(a){a.addEventListener('change',function(){if(a.checked)A.forEach(function(b){if(b!==a)b.checked=false})})});
addEventListener('pageshow',function(e){if(!e.persisted)A.forEach(function(a){a.checked=a.defaultChecked})});

/* Leitura: o índice acompanha o texto */
var I=todos('.idx a');
if(I.length&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)I.forEach(function(a){
    if(a.getAttribute('href')==='#'+e.target.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})})},{rootMargin:'-15% 0px -70% 0px'});
  todos('.lei article h2[id]').forEach(function(h){io.observe(h)});
}

/* Informativo: mostra só as linhas que cabem na tela */
var F=document.getElementById('informativo');
if(F){
  var cabe=function(){var L=todos('.qd li',F),f=F.querySelector('.fim'),k=L.length,T=innerHeight-nav.offsetHeight;
    L.forEach(function(l){l.hidden=false});
    while(k>1&&f.getBoundingClientRect().bottom-F.getBoundingClientRect().top>T-18)L[--k].hidden=true};
  cabe();addEventListener('resize',cabe);if(document.fonts)document.fonts.ready.then(cabe);
}

/* Abertura: o quadrado se abre em vista explodida e fecha no símbolo, uma vez */
var S=document.getElementById('posicionamento');
if(!S)return;
if('IntersectionObserver' in window)new IntersectionObserver(function(e){R.classList.toggle('saiu',!e[0].isIntersecting)},{rootMargin:'-45% 0px 0px 0px'}).observe(S);
var B=[-2.95,-0.35,13.9,8.6884],v=S.querySelector('.cena'),g=document.getElementById('palco'),P=[].slice.call(g.children),N=S.querySelector('.nome'),an=[],
    T=['#1B4759','#153A4B','#205467','#2A6275','#123444','#17404F','#1D4D5F'],ez='cubic-bezier(.6,0,.2,1)';
function cena(anima){
  an.forEach(function(a){a.cancel()});an=[];
  var W=S.clientWidth,H=S.clientHeight,w=W<769?W*.66:Math.min(W*.27,H*.5),h=w/3.368,sh=w*B[3]/B[2],x=(W-w)/2,y=(H-(sh+h*1.7))/2,k=w/B[2],
      fim='translate('+(x-B[0]*k)+'px,'+(y-B[1]*k)+'px) scale('+k+')';
  v.setAttribute('viewBox','0 0 '+W+' '+H);
  N.style.cssText='--h:'+h+'px;left:'+x+'px;top:'+(y+sh+h*.45)+'px';
  g.style.transform=fim;
  if(calmo||!anima||!g.animate)return;
  var q=Math.max(W,H)/8*1.01,q2=Math.min(W,H)/8*.92,D=6800;
  function em(s){return 'translate('+(W/2-4*s)+'px,'+(H/2-4*s)+'px) scale('+s+')'}
  an.push(g.animate([{transform:em(q),offset:0,easing:ez},{transform:em(q),offset:.12,easing:ez},{transform:em(q2),offset:.42,easing:'linear'},{transform:em(q2*.98),offset:.54,easing:ez},{transform:fim,offset:.88},{transform:fim,offset:1}],{duration:D,fill:'backwards'}));
  P.forEach(function(p,i){
    var e='translate('+parseFloat(p.dataset.ex)*1.15+'px,'+parseFloat(p.dataset.ey)*1.15+'px)',f=p.style.transform,c=i===3?'#4A90A4':'#F5F8FB';
    an.push(p.animate([{transform:'none',fill:T[i],offset:0},{transform:'none',fill:T[i],offset:.12,easing:ez},{transform:e,fill:c,offset:.42},{transform:e,fill:c,offset:.54,easing:ez},{transform:f,offset:.88},{transform:f,offset:1}],{duration:D,delay:i*35,fill:'backwards'}))});
  an.push(N.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:700,delay:D*.87,easing:'cubic-bezier(.23,1,.32,1)',fill:'backwards'}));
}
cena(!location.hash);
var u=innerWidth,uh=S.clientHeight;
addEventListener('resize',function(){if(innerWidth!==u||S.clientHeight!==uh){u=innerWidth;uh=S.clientHeight;cena(false)}});
})();
