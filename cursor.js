/* Back-to-top button: show after the first screen (works on touch devices too) */
(function(){
  var b=document.querySelector('.totop');if(!b)return;
  function u(){b.classList.toggle('show',window.scrollY>window.innerHeight*.8)}
  window.addEventListener('scroll',u,{passive:true});u();
})();
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,r=document.documentElement,b=document.body;
  b.insertAdjacentHTML('beforeend','<div class="cur-a" aria-hidden="true"><svg viewBox="0 0 22 22"><path d="M2 2 L2 17 L6 13.2 L9 20 L12 18.8 L9.1 12.2 L14.5 12.2 Z"/></svg></div><div class="cur-t empty" aria-hidden="true"><span></span></div>');
  var a=b.querySelector('.cur-a'),t=b.querySelector('.cur-t'),lab=t.firstChild;
  var x=0,y=0,tx=0,ty=0,on=false,busy=false;
  function set(label,pill,f,c,sm){
    if(lab.textContent!==label)lab.textContent=label;
    t.classList.toggle('pill',pill);a.classList.toggle('hide',pill);t.classList.toggle('empty',!label);t.classList.toggle('sm',!!sm);
    [a,t].forEach(function(n){if(f){n.style.setProperty('--cur-f',f);n.style.setProperty('--cur-b',c)}else{n.style.removeProperty('--cur-f');n.style.removeProperty('--cur-b')}});
  }
  function state(el){
    if(!el.closest){set('',false);return}
    if(el.closest('.contact a.big')){set('Say hi \uD83D\uDC4B',true,'#fff','#0a0a0a');return}
    var ic=el.closest('.contact .row a');
    if(ic){set(ic.target==='_blank'?'LinkedIn \u2197':'Email me \u2709\uFE0F',true,'#fff','#0a0a0a',true);return}
    if(el.closest('.totop')){set('Back to top \u2191',true,'#fff','#0a0a0a',true);return}
    var nx=el.closest('.next a');
    if(nx){set(nx.classList.contains('r')?'Next project \u2192':'All projects',true,'#fff','#0a0a0a',true);return}
    if(el.closest('.band .back')){set('Back',true,'#fff','#0a0a0a',true);return}
    set('',false);
  }
  function tick(){
    var k=rm?1:.18;tx+=(x-tx)*k;ty+=(y-ty)*k;
    t.style.transform='translate3d('+tx+'px,'+ty+'px,0)';
    if(Math.abs(x-tx)>.1||Math.abs(y-ty)>.1){requestAnimationFrame(tick)}else{busy=false}
  }
  document.addEventListener('mousemove',function(e){
    x=e.clientX;y=e.clientY;
    a.style.transform='translate3d('+x+'px,'+y+'px,0)';
    if(!on){on=true;tx=x;ty=y;r.classList.add('cur-ready','cur-on')}
    r.classList.add('cur-on');
    state(e.target);
    if(!busy){busy=true;requestAnimationFrame(tick)}
  },{passive:true});
  document.addEventListener('mouseleave',function(){r.classList.remove('cur-on')});
  /* middle-click autoscroll: hide the custom cursor so the browser's own scroll icon shows alone.
     The browser swallows the click that ends autoscroll, so we listen for several exit signals. */
  var midT=0;
  function midOn(){midT=Date.now();r.classList.add('cur-mid');r.classList.remove('cur-on')}
  function midOff(){if(!r.classList.contains('cur-mid'))return;r.classList.remove('cur-mid');r.classList.add('cur-on')}
  document.addEventListener('mousedown',function(e){
    if(r.classList.contains('cur-mid')){midOff();return}
    if(e.button===1){midOn();return}
    a.classList.add('down');t.classList.add('down');
  });
  document.addEventListener('mouseup',function(e){
    if(!r.classList.contains('cur-mid'))return;
    if(e.button!==1||Date.now()-midT>450)midOff();   /* quick middle-click keeps autoscroll on; long hold-and-release ends it */
  });
  ['click','auxclick','wheel','keydown'].forEach(function(ev){
    document.addEventListener(ev,function(e){
      if(!r.classList.contains('cur-mid'))return;
      if(ev==='auxclick'&&Date.now()-midT<450)return;
      midOff();
    },{passive:true});
  });
  /* fallback: if the exit click was swallowed, the first real mouse move afterwards brings the cursor back */
  document.addEventListener('mousemove',function(){if(r.classList.contains('cur-mid')&&Date.now()-midT>600)midOff()},{passive:true});
  window.addEventListener('blur',midOff);
  document.addEventListener('mouseup',function(){a.classList.remove('down');t.classList.remove('down')});
})();
