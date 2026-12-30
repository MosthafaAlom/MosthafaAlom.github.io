const skills=[
['✳','Artificial Intelligence',['Machine learning','Generative AI','AI agents','Prompt engineering','AI automation','AI API integration']],
['◇','3D & Creative Technology',['Blender','3D modelling','3D animation','Video editing','VFX','Motion graphics']],
['◉','Game Development',['Unreal Engine','Unity','Roblox Studio','Game development']],
['⌘','Software Engineering',['C','Python','C++','AI-assisted programming','Java & C# exploration']],
['⌗','Web & App Development',['HTML','Frontend development','Backend development','App development','APIs','Databases','Git & GitHub','Cloud & hosting']],
['✦','UI & Visual Design',['UI/UX design','Figma','Graphic design']],
['◎','Business & Leadership',['Financial management','Business strategy','Startup management','Team leadership','Project management','Digital marketing','Market research']]
];
document.getElementById('skill-grid').innerHTML=skills.map(([symbol,name,tags])=>`<article class="skill-card"><span class="skill-icon" aria-hidden="true">${symbol}</span><h3>${name}</h3><div class="tags">${tags.map(x=>`<span class="tag">${x}</span>`).join('')}</div></article>`).join('');
const menu=document.getElementById('menu'),links=document.getElementById('navlinks');menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelectorAll('.filters button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filters button').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});document.querySelectorAll('.project').forEach(p=>p.hidden=btn.dataset.filter!=='all'&&p.dataset.category!==btn.dataset.filter)}));
document.querySelectorAll('.filters button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.classList.contains('active'))));
document.getElementById('copy-email').addEventListener('click',async()=>{const st=document.getElementById('copy-status');try{await navigator.clipboard.writeText('mosthafalomdewan@gmail.com');st.textContent='Email copied.'}catch{st.textContent='Copy is unavailable. You can select the email address above.'}});
document.getElementById('year').textContent=new Date().getFullYear();
