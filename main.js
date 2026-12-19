{
const jobs = [
  {when:'Mar 2026 – present', title:'Junior AI Engineer (part-time)', where:'Enterprise collaboration platform for the MENA market',
   points:[
     ['LLM serving','Migrated the inference backend from Ollama to vLLM and deployed Qwen3.5-4B with real-time token streaming.'],
     ['AI microservices','Designed FastAPI microservices for multi-turn, context-aware conversations, with async background jobs (ARQ + Valkey) and vector search (PostgreSQL/pgvector).'],
     ['Output quality','Built and iterated on structured prompt templates that made responses more reliable and reduced hallucinations.'],
     ['Mentoring','Supervised a university intern, designing a RAG mini-project and running weekly code reviews.']],
   stack:'vLLM, Qwen, FastAPI, ARQ, Valkey, PostgreSQL/pgvector, Docker, Python'},
  {when:'Sep 2025 – present', title:'Teaching Assistant (part-time)', where:'AASTMT',
   points:[['Course instruction','Lab sessions and tutorial support for undergraduate courses including Digital Logic.']]},
  {when:'Sep 2024 – present', title:'Teaching Assistant', where:'Modern University for Technology and Information (MTI)',
   points:[
     ['Course instruction','Lab sessions and tutorials for Object-Oriented Programming, Database Systems and Microprocessors.'],
     ['Project supervision','Supervised and graded Database Systems II projects, and built grade-tracking tools with pandas and openpyxl to automate scores for 80+ students.']]}
];

const projects = [
  {tag:'Speech · ASR', name:'Quran-ARS: automatic recitation scoring', big:'0.98', bigl:'word accuracy (0.93 with phone noise, 0.88 on children\'s speech)',
   points:['Scores Quran recitation with a 2B-parameter Arabic ASR model (NAMAA-Space/Cohere-Speech-Tashkeel-2B) that outputs diacritics from the audio, so memorization and tajweed are graded in one pass.',
           'Word-level grader (Needleman-Wunsch + CER) and a tajweed-aware harakat grader against a canonical Quran database, with 0–1.4% harakat false-rejection rates.',
           'Shipped as an async FastAPI service with webhook delivery, in Docker on serverless GPUs (Modal, RunPod).'],
   tech:'Hugging Face Transformers, PyTorch, FastAPI, Docker, Arabic NLP preprocessing',
   links:[['Code on GitHub','https://github.com/HassanAbdelshafy21/Quran-ARS']]},
  {tag:'NLP · Arabic dialects', name:'fusha2masry: MSA to Egyptian Arabic', big:'27.4', bigl:'BLEU (53.8 chrF) on held-out test data',
   points:['Fine-tuned a 367M-parameter AraT5 model to translate Modern Standard Arabic into spoken Cairo Egyptian Arabic.',
           'Traced a hallucination bug on short inputs with confidence probing, then fixed it by generating 6,000+ synthetic training examples with a local LLM.',
           'Served with FastAPI and published on Hugging Face with a full model card.'],
   tech:'AraT5, Hugging Face Transformers, FastAPI',
   links:[['Model on Hugging Face','https://huggingface.co/HassanAbdelshafy1/fusha2masry'],['Code on GitHub','https://github.com/HassanAbdelshafy21/fusha2masry']]},
  {tag:'LLMs · Agents · RAG', name:'Financial AI agent', big:'9', bigl:'specialized tools with persistent conversation memory',
   points:['A LangChain agent with tools for data retrieval, numerical calculation and explanation.',
           'RAG over financial documents with embeddings and FAISS, for grounded answers with citations.'],
   tech:'LangChain, LangGraph, FAISS, Python',
   links:[['Code on GitHub','https://github.com/HassanAbdelshafy21/financial-ai-agents']]},
  {tag:'Computer vision', name:'Hand gesture recognition', big:'A', bigl:'grade for my B.Sc. graduation project',
   points:['Led the team that built a real-time YOLOv5 + OpenCV gesture recognizer, from collecting a custom dataset to live inference.'],
   tech:'YOLOv5, OpenCV, Python',
   links:[['Code on GitHub','https://github.com/HassanAbdelshafy21/HandGestureRecognition']]}
];

const steps = [
  ['done','Zero-shot baseline','Experiment 0: current ASR models measured on six evaluation sets'],
  ['now','LoRA placement experiments','Encoder vs decoder vs cross-attention vs all layers in Whisper-large-v3-turbo'],
  ['next','GraphRAG over the research','A knowledge graph an LLM can answer from']
];

const sets = [['MGB-3 test',5.18],['MGB-3 dev',4.02],['ArzEn dev',2.90],['ArzEn test',2.87],['FLEURS ar_eg',1.30],['El Da7ee7 CS',1.04]];

const skills = [
  ['Speech & audio',['Whisper','LoRA fine-tuning for ASR','Hugging Face speech models','WER / CER evaluation','Arabic normalization & diacritics','Sequence alignment']],
  ['LLMs & NLP',['vLLM','LangChain','LangGraph','RAG','Prompt engineering','Transformers','LoRA / QLoRA','AraT5']],
  ['Machine learning',['PyTorch','TensorFlow','scikit-learn','OpenCV','YOLO']],
  ['Backend & deployment',['Python','FastAPI','Docker','Git','SQL','PostgreSQL / pgvector','FAISS','ARQ','Valkey / Redis','Modal','RunPod']]
];

const $ = id => document.getElementById(id);

$('jobs').innerHTML = jobs.map(j => `
  <li class="job">
    <div class="when">${j.when}</div>
    <div>
      <h3>${j.title}</h3>
      <p class="where">${j.where}</p>
      <ul>${j.points.map(([b,t]) => `<li><b>${b}:</b> ${t}</li>`).join('')}</ul>
      ${j.stack ? `<p class="stack-line">Stack: ${j.stack}</p>` : ''}
    </div>
  </li>`).join('');

$('cards').innerHTML = projects.map(p => `
  <article class="card">
    <p class="tag">${p.tag}</p>
    <h3>${p.name}</h3>
    <div class="big">${p.big}</div>
    <p class="bigl">${p.bigl}</p>
    <ul>${p.points.map(t => `<li>${t}</li>`).join('')}</ul>
    <p class="tech">${p.tech}</p>
    <div class="go">${p.links.map(([l,u]) => `<a href="${u}">${l} →</a>`).join('')}</div>
  </article>`).join('');

$('steps').innerHTML = steps.map(([s,b,t],i) => `
  <li class="${s}"><span class="n">${s==='done'?'✓':i+1}</span><div><b>${b}</b><span class="s">${t}</span></div></li>`).join('');

const max = Math.max(...sets.map(s => s[1]));
$('sets').innerHTML = sets.map(([n,h]) => `
  <div class="set"><span>${n}</span><div class="track"><div class="fill" style="width:${h/max*100}%"></div></div><span class="h">${h.toFixed(2)} h</span></div>`).join('');

$('skillgrid').innerHTML = skills.map(([h,list]) => `
  <div><h3>${h}</h3><div class="chips">${list.map(s => `<span>${s}</span>`).join('')}</div></div>`).join('');

$('yr').textContent = new Date().getFullYear();

// Hero: waveform + code-switched transcript
const words = [
  ['أنا',"I'm",'ar'],['حسن','Hassan','ar'],['ببني','I build','ar'],['speech AI','','en'],
  ['بتفهم','that gets','ar'],['عربي','Arabic','ar'],['و','and','ar'],['English','','en']
];
$('tokens').innerHTML = words.map(([w,g,l]) => `
  <span class="tok ${l}" lang="${l}">${w}<small>${l==='en'?'EN':g}</small></span>`).join('');
const toks = [...document.querySelectorAll('.tok')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const svg = $('wave');
const NS = 'http://www.w3.org/2000/svg';
let bars = [];
const segOf = i => Math.min(words.length - 1, Math.floor(i / bars.length * words.length));
function build(){
  const w = svg.clientWidth, h = svg.clientHeight;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = '';
  const n = Math.max(24, Math.floor(w / 9));
  const bw = w / n;
  bars = [];
  for (let i = 0; i < n; i++){
    const r = document.createElementNS(NS, 'rect');
    r.setAttribute('x', i*bw + bw*0.2);
    r.setAttribute('width', bw*0.6);
    r.setAttribute('rx', bw*0.3);
    svg.appendChild(r);
    bars.push(r);
  }
  // words are shown right-to-left, so map bars right-to-left too
  bars.forEach((r,i) => { const seg = segOf(bars.length-1-i); if (words[seg][2]==='en') r.classList.add('en'); });
  draw(0);
}
function draw(t){
  const h = svg.clientHeight, mid = h/2;
  const head = reduce ? bars.length : Math.floor((t/90) % (bars.length*1.35));
  bars.forEach((r,i) => {
    const k = bars.length-1-i;
    const env = Math.abs(Math.sin(k*0.37) * Math.cos(k*0.11)) * 0.75 + 0.18;
    const live = reduce ? 1 : (k <= head ? 1 : 0.18);
    const wob = reduce ? 1 : 0.85 + 0.15*Math.sin(t/180 + k);
    const bh = Math.max(4, env * wob * live * (h-8));
    r.setAttribute('y', mid - bh/2);
    r.setAttribute('height', bh);
    r.style.opacity = k <= head ? 1 : .35;
  });
  const shown = reduce ? words.length : Math.min(words.length, Math.floor(head / bars.length * words.length) + (head>0?1:0));
  toks.forEach((el,i) => el.classList.toggle('on', i < shown));
}
const ro = new ResizeObserver(build);
ro.observe(svg);
if (!reduce){
  const loop = t => { draw(t); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
}
