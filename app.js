'use strict';
(function(){
var $=function(s){return document.querySelector(s)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var TODAY=new Date();TODAY.setHours(0,0,0,0);
var pd=function(s){var a=s.split('-');return new Date(+a[0],+a[1]-1,+a[2])};
var fd=function(s){if(s.length===4)return s+' год';var a=s.split('-');return a[2]+'.'+a[1]+'.'+a[0]};
var tg=function(t){return '<span class="tg">'+t+'</span>'};
var MODE={N:'Не введён',O:'Объёмно-сортовой',P:'Партионный',E:'Поэкземплярный'};
var UPD={N:'обязательных сведений по режиму пока нет',O:'GTIN и количество, без перечня кодов',P:'GTIN, количество и номер партии (для весового товара ещё и вес)',E:'код маркировки каждой единицы'};
var PPT='ПП';
var D={
toys:{n:'Игрушки',st:'ПП',pp:'ПП N 819 в ред. ПП N 1116 от 31.08.2026',base:'N',
 s:[{d:'2027-02-28',t:'Последний день маркировки остатков',tg:'ПП'},
    {d:'2027-03-01',t:'Сведения об обороте и выводе из оборота, в том числе на кассе; УПД с кодами каждой единицы, подписанный УКЭП; оператор ЭДО передаёт УПД в ГИС МТ не позднее 3 рабочих дней со дня приёмки',m:'E',tg:'ПП'}],
 kassa:'2027-03-01',
 stock:'Остатки, произведённые или ввезённые до 01.12.2025, нужно маркировать до 28.02.2027 (оформляется документом «Маркировка остатков»).',stockTg:'ПП',
 warn:'Сверено с текстом ПП N 1116. Условия ввода в оборот остатков по базовому ПП N 819 не перечитывались.',
 src:[['ПП N 1116 от 31.08.2026, официальный текст','закон','http://publication.pravo.gov.ru/document/0001202609010012'],['Пересказ в Гарант','практика','https://base.garant.ru/414843519/'],['Контур: обязательная маркировка игрушек','практика','https://kontur.ru/markirovka/spravka/52864-obyazatelnaya_markirovka_igrushek']]},
dairy:{n:'Молочная продукция',st:'ПП',pp:'ПП N 2099 в ред. ПП N 745 от 15.06.2026',base:'O',
 sL:[{d:'2026-11-01',t:'Партионный учёт для продукции со сроком годности более 40 суток: в УПД GTIN, количество, номера производственных партий',m:'P',tg:'ПП'},
     {d:'2027-02-01',t:'Групповые упаковки и наборы: сведения об обороте и выводе розничной продажей (ввод в оборот с 01.11.2026); номер партии не передаётся',tg:'ПП'},
     {d:'2027-03-01',t:'Продукция из кодов ТН ВЭД 1704, 1806 и 10.51 по классификатору (по публикациям творожные сырки и десерты): сведения об обороте и выводе независимо от срока годности',tg:'ПП'}],
 sS:[{d:'2027-02-01',t:'Групповые упаковки и наборы: сведения об обороте и выводе розничной продажей (ввод в оборот с 01.11.2026); номер партии не передаётся',tg:'ПП'},
     {d:'2027-03-01',t:'Партионный учёт для продукции со сроком годности до 40 суток включительно; продукция из кодов ТН ВЭД 1704, 1806 и 10.51 (по публикациям творожные сырки и десерты) переходит с этой даты независимо от срока',m:'P',tg:'ПП'}],
 kassa:null,
 stock:'Продукцию, введённую в оборот до дат перехода, по публикации Контура можно передавать в объёмно-сортовом режиме. Номер партии не передаётся для наборов и групповых упаковок.',stockTg:'практика',
 warn:'Сверено с текстом ПП N 745 (по публикации текста на legalacts.ru). Дата сканирования на кассе по группе в источниках не подтверждена. Молочные каши (01.09.2027 и 01.12.2027 по публикациям) в тексте ПП N 745 не найдены и не включены.',
 src:[['ПП N 745 от 15.06.2026, текст','закон','https://legalacts.ru/doc/postanovlenie-pravitelstva-rf-ot-15062026-n-745-o-vnesenii/'],['Контур: партионный учёт для молочной продукции','практика','https://kontur.ru/markirovka/spravka/55051-partionnyy_uchet_dlya_molochnoy_produkcii'],['Диадок: ЭДО при партионном учёте','практика','https://www.diadoc.ru/articles/87588-edo_pri_partionnom_uchete_molochnoy_produkcii'],['1С:УТ 11.5.27.101, ИТС','1С','https://its.1c.ru/db/content/updinfo/src/trade/11.5.27.101/index.htm']]},
radio:{n:'Радиоэлектроника',st:'пуб',pp:'ПП N 1954 в ред. ПП N 1653 от 30.11.2026',base:'N',
 s:[{d:'2026-05-01',t:'Старт обязательной маркировки',tg:'практика'},
    {d:'2026-12-01',t:'Обмен через ЭДО, в УПД код каждой единицы',m:'E',tg:'практика'},
    {d:'2027-02-28',t:'Последний день маркировки остатков и вывода из оборота немаркированных остатков (ПП N 1653 от 30.11.2026)',tg:'ПП'},
    {d:'2027-03-01',t:'Сведения о выводе из оборота, в том числе сканирование кода на кассе при продаже',tg:'практика'}],
 kassa:'2027-03-01',
 stock:'Остатки, произведённые или ввезённые по 30.04.2026 и не реализованные на 01.05.2026: маркировка и вывод из оборота немаркированных остатков продлены до 28.02.2027 (ПП N 1653 от 30.11.2026, в силу с 01.12.2026).',stockTg:'ПП',
 warn:'Срок по остаткам до 28.02.2027 сверен с официальным текстом ПП N 1653. Запрет приёмки немаркированных остатков от поставщиков с 01.12.2026 указан в публикации Контура и с текстом не сверен. Дата кассы 01.03.2027 по КонсультантПлюс. Электронные сигареты идут по отдельному графику и сюда не включены.',
 src:[['ПП N 1653 от 30.11.2026, официальный текст','закон','http://publication.pravo.gov.ru/file/pdf?eoNumber=0001202612010026'],['КонсультантПлюс: сроки маркировки радиоэлектроники','практика','https://www.consultant.ru/law/hotdocs/96542.html'],['Контур: сроки продажи и маркировки остатков радиоэлектроники','практика','https://kontur.ru/market/news/90482-izmenilis_sroki_prodazhi_i_markirovki_ostatkov_radioelektroniki'],['Клерк от 02.12.2026','практика','https://www.klerk.ru/buh/articles/721575/']]},
razor:{n:'Бритвы и лезвия',st:'пуб',pp:'ПП N 656 от 30.05.2026',base:'N',
 s:[{d:'2027-01-31',t:'Последний день маркировки остатков и вывода из оборота (остатки по состоянию на 01.12.2025)',tg:'практика'},
    {d:'2027-02-01',t:'Запрет оборота немаркированных; касса и ЭДО: в УПД GTIN и количество',m:'O',tg:'практика'}],
 kassa:'2027-02-01',
 stock:'Остатки по состоянию на 01.12.2025: маркировка и вывод из оборота по 31.01.2027 включительно.',stockTg:'практика',
 warn:'Дата остатков подтверждена Гарант и ИТС 1С, полный текст ПП N 656 не читался. Касса и ЭДО с 01.02.2027 по публикациям 1ab.ru и Контура.',
 src:[['Гарант: ПП N 656 от 30.05.2026','практика','https://base.garant.ru/414321631/'],['ИТС 1С: остатки химии и бритв','1С','https://its.1c.ru/db/content/marking/src/025005_%D1%82%20%D0%BE%D1%81%D1%82%D0%B0%D1%82%D0%BA%D0%B8_%D1%85%D0%B8%D0%BC%D0%B8%D0%B8.htm'],['Календарь маркировки 1ab.ru','практика','https://www.1ab.ru/servisy/kalendar-markirovki/'],['Контур: календарь маркировки','практика','https://kontur.ru/markirovka/spravka/54370-kalendar_markirovki_tovarov']]},
tea:{n:'Чай, кофе, какао',st:'пуб',pp:'ПП (номер расходится: N 809, N 1682)',base:'N',
 s:[{d:'2027-06-01',t:'Касса и ЭДО в объёмно-сортовом режиме: в УПД GTIN и количество; режим действует до 30.09.2028',m:'O',tg:'практика'},
    {d:'2028-10-01',t:'Поэкземплярный учёт для произведённых с этой даты',m:'E',tg:'практика'}],
 kassa:'2027-06-01',stock:null,stockTg:'',
 warn:'Даты по календарю Контура для розницы и 1ab.ru. Номер постановления в источниках расходится, текст не сверялся.',
 src:[['Контур: календарь маркировки для розницы','практика','https://kontur.ru/market/spravka/49057-kalendar_markirovki_dlya_roznicy_i_obshchepita'],['Календарь маркировки 1ab.ru','практика','https://www.1ab.ru/servisy/kalendar-markirovki/']]},
meat:{n:'Мясные и колбасы',st:'пуб',pp:'ПП (номер расходится: N 205, N 1682, N 1646)',base:'N',
 s:[{d:'2027-06-01',t:'Партионный учёт в обороте, касса, вывод по иным причинам; сверка с «Меркурием»',m:'P',tg:'практика'},
    {d:'2028-03-01',t:'Поэкземплярный учёт для произведённых с этой даты',m:'E',tg:'практика'}],
 kassa:'2027-06-01',stock:null,stockTg:'',
 warn:'Даты по календарю Контура для розницы и 1ab.ru. Номер постановления в источниках расходится, текст не сверялся.',
 src:[['Контур: календарь маркировки для розницы','практика','https://kontur.ru/market/spravka/49057-kalendar_markirovki_dlya_roznicy_i_obshchepita'],['Календарь маркировки 1ab.ru','практика','https://www.1ab.ru/servisy/kalendar-markirovki/']]},
cans:{n:'Консервы',st:'пуб',pp:'ПП N 677 от 27.05.2024',base:'N',
 s:[{d:'2026-10-01',t:'Касса и ЭДО в объёмно-сортовом режиме: в УПД GTIN и количество; режим действует до 30.09.2027',m:'O',tg:'практика'},
    {d:'2027-04-01',t:'Разрешительный режим на кассе: онлайн- и офлайн-проверка кода при продаже',tg:'практика'},
    {d:'2027-10-01',t:'Поэкземплярный учёт для произведённых с этой даты: в УПД код каждой единицы',m:'E',tg:'практика'}],
 kassa:'2026-10-01',stock:null,stockTg:'',
 warn:'Даты по календарю Контура для розницы и 1ab.ru. Текст ПП N 677 в действующей редакции не сверялся.',
 src:[['Контур: календарь маркировки для розницы','практика','https://kontur.ru/market/spravka/49057-kalendar_markirovki_dlya_roznicy_i_obshchepita'],['Календарь маркировки 1ab.ru','практика','https://www.1ab.ru/servisy/kalendar-markirovki/']]}
};
var ORDER=['toys','dairy','radio','razor','tea','meat','cans'];
var ROLES={p:'Производитель или импортёр',o:'Оптовик',r:'Розница'};
var S={g:'toys',dairy:'L',role:'o',stock:'new',tab:'do',io:'in',doc:'chk',pf:{org:'',sup:'',upd:'',sign:'',issue:'1'}};
var TABS=[['do','Что сделать'],['onec','Как в 1С'],['law','Основание'],['pack','Документы']];

function stages(g){return g.id==='dairy'?(S.dairy==='L'?g.sL:g.sS):g.s}
function calc(){
 var g=D[S.g];g.id=S.g;var st=stages(g),mode=g.base,nx=null,nm=null;
 st.forEach(function(s){var d=s.d.length===4?new Date(+s.d,0,1):pd(s.d);
  if(d<=TODAY){if(s.m)mode=s.m}else{if(!nx)nx=s;if(s.m&&!nm)nm=s}});
 return {g:g,st:st,mode:mode,nx:nx,nm:nm};
}
function days(d){var x=d.length===4?new Date(+d,0,1):pd(d);var n=Math.ceil((x-TODAY)/864e5);
 if(n===0)return 'сегодня';var m=n%10,k=n%100,w=(m===1&&k!==11)?'день':(m>=2&&m<=4&&(k<10||k>=20))?'дня':'дней';return 'через '+n+' '+w}
function railH(){
 var h='<div class="q">Товарная группа</div>';
 ORDER.forEach(function(k){h+='<button class="opt'+(S.g===k?' on':'')+'" data-g="'+k+'">'+D[k].n+'</button>'});
 if(S.g==='dairy'){h+='<div class="q">Срок годности</div>'+
  '<button class="opt'+(S.dairy==='L'?' on':'')+'" data-d="L">Более 40 суток</button><button class="opt'+(S.dairy==='S'?' on':'')+'" data-d="S">До 40 суток включительно</button>'}
 h+='<div class="q">Ваша роль</div>';
 Object.keys(ROLES).forEach(function(k){h+='<button class="opt'+(S.role===k?' on':'')+'" data-r="'+k+'">'+ROLES[k]+'</button>'});
 h+='<div class="q">Какой товар</div><button class="opt'+(S.stock==='new'?' on':'')+'" data-s="new">Новые поставки</button><button class="opt'+(S.stock==='old'?' on':'')+'" data-s="old">Остатки на складе</button>';
 $('#rail').innerHTML=h;
 [].forEach.call($('#rail').querySelectorAll('[data-g]'),function(b){b.onclick=function(){S.g=b.getAttribute('data-g');render()}});
 [].forEach.call($('#rail').querySelectorAll('[data-d]'),function(b){b.onclick=function(){S.dairy=b.getAttribute('data-d');render()}});
 [].forEach.call($('#rail').querySelectorAll('[data-r]'),function(b){b.onclick=function(){S.role=b.getAttribute('data-r');render()}});
 [].forEach.call($('#rail').querySelectorAll('[data-s]'),function(b){b.onclick=function(){S.stock=b.getAttribute('data-s');render()}});
}
function tabsH(){
 var h='';TABS.forEach(function(t){h+='<button class="tab'+(S.tab===t[0]?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>'});
 $('#tabs').innerHTML=h;var on=$('#tabs .tab.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest',inline:'center'});
 [].forEach.call($('#tabs').querySelectorAll('[data-t]'),function(b){b.onclick=function(){S.tab=b.getAttribute('data-t');render()}});
}
function cd(t,g,s,u){return '<div class="cd"><b>'+esc(t)+'</b>'+tg(g)+(s?'<p>'+esc(s)+'</p>':'')+(u?'<a href="'+u+'" target="_blank" rel="noopener">'+u.replace(/^https?:\/\//,'')+'</a>':'')+'</div>'}
function stg(c){return tg(c.g.st==='ПП'?'постановление':'публикации')}
function chainH(c){
 var h='<div class="mrow">';
 var items=[{m:c.g.base,d:null}];
 c.st.forEach(function(s){if(s.m)items.push({m:s.m,d:s.d})});
 var cur=-1;items.forEach(function(it,i){var past=!it.d||pd(it.d)<=TODAY;if(past)cur=i});
 items.forEach(function(it,i){
  var cls='mc'+(i===cur?' on':(i===cur+1?' nx':''));
  h+='<div class="'+cls+'"><b>'+MODE[it.m]+'</b>'+(i===cur?'сейчас':(it.d?'с '+fd(it.d):'до первого этапа'))+'</div>';
 });
 return h+'</div>';
}
function roleT(c){
 var m=c.mode,r=S.role;
 if(r==='p'){
  if(m==='O')return 'Наносить коды и вводить товар в оборот; при отгрузке в УПД указывать GTIN и количество.';
  if(m==='P')return 'Регистрировать номер производственной партии, указывать его при вводе в оборот и в УПД вместе с GTIN и количеством.';
  if(m==='E')return 'При отгрузке указывать в УПД код маркировки каждой единицы, групповой упаковки или набора.';
  return 'Наносить коды и вводить товар в оборот в сроки группы; следить за датой следующего этапа.';}
 if(r==='o'){
  if(m==='O')return 'Принимать УПД по ЭДО, сверять GTIN и количество; при отгрузке передавать те же сведения.';
  if(m==='P')return 'Сверять номера партий во входящем УПД; при отгрузке переносить их в исходящий УПД.';
  if(m==='E')return 'Принимать УПД по ЭДО, сверять коды с фактически полученным товаром; отгружать с кодами каждой единицы.';
  return 'Режим по группе пока не введён: готовить ЭДО и учёт к ближайшему этапу.';}
 var k=c.g.kassa;
 var kt=k?(pd(k)<=TODAY?'Сканирование кода на кассе при продаже уже обязательно с '+fd(k)+'.':'Сканирование кода на кассе при продаже с '+fd(k)+', '+days(k)+'.'):'Дата сканирования на кассе по этой группе не подтверждена: смотрите постановление.';
 return kt+' Касса должна работать в формате ФФД 1.2: форматы 1.05 и 1.1 с маркировкой не работают.';
}
var ACC={p:'Перед отгрузкой проверить, что в УПД попадают данные именно того режима, который действует на дату отгрузки.',
 o:'Поступление в учёте подтверждать после проверки кодов или партий; расхождения оформлять письмом поставщику (вкладка «Документы»).',
 r:'Сверять остатки маркированного товара в учёте и в «Честном знаке» до и после перехода кассы на сканирование.'};
function doH(){
 var c=calc(),g=c.g,h='<h2>'+g.n+(g.id==='dairy'?', срок '+(S.dairy==='L'?'более 40':'до 40 включительно')+' суток':'')+'</h2>';
 h+='<p class="lg" style="margin:0">Сегодня '+fd(TODAY.getFullYear()+'-'+('0'+(TODAY.getMonth()+1)).slice(-2)+'-'+('0'+TODAY.getDate()).slice(-2))+'. Режим учёта по этапам:</p>'+chainH(c);
 h+='<ol class="st">';
 h+='<li>'+(c.mode==='N'?'Сейчас обязательного режима учёта в УПД нет.':'Сейчас <b>'+MODE[c.mode].toLowerCase()+'</b> режим. В УПД: '+UPD[c.mode]+'.')+' '+stg(c)+'</li>';
 h+='<li>'+roleT(c)+tg('помощник')+'</li>';
 if(c.nx)h+='<li><b>'+fd(c.nx.d)+'</b> ('+days(c.nx.d)+'): '+esc(c.nx.t)+tg(c.nx.tg==='ПП'?'постановление':'публикации')+'</li>';
 else h+='<li>Следующих этапов в проверенных источниках нет.</li>';
 if(S.stock==='old')h+='<li>'+(g.stock?esc(g.stock)+tg(g.stockTg==='ПП'?'постановление':'публикации'):'Срок маркировки остатков в проверенных публикациях не найден: смотрите постановление по группе.')+'</li>';
 h+='</ol>';
 h+='<div class="bx g"><b>Для бухгалтера. </b>'+ACC[S.role]+'</div>';
 h+='<div class="bx w">'+esc(g.warn)+'</div>';
 return h;
}
function ro(t,v,x){return '<div class="fr"><span class="nm">'+x+'</span><span class="fl1">'+t+'</span><span class="fv'+(v[1]?' ch':'')+'">'+v[0]+'</span></div>'}
function onecH(){
 var c=calc(),m=c.mode==='N'?(c.nm?c.nm.m:'O'):c.mode,h='';
 var tabs=[['in','Поступление'],['out','Отгрузка'],['kk','Касса']];
 h+='<div class="sw">';tabs.forEach(function(t){h+='<button class="btn'+(S.io===t[0]?' pr':'')+'" data-i="'+t[0]+'">'+t[1]+'</button>'});h+='</div>';
 if(c.mode==='N')h+='<div class="lg">Режима сейчас нет, показан ближайший: '+MODE[m].toLowerCase()+'.</div>';
 if(S.io==='in'){
  h+='<div class="lg">Бухгалтерия предприятия 3.0: Покупки, Текущие дела ЭДО, Отразить в учёте, ссылка «Создать…» '+tg('1С')+'</div>';
  h+='<div class="fm"><div class="tt">Поступление товаров: накладная, УПД, вкладка «Товары»</div>';
  h+=ro('Номенклатура',['вид маркировки в карточке',0],1);
  h+=ro('GTIN',['штрихкод на вкладке «Штрихкоды»',1],2);
  h+=ro('Количество',['из УПД поставщика',0],3);
  if(m==='P')h+=ro('Номер партии',['из УПД; дата производства, вес',1],4);
  if(m==='E')h+=ro('Коды маркировки',['каждая единица: сканирование и сверка',1],4);
  h+=ro('Проверка',['ссылка «Проверить поступившие товары…»',0],m==='O'?4:5);
  h+='</div><div class="lg">В просмотре входящего УПД сведения о кодах показаны в разделе «Номера средств идентификации товара». Подтверждать приёмку нужно после проверки кодов.</div>';
 } else if(S.io==='out'){
  h+='<div class="lg">Исходящий УПД: документ реализации с модулем ЭДО (по справке Диадока для 1С) '+tg('практика')+'</div>';
  h+='<div class="fm"><div class="tt">Реализация, вкладка «Товары»</div>';
  h+=ro('Команда',['Заполнить → Подобрать и проверить маркируемую продукцию',1],1);
  h+=ro('Вкладка',['«Маркируемая продукция»',1],2);
  h+=ro('GTIN и количество',['объёмно-сортовой учёт → Добавить',1],3);
  if(m==='P')h+=ro('Номер партии',['заполняется из входящего УПД или кодов',1],4);
  if(m==='E')h+=ro('Коды маркировки',['каждая единица, групповая упаковка, набор',1],4);
  h+='</div><div class="lg">Названия команд зависят от модуля ЭДО и версии программы: пунктирные поля сверьте в своей базе.</div>';
 } else {
  h+='<div class="lg">Касса и сканирование не настраиваются в бухгалтерской базе. Что проверить: '+tg('практика')+'</div>';
  h+='<div class="fm"><div class="tt">Касса, чек продажи маркированного товара</div>';
  h+=ro('Формат фискальных данных',['ФФД 1.2',0],1);
  h+=ro('Код маркировки',['сканирование при продаже',1],2);
  h+=ro('Дата начала',[calc().g.kassa?fd(calc().g.kassa):'по постановлению группы',1],3);
  h+='</div><div class="lg">ФФД 1.05 и 1.1 не поддерживают проверку кодов (по публикации buh.ru) и исключаются из оборота с 01.09.2027 (сообщение ФНС от 03.11.2026).</div>';
 }
 h+='<div class="bx w"><b>Требует проверки. </b>Пунктирные поля подтверждены публикациями, а не справкой 1С по вашей версии конфигурации.</div>';
 return h;
}
function lawH(){
 var c=calc(),g=c.g,h='<h2>Даты этапов: '+esc(g.pp)+'</h2>';
 c.st.forEach(function(s){
  var past=s.d.length===4?false:pd(s.d)<=TODAY;
  h+='<div class="tl"><div class="td"><b>'+fd(s.d)+'</b>'+(past?'<span class="pill ok">прошла</span>':(s.d.length===4?'':'<span class="pill nx">'+days(s.d)+'</span>'))+'</div><div>'+esc(s.t)+tg(s.tg==='ПП'?'постановление':'публикации')+'</div></div>';
 });
 h+='<h3>Источники</h3>';
 g.src.forEach(function(x){h+=cd(x[0],x[1],'',x[2])});
 h+=cd('ФНС: изменения форматов фискальных документов (03.11.2026)','ФНС','С 1 марта 2027 года новые реквизиты чека; с 1 сентября 2027 года форматы 1.05 и 1.1 исключаются из оборота.','https://www.nalog.gov.ru/rn77/news/activities_fts/16669519/');
 h+=cd('Buh.ru: ФФД с 2027 года','практика','Форматы 1.05 и 1.1 не поддерживают проверку кодов маркировки.','https://buh.ru/articles/edinyy-format-fiskalnykh-dokumentov-s-2027-goda-chto-pomenyaetsya-i-komu-pridetsya-menyat-kassu.html');
 h+='<div class="bx w"><b>Не включено. </b>Бакалея 2-го этапа: Клерк и 1ab.ru расходятся по датам. Корма для животных: переход на партионный режим пока проект.</div>';
 h+='<div class="bx n">Для окончательного решения рекомендуем проверить договорную схему и актуальную редакцию нормативных актов с юристом или профильным специалистом.</div>';
 return h;
}
var DOCS=[['chk','Чек-лист приёмки'],['pol','Учётная политика'],['ltr','Письмо поставщику']];
var ISS=['Нет кодов маркировки в УПД','Нет номера партии в УПД','Неверные GTIN или количество','Коды не прошли проверку'];
function fld(k,l,w,ph){return '<label class="fd'+(w?' w':'')+'"><span>'+l+'</span><input data-f="'+k+'" value="'+esc(S.pf[k])+'" placeholder="'+(ph||'')+'"></label>'}
function packH(){
 var h='<div class="sw">';DOCS.forEach(function(d){h+='<button class="btn'+(S.doc===d[0]?' pr':'')+'" data-o="'+d[0]+'">'+d[1]+'</button>'});h+='</div>';
 h+='<div class="gr">'+fld('org','Организация',0,'ООО «Ромашка»')+fld('sup','Поставщик',0,'ООО «Поставщик»');
 if(S.doc==='ltr')h+=fld('upd','УПД, номер и дата',0,'N 15 от 03.12.2026')+'<label class="fd"><span>Что не так</span><select data-f="issue">'+ISS.map(function(t,i){return '<option value="'+(i+1)+'"'+(S.pf.issue==(i+1)?' selected':'')+'>'+t+'</option>'}).join('')+'</select></label>';
 h+=fld('sign','Подписант',1,'Главный бухгалтер, Иванова И. И.')+'</div>';
 h+='<div class="dr" id="dr"></div><div class="sw"><button class="btn pr" id="cp">Скопировать текст</button><button class="btn" id="dl">Скачать .txt</button><span class="lg" id="cm" style="align-self:center"></span></div>';
 h+='<div class="bx w">Это черновик помощника, не нормативная форма. Не вносите в него персональные данные и коммерческую тайну без правового основания.</div>';
 return h;
}
function V(k){var v=(S.pf[k]||'').trim();return v||'____'}
function draftT(){
 var c=calc(),g=c.g,m=c.mode==='N'?(c.nm?c.nm.m:'O'):c.mode,L=[];
 var nn=c.mode==='N'&&c.nm?'Примечание помощника: обязательный режим по группе вводится с '+fd(c.nm.d)+'; текст подготовлен для него. Удалите строку перед отправкой.':'';
 var grp=g.n+(g.id==='dairy'?' (срок годности '+(S.dairy==='L'?'более 40':'до 40 включительно')+' суток)':'');
 if(S.doc==='chk'){
  L.push('Чек-лист приёмки маркированного товара');L.push('Организация: '+V('org')+'. Поставщик: '+V('sup')+'. Группа: '+grp+'.');L.push('Режим учёта на дату проверки: '+MODE[c.mode].toLowerCase()+'.');if(nn)L.push(nn);L.push('');
  var n=1;
  L.push(n++ +'. Получить УПД по ЭДО и убедиться, что документ подписан поставщиком.');
  L.push(n++ +'. Сверить номенклатуру, GTIN и количество с фактически полученным товаром.');
  if(m==='P')L.push(n++ +'. Сверить номера партий и вес (для весового товара) с данными УПД.');
  if(m==='E')L.push(n++ +'. Отсканировать коды и сверить их с кодами в УПД.');
  L.push(n++ +'. При расхождении не подтверждать приёмку; направить поставщику письмо с запросом исправленного УПД.');
  L.push(n++ +'. После проверки подтвердить приёмку и провести поступление в учёте.');
  L.push(n++ +'. Передать бухгалтеру реквизиты проверки: дата, ответственный, результат.');
  L.push('');L.push('Ответственный: '+V('sign')+'     Дата: __.__.____');
 } else if(S.doc==='pol'){
  L.push('Пункт учётной политики (проект)');if(nn)L.push(nn);L.push('');
  L.push(V('org')+' ведёт учёт маркированного товара группы «'+grp+'» в режиме «'+MODE[m].toLowerCase()+'»'+(c.mode==='N'?' с даты его введения':'')+'.');
  L.push('В УПД при приёмке и отгрузке проверяются: '+UPD[m]+'.');
  L.push('Документы по ЭДО подтверждаются после проверки данных маркировки. Расхождения оформляются письмом контрагенту.');
  L.push('Контроль режима и дат этапов по группе осуществляет: '+V('sign')+'.');
  L.push('Основание: '+g.pp+'. Сроки и режим сверять при каждом изменении постановления.');
 } else {
  L.push('Кому: '+V('sup'));L.push('От: '+V('org'));L.push('');L.push('Письмо о корректировке УПД');if(nn)L.push(nn);L.push('');
  var iss=['в УПД '+V('upd')+' по товару группы «'+grp+'» не указаны коды маркировки','в УПД '+V('upd')+' по товару группы «'+grp+'» не указаны номера партий','в УПД '+V('upd')+' по товару группы «'+grp+'» GTIN или количество не совпадают с фактически полученным товаром','коды маркировки из УПД '+V('upd')+' по товару группы «'+grp+'» не прошли проверку при приёмке'][+S.pf.issue-1];
  L.push('Сообщаем, что '+iss+'.');
  L.push('Просим направить исправленный УПД (УКД) с корректными сведениями: '+UPD[m]+'.');
  L.push('До получения исправленного документа приёмку в части указанных позиций подтвердить не можем.');
  L.push('');L.push(V('sign')+'     Дата: __.__.____');
 }
 return L.join('\n');
}
function bindPack(){
 [].forEach.call($('#sc').querySelectorAll('[data-o]'),function(b){b.onclick=function(){S.doc=b.getAttribute('data-o');render()}});
 [].forEach.call($('#sc').querySelectorAll('[data-f]'),function(e){var f=function(){S.pf[e.getAttribute('data-f')]=e.value;$('#dr').textContent=draftT()};e.addEventListener('input',f);e.addEventListener('change',f)});
 var d=$('#dr');d.textContent=draftT();
 $('#cp').onclick=function(){var t=d.textContent,cm=$('#cm');var done=function(){cm.textContent='Текст скопирован'};
  var fb=function(){var rg=document.createRange();rg.selectNodeContents(d);var s=window.getSelection();s.removeAllRanges();s.addRange(rg);cm.textContent='Текст выделен, нажмите Ctrl+C'};
  try{navigator.clipboard.writeText(t).then(done,fb)}catch(e){fb()}};
 $('#dl').onclick=function(){var cm=$('#cm');try{var a=document.createElement('a'),u=URL.createObjectURL(new Blob([d.textContent],{type:'text/plain;charset=utf-8'}));a.href=u;a.download='dokument-markirovka.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},500);cm.textContent='Файл сформирован'}catch(e){cm.textContent='Скачивание недоступно, используйте копирование'}};
}
function render(){
 railH();tabsH();var sc=$('#sc');
 if(S.tab==='do')sc.innerHTML=doH();
 else if(S.tab==='onec'){sc.innerHTML=onecH();[].forEach.call(sc.querySelectorAll('[data-i]'),function(b){b.onclick=function(){S.io=b.getAttribute('data-i');render()}})}
 else if(S.tab==='law')sc.innerHTML=lawH();
 else{sc.innerHTML=packH();bindPack()}
 }
var h=(location.hash||'').replace('#','').split(',');
if(h[0])S.tab=h[0];if(h[1]&&D[h[1]])S.g=h[1];if(h[2])S.role=h[2];if(h[3])S.stock=h[3];if(h[4])S.io=h[4];
render();
})();
