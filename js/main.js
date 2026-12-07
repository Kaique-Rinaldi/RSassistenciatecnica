document.documentElement.classList.add("js");
var NUM="5562993167313";
var NM={lavar:"máquina de lavar",lavaseca:"lava e seca",louca:"lava-louças",ar:"ar-condicionado"};function PO(k){return k==="ar"?"meu ":"minha "}
var NP=["Tomada, disjuntor ou cabo de energia","Trava da porta ou tampa","Placa eletrônica ou comando"];
var VZ=["Mangueiras ou conexões soltas","Vedação da porta ressecada","Bomba ou retentor com vedação gasta"];
var DR=["Filtro ou bomba com resíduos","Mangueira de saída dobrada ou obstruída","Sensor de nível ou placa"];
var D={
lavar:{"Não centrifuga":["Roupas mal distribuídas ou excesso de carga","Problema na drenagem (bomba ou mangueira)","Sensor da tampa ou trava","Motor ou placa eletrônica"],"Não liga":NP,"Não drena":DR,"Faz barulho":["Máquina desnivelada","Objetos presos no cesto ou na bomba","Rolamentos ou amortecedores desgastados"],"Vaza água":VZ},
lavaseca:{"Não seca":["Filtro ou condensador com fiapos","Resistência ou termostato","Excesso de roupa no ciclo"],"Roupa úmida":["Ciclo de secagem curto","Ventilação comprometida","Sensor de umidade"],"Não aquece":["Resistência queimada","Termostato ou sensor de temperatura","Placa eletrônica"],"Erro no painel":["Código aponta sensor, porta ou drenagem","O manual do modelo traz o significado","O diagnóstico confirma a origem"],"Não liga":NP},
louca:{"Não drena":DR,"Louça suja":["Braço aspersor entupido","Filtro sujo","Dosagem de detergente, sal ou abrilhantador","Pressão da água baixa"],"Não seca":["Falta de abrilhantador","Resistência de secagem","Porta sem vedação correta"],"Vaza água":["Vedação da porta","Mangueiras e conexões","Excesso de espuma"],"Não liga":NP},ar:{"Não gela":["Gás refrigerante baixo ou vazamento","Filtros e serpentina sujos","Compressor ou capacitor"],"Pinga água":["Dreno entupido","Instalação desnivelada","Filtro sujo"],"Não liga":["Energia, disjuntor ou controle remoto","Placa eletrônica","Capacitor"],"Faz barulho":["Hélice ou ventilador com folga","Fixação da unidade externa","Compressor"]}};
var st={eq:"lavar",sy:null},tm;
function wa(m){return "https://wa.me/"+NUM+"?text="+encodeURIComponent(m)}
function gm(k){return k==="geral"?"Olá! Acessei o site da RS Assistência Técnica e gostaria de solicitar um orçamento. Poderiam me ajudar?":"Olá! Acessei o site da RS Assistência Técnica e gostaria de solicitar um orçamento para "+PO(k)+NM[k]+". Poderiam me ajudar?"}
function dm(){return "Olá! Acessei o site da RS Assistência Técnica e preciso de ajuda com "+PO(st.eq)+NM[st.eq]+(st.sy?". O problema é: "+st.sy.toLowerCase():"")+". Poderiam me orientar e passar um orçamento?"}
function track(n,p){window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:n},p||{}))}
function chips(){var b=document.getElementById("sy");b.innerHTML="";Object.keys(D[st.eq]).forEach(function(s){var x=document.createElement("button");x.type="button";x.textContent=s;x.setAttribute("aria-pressed",st.sy===s);x.onclick=function(){st.sy=s;chips();show()};b.appendChild(x)})}
function show(){var r=document.getElementById("res"),bar=document.getElementById("bar");document.getElementById("dcta").href=wa(dm());clearTimeout(tm);
if(!st.sy){r.innerHTML='<p class="mut">Selecione um sintoma para ver as possíveis causas.</p>';return}
bar.classList.remove("go");void bar.offsetWidth;bar.classList.add("go");r.innerHTML='<p class="mut">Analisando sintoma...</p>';
tm=setTimeout(function(){r.innerHTML="<h3>"+NM[st.eq].charAt(0).toUpperCase()+NM[st.eq].slice(1)+": "+st.sy.toLowerCase()+"</h3><p class=\"mut\" style=\"margin-top:6px\">Causas mais comuns:</p><ul>"+D[st.eq][st.sy].map(function(c,i){return '<li style="animation-delay:'+(i*.12)+'s">'+c+"</li>"}).join("")+"</ul>"},900)}
document.querySelectorAll("#eq button").forEach(function(b){b.onclick=function(){st.eq=b.dataset.k;st.sy=null;document.querySelectorAll("#eq button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});chips();show()}});
document.querySelectorAll("[data-wa]").forEach(function(a){var k=a.dataset.wa;if(k!=="custom")a.href=wa(gm(k));a.target="_blank";a.rel="noopener noreferrer";a.addEventListener("click",function(){track("whatsapp_click",{service:k==="custom"?st.eq:k})})});
chips();show();
(function(){var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll(".num").forEach(function(el){var to=el.dataset.year?new Date().getFullYear()-(+el.dataset.year):+el.dataset.to;var F=function(n){return (el.dataset.pre||"")+n.toLocaleString("pt-BR")+(el.dataset.suf||"")};el.textContent=F(to);if(reduce)return;el.textContent=F(0);var sn=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;sn.disconnect();var t0=performance.now();(function f(t){var p=Math.min((t-t0)/1400,1);el.textContent=F(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)})(t0)},{threshold:.6});sn.observe(el)});
var pop=document.getElementById("pop"),shown=false,last=null,t0=Date.now(),conv=false;
try{shown=sessionStorage.getItem("rs_pop")==="1"}catch(e){}
function openPop(src){if(shown||conv)return;shown=true;try{sessionStorage.setItem("rs_pop","1")}catch(e){}last=document.activeElement;pop.hidden=false;pop.querySelector(".popb").focus();track("exit_popup_view",{trigger:src||"exit_intent"})}
function closePop(){pop.hidden=true;if(last&&last.focus)last.focus()}
document.addEventListener("mouseout",function(e){if(!e.relatedTarget&&e.clientY<=0&&Date.now()-t0>8000)openPop("exit_intent")});
if(matchMedia("(pointer:coarse)").matches){var ly=scrollY,up=0;addEventListener("scroll",function(){var y=scrollY,d=y-ly;ly=y;up=d<0?up-d:0;if(Date.now()-t0<8000)return;if(up>350&&y>800)openPop("scroll_up");else if(innerHeight+y>=document.documentElement.scrollHeight-40)openPop("page_end")},{passive:true})}
document.getElementById("px").onclick=closePop;document.getElementById("pn").onclick=closePop;
pop.addEventListener("click",function(e){if(e.target===pop)closePop()});
document.addEventListener("keydown",function(e){if(pop.hidden)return;if(e.key==="Escape")closePop();if(e.key==="Tab"){var f=pop.querySelectorAll("a,button"),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
document.querySelectorAll("[data-wa]").forEach(function(a){a.addEventListener("click",function(){conv=true;if(a.dataset.pop)closePop()})});
pop.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.addEventListener("click",function(){conv=true})});
})();
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el,i){el.style.transitionDelay=(i%4)*70+"ms";io.observe(el)});
(function(){var b=document.getElementById("mb"),m=document.getElementById("mn");if(!b||!m)return;function set(o){m.hidden=!o;b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Fechar menu":"Abrir menu")}
b.addEventListener("click",function(){set(m.hidden)});
m.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){set(false)})});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!m.hidden){set(false);b.focus()}});
document.addEventListener("click",function(e){if(!m.hidden&&!m.contains(e.target)&&!b.contains(e.target))set(false)});
matchMedia("(min-width:821px)").addEventListener("change",function(e){if(e.matches)set(false)})})();
