'use strict';
const siteBase = new URL('./', document.currentScript.src);
if (document.body.dataset.page==='menu'){
const {branches,items}=TeaCafeData,branch=document.querySelector('#branch'),search=document.querySelector('#search'),chips=document.querySelector('#chips'),list=document.querySelector('#list'),count=document.querySelector('#count'),loc=document.querySelector('#location');
const requested=new URLSearchParams(location.search);
const cats=['Все','Зима','Молочный чай','Фруктовый чай','Латте','Кухня','Вафли','Коктейли','Фраппе','Топпинги','Спешлы'];
const displayCat={Зима:'Зимнее меню'};
const phot={'Удон с курицей':'noodles','Хрустящие гёдза':'gyoza','Гонконгская вафля':'waffle','Таро латте':'taro','Малина и лайм':'berry','Чай с тапиокой':'tea'};
const descriptions={};
const norm=x=>String(x).toLowerCase().replaceAll('ё','е').replace(/матча|матя/g,'маття').replace(/бабл.?ти|bubble.?tea/g,'баблти');
const el=(tag,cls,content)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(content)a.textContent=content;return a;};
for (const [id,label] of branches){branch.append(new Option(label,id));}
branch.value=branches.some(b=>b[0]===requested.get('branch'))?requested.get('branch'):'';
let cat=cats.includes(requested.get('cat'))?requested.get('cat'):'Все';
const buttons=new Map();
for(const name of cats){const b=el('button','',displayCat[name]||name);b.type='button';b.onclick=()=>{cat=name;render();};buttons.set(name,b);chips.append(b);}
function itemCard(x){
const a=el('article','item');const pic=Object.keys(phot).find(n=>x.name.startsWith(n));if(pic){const im=el('img');im.src=new URL('images/'+phot[pic]+'.webp',siteBase);im.alt='';im.loading='lazy';a.append(im);}
const b=el('div','item-main');b.append(el('h3','',x.name));
const d=x.desc||descriptions[x.name];if(d)b.append(el('p','',d));
if(x.temp)b.append(el('span','temp',x.temp));
const p=el('div','item-data');if(x.portion)p.append(el('small','',x.portion));p.append(el('strong','price',x.price?x.price.toLocaleString('ru-RU')+' ₽':'Цена в кафе'));b.append(p);a.append(b);return a;
}
function render(){
const q=norm(search.value.trim()).split(/\s+/).filter(Boolean);
const src=items.filter(x=>!branch.value||x.branches.includes(branch.value));
const active=branches.find(x=>x[0]===branch.value);
loc.href=new URL('addresses/'+(active?'#'+active[0]:''),siteBase);
loc.textContent=active?'Как найти кафе':'Адреса кафе';
for(const [k,b] of buttons){b.hidden=k!=='Все'&&k!==cat&&!src.some(x=>x.cat===k);b.setAttribute('aria-pressed',String(k===cat));}
let matched=src.filter(x=>(cat==='Все'||x.cat===cat)&&q.every(w=>norm([x.name,x.cat,x.desc||descriptions[x.name]||'',x.temp||'',!['Кухня','Вафли','Топпинги'].includes(x.cat)?'баблти':''].join(' ')).includes(w)));
count.textContent='Позиций: '+matched.length;
list.replaceChildren();
if(!matched.length){const a=el('div','empty');a.append(el('h3','','Ничего не найдено'),el('p','',cat==='Зима'&&active?'В этом примере сезонное меню есть только в «Чайной у сада».':'Попробуй другой запрос, категорию или кафе.'));const b=el('button','btn primary','Показать все');b.type='button';b.onclick=()=>{search.value='';cat='Все';branch.value='';render();search.focus();};a.append(b);list.append(a);return;}
for(const group of cats.slice(1)){const rows=matched.filter(x=>x.cat===group);if(!rows.length)continue;const s=el('section','group');s.append(el('h2','',displayCat[group]||group));if(group==='Зима'){const p=el('p','','Пример сезонной подборки для точки с кухней.');p.style.marginBottom='1rem';s.append(p);}const grid=el('div','menu-grid');grid.append(...rows.map(itemCard));s.append(grid);list.append(s);}
}
branch.addEventListener('change',()=>{if(branch.value&&cat!=='Все'&&cat!=='Зима'&&!items.some(x=>x.cat===cat&&x.branches.includes(branch.value)))cat='Все';render();});
search.addEventListener('input',render);render();
}
