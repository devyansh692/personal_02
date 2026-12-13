const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cur=document.createElement('div');cur.className='curtain';cur.textContent='💗 Loading love...';document.body.append(cur);
addEventListener('load',()=>setTimeout(()=>cur.classList.add('out'),500));
addEventListener('pageshow',()=>cur.classList.add('out'));
document.addEventListener('click',e=>{const a=e.target.closest('a.nav-link');if(!a)return;e.preventDefault();cur.classList.remove('out');cur.classList.add('go');setTimeout(()=>location.href=a.href,500)});
// placeholders for missing images
function ph(i){const d=document.createElement('div');d.className='ph '+i.className;d.innerHTML='<span>'+(i.dataset.ph||'📷')+'</span><small>'+(i.getAttribute('src')||'').split('/').pop()+'</small>';d.onclick=i.onclick;i.replaceWith(d)}
$$('img').forEach(i=>i.complete&&!i.naturalWidth?ph(i):i.addEventListener('error',()=>ph(i)));
// floating decor
const em=['💗','🌸','✨','🎈','🌷','💖','🧸'];
setInterval(()=>{const s=document.createElement('span');s.className='float';s.textContent=em[Math.random()*em.length|0];s.style.left=Math.random()*95+'vw';s.style.fontSize=14+Math.random()*22+'px';s.style.animationDuration=7+Math.random()*6+'s';document.body.append(s);setTimeout(()=>s.remove(),13000)},700);
function boom(){for(let i=0;i<45;i++){const h=document.createElement('span');h.className='hb';h.textContent=['❤️','💖','💗','🌸'][i%4];const a=Math.random()*6.28,d=150+Math.random()*350;h.style.setProperty('--x',Math.cos(a)*d+'px');h.style.setProperty('--y',Math.sin(a)*d+'px');document.body.append(h);setTimeout(()=>h.remove(),1700)}}
// scroll reveal, typewriter, counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');$$('[data-bar]',e.target).forEach(b=>b.style.width=b.dataset.bar+'%');$$('[data-count]',e.target).forEach(c=>{let n=0,t=+c.dataset.count,v=setInterval(()=>{n+=Math.ceil(t/50);if(n>=t){n=t;clearInterval(v)}c.textContent=n+'%'},40)})}}),{threshold:.2});
$$('.rv').forEach(e=>io.observe(e));
function type(el,txt){el.textContent='';el.classList.add('tw');let i=0;const v=setInterval(()=>{el.textContent+=txt[i++];if(i>=txt.length){clearInterval(v);el.classList.remove('tw')}},45)}
$$('[data-type]').forEach(e=>{const t=e.dataset.type;io.observe(e);new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){type(e,t);o.disconnect()}}).observe(e)});
// generic interactions
$$('.flip').forEach(f=>f.onclick=()=>f.classList.toggle('on'));
$$('[data-reveal]').forEach(b=>b.addEventListener('click',()=>{$$(b.dataset.reveal).forEach(e=>e.classList.remove('hidden'));if(b.dataset.boom!==undefined)boom();if(b.dataset.hide!==undefined)b.classList.add('hidden');if(b.dataset.say){const v=new Audio(b.dataset.say);v.play().catch(()=>{})}}));
$$('.fl').forEach(f=>f.onclick=()=>{$('#msg').textContent=f.dataset.m;f.textContent='💐';boom()});
$$('[data-s]').forEach(b=>b.onclick=()=>{$('#scene').innerHTML=b.dataset.s})
let ans=0;$$('.opt').forEach(o=>o.onclick=()=>{const q=o.closest('.card');if(q.dataset.done)return;q.dataset.done=1;q.querySelector('.res').textContent=o.dataset.r;if(++ans==5)$('#final').classList.remove('hidden')});
$$('.pol').forEach(p=>p.onclick=()=>{const l=document.createElement('div');l.id='lb';l.innerHTML=p.innerHTML;l.onclick=()=>l.remove();document.body.append(l);$$('img',l).forEach(i=>i.addEventListener('error',()=>ph(i)))});
// page 1 flower garden
const g=$('#garden');if(g){const E=['🌸','🌷','🌺','🌼','🌹','💮'];for(let i=0;i<36;i++){const s=document.createElement('span');s.textContent=E[i%6];s.style.left=Math.random()*92+'vw';s.style.top=Math.random()*88+'vh';g.append(s)}
$('#hello').onclick=()=>{g.classList.add('go');$$('span',g).forEach((s,i)=>{const L=i%2?5+Math.random()*10:80+Math.random()*12,T=i%4<2?3+Math.random()*12:75+Math.random()*12;s.style.left=L+'vw';s.style.top=T+'vh'});$('#hello').classList.add('hidden');setTimeout(()=>{$('#reveal').classList.remove('hidden');$('#reveal').classList.add('zoom')},1500)}}
// persistent music player
const T=[['romantic-music.mp3','Romantic Instrumental'],['song-01.mp3','Our Song #1'],['song-02.mp3','Our Song #2'],['voice-message-01.mp3','My Voice 🎙️']];
const S=JSON.parse(sessionStorage.mp||'{"i":0,"t":0,"p":0}'),au=new Audio();au.preload='none';
const mp=document.createElement('div');mp.id='mp';mp.innerHTML='<button id="pv">⏮</button><button id="pp">▶</button><button id="nx">⏭</button><span id="ti"></span><input id="pr" type="range" value="0" max="100">';document.body.append(mp);
function load(i,play){S.i=(i+T.length)%T.length;au.src='assets/audio/'+T[S.i][0];$('#ti').textContent='🎵 '+T[S.i][1];if(play)au.play().catch(()=>{$('#ti').textContent='Add assets/audio/'+T[S.i][0]})}
load(S.i);au.onloadedmetadata=()=>{if(S.t)au.currentTime=S.t;S.t=0};if(S.p)au.play().catch(()=>{});
$('#pp').onclick=()=>au.paused?au.play().catch(()=>{$('#ti').textContent='Add assets/audio/'+T[S.i][0]}):au.pause();
$('#pv').onclick=()=>load(S.i-1,1);$('#nx').onclick=()=>load(S.i+1,1);au.onended=()=>load(S.i+1,1);
au.onplay=()=>{$('#pp').textContent='⏸';S.p=1};au.onpause=()=>{$('#pp').textContent='▶';S.p=0};
au.ontimeupdate=()=>{$('#pr').value=au.duration?au.currentTime/au.duration*100:0};$('#pr').oninput=e=>{if(au.duration)au.currentTime=e.target.value/100*au.duration};
addEventListener('pagehide',()=>{S.t=au.currentTime;sessionStorage.mp=JSON.stringify(S)});
