/* R.L. Motion System — stable session keys, independent of asset versions. */
(function(g){if(g.RLMotion)return;
const prefix='rl-motion:',memory=new Set();
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen=id=>{try{return memory.has(id)||sessionStorage.getItem(prefix+id)==='1'}catch(e){return memory.has(id)}};
const complete=id=>{memory.add(id);try{sessionStorage.setItem(prefix+id,'1')}catch(e){}};
const root=document.documentElement;
const emit=name=>{root.classList.add(name);document.dispatchEvent(new Event('rl-motion:'+name))};
const timing=Object.freeze({typingStart:2400,caretLead:900,typingStep:85,typingJitter:60,wordPause:260,handwriting:2640,paragraph:1000,cardStagger:220,maskFinish:300,navbarFallback:3300});
g.RLMotion=Object.freeze({seen,complete,reduced,emit,timing});
})(window);