(()=>{"use strict";
const $=id=>document.getElementById(id),game=$("game"),key="ielts-lab-band9-v1";
let state={known:[],missed:[],streak:0};try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&Array.isArray(saved.known)&&Array.isArray(saved.missed))state={...state,...saved}}catch{}
const reading=PASSAGES.flatMap(p=>p.questions.map(q=>({...q,passage:p})));
const banks={flash:VOCAB,meaning:VOCAB,sentence:SENTENCES,reading};
const labels={flash:["Flashcards","Recall the precise Japanese meaning before revealing."],meaning:["Meaning Match","Choose the closest Japanese meaning in context."],sentence:["Sentence Detective","Choose the paraphrase that preserves the main argument, scope and certainty."],reading:["Reading Quest","Read the passage and select the answer supported by the text."]};
let mode="flash",deck=[],index=0,answered=false,review=false,score=0,flipped=false;
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function add(parent,tag,cls,txt){const e=el(tag,cls,txt);parent.append(e);return e}
function btn(parent,txt,fn,cls="btn"){const b=add(parent,"button",cls,txt);b.type="button";b.onclick=fn;return b}
function itemKey(m,q){return m+":"+q.id}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}$("remembered").textContent=state.known.length;$("streak").textContent=state.streak;$("reviewCount").textContent=state.missed.length}
function mark(q,ok){const k=itemKey(mode,q);if(ok){score++;state.streak++;state.missed=state.missed.filter(x=>x!==k);if(mode==="flash"&&!state.known.includes(q.id))state.known.push(q.id)}else{state.streak=0;if(!state.missed.includes(k))state.missed.push(k);if(mode==="flash")state.known=state.known.filter(x=>x!==q.id)}save()}
function start(m,r=false){mode=m;review=r;index=0;score=0;answered=false;flipped=false;deck=r?shuffle(banks[m].filter(q=>state.missed.includes(itemKey(m,q)))):m==="reading"?[...banks[m]]:shuffle(banks[m]);document.querySelectorAll(".mode").forEach(b=>{b.classList.toggle("active",b.dataset.mode===m);b.setAttribute("aria-pressed",String(b.dataset.mode===m))});render()}
function next(){index++;answered=false;flipped=false;render()}
function render(){game.replaceChildren();add(game,"h2","mode-title",labels[mode][0]+(review?" · Review":""));add(game,"p","subtitle",labels[mode][1]);if(index>=deck.length){add(game,"h3","",deck.length?"Round complete":"No missed items in this mode");add(game,"p","subtitle",deck.length?score+" / "+deck.length+" correct":"Choose another mode or begin a fresh round.");btn(game,"Start new round",()=>start(mode),"btn primary");return}
const q=deck[index],c=add(game,"div","counter");add(c,"span","",`${index+1} / ${deck.length}`);add(c,"span","",`Score: ${score}`);const bar=add(game,"div","progress");add(bar,"i").style.width=(index/deck.length*100)+"%";
if(mode==="flash"){const card=btn(game,"",()=>{if(flipped)return;flipped=true;card.replaceChildren();add(card,"div","jp",q.options[0]);add(card,"div","definition",q.why);add(card,"div","example",q.context);known.disabled=false;miss.disabled=false},"flashcard");add(card,"div","word",q.word);add(card,"div","hint","Click to reveal Japanese meaning");const controls=add(game,"div","controls");const miss=btn(controls,"Review again",()=>{mark(q,false);next()});const known=btn(controls,"I know it",()=>{mark(q,true);next()},"btn primary");miss.disabled=known.disabled=true;return}
let target=game;
if(mode==="reading"){const layout=add(game,"div","reading-layout"),pass=add(layout,"article","passage");add(pass,"h3","",q.passage.title);add(pass,"p","source","ORIGINAL ACADEMIC PRACTICE");q.passage.body.split("\n\n").forEach(p=>add(pass,"p","",p));target=add(layout,"div");add(target,"p","reading-q",q.question)}
else if(mode==="meaning"){add(game,"div","sentence-box",q.word);add(game,"p","example",q.context);add(game,"p","task","最も正確な日本語の意味は？")}
else{add(game,"div","sentence-box",q.sentence);add(game,"p","task","Which paraphrase preserves the writer's meaning?")}
const choices=add(target,"div","choices"),feedback=add(target,"div","feedback");feedback.hidden=true;const controls=add(target,"div","controls");const advance=btn(controls,"Next →",next,"btn primary");advance.disabled=true;
let opts=q.options.map((t,i)=>({t,correct:i===0}));if(mode==="reading"&&q.question.includes("True / False / Not Given"))opts=opts.filter(o=>["True","False","Not Given"].includes(o.t));else opts=shuffle(opts);
for(const o of opts){const b=btn(choices,o.t,()=>{if(answered)return;answered=true;mark(q,o.correct);for(const other of choices.children){other.disabled=true;if(other.dataset.correct==="true")other.classList.add("correct")}if(!o.correct)b.classList.add("wrong");feedback.hidden=false;add(feedback,"strong","",o.correct?"Correct":"Not quite");add(feedback,"p","", "Answer: "+q.options[0]);add(feedback,"p","",q.why);if(q.jp)add(feedback,"p","",q.jp);advance.disabled=false},"choice");b.dataset.correct=String(o.correct)}
}
document.querySelectorAll(".mode").forEach(b=>b.onclick=()=>start(b.dataset.mode));$("reviewBtn").onclick=()=>{const m=state.missed.some(x=>x.startsWith(mode+":"))?mode:Object.keys(banks).find(k=>state.missed.some(x=>x.startsWith(k+":")))||mode;start(m,true)};save();start("flash");
})();