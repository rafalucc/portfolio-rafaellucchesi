(function(){
var root=document.documentElement;if(!root.classList.contains('js-type'))return;
var waiting=Array.from(document.querySelectorAll('.home-cards .reveal')),queue=[],pending=false,ticking=false,started=false;
function flush(){pending=false;queue.sort((a,b)=>a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1).forEach((el,k)=>setTimeout(()=>el.classList.add('is-in'),k*RLMotion.timing.cardStagger));queue=[]}
function check(){ticking=false;var vh=innerHeight||root.clientHeight;waiting=waiting.filter(el=>{var r=el.getBoundingClientRect(),ok=r.top<0||(r.height>vh?Math.min(r.bottom,vh)-Math.max(r.top,0)>=vh*.9:r.bottom<=vh+1);if(ok)queue.push(el);return !ok});if(queue.length&&!pending){pending=true;requestAnimationFrame(flush)}if(!waiting.length){removeEventListener('scroll',request);removeEventListener('resize',request)}}
function request(){if(!ticking){ticking=true;requestAnimationFrame(check)}}
function start(){if(started)return;started=true;addEventListener('scroll',request,{passive:true});addEventListener('resize',request);request()}
if(root.classList.contains('hero-done'))start();else document.addEventListener('rl-motion:hero-done',start,{once:true});
})();