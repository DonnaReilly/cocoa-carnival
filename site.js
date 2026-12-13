
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

(function(){
 if(document.getElementById('ci-grid')){xfilter({chips:'.xchips [data-f]',items:'.ci',count:'#ci-count',one:'chocolate',many:'chocolates'});
  var m=document.getElementById('xmodal');
  document.querySelectorAll('.dbtn').forEach(function(b){b.addEventListener('click',function(){document.getElementById('xm-t').textContent=b.dataset.t;document.getElementById('xm-d').textContent=b.dataset.d;if(m.showModal)m.showModal();else m.setAttribute('open','')})});
  document.getElementById('xm-x').addEventListener('click',function(){m.close?m.close():m.removeAttribute('open')});
  m.addEventListener('click',function(e){if(e.target===m&&m.close)m.close()});}
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 var A=document.getElementById('cc-art');if(!A)return;
 var slots=[],P={4:2.5,6:3,9:3.5},EACH=1.4;
 var CH=[].slice.call(document.querySelectorAll('.chip-ch')).map(function(b){return {k:b.dataset.k,n:b.dataset.n,c:b.dataset.c,l:b.dataset.l}});
 function size(){return +document.querySelector('[name=bsz]:checked').value}
 function fit(){var s=size();slots.length=Math.min(slots.length,s);while(slots.length<s)slots.push(null)}
 function draw(){fit();var s=size(),cols=s===4?2:3,rows=s/cols,cw=70,w=cols*cw+30,h=rows*cw+30,svg='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Your chocolate box with '+filled()+' of '+s+' slots filled"><rect width="'+w+'" height="'+h+'" rx="18" fill="#7A1FA2" stroke="#FFB703" stroke-width="4"/>';
  slots.forEach(function(x,i){var cx=15+(i%cols)*cw+cw/2,cy=15+Math.floor(i/cols)*cw+cw/2;
   if(x){svg+='<g tabindex="0" role="button" aria-label="Remove '+x.n+'" data-i="'+i+'" style="cursor:pointer"><circle cx="'+cx+'" cy="'+cy+'" r="28" fill="'+x.c+'" stroke="#FFF3E0" stroke-width="3"/><text x="'+cx+'" y="'+(cy+7)+'" text-anchor="middle" font-family="Bungee,sans-serif" font-size="20" fill="#FFF3E0" stroke="#2B0A3D" stroke-width=".5">'+x.l+'</text></g>'}
   else svg+='<circle cx="'+cx+'" cy="'+cy+'" r="28" fill="#43145E" stroke="#9B6BB3" stroke-dasharray="5 5" stroke-width="2"/>'});
  if(document.getElementById('rib').checked)svg+='<path d="M0 '+(h/2-8)+' H'+w+' V'+(h/2+8)+' H0Z" fill="#FFB703" opacity=".9"/><circle cx="'+w/2+'" cy="'+h/2+'" r="14" fill="#FF3EA5" stroke="#2B0A3D" stroke-width="3"/>';
  A.innerHTML=svg+'</svg>';
  A.querySelectorAll('[data-i]').forEach(function(g){var f=function(){slots[+g.dataset.i]=null;draw()};g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
  var n=filled(),t=P[s]+n*EACH+(document.getElementById('rib').checked?2:0),cnt={};slots.forEach(function(x){if(x)cnt[x.n]=(cnt[x.n]||0)+1});
  var h2='<li><span>'+s+'-piece box</span><b>'+d2euro(P[s])+'</b></li>';Object.keys(cnt).forEach(function(k){h2+='<li><span>'+cnt[k]+' × '+k+'</span><b>'+d2euro(cnt[k]*EACH)+'</b></li>'});if(document.getElementById('rib').checked)h2+='<li><span>Gold ribbon</span><b>+€2</b></li>';
  document.getElementById('cc-lines').innerHTML=h2;document.getElementById('cc-total').textContent=d2euro(t);
  document.getElementById('cc-count').textContent=n+' of '+s+' slots filled'+(n===s?' · box is full!':'')}
 function filled(){return slots.filter(Boolean).length}
 document.querySelectorAll('.chip-ch').forEach(function(b,i){b.addEventListener('click',function(){fit();var j=slots.indexOf(null);if(j<0){window.xtoast('Your box is full. Tap a chocolate to remove it.');return}slots[j]=CH[i];draw()})});
 document.getElementById('ch-auto').addEventListener('click',function(){fit();for(var j=0;j<slots.length;j++)if(!slots[j])slots[j]=CH[(j*3+1)%CH.length];draw();window.xtoast("Chef's picks added!")});
 document.getElementById('ch-clear').addEventListener('click',function(){slots=[];draw()});
 document.querySelectorAll('[name=bsz],#rib').forEach(function(i){i.addEventListener('change',draw)});
 window.cfull=function(){if(filled()<size()){window.xtoast('Please fill every slot first.');return false}return true};
 draw()
})();