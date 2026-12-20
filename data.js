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
 code:()=>'BF-'+(1000+Math.random()*9000|0),
 // Вільні вікна. У демо зайнятість майстрів згенерована (стабільно для кожного дня),
 // у робочій версії графік береться з таблиці або CRM салону.
 hash(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return(h>>>0)%100},
 windows(d,m,n){const names=m>0?[DIRS[d][1][m-1]]:(DIRS[d][1].length?DIRS[d][1]:['майстер салону']),out=[];
  for(const day of BF.days(21)){const times=[];for(const t of BF.slots(day.id)){const free=names.filter(x=>BF.hash(day.id+t+x+d)<20);if(free.length)times.push({t,m:free[0]})}
   if(times.length)out.push({...day,times});if(out.length>=n)break}return out}
};
