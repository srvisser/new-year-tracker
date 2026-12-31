// Places that share a midnight. Midnights come from the time zone names, so summer time and future years are right.
const PLACES=[
['Pacific/Kiritimati','Kiribati (Line Islands)'],
['Pacific/Chatham','Chatham Islands'],
['Pacific/Auckland','New Zealand'],['Pacific/Tongatapu','Tonga'],['Pacific/Apia','Samoa'],
['Pacific/Fiji','Fiji'],['Pacific/Majuro','Marshall Islands'],['Pacific/Funafuti','Tuvalu'],
['Australia/Sydney','Sydney and Melbourne'],['Pacific/Guadalcanal','Solomon Islands'],['Pacific/Noumea','New Caledonia'],['Pacific/Efate','Vanuatu'],
['Australia/Adelaide','Adelaide'],
['Australia/Brisbane','Brisbane'],['Pacific/Port_Moresby','Papua New Guinea'],['Pacific/Guam','Guam'],
['Australia/Darwin','Darwin'],
['Asia/Tokyo','Japan'],['Asia/Seoul','South Korea'],['Pacific/Palau','Palau'],
['Asia/Shanghai','China'],['Asia/Manila','Philippines'],['Asia/Singapore','Singapore'],['Asia/Kuala_Lumpur','Malaysia'],['Australia/Perth','Perth'],
['Asia/Bangkok','Thailand'],['Asia/Ho_Chi_Minh','Vietnam'],['Asia/Phnom_Penh','Cambodia'],['Asia/Vientiane','Laos'],['Asia/Jakarta','Jakarta'],
['Asia/Yangon','Myanmar'],
['Asia/Dhaka','Bangladesh'],['Asia/Thimphu','Bhutan'],['Asia/Bishkek','Kyrgyzstan'],
['Asia/Kathmandu','Nepal'],
['Asia/Kolkata','India'],['Asia/Colombo','Sri Lanka'],
['Asia/Karachi','Pakistan'],['Asia/Almaty','Kazakhstan'],['Asia/Tashkent','Uzbekistan'],['Asia/Dushanbe','Tajikistan'],['Asia/Ashgabat','Turkmenistan'],['Indian/Maldives','Maldives'],
['Asia/Kabul','Afghanistan'],
['Asia/Dubai','United Arab Emirates'],['Asia/Muscat','Oman'],['Asia/Tbilisi','Georgia'],['Asia/Yerevan','Armenia'],['Asia/Baku','Azerbaijan'],['Indian/Mauritius','Mauritius'],
['Asia/Tehran','Iran'],
['Europe/Istanbul','Turkey'],['Europe/Moscow','Moscow'],['Asia/Riyadh','Saudi Arabia'],['Asia/Baghdad','Iraq'],['Africa/Nairobi','Kenya'],['Africa/Addis_Ababa','Ethiopia'],
['Europe/Athens','Greece'],['Europe/Helsinki','Finland'],['Europe/Kyiv','Ukraine'],['Europe/Bucharest','Romania'],['Africa/Cairo','Egypt'],['Asia/Jerusalem','Israel'],['Africa/Johannesburg','South Africa'],
['Europe/Berlin','Germany'],['Europe/Amsterdam','Netherlands'],['Europe/Paris','France'],['Europe/Rome','Italy'],['Europe/Madrid','Spain'],['Europe/Warsaw','Poland'],['Europe/Stockholm','Sweden'],['Africa/Lagos','Nigeria'],
['Europe/London','United Kingdom'],['Europe/Dublin','Ireland'],['Europe/Lisbon','Portugal'],['Atlantic/Reykjavik','Iceland'],['Africa/Accra','Ghana'],
['Atlantic/Cape_Verde','Cape Verde'],['Atlantic/Azores','Azores'],
['America/Nuuk','Greenland'],['Atlantic/South_Georgia','South Georgia'],
['America/Sao_Paulo','Brazil (east)'],['America/Argentina/Buenos_Aires','Argentina'],['America/Santiago','Chile'],['America/Montevideo','Uruguay'],
['America/St_Johns','Newfoundland'],
['America/Halifax','Nova Scotia'],['America/Caracas','Venezuela'],['America/La_Paz','Bolivia'],['America/Puerto_Rico','Puerto Rico'],
['America/New_York','New York'],['America/Toronto','Toronto'],['America/Havana','Cuba'],['America/Jamaica','Jamaica'],['America/Bogota','Colombia'],['America/Lima','Peru'],
['America/Chicago','Chicago'],['America/Mexico_City','Mexico City'],['America/Guatemala','Guatemala'],['America/Costa_Rica','Costa Rica'],
['America/Denver','Denver'],['America/Phoenix','Phoenix'],['America/Edmonton','Calgary'],
['America/Los_Angeles','Los Angeles'],['America/Vancouver','Vancouver'],['America/Tijuana','Tijuana'],
['America/Anchorage','Alaska'],
['Pacific/Marquesas','Marquesas Islands'],
['Pacific/Honolulu','Hawaii'],['Pacific/Tahiti','Tahiti'],
['Pacific/Pago_Pago','American Samoa'],['Pacific/Niue','Niue']];

const $=i=>document.getElementById(i),H=36e5;
// ?at=2026-12-31T22:59:50Z starts the page at another moment, for testing.
const at=Date.parse(new URLSearchParams(location.search).get('at')),shift=at?at-Date.now():0;
const now=()=>Date.now()+shift;

// The moment a new year starts in a time zone.
function midnight(tz,year){
  const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'});
  const wall=Date.UTC(year,0,1);let t=wall;
  for(let i=0;i<2;i++){
    const p={};for(const x of f.formatToParts(t))p[x.type]=+x.value;
    t+=wall-Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);
  }
  return t;
}
function build(year){
  const m=new Map();
  for(const [tz,name] of PLACES){
    let t;try{t=midnight(tz,year)}catch{continue}     // a time zone this browser does not know
    m.has(t)?m.get(t).push(name):m.set(t,[name]);
  }
  return [...m].sort((a,b)=>a[0]-b[0]).map(([t,names])=>({t,names}));
}
const own=y=>new Date(y,0,1).getTime();
let year,Z,shown=-1,seen='';
function pick(){                                      // stay on a new year until half a day after its last midnight
  year=new Date(now()).getUTCFullYear();Z=build(year);
  if(now()>Z.at(-1).t+12*H)Z=build(++year);
  shown=-1;
  const a=Z[0].t,span=Z.at(-1).t-a;
  $('track').querySelectorAll('i').forEach(x=>x.remove());
  for(const z of Z.slice(1,-1)){const i=document.createElement('i');i.style.left=(z.t-a)/span*100+'%';$('track').append(i)}
}
const two=n=>String(n).padStart(2,'0');
function left(ms){
  const s=Math.max(0,Math.ceil(ms/1000)),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60;
  return d?`${d}d ${two(h)}:${two(m)}`:h?`${h}:${two(m)}:${two(s%60)}`:`${two(m)}:${two(s%60)}`;
}
const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}),day=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short'});
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
function row(z){
  const li=el('li'),a=el('div'),b=el('div');
  a.append(el('b',clock.format(z.t)),el('small',day.format(z.t)));
  b.append(z.names.join(', '));
  if(z.t===own(year))b.append(el('small','Your midnight','you'));
  li.append(a,b);return li;
}
function big(text,word){
  if(text===seen)return;seen=text;
  const c=$('count');c.className=word?'word':text.length>5?'long':'';
  c.replaceChildren(...(word?[el('span',text)]:[...text].map(x=>el('span',x===' '?'\u00a0':x,/[: ]/.test(x)?'c':''))));
}
function party(){
  const f=document.createDocumentFragment(),col=['#ffc933','#ff6f91','#6fe3d0','#f3f1ff'];
  for(let i=0;i<70;i++){
    const b=el('div','','bit');b.style.cssText=`left:${Math.random()*100}%;background:${col[i%4]};animation-delay:${Math.random()*1.5}s`;
    b.onanimationend=()=>b.remove();f.append(b);
  }
  document.body.append(f);
}
function tick(){
  if(now()>Z.at(-1).t+12*H)pick();
  const n=now(),i=Z.findIndex(z=>z.t>n),done=i<0?Z.length:i;
  i<0?big('Happy '+year,true):big(left(Z[i].t-n));
  $('fill').style.width=Math.min(100,Math.max(0,(n-Z[0].t)/(Z.at(-1).t-Z[0].t)*100))+'%';
  const mine=own(year)-n;
  $('mine').replaceChildren(...(mine>0?['Your midnight in ',el('b',left(mine))]:[`You are in ${year}. Happy New Year!`]));
  if(done===shown)return;
  if(shown>=0&&done===shown+1){party();$('say').textContent=`${Z[done-1].names.join(', ')}: now in ${year}`}
  shown=done;
  $('lead').textContent=i<0?'The last midnight has passed':`Next to enter ${year}`;
  $('next').textContent=i<0?'The whole world is in the new year':Z[i].names.join(', ');
  $('sum').textContent=`${done} of ${Z.length} midnights passed`;
  $('up').replaceChildren(...Z.slice(done).map(row));$('ups').hidden=i<0;
  $('inh').textContent=`Already in ${year}`;
  $('in').replaceChildren(...Z.slice(0,done).reverse().map(row));$('ins').hidden=!done;
}
pick();tick();setInterval(tick,250);

// Keep the screen on. The phone drops the lock when the page is hidden, so ask again on return.
let lock=null,want=false;
async function wake(){
  try{lock=want?await navigator.wakeLock.request('screen'):(await lock?.release(),null)}catch{want=false}
  $('wake').setAttribute('aria-pressed',want);$('wake').textContent=want?'Screen stays on':'Keep screen on';
}
if(navigator.wakeLock){$('wake').hidden=false;$('wake').onclick=()=>{want=!want;wake()}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();if(want)wake()}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
