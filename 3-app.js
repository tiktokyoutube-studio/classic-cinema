(function(){
const F=window.FILMS;
const T={
ar:{brand:"سينما كلاسيك",tag:"أفلام من الملكية العامة",home:"الرئيسية",browse:"الكل",fav:"قائمتي",all:"الكل",
 cats:{comedy:"كوميديا",horror:"رعب",scifi:"خيال علمي",classic:"كلاسيكيات",cartoon:"كرتون"},
 featured:"فيلم مميز",watch:"شاهد الآن",add:"أضف لقائمتي",added:"في قائمتي",viewall:"عرض الكل",film:"فيلم",films:"فيلم",
 search:"ابحث عن فيلم أو كرتون...",min:"د",silent:"صامت",sound:"ناطق",back:"رجوع",year:"السنة",dir:"الإخراج",len:"المدة",type:"النوع",
 story:"القصة",share:"مشاركة",copy:"نسخ الرابط",copied:"تم نسخ الرابط",rate:"قيّم هذا الفيلم",rated:"تقييمك",
 source:"المصدر والتحميل المجاني من Internet Archive",none:"لا توجد نتائج",favempty:"قائمتك فاضية. اضغط على «أضف لقائمتي» في أي فيلم.",
 more:"أفلام مشابهة",rights:"ملكية عامة",
 about:"سينما كلاسيك: أفلام وكرتون كلاسيكية مجانية وقانونية، تُعرض من أرشيف الإنترنت (Internet Archive).",
 legal:"كل الأفلام هنا في الملكية العامة أو مصنّفة كذلك في أرشيف الإنترنت، والفيديو يُشغَّل من خوادم الأرشيف وليس من هذا الموقع. هذا الموقع لا يعرض أفلاماً حديثة ولا محتوى محمياً بحقوق نشر. التقييمات والقائمة تُحفظ في متصفحك فقط.",
 nonotice:"الفيلم يُعرض من أرشيف الإنترنت. لو الفيديو بطيء جرّب الضغط على زر تشغيل مرة ثانية أو افتح المصدر.",
 notfound:"الفيلم غير موجود"},
en:{brand:"Classic Cinema",tag:"Public-domain films",home:"Home",browse:"Browse",fav:"My List",all:"All",
 cats:{comedy:"Comedy",horror:"Horror",scifi:"Sci-Fi",classic:"Classics",cartoon:"Cartoons"},
 featured:"Featured film",watch:"Watch now",add:"Add to My List",added:"In My List",viewall:"View all",film:"film",films:"films",
 search:"Search films or cartoons...",min:"min",silent:"Silent",sound:"Sound",back:"Back",year:"Year",dir:"Director",len:"Runtime",type:"Type",
 story:"Story",share:"Share",copy:"Copy link",copied:"Link copied",rate:"Rate this film",rated:"Your rating",
 source:"Source and free download on Internet Archive",none:"No results",favempty:"Your list is empty. Tap “Add to My List” on any film.",
 more:"More like this",rights:"Public domain",
 about:"Classic Cinema: free, legal classic films and cartoons, streamed from the Internet Archive.",
 legal:"Every title here is in the public domain or marked as such on the Internet Archive. Video plays from the Archive's servers, not from this site. No modern or copyrighted films are shown. Ratings and My List are saved in your browser only.",
 nonotice:"This film streams from the Internet Archive. If it is slow, press play again or open the source page.",
 notfound:"Film not found"}};
let lang=localStorage.lang||"ar";
const $=s=>document.querySelector(s);
const t=k=>T[lang][k];
const ls=(k,d)=>{try{return JSON.parse(localStorage[k])}catch(e){return d}};
const favs=()=>ls("favs",[]);
const rates=()=>ls("rates",{});
const name=f=>lang=="ar"?f.ar:f.en;
const alt=f=>lang=="ar"?f.en:f.ar;
const syn=f=>lang=="ar"?f.syn_ar:f.syn_en;
const dirn=f=>lang=="ar"?f.dir_ar:f.dir_en;
const cat=c=>T[lang].cats[c];
const num=n=>lang=="ar"?String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]):String(n);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IC={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>',
 cartoon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 2 4 4 4-4"/></svg>',
 play:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>',
 spark:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="m12 2 2.2 6.3L21 10l-6.8 1.7L12 18l-2.2-6.3L3 10l6.8-1.7zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>'};
const mins=f=>f.mins?num(f.mins)+" "+t("min"):"";
function card(f){return `<a class="card" href="#/film/${encodeURIComponent(f.id)}"><div class="poster"><span class="tag">${cat(f.cat)}</span>${f.mins?`<span class="dur">${mins(f)}</span>`:""}<img loading="lazy" src="${f.img}" alt="${esc(name(f))}"></div><h3>${esc(name(f))}</h3><div class="y">${num(f.year)}</div></a>`}
function chrome(route){
 document.documentElement.lang=lang;document.documentElement.dir=lang=="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
 $("#langBtn").textContent=lang=="ar"?"EN":"عربي";
 const items=[["#/",t("home")],["#/browse?c=classic",cat("classic")],["#/browse?c=comedy",cat("comedy")],["#/browse?c=horror",cat("horror")],["#/browse?c=scifi",cat("scifi")],["#/browse?c=cartoon",cat("cartoon")],["#/favs",t("fav")]];
 $("#menu").innerHTML=items.map(([h,l])=>`<a href="${h}" class="${h=="#/"+route.replace(/^\/$/,"")||(h=="#/"&&route=="/")?"on":""}">${l}</a>`).join("");
 const tabs=[["#/",t("home"),IC.home,"/"],["#/browse",t("browse"),IC.grid,"browse"],["#/browse?c=cartoon",cat("cartoon"),IC.cartoon,"x"],["#/favs",t("fav"),IC.heart,"favs"]];
 $("#tabbar").innerHTML=tabs.map(([h,l,i,r])=>`<a href="${h}" class="${route==r||(r=="/"&&route=="/")?"on":""}">${i}<span>${l}</span></a>`).join("");
 document.title=t("brand")+" | "+(lang=="ar"?"Classic Cinema":"سينما كلاسيك");
}
function home(){
 const hero=F.find(f=>f.id=="Nosferatu_DVD_quality")||F[0];
 let h=`<section class="hero" style="background-image:url(${hero.img})"><div class="in"><div class="badge">${IC.spark}${t("featured")}</div><h1>${esc(name(hero))}</h1><div><span class="chip">${cat(hero.cat)}</span><span class="meta">${num(hero.year)} · ${hero.silent?t("silent"):t("sound")}${hero.mins?" · "+mins(hero):""}</span></div><p>${esc(syn(hero))}</p><div class="btns"><a class="btn" href="#/film/${encodeURIComponent(hero.id)}">${IC.play}${t("watch")}</a></div></div></section>`;
 for(const c of ["horror","comedy","scifi","classic","cartoon"]){
  const l=F.filter(f=>f.cat==c);
  h+=`<section class="sec"><div class="sec-h"><h2>${cat(c)}</h2><a href="#/browse?c=${c}">${t("viewall")} ‹</a></div><div class="row">${l.map(card).join("")}</div></section>`;
 }
 return h;
}
function browse(q){
 const p=new URLSearchParams(q||"");const c=p.get("c")||"all";const s=(p.get("q")||"").toLowerCase();
 let l=F.filter(f=>(c=="all"||f.cat==c)&&(!s||(f.en+" "+f.ar+" "+f.year).toLowerCase().includes(s)));
 const chips=["all","classic","comedy","horror","scifi","cartoon"].map(k=>`<button data-c="${k}" class="${k==c?"on":""}">${k=="all"?t("all"):cat(k)}</button>`).join("");
 return `<div class="page"><h1><i>▦</i>${c=="all"?t("browse"):cat(c)}</h1><div class="count" id="cnt">${num(l.length)} ${t("films")}</div><div class="search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#8b93a1" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="q" type="search" placeholder="${t("search")}" value="${esc(p.get("q")||"")}"></div><div class="chips">${chips}</div><div class="grid" id="grid">${l.length?l.map(card).join(""):""}</div>${l.length?"":`<div class="empty">${t("none")}</div>`}</div>`;
}
function favsPage(){
 const l=favs().map(id=>F.find(f=>f.id==id)).filter(Boolean);
 return `<div class="page"><h1><i>♥</i>${t("fav")}</h1><div class="count">${num(l.length)} ${t("films")}</div>${l.length?`<div class="grid">${l.map(card).join("")}</div>`:`<div class="empty">${t("favempty")}</div>`}</div>`;
}
function film(id){
 const f=F.find(x=>x.id==id);if(!f)return `<div class="page"><div class="empty">${t("notfound")}</div></div>`;
 const inFav=favs().includes(f.id);const r=rates()[f.id]||0;
 const url=location.href.split("#")[0]+"#/film/"+encodeURIComponent(f.id);
 const msg=encodeURIComponent(name(f)+" - "+t("brand"));const u=encodeURIComponent(url);
 const rel=F.filter(x=>x.cat==f.cat&&x.id!=f.id).slice(0,8);
 return `<iframe class="player" src="https://archive.org/embed/${encodeURIComponent(f.id)}" allowfullscreen allow="autoplay; fullscreen" title="${esc(name(f))}"></iframe>
 <div class="wrap det"><a class="back" href="javascript:history.back()">› ${t("back")}</a>
 <h1>${esc(name(f))}</h1><div class="sub">${esc(alt(f))}</div>
 <div><span class="chip">${cat(f.cat)}</span><span class="chip">${t("rights")}</span><span class="meta">${num(f.year)}${f.mins?" · "+mins(f):""}</span></div>
 <div class="btns" style="margin-top:12px"><button class="btn ${inFav?"on":"ghost"}" id="favBtn">${inFav?"♥ "+t("added"):"♡ "+t("add")}</button></div>
 <div class="notice">${t("nonotice")}</div>
 <div class="box"><h4>${t("story")}</h4><p style="margin:0">${esc(syn(f))}</p>
 <dl class="facts"><dt>${t("year")}</dt><dd>${num(f.year)}</dd><dt>${t("dir")}</dt><dd>${esc(dirn(f))}</dd>${f.mins?`<dt>${t("len")}</dt><dd>${mins(f)}</dd>`:""}<dt>${t("type")}</dt><dd>${f.silent?t("silent"):t("sound")}</dd></dl></div>
 <div class="box"><h4>${t("rate")}</h4><div class="stars" id="stars">${[1,2,3,4,5].map(n=>`<button data-n="${n}" class="${n<=r?"on":""}">★</button>`).join("")}</div></div>
 <div class="box"><h4>${t("share")}</h4><div class="share"><a target="_blank" rel="noopener" href="https://wa.me/?text=${msg}%20${u}">WhatsApp</a><a target="_blank" rel="noopener" href="https://t.me/share/url?url=${u}&text=${msg}">Telegram</a><a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a><a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?url=${u}&text=${msg}">X</a><button id="copyBtn">${t("copy")}</button></div></div>
 <div class="box"><a target="_blank" rel="noopener" href="https://archive.org/details/${encodeURIComponent(f.id)}" style="color:var(--org)">${t("source")} ↗</a></div>
 </div>
 <section class="sec"><div class="sec-h"><h2>${t("more")}</h2></div><div class="row">${rel.map(card).join("")}</div></section>`;
}
function toast(m){const e=document.createElement("div");e.className="toast";e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),1800)}
function route(){
 const h=location.hash.replace(/^#/,"")||"/";const [path,q]=h.split("?");
 const parts=path.split("/").filter(Boolean);const app=$("#app");let r="/";
 if(!parts.length){app.innerHTML=home();r="/"}
 else if(parts[0]=="browse"){app.innerHTML=browse(q);r="browse";bindBrowse(q)}
 else if(parts[0]=="favs"){app.innerHTML=favsPage();r="favs"}
 else if(parts[0]=="film"){const id=decodeURIComponent(parts[1]||"");app.innerHTML=film(id);r="film";bindFilm(id)}
 else{app.innerHTML=home()}
 chrome(r);window.scrollTo(0,0);
}
function bindBrowse(q){
 const p=new URLSearchParams(q||"");
 document.querySelectorAll(".chips button").forEach(b=>b.onclick=()=>{p.set("c",b.dataset.c);location.hash="#/browse?"+p});
 const inp=$("#q");inp.oninput=()=>{const s=inp.value.toLowerCase();const c=p.get("c")||"all";
  const l=F.filter(f=>(c=="all"||f.cat==c)&&(!s||(f.en+" "+f.ar+" "+f.year).toLowerCase().includes(s)));
  $("#grid").innerHTML=l.map(card).join("")||`<div class="empty" style="grid-column:1/-1">${t("none")}</div>`;$("#cnt").textContent=num(l.length)+" "+t("films");}
}
function bindFilm(id){
 $("#favBtn").onclick=()=>{let a=favs();a=a.includes(id)?a.filter(x=>x!=id):a.concat(id);localStorage.favs=JSON.stringify(a);const on=a.includes(id);const b=$("#favBtn");b.className="btn "+(on?"on":"ghost");b.textContent=on?"♥ "+t("added"):"♡ "+t("add")};
 document.querySelectorAll("#stars button").forEach(b=>b.onclick=()=>{const r=rates();r[id]=+b.dataset.n;localStorage.rates=JSON.stringify(r);document.querySelectorAll("#stars button").forEach(x=>x.classList.toggle("on",+x.dataset.n<=r[id]));toast(t("rated")+": "+num(r[id])+"/"+num(5))});
 $("#copyBtn").onclick=()=>{const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).catch(()=>{}).finally(()=>toast(t("copied")))};
}
$("#langBtn").onclick=()=>{lang=lang=="ar"?"en":"ar";localStorage.lang=lang;route()};
window.addEventListener("hashchange",route);route();
})();
