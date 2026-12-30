// Cole aqui o ID do Google Analytics (ex.: G-XXXXXXXXXX)
const GA='';
function medir(){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.append(s);window.dataLayer=window.dataLayer||[];function g(){dataLayer.push(arguments)}g('js',new Date());g('config',GA)}
if(GA){let c;try{c=localStorage.getItem('kf-ga')}catch(x){}
const av=document.getElementById('aviso');if(c==='sim')medir();else if(!c)av.hidden=false;
const resp=v=>{try{localStorage.setItem('kf-ga',v)}catch(x){}av.hidden=true;if(v==='sim')medir()};
document.getElementById('aceito').onclick=()=>resp('sim');document.getElementById('recuso').onclick=()=>resp('nao')}
