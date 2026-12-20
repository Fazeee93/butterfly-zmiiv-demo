// Дані з Instagram @butterfly_beautysalon_zmiev і Google Maps (грудень 2026). Ціни на послуги невідомі, тому на сайті їх немає.
window.DIRS=[
 ['Косметологія',['Валерія']],['Барбер',['Ксенія','Тетяна']],['Перукарські послуги',[]],['Брови та вії',[]],
 ['Візаж',[]],['Манікюр',['Ірина','Єлизавета']],['Подологія',['Наталія']]];
window.BF={
 now(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Kyiv',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:p.year+'-'+p.month+'-'+p.day,m:+p.hour*60+ +p.minute}},
 days(n){const[y,m,d]=BF.now().d.split('-').map(Number);return Array.from({length:n},(_,i)=>{const t=new Date(Date.UTC(y,m-1,d+i));const f=o=>t.toLocaleDateString('uk-UA',{timeZone:'UTC',...o});return{id:t.toISOString().slice(0,10),label:i==0?'Сьогодні':i==1?'Завтра':f({weekday:'short',day:'numeric',month:'short'}).replace('.',''),full:f({weekday:'long',day:'numeric',month:'long'})}})},
 // щодня 09:00–18:00 (Google Maps); останній запис о 17:00
 slots(day){const n=BF.now(),o=[];for(let t=540;t<=1020;t+=30)if(day!==n.d||t>=n.m+60)o.push(String(t/60|0).padStart(2,'0')+':'+(t%60?'30':'00'));return o},
 phone(v){const d=v.replace(/\D/g,'');return /^(38)?0\d{9}$/.test(d)?d.slice(-10):null},
 code:()=>'BF-'+(1000+Math.random()*9000|0)
};
