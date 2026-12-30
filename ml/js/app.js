const $=id=>document.getElementById(id),cart={},telas=['inicio','cardapio','pedido','avaliar','contato','obrigado','privacidade','404'],nomes={inicio:'Início',cardapio:'Cardápio',pedido:'Pedido',avaliar:'Avaliar',contato:'Contato',obrigado:'Obrigado',privacidade:'Privacidade','404':'Erro 404'};
let atual='inicio';
function barra(){const n=Object.values(cart).reduce((a,b)=>a+b,0);const cel=matchMedia('(max-width:600px)').matches;$('barra').hidden=atual==='pedido'||atual==='obrigado'||(!n&&!cel);$('qtd').textContent=n?n+(n===1?' item':' itens'):'';const c=document.querySelector('#barra a');c.textContent=n?'Fazer pedido':'Ver cardápio';c.href=n?'#pedido':'#cardapio'}
function mostrar(){const h=location.hash.slice(1);atual=!h?'inicio':telas.includes(h)?h:'inicio';
document.title=(atual==='inicio'?'':nomes[atual]+' | ')+'Ki Flavor Hamburgueria, Irecê (BA)';
$('trilha').innerHTML=atual==='inicio'?'':'<a href="#inicio">Início</a> › '+nomes[atual];
telas.forEach(t=>$('t-'+t).hidden=t!==atual);
document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+atual?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
barra();scrollTo(0,0)}
addEventListener('hashchange',mostrar);
function muda(n,v){cart[n]=(cart[n]||0)+v;if(cart[n]<1)delete cart[n];lista();barra()}
function lista(){const l=$('lista');l.textContent='';
for(const n in cart){const d=document.createElement('div');d.className='linha';const s=document.createElement('span');s.textContent=cart[n]+'x '+n;d.append(s);
for(const [t,v,a] of [['−',-1,'Tirar um'],['+',1,'Adicionar um']]){const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',a+': '+n);b.onclick=()=>muda(n,v);d.append(b)}l.append(d)}
if(!l.children.length)l.textContent='Nenhum item ainda. Escolha no cardápio ou escreva nas observações.'}
document.querySelectorAll('.add').forEach(b=>b.addEventListener('click',()=>{muda(b.dataset.n,1);b.textContent='Adicionado ('+cart[b.dataset.n]+')'}));
const tipo=()=>document.querySelector('[name=tipo]:checked').value;
$('f').addEventListener('change',()=>$('campoend').hidden=tipo()==='Retirada');
$('f').addEventListener('input',()=>$('erro').textContent='');
$('f').addEventListener('submit',e=>{e.preventDefault();
const n=$('nome').value.trim(),end=$('end').value.trim(),obs=$('obs').value.trim(),i=Object.entries(cart).map(([k,v])=>v+'x '+k);
let m='';if(!n)m='Escreva seu nome.';else if(!i.length&&!obs)m='Escolha um item ou escreva o pedido nas observações.';else if(tipo()==='Entrega'&&!end)m='Informe o endereço de entrega.';
if(m){$('erro').textContent=m;return}
const txt=['Olá! Sou '+n+'.',...i,tipo()+(tipo()==='Entrega'?': '+end:''),'Pagamento: '+$('pag').value,obs&&'Obs.: '+obs].filter(Boolean).join('\n');
try{if($('lembrar').checked){localStorage.setItem('kf',JSON.stringify({n,end,tipo:tipo(),pag:$('pag').value,cart}));botoes(true)}else localStorage.removeItem('kf')}catch(x){}
const a=document.createElement('a');a.href='https://wa.me/5574998160614?text='+encodeURIComponent(txt);a.target='_blank';a.rel='noopener';a.click();location.hash='obrigado'});
const fotos=document.querySelectorAll('.slides img'),pts=document.querySelectorAll('.pontos button');let k=0;
function ir(i){k=i;fotos.forEach((f,j)=>f.classList.toggle('on',j===i));pts.forEach((p,j)=>p.setAttribute('aria-pressed',j===i))}
pts.forEach((p,i)=>p.onclick=()=>ir(i));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>ir((k+1)%fotos.length),4000);
function salvo(){try{return JSON.parse(localStorage.getItem('kf'))}catch(x){return null}}
function botoes(v){$('apagar').hidden=!v;$('repetir').hidden=!v||!Object.keys((salvo()||{}).cart||{}).length}
const g=salvo();
if(g){$('nome').value=g.n||'';$('end').value=g.end||'';$('pag').value=g.pag||'Pix';const r=document.querySelector('[name=tipo][value="'+g.tipo+'"]');if(r)r.checked=true;$('campoend').hidden=tipo()==='Retirada';botoes(true)}
$('repetir').onclick=()=>{const c=(salvo()||{}).cart||{};for(const n in cart)delete cart[n];Object.assign(cart,c);lista();barra()};
$('apagar').onclick=()=>{try{localStorage.removeItem('kf')}catch(x){}$('f').reset();$('campoend').hidden=false;botoes(false)};
$('av').addEventListener('input',()=>$('erroav').textContent='');
$('av').addEventListener('submit',e=>{e.preventDefault();const v=$('nota').value;if(!v){$('erroav').textContent='Escolha uma nota.';return}
const a=document.createElement('a');a.href='https://wa.me/5574998160614?text='+encodeURIComponent('Avaliação do meu pedido: '+v+' de 5.\n'+$('coment').value.trim());a.target='_blank';a.rel='noopener';a.click()});
lista();mostrar();
