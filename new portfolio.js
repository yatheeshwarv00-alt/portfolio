<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Yatheeshwar V – Portfolio</title>
</head>
<body>
<script>
// portfolio.js - Yatheeshwar V
// One file that builds the whole page: HTML content, CSS design and JS behaviour.

// ---------- 1. Title and fonts ----------
document.title = "Yatheeshwar V \u2013 Portfolio";

var fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&display=swap";
document.head.appendChild(fontLink);

// ---------- 2. Design (CSS) ----------
var style = document.createElement("style");
style.textContent = `
:root{
  --bg:#EAF6FF; --ink:#0B2A40; --accent:#0B78C4; --pop:#8FD3FF; --muted:#4A6A82; --line:#0B2A4033;
  --display:"Bricolage Grotesque","Helvetica Neue",Arial,sans-serif;
  --body:"Newsreader",Georgia,"Times New Roman",serif;
  box-sizing:border-box; padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px);
  color-scheme:light;
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){--bg:#08202F;--ink:#E6F5FF;--accent:#5CC4FF;--pop:#7CCBFF;--muted:#9CC0D8;--line:#E6F5FF33;color-scheme:dark}
}
:root[data-theme="dark"]{--bg:#08202F;--ink:#E6F5FF;--accent:#5CC4FF;--pop:#7CCBFF;--muted:#9CC0D8;--line:#E6F5FF33;color-scheme:dark}
html{scroll-behavior:smooth;scroll-padding-top:env(safe-area-inset-top,0px)}
*,*::before,*::after{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--body);font-size:1.2rem;line-height:1.6;transition:background .3s,color .3s}
a{color:inherit}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:4px}
.wrap{max-width:1100px;margin:0 auto;padding:0 clamp(1.1rem,4vw,2.5rem)}

/* top bar */
.bar{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 0;font-family:var(--display);font-weight:500;font-size:1rem}
.bar nav{display:flex;gap:1.4rem;align-items:center}
.bar a{text-decoration:none}
.bar a:hover{text-decoration:underline;text-underline-offset:5px}
#theme{font:inherit;background:var(--ink);color:var(--bg);border:0;border-radius:99px;padding:.35rem .9rem;cursor:pointer}

/* hero */
.hero{padding:clamp(2rem,8vw,6rem) 0 clamp(2rem,6vw,4rem)}
.name{font-family:var(--display);font-size:clamp(3.6rem,17vw,12.5rem);line-height:.88;margin:0;letter-spacing:-.04em;font-weight:300;font-stretch:80%;text-wrap:balance}
.name .l{display:inline-block;font-variation-settings:"wght" 300,"wdth" 80;transition:font-variation-settings .12s linear}
.name .l.sp{width:.25em}
.role{display:flex;flex-wrap:wrap;gap:.6rem 2rem;justify-content:space-between;align-items:end;margin-top:2rem;border-top:2px solid var(--ink);padding-top:1rem}
.role p{margin:0;max-width:30ch;font-size:1.35rem}
.role em{background:var(--pop);color:#15133D;font-style:normal;padding:0 .3em;border-radius:4px}
.hint{font-family:var(--display);font-size:.95rem;color:var(--muted)}

/* ticker */
.ticker{overflow:hidden;background:var(--accent);color:var(--bg);font-family:var(--display);font-weight:600;font-size:1.5rem;padding:.7rem 0;white-space:nowrap;transform:rotate(-1.2deg);margin:2rem -2vw}
:root[data-theme="dark"] .ticker{color:#08202F}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .ticker{color:#08202F}}
.ticker div{display:inline-block;padding-left:100%;animation:run 28s linear infinite}
@keyframes run{to{transform:translateX(-100%)}}

/* sections */
section{padding:clamp(2.5rem,7vw,5rem) 0}
h2{font-family:var(--display);font-size:clamp(2rem,5vw,3.2rem);letter-spacing:-.02em;margin:0 0 1.5rem;font-weight:700}
.about{display:grid;grid-template-columns:1fr 1fr;gap:2rem 4rem}
.about p{margin:0 0 1rem;max-width:60ch}
.skills{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.5rem}
.skills li{border:2px solid var(--ink);border-radius:99px;padding:.15rem .9rem;font-family:var(--display);font-size:1rem;font-weight:500}
.skills li:nth-child(3n){background:var(--pop);color:#15133D;border-color:var(--pop)}

/* projects */
.proj{border-top:2px solid var(--ink)}
.proj:last-child{border-bottom:2px solid var(--ink)}
.proj button{all:unset;box-sizing:border-box;width:100%;cursor:pointer;display:grid;grid-template-columns:1fr auto;gap:1rem;align-items:center;padding:1.1rem 0;font-family:var(--display)}
.proj button:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.proj .t{font-size:clamp(1.8rem,5vw,3.4rem);font-weight:700;letter-spacing:-.03em;line-height:1.05;transition:transform .25s,color .25s}
.proj button:hover .t{transform:translateX(.6rem);color:var(--accent)}
.proj .y{font-size:1rem;color:var(--muted);display:flex;gap:1rem;align-items:center}
.proj .plus{display:inline-grid;place-items:center;width:2rem;height:2rem;border-radius:50%;background:var(--ink);color:var(--bg);font-size:1.3rem;transition:transform .25s}
.proj[data-open="true"] .plus{transform:rotate(45deg);background:var(--accent)}
.panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}
.proj[data-open="true"] .panel{grid-template-rows:1fr}
.panel>div{overflow:hidden}
.panel .in{display:flex;flex-wrap:wrap;gap:1rem 3rem;justify-content:space-between;padding:0 0 1.6rem}
.panel p{margin:0;max-width:52ch}
.tags{font-family:var(--display);font-size:.95rem;color:var(--muted);margin-top:.6rem!important}
.go{font-family:var(--display);font-weight:600;background:var(--ink);color:var(--bg);text-decoration:none;padding:.6rem 1.2rem;border-radius:99px;align-self:start}
.go:hover{background:var(--accent)}

/* contact */
.contact{background:#0B2A40;color:#EAF6FF;border:1px solid #8FD3FF55;border-radius:28px;padding:clamp(1.8rem,6vw,4rem);margin-bottom:3rem}
.contact h2{font-size:clamp(2.4rem,8vw,5.5rem);line-height:.95;margin-bottom:1.5rem}
.mail{display:flex;flex-wrap:wrap;gap:1rem;align-items:center}
.mail a{font-family:var(--display);font-size:clamp(1.2rem,3.6vw,2rem);font-weight:600;color:var(--pop)}
#copy{font:600 1rem var(--display);background:var(--pop);color:#15133D;border:0;border-radius:99px;padding:.55rem 1.1rem;cursor:pointer}
.links{display:flex;gap:1.4rem;margin-top:1.6rem;font-family:var(--display)}
footer{padding:0 0 2.5rem;color:var(--muted);font-family:var(--display);font-size:.95rem}

@media (max-width:720px){.about{grid-template-columns:1fr}.hint{display:none}.bar nav a.hide{display:none}}
@media (prefers-reduced-motion:reduce){.ticker div{animation:none;padding-left:0}*{transition:none!important}}
`;
document.head.appendChild(style);

// ---------- 3. Content (HTML) ----------
document.body.innerHTML = `
<div class="wrap">
  <div class="bar">
    <span>Yatheeshwar V</span>
    <nav>
      <a class="hide" href="#about">About</a>
      <a class="hide" href="#work">Work</a>
      <a href="#contact">Contact</a>
      <button id="theme" type="button" aria-label="Switch colour theme">Dark</button>
    </nav>
  </div>

  <header class="hero">
    <h1 class="name" id="name" aria-label="Yatheeshwar V">Yatheeshwar V</h1>
    <div class="role">
      <p>BE CSE student at Panimalar Engineering College, <em>learning by building projects.</em></p>
      <span class="hint">Move your cursor over my name.</span>
    </div>
  </header>
</div>

<div class="ticker" aria-hidden="true"><div>Python &nbsp;✦&nbsp; OpenCV &nbsp;✦&nbsp; Oracle SQL &nbsp;✦&nbsp; DBMS &nbsp;✦&nbsp; Computer Science &nbsp;✦&nbsp; Teamwork &nbsp;✦&nbsp; GitHub &nbsp;✦&nbsp; Python &nbsp;✦&nbsp; OpenCV &nbsp;✦&nbsp; Oracle SQL &nbsp;✦&nbsp; DBMS &nbsp;✦&nbsp; Computer Science &nbsp;✦&nbsp; Teamwork &nbsp;✦&nbsp; GitHub &nbsp;✦&nbsp;</div></div>

<main class="wrap">
  <section id="about" class="about">
    <div>
      <h2>About</h2>
      <p>I’m a second-year BE Computer Science and Engineering student at Panimalar Engineering College. I enjoy learning by building things with my team.</p>
      <p>So far I’ve worked on a face recognition project in Python and a database project in Oracle SQL, and I’m looking to learn more with every project.</p>
    </div>
    <div>
      <h2>Skills</h2>
      <ul class="skills">
        <li>Python</li><li>OpenCV</li><li>Oracle SQL</li><li>DBMS</li><li>Teamwork</li><li>HTML & CSS (learning)</li>
      </ul>
    </div>
  </section>

  <section id="work">
    <h2>Projects</h2>
    <div class="proj" data-open="false">
      <button type="button" aria-expanded="false"><span class="t">Face Recognition</span><span class="y">Year 1 <span class="plus" aria-hidden="true">+</span></span></button>
      <div class="panel"><div><div class="in">
        <div><p>A team project from the end of my first year: a face recognition program built in Python using OpenCV.</p><p class="tags">Python, OpenCV, Teamwork</p></div>
      </div></div></div>
    </div>
    <div class="proj" data-open="false">
      <button type="button" aria-expanded="false"><span class="t">Shopping Mall Database</span><span class="y">Year 2 <span class="plus" aria-hidden="true">+</span></span></button>
      <div class="panel"><div><div class="in">
        <div><p>A team project for my 3rd semester DBMS course: we designed a database for a local shopping mall using Oracle SQL.</p><p class="tags">Oracle SQL, DBMS, Teamwork</p></div>
      </div></div></div>
    </div>
  </section>

  <section id="contact">
    <div class="contact">
      <h2>Let’s connect.</h2>
      <div class="mail">
        <a href="mailto:yatheeshwarv00@gmail.com">yatheeshwarv00@gmail.com</a>
        <button id="copy" type="button">Copy email</button>
      </div>
      <div class="links"><a href="https://github.com/yatheeshwarv00-alt">GitHub: yatheeshwarv00-alt</a><a href="tel:+918098002480">Mobile: 8098002480</a></div>
    </div>
  </section>
  <footer>© 2026 Yatheeshwar V. Built by hand with HTML, CSS and JavaScript.</footer>
</main>

`;

// ---------- 4. Behaviour (JavaScript) ----------
// Name letters react to the cursor
(function(){
  var h=document.getElementById('name'), text=h.textContent;
  h.textContent='';
  var letters=[];
  text.split('').forEach(function(c){
    var s=document.createElement('span');
    s.className='l'+(c===' '?' sp':'');
    s.setAttribute('aria-hidden','true');
    s.textContent=c===' '?'\u00A0':c;
    h.appendChild(s); letters.push(s);
  });
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function move(x,y){
    letters.forEach(function(l){
      var r=l.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
      var d=Math.hypot(x-cx,y-cy), t=Math.max(0,1-d/260);
      l.style.fontVariationSettings='"wght" '+Math.round(300+500*t)+',"wdth" '+Math.round(80+20*t);
    });
  }
  window.addEventListener('pointermove',function(e){move(e.clientX,e.clientY)});
  window.addEventListener('pointerleave',function(){letters.forEach(function(l){l.style.fontVariationSettings=''})});
})();

// Project accordion
document.querySelectorAll('.proj button').forEach(function(b){
  b.addEventListener('click',function(){
    var p=b.closest('.proj'), open=p.dataset.open==='true';
    p.dataset.open=String(!open); b.setAttribute('aria-expanded',String(!open));
  });
});

// Theme toggle
(function(){
  var root=document.documentElement, btn=document.getElementById('theme');
  function isDark(){return root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
  function label(){btn.textContent=isDark()?'Light':'Dark'}
  try{var s=localStorage.getItem('theme'); if(s) root.dataset.theme=s}catch(e){}
  label();
  btn.addEventListener('click',function(){
    var next=isDark()?'light':'dark'; root.dataset.theme=next; label();
    try{localStorage.setItem('theme',next)}catch(e){}
  });
})();

// Copy email
document.getElementById('copy').addEventListener('click',function(){
  var b=this, mail='yatheeshwarv00@gmail.com';
  function done(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy email'},1800)}
  try{navigator.clipboard.writeText(mail).then(done,function(){b.textContent='Select the email above'})}
  catch(e){b.textContent='Select the email above'}
});

</script>
</body>
</html>