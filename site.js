(()=>{var l=(e,t=document)=>t.querySelector(e),E=(e,t=document)=>[...t.querySelectorAll(e)],d=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),$=e=>String(e).padStart(2,"0"),K=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,ke={overview:"Overview",work:"Selected work",thesauros:"Thesauros",monolit:"Monolit",forensics:"Skadi",odyss3y:"Odyss3y",belwood:"Belwood",gotbit:"GotBit",research:"Research",play:"Free time",motion:"Motion",tools:"How I work"},N=["thesauros","monolit","forensics","belwood","odyss3y","gotbit"],u={};function ft(e){Object.assign(u,e,{item:Object.fromEntries(e.items.map(t=>[t.id,t])),org:Object.fromEntries(e.chapters.map(t=>[t.id,t]))})}var _=e=>e?.status==="ask"?'<span class="draft" title="Pending review">Draft</span>':"",gt={out:"M5 19 19 5M5 5h14v14",next:"M3 12h17M13 5l7 7-7 7",prev:"M21 12H4M11 5l-7 7 7 7",down:"M12 3v17M5 13l7 7 7-7",close:"M5 5l14 14M19 5 5 19",expand:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",play:"M7 4v16l13-8Z",zoom:"M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0ZM16.7 16.7 22 22M6.5 10.5h8m-4-4v8",minus:"M5 12h14",plus:"M5 12h14M12 5v14",copy:"M9 9h11v12H9zM5 16H3V3h11v2",link:"M8 16l8-8M8 8l2-2 2-2a6 6 0 1 1 8 8l-4 4M16 16l-2 2-2 2a6 6 0 1 1-8-8l4-4"},p=(e="out")=>`<svg class="icon i-${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${gt[e]}"/></svg>`,T=(e,t="",a=!1,o="")=>`<img class="${o}" src="${d(e)}" alt="${d(t)}" loading="${a?"eager":"lazy"}" decoding="async">`,A=(e,t="")=>`<div class="group-head"><h2>${e}</h2>${t}</div>`,S=(e,t=u.item[e].chapter)=>`data-open="${e}" href="?open=${e}#/${t}"`,O=(e,t,a)=>`<a class="inline-link" ${S(e,a)}>${d(t||u.item[e].title)}${_(u.item[e])}${p("next")}</a>`,vt=(e="Work",t="work")=>`<a class="crumb" href="#/${t}">${p("prev")}${e}</a>`,V=e=>`<a class="end-link" href="#/${e}"><small class="kicker">Up next</small><span>${ke[e]}</span>${p("next")}</a>`,wt=e=>`<figure class="cover ${e}">
  ${T("covers/"+(e==="thesauros"?"thesauros.webp":"monolit.jpg"),"",!0,"scene")}
  ${T("covers/"+(e==="thesauros"?"thesauros-logo-white.svg":"monolit-white.svg"),"",!0,"logo")}
</figure>`;function ce(e,t){return`<div class="index-list">${e.map(a=>{const o=u.item[a];return`<a ${S(a,t)} class="index-item move-up"><span class="stamp">${d(o.date)}</span><strong>${d(o.title)}${_(o)}</strong>${p()}</a>`}).join("")}</div>`}function de(e){const t=u.item[e];if(!t)return[];const a=[...t.gallery||[]],o=new Set(a.map(n=>n.src));return[t.thumb,t.thumb2].forEach((n,s)=>{n&&!o.has(n)&&(a.push({src:n,caption:t.imageLabels?.[s]||t.title}),o.add(n))}),a}function Z(e,t,a,o="",n="",s=!1){const r=de(e)[t];if(!r)return"";const i=n||r.caption;return`<a class="shot ${o}" href="?image=${e}.${t}#/${a}" data-image="${e}.${t}" aria-label="Enlarge ${d(i)}">
    ${T(r.src,i,s)}<i>${p("expand")}</i>
  </a>`}function Ne(e,t){const a=E("[role=tab]",e),o=E("[role=tabpanel]",e);function n(s,r=!1){a.forEach((i,c)=>{i.setAttribute("aria-selected",String(s===c)),i.tabIndex=s===c?0:-1,o[c].hidden=c!==s}),r&&a[s].focus({preventScroll:!0}),t&&t(s)}return a.forEach((s,r)=>{s.onclick=()=>n(r),s.onkeydown=i=>{const c=a.length,f={ArrowLeft:(r+c-1)%c,ArrowRight:(r+1)%c,Home:0,End:c-1}[i.key];typeof f=="number"&&(i.preventDefault(),n(f,!0))}}),n}var H=544,q=456,L=8,b=H/L,xe=q/L,He=new Path2D("M95 32 Q99 23 115 18 L111 17 141 12 135 10 157 10 160 6 172 9 170 6 180 7 180 4 191 8 196 6 205 9 201 5 Q216 8 227 24 L226 18 235 31 239 29 236 34 244 38 241 39 Q253 54 248 87 L246 94 236 109 Q222 133 237 160 L247 174 Q259 172 269 187 L300 210 300 300 111 300 Q117 249 141 226 L161 211 171 195 Q177 192 168 183 L164 169 Q135 175 129 166 Q126 164 129 156 L127 152 123 149 124 145 Q120 139 121 136 L121 133 Q108 132 111 124 L119 103 110 89 Q117 79 120 54 Q98 45 95 32Z");function qe(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}var he=e=>Math.max(0,Math.min(1,e));function bt(e,t){e.width=H*2.5,e.height=q*2.5;const o=e.getContext("2d");o.scale(2.5,2.5);const n=document.createElement("canvas");n.width=n.height=300;const s=n.getContext("2d",{willReadFrequently:!0});s.clip(He),s.drawImage(t,0,0,300,300);const r=s.getImageData(0,0,300,300).data,i=qe(731),c="#151615",f=2.26,v=1.53;o.fillStyle=c,o.beginPath();const w=[];for(let y=0;y*f<q;y++)for(let x=0;x*f<H;x++){const M=(x+y%2*.5)*f,P=y*f,R=Math.floor((M+16)/v),G=Math.floor((P-6)/v);if(R<0||R>299||G<0||G>299)continue;const F=4*(G*300+R);if(r[F+3]<108)continue;const ie=he((P-305)/142)**2+he((M-311)/125)**1.85;if(i()<ie){i()<.026&&ie<1.12&&w.push([M,P,i()]);continue}const $e=he((230-r[F])/223),Q=f*(.068+.537*$e**1.19)*(1-i()*.047);o.moveTo(M+Q,P),o.arc(M,P,Q,0,2*Math.PI)}o.fill();for(const[y,x,M]of w){o.globalAlpha=.12+.68*M;const P=2+Math.floor(M*4);o.fillRect(Math.floor(y/L)*L,Math.floor(x/L)*L,P,P)}o.globalAlpha=1}var yt=[[".X.","..X","XXX"],[".XX","XX.",".X."],[".X.....","...X...","XX..XXX"],["X.XX","XXX.",".X.."],[".X..X","X....","X...X","XXXX."],[".X.","..X","XXX"],[".XX.","X..X",".XX."]];function $t(e,t){const a=e.querySelector(".field"),o=a.querySelector(".portrait"),n=a.querySelector(".life"),s=new Image;s.onload=()=>{try{bt(o,s),o.classList.add("printed")}catch{s.className="portrait-fallback",o.replaceWith(s)}},s.alt="Pavel Litovchenko",s.src=t,n.width=H*2,n.height=q*2;const r=n.getContext("2d");r.scale(2,2);const i=xe*b;let c=new Uint8Array(i),f=new Uint8Array(i);const v=new Uint8Array(i),w=new Float32Array(i),y=new Float32Array(i),x=qe(1970),M=matchMedia("(prefers-reduced-motion: reduce)"),P=new URLSearchParams(location.search).has("still"),R=()=>!P&&!M.matches;let G=!1,F=null,ie=0,$e=0;function Q(m,h,I,C=!1){yt[m].forEach((je,fa)=>{for(let le=0;le<je.length;le++){const Re=h+(C?je.length-1-le:le),Fe=I+fa;if(Re<=0||Fe<=0||Re>=b-1||Fe>=xe-1||je[le]!=="X")continue;const Be=Fe*b+Re;c[Be]=1,v[Be]=0,w[Be]=1}})}for(let m=0;m<i;m++){const h=(m%b+.5)*L,I=(Math.floor(m/b)+.5)*L,C=r.isPointInPath(He,(h+16)/1.53*2,(I-6)/1.53*2);y[m]=(C&&I<285&&h<340?0:1)*he(Math.min(h,H-h,I,q-I)/30)*(.48+.5*x())}[[0,5,14],[1,11,6],[1,9,25],[3,15,37],[0,2,34],[0,43,3],[2,50,12],[0,59,9],[3,48,20],[1,58,27],[6,53,33],[0,56,41],[4,43,46],[1,29,49],[6,9,46],[5,18,51]].forEach(([m,h,I],C)=>Q(m,h,I,C%2));function ma(){let m=0;for(let h=b+1;h<i-b-1;h++){if(h%b===0||h%b===b-1)continue;const I=c[h-b-1]+c[h-b]+c[h-b+1]+c[h-1]+c[h+1]+c[h+b-1]+c[h+b]+c[h+b+1],C=+(I===3||I===2&&c[h]===1);f[h]=C,C?(c[h]||(m+=y[h]),v[h]=Math.min(60,v[h]+1),w[h]=Math.max(.22,1-.08*v[h])):(w[h]*=.27,v[h]=0)}if([c,f]=[f,c],ie++,ie%9===0&&m<19){const h=x()<.48;Q(x()<.68?0:1,h?2:b-6,3+Math.floor(39*x()),!h)}}function Xe(){r.clearRect(0,0,H,q),r.fillStyle="#151615";for(let m=0;m<i;m++){const h=y[m]*w[m];h<.03||(r.globalAlpha=h,r.fillRect(m%b*L,Math.floor(m/b)*L,6.65,6.65))}}function B(){clearInterval(F),F=null,R()&&G&&!document.hidden&&!document.querySelector("dialog[open]")&&(F=setInterval(()=>{ma(),Xe()},185))}const pt=new IntersectionObserver(([m])=>{G=m.isIntersecting,B()});pt.observe(a);const ut=new MutationObserver(B);document.querySelectorAll("dialog").forEach(m=>ut.observe(m,{attributes:!0,attributeFilter:["open"]}));function mt(m){const h=n.getBoundingClientRect(),I=Math.floor((m.clientX-h.left)/h.width*b),C=Math.floor((m.clientY-h.top)/h.height*xe);Q(m.type==="pointerdown"?2:0,I-1,C-1,I>b/2),Xe(),$e=m.timeStamp}return n.onpointermove=m=>{R()&&m.pointerType==="mouse"&&m.timeStamp-$e>135&&mt(m)},n.onpointerdown=m=>{R()&&mt(m)},M.addEventListener("change",B),document.addEventListener("visibilitychange",B),Xe(),B(),()=>{pt.disconnect(),ut.disconnect(),clearInterval(F),document.removeEventListener("visibilitychange",B),M.removeEventListener("change",B)}}var kt={thesauros:{headline:"Stablecoin yield for wallets and neobanks",copy:"Partners can offer interest on USDC inside their own apps. I led the move to multichain lending and designed the new rebalancing algorithm."},monolit:{headline:"Crypto market data for AI agents",copy:"I co-founded Monolit and led the team behind Ask for analysts and Ward for risk teams. We reached 3,000 registered users and closed five B2B deals."}},xt=[["forensics","Lead Researcher","I led a team that traced groups of wallets back to a single operator and turned public bounties into paid audits."],["belwood","Project Manager","I led European launch marketing for Jasmy and worked with New York jeweller Alex Moss to open a store in Japan."],["odyss3y","Programme Director","I built and ran a six-week accelerator, selecting nine teams from more than 200 applicants."],["gotbit"]],Mt=[["research","Research","On-chain investigations and university research.","covers/research.webp"],["motion","Motion","Short films, product walkthroughs and loops.","motion/mono.webp"],["play","Free time","Hackathons, side projects and a few games.","covers/okxy.svg"]];function Ue(e){const t=kt[e],a=u.org[e];return`<a class="showpiece" href="#/${e}">
    ${wt(e)}
    <div class="position"><div><b>${a.org}</b><span class="stamp">${a.role} · ${e==="thesauros"?"2026–now":"2025–26"}</span></div>${p()}</div>
    <h3>${t.headline}</h3>
    <p>${t.copy}</p>
  </a>`}function It(){return`<section class="intro">
    <div class="headline">
      <h1>I build <span>financial products.</span></h1>
      <p class="dek">${d(u.person.subline)}</p>
    </div>
    <figure class="field">
      <canvas class="portrait" role="img" aria-label="Pavel Litovchenko in halftone"></canvas>
      <canvas class="life" aria-hidden="true"></canvas>
    </figure>
  </section>
  <section id="work" tabindex="-1">
    ${A("Selected work",'<span class="kicker">2025 – present</span>')}
    <div class="pair">${Ue("thesauros")}${Ue("monolit")}</div>
  </section>
  <section class="more-work career">
    ${A("Earlier roles",'<span class="kicker">2021 – 2025</span>')}
    ${xt.map(([e,t=u.org[e].role,a=u.org[e].blurb])=>`<a class="career-row move-up" href="#/${e}">
      <span class="label">${u.org[e].org}</span>
      <div class="details"><b>${t}</b><span class="stamp">${u.org[e].period}</span></div>
      <p>${a}</p>${p()}
    </a>`).join("")}
    <section class="education">
      <h2>Education</h2>
      <span class="stamp">2018 – 2024</span>
      <div><b>Bauman Moscow State Technical University</b><p>M.Sc. in Applied Mathematics and Computer Science</p><a class="word-link" data-open="re-thesis" href="?open=re-thesis#/">Bachelor’s thesis on crypto portfolio optimisation ${p()}</a></div>
      <span class="stamp">2018</span>
      <div><b>KEO Lyceum</b><p>Private school in Rostov-on-Don. Graduated with a gold medal. Prizewinner in the Rosatom Physics and Zvezda Natural Sciences Olympiads.</p></div>
    </section>
  </section>
  <section class="extras">
    ${A("Beyond work",`<a href="#/tools">How I work ${p("next")}</a>`)}
    <div class="shelf">${Mt.map(([e,t,a,o])=>`<a class="shelf-link move-up" href="#/${e}"><div class="visual">${T(o)}</div><h3>${t} ${p()}</h3><p>${a}</p></a>`).join("")}</div>
  </section>`}function At(){const[e,t,a,o]=u.person.contacts,n=(s,r)=>`<a href="${d(s.href)}" target="_blank" rel="noopener noreferrer">${r}</a>`;return`<a class="mail move-up" href="${d(e.href)}">${d(e.label)} ${p()}</a>
  <nav aria-label="Contact links">${n(a,"LinkedIn")}${n(o,"Telegram")}${n(t,"X")}<a href="${u.person.cv}" download="Pavel_Litovchenko_CV_Dubai.pdf">CV (PDF) ↓</a></nav>`}var D="Thesauros",W="Monolit",ze="Odyss3y",U=[{id:"thesauros-earn",brand:D,title:"Earn in your app",kind:"Product film",sec:26,format:"4:5",item:"th-app",about:"A user adds USDC, checks the updated balance and sees the lending markets behind it. The entire journey stays inside the wallet."},{id:"mono",brand:W,title:"Meet Mono",kind:"Ask Monolit",sec:20,format:"4:5",item:"mo-ask",about:"Which chains hold the most stablecoins? Mono pulls up a saved answer from 13 November 2026 and compares the top three."},{id:"withdrawal",brand:D,title:"Withdrawal updates",kind:"Wallet prototype",sec:22,format:"4:5",item:"th-spec",about:"A customer requests 5,000 USDC. When the estimate slips by 45 minutes, the wallet sends the new arrival time to their lock screen."},{id:"ward",brand:W,title:"58 minutes",kind:"Ward case replay",sec:26,format:"4:5",item:"mo-binance",also:["mo-ward"],about:"Two transfers left Binance 24 seconds apart. The film traces what happened, then rewinds to show how a team could respond in Ward."},{id:"ledger",brand:D,title:"The ledger",kind:"Partner accounting",sec:18,format:"4:5",item:"th-app",about:"A receipt printer adds up three customer balances. The total must match all 10,000 shares held in a single position on Base."},{id:"integration",brand:D,title:"One integration",kind:"Homepage animation",sec:24,format:"2:1",item:"th-site",source:"th-site",about:"One connection between a wallet and the lending markets behind Thesauros. Made for the homepage."},{id:"ask-film",brand:W,title:"A question for Ask",kind:"Product demo",sec:55.5,item:"mo-ask",about:"A screen recording of Ask working through a market question, drawing the chart and returning its findings in the same conversation."},{id:"monolit-mcp-guide",brand:W,title:"Connect to Monolit",kind:"Setup guide",sec:18,item:"mo-developers",about:"A short guide to giving an AI client access to Monolit’s data through the Model Context Protocol."},{id:"pool-film",brand:W,title:"Questions from the feed",kind:"Type study",sec:36.6,format:"1:1",item:"mo-ask-people",about:"Market questions and the tables used to answer them, set in type on a square canvas."},{id:"tribes",brand:"Tribe Wars",title:"Eight tribes, one island",kind:"Game trailer",sec:20.63,item:"pl-games",source:"pl-games",about:"Build a village, gather a crowd and take the island. Gameplay footage from the Roblox test."},{id:"demo",brand:ze,title:"Demo Day",kind:"Pitch decks",sec:3.24,item:"od-demoday",source:"od-demoday",loop:!0,about:"A fast pass through the shared presentation format I used for nine teams on Demo Day."},{id:"lecture",brand:ze,title:"Fifteen lectures",kind:"Curriculum",sec:5.25,item:"od-curriculum",source:"od-curriculum",loop:!0,about:"A selection of teaching materials from the six-week accelerator, from the first session to fundraising."},{id:"betsiboka",brand:"TPIF",title:"Betsiboka",kind:"Homepage loop",sec:24,item:"pl-tpif",loop:!0,about:"The camera follows the estuary in Madagascar and returns along a second path. The image comes from NASA’s Crew Earth Observations programme."},{id:"okavango",brand:"TPIF",title:"Okavango",kind:"Landscape study",sec:10.04,item:"pl-tpif",about:"A slow push into the Okavango Delta in Botswana for a chapter on sources of income. The original photograph was taken aboard the International Space Station."},{id:"yukon",brand:"TPIF",title:"Yukon Delta",kind:"Landscape loop",sec:10.04,item:"pl-tpif",loop:!0,about:"An early motion study for a fund website, based on a Landsat photograph of Alaska’s Yukon Delta by NASA Earth Observatory."},{id:"reflections",brand:D,title:"Reflections",kind:"Background loop",sec:8.92,item:"th-site",loop:!0,about:"Blue reflections move across the surface of water. A background study for the Thesauros homepage."}],Ye={signal:"mono",refraction:"withdrawal",balance:"ledger"},Me=e=>U.find(t=>t.id===(Object.hasOwn(Ye,e)?Ye[e]:e)),Tt=e=>e.source?u.item[e.source].video.src:"motion/"+e.id+".mp4",Ie=e=>"motion/"+e.id+".webp",pe=e=>"0:"+$(Math.round(e.sec)),Je=["All",D,W,"Other"],Ae=e=>U.filter(t=>e===D||e===W?t.brand===e:e==="Other"?t.brand!==D&&t.brand!==W:!0);function z(e,t="motion",a="card",o=!1){const n=Me(e),s=_(u.item[n.item]);return`<a class="movie ${a} movie-${e}" data-play="${e}" href="?watch=${e}#/${t}">
    <span class="reel">
      ${T(Ie(n),"",o)}
      <span class="play-icon">${p("play")}<span class="sr">Play</span></span>
      <span class="length">${pe(n)}</span>
    </span>
    <span class="credit">
      <strong>${d(n.title)}${s}</strong>
      <span class="byline">${a==="card"&&t==="motion"?n.brand:a==="small"?n.brand+" · "+pe(n):n.kind}</span>
    </span>
  </a>`}function Ge(e,t,a){return`<section class="motion-block page-block">
    ${A(e+" in motion",`<a href="#/motion">All films ${p("next")}</a>`)}
    <div class="cluster">${a.map(o=>z(o,t)).join("")}</div>
  </section>`}function Qe(e){const t=Ae(e),a=t.filter(n=>U.indexOf(n)<5),o=t.filter(n=>!a.includes(n));return`<span class="sr" role="status">${t.length} films</span>
    ${a.length?`<section class="billboard ${e==="All"?"all":"filtered"}" aria-label="Featured films">
      ${a.map(n=>z(n.id,"motion","card",!0)).join("")}
    </section>`:""}
    <section class="library ${a.length?"page-block":""}">
      ${A(a.length?"From the collection":"More work",`<span class="kicker">${o.length} films</span>`)}
      <div class="library-list">${o.map(n=>z(n.id,"motion","small")).join("")}</div>
    </section>`}function St(){const e=Je.includes(history.state?.filter)?history.state.filter:"All";return`<header class="motion-head">
    <h1>Motion</h1>
    <div class="filters" role="group" aria-label="Filter films">
      ${Je.map(t=>`<button type="button" aria-pressed="${t===e}" data-filter="${t}">${t}<sup>${Ae(t).length}</sup></button>`).join("")}
    </div>
  </header>
  <div id="film-grid">${Qe(e)}</div>
  ${V("play")}`}function Lt(){const e=E("[data-filter]");e.forEach(t=>t.onclick=()=>{if(t.getAttribute("aria-pressed")==="true")return;const a=t.dataset.filter;history.replaceState({...history.state,filter:a},"",location.href),e.forEach(o=>o.setAttribute("aria-pressed",String(o===t))),l("#film-grid").innerHTML=Qe(a)})}var Ke=(e,t)=>`<a class="word-link" ${S(e)}>${t}</a>`,Pt={thesauros:{film:"withdrawal",intro:"Thesauros lets wallets and neobanks offer customers a return on USDC. We lend their deposits across markets on multiple blockchains.",detail:()=>`I report to the CEO and lead the development team. In my first month I redesigned the ${Ke("th-site","website")} and shipped a new ${Ke("th-workspace","client workspace")}. Then I set out to change how the product earned its yield.`},monolit:{film:"mono",intro:"I co-founded Monolit in 2025 to give AI agents the data they need to investigate crypto markets, down to the individual trade.",detail:()=>"I set the company’s strategy, led our five-person team and worked with customers and investors. My first decision was to build our own data infrastructure. It became the foundation for Ask, our API and Ward."},forensics:{intro:"I led a team looking for people who used many wallets to collect rewards intended for different users.",detail:"We flagged over 56,000 addresses across our reports. We started in public bounties, won paid work and continued the research at Monolit from 2025.",image:["fo-perp-audit",0,"Report excerpt showing a common source of funding for seven wallets"]},odyss3y:{intro:"I built and ran a six-week accelerator at GotBit. We chose nine teams from over 200 applicants.",detail:"I recruited mentors, set the curriculum and ran two demo days. After the cohort ended in May I kept making investor introductions through November.",image:["od-program",1,"The launch of the first Odyss3y cohort"]},belwood:{intro:"I managed two international launches from Tokyo. I led European launch marketing for Jasmy and worked with Alex Moss to bring a New York jewellery brand to Japan."},gotbit:{intro:"I led GotBit’s consulting practice, advising founders on token economics and go-to-market strategy.",detail:"I worked directly with founders to decide who should receive tokens, when they could use them and how the product would reach its first users."}},_e={thesauros:[["Strategy","Product requirements · Oct 2026","A wallet integrates once",["I chose to replace five separate vaults with a multichain lending product. A wallet could integrate Earn once. We could then move deposits to a better market without asking the partner to rebuild its app.","I mapped the people involved, from the wallet holder to the bank’s finance team. I wrote 231 requirements covering custody, withdrawals and reconciliation."],"th-spec",2,"Inside the PRD"],["Wallets","Self-custody · Product and support","What if a withdrawal is late?",["The customer holds the keys. The wallet team still gets the support call. I mapped the journey from signing a withdrawal to seeing the money arrive.","I specified the states in between, including what happens if a batch is delayed. The wallet shows a revised arrival time and sends the update to the lock screen."],"th-spec",3,"See the wallet prototype"],["Neobanks","Pooled deposits · Finance","One position, thousands of accounts",["For a neobank, one on-chain position can represent thousands of customers. Its finance team has to prove that its books match the shares it holds.","I designed a daily reconciliation view. It shows the first difference, the records behind it and who needs to resolve it."],"th-spec",2,"Explore the partner console"],["Build","Delivery · Nov – Dec 2026","A release plan for engineering",["For every requirement I wrote down what was live, what needed to change and how we would accept the work. I named an owner and set a deadline.","Once the CEO signed off on the interface, I translated it into a 38-page engineering spec and sequenced the work across three releases."],"th-spec",0,"See the product documents"]],monolit:[["Data","The founding idea · Jul 2025","One trader or fifteen?",["Suppose fifteen wallets sell the same token. Counting trades is easy. Working out whether one person made them all means tracing who funded the wallets and where the money went.","My trading desk spent days piecing together records like these. I expected agents to face the same problem. We built our own blockchain indexes and put trades from 16 exchanges into a common format."],"mo-deck-investor",3,"The case I made to investors"],["Ask","Nov 2025 – May 2026","An answer an analyst could defend",["Our first web app let an analyst watch the agent write and run queries against our data. I designed the result as a report with sources, tables and charts.","I wanted a report to be useful to the whole desk. With one link, a colleague could check the evidence and pick up the investigation where the analyst left off."],"mo-ask",2,"See how Ask evolved"],["MCP","2026 · Developers","Bring the data to other agents",["People were already doing research in their own AI tools. I wanted them to have the same access to our data there.","We opened an API and a Model Context Protocol server. I designed the setup flow and made one credit balance work across the terminal and the API."],"mo-developers",0,"Open the integration guide"],["Ward","Nov 2026 · Institutions","From an alert to a decision",["A risk team needs to decide whether to intervene while funds are moving. I turned the same data into a workspace for following a transfer across chains, reviewing evidence and agreeing on a response.","I tested six prototypes against real incidents. We shipped Ward by invitation in two weeks."],"mo-ward",4,"See the prototypes and release"],["Demo Day","17 Nov 2026 · Singapore","Five minutes to show Ward",["We used our existing infrastructure to build the first XRP Ledger demo in two days. It helped us earn a place in the XRPL × Tenity accelerator.","I wrote and presented the Demo Day pitch. I replayed an incident and then used Ward to trace a real case on the XRP Ledger."],"mo-sfiip",3,"Open the presentation"]],forensics:[["Bounties","2023 – 24","A table anyone could check","We placed first in the Connext hunt. For LayerZero we filed two reports covering 44,242 addresses in two days. The group shown here held 25 wallets, all created within three days and most active on the same date.","fo-sybil",2,"See the LayerZero reports"],["Method","2024 – 25","Similar is a starting point","Ordinary users can look alike. We compared groups within tolerances and looked for independent evidence in how they were funded, what they did and where they sent money.","fo-method",1,"See the evidence standard"],["Resolv","May 2025","What would a farm actually earn?","In our first paid audit, the 11,882 addresses we flagged accounted for almost a quarter of participants. Together they held less than 2% of the points. That changed how we reported the risk.","fo-resolv",2,"Read the Resolv findings"],["Review","Aug 2026 · Monolit","Drop the doubtful cases","I added independent scoring on a later audit of 44,632 wallets. The reviewers discarded 50 of the 168 clusters that reached them. For the rest, the report showed the evidence behind every recommendation.","fo-perp-audit",2,"Examine the audit"]],odyss3y:[["Selection","Feb – Apr 2023","Who was ready for six weeks?","I wanted a team that could show investors a working product. A gap in marketing was fine. We had set aside four of the fifteen lectures for exactly that. Movement and Kinetex were among the nine teams selected.","od-program",0,"Read the selection brief"],["Programme","10 Apr – 19 May","A week at a time","Community came first. We worked through marketing, product, legal work and token economics before the investor sessions. People running protocols and funds taught the lectures. Founders tried the ideas between sessions.","od-curriculum",0,"See the teaching materials"],["Demo Day","10 and 19 May","Nine pitches, one deck","The roulette wheel decided who went first. A shared layout gave the audience a way to compare all nine pitches. After a rehearsal midway through the programme, the final call drew more than 150 people.","od-demoday",0,"See the pitch deck"],["Follow-up","Jun – Nov 2023","After the final call","I kept making introductions for the teams. I had advised Movement on its planned migration and followed its progress after the programme. Its founders announced two rounds over the next year.","od-movement",0,"Read the follow-up"]]};function Ct(e){const t=u.org[e],a=Pt[e],o=a.film?z(a.film,e,"opener",!0):a.image?Z(...a.image.slice(0,2),e,"lead-art",a.image[2],!0):"";return`<header class="story-head ${o?"":"text-only"}">
    ${vt("All work")}
    <div class="opening"><div class="story-copy">
      <h1>${t.org}</h1>
      <p class="role"><b>${t.role}</b><span class="stamp">${t.period}</span></p>
      <p class="intro-text">${a.intro}</p>
      ${a.detail?`<p class="support">${typeof a.detail=="function"?a.detail():a.detail}</p>`:""}
    </div>${o}</div>
    ${e==="monolit"?Et():""}
  </header>`}function ue(e,t){const a=_e[e],o=Object.hasOwn(a,history.state?.stage)?history.state.stage:0;return`<section class="page-block evolution">
    ${A(t,`<span class="stamp" id="stage-number">${$(o+1)} / ${$(a.length)}</span>`)}
    <div class="steps" role="tablist" aria-label="${t}">
      ${a.map(([n],s)=>`<button role="tab" type="button" id="stage-${s}" aria-controls="panel-${s}" aria-selected="${s===o}" tabindex="${s===o?0:-1}"><span class="stamp">${$(s+1)}</span>${n}</button>`).join("")}
    </div>
    ${a.map(([,n,s,r,i,c,f],v)=>`<div role="tabpanel" class="step-panel" id="panel-${v}" aria-labelledby="stage-${v}" ${o===v?"":"hidden"}>
      <div class="step-copy"><span class="stamp">${n}</span><h3>${s}</h3>
        ${[r].flat().map(w=>`<p>${w}</p>`).join("")}${O(i,f)}
      </div>
      ${e==="thesauros"&&v===0?Z("th-app",2,e,"stage-shot","Multichain Earn running in the app",!0):Z(i,c,e,"stage-shot",s,v===o)}
    </div>`).join("")}
  </section>`}var Y=(e,t,a)=>`<section class="page-block">${A(e,a)}${t}</section>`;function Et(){return`<div class="traction">
    <a ${S("mo-customers")}><strong>3,000</strong><span>Registered users</span>${p()}</a>
    <a ${S("mo-customers")}><strong>5</strong><span>B2B deals</span>${p()}</a>
    <a ${S("mo-sfiip")}><strong>XRPL × Tenity</strong><span>Accelerator &amp; Singapore Demo Day</span>${p()}</a>
  </div>`}var Te=[[10,522,424],[50,446,392],[100,398,375]];function Ve(e){const[t,a,o]=Te[e];return`<span class="sr">$${t} million initial deposit.</span>
  ${[["Thesauros",a],["Aave V3",o]].map(([n,s])=>`<div class="result-row">
    <strong><span>${n}</span>${(s/100).toFixed(2)}%</strong>
    <div><i style="width:${s/6}%"></i></div></div>`).join("")}
  <div class="result-gap"><span>Difference</span><b>+${a-o} basis points</b></div>`}function Ot(){const e=Dt();return Y("The rebalancing algorithm",`<div class="paired-story">
    <article class="text-col">
      <h3>A reason to choose us over Aave</h3>
      <p>When I joined, the product yielded about 3.5% a year. A wallet could earn more by lending directly on Aave. We had to beat that return after fees.</p>
      <p>I designed a new algorithm that accounts for how a deposit changes the rate, limits exposure to any one market and decides when to exit.</p>
      <p>In my two-year backtest on $10 million, it earned <b>5.22% a year after fees</b> against <b>4.24%</b> on Aave. It stayed ahead at every size I tested.</p>
      ${O("th-research","Where the extra return came from")}
    </article>
    <figure class="benchmark">
      <figcaption>Net annual yield <span class="stamp">Backtest · Oct 2024 – Oct 2026</span></figcaption>
      <div class="size-switch" role="group" aria-label="Initial deposit">
        <span>Deposit</span>${Te.map(([t],a)=>`<button type="button" aria-pressed="${a===e}" data-trial="${a}">$${t}M</button>`).join("")}
      </div>
      <div class="bar-results" aria-live="polite" aria-atomic="true">${Ve(e)}</div>
    </figure>
  </div>`)}function Dt(){return Object.hasOwn(Te,history.state?.trial)?history.state.trial:0}function Wt(){return Y("Product and markets",`<div class="pair decisions-pair">
    <article class="text-col">
      <h3>Shipping multichain Earn</h3>
      <p>I designed and coded the front end so customers could deposit USDC, track pending withdrawals and move balances from the five previous vaults. Our engineers built the contracts and the allocation engine.</p>
      ${O("th-app","See the released app")}
    </article>
    <article class="text-col">
      <h3>Expanding the mandate</h3>
      <p>I researched dollar savings in Latin America and evaluated 28 strategies beyond our core product. I recommended new USDC markets on Morpho and Fluid, and a separate mandate for market making so partners could choose that risk explicitly.</p>
      ${O("th-markets","Read the market recommendations")}
    </article>
  </div>`)}function Xt(){return Y("Documentation and monitoring",`<div class="paired-story">
    <article class="text-col">
      <h3>A single source of truth</h3>
      <p>I brought the PRD, integration guides, API reference and live monitoring together. I mapped 39 components so the team could see what was running, what was planned and what a new partner would need.</p>
      <p>When a partner asks where a deposit went, the team can trace it in the Transparency view I built, check the contract and see how the return compares with the market.</p>
      ${O("th-docs","Explore the documentation")}
    </article>
    ${Z("th-docs",0,"thesauros","stage-shot","The architecture guide in Thesauros Docs")}
  </div>`,O("th-digest","Daily research"))}function jt(){return Y("Investigations with Monolit",`<div class="reports">${[["mo-gold","Fifteen wallets, one address","Fourteen of the 15 wallets sold $GOLD in the same second. All 15 sent the proceeds to one address."],["mo-listings","Trading ahead of 32 listings","We checked 14,533 wallets and found four leads beyond the three in the court filings."],["mo-events","Three rallies, two markets","We matched 5.2 million transfers on Solana with trading activity on Hyperliquid."],["mo-ledger","Seven weeks of preparation","We found 39 earlier transactions with the same pattern as an $84.8 million drain."],["mo-binance","The Binance outflows","We followed the funds across ten chains and had a working map within an hour."]].map(([t,a,o])=>`<a class="report move-up" ${S(t)}>
    <span class="stamp">${d(u.item[t].date)}</span><strong>${a}</strong><p>${o}</p>${p()}
  </a>`).join("")}</div>`,`<a class="report-source" href="https://x.com/ask_monolit" target="_blank" rel="noopener noreferrer">@ask_monolit ${p()}</a>`)}function Rt(){return`<div class="pair launches">
    ${[["be-jasmy","jasmy.jpg","Jasmy","Japan to Europe","I managed European marketing and exchange listings for Jasmy, including work with MEXC. My challenge was to explain the company’s personal data platform to people who first encountered it through the token, JasmyCoin."],["be-store","alex-moss.svg","Alex Moss New York","New York to Japan","I coordinated the local side of a store opening in Japan with Alex Moss, a New York jeweller known for custom pieces. The shop gave customers in Japan a place to see the work in person."]].map(([e,t,a,o,n])=>`<a class="launch move-up" ${S(e)}>
      <div class="launch-brand">${T("covers/"+t,a,!0)}</div>
      <h2>${o} ${p()}</h2><p>${n}</p>
    </a>`).join("")}
  </div>`}function Ft(){return`<div class="short-notes">${[["go-clients","Token allocation and vesting","I translated the allocation and vesting schedules we agreed with founders into engineering requirements, then checked that the code followed those rules."],["od-program","From clients to a cohort","The same questions kept coming up in client meetings. I built GotBit’s Odyss3y accelerator around them so founders could work through those decisions together."]].map(([t,a,o],n)=>`<article>
    <span class="stamp">${$(n+1)}</span><h2>${n===1?a:`<a class="note-link move-up" ${S(t)}>${a} ${p()}</a>`}</h2><p>${o}</p>
    ${n===1?`<a class="inline-link" href="#/odyss3y">Go to Odyss3y ${p("next")}</a>`:""}
  </article>`).join("")}</div>`}var Ze={thesauros:()=>ue("thesauros","The multichain strategy")+Ot()+Wt()+Xt()+Ge("Thesauros","thesauros",["thesauros-earn","ledger","integration"]),monolit:()=>ue("monolit","Building the platform")+jt()+Ge("Monolit","monolit",["ask-film","monolit-mcp-guide","ward"])+Y("Product notes",ce(["mo-first-app","mo-brand","mo-ask-people","mo-xrpl-oct","mo-guard"])),forensics:()=>ue("forensics","From bounties to paid audits"),belwood:Rt,odyss3y:()=>ue("odyss3y","The first cohort")+Y("From the decks",`<div class="pair">${z("lecture","odyss3y")}${z("demo","odyss3y")}</div>`)};function Bt(e){const t=N[N.indexOf(e)+1]||"research";return Ct(e)+(Ze[e]?Ze[e]():Ft())+V(t)}function Nt(e,t){if(e==="thesauros"){const o=E("[data-trial]",t);o.forEach((n,s)=>n.onclick=()=>{n.getAttribute("aria-pressed")!=="true"&&(o.forEach((r,i)=>r.setAttribute("aria-pressed",String(i===s))),l(".bar-results",t).innerHTML=Ve(s),history.replaceState({...history.state,trial:s},"",location.href))})}const a=l(".evolution",t);a&&Ne(a,o=>{l("#stage-number").textContent=$(o+1)+" / "+$(_e[e].length),history.replaceState({...history.state,stage:o},"",location.href)})}var me=[[3,"Deadline","The market asked whether Strategy would sell any bitcoin by 11:59 pm Eastern on 31 May. The deadline passed without public confirmation."],[12,"Filing","Strategy reported selling 32 bitcoin in the week ending 31 May. The hourly price of Yes rose to 74¢."],[17,"Update","Polymarket clarified that a sale confirmed after the deadline would not count. The hourly average price of Yes fell below 1¢."]],fe=e=>20+e*20,ge=e=>215-2.42*e,et=e=>e.toFixed(e<1?2:1)+"¢",Ht=e=>e>=17?2:e>=12?1:0;function qt(){const e=u.item["mo-mstr"].hourlyCents,t="M"+e.map((a,o)=>fe(o)+" "+ge(a).toFixed(2)).join("L");return`<figure class="market-chart">
    <figcaption><strong>Polymarket · Yes price</strong><span class="stamp">1 Jun 2026 · UTC</span></figcaption>
    <div class="price-line"><b id="quote-value"></b><span id="quote-hour" class="stamp"></span></div>
    <div class="curve">
      <svg viewBox="0 0 500 248" aria-hidden="true">
        <defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#aa4419" stop-opacity=".21"/><stop offset="1" stop-color="#aa4419" stop-opacity="0"/></linearGradient></defs>
        ${[20,40,60,80].map(a=>`<path d="M20 ${ge(a)}h460" stroke="#cbc9c0" stroke-dasharray="3 5"/>`).join("")}
        <path d="${t}L480 215H20Z" fill="url(#wash)"/>
        <path d="M20 215h460" stroke="#939386" />
        <path d="${t}" fill="none" stroke="#b0461d" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
        ${me.map(([a])=>`<circle cx="${fe(a)}" cy="${ge(e[a])}" r="5" fill="#b0461d" stroke="#fff" stroke-width="1.5"/>`).join("")}
        <g id="pointer-hour"><path d="M0 10V215" stroke="#222" stroke-width="1.35" stroke-dasharray="5 4"/><circle r="7" stroke-width="3" stroke="#f8f7f3" fill="#20201f"/></g>
        ${[0,6,12,18,23].map(a=>`<text x="${fe(a)}" y="242" text-anchor="middle" fill="#57554f">${$(a)}h</text>`).join("")}
      </svg>
      <input type="range" min="0" max="23" value="12" step="1" aria-label="Hourly volume-weighted price of Yes, 1 June 2026" aria-describedby="price-note">
    </div>
    <div class="price-events" role="group" aria-label="Jump to an event">
      ${me.map(([a,o])=>`<button type="button" data-hour="${a}">${o}</button>`).join("")}
    </div>
    <p id="price-note" aria-live="polite"></p>
  </figure>`}function Ut(e){const t=l(".market-chart",e),a=l("input",t),o=E("[data-hour]",t),n=l("#pointer-hour",t),s=l("#price-note",t);function r(i){const c=u.item["mo-mstr"].hourlyCents[i],f=$(i)+":00 – "+$(i)+":59",v=Ht(i);a.value=i,a.setAttribute("aria-valuetext",f+" UTC, "+et(c)),l("#quote-value",t).textContent=et(c),l("#quote-hour",t).textContent=f+" · Hourly average",n.setAttribute("transform","translate("+fe(i)+",0)"),l("circle",n).setAttribute("cy",ge(c)),o.forEach((w,y)=>w.setAttribute("aria-pressed",String(y===v))),s.textContent!==me[v][2]&&(s.textContent=me[v][2])}a.oninput=()=>r(a.valueAsNumber),a.onpointermove=i=>{if(i.pointerType!=="mouse"||i.buttons)return;const c=l(".curve",t).getBoundingClientRect(),f=Math.round(((i.clientX-c.left)*500/c.width-20)/20);f!==a.valueAsNumber&&r(Math.min(23,Math.max(0,f)))},o.forEach(i=>i.onclick=()=>r(Number(i.dataset.hour))),r(12)}function tt(e,t,a){const o=u.item[e];return`<a class="piece move-up" ${S(e,"research")}>
    <div class="piece-image">${T(o.thumb)}</div>
    <div class="piece-copy"><p class="stamp">${d(o.date)}</p><h3>${t} ${p()}</h3>
      <p>${a}</p>
    </div>
  </a>`}function zt(){return`<header class="page-head"><h1>Research</h1></header>
   <div class="research-feature">
     <article class="paper-text">
       <p class="stamp">June 2026 · Prediction markets</p>
       <h2>They sold 32 bitcoin. Why did No win?</h2>
       <p class="intro-text">On 1 June, Strategy disclosed a sale of 32 bitcoin the previous week. A $210 million prediction market had asked whether the company would sell by 31 May. It settled as No.</p>
       <p class="reading-copy">I lined up the SEC filing, the trades and a clarification posted on-chain five hours later. The outcome hinged on when the sale became public.</p>
       ${O("mo-mstr","Read the investigation","research")}
     </article>
     ${qt()}
   </div>
   <section class="page-block">
    ${A("On-chain investigations",`<a href="#/monolit">Monolit ${p("next")}</a>`)}
    <div class="pair investigations-pair">
      ${tt("mo-ledger","Seven weeks of preparation","We looked back from an $84.8 million drain and found the same pattern in 39 earlier transactions.")}
      ${tt("re-bridge","A message to a dormant wallet","I traced a $3.55 million loss back to a public message about unclaimed funds five days earlier.")}
    </div>
    ${ce(["mo-listings","mo-gold","fo-resolv"],"research")}
   </section>
   <section class="page-block academic">
    ${A("University research")}
    <a class="thesis move-up" ${S("re-thesis")}>
      <div><p class="stamp">Bachelor’s thesis · Bauman MSTU · 2023</p><h3>${d(u.item["re-thesis"].title)}</h3></div>
      <p>I tested four ways to weight a crypto portfolio. Combining three methods gave the lowest volatility and a 77% higher Sharpe ratio than weighting by market capitalisation alone.</p>${p()}
    </a>
    ${ce(["re-architecture","re-passport"])}
   </section>
   ${V("play")}`}function at(e,t){const a=u.item[e];return`<a class="piece move-up" ${S(e)}>
    <div class="piece-image">${T(a.thumb,"",!0)}</div>
    <div class="piece-copy"><p class="stamp">${d(a.date)}</p>
      <h3>${d(a.title)} ${p()}</h3>
      <p>${t}</p>
    </div>
  </a>`}function Yt(){const e=u.item["pl-games"];return`<header class="page-head"><h1>Free time</h1></header>
   <section>
    ${A("Hackathons")}
    <div class="pair builds">
      ${at("pl-okx","I traced 24.8 million swaps on X Layer to the wallets behind them and built OKXY, a companion for the exchange.")}
      ${at("pl-bnbhack","I rebuilt a trading strategy after checking what each trade would cost. My second entry was a tool for spotting the same mistake.")}
    </div>
   </section>
   <section class="page-block game-carousel" aria-label="Game screenshots" aria-roledescription="carousel">
    ${A("I make games in my spare time",`<div class="slides-nav">
      <span class="stamp" aria-live="polite" aria-atomic="true"></span>
      <button type="button" aria-controls="game-reel" aria-label="Previous screenshot">${p("prev")}</button>
      <button type="button" aria-controls="game-reel" aria-label="Next screenshot">${p("next")}</button></div>`)}
    <div id="game-reel">
     ${e.gallery.map((t,a)=>Z("pl-games",a,"play",t.frame?"game-frame "+d(t.frame):"game-frame",t.caption,a<2)).join("")}
    </div>
    <p class="play-note">${d(e.one_liner)} ${d(e.body)}</p>
   </section>
   <section class="page-block">
    ${A("Other projects")}
    ${ce(["pl-tpif","de-desk"])}
   </section>
   ${V("tools")}`}function Jt(e){const t=l("#game-reel",e),a=E(".game-frame",t),[o,n]=E(".slides-nav button",e),s=l(".slides-nav .stamp",e),r=()=>a[1].offsetLeft-a[0].offsetLeft,i=()=>t.scrollLeft+t.clientWidth>=t.scrollWidth-2?a.length-1:Math.max(0,Math.round(t.scrollLeft/r()));function c(){const w=i(),y=$(w+1)+" / "+$(a.length);s.textContent!==y&&(s.textContent=y),a.forEach((x,M)=>x.tabIndex=w===M?0:-1)}function f(w,y=!1){w=(w+a.length)%a.length;const x=a[w];y&&x.focus({preventScroll:!0}),t.scrollTo({left:r()*w,behavior:K()?"instant":"smooth"})}o.onclick=()=>f(i()-1),n.onclick=()=>f(i()+1),t.onkeydown=w=>{const y={ArrowLeft:i()-1,ArrowRight:i()+1,Home:0,End:a.length-1}[w.key];typeof y=="number"&&(w.preventDefault(),f(y,!0))},t.onscroll=c;const v=new ResizeObserver(c);return v.observe(t),c(),()=>v.disconnect()}function Gt(){return`<header class="page-head play-head"><h1>How I work</h1><p>I set the product direction with the team, write the requirements and design the interface. When the best way to settle a question is to build it, I write the code too.</p></header>
    <section class="principles" aria-label="Product decisions">
      ${u.how.map(({title:e,text:t,item:a,label:o},n)=>`<article>
        <span class="stamp">${$(n+1)}</span>
        <h2>${d(e)}</h2><div><p>${d(t)}</p>${O(a,o,"tools")}</div>
      </article>`).join("")}
    </section>
    <section class="page-block tool-section">
      ${A("Tools I use")}
      <div class="pair">
        <article class="text-col">
          <h3>How I split the work</h3>
          <p>I write the brief and use Claude to challenge the plan. I use Codex to implement changes and run tests while I work on the interface or dig into the data. I review the code and try the release myself.</p>
          <p>I use Gemini for long documents and visual studies, and Grok to find conversations on X. For a number I plan to publish, I go back to the source and check the calculation.</p>
          ${O("mo-charts","How I designed charts for Ask","tools")}
        </article>
        <dl class="stack">${u.stack.map(e=>`<div><dt>${d(e.k)}</dt><dd>${d(e.v.join(", "))}</dd></div>`).join("")}</dl>
      </div>
    </section>
    ${V("work")}`}function Qt(e){return N.includes(e)?Bt(e):{motion:St,research:zt,play:Yt,tools:Gt}[e]()}function Kt(e,t){if(N.includes(e))return Nt(e,t);if(e==="motion")return Lt();if(e==="play")return Jt(t);if(e==="research")return Ut(t)}var k=l("#detail"),g=l("#viewer"),ee,te="",ae="",oe=null,ot="";function J(e,t,a){return`<button type="button" class="circle-btn" data-${e} aria-label="${t}" title="${t}">${p(a)}</button>`}var Se=()=>`<button type="button" class="share-link" data-share>${p("link")}<span>Copy link</span></button>`,Le=()=>J("dismiss","Close","close"),_t="This video couldn’t play here. Use the MP4 link to open the file.",ve=()=>location.hash||"#/",nt=[["20:24:23","First transfer","A Binance wallet sent 62.6M RLUSD to a new address."],["20:24:47","A second wallet","Another 25.9M RLUSD arrived 24 seconds later, bringing the total to 88.5M."],["58 min","The response window","The full balance stayed at one address for 58 minutes."],["21:42:23","First sale","After further transfers, the first sale went through. In 18 minutes and 36 seconds, 48M RLUSD was sold."],["22:00:59","Issuer freeze","Ripple froze 40.5M RLUSD. The final sale took place in the same block."],["Review","Following the trail","The team had a live trail running within an hour. We then checked each timestamp against the chain."]];function Vt(e){const t=Math.max(0,Math.min(5,(Number.parseInt(e.get("step"),10)||1)-1));return`<section class="event-log"><h3>29 October 2026 · UTC</h3>
    <div role="tablist" aria-label="Replay steps">${nt.map(([a,o],n)=>`<button type="button" role="tab" id="event-${n}" aria-label="${$(n+1)} ${d(o)}" aria-controls="moment-${n}" aria-selected="${t===n}" tabindex="${t===n?0:-1}">${$(n+1)}</button>`).join("")}</div>
    ${nt.map(([a,o,n],s)=>`<div role="tabpanel" id="moment-${s}" aria-labelledby="event-${s}" ${t===s?"":"hidden"}>
      <span class="stamp">${a}</span><b>${o}</b><p>${n}</p>
    </div>`).join("")}
  </section>`}function Zt(e,t){const a=de(e.id),o=U.filter(r=>r.item===e.id||r.also?.includes(e.id)),n=u.org[e.chapter],s=["mo-ward","mo-binance","mo-guard"].includes(e.id)?T("covers/monolit-ward.svg","Monolit Ward",!0,"ward-mark"):d(n.org);return`<div class="detail-body">
    <div class="detail-top">
      <a class="source" href="#/${e.chapter}">${s} ${p()}</a>
      <span class="tools">${Se()}${Le()}</span>
    </div>
    <article class="item">
      <p class="stamp">${d(e.date)} ${_(e)}</p>
      <h2 id="detail-title">${d(e.title)}</h2>
      <p class="item-summary">${d(e.one_liner)}</p>
      ${e.proof?.length?`<dl class="facts">${e.proof.map(r=>`<div><dt>${d(r.value)}</dt><dd>${d(r.label)}</dd></div>`).join("")}</dl>`:""}
      ${e.body?`<p class="item-copy">${d(e.body)}</p>`:""}
      ${(e.sections||[]).map(([r,i])=>`<section class="item-section"><h3>${d(r)}</h3><p class="item-copy">${d(i)}</p></section>`).join("")}
      ${e.sources?.length?`<div class="sources">${e.sources.map(({href:r,label:i})=>`<a href="${d(r)}" class="inline-link" target="_blank" rel="noopener noreferrer">${d(i)} ${p()}</a>`).join("")}</div>`:""}
      ${e.id==="mo-binance"?Vt(t):""}
      ${o.length?`<section class="related" aria-label="Related films">${o.map(r=>`<a data-play="${r.id}" href="?watch=${r.id}${ve()}"><div class="film-icon">${T(Ie(r))}${p("play")}</div><span>Play <b>${d(r.title)}</b></span><i class="stamp">${pe(r)}</i></a>`).join("")}</section>`:""}
      ${a.length?`<section class="proof-gallery" aria-label="Screens and documents">
       ${a.map((r,i)=>`<figure>
         <a class="shot" href="?open=${e.id}&amp;image=${e.id}.${i}${ve()}" aria-label="Enlarge ${d(r.caption)}">
            ${T(r.src,r.caption,i===0)}<i>${p("expand")}</i>
         </a>
         <figcaption>${a.length>1?`<span class="stamp">${$(i+1)}</span>`:""}${d(r.caption)}</figcaption>
        </figure>`).join("")}
      </section>`:""}
    </article>
    <div class="detail-foot"><button type="button" data-dismiss>${p("prev")} Back</button>
     <a class="move-up" href="#/${e.chapter}">${d(n.org)} ${p()}</a>
    </div>
  </div>`}var ga=new Set(["tribes","betsiboka","yukon","reflections","okavango"]);function ea(e){const t=Tt(e),a=e.id==="ward"?T("covers/monolit-ward-dark.svg","Monolit Ward",!0,"ward-mark"):d(e.brand),o=matchMedia("(max-width:900px)").matches||navigator.connection?.saveData,s=!1?"motion/small/"+e.id+".mp4":t;return`<section class="screening${e.format==="4:5"?" vertical-film":""}">
    <div class="player-top"><h2 id="detail-title"><span>${a}</span>${d(e.title)}${_(u.item[e.item])}</h2>
      <span class="tools">${Se()}${Le()}</span>
    </div>
    <div class="film-frame">
      <video src="${s}" controls playsinline preload="metadata" poster="${Ie(e)}" ${e.loop?"loop":""} aria-label="${d(e.title)}" aria-describedby="synopsis"></video>
      <p class="play-error" hidden>${_t}</p>
    </div>
    <div class="player-bottom">
      <p class="synopsis" id="synopsis">${d(e.about)}</p>
      <div class="film-opts">
        <a href="${t}" download="${e.brand.replaceAll(" ","-")}-${e.title.replaceAll(" ","-")}.mp4" class="file" aria-label="Download MP4">MP4 ${p("down")}</a>
        ${J("previous-film","Previous film","prev")}${J("next-film","Next film","next")}
      </div>
    </div>
    <div class="player-ref">
      <a href="?open=${e.item}#/${u.item[e.item].chapter}">${d(u.item[e.item].title)} ${p("next")}</a>
      <span>${e.kind} · ${pe(e)}${e.loop?" · Loop":""}</span>
    </div>
  </section>`}function st(){const e=l("video",k);e&&(e.onerror=null,e.pause(),e.removeAttribute("src"),e.load())}function Pe(e){e===k&&st(),e.open&&e.close(),e.replaceChildren()}function ta(e){const t=l("video",k);t.onerror=()=>{if(!t.isConnected)return;const a=l(".file",k).href;if(t.src!==a){t.src=a,e&&t.play().catch(()=>{});return}l(".play-error",k).hidden=!1},e&&t.play().catch(a=>{t.isConnected&&a.name==="NotSupportedError"&&t.onerror?.()})}function Ce(e){const t=Me(new URL(location.href).searchParams.get("watch"));if(!t)return;const a=ve().slice(2);let o=a==="motion"?Ae(ot):U.filter(s=>u.item[s.item]?.chapter===a);(o.length<2||!o.includes(t))&&(o=U);const n=(o.indexOf(t)+o.length+e)%o.length;ee.visit("?watch="+o[n].id+ve(),{replace:!0,auto:!0})}function rt(e,t="[data-dismiss]"){e.open||e.showModal(),l(t,e)?.focus({preventScroll:!0}),e.scrollTop=0}function aa(e){const[t,a]=e.split("."),o=Object.hasOwn(u.item,t)?de(t):[],n=Number(a),s=o[n];if(!s||!Number.isInteger(n))return!1;if(g.open||(g.innerHTML=`<div class="image-top">
       <span class="count stamp"></span>
       <span class="tools">${Se()}${J("zoom","Zoom in","zoom")}${Le()}</span>
      </div>
      <div class="lightbox" tabindex="0" aria-label="Image, select to zoom"><img alt=""></div>
      <div class="image-bottom">
        ${J("previous","Previous image","prev")}
        <p aria-live="polite"></p>
        ${J("next","Next image","next")}
      </div>`,rt(g)),ae!==e){ae=e;const r=l(".lightbox",g),i=l("img",r);i.src=s.src,i.alt=s.caption,l(".image-bottom p",g).textContent=s.caption,l(".count",g).textContent=`${$(n+1)} / ${$(o.length)}`,E("[data-previous],[data-next]",g).forEach(c=>c.disabled=o.length<2),Ee(!1)}return!0}function Ee(e,t){const a=l(".lightbox",g),o=l("img",a),n=l("[data-zoom]",g),s=o.getBoundingClientRect(),r=t&&s.width>0?[(t.clientX-s.x)/s.width,(t.clientY-s.y)/s.height]:[.5,.5];if(a.classList.toggle("magnified",e),n.title=e?"Zoom out":"Zoom in",n.setAttribute("aria-label",n.title),n.innerHTML=p(e?"minus":"zoom"),a.setAttribute("aria-label",e?"Image, select to zoom out":"Image, select to zoom in"),e){const i=Math.max(Math.min(o.naturalWidth,2560),Math.min(a.clientWidth*1.65,1500));o.style.width=i+"px",a.scrollTop=o.offsetHeight*r[1]-a.clientHeight/2,a.scrollLeft=o.offsetWidth*r[0]-a.clientWidth/2}else o.style.removeProperty("width"),a.scrollTop=a.scrollLeft=0}function we(e){const[t,a]=ae.split("."),o=de(t).length;if(o<2)return;const n=(Number(a)+o+e)%o,s=new URL(location.href);s.searchParams.set("image",t+"."+n),ee.visit(s,{replace:!0})}function oa(e,{auto:t=!1}={}){const a=e.get("open"),o=Object.hasOwn(u.item,a)?u.item[a]:null,n=Me(e.get("watch")),s=e.get("image"),r=n?"watch:"+n.id:o?o.id:"";if(g.open&&(!s||te!==r)&&(Pe(g),ae=""),te!==r){const i=te.startsWith("watch:");if(te=r,st(),r){n&&!i&&(ot=l("[data-filter][aria-pressed=true]")?.dataset.filter||"All"),k.className=n?"cinema":"sheet",k.innerHTML=n?ea(n):Zt(o,e),rt(k),n&&ta(t);const c=l(".event-log",k);c&&(Ne(c,f=>{const v=new URL(location.href);v.searchParams.set("step",String(f+1)),history.replaceState(history.state,"",v)}),e.has("step")&&(k.scrollTop=c.offsetTop-76))}else Pe(k)}return s&&!aa(s)&&g.open&&(Pe(g),ae=""),k.open||g.open}async function na(e){const t=l("span",e);try{await navigator.clipboard.writeText(location.href)}catch{const a=document.createElement("textarea");a.value=location.href,a.setAttribute("aria-label","Page link"),e.closest("dialog").append(a),a.select();const o=document.execCommand("copy");if(a.remove(),e.focus({preventScroll:!0}),!o){window.prompt("Copy this link",location.href);return}}t.textContent="Copied",e.classList.add("copied"),setTimeout(()=>{t.textContent="Copy link",e.classList.remove("copied")},1650)}function sa(e){ee=e;for(const t of[g,k]){let a=!1;t.addEventListener("cancel",o=>{o.preventDefault(),ee.dismiss()}),t.addEventListener("pointerdown",o=>{a=o.target===t}),t.addEventListener("click",o=>{const n=o.target;if(n.closest("[data-dismiss]")||n===t&&a)return ee.dismiss();const s=n.closest("[data-share]");if(s)return na(s);if(n.closest("[data-previous-film]"))return Ce(-1);if(n.closest("[data-next-film]"))return Ce(1);if(n.closest("[data-previous]"))return we(-1);if(n.closest("[data-next]"))return we(1);(n.closest("[data-zoom]")||n.closest(".lightbox img"))&&Ee(!l(".magnified",g),n.closest(".lightbox img")?o:null)})}g.addEventListener("touchstart",t=>{oe=t.touches.length===1&&!l(".magnified",g)&&t.target.closest(".lightbox")?t.touches[0]:null},{passive:!0}),g.addEventListener("touchend",t=>{if(!oe)return;const a=t.changedTouches[0],o=a.clientX-oe.clientX,n=a.clientY-oe.clientY;oe=null,Math.abs(o)>46&&Math.abs(n)<Math.abs(o)*.68&&we(o<0?1:-1)},{passive:!0}),document.addEventListener("keydown",t=>{if(!g.open&&!k.open||t.altKey||t.ctrlKey||t.metaKey)return;if(t.key.length===1&&t.key!==" "&&t.stopImmediatePropagation(),g.open&&["Enter"," "].includes(t.key)&&t.target.closest(".lightbox")){t.preventDefault(),Ee(!l(".magnified",g));return}const a={ArrowLeft:-1,ArrowRight:1}[t.key];a&&(g.open&&!l(".magnified",g)?(t.preventDefault(),we(a)):!g.open&&te.startsWith("watch:")&&!t.target.closest("video")&&(t.preventDefault(),Ce(a)))},!0)}var Oe=l("#main"),ne=l("#view"),it=l("#top"),X=l("#menu"),ra=matchMedia("(max-width:930px)"),be=location.pathname;history.scrollRestoration="manual";var lt="",De=null,ct="",dt=!1,se=new Map,ia=0,We=()=>Date.now().toString(36)+"-"+ia++,la=e=>e.scrollIntoView({block:"start",behavior:K()?"instant":"smooth"});function j(e,t=!1){X.setAttribute("aria-expanded",String(e)),X.setAttribute("aria-label",e?"Close menu":"Open menu"),l(".menu-scrim").hidden=!e,document.documentElement.classList.toggle("menu-open",e),Oe.inert=e,l(".foot").inert=e,l("span",X).textContent=e?"Close":"Menu",t&&(e?l("#navigation a").focus({preventScroll:!0}):X.focus({preventScroll:!0}))}function ca(e){const t=N.includes(e)?"work":e;E(".navigation a").forEach(a=>{a.hash==="#/"+t?a.setAttribute("aria-current",N.includes(e)?"location":"page"):a.removeAttribute("aria-current")})}function ht(e=location.hash){const t=e.replace(/^#\/?/,"").split(/[/?]/)[0];return Object.hasOwn(ke,t)?t:"overview"}function re({back:e=!1,first:t=!1,auto:a=!1}={}){const o=new URLSearchParams(location.search);let n=ht();n==="monolit"&&o.has("step")&&!o.has("open")&&!o.has("watch")&&o.set("open","mo-binance");const s=o.get("open");!location.hash&&Object.hasOwn(u.item,s)&&(n=u.item[s].chapter,history.replaceState(history.state,"",be+location.search+"#/"+n)),ct=location.href;const r=n==="work"?"overview":n,i=r!==lt;j(!1),i&&(De&&De(),lt=r,document.documentElement.dataset.route=r,ne.innerHTML=r==="overview"?It():Qt(r,o),De=r==="overview"?$t(ne,u.person.photo):Kt(r,ne),document.title=r==="overview"?"Pavel Litovchenko · Product leader":ke[r]+" · Pavel Litovchenko",!t&&!K()&&ne.animate([{opacity:.42,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:225,easing:"ease-out"})),ca(n);const c=oa(o,{auto:a,changed:i});if(!c&&(i||!e)&&!t&&Oe.focus({preventScroll:!0}),e||t)if(history.state?.y!=null){window.scrollTo({top:history.state.y,behavior:"instant"});const f=se.get(history.state?.key);!c&&f?.isConnected&&f.focus({preventScroll:!0})}else n==="work"?l("#work").scrollIntoView():i&&window.scrollTo(0,0);else c?i&&window.scrollTo(0,0):n==="work"?(l("#work").focus({preventScroll:!0}),i?l("#work").scrollIntoView():la(l("#work"))):window.scrollTo({top:0,behavior:i||K()?"instant":"smooth"})}function ye(e,{replace:t=!1,auto:a=!1,trigger:o=null}={}){const n=new URL(e,location.href);if(n.origin!==location.origin||n.pathname!==be)return;const s=history.state?.key??We();if(o&&se.set(s,o),se.size>40&&se.delete(se.keys().next().value),n.href!==location.href){const r=history.state||{},i={key:We()};(n.searchParams.has("open")||n.searchParams.has("watch")||n.searchParams.has("image"))&&(i.y=scrollY,i.layer=!0),history.replaceState({...r,key:s,y:scrollY},"",location.href),t?history.replaceState({...i,layer:r.layer},"",n):history.pushState(i,"",n)}re({auto:a})}function da(){if(history.state?.layer){history.back();return}const e=new URL(location.href);e.searchParams.has("image")?e.searchParams.delete("image"):(e.searchParams.delete("open"),e.searchParams.delete("watch"),e.searchParams.delete("step")),history.replaceState({key:We(),y:scrollY},"",e),re({back:!0})}function ha(e){if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;(!it.contains(e.target)||e.target.closest(".menu-scrim"))&&j(!1);const t=e.target.closest("a");if(!t||t.target||t.hasAttribute("download"))return;const a=t.getAttribute("href");if(a==="#top"||a==="#main"){e.preventDefault(),j(!1),(a==="#main"?Oe:l(".identity")).focus({preventScroll:!0}),a==="#top"&&ht()==="work"?ye(be+"#/"):window.scrollTo({top:0,behavior:K()?"instant":"smooth"});return}/^(?:#\/|\?(?:open|watch|image)=)/.test(a)&&(e.preventDefault(),a.startsWith("#/")?ye(be+a,{trigger:t}):ye(a,{auto:t.hasAttribute("data-play"),trigger:t,replace:t.hasAttribute("data-replace")}))}function pa(){X.onclick=()=>j(X.getAttribute("aria-expanded")!=="true",!0),ra.addEventListener("change",()=>j(!1)),document.addEventListener("click",ha),document.addEventListener("focusin",e=>{X.getAttribute("aria-expanded")==="true"&&!it.contains(e.target)&&j(!1)}),document.addEventListener("keydown",e=>{e.key==="Escape"&&X.getAttribute("aria-expanded")==="true"&&(e.preventDefault(),j(!1,!0))}),sa({visit:ye,dismiss:da}),window.addEventListener("popstate",()=>{dt&&re({back:!0})}),window.addEventListener("hashchange",()=>{location.href!==ct&&re({back:!0})})}async function ua(){const e=await fetch("./content.json");if(!e.ok)throw new Error("Content unavailable");ft(await e.json()),l("#contact").innerHTML=At(),pa(),dt=!0,re({first:!0})}ua().catch(e=>{console.error(e),ne.innerHTML=`<section class="intro"><div><h1>${d("Pavel Litovchenko")}</h1><p>The portfolio couldn’t load. <a class="link" href="assets/Pavel_Litovchenko_CV_Dubai.pdf">Read my CV</a></p></div></section>`})})();
