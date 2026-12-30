let som=true,ac;
function nota(f,d,dur,v,fim){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.type='sine';o.frequency.setValueAtTime(f,t);if(fim)o.frequency.exponentialRampToValueAtTime(fim,t+.07);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur+.02)}
document.addEventListener('click',e=>{const el=e.target.closest('.add,#f button.btn:not(#apagar),#av button.btn,#barra a,#som');if(!el||!e.isTrusted)return;
if(el.id==='som'){som=!som;el.textContent=som?'Som ligado':'Som desligado';el.setAttribute('aria-pressed',som)}
if(!som)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();nota(330,0,.09,.07,220)}catch(x){}});
