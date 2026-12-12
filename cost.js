(function(){"use strict";const x=document.documentElement.lang==="ru",o=(t,c)=>x?c:t,p="[data-cost]",d=document.createElement("style");d.textContent=`
.cost-x{isolation:isolate;position:fixed;inset:0;margin:auto!important;padding:0!important;width:min(410px,calc(100vw - 30px));min-width:0;max-width:none;max-height:calc(100dvh - 28px);overscroll-behavior:contain;color:#20211d;background:none;border:0;outline:0;font:500 14px/1.35 var(--mono,'Geist Mono',monospace);letter-spacing:-.03em;scrollbar-width:none;overflow:auto;box-sizing:border-box}
.cost-x *,.cost-x *:before,.cost-x *:after{box-sizing:border-box}
.cost-x::backdrop{background:#121311ac;backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px)}
.cost-x[open]{animation:cash-in .36s cubic-bezier(.15,.83,.3,1)}
.cost-x[hidden]{display:none}
.cost-x .cost-box{padding:10px 7px 25px;position:relative;overflow:hidden}
.cost-machine{position:relative;border-radius:20px 20px 12px 12px;background:linear-gradient(180deg,#f8f6ec,#d9d7cd 69%,#b5b3aa 94%,#d1cfc7 97%);box-shadow:0 6px 6px #0005,inset 0 2px 3px #fff,0 1px 0 #eae8db}
.cost-machine:after{content:"";position:absolute;inset:auto 4.8% 11px;height:9px;border-radius:9px;background:#1f201f;box-shadow:inset 0 4px 3px #000c,0 1px 1px white,0 -1px 1px #999}
.cost-controls{height:80px;padding:0 12px 20px 6.5%;display:flex;align-items:center;gap:12px}
.cost-command{font-size:19px;letter-spacing:-.055em;font-weight:650}
.cost-led{height:7px;width:7px;background:#569055;border-radius:8px;box-shadow:0 1px #fff,0 0 5px #67c474b3,inset 0 1px 2px #1429148a}
.cost-x[open] .cost-led{animation:cash-led .24s steps(2) 6}
.cost-vent{width:37px;height:13px;border-radius:3px;background:repeating-linear-gradient(90deg,#8c8a83 0 2px,#ffffff5c 2px 3px,transparent 3px 6px);margin-left:auto}
.cost-close{border:0;background:transparent;cursor:pointer;width:44px;height:44px;display:grid;place-items:center;position:relative}
.cost-close:before{content:"";width:31px;height:31px;border-radius:50%;background:#faf9f2;box-shadow:0 1px 2px #0006,0 2px 0 #a9a69b,inset 0 1px white;transition:background .2s}
.cost-close:hover:before{background:white}
.cost-close:active:before{transform:translateY(1px)}
.cost-close svg{width:17px;height:17px;stroke:#252624;position:absolute;inset:0;margin:auto}
.cost-close:focus-visible{outline:2px solid #252624;border-radius:50%;outline-offset:-3px}
.cost-feed{position:relative;margin:-15px auto 0;width:86%;padding:0 0 12px;overflow:hidden;filter:drop-shadow(0 6px 4px #0909084f);perspective:760px}
.cost-feed:after{content:"";position:absolute;inset:0 0 auto;height:23px;background:linear-gradient(#17160f6e,#17160f14 48%,transparent);pointer-events:none}
.cost-paper{--edge:clamp(16px,5.6vw,27px);position:relative;text-align:center;padding:33px var(--edge) 27px;background:linear-gradient(104deg,#fffdf5,#f7f5eb 28%,#fffef9 76%,#f4f2e9);transform-origin:center top;color:#242422}
.cost-paper:after{content:"";position:absolute;top:calc(100% - 1px);left:0;right:0;height:9px;background:linear-gradient(135deg,#f8f6ee 6px,transparent 0) 0 0/12px 9px,linear-gradient(-135deg,#f8f6ee 6px,transparent 0) 0 0/12px 9px}
.cost-x[open] .cost-paper{animation:cash-print 1.48s cubic-bezier(.25,.68,.39,.99) both,cash-hit .36s 1.75s ease-out}
.cost-x .cost-mark{display:flex;align-items:center;justify-content:space-between;gap:5px;font:inherit;font-size:11px;letter-spacing:.045em;text-transform:uppercase;white-space:nowrap}
.cost-mark svg{width:20px;height:20px}
.cost-x #cost-heading{font:650 clamp(20px,5.6vw,24px)/1.14 var(--main,Arial,sans-serif);letter-spacing:-.045em;text-align:left;margin:23px 0 21px;text-wrap:pretty}
.cost-digits{border-block:1.5px dashed #86867d;padding:17px 0 18px;font-size:clamp(10px,2.7vw,12px);line-height:1.55}
.cost-digits strong{display:block;font:600 clamp(21px,6.6vw,30px)/1.38 var(--mono,monospace);letter-spacing:-.08em;font-variant-numeric:tabular-nums;white-space:nowrap}
.cost-digits span{color:#565550}
.cost-total{display:flex;align-items:center;justify-content:space-between;text-align:left;margin-top:18px;font-size:15px;font-weight:580}
.cost-total b{font:600 24px/1 var(--mono,monospace);letter-spacing:-.045em}
.cost-code{margin:30px auto 24px;height:39px;width:85%;display:block}
.cost-note{font-size:clamp(10px,2.68vw,12px);line-height:1.45;color:#4d4b44;text-wrap:balance}
.cost-ink{position:absolute;bottom:clamp(70px,13vw,78px);left:50%;width:max-content;background:#fdfbf1fa;transform:translateX(-50%) rotate(-9deg);box-shadow:inset 0 0 0 2.5px currentColor;outline:1px solid currentColor;outline-offset:-5px;color:#c23d20;padding:11px 15px 10px 17px;border-radius:5px;font:750 clamp(16px,4.7vw,21px)/1.06 var(--main,Arial,sans-serif);letter-spacing:.045em;text-transform:uppercase}
.cost-x[open] .cost-ink{animation:cash-stamp .49s 1.6s cubic-bezier(.41,.1,.76,1) both}
@keyframes cash-in{from{transform:translateY(18px);opacity:0}}
@keyframes cash-print{0%,7%{transform:translateY(-104%)}26%,31%{transform:translateY(-73%)}51%,57%{transform:translateY(-42%)}74%,79%{transform:translateY(-22%)}96%{transform:translateY(0)}98%{transform:translateY(-2px)}100%{transform:translateY(0)}}
@keyframes cash-hit{0%{transform:none}20%{transform:translateY(3px) rotateX(-2deg)}65%{transform:rotateX(1deg)}100%{transform:none}}
@keyframes cash-stamp{0%{opacity:0;transform:translate(-50%,-34px) scale(2.55) rotate(-17deg);filter:blur(5px)}25%{opacity:1}37%{transform:translate(-50%,0) scale(.93) rotate(-9deg);filter:none}57%{transform:translate(-50%,0) scale(1.035) rotate(-9deg)}100%{transform:translate(-50%,0) scale(1) rotate(-9deg)}}
@keyframes cash-led{50%{background:#fd5d24;box-shadow:0 0 7px #f46922}}
@media(max-height:575px){.cost-x .cost-box{padding:2px 5px 5px}.cost-controls{height:66px}.cost-paper{padding-block:16px}.cost-x #cost-heading{margin:11px 0;font-size:20px}.cost-digits{padding-block:8px}.cost-code{margin:19px auto 17px;height:32px}.cost-ink{bottom:51px}.cost-total{margin-top:12px}}
@media(prefers-reduced-motion:reduce){.cost-x[open],.cost-x[open] *{animation:none!important;transition:none!important}}
`,document.head.appendChild(d);const e=document.createElement("dialog");e.className="cost-x",e.hidden=!0,e.setAttribute("aria-labelledby","cost-heading");const f='<svg viewBox="0 0 23 23" aria-hidden="true"><path fill="currentColor" d="M8 0h7v7H8zm8 8h7v7h-7zM0 16h7v7H0zm8 0h7v7H8zm8 0h7v7h-7z"/></svg>';let l="",r=0;for(const t of"14399054183")for(const c of"101"+Number(t).toString(2).padStart(4,"0")+"0")c==="1"&&(l+="M"+r+" 0v30"),r++;e.innerHTML=`<div class="cost-box">
 <div class="cost-machine"><div class="cost-controls"><span class="cost-command">/cost</span><i class="cost-led"></i><i class="cost-vent"></i>
 <button type="button" class="cost-close" aria-label="${o("Close receipt","\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0447\u0435\u043A")}" autofocus><svg viewBox="0 0 20 20" fill="none" stroke-width="1.7" aria-hidden="true"><path d="M4 4l12 12M4 16 16 4"/></svg></button></div></div>
 <div class="cost-feed"><div class="cost-paper">
 <div class="cost-mark">${f}<span>${o("Joke receipt","\u0428\u0443\u0442\u043E\u0447\u043D\u044B\u0439 \u0447\u0435\u043A")}</span><span>\u2116 0001</span></div>
 <h2 id="cost-heading">${o("\u201CJust one tiny change.\u201D","\xAB\u0422\u0430\u043C \u043E\u0434\u043D\u0430 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F \u043F\u0440\u0430\u0432\u043A\u0430\xBB")}</h2>
 <div class="cost-digits"><span>${o("Claude Code over 10 days","Claude Code \u0437\u0430 10 \u0434\u043D\u0435\u0439")}</span>
 <strong>${o("14,399,054,183","14 399 054 183")}</strong>
 <span>${o("tokens, including cache","\u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u043A\u0435\u0448\u0430")}</span></div>
 <div class="cost-total"><span>${o("You owe","\u0421 \u0432\u0430\u0441")}</span><b>${o("$0.00","0 \u20BD")}</b></div>
 <svg class="cost-code" viewBox="0 0 ${r} 30" preserveAspectRatio="none" aria-hidden="true"><path stroke="#33312d" stroke-width="1" d="${l}"/></svg>
 <div class="cost-ink">${o("On Pavel\u2019s tab","\u0417\u0430 \u0441\u0447\u0451\u0442 \u041F\u0430\u0432\u043B\u0430")}</div>
 <div class="cost-note">${o("Real tokens. Fake bill.","\u0422\u043E\u043A\u0435\u043D\u044B \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0438\u0435. \u0421\u0447\u0451\u0442 \u043B\u0438\u043F\u043E\u0432\u044B\u0439.")}</div>
 </div></div>
</div>`,document.body.appendChild(e);let i=null,a="";function n(){e.open||document.querySelector("dialog[open]")||(i=document.activeElement,e.hidden=!1,e.showModal(),e.scrollTop=0)}function s(){e.open&&(e.close(),e.hidden=!0,i?.isConnected&&i.focus({preventScroll:!0}))}if(e.querySelector("button").onclick=s,e.oncancel=t=>{t.preventDefault(),s()},e.onclick=t=>{(t.target===e||t.target.classList.contains("cost-box"))&&s()},document.addEventListener("keydown",t=>{t.ctrlKey||t.altKey||t.metaKey||t.repeat||t.target.closest?.("input,select,textarea,[contenteditable=true]")||t.key.length===1&&(a=(a+t.key.toLowerCase()).slice(-5),(a==="/cost"||a==="/\u0441\u0449\u044B\u0435")&&(t.preventDefault(),n(),a=""))}),document.addEventListener("click",t=>{t.target.closest?.(p)&&(t.preventDefault(),n())}),!document.querySelector(p)){const t=document.createElement("button");t.type="button",t.dataset.cost="",t.className="cost-btn",t.textContent="/cost",(document.querySelector("footer")||document.body).appendChild(t)}(location.hash==="#cost"||new URLSearchParams(location.search).has("cost"))&&n(),window.costEgg={open:n,close:s}})();
