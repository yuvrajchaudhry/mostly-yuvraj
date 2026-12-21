const target=$('#target'),start=$('#start'),field=$('#field');
let best=0,points=0,deadline=0,timer;
try{best=Number(localStorage.getItem('yc.aim'))||0}catch{}
$('#record').textContent='Best '+best;
function place(){
 target.style.left=Math.random()*(field.clientWidth-54)+'px';
 target.style.top=Math.random()*(field.clientHeight-54)+'px';
 move(target,{scale:[.7,1]},{duration:.13});
}
function tick(){
 const left=Math.max(0,Math.ceil((deadline-performance.now())/1000));
 $('#time').textContent=left+'s';
 if(left)return;
 clearInterval(timer);
 target.hidden=true;
 $('#menu').hidden=false;
 $('#result').textContent=points+(points===1?' hit':' hits')+(points>best?' · New best!':'');
 best=Math.max(best,points);
 $('#record').textContent='Best '+best;
 try{localStorage.setItem('yc.aim',best)}catch{}
 start.textContent='Play again ↗';
 if(document.activeElement===target)start.focus({preventScroll:true});
}
start.onclick=()=>{
 points=0;deadline=performance.now()+15000;
 $('#hits').textContent='Hits 0';
 $('#menu').hidden=true;target.hidden=false;
 place();tick();timer=setInterval(tick,80);target.focus({preventScroll:true});
};
target.onclick=()=>{if(performance.now()>=deadline)return tick();$('#hits').textContent='Hits '+(++points);place()};
target.onkeydown=e=>{if(e.repeat)e.preventDefault()};
addEventListener('resize',()=>{if(!target.hidden)place()});
function progress(){$('#progress').style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'}
addEventListener('scroll',progress,{passive:true});progress();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){move(e.target,{y:[20,0],opacity:[.4,1]},{duration:.45});observer.unobserve(e.target)}
}));
document.querySelectorAll('.entry').forEach(el=>observer.observe(el));
