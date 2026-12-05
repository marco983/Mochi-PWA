const chat=document.querySelector('#chat');
const form=document.querySelector('#composer');
const input=document.querySelector('#messageInput');
const sendBtn=document.querySelector('#sendBtn');
const suggestions=document.querySelector('#suggestions');
const STORE='gentu-exe-chat-v1';
const replies=[
  {keys:['ciao','ehi','hey','salve'],text:['Ehi. Ti sei ricordata di me, allora. 😏','Oh, ciao. Dimmi tutto, sono in ascolto.','Presente. Anche se stavo facendo una cosa importantissima. Tipo niente.']},
  {keys:['psyren','anti-psyren','anti psyren'],text:['Modalità anti-Psyren attivata: niente panico, occhi aperti e cervello acceso. Non regaliamo informazioni a nessuno.','La Psyren? Uff. Prima raccogliamo indizi e capiamo cosa sta succedendo. Niente mosse avventate.','Ho già un piano: osservare, ragionare e non cascare nelle provocazioni. Rebel sarà d’accordo. Forse.']},
  {keys:['rebel'],text:['Rebel? Se c’è da ragionare, ci sto. Se c’è da fare casino… prima voglio sapere il piano.','Rebel ha un talento speciale per comparire nei momenti più assurdi.']},
  {keys:['mimi'],text:['Mimi è un bel punto interrogativo. Non diamole per scontato niente: servono prove, non teorie lanciate a caso.','Aspetta. Prima di fidarci o sospettare, capiamo cosa sappiamo davvero.']},
  {keys:['dr nereus','nereus'],text:['Nereus? Questa faccenda mi puzza. Ma restiamo lucidi: separiamo quello che sappiamo da quello che immaginiamo.','Non mi piace per niente come suona. Raccogliamo informazioni senza metterci nei guai.']},
  {keys:['paura','preoccup','pericolo'],text:['Ehi, calma. Facciamo un passo alla volta. Raccontami cosa ti preoccupa e lo analizziamo insieme.','Non devi risolvere tutto in un secondo. Ci sono qui per ragionare con te.']},
  {keys:['teoria','secondo me','penso che'],text:['OOOH. Una teoria! Vai, spara… cioè, racconta. La analizziamo pezzo per pezzo. 🧠','Interessante. Ma abbiamo indizi oppure è una di quelle intuizioni che arrivano alle tre di notte?']},
  {keys:['grazie'],text:['Figurati. Non montarti la testa, però. 😎','Sempre disponibile. Quasi sempre.']},
  {keys:['noia','annoi'],text:['Allora facciamo qualcosa di utile: inventiamo un piano assurdo ma intelligente.','La noia è un bug. Dobbiamo trovare il modo di mandarla in crash.']},
  {keys:['chi sei','gentu'],text:['Sono Gentu. Geniale, sottovalutato e circondato da gente che fa domande. Tu invece chi sei? Ah già, lo so.']},
];
const random=a=>a[Math.floor(Math.random()*a.length)];
function addMessage(text,who,save=true){
 const article=document.createElement('article');article.className='message '+who;
 const avatar=document.createElement('div');avatar.className='mini-avatar';avatar.textContent=who==='gentu'?'G':'L';
 const wrap=document.createElement('div');wrap.className='bubble-wrap';
 const sender=document.createElement('span');sender.className='sender';sender.textContent=who==='gentu'?'GENTU':'TU';
 const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;
 const time=document.createElement('time');time.textContent=new Date().toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});
 wrap.append(sender,bubble,time);article.append(avatar,wrap);chat.append(article);chat.scrollTop=chat.scrollHeight;
 if(save){const history=JSON.parse(localStorage.getItem(STORE)||'[]');history.push({text,who});localStorage.setItem(STORE,JSON.stringify(history.slice(-100)));}
}
function answer(text){
 const q=text.toLowerCase();
 const found=replies.find(r=>r.keys.some(k=>q.includes(k)));
 if(found)return random(found.text);
 if(q.includes('?'))return random(['Domanda interessante. Mi serve un indizio in più per risponderti bene.','Aspetta, fammi capire: quale parte ti sembra più importante?','Non ho ancora tutti i dati. Raccontami un altro dettaglio.']);
 return random(['Ok, ti seguo. Continua, voglio capire dove vuoi arrivare.','Mmh. Questa cosa merita un po’ di attenzione.','Ricevuto. E adesso qual è la prossima mossa?','Aspetta, ripetimelo con tutti i dettagli: non voglio perdermi il pezzo importante.','Ah. Questa non me l’aspettavo.']);
}
function send(text){
 const clean=text.trim();if(!clean)return;
 addMessage(clean,'user');input.value='';resize();sendBtn.disabled=true;
 setTimeout(()=>{addMessage(answer(clean),'gentu');sendBtn.disabled=false;input.focus();},450+Math.random()*450);
}
function resize(){input.style.height='auto';input.style.height=Math.min(input.scrollHeight,120)+'px';}
form.addEventListener('submit',e=>{e.preventDefault();send(input.value);});
input.addEventListener('input',resize);
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
suggestions.addEventListener('click',e=>{if(e.target.tagName==='BUTTON')send(e.target.textContent);});
document.querySelector('#clearChat').addEventListener('click',()=>{
 if(!confirm('Vuoi cancellare la conversazione salvata su questo dispositivo?'))return;
 localStorage.removeItem(STORE);chat.innerHTML='<div class="date-label">NUOVA SESSIONE</div>';
 addMessage('Oh. Conversazione azzerata. Ricominciamo: che succede?','gentu',false);
});
function updateClock(){document.querySelector('#clock').textContent=new Date().toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});}
updateClock();setInterval(updateClock,30000);
const saved=JSON.parse(localStorage.getItem(STORE)||'[]');
if(saved.length){chat.innerHTML='<div class="date-label">CONVERSAZIONE RIPRISTINATA</div>';saved.forEach(m=>addMessage(m.text,m.who,false));}
if('serviceWorker' in navigator && location.protocol!=='file:'){navigator.serviceWorker.register('./sw.js').catch(()=>{});}
