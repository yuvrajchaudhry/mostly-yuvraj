const target=$('#target'),start=$('#start'),field=$('#field');
let best=0,points=0,deadline=0,timer;
try{best=Number(localStorage.getItem('yc.aim'))||0}catch{}
$('#record').textContent=t('best')+' '+best;
function place(){
 target.style.left=Math.random()*(field.clientWidth-54)+'px';
 target.style.top=Math.random()*(field.clientHeight-54)+'px';
 move(target,{scale:[.7,1]},{duration:.13});
}
function tick(){
 const left=Math.max(0,Math.ceil((deadline-performance.now())/1000));
 $('#time').textContent=left+t('sec');
 if(left)return;
 clearInterval(timer);
 target.hidden=true;
 $('#menu').hidden=false;
 finished=true;newBest=points>best;$('#result').textContent=scoreText(points,newBest);
 best=Math.max(best,points);
 $('#record').textContent=t('best')+' '+best;
 try{localStorage.setItem('yc.aim',best)}catch{}
 start.firstChild.data=t('again')+' ';
 if(document.activeElement===target)start.focus({preventScroll:true});
}
start.onclick=()=>{
 finished=false;points=0;deadline=performance.now()+15000;
 $('#hits').textContent=t('hits')+' 0';
 $('#menu').hidden=true;target.hidden=false;
 place();tick();timer=setInterval(tick,80);target.focus({preventScroll:true});
};
target.onclick=()=>{if(performance.now()>=deadline)return tick();$('#hits').textContent=t('hits')+' '+(++points);place()};
target.onkeydown=e=>{if(e.repeat)e.preventDefault()};
addEventListener('resize',()=>{if(!target.hidden)place()});
function progress(){$('#progress').style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'}
addEventListener('scroll',progress,{passive:true});progress();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){move(e.target,{y:[20,0],opacity:[.4,1]},{duration:.45});observer.unobserve(e.target)}
}));
document.querySelectorAll('.entry').forEach(el=>observer.observe(el));

// Topic positions use percentages so the edges follow the layout at any width.
const graph = document.querySelector('#graph');
const topics = [...graph.querySelectorAll('button')];
const positions = [[24,9],[75,10],[12,34],[45,32],[82,36],[24,61],[76,60],[25,89],[76,88]];
const edges = [[0,1],[0,2],[0,3],[1,4],[2,3],[3,4],[3,5],[3,6],[4,6],[5,6],[5,7],[7,8]];
const links = edges.map(([a,b])=>{
  const line = document.createElementNS('http://www.w3.org/2000/svg','line');
  line.setAttribute('x1',positions[a][0]);
  line.setAttribute('y1',positions[a][1]);
  line.setAttribute('x2',positions[b][0]);
  line.setAttribute('y2',positions[b][1]);
  graph.querySelector('svg').append(line);
  return line;
});
let selected = -1;
function highlightTopic(index){
  selected = selected===index ? -1 : index;
  const neighbors = new Set();
  edges.forEach(([a,b],i)=>{
    const active = a===selected || b===selected;
    links[i].classList.toggle('related',active);
    if(active) neighbors.add(a===selected ? b : a);
  });
  topics.forEach((topic,i)=>{
    topic.setAttribute('aria-pressed',String(i===selected));
    topic.classList.toggle('related',neighbors.has(i));
    if(i===selected || neighbors.has(i)) move(topic,{scale:[.94,1.04,1]},{duration:.32,delay:i===selected?0:.09});
  });
  document.querySelector('.graph-status').textContent=selected<0?t('all'):topics[selected].textContent+t('related')+[...neighbors].map(i=>topics[i].textContent).join(', ');
}
topics.forEach((topic,i)=>{
  topic.style.left=positions[i][0]+'%';
  topic.style.top=positions[i][1]+'%';
  topic.onclick=()=>highlightTopic(i);
});
graph.addEventListener('keydown',e=>{if(e.key==='Escape' && selected!==-1)highlightTopic(selected)});
graph.addEventListener('click',e=>{if(!e.target.closest('button') && selected!==-1)highlightTopic(selected)});
const graphObserver=new IntersectionObserver(entries=>{
  if(!entries[0].isIntersecting)return;
  graphObserver.disconnect();
  move(graph.querySelector('svg'),{opacity:[0,1]},{duration:.65});
  topics.forEach((topic,i)=>move(topic,{scale:[.8,1],opacity:[0,1]},{duration:.32,delay:i*.045}));
});
graphObserver.observe(graph);

// A single entrance per illustration. Hover replays a small tilt.
const sketches=new IntersectionObserver(entries=>{
 for(const {target:art,isIntersecting} of entries){
  if(!isIntersecting)continue;
  sketches.unobserve(art);
  move(art,{y:[14,0],rotate:[-6,0],opacity:[.3,1]},{duration:.55});
 }
},{threshold:.25});
document.querySelectorAll('.sketch').forEach(art=>{
 sketches.observe(art);
 art.onpointerenter=event=>{
  if(event.pointerType==='mouse')move(art,{rotate:[0,6,-3,0]},{duration:.55});
 };
});
