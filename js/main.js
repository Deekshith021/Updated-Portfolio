(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Intro ---------- */
const intro=$('#intro'),site=$('#site');
intro.setAttribute('role','dialog');intro.setAttribute('aria-modal','true');
let entered=false,target=null;
function enter(hash){
  if(entered)return;entered=true;target=hash||null;
  $('#start').disabled=true;
  intro.classList.add('out');
  const done=()=>{
    document.body.classList.remove('locked');
    site.removeAttribute('inert');intro.setAttribute('aria-hidden','true');intro.setAttribute('inert','');
    if(target)document.querySelector(target)?.scrollIntoView();
    else scrollTo(0,0);
    $('#home h2').focus?.();
    animateHero();
  };
  reduce?done():setTimeout(done,900);
}
$('#start').addEventListener('click',()=>enter());
$$('[data-enter]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();enter(a.getAttribute('href'))}));
$('#start').focus({preventScroll:true});
function animateHero(){
  $$('.hero-text > *').forEach((el,i)=>{
    if(reduce)return;
    el.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:900,delay:i*90,easing:'cubic-bezier(.7,0,.2,1)',fill:'backwards'});
  });
  $('.hero-photo')?.classList.add('in');
}

/* ---------- Nav, progress, active section ---------- */
const burger=$('#burger'),menu=$('#menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')});
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}));
addEventListener('scroll',()=>{
  const h=document.documentElement;
  $('#progress').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';
},{passive:true});
const links=$$('#menu a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));
}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>spy.observe(s));

/* ---------- Reveal on scroll ---------- */
const rev=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rev.unobserve(e.target)}}),{threshold:.15});
$$('.reveal,.timeline li,.about-grid figure').forEach(el=>{el.classList.add('reveal');rev.observe(el)});
$('.hero-photo')&&rev.unobserve($('.hero-photo'));

/* ---------- Skills ---------- */
const ic={code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',cs:'<circle cx="6" cy="6" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 6l8 2M7 8l4 8M17 10l-4 6"/>',web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',srv:'<rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/>',db:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',tool:'<path d="M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9"/>'};
const skills={
 'Languages':['code',['Java','Python','C++']],
 'Core CS':['cs',['Data Structures and Algorithms','Object-Oriented Programming']],
 'Frontend':['web',['HTML','CSS','JavaScript','React']],
 'Backend':['srv',['Django','REST APIs','Node.js']],
 'Databases':['db',['PostgreSQL','Firebase','MangoDB']],
 'Tools':['tool',['Git','Visual Studio Code','IntelliJ IDEA','Linux (Basic)','Docker (Basic)']]
};
const tabs=$('.tabs'),grid=$('#skillGrid');
function showSkills(cat){
  $$('button',tabs).forEach(b=>b.setAttribute('aria-selected',b.dataset.c===cat));
  const [i,list]=skills[cat];
  grid.innerHTML=list.map(n=>`<div class="skill"><svg viewBox="0 0 24 24" aria-hidden="true">${ic[i]}</svg><div>${n}<br><small>${cat}</small></div></div>`).join('');
}
Object.keys(skills).forEach(c=>{const b=document.createElement('button');b.textContent=c;b.dataset.c=c;b.role='tab';b.onclick=()=>showSkills(c);tabs.append(b)});
showSkills('Languages');

/* ---------- Projects ---------- */
const projects=[
 {t:'ScholAR AI',gh:'https://github.com/Deekshith021/ScholAR-AI',s:'Autonomous Research Intelligence and Alzheimer\'s Detection Platform',stack:['Python','Django','PyTorch','ResNet','PostgreSQL'],d:['Developed a multimodal AI platform combining MRI-based Alzheimer\'s detection using ResNet and clinical data with Explainable AI for interpretable disease prediction and progression analysis.','Built an autonomous research intelligence agent that searches PubMed and arXiv, analyzes scientific literature, identifies research trends and gaps, and generates structured research insights using an agentic workflow and knowledge graph.']},
 {t:'Logistics Intelligence Platform',s:'Autonomous Supply Chain Disruption Detection and Rerouting',stack:['Python','NetworkX','GDELT','Geospatial APIs','AI'],d:['Designed an autonomous logistics intelligence platform to detect supply chain disruptions using real-time news and geospatial data and assess their impact on transportation routes.','Implemented graph-based route analysis and explainable rerouting logic to identify alternative transportation paths and provide transparent reasoning for logistics decisions.']},
 {t:'Offline AI Chatbot',gh:'https://github.com/Deekshith021/Offline-Chatbot-Android-',s:'On-device Conversational Artificial Intelligence',stack:['llama.cpp','Mistral 7B','Android','Termux'],d:['Designed an on-device conversational AI system using llama.cpp and Mistral 7B to perform natural language inference without external internet dependencies.','Optimized mobile performance using model quantization and implemented a modular architecture featuring persistent user-specific memory and conversation history.']}
];
const pl=$('#projectList');
projects.forEach((p,i)=>{
  const a=document.createElement('article');a.className='proj';
  a.innerHTML=`<span class="n">0${i+1}</span><div><h3>${p.t}</h3><p>${p.s}</p><div class="chips">${p.stack.map(x=>`<span>${x}</span>`).join('')}</div></div><button class="btn pill" type="button">View details</button>`;
  const open=()=>openProject(p,i);
  a.addEventListener('click',open);
  a.querySelector('button').addEventListener('click',e=>{e.stopPropagation();open()});
  pl.append(a);
});
const dlg=$('#dlg');
function openProject(p,i){
  // No repository or demo URLs were supplied, so both links stay disabled placeholders.
  $('#dBody').innerHTML=`<p class="kicker">Project 0${i+1}</p><h3 id="dTitle">${p.t}</h3><p class="serif-lg">${p.s}</p>${p.d.map(x=>`<p>${x}</p>`).join('')}<div class="chips">${p.stack.map(x=>`<span>${x}</span>`).join('')}</div>${p.gh?`<a class="btn pill solid" href="${p.gh}" target="_blank" rel="noopener">View on GitHub ↗</a>`:`<a class="btn pill" aria-disabled="true" role="link">GitHub — add link</a>`}`;
  dlg.showModal();
}
$('#dClose').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

/* ---------- Magnetic buttons ---------- */
if(!reduce&&matchMedia('(hover:hover)').matches)$$('.magnetic').forEach(b=>{
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});
  b.addEventListener('mouseleave',()=>b.style.transform='');
});

/* ---------- Contact form ---------- */
const form=$('#form'),status=$('#status');
const rules={name:v=>v.trim().length>1||'Enter your full name.',email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||'Enter a valid email address, like name@example.com.',subject:v=>v.trim().length>2||'Enter a subject.',message:v=>v.trim().length>9||'Write at least 10 characters.'};
form.addEventListener('submit',e=>{
  e.preventDefault();let ok=true;
  Object.keys(rules).forEach(k=>{
    const f=form.elements[k],r=rules[k](f.value),m=f.parentElement.querySelector('em');
    f.setAttribute('aria-invalid',r!==true);m.textContent=r===true?'':r;
    if(r!==true&&ok){f.focus();ok=false}
  });
  if(!ok){status.textContent='';return}
  // No backend is configured, so hand the message to the visitor's email app instead of claiming it was sent.
  const d=Object.fromEntries(new FormData(form));
  location.href=`mailto:deekshithkvu@gmail.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message+'\n\n— '+d.name+' ('+d.email+')')}`;
  status.textContent='Your email app should open with the message filled in. It is sent only after you send it there.';
});

/* ---------- Motion layer ---------- */
const io=(fn,t=.2)=>new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){fn(e.target);o.unobserve(e.target)}}),{threshold:t});
const hio=io(el=>el.classList.add('in'),.4);
$$('.big').forEach(h=>{let i=0;h.innerHTML=h.textContent.split(' ').map(w=>`<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ');hio.observe(h)});
const sio=io(el=>{el.classList.add('in');setTimeout(()=>el.style.transitionDelay='',1400)},.15);
['.proj','.ach li','.clist li','.panels details','.card','.cert'].forEach(sel=>$$(sel).forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=i*110+'ms';sio.observe(el)}));
$('#mq').innerHTML=Object.values(skills).flatMap(v=>v[1]).map(s=>`<span>${s}</span>`).join('').repeat(2);
const cg=$('#cg');
if(cg&&!reduce)io(()=>{const t0=performance.now();(function f(t){const p=Math.min((t-t0)/1400,1);cg.textContent=(8.3*(1-Math.pow(1-p,3))).toFixed(1);if(p<1)requestAnimationFrame(f)})(t0)},.6).observe(cg);
if(!reduce&&matchMedia('(hover:hover)').matches){
  grid.addEventListener('pointermove',e=>{const c=e.target.closest('.skill');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*12}deg) rotateX(${-y*12}deg) translateY(-4px)`});
  grid.addEventListener('pointerout',e=>{const c=e.target.closest('.skill');if(c)c.style.transform=''});
  addEventListener('pointermove',e=>{document.body.style.setProperty('--mx',e.clientX+'px');document.body.style.setProperty('--my',e.clientY+'px')},{passive:true});
}
$('#certBtn').addEventListener('click',()=>{$('#dBody').innerHTML='<img src="assets/images/internship-certificate.webp" alt="Internship completion letter from Cytecare Hospitals" style="width:100%;border-radius:12px"><p style="margin-top:14px">Internship completion letter, Cytecare Hospitals.</p>';dlg.showModal()});

/* ---------- Footer ---------- */
$('#yr').textContent=new Date().getFullYear();
$('#top').addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
})();
