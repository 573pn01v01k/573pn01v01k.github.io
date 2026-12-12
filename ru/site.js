(()=>{var l=(t,e=document)=>e.querySelector(t),C=(t,e=document)=>[...e.querySelectorAll(t)],d=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),k=t=>String(t).padStart(2,"0"),G=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,wt={overview:"Главная",work:"Проекты",thesauros:"Thesauros",monolit:"Monolit",forensics:"Skadi",odyss3y:"Odyss3y",belwood:"Belwood",gotbit:"GotBit",research:"Исследования",play:"Вне работы",motion:"Видео",tools:"Как я работаю"},B=["thesauros","monolit","forensics","belwood","odyss3y","gotbit"],h={};function fe(t){Object.assign(h,t,{item:Object.fromEntries(t.items.map(e=>[e.id,e])),org:Object.fromEntries(t.chapters.map(e=>[e.id,e]))})}var V=t=>t?.status==="ask"?'<span class="draft" title="На проверке">Черновик</span>':"",ve={out:"M5 19 19 5M5 5h14v14",next:"M3 12h17M13 5l7 7-7 7",prev:"M21 12H4M11 5l-7 7 7 7",down:"M12 3v17M5 13l7 7 7-7",close:"M5 5l14 14M19 5 5 19",expand:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",play:"M7 4v16l13-8Z",zoom:"M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0ZM16.7 16.7 22 22M6.5 10.5h8m-4-4v8",minus:"M5 12h14",plus:"M5 12h14M12 5v14",copy:"M9 9h11v12H9zM5 16H3V3h11v2",link:"M8 16l8-8M8 8l2-2 2-2a6 6 0 1 1 8 8l-4 4M16 16l-2 2-2 2a6 6 0 1 1-8-8l4-4"},u=(t="out")=>`<svg class="icon i-${t}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ve[t]}"/></svg>`,S=(t,e="",a=!1,s="")=>`<img class="${s}" src="${d(t)}" alt="${d(e)}" loading="${a?"eager":"lazy"}" decoding="async">`,A=(t,e="")=>`<div class="group-head"><h2>${t}</h2>${e}</div>`,X=(t,e=h.item[t].chapter)=>`data-open="${t}" href="?open=${t}#/${e}"`,j=(t,e,a)=>`<a class="inline-link" ${X(t,a)}>${d(e||h.item[t].title)}${V(h.item[t])}${u("next")}</a>`,$e=(t="Проекты",e="work")=>`<a class="crumb" href="#/${e}">${u("prev")}${t}</a>`,Z=t=>`<a class="end-link" href="#/${t}"><small class="kicker">Дальше</small><span>${wt[t]}</span>${u("next")}</a>`,ge=t=>`<figure class="cover ${t}">
  ${S("../covers/"+(t==="thesauros"?"thesauros.webp":"monolit.jpg"),"",!0,"scene")}
  ${S("../covers/"+(t==="thesauros"?"thesauros-logo-white.svg":"monolit-white.svg"),"",!0,"logo")}
</figure>`;function ct(t,e){return`<div class="index-list">${t.map(a=>{const s=h.item[a];return`<a ${X(a,e)} class="index-item move-up"><span class="stamp">${d(s.date)}</span><strong>${d(s.title)}${V(s)}</strong>${u()}</a>`}).join("")}</div>`}function dt(t){const e=h.item[t];if(!e)return[];const a=[...e.gallery||[]],s=new Set(a.map(o=>o.src));return[e.thumb,e.thumb2].forEach((o,n)=>{o&&!s.has(o)&&(a.push({src:o,caption:e.imageLabels?.[n]||e.title}),s.add(o))}),a}function J(t,e,a,s="",o="",n=!1){const r=dt(t)[e];if(!r)return"";const i=o||r.caption;return`<a class="shot ${s}" href="?image=${t}.${e}#/${a}" data-image="${t}.${e}" aria-label="Увеличить ${d(i)}">
    ${S(r.src,i,n)}<i>${u("expand")}</i>
  </a>`}function Bt(t,e){const a=C("[role=tab]",t),s=C("[role=tabpanel]",t);function o(n,r=!1){a.forEach((i,c)=>{i.setAttribute("aria-selected",String(n===c)),i.tabIndex=n===c?0:-1,s[c].hidden=c!==n}),r&&a[n].focus({preventScroll:!0}),e&&e(n)}return a.forEach((n,r)=>{n.onclick=()=>o(r),n.onkeydown=i=>{const c=a.length,f={ArrowLeft:(r+c-1)%c,ArrowRight:(r+1)%c,Home:0,End:c-1}[i.key];typeof f=="number"&&(i.preventDefault(),o(f,!0))}}),o}var F=544,q=456,P=8,b=F/P,xt=q/P,Ft=new Path2D("M95 32 Q99 23 115 18 L111 17 141 12 135 10 157 10 160 6 172 9 170 6 180 7 180 4 191 8 196 6 205 9 201 5 Q216 8 227 24 L226 18 235 31 239 29 236 34 244 38 241 39 Q253 54 248 87 L246 94 236 109 Q222 133 237 160 L247 174 Q259 172 269 187 L300 210 300 300 111 300 Q117 249 141 226 L161 211 171 195 Q177 192 168 183 L164 169 Q135 175 129 166 Q126 164 129 156 L127 152 123 149 124 145 Q120 139 121 136 L121 133 Q108 132 111 124 L119 103 110 89 Q117 79 120 54 Q98 45 95 32Z");function qt(t){return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}var pt=t=>Math.max(0,Math.min(1,t));function be(t,e){t.width=F*2.5,t.height=q*2.5;const s=t.getContext("2d");s.scale(2.5,2.5);const o=document.createElement("canvas");o.width=o.height=300;const n=o.getContext("2d",{willReadFrequently:!0});n.clip(Ft),n.drawImage(e,0,0,300,300);const r=n.getImageData(0,0,300,300).data,i=qt(731),c="#151615",f=2.26,v=1.53;s.fillStyle=c,s.beginPath();const g=[];for(let y=0;y*f<q;y++)for(let x=0;x*f<F;x++){const M=(x+y%2*.5)*f,T=y*f,U=Math.floor((M+16)/v),_=Math.floor((T-6)/v);if(U<0||U>299||_<0||_>299)continue;const W=4*(_*300+U);if(r[W+3]<108)continue;const it=pt((T-305)/142)**2+pt((M-311)/125)**1.85;if(i()<it){i()<.026&&it<1.12&&g.push([M,T,i()]);continue}const kt=pt((230-r[W])/223),Y=f*(.068+.537*kt**1.19)*(1-i()*.047);s.moveTo(M+Y,T),s.arc(M,T,Y,0,2*Math.PI)}s.fill();for(const[y,x,M]of g){s.globalAlpha=.12+.68*M;const T=2+Math.floor(M*4);s.fillRect(Math.floor(y/P)*P,Math.floor(x/P)*P,T,T)}s.globalAlpha=1}var ye=[[".X.","..X","XXX"],[".XX","XX.",".X."],[".X.....","...X...","XX..XXX"],["X.XX","XXX.",".X.."],[".X..X","X....","X...X","XXXX."],[".X.","..X","XXX"],[".XX.","X..X",".XX."]];function ke(t,e){const a=t.querySelector(".field"),s=a.querySelector(".portrait"),o=a.querySelector(".life"),n=new Image;n.onload=()=>{try{be(s,n),s.classList.add("printed")}catch{n.className="portrait-fallback",s.replaceWith(n)}},n.alt="Павел Литовченко",n.src=e,o.width=F*2,o.height=q*2;const r=o.getContext("2d");r.scale(2,2);const i=xt*b;let c=new Uint8Array(i),f=new Uint8Array(i);const v=new Uint8Array(i),g=new Float32Array(i),y=new Float32Array(i),x=qt(1970),M=matchMedia("(prefers-reduced-motion: reduce)"),T=new URLSearchParams(location.search).has("still"),U=()=>!T&&!M.matches;let _=!1,W=null,it=0,kt=0;function Y(m,p,L,E=!1){ye[m].forEach((Dt,fa)=>{for(let lt=0;lt<Dt.length;lt++){const Ut=p+(E?Dt.length-1-lt:lt),Wt=L+fa;if(Ut<=0||Wt<=0||Ut>=b-1||Wt>=xt-1||Dt[lt]!=="X")continue;const Ht=Wt*b+Ut;c[Ht]=1,v[Ht]=0,g[Ht]=1}})}for(let m=0;m<i;m++){const p=(m%b+.5)*P,L=(Math.floor(m/b)+.5)*P,E=r.isPointInPath(Ft,(p+16)/1.53*2,(L-6)/1.53*2);y[m]=(E&&L<285&&p<340?0:1)*pt(Math.min(p,F-p,L,q-L)/30)*(.48+.5*x())}[[0,5,14],[1,11,6],[1,9,25],[3,15,37],[0,2,34],[0,43,3],[2,50,12],[0,59,9],[3,48,20],[1,58,27],[6,53,33],[0,56,41],[4,43,46],[1,29,49],[6,9,46],[5,18,51]].forEach(([m,p,L],E)=>Y(m,p,L,E%2));function ma(){let m=0;for(let p=b+1;p<i-b-1;p++){if(p%b===0||p%b===b-1)continue;const L=c[p-b-1]+c[p-b]+c[p-b+1]+c[p-1]+c[p+1]+c[p+b-1]+c[p+b]+c[p+b+1],E=+(L===3||L===2&&c[p]===1);f[p]=E,E?(c[p]||(m+=y[p]),v[p]=Math.min(60,v[p]+1),g[p]=Math.max(.22,1-.08*v[p])):(g[p]*=.27,v[p]=0)}if([c,f]=[f,c],it++,it%9===0&&m<19){const p=x()<.48;Y(x()<.68?0:1,p?2:b-6,3+Math.floor(39*x()),!p)}}function It(){r.clearRect(0,0,F,q),r.fillStyle="#151615";for(let m=0;m<i;m++){const p=y[m]*g[m];p<.03||(r.globalAlpha=p,r.fillRect(m%b*P,Math.floor(m/b)*P,6.65,6.65))}}function H(){clearInterval(W),W=null,U()&&_&&!document.hidden&&!document.querySelector("dialog[open]")&&(W=setInterval(()=>{ma(),It()},185))}const ue=new IntersectionObserver(([m])=>{_=m.isIntersecting,H()});ue.observe(a);const he=new MutationObserver(H);document.querySelectorAll("dialog").forEach(m=>he.observe(m,{attributes:!0,attributeFilter:["open"]}));function me(m){const p=o.getBoundingClientRect(),L=Math.floor((m.clientX-p.left)/p.width*b),E=Math.floor((m.clientY-p.top)/p.height*xt);Y(m.type==="pointerdown"?2:0,L-1,E-1,L>b/2),It(),kt=m.timeStamp}return o.onpointermove=m=>{U()&&m.pointerType==="mouse"&&m.timeStamp-kt>135&&me(m)},o.onpointerdown=m=>{U()&&me(m)},M.addEventListener("change",H),document.addEventListener("visibilitychange",H),It(),H(),()=>{ue.disconnect(),he.disconnect(),clearInterval(W),document.removeEventListener("visibilitychange",H),M.removeEventListener("change",H)}}var we={thesauros:{headline:"Доход на USDC для клиентов кошельков и необанков",copy:"Партнёры могут предложить клиентам доход на остаток прямо в своём приложении. Я предложил работать сразу в нескольких сетях и разработал новый алгоритм ребалансировки."},monolit:{headline:"Данные о крипторынке для ИИ-агентов",copy:"Я сооснователь Monolit. Руководил командой, которая создала Ask для аналитиков и Ward для служб управления рисками. У нас зарегистрировались 3 000 человек. Мы заключили пять B2B-сделок."}},xe=[["forensics","Руководитель исследований","Мы находили группы кошельков под управлением одного человека. После побед в открытых конкурсах у нас стали заказывать аудиты."],["belwood","Руководитель проектов","Отвечал за маркетинг Jasmy в Европе и работал с ювелиром Алексом Моссом над открытием магазина в Японии."],["odyss3y","Директор акселератора","Создал шестинедельную программу для основателей в DeFi. Из более чем 200 заявок отобрал девять команд."],["gotbit"]],Me=[["research","Исследования","Ончейн-расследования и научные работы.","../covers/research.webp"],["motion","Видео","Ролики о продуктах, демо и анимация.","../motion/mono.webp"],["play","Вне работы","Хакатоны, личные проекты и игры.","../covers/okxy.svg"]];function Nt(t){const e=we[t],a=h.org[t];return`<a class="showpiece" href="#/${t}">
    ${ge(t)}
    <div class="position"><div><b>${a.org}</b><span class="stamp">${a.role} · ${t==="thesauros"?"с 2026":"2025–26"}</span></div>${u()}</div>
    <h3>${e.headline}</h3>
    <p>${e.copy}</p>
  </a>`}function Le(){return`<section class="intro">
    <div class="headline">
      <h1>Создаю <span>финансовые</span> <span>продукты.</span></h1>
      <p class="dek">${d(h.person.subline)}</p>
    </div>
    <figure class="field">
      <canvas class="portrait" role="img" aria-label="Растровый портрет Павла Литовченко"></canvas>
      <canvas class="life" aria-hidden="true"></canvas>
    </figure>
  </section>
  <section id="work" tabindex="-1">
    ${A("Избранные проекты",'<span class="kicker">с 2025 года</span>')}
    <div class="pair">${Nt("thesauros")}${Nt("monolit")}</div>
  </section>
  <section class="more-work career">
    ${A("Предыдущий опыт",'<span class="kicker">2021 – 2025</span>')}
    ${xe.map(([t,e=h.org[t].role,a=h.org[t].blurb])=>`<a class="career-row move-up" href="#/${t}">
      <span class="label">${h.org[t].org}</span>
      <div class="details"><b>${e}</b><span class="stamp">${h.org[t].period}</span></div>
      <p>${a}</p>${u()}
    </a>`).join("")}
    <section class="education">
      <h2>Образование</h2>
      <span class="stamp">2018 – 2024</span>
      <div><b>МГТУ им. Н. Э. Баумана</b><p>Магистр прикладной математики и информатики</p><a class="word-link" data-open="re-thesis" href="?open=re-thesis#/">Диплом об оптимизации портфеля криптоактивов ${u()}</a></div>
      <span class="stamp">2018</span>
      <div><b>Частный лицей КЭО</b><p>Ростов-на-Дону. Окончил с золотой медалью. Призёр олимпиад «Росатом» по физике и «Звезда» по естественным наукам.</p></div>
    </section>
  </section>
  <section class="extras">
    ${A("Ещё обо мне",`<a href="#/tools">Как я работаю ${u("next")}</a>`)}
    <div class="shelf">${Me.map(([t,e,a,s])=>`<a class="shelf-link move-up" href="#/${t}"><div class="visual">${S(s)}</div><h3>${e} ${u()}</h3><p>${a}</p></a>`).join("")}</div>
  </section>`}function Ae(){const[t,e,a,s]=h.person.contacts,o=(n,r)=>`<a href="${d(n.href)}" target="_blank" rel="noopener noreferrer">${r}</a>`;return`<a class="mail move-up" href="${d(t.href)}">${d(t.label)} ${u()}</a>
  <nav aria-label="Контакты">${o(a,"LinkedIn")}${o(s,"Telegram")}${o(e,"X")}<a href="${h.person.cv}" download="Pavel_Litovchenko_CV_Moscow.pdf">Резюме (PDF) ↓</a></nav>`}var O="Thesauros",R="Monolit",zt="Odyss3y",N=[{id:"thesauros-earn",brand:O,title:"Earn внутри кошелька",kind:"Продуктовый ролик",sec:26,format:"4:5",item:"th-app",about:"Клиент вносит USDC, проверяет баланс и видит рынки, где размещены средства. Всё происходит внутри кошелька."},{id:"mono",brand:R,title:"Знакомьтесь, Mono",kind:"Ask Monolit",sec:20,format:"4:5",item:"mo-ask",about:"В каких сетях больше всего стейблкоинов? Mono открывает ответ от 13 ноября 2026 года и сравнивает трёх лидеров."},{id:"withdrawal",brand:O,title:"Когда придут деньги",kind:"Прототип кошелька",sec:22,format:"4:5",item:"th-spec",about:"Клиент выводит 5 000 USDC. Зачисление задерживается на 45 минут, и кошелёк выводит новое время на экран блокировки."},{id:"ward",brand:R,title:"58 минут",kind:"Разбор в Ward",sec:26,format:"4:5",item:"mo-binance",also:["mo-ward"],about:"Два перевода ушли с Binance с разницей в 24 секунды. Восстанавливаем хронологию и возвращаемся к началу, чтобы показать возможные действия команды в Ward."},{id:"ledger",brand:O,title:"Сверка балансов",kind:"Учёт у партнёра",sec:18,format:"4:5",item:"th-app",about:"Принтер складывает остатки трёх клиентов. Итог должен совпасть с 10 000 долей в общей позиции на Base."},{id:"integration",brand:O,title:"Одна интеграция",kind:"Для главной страницы",sec:24,format:"2:1",item:"th-site",source:"th-site",about:"Анимация для сайта Thesauros показывает, как одно подключение кошелька открывает доступ к разным рынкам кредитования."},{id:"ask-film",brand:R,title:"Вопрос для Ask",kind:"Демонстрация продукта",sec:55.5,item:"mo-ask",about:"Запись экрана. Ask исследует рынок, строит график и показывает выводы в том же диалоге."},{id:"monolit-mcp-guide",brand:R,title:"Подключение Monolit",kind:"Инструкция",sec:18,item:"mo-developers",about:"Как дать ИИ-клиенту доступ к данным Monolit по протоколу MCP."},{id:"pool-film",brand:R,title:"Вопросы из ленты",kind:"Типографика",sec:36.6,format:"1:1",item:"mo-ask-people",about:"Вопросы о рынке и таблицы с данными, на которых основаны ответы."},{id:"tribes",brand:"Tribe Wars",title:"Восемь племён, один остров",kind:"Трейлер игры",sec:20.63,item:"pl-games",source:"pl-games",about:"Построй деревню, собери отряд и захвати остров. Кадры тестовой партии в Roblox."},{id:"demo",brand:zt,title:"Демодень",kind:"Презентации",sec:3.24,item:"od-demoday",source:"od-demoday",loop:!0,about:"Девять команд и единый формат презентации, который я разработал для демодня."},{id:"lecture",brand:zt,title:"Пятнадцать лекций",kind:"Учебная программа",sec:5.25,item:"od-curriculum",source:"od-curriculum",loop:!0,about:"Материалы шестинедельного акселератора от вводной встречи до привлечения инвестиций."},{id:"betsiboka",brand:"TPIF",title:"Бецибука",kind:"Для главной страницы",sec:24,item:"pl-tpif",loop:!0,about:"Камера движется над устьем реки на Мадагаскаре и возвращается другим путём. Снимок из программы NASA Crew Earth Observations."},{id:"okavango",brand:"TPIF",title:"Окаванго",kind:"Пейзаж",sec:10.04,item:"pl-tpif",about:"Медленное приближение к дельте Окаванго в Ботсване для главы об источниках дохода. Снимок сделан с МКС."},{id:"yukon",brand:"TPIF",title:"Дельта Юкона",kind:"Пейзаж",sec:10.04,item:"pl-tpif",loop:!0,about:"Ранний вариант анимации для сайта фонда. Снимок дельты Юкона на Аляске со спутника Landsat, NASA Earth Observatory."},{id:"reflections",brand:O,title:"Отражения",kind:"Фоновая анимация",sec:8.92,item:"th-site",loop:!0,about:"Синие блики на поверхности воды. Один из вариантов фона для главной страницы Thesauros."}],Kt={signal:"mono",refraction:"withdrawal",balance:"ledger"},Mt=t=>N.find(e=>e.id===(Object.hasOwn(Kt,t)?Kt[t]:t)),Se=t=>t.source?h.item[t.source].video.src:"../motion/"+t.id+".mp4",Lt=t=>"../motion/"+t.id+".webp",ut=t=>"0:"+k(Math.round(t.sec)),Qt=["All",O,R,"Other"],At=t=>N.filter(e=>t===O||t===R?e.brand===t:t==="Other"?e.brand!==O&&e.brand!==R:!0);function z(t,e="motion",a="card",s=!1){const o=Mt(t),n=V(h.item[o.item]);return`<a class="movie ${a} movie-${t}" data-play="${t}" href="?watch=${t}#/${e}">
    <span class="reel">
      ${S(Lt(o),"",s)}
      <span class="play-icon">${u("play")}<span class="sr">Смотреть</span></span>
      <span class="length">${ut(o)}</span>
    </span>
    <span class="credit">
      <strong>${d(o.title)}${n}</strong>
      <span class="byline">${a==="card"&&e==="motion"?o.brand:a==="small"?o.brand+" · "+ut(o):o.kind}</span>
    </span>
  </a>`}function _t(t,e,a){return`<section class="motion-block page-block">
    ${A("Видео о "+t,`<a href="#/motion">Все видео ${u("next")}</a>`)}
    <div class="cluster">${a.map(s=>z(s,e)).join("")}</div>
  </section>`}function Yt(t){const e=At(t),a=e.filter(o=>N.indexOf(o)<5),s=e.filter(o=>!a.includes(o));return`<span class="sr" role="status">${e.length} видео</span>
    ${a.length?`<section class="billboard ${t==="All"?"all":"filtered"}" aria-label="Избранные видео">
      ${a.map(o=>z(o.id,"motion","card",!0)).join("")}
    </section>`:""}
    <section class="library ${a.length?"page-block":""}">
      ${A(a.length?"Из коллекции":"Другие работы",`<span class="kicker">${s.length} видео</span>`)}
      <div class="library-list">${s.map(o=>z(o.id,"motion","small")).join("")}</div>
    </section>`}function Xe(){const t=Qt.includes(history.state?.filter)?history.state.filter:"All";return`<header class="motion-head">
    <h1>Видео</h1>
    <div class="filters" role="group" aria-label="Фильтр видео">
      ${Qt.map(e=>`<button type="button" aria-pressed="${e===t}" data-filter="${e}">${e==="All"?"Все":e==="Other"?"Другие":e}<sup>${At(e).length}</sup></button>`).join("")}
    </div>
  </header>
  <div id="film-grid">${Yt(t)}</div>
  ${Z("play")}`}function Pe(){const t=C("[data-filter]");t.forEach(e=>e.onclick=()=>{if(e.getAttribute("aria-pressed")==="true")return;const a=e.dataset.filter;history.replaceState({...history.state,filter:a},"",location.href),t.forEach(s=>s.setAttribute("aria-pressed",String(s===e))),l("#film-grid").innerHTML=Yt(a)})}var Gt=(t,e)=>`<a class="word-link" ${X(t)}>${e}</a>`,Te={thesauros:{film:"withdrawal",intro:"Thesauros помогает кошелькам и необанкам начислять клиентам доход на USDC. Мы размещаем средства на рынках кредитования в нескольких блокчейнах.",detail:()=>`Я руковожу разработкой и напрямую работаю с главой компании. В первый месяц переделал ${Gt("th-site","сайт")} и запустил ${Gt("th-workspace","личный кабинет")}. Затем взялся за то, от чего зависит доход клиента.`},monolit:{film:"mono",intro:"В 2025 году мы с партнёром создали Monolit, чтобы ИИ-агенты могли исследовать крипторынок вплоть до отдельной сделки.",detail:()=>"Я определял стратегию компании, руководил командой из пяти человек, работал с клиентами и инвесторами. С самого начала решил собирать собственные данные. На этой основе мы построили Ask, API и Ward."},forensics:{intro:"Я руководил командой, которая искала людей, получавших награды сразу на множество кошельков.",detail:"Мы выявили более 56 000 адресов. Начали с открытых конкурсов, перешли к платным аудитам, а с 2025 года продолжили исследования в Monolit.",image:["fo-perp-audit",0,"Фрагмент отчёта. У семи кошельков общий источник средств."]},odyss3y:{intro:"Я создал в GotBit шестинедельный акселератор для DeFi-команд. Из более чем 200 заявок мы выбрали девять проектов.",detail:"Я составил программу, пригласил менторов и провёл два демодня. Программа закончилась в мае. До ноября я продолжал знакомить команды с инвесторами.",image:["od-program",1,"Запуск первого набора Odyss3y"]},belwood:{intro:"Из Токио я вёл два международных проекта. Помог Jasmy выйти на европейский рынок, а нью-йоркскому ювелиру Алексу Моссу открыть магазин в Японии."},gotbit:{intro:"Я руководил консалтинговым направлением GotBit. Консультировал основателей по токеномике и выходу на рынок.",detail:"Вместе с ними определял, кому достанутся токены, когда ими можно будет воспользоваться и как продукт найдёт первых пользователей."}},Vt={thesauros:[["Стратегия","Требования к продукту · октябрь 2026","Одно подключение для всех сетей",["Я предложил объединить пять хранилищ в один продукт. Кошелёк один раз подключает Earn. После этого мы можем переводить деньги на более выгодный рынок без доработок приложения партнёра.","Разобрал задачи каждого участника, от владельца кошелька до финансовой службы банка. Сформулировал 231 требование к хранению средств, выводам и сверке остатков."],"th-spec",2,"Как я составлял PRD"],["Кошельки","Личный кошелёк · поддержка","Что увидит клиент, если вывод задержится?",["Ключи хранятся у клиента. Звонок в случае задержки всё равно получит поддержка кошелька. Я разобрал путь от подписи заявки до поступления денег.","Описал каждое промежуточное состояние. Если обработка задерживается, кошелёк показывает новое время зачисления и отправляет уведомление на экран блокировки."],"th-spec",3,"Прототип кошелька"],["Необанки","Общий счёт · финансы","Одна позиция на тысячи счетов",["За одной позицией необанка в блокчейне могут стоять тысячи клиентов. Финансовой службе важно убедиться, что сумма остатков соответствует долям банка.","Я спроектировал экран ежедневной сверки. Он показывает первое расхождение, связанные операции и того, кто должен разобраться в причине."],"th-spec",2,"Кабинет партнёра"],["Разработка","План выпуска · ноябрь и декабрь 2026","От требований до трёх релизов",["Для каждого требования я описал текущее состояние, необходимые изменения и критерии приёмки. Назначил ответственных и сроки.","После согласования интерфейса с руководителем подготовил техническое задание на 38 страницах и распределил работу по трём релизам."],"th-spec",0,"Документы для команды"]],monolit:[["Данные","Идея компании · июль 2025","Один трейдер или пятнадцать?",["Пятнадцать кошельков продали один токен. Чтобы понять, стоял ли за ними один человек, придётся проверить, откуда взялись деньги и куда ушла выручка.","В моей торговой команде на сбор такой истории уходили дни. Я понимал, что агенты столкнутся с той же проблемой. Мы написали собственные индексаторы и привели данные 16 бирж к единому формату."],"mo-deck-investor",3,"Как я объяснял идею инвесторам"],["Ask","Ноябрь 2025 – май 2026","Ответ, который можно проверить",["В первой версии Ask аналитик видел, как агент пишет и выполняет запросы к нашим данным. Результат я оформил как отчёт с источниками, таблицами и графиками.","Я хотел, чтобы работа одного аналитика была полезна всей команде. По ссылке коллега мог проверить вывод и продолжить с того же места."],"mo-ask",2,"Как менялся Ask"],["MCP","2026 · разработчики","Доступ из привычных инструментов",["Многие уже использовали для исследований других ИИ-агентов. Я решил дать им доступ к данным Monolit прямо в этих инструментах.","Мы открыли API и MCP-сервер. Я спроектировал подключение и сделал единый баланс для работы из терминала и через API."],"mo-developers",0,"Как устроено подключение"],["Ward","Ноябрь 2026 · организации","От сигнала до решения",["Когда деньги уже движутся, службе рисков важно быстро решить, стоит ли вмешиваться. На тех же данных я спроектировал рабочее место для отслеживания переводов между сетями, проверки доказательств и согласования действий.","Проверил шесть прототипов на реальных инцидентах. Версию Ward по приглашениям выпустили за две недели."],"mo-ward",4,"Прототипы и первая версия"],["Демодень","17 ноября 2026 · Сингапур","Пять минут на презентацию Ward",["На своей инфраструктуре за два дня мы собрали первое демо для XRP Ledger. Оно помогло пройти в акселератор XRPL × Tenity.","Я подготовил презентацию и выступил на демодне. Сначала восстановил хронологию инцидента, затем прямо в Ward разобрал реальный случай в XRP Ledger."],"mo-sfiip",3,"Посмотреть презентацию"]],forensics:[["Конкурсы","2023 – 2024","Выводы, которые легко проверить","В конкурсе Connext мы заняли первое место. Для LayerZero за два дня подготовили два отчёта на 44 242 адреса. На иллюстрации группа из 25 кошельков, созданных за три дня. Пик активности у всех пришёлся на один день.","fo-sybil",2,"Отчёты LayerZero"],["Методика","2024 – 2025","Похожее поведение бывает случайным","Для разных групп признаков я задал допустимые отклонения. Мы отдельно проверяли источники средств, активность и адреса получателей. И только потом сопоставляли результаты.","fo-method",1,"Критерии проверки"],["Resolv","Май 2025","Сколько наград под вопросом?","В первом платном аудите мы выявили 11 882 адреса. Это почти четверть участников, на которых пришлось меньше 2% баллов. Разница изменила наш подход к описанию риска.","fo-resolv",2,"Результаты Resolv"],["Проверка","Август 2026 · Monolit","Как исключить сомнительные случаи","При аудите 44 632 кошельков я ввёл независимую оценку. Проверяющие исключили 50 из 168 групп. Для остальных мы показали, на чём основана каждая рекомендация.","fo-perp-audit",2,"Разобрать аудит"]],odyss3y:[["Отбор","Февраль – апрель 2023","Кого я искал","Мне нужны были команды, готовые показать инвесторам работающий продукт. Пробелы в маркетинге можно было закрыть. На него мы отвели четыре лекции из пятнадцати. Среди девяти участников были Movement и Kinetex.","od-program",0,"Как проходил отбор"],["Программа","10 апреля – 19 мая","Одна тема в неделю","Начали с сообщества. До встреч с инвесторами разобрали маркетинг, продукт, юридические вопросы и токеномику. Лекции читали руководители протоколов и фондов, а между занятиями основатели работали над продуктом.","od-curriculum",0,"Материалы занятий"],["Демодень","10 и 19 мая","Девять команд в одной презентации","Очередь выступлений определяла рулетка. Общая структура слайдов помогала сравнить девять проектов. В середине программы мы провели репетицию. На итоговую встречу пришли больше 150 человек.","od-demoday",0,"Посмотреть презентацию"],["Дальше","Июнь – ноябрь 2023","После демодня","Я продолжал знакомить команды с инвесторами и следил за Movement, которым помогал с планом миграции. За следующий год основатели объявили о двух раундах инвестиций.","od-movement",0,"Что было дальше"]]};function Ee(t){const e=h.org[t],a=Te[t],s=a.film?z(a.film,t,"opener",!0):a.image?J(...a.image.slice(0,2),t,"lead-art",a.image[2],!0):"";return`<header class="story-head ${s?"":"text-only"}">
    ${$e("Все проекты")}
    <div class="opening"><div class="story-copy">
      <h1>${e.org}</h1>
      <p class="role"><b>${e.role}</b><span class="stamp">${e.period}</span></p>
      <p class="intro-text">${a.intro}</p>
      ${a.detail?`<p class="support">${typeof a.detail=="function"?a.detail():a.detail}</p>`:""}
    </div>${s}</div>
    ${t==="monolit"?Ce():""}
  </header>`}function ht(t,e){const a=Vt[t],s=Object.hasOwn(a,history.state?.stage)?history.state.stage:0;return`<section class="page-block evolution">
    ${A(e,`<span class="stamp" id="stage-number">${k(s+1)} / ${k(a.length)}</span>`)}
    <div class="steps" role="tablist" aria-label="${e}">
      ${a.map(([o],n)=>`<button role="tab" type="button" id="stage-${n}" aria-controls="panel-${n}" aria-selected="${n===s}" tabindex="${n===s?0:-1}"><span class="stamp">${k(n+1)}</span>${o}</button>`).join("")}
    </div>
    ${a.map(([,o,n,r,i,c,f],v)=>`<div role="tabpanel" class="step-panel" id="panel-${v}" aria-labelledby="stage-${v}" ${s===v?"":"hidden"}>
      <div class="step-copy"><span class="stamp">${o}</span><h3>${n}</h3>
        ${[r].flat().map(g=>`<p>${g}</p>`).join("")}${j(i,f)}
      </div>
      ${t==="thesauros"&&v===0?J("th-app",2,t,"stage-shot","Earn для нескольких сетей в приложении",!0):J(i,c,t,"stage-shot",n,v===s)}
    </div>`).join("")}
  </section>`}var K=(t,e,a)=>`<section class="page-block">${A(t,a)}${e}</section>`;function Ce(){return`<div class="traction">
    <a ${X("mo-customers")}><strong>3 000</strong><span>регистраций</span>${u()}</a>
    <a ${X("mo-customers")}><strong>5</strong><span>сделок B2B</span>${u()}</a>
    <a ${X("mo-sfiip")}><strong>XRPL × Tenity</strong><span>акселератор и демодень в Сингапуре</span>${u()}</a>
  </div>`}var St=[[10,522,424],[50,446,392],[100,398,375]];function Zt(t){const[e,a,s]=St[t];return`<span class="sr">Размер депозита ${e} млн долларов.</span>
  ${[["Thesauros",a],["Aave V3",s]].map(([o,n])=>`<div class="result-row">
    <strong><span>${o}</span>${(n/100).toFixed(2).replace(".",",")}%</strong>
    <div><i style="width:${n/6}%"></i></div></div>`).join("")}
  <div class="result-gap"><span>Разница</span><b>+${a-s} б. п.</b></div>`}function je(){const t=Oe();return K("Алгоритм ребалансировки",`<div class="paired-story">
    <article class="text-col">
      <h3>Зачем кошельку подключать Thesauros?</h3>
      <p>Когда я пришёл, продукт приносил около 3,5% годовых. Кошелёк мог заработать больше напрямую в Aave. Мне нужно было обойти эту ставку после всех комиссий.</p>
      <p>Я разработал алгоритм, который учитывает влияние депозита на ставку, ограничивает долю каждого рынка и выбирает момент выхода.</p>
      <p>В двухлетнем тесте на $10 млн стратегия принесла <b>5,22% годовых после комиссий</b> против <b>4,24%</b> у Aave. Преимущество сохранилось на всех трёх размерах депозита.</p>
      ${j("th-research","Откуда взялась разница")}
    </article>
    <figure class="benchmark">
      <figcaption>Доходность за год <span class="stamp">Бэктест · окт. 2024 – окт. 2026</span></figcaption>
      <div class="size-switch" role="group" aria-label="Начальный депозит">
        <span>Депозит</span>${St.map(([e],a)=>`<button type="button" aria-pressed="${a===t}" data-trial="${a}">$${e} млн</button>`).join("")}
      </div>
      <div class="bar-results" aria-live="polite" aria-atomic="true">${Zt(t)}</div>
    </figure>
  </div>`)}function Oe(){return Object.hasOwn(St,history.state?.trial)?history.state.trial:0}function Re(){return K("Продукт и рынки",`<div class="pair decisions-pair">
    <article class="text-col">
      <h3>Earn в нескольких сетях</h3>
      <p>Я спроектировал и написал интерфейс для пополнения в USDC, отслеживания выводов и переноса средств из пяти прежних хранилищ. Инженеры сделали контракты и механизм распределения средств.</p>
      ${j("th-app","Как работает приложение")}
    </article>
    <article class="text-col">
      <h3>Расширение мандата</h3>
      <p>Я изучил рынок долларовых сбережений в Латинской Америке и оценил 28 стратегий. Предложил расширить размещение USDC на Morpho и Fluid. Для маркетмейкинга рекомендовал отдельный мандат, чтобы партнёр мог сам решить, готов ли к такому риску.</p>
      ${j("th-markets","Предложения по рынкам")}
    </article>
  </div>`)}function Ie(){return K("Документация и мониторинг",`<div class="paired-story">
    <article class="text-col">
      <h3>Все данные о продукте в одном месте</h3>
      <p>Я объединил требования, инструкции по интеграции, справочник API и мониторинг. На карте из 39 компонентов показал, что уже работает, что в планах и что понадобится для подключения нового партнёра.</p>
      <p>Если партнёр спрашивает, куда попал депозит, команда может открыть созданный мной раздел Transparency, проследить операции, проверить контракт и сравнить доходность с рынком.</p>
      ${j("th-docs","Посмотреть документацию")}
    </article>
    ${J("th-docs",0,"thesauros","stage-shot","Архитектура в документации Thesauros")}
  </div>`,j("th-digest","Обзор рынка"))}function De(){return K("Расследования в Monolit",`<div class="reports">${[["mo-gold","Пятнадцать кошельков, один адрес","14 из 15 кошельков продали $GOLD в одну секунду. Все 15 отправили выручку на один адрес."],["mo-listings","Сделки до 32 листингов","Изучили 14 533 кошелька. Помимо трёх из судебных документов нашли ещё четыре для проверки."],["mo-events","Три скачка цены, два рынка","Сопоставили 5,2 млн переводов в Solana со сделками на Hyperliquid."],["mo-ledger","Семь недель подготовки","До вывода $84,8 млн нашли 39 транзакций с теми же признаками."],["mo-binance","Вывод средств с Binance","За час восстановили картину движения средств в десяти сетях."]].map(([e,a,s])=>`<a class="report move-up" ${X(e)}>
    <span class="stamp">${d(h.item[e].date)}</span><strong>${a}</strong><p>${s}</p>${u()}
  </a>`).join("")}</div>`,`<a class="report-source" href="https://x.com/ask_monolit" target="_blank" rel="noopener noreferrer">@ask_monolit ${u()}</a>`)}function Ue(){return`<div class="pair launches">
    ${[["be-jasmy","jasmy.jpg","Jasmy","Из Японии в Европу","Отвечал за маркетинг Jasmy в Европе и листинги, в том числе на MEXC. Тем, кто знал только токен JasmyCoin, нужно было объяснить, чем полезна платформа для управления личными данными."],["be-store","alex-moss.svg","Alex Moss New York","Из Нью-Йорка в Японию","Я координировал открытие магазина в Японии с нью-йоркским ювелиром Алексом Моссом. Бренд известен украшениями на заказ. В магазине местные покупатели могли впервые увидеть работы студии вживую."]].map(([t,e,a,s,o])=>`<a class="launch move-up" ${X(t)}>
      <div class="launch-brand">${S("../covers/"+e,a,!0)}</div>
      <h2>${s} ${u()}</h2><p>${o}</p>
    </a>`).join("")}
  </div>`}function We(){return`<div class="short-notes">${[["go-clients","Распределение токенов и вестинг","Согласованные с основателями доли и графики разблокировки я переводил в требования к разработке. Затем проверял, что код соблюдает эти правила."],["od-program","От консультаций к акселератору","На встречах с основателями повторялись одни и те же вопросы. Вокруг них я построил программу акселератора Odyss3y в GotBit. Теперь основатели могли разбирать решения вместе."]].map(([e,a,s],o)=>`<article>
    <span class="stamp">${k(o+1)}</span><h2>${o===1?a:`<a class="note-link move-up" ${X(e)}>${a} ${u()}</a>`}</h2><p>${s}</p>
    ${o===1?`<a class="inline-link" href="#/odyss3y">Перейти к Odyss3y ${u("next")}</a>`:""}
  </article>`).join("")}</div>`}var Jt={thesauros:()=>ht("thesauros","Мультичейн-стратегия")+je()+Re()+Ie()+_t("Thesauros","thesauros",["thesauros-earn","ledger","integration"]),monolit:()=>ht("monolit","Как мы строили Monolit")+De()+_t("Monolit","monolit",["ask-film","monolit-mcp-guide","ward"])+K("Заметки о продукте",ct(["mo-first-app","mo-brand","mo-ask-people","mo-xrpl-oct","mo-guard"])),forensics:()=>ht("forensics","От конкурсов до платных аудитов"),belwood:Ue,odyss3y:()=>ht("odyss3y","Первый набор")+K("Фрагменты презентаций",`<div class="pair">${z("lecture","odyss3y")}${z("demo","odyss3y")}</div>`)};function He(t){const e=B[B.indexOf(t)+1]||"research";return Ee(t)+(Jt[t]?Jt[t]():We())+Z(e)}function Be(t,e){if(t==="thesauros"){const s=C("[data-trial]",e);s.forEach((o,n)=>o.onclick=()=>{o.getAttribute("aria-pressed")!=="true"&&(s.forEach((r,i)=>r.setAttribute("aria-pressed",String(i===n))),l(".bar-results",e).innerHTML=Zt(n),history.replaceState({...history.state,trial:n},"",location.href))})}const a=l(".evolution",e);a&&Bt(a,s=>{l("#stage-number").textContent=k(s+1)+" / "+k(Vt[t].length),history.replaceState({...history.state,stage:s},"",location.href)})}var mt=[[3,"Срок","По условиям рынка Strategy должна была продать биткоины до 23:59 31 мая по времени Нью-Йорка. К этому моменту публичного подтверждения не было."],[12,"Отчёт","Strategy сообщила о продаже 32 биткоинов за неделю до 31 мая включительно. За час средняя цена «Да» выросла до 74 центов."],[17,"Уточнение","Polymarket пояснил, что подтверждение после дедлайна не засчитывается. Средняя цена «Да» опустилась ниже цента."]],ft=t=>20+t*20,vt=t=>215-2.42*t,te=t=>t.toFixed(t<1?2:1).replace(".",",")+"¢",Fe=t=>t>=17?2:t>=12?1:0;function qe(){const t=h.item["mo-mstr"].hourlyCents,e="M"+t.map((a,s)=>ft(s)+" "+vt(a).toFixed(2)).join("L");return`<figure class="market-chart">
    <figcaption><strong>Polymarket · Цена «Да»</strong><span class="stamp">1 июня 2026 · UTC</span></figcaption>
    <div class="price-line"><b id="quote-value"></b><span id="quote-hour" class="stamp"></span></div>
    <div class="curve">
      <svg viewBox="0 0 500 248" aria-hidden="true">
        <defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#aa4419" stop-opacity=".21"/><stop offset="1" stop-color="#aa4419" stop-opacity="0"/></linearGradient></defs>
        ${[20,40,60,80].map(a=>`<path d="M20 ${vt(a)}h460" stroke="#cbc9c0" stroke-dasharray="3 5"/>`).join("")}
        <path d="${e}L480 215H20Z" fill="url(#wash)"/>
        <path d="M20 215h460" stroke="#939386" />
        <path d="${e}" fill="none" stroke="#b0461d" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
        ${mt.map(([a])=>`<circle cx="${ft(a)}" cy="${vt(t[a])}" r="5" fill="#b0461d" stroke="#fff" stroke-width="1.5"/>`).join("")}
        <g id="pointer-hour"><path d="M0 10V215" stroke="#222" stroke-width="1.35" stroke-dasharray="5 4"/><circle r="7" stroke-width="3" stroke="#f8f7f3" fill="#20201f"/></g>
        ${[0,6,12,18,23].map(a=>`<text x="${ft(a)}" y="242" text-anchor="middle" fill="#57554f">${k(a)}ч</text>`).join("")}
      </svg>
      <input type="range" min="0" max="23" value="12" step="1" aria-label="Средневзвешенная по объёму цена «Да» за час, 1 июня 2026 года" aria-describedby="price-note">
    </div>
    <div class="price-events" role="group" aria-label="Перейти к событию">
      ${mt.map(([a,s])=>`<button type="button" data-hour="${a}">${s}</button>`).join("")}
    </div>
    <p id="price-note" aria-live="polite"></p>
  </figure>`}function Ne(t){const e=l(".market-chart",t),a=l("input",e),s=C("[data-hour]",e),o=l("#pointer-hour",e),n=l("#price-note",e);function r(i){const c=h.item["mo-mstr"].hourlyCents[i],f=k(i)+":00 – "+k(i)+":59",v=Fe(i);a.value=i,a.setAttribute("aria-valuetext",f+" UTC, "+te(c)),l("#quote-value",e).textContent=te(c),l("#quote-hour",e).textContent=f+" · За час",o.setAttribute("transform","translate("+ft(i)+",0)"),l("circle",o).setAttribute("cy",vt(c)),s.forEach((g,y)=>g.setAttribute("aria-pressed",String(y===v))),n.textContent!==mt[v][2]&&(n.textContent=mt[v][2])}a.oninput=()=>r(a.valueAsNumber),a.onpointermove=i=>{if(i.pointerType!=="mouse"||i.buttons)return;const c=l(".curve",e).getBoundingClientRect(),f=Math.round(((i.clientX-c.left)*500/c.width-20)/20);f!==a.valueAsNumber&&r(Math.min(23,Math.max(0,f)))},s.forEach(i=>i.onclick=()=>r(Number(i.dataset.hour))),r(12)}function ee(t,e,a){const s=h.item[t];return`<a class="piece move-up" ${X(t,"research")}>
    <div class="piece-image">${S(s.thumb)}</div>
    <div class="piece-copy"><p class="stamp">${d(s.date)}</p><h3>${e} ${u()}</h3>
      <p>${a}</p>
    </div>
  </a>`}function ze(){return`<header class="page-head"><h1>Исследования</h1></header>
   <div class="research-feature">
     <article class="paper-text">
       <p class="stamp">Июнь 2026 · Рынки прогнозов</p>
       <h2>Продали 32 биткоина. Почему выиграло «Нет»?</h2>
       <p class="intro-text">1 июня Strategy сообщила о продаже 32 биткоинов за прошедшую неделю. На Polymarket спорили, продаст ли компания биткоины до конца мая. От решения зависела судьба $210 млн. Победили те, кто выбрал «Нет».</p>
       <p class="reading-copy">Я сопоставил отчёт в SEC, историю сделок и уточнение правил в блокчейне пять часов спустя. Решающим оказалось время, когда о продаже стало известно.</p>
       ${j("mo-mstr","Читать расследование","research")}
     </article>
     ${qe()}
   </div>
   <section class="page-block">
    ${A("Ончейн-расследования",`<a href="#/monolit">Monolit ${u("next")}</a>`)}
    <div class="pair investigations-pair">
      ${ee("mo-ledger","Семь недель подготовки","Изучили вывод $84,8 млн и нашли 39 более ранних транзакций с теми же признаками.")}
      ${ee("re-bridge","Сообщение на забытый кошелёк","За пять дней до вывода $3,55 млн кто-то напомнил владельцу о невостребованных средствах в мостах.")}
    </div>
    ${ct(["mo-listings","mo-gold","fo-resolv"],"research")}
   </section>
   <section class="page-block academic">
    ${A("Научные работы")}
    <a class="thesis move-up" ${X("re-thesis")}>
      <div><p class="stamp">Бакалаврская работа · МГТУ им. Баумана · 2023</p><h3>${d(h.item["re-thesis"].title)}</h3></div>
      <p>Я сравнил четыре способа распределить веса активов. Комбинация трёх методов дала самую низкую волатильность. Коэффициент Шарпа был на 77% выше, чем при взвешивании только по капитализации.</p>${u()}
    </a>
    ${ct(["re-architecture","re-passport"])}
   </section>
   ${Z("play")}`}function ae(t,e){const a=h.item[t];return`<a class="piece move-up" ${X(t)}>
    <div class="piece-image">${S(a.thumb,"",!0)}</div>
    <div class="piece-copy"><p class="stamp">${d(a.date)}</p>
      <h3>${d(a.title)} ${u()}</h3>
      <p>${e}</p>
    </div>
  </a>`}function Ke(){const t=h.item["pl-games"];return`<header class="page-head"><h1>Вне работы</h1></header>
   <section>
    ${A("Хакатоны")}
    <div class="pair builds">
      ${ae("pl-okx","Определил исходные кошельки для 24,8 млн обменов в X Layer и сделал OKXY, помощника для биржи OKX.")}
      ${ae("pl-bnbhack","Пересобрал торговую стратегию после проверки издержек на каждую сделку. Для второй заявки написал инструмент, который находит такие ошибки.")}
    </div>
   </section>
   <section class="page-block game-carousel" aria-label="Кадры из игр" aria-roledescription="карусель">
    ${A("В свободное время делаю игры",`<div class="slides-nav">
      <span class="stamp" aria-live="polite" aria-atomic="true"></span>
      <button type="button" aria-controls="game-reel" aria-label="Предыдущий кадр">${u("prev")}</button>
      <button type="button" aria-controls="game-reel" aria-label="Следующий кадр">${u("next")}</button></div>`)}
    <div id="game-reel">
     ${t.gallery.map((e,a)=>J("pl-games",a,"play",e.frame?"game-frame "+d(e.frame):"game-frame",e.caption,a<2)).join("")}
    </div>
    <p class="play-note">${d(t.one_liner)} ${d(t.body)}</p>
   </section>
   <section class="page-block">
    ${A("Другие проекты")}
    ${ct(["pl-tpif","de-desk"])}
   </section>
   ${Z("tools")}`}function Qe(t){const e=l("#game-reel",t),a=C(".game-frame",e),[s,o]=C(".slides-nav button",t),n=l(".slides-nav .stamp",t),r=()=>a[1].offsetLeft-a[0].offsetLeft,i=()=>e.scrollLeft+e.clientWidth>=e.scrollWidth-2?a.length-1:Math.max(0,Math.round(e.scrollLeft/r()));function c(){const g=i(),y=k(g+1)+" / "+k(a.length);n.textContent!==y&&(n.textContent=y),a.forEach((x,M)=>x.tabIndex=g===M?0:-1)}function f(g,y=!1){g=(g+a.length)%a.length;const x=a[g];y&&x.focus({preventScroll:!0}),e.scrollTo({left:r()*g,behavior:G()?"instant":"smooth"})}s.onclick=()=>f(i()-1),o.onclick=()=>f(i()+1),e.onkeydown=g=>{const y={ArrowLeft:i()-1,ArrowRight:i()+1,Home:0,End:a.length-1}[g.key];typeof y=="number"&&(g.preventDefault(),f(y,!0))},e.onscroll=c;const v=new ResizeObserver(c);return v.observe(e),c(),()=>v.disconnect()}function _e(){return`<header class="page-head play-head"><h1>Как я работаю</h1><p>Вместе с командой выбираю направление. Пишу требования и проектирую интерфейс. Если проще проверить идею на работающем прототипе, сам сажусь за код.</p></header>
    <section class="principles" aria-label="Продуктовые решения">
      ${h.how.map(({title:t,text:e,item:a,label:s},o)=>`<article>
        <span class="stamp">${k(o+1)}</span>
        <h2>${d(t)}</h2><div><p>${d(e)}</p>${j(a,s,"tools")}</div>
      </article>`).join("")}
    </section>
    <section class="page-block tool-section">
      ${A("Инструменты")}
      <div class="pair">
        <article class="text-col">
          <h3>Как я распределяю задачи</h3>
          <p>Я ставлю задачу и обсуждаю с Claude слабые места плана. Пока работаю с интерфейсом или данными, поручаю Codex отдельные изменения и тесты. Перед выпуском сам проверяю код и прохожу сценарий пользователя.</p>
          <p>С Gemini разбираю большие документы и подбираю визуальные решения. Через Grok ищу обсуждения в X. Если собираюсь опубликовать цифру, открываю первоисточник и проверяю расчёт.</p>
          ${j("mo-charts","Как я проектировал графики для Ask","tools")}
        </article>
        <dl class="stack">${h.stack.map(t=>`<div><dt>${d(t.k)}</dt><dd>${d(t.v.join(", "))}</dd></div>`).join("")}</dl>
      </div>
    </section>
    ${Z("work")}`}function Ye(t){return B.includes(t)?He(t):{motion:Xe,research:ze,play:Ke,tools:_e}[t]()}function Ge(t,e){if(B.includes(t))return Be(t,e);if(t==="motion")return Pe();if(t==="play")return Qe(e);if(t==="research")return Ne(e)}var w=l("#detail"),$=l("#viewer"),tt,et="",at="",st=null,se="";function Q(t,e,a){return`<button type="button" class="circle-btn" data-${t} aria-label="${e}" title="${e}">${u(a)}</button>`}var Xt=()=>`<button type="button" class="share-link" data-share>${u("link")}<span>Скопировать ссылку</span></button>`,Pt=()=>Q("dismiss","Закрыть","close"),Ve="Видео не воспроизводится. Открой файл по ссылке MP4.",$t=()=>location.hash||"#/",oe=[["20:24:23","Первый перевод","С кошелька Binance на новый адрес поступило 62,6 млн RLUSD."],["20:24:47","Второй кошелёк","Через 24 секунды поступили ещё 25,9 млн RLUSD. Баланс вырос до 88,5 млн."],["58 мин","Время на реакцию","Вся сумма оставалась на одном адресе 58 минут."],["21:42:23","Первая продажа","После нескольких переводов начались продажи. За 18 минут 36 секунд продали 48 млн RLUSD."],["22:00:59","Заморозка","Ripple заморозила 40,5 млн RLUSD. В том же блоке прошла последняя продажа."],["Сверка","Проверка хронологии","За час команда восстановила движение средств. Затем мы сверили время каждой операции с блокчейном."]];function Ze(t){const e=Math.max(0,Math.min(5,(Number.parseInt(t.get("step"),10)||1)-1));return`<section class="event-log"><h3>29 октября 2026 · UTC</h3>
    <div role="tablist" aria-label="Этапы расследования">${oe.map(([a,s],o)=>`<button type="button" role="tab" id="event-${o}" aria-label="${k(o+1)} ${d(s)}" aria-controls="moment-${o}" aria-selected="${e===o}" tabindex="${e===o?0:-1}">${k(o+1)}</button>`).join("")}</div>
    ${oe.map(([a,s,o],n)=>`<div role="tabpanel" id="moment-${n}" aria-labelledby="event-${n}" ${e===n?"":"hidden"}>
      <span class="stamp">${a}</span><b>${s}</b><p>${o}</p>
    </div>`).join("")}
  </section>`}function Je(t,e){const a=dt(t.id),s=N.filter(r=>r.item===t.id||r.also?.includes(t.id)),o=h.org[t.chapter],n=["mo-ward","mo-binance","mo-guard"].includes(t.id)?S("../covers/monolit-ward.svg","Monolit Ward",!0,"ward-mark"):d(o.org);return`<div class="detail-body">
    <div class="detail-top">
      <a class="source" href="#/${t.chapter}">${n} ${u()}</a>
      <span class="tools">${Xt()}${Pt()}</span>
    </div>
    <article class="item">
      <p class="stamp">${d(t.date)} ${V(t)}</p>
      <h2 id="detail-title">${d(t.title)}</h2>
      <p class="item-summary">${d(t.one_liner)}</p>
      ${t.proof?.length?`<dl class="facts">${t.proof.map(r=>`<div><dt>${d(r.value)}</dt><dd>${d(r.label)}</dd></div>`).join("")}</dl>`:""}
      ${t.body?`<p class="item-copy">${d(t.body)}</p>`:""}
      ${(t.sections||[]).map(([r,i])=>`<section class="item-section"><h3>${d(r)}</h3><p class="item-copy">${d(i)}</p></section>`).join("")}
      ${t.sources?.length?`<div class="sources">${t.sources.map(({href:r,label:i})=>`<a href="${d(r)}" class="inline-link" target="_blank" rel="noopener noreferrer">${d(i)} ${u()}</a>`).join("")}</div>`:""}
      ${t.id==="mo-binance"?Ze(e):""}
      ${s.length?`<section class="related" aria-label="Видео по теме">${s.map(r=>`<a data-play="${r.id}" href="?watch=${r.id}${$t()}"><div class="film-icon">${S(Lt(r))}${u("play")}</div><span>Смотреть <b>${d(r.title)}</b></span><i class="stamp">${ut(r)}</i></a>`).join("")}</section>`:""}
      ${a.length?`<section class="proof-gallery" aria-label="Скриншоты и документы">
       ${a.map((r,i)=>`<figure>
         <a class="shot" href="?open=${t.id}&amp;image=${t.id}.${i}${$t()}" aria-label="Увеличить ${d(r.caption)}">
            ${S(r.src,r.caption,i===0)}<i>${u("expand")}</i>
         </a>
         <figcaption>${a.length>1?`<span class="stamp">${k(i+1)}</span>`:""}${d(r.caption)}</figcaption>
        </figure>`).join("")}
      </section>`:""}
    </article>
    <div class="detail-foot"><button type="button" data-dismiss>${u("prev")} Назад</button>
     <a class="move-up" href="#/${t.chapter}">${d(o.org)} ${u()}</a>
    </div>
  </div>`}var va=new Set(["tribes","betsiboka","yukon","reflections","okavango"]);function ta(t){const e=Se(t),a=t.id==="ward"?S("../covers/monolit-ward-dark.svg","Monolit Ward",!0,"ward-mark"):d(t.brand),s=matchMedia("(max-width:900px)").matches||navigator.connection?.saveData,n=!1?"../motion/small/"+t.id+".mp4":e;return`<section class="screening${t.format==="4:5"?" vertical-film":""}">
    <div class="player-top"><h2 id="detail-title"><span>${a}</span>${d(t.title)}${V(h.item[t.item])}</h2>
      <span class="tools">${Xt()}${Pt()}</span>
    </div>
    <div class="film-frame">
      <video src="${n}" controls playsinline preload="metadata" poster="${Lt(t)}" ${t.loop?"loop":""} aria-label="${d(t.title)}" aria-describedby="synopsis"></video>
      <p class="play-error" hidden>${Ve}</p>
    </div>
    <div class="player-bottom">
      <p class="synopsis" id="synopsis">${d(t.about)}</p>
      <div class="film-opts">
        <a href="${e}" download="${t.brand.replaceAll(" ","-")}-${t.title.replaceAll(" ","-")}.mp4" class="file" aria-label="Скачать MP4">MP4 ${u("down")}</a>
        ${Q("previous-film","Предыдущее видео","prev")}${Q("next-film","Следующее видео","next")}
      </div>
    </div>
    <div class="player-ref">
      <a href="?open=${t.item}#/${h.item[t.item].chapter}">${d(h.item[t.item].title)} ${u("next")}</a>
      <span>${t.kind} · ${ut(t)}${t.loop?" · По кругу":""}</span>
    </div>
  </section>`}function ne(){const t=l("video",w);t&&(t.onerror=null,t.pause(),t.removeAttribute("src"),t.load())}function Tt(t){t===w&&ne(),t.open&&t.close(),t.replaceChildren()}function ea(t){const e=l("video",w);e.onerror=()=>{if(!e.isConnected)return;const a=l(".file",w).href;if(e.src!==a){e.src=a,t&&e.play().catch(()=>{});return}l(".play-error",w).hidden=!1},t&&e.play().catch(a=>{e.isConnected&&a.name==="NotSupportedError"&&e.onerror?.()})}function Et(t){const e=Mt(new URL(location.href).searchParams.get("watch"));if(!e)return;const a=$t().slice(2);let s=a==="motion"?At(se):N.filter(n=>h.item[n.item]?.chapter===a);(s.length<2||!s.includes(e))&&(s=N);const o=(s.indexOf(e)+s.length+t)%s.length;tt.visit("?watch="+s[o].id+$t(),{replace:!0,auto:!0})}function re(t,e="[data-dismiss]"){t.open||t.showModal(),l(e,t)?.focus({preventScroll:!0}),t.scrollTop=0}function aa(t){const[e,a]=t.split("."),s=Object.hasOwn(h.item,e)?dt(e):[],o=Number(a),n=s[o];if(!n||!Number.isInteger(o))return!1;if($.open||($.innerHTML=`<div class="image-top">
       <span class="count stamp"></span>
       <span class="tools">${Xt()}${Q("zoom","Увеличить","zoom")}${Pt()}</span>
      </div>
      <div class="lightbox" tabindex="0" aria-label="Нажми, чтобы увеличить"><img alt=""></div>
      <div class="image-bottom">
        ${Q("previous","Предыдущее изображение","prev")}
        <p aria-live="polite"></p>
        ${Q("next","Следующее изображение","next")}
      </div>`,re($)),at!==t){at=t;const r=l(".lightbox",$),i=l("img",r);i.src=n.src,i.alt=n.caption,l(".image-bottom p",$).textContent=n.caption,l(".count",$).textContent=`${k(o+1)} / ${k(s.length)}`,C("[data-previous],[data-next]",$).forEach(c=>c.disabled=s.length<2),Ct(!1)}return!0}function Ct(t,e){const a=l(".lightbox",$),s=l("img",a),o=l("[data-zoom]",$),n=s.getBoundingClientRect(),r=e&&n.width>0?[(e.clientX-n.x)/n.width,(e.clientY-n.y)/n.height]:[.5,.5];if(a.classList.toggle("magnified",t),o.title=t?"Уменьшить":"Увеличить",o.setAttribute("aria-label",o.title),o.innerHTML=u(t?"minus":"zoom"),a.setAttribute("aria-label",t?"Нажми, чтобы уменьшить":"Нажми, чтобы увеличить"),t){const i=Math.max(Math.min(s.naturalWidth,2560),Math.min(a.clientWidth*1.65,1500));s.style.width=i+"px",a.scrollTop=s.offsetHeight*r[1]-a.clientHeight/2,a.scrollLeft=s.offsetWidth*r[0]-a.clientWidth/2}else s.style.removeProperty("width"),a.scrollTop=a.scrollLeft=0}function gt(t){const[e,a]=at.split("."),s=dt(e).length;if(s<2)return;const o=(Number(a)+s+t)%s,n=new URL(location.href);n.searchParams.set("image",e+"."+o),tt.visit(n,{replace:!0})}function sa(t,{auto:e=!1}={}){const a=t.get("open"),s=Object.hasOwn(h.item,a)?h.item[a]:null,o=Mt(t.get("watch")),n=t.get("image"),r=o?"watch:"+o.id:s?s.id:"";if($.open&&(!n||et!==r)&&(Tt($),at=""),et!==r){const i=et.startsWith("watch:");if(et=r,ne(),r){o&&!i&&(se=l("[data-filter][aria-pressed=true]")?.dataset.filter||"All"),w.className=o?"cinema":"sheet",w.innerHTML=o?ta(o):Je(s,t),re(w),o&&ea(e);const c=l(".event-log",w);c&&(Bt(c,f=>{const v=new URL(location.href);v.searchParams.set("step",String(f+1)),history.replaceState(history.state,"",v)}),t.has("step")&&(w.scrollTop=c.offsetTop-76))}else Tt(w)}return n&&!aa(n)&&$.open&&(Tt($),at=""),w.open||$.open}async function oa(t){const e=l("span",t);try{await navigator.clipboard.writeText(location.href)}catch{const a=document.createElement("textarea");a.value=location.href,a.setAttribute("aria-label","Ссылка на страницу"),t.closest("dialog").append(a),a.select();const s=document.execCommand("copy");if(a.remove(),t.focus({preventScroll:!0}),!s){window.prompt("Скопировать ссылку",location.href);return}}e.textContent="Скопировано",t.classList.add("copied"),setTimeout(()=>{e.textContent="Скопировать ссылку",t.classList.remove("copied")},1650)}function na(t){tt=t;for(const e of[$,w]){let a=!1;e.addEventListener("cancel",s=>{s.preventDefault(),tt.dismiss()}),e.addEventListener("pointerdown",s=>{a=s.target===e}),e.addEventListener("click",s=>{const o=s.target;if(o.closest("[data-dismiss]")||o===e&&a)return tt.dismiss();const n=o.closest("[data-share]");if(n)return oa(n);if(o.closest("[data-previous-film]"))return Et(-1);if(o.closest("[data-next-film]"))return Et(1);if(o.closest("[data-previous]"))return gt(-1);if(o.closest("[data-next]"))return gt(1);(o.closest("[data-zoom]")||o.closest(".lightbox img"))&&Ct(!l(".magnified",$),o.closest(".lightbox img")?s:null)})}$.addEventListener("touchstart",e=>{st=e.touches.length===1&&!l(".magnified",$)&&e.target.closest(".lightbox")?e.touches[0]:null},{passive:!0}),$.addEventListener("touchend",e=>{if(!st)return;const a=e.changedTouches[0],s=a.clientX-st.clientX,o=a.clientY-st.clientY;st=null,Math.abs(s)>46&&Math.abs(o)<Math.abs(s)*.68&&gt(s<0?1:-1)},{passive:!0}),document.addEventListener("keydown",e=>{if(!$.open&&!w.open||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key.length===1&&e.key!==" "&&e.stopImmediatePropagation(),$.open&&["Enter"," "].includes(e.key)&&e.target.closest(".lightbox")){e.preventDefault(),Ct(!l(".magnified",$));return}const a={ArrowLeft:-1,ArrowRight:1}[e.key];a&&($.open&&!l(".magnified",$)?(e.preventDefault(),gt(a)):!$.open&&et.startsWith("watch:")&&!e.target.closest("video")&&(e.preventDefault(),Et(a)))},!0)}var jt=l("#main"),ot=l("#view"),ie=l("#top"),I=l("#menu"),ra=matchMedia("(max-width:930px)"),bt=location.pathname;history.scrollRestoration="manual";var le="",Ot=null,ce="",de=!1,nt=new Map,ia=0,Rt=()=>Date.now().toString(36)+"-"+ia++,la=t=>t.scrollIntoView({block:"start",behavior:G()?"instant":"smooth"});function D(t,e=!1){I.setAttribute("aria-expanded",String(t)),I.setAttribute("aria-label",t?"Закрыть меню":"Открыть меню"),l(".menu-scrim").hidden=!t,document.documentElement.classList.toggle("menu-open",t),jt.inert=t,l(".foot").inert=t,l("span",I).textContent=t?"Закрыть":"Меню",e&&(t?l("#navigation a").focus({preventScroll:!0}):I.focus({preventScroll:!0}))}function ca(t){const e=B.includes(t)?"work":t;C(".navigation a").forEach(a=>{a.hash==="#/"+e?a.setAttribute("aria-current",B.includes(t)?"location":"page"):a.removeAttribute("aria-current")})}function pe(t=location.hash){const e=t.replace(/^#\/?/,"").split(/[/?]/)[0];return Object.hasOwn(wt,e)?e:"overview"}function rt({back:t=!1,first:e=!1,auto:a=!1}={}){const s=new URLSearchParams(location.search);let o=pe();o==="monolit"&&s.has("step")&&!s.has("open")&&!s.has("watch")&&s.set("open","mo-binance");const n=s.get("open");!location.hash&&Object.hasOwn(h.item,n)&&(o=h.item[n].chapter,history.replaceState(history.state,"",bt+location.search+"#/"+o)),ce=location.href;const r=o==="work"?"overview":o,i=r!==le;D(!1),i&&(Ot&&Ot(),le=r,document.documentElement.dataset.route=r,ot.innerHTML=r==="overview"?Le():Ye(r,s),Ot=r==="overview"?ke(ot,h.person.photo):Ge(r,ot),document.title=r==="overview"?"Павел Литовченко · Директор по продукту":wt[r]+" · Павел Литовченко",!e&&!G()&&ot.animate([{opacity:.42,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:225,easing:"ease-out"})),ca(o);const c=l("[data-language]");c&&c.setAttribute("href",c.dataset.language+location.search+location.hash);const f=sa(s,{auto:a,changed:i});if(!f&&(i||!t)&&!e&&jt.focus({preventScroll:!0}),t||e)if(history.state?.y!=null){window.scrollTo({top:history.state.y,behavior:"instant"});const v=nt.get(history.state?.key);!f&&v?.isConnected&&v.focus({preventScroll:!0})}else o==="work"?l("#work").scrollIntoView():i&&window.scrollTo(0,0);else f?i&&window.scrollTo(0,0):o==="work"?(l("#work").focus({preventScroll:!0}),i?l("#work").scrollIntoView():la(l("#work"))):window.scrollTo({top:0,behavior:i||G()?"instant":"smooth"})}function yt(t,{replace:e=!1,auto:a=!1,trigger:s=null}={}){const o=new URL(t,location.href);if(o.origin!==location.origin||o.pathname!==bt)return;const n=history.state?.key??Rt();if(s&&nt.set(n,s),nt.size>40&&nt.delete(nt.keys().next().value),o.href!==location.href){const r=history.state||{},i={key:Rt()};(o.searchParams.has("open")||o.searchParams.has("watch")||o.searchParams.has("image"))&&(i.y=scrollY,i.layer=!0),history.replaceState({...r,key:n,y:scrollY},"",location.href),e?history.replaceState({...i,layer:r.layer},"",o):history.pushState(i,"",o)}rt({auto:a})}function da(){if(history.state?.layer){history.back();return}const t=new URL(location.href);t.searchParams.has("image")?t.searchParams.delete("image"):(t.searchParams.delete("open"),t.searchParams.delete("watch"),t.searchParams.delete("step")),history.replaceState({key:Rt(),y:scrollY},"",t),rt({back:!0})}function pa(t){if(t.defaultPrevented||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;(!ie.contains(t.target)||t.target.closest(".menu-scrim"))&&D(!1);const e=t.target.closest("a");if(!e||e.target||e.hasAttribute("download"))return;const a=e.getAttribute("href");if(a==="#top"||a==="#main"){t.preventDefault(),D(!1),(a==="#main"?jt:l(".identity")).focus({preventScroll:!0}),a==="#top"&&pe()==="work"?yt(bt+"#/"):window.scrollTo({top:0,behavior:G()?"instant":"smooth"});return}/^(?:#\/|\?(?:open|watch|image)=)/.test(a)&&(t.preventDefault(),a.startsWith("#/")?yt(bt+a,{trigger:e}):yt(a,{auto:e.hasAttribute("data-play"),trigger:e,replace:e.hasAttribute("data-replace")}))}function ua(){I.onclick=()=>D(I.getAttribute("aria-expanded")!=="true",!0),ra.addEventListener("change",()=>D(!1)),document.addEventListener("click",pa),document.addEventListener("focusin",t=>{I.getAttribute("aria-expanded")==="true"&&!ie.contains(t.target)&&D(!1)}),document.addEventListener("keydown",t=>{t.key==="Escape"&&I.getAttribute("aria-expanded")==="true"&&(t.preventDefault(),D(!1,!0))}),na({visit:yt,dismiss:da}),window.addEventListener("popstate",()=>{de&&rt({back:!0})}),window.addEventListener("hashchange",()=>{location.href!==ce&&rt({back:!0})})}async function ha(){const t=await fetch("./content.json");if(!t.ok)throw new Error("Нет доступа к материалам");fe(await t.json()),l("#contact").innerHTML=Ae(),ua(),de=!0,rt({first:!0})}ha().catch(t=>{console.error(t),ot.innerHTML=`<section class="intro"><div><h1>${d("Павел Литовченко")}</h1><p>Не удалось загрузить портфолио. <a class="link" href="../assets/Pavel_Litovchenko_CV_Moscow.pdf">Открыть резюме</a></p></div></section>`})})();
