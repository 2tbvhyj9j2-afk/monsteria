const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const DB_NAME = "monsteria-save";
const DB_STORE = "game";
const starterData = [
 {id:"freina",art:"assets/characters/無題541_20261220184259.png",name:"フレイナ",element:"火",rarity:"SR",species:"炎狐族",role:"攻撃型",emoji:"🦊",color:"linear-gradient(145deg,#ffd4c3,#ff9c85)",level:5,xp:0,hp:125,atk:38,def:20,spd:27,skill:"フレイムバースト",evolution:"紅蓮九尾",desc:"赤い狐耳と炎の尻尾を持つ、元気いっぱいの炎狐族。仲間思いで、先陣を切って戦う。"},
 {id:"milfi",art:"assets/characters/milfi-transparent.PNG",name:"ミルフィ",element:"水",rarity:"R",species:"水精族",role:"回復型",emoji:"🧜‍♀️",color:"linear-gradient(145deg,#d1f1ff,#85c9f2)",level:5,xp:0,hp:145,atk:22,def:29,spd:20,skill:"しずくの癒し",evolution:"蒼海の女王",desc:"水色の髪と水の羽衣をまとった優しい水精。回復魔法で仲間を支える。"},
 {id:"sylphy",art:"assets/characters/sylphy-transparent.png",name:"シルフィ",element:"風",rarity:"SR",species:"風妖精族",role:"速度型",emoji:"🧚‍♀️",color:"linear-gradient(145deg,#dcf6d9,#9bd9b0)",level:5,xp:0,hp:105,atk:31,def:18,spd:42,skill:"フェアリーダンス",evolution:"天翔妖精",desc:"小さな羽と緑の髪が特徴の風妖精。誰よりも速く動き、連続攻撃を得意とする。"},
 {id:"gaia",art:"assets/characters/gaia-transparent.png",name:"ガイア",element:"土",rarity:"SR",species:"大地精霊族",role:"防御型",emoji:"🪨",color:"linear-gradient(145deg,#e8e0c8,#b8c59b)",level:1,xp:0,hp:180,atk:21,def:42,spd:12,skill:"大地の守り",evolution:"天地母神",desc:"大地の結晶を身にまとった守護者。寡黙だが、仲間を守る意志は誰よりも強い。"},
 {id:"lumie",art:"assets/characters/lumie-transparent.png",name:"ルミエ",element:"光",rarity:"SSR",species:"天使族",role:"支援型",emoji:"👼",color:"linear-gradient(145deg,#fff4c7,#f6cf80)",level:1,xp:0,hp:135,atk:30,def:28,spd:25,skill:"星光の祝福",evolution:"星煌の女神",desc:"白い翼と金色の瞳を持つ天使。光の力で味方を癒やし、能力を高める。"},
 {id:"noctia",art:"assets/characters/noctia-transparent.png",name:"ノクティア",element:"闇",rarity:"SSR",species:"夜魔族",role:"特殊型",emoji:"🦇",color:"linear-gradient(145deg,#ded1f5,#9d83ca)",level:1,xp:0,hp:120,atk:36,def:22,spd:30,skill:"ナイトメア",evolution:"深淵の魔女",desc:"紫色の瞳と黒い翼を持つミステリアスな夜魔。毒や呪いを操る。"},
 {id:"moco",name:"モコ",element:"土",rarity:"N",species:"綿毛族",role:"防御型",emoji:"🐑",color:"linear-gradient(145deg,#f8edda,#e8d6ba)",level:1,xp:0,hp:110,atk:17,def:25,spd:15,skill:"ふわふわガード",evolution:"もこもこ姫",desc:"ふわふわの毛並みが自慢。のんびり屋で、守りの魔法が得意。"},
 {id:"riri",name:"リリィ",element:"水",rarity:"N",species:"花水族",role:"支援型",emoji:"🪷",color:"linear-gradient(145deg,#fce0ef,#f5a8cf)",level:1,xp:0,hp:95,atk:19,def:18,spd:25,skill:"花びらの舞",evolution:"蓮華姫",desc:"水辺に咲く花から生まれた小さな精霊。花びらで仲間を応援する。"},
 {id:"pico",name:"ピコ",element:"風",rarity:"R",species:"小竜族",role:"攻撃型",emoji:"🐉",color:"linear-gradient(145deg,#e1e7ff,#a9b5ef)",level:1,xp:0,hp:100,atk:29,def:16,spd:31,skill:"つむじ風",evolution:"蒼天竜姫",desc:"まだ幼い風竜。好奇心旺盛で、空を飛ぶ練習をしている。"},
 {id:"karin",name:"カリン",element:"火",rarity:"R",species:"花火族",role:"攻撃型",emoji:"🎇",color:"linear-gradient(145deg,#ffe0c5,#f5a16d)",level:1,xp:0,hp:105,atk:32,def:17,spd:24,skill:"花火ショット",evolution:"焔華姫",desc:"花火の魔力を宿した少女。明るく、戦いでも派手な技を好む。"},
 {id:"selene",name:"セレネ",element:"光",rarity:"SR",species:"月光族",role:"支援型",emoji:"🌙",color:"linear-gradient(145deg,#fff4db,#e6d4a9)",level:1,xp:0,hp:118,atk:25,def:27,spd:26,skill:"月のベール",evolution:"月冠の聖女",desc:"月明かりから生まれた静かな少女。味方の心を落ち着かせる。"},
 {id:"yami",name:"クロエ",element:"闇",rarity:"N",species:"影猫族",role:"速度型",emoji:"🐈‍⬛",color:"linear-gradient(145deg,#e3d9ef,#b6a4cb)",level:1,xp:0,hp:92,atk:25,def:15,spd:35,skill:"シャドウクロー",evolution:"宵闇猫姫",desc:"影をすり抜ける小さな猫の魔物。いたずら好きで素早い。"}
];
const enemiesBase = [{name:"森のスライム",emoji:"🟢",hp:58,atk:13,def:5,xp:18,gold:35},{name:"迷いキノコ",emoji:"🍄",hp:72,atk:15,def:7,xp:22,gold:42},{name:"こもれびウルフ",emoji:"🐺",hp:95,atk:20,def:9,xp:30,gold:55}];
let state, battle, activeFilter="all", toastTimer;
function freshState(){return {version:1,gems:1000,gold:5000,wins:0,owned:["freina","milfi","sylphy"].map(id=>({...starterData.find(m=>m.id===id),uid:id+"-"+Math.random().toString(36).slice(2,7)})),party:[],dex:["freina","milfi","sylphy"],quest:1};}
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>req.result.createObjectStore(DB_STORE);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function save(){try{const db=await openDB();await new Promise((res,rej)=>{const tx=db.transaction(DB_STORE,"readwrite");tx.objectStore(DB_STORE).put(state,"save");tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});db.close();}catch(e){localStorage.setItem("monsteria-fallback",JSON.stringify(state));}}
async function load(){try{const db=await openDB();const data=await new Promise((res,rej)=>{const req=db.transaction(DB_STORE).objectStore(DB_STORE).get("save");req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);});db.close();if(data)return data;}catch(e){}try{return JSON.parse(localStorage.getItem("monsteria-fallback"));}catch(e){return null;}}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2100);}
function owned(uid){return state.owned.find(m=>m.uid===uid);}
function getMonster(uid){return owned(uid);}
function partyMembers(){return state.party.map(owned).filter(Boolean);}
function ensureParty(){state.party=state.party.filter(uid=>owned(uid));for(const m of state.owned){if(state.party.length>=4)break;if(!state.party.includes(m.uid))state.party.push(m.uid);}state.party=state.party.slice(0,4);}
function showScreen(id){$$(".screen").forEach(s=>s.classList.toggle("active",s.id===id));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.go===id || (id==="detail"&&b.dataset.go==="monsters")));window.scrollTo({top:0,behavior:"smooth"});if(id==="home")renderHome();if(id==="monsters")renderMonsters();if(id==="breed")renderEvolution();if(id==="battle")renderBattle();}
function renderHome(){$("#gold").textContent=state.gold.toLocaleString();$("#gems").textContent=state.gems.toLocaleString();$("#owned-count").textContent=state.owned.length;$("#dex-count").textContent=state.dex.length;$("#wins").textContent=state.wins;$("#home-party").innerHTML=partyMembers().map(m=>`<div class="party-mini"><div class="avatar">${m.art?`<img src="${m.art}" alt="${m.name}">`:m.emoji}</div><b>${m.name}</b><small>Lv.${m.level}</small></div>`).join("");$("#profile-owned").textContent=state.owned.length+"体";$("#profile-dex").textContent=state.dex.length+"体";$("#profile-wins").textContent=state.wins+"回";}
function renderMonsters(){const list=state.owned.filter(m=>activeFilter==="all"||m.element===activeFilter);$("#monster-grid").innerHTML=list.map(m=>`<button class="monster-card" data-uid="${m.uid}"><div class="monster-art" style="background:${m.color}"><span class="monster-element-badge">${m.emoji} ${m.element}</span><span class="monster-rarity-badge">${m.rarity}</span>${m.art?`<img class="monster-card-image" src="${m.art}" alt="${m.name}" loading="lazy">`:`<span class="monster-emoji">${m.emoji}</span>`}<span class="monster-art-halo"></span></div><div class="card-info"><div class="card-top"><b>${m.name}</b><span class="monster-owned-mark">所持中</span></div><div class="card-meta"><span>${m.role}</span><span class="level-tag">Lv.${m.level}</span></div></div></button>`).join("")||'<p class="footnote">この属性の仲間はまだいません。</p>';$(".monster-card").forEach(b=>b.onclick=()=>showDetail(b.dataset.uid));}
function showDetail(uid){const m=owned(uid);if(!m)return;$("#detail-content").innerHTML=`<div class="detail-hero" style="background:${m.color}">${m.art?`<img class="detail-character-image" src="${m.art}" alt="${m.name}">`:`<div class="big-emoji">${m.emoji}</div>`}<div class="detail-badges"><span>${m.element}属性</span><span>${m.rarity}</span><span>${m.species}</span></div><h2>${m.name}</h2><p>${m.desc}</p></div><div class="detail-stats"><h3>ステータス　Lv.${m.level}</h3>${[["HP",m.hp],["攻撃",m.atk],["防御",m.def],["素早さ",m.spd]].map(([n,v])=>`<div class="stat-row"><span>${n}</span><div class="bar"><i style="width:${Math.min(100,v/2)}%"></i></div><b>${v}</b></div>`).join("")}<p class="footnote">得意技：${m.skill}　/　経験値 ${m.xp}/${m.level*20}</p></div><div class="detail-actions"><button class="secondary" id="party-toggle">${state.party.includes(uid)?"編成から外す":"パーティーに編成"}</button><button class="primary" id="train-one">経験値を与える</button></div>`;$("#party-toggle").onclick=()=>{if(state.party.includes(uid)){state.party=state.party.filter(x=>x!==uid);}else if(state.party.length<4){state.party.push(uid);}else{toast("パーティーは最大4体です");return;}save();showDetail(uid);};$("#train-one").onclick=()=>{if(state.gold<100){toast("ゴールドが足りません");return;}state.gold-=100;gainXP(m,15);save();showDetail(uid);toast(m.name+"が経験値を獲得！");};showScreen("detail");}
function gainXP(m,amount){m.xp+=amount;while(m.xp>=m.level*20&&m.level<50){m.xp-=m.level*20;m.level++;m.hp+=8;m.atk+=3;m.def+=2;m.spd+=1;toast(m.name+"がレベルアップ！ Lv."+m.level);}if(m.level>=50)m.xp=0;}
function renderEvolution(){const eligible=state.owned.filter(m=>m.level>=10&&!m.evolved);$("#evolution-list").innerHTML=eligible.length?eligible.map(m=>`<div class="evo-row"><span class="evo-emoji">${m.emoji}</span><div><b>${m.name}</b><small>進化先：${m.evolution||"上位種"}</small></div><button data-evo="${m.uid}">進化 800G</button></div>`).join(""):'<p class="footnote">レベル10以上になると、ここに進化できる仲間が表示されます。バトルや育成でレベルを上げよう！</p>';$$("[data-evo]").forEach(b=>b.onclick=()=>evolve(b.dataset.evo));}
function evolve(uid){const m=owned(uid);if(!m||m.evolved)return;if(state.gold<800){toast("ゴールドが足りません");return;}state.gold-=800;m.evolved=true;m.rarity=m.rarity==="N"?"R":m.rarity==="R"?"SR":m.rarity==="SR"?"SSR":"UR";m.level+=1;m.hp+=25;m.atk+=8;m.def+=7;m.spd+=4;m.name=m.evolution||m.name+"・進化";m.emoji="🌟";m.color="linear-gradient(145deg,#fff0bd,#d5b8ff)";save();renderEvolution();toast(m.name+"に進化した！");}
let battleActorIndex = 0;
function startBattle(){
 const overlay=$("#victory-overlay");if(overlay)overlay.classList.add("hidden");
 const team=partyMembers();
 const e=enemiesBase[Math.floor(Math.random()*enemiesBase.length)];
 battle={enemy:{...e,hpNow:e.hp,maxHp:e.hp},turn:"player",guard:false,over:false,log:"野生の"+e.name+"が現れた！"};
 battleActorIndex=Math.min(battleActorIndex,Math.max(0,team.length-1));
 renderBattle();
}
function battleEffect(kind,actor){
 const arena=$(".battle-arena");
 if(!arena)return;
 arena.querySelectorAll(".battle-fx,.battle-cutin").forEach(x=>x.remove());
 const fx=document.createElement("div");
 fx.className="battle-fx "+kind;
 fx.innerHTML=kind==="ultimate" ? '<div class="fx-flash"></div><div class="fx-ring"></div><div class="fx-rays">✦ ✧ ✦</div>' : '<div class="fx-slash">✦</div><div class="fx-burst">✧</div>';
 arena.appendChild(fx);
 if(kind==="ultimate"){
  const cut=document.createElement("div");cut.className="battle-cutin";
  cut.innerHTML=(actor.art?'<img src="'+actor.art+'" alt="">':'<span>'+actor.emoji+'</span>')+'<strong>'+actor.name+'</strong><small>'+actor.skill+'</small>';
  arena.appendChild(cut);
 }
 setTimeout(()=>{
  const ally=arena.querySelector(".ally-side .duel-portrait");
  const enemy=arena.querySelector(".enemy-side .duel-portrait");
  const target=kind==="enemy-hit"?ally:ally;
  if(target){target.classList.remove("motion-attack","motion-guard","motion-hit","motion-skill");void target.offsetWidth;target.classList.add(kind==="enemy-hit"?"motion-hit":kind==="guard"?"motion-guard":kind==="ultimate"?"motion-skill":"motion-attack");}
  if(kind!=="enemy-hit"&&enemy){enemy.classList.remove("motion-hit");void enemy.offsetWidth;enemy.classList.add("motion-hit");}
 },40);
 setTimeout(()=>{fx.remove();arena.querySelectorAll(".battle-cutin").forEach(x=>x.remove());},kind==="ultimate"?1150:650);
}
function renderBattle(){
 if(!battle)startBattle();
 const team=partyMembers();
 if(!team.length){$("#enemy-row").innerHTML='<p class="footnote">仲間を編成してね。</p>';$("#battle-party").innerHTML="";return;}
 battleActorIndex=Math.max(0,Math.min(battleActorIndex,team.length-1));
 const m=team[battleActorIndex],e=battle.enemy;
 $("#enemy-row").innerHTML='<div class="duel-side enemy-side"><div class="duel-name">WILD · '+e.name+'</div><div class="duel-portrait enemy-portrait">'+e.emoji+'</div><div class="duel-hp"><i style="width:'+Math.max(0,e.hpNow/e.maxHp*100)+'%"></i></div><small>HP '+Math.max(0,e.hpNow)+' / '+e.maxHp+'</small></div>';
 $("#battle-party").innerHTML='<div class="duel-side ally-side"><div class="duel-name">'+m.name+' · Lv.'+m.level+'</div><div class="duel-portrait">'+(m.art?'<img src="'+(m.id==="freina"?"assets/characters/無題541_20261220184259.png":m.art)+'" alt="'+m.name+'">':m.emoji)+'</div><div class="duel-hp ally-hp"><i style="width:'+Math.max(0,m.hp/m.maxHp*100)+'%"></i></div><small>HP '+m.hp+' / '+m.maxHp+'</small></div><div class="duel-roster">'+team.map((x,i)=>'<button class="duel-switch '+(i===battleActorIndex?'selected':'')+'" data-duel-index="'+i+'">'+x.name+'</button>').join("")+'</div>';
 $$(".duel-switch").forEach(b=>b.onclick=()=>{if(battle.turn!=="player"||battle.over)return;battleActorIndex=Number(b.dataset.duelIndex);renderBattle();});
 $("#battle-status").textContent=battle.over?"勝利！":battle.turn==="player"?"あなたのターン："+m.name:"敵のターン…";
 $("#battle-log").textContent=battle.log||"行動を選んでね。";
 ["#attack-btn","#skill-btn","#guard-btn"].forEach(s=>$(s).disabled=battle.over||battle.turn!=="player");
 $("#new-battle-btn").disabled=false;
 $("#new-battle-btn").innerHTML=battle.over?(battle.turn==="over"&&battle.log.startsWith("勝利")?"➡️<span>次のバトルへ</span>":"🔄<span>再挑戦</span>"):"🔄<span>バトル再開</span>";
 $("#attack-btn").innerHTML='⚔️<span>攻撃</span>';
 $("#skill-btn").innerHTML='🌟<span>必殺技</span>';
 $("#guard-btn").innerHTML='🛡️<span>防御</span>';
}
function battleAction(kind){
 if(!battle||battle.over||battle.turn!=="player")return;
 const team=partyMembers();if(!team.length)return;
 const m=team[battleActorIndex],e=battle.enemy;
 if(kind==="guard"){
  battle.guard=true;battle.log=m.name+"は身構えた！ 次の敵の攻撃を大幅に軽減する。";battleEffect("guard",m);
 }else{
  const ultimate=kind==="skill";
  const base=ultimate?m.atk*2.25:m.atk;
  const damage=Math.max(1,Math.floor(base-e.def*(ultimate?0.45:0.8)));
  e.hpNow=Math.max(0,e.hpNow-damage);
  battleEffect(ultimate?"ultimate":"slash",m);
  battle.log=(ultimate?m.name+"の必殺技「"+m.skill+"」！ ":""+m.name+"の通常攻撃！ ")+damage+"ダメージ！";
  const log=document.createElement("div");log.className="battle-damage "+(ultimate?"critical":"");log.textContent="-"+damage;$(".battle-arena").appendChild(log);setTimeout(()=>log.remove(),850);
 }
 renderBattle();
 if(e.hpNow<=0){
  battle.over=true;battle.turn="over";
  const xp=e.xp||20,gold=e.gold||30;
  gainXP(m,xp);state.gold+=gold;state.wins++;state.quest++;state.gems+=20;
  battle.log="勝利！ "+m.name+"は経験値"+xp+"・"+gold+"G・ジェム20を獲得！";
  save();renderHome();renderBattle();$("#battle-status").textContent="VICTORY ✦ 勝利！";setTimeout(()=>{if(battle&&battle.over&&battle.log.startsWith("勝利"))$("#victory-overlay").classList.remove("hidden");},kind==="skill"?1250:750);return;
 }
 battle.turn="enemy";renderBattle();
 setTimeout(()=>{
  if(!battle||battle.over)return;
  const target=owned(m.uid);
  const raw=Math.max(3,e.atk-Math.floor(target.def*0.45));
  const damage=Math.max(1,Math.floor(raw*(battle.guard?0.35:1)));
  target.hp=Math.max(0,target.hp-damage);battle.guard=false;
  battleEffect("enemy-hit",target);
  battle.log=e.name+"の反撃！ "+target.name+"に"+damage+"ダメージ！";
  if(target.hp<=0){battle.over=true;battle.turn="over";battle.log=target.name+"は倒れてしまった…。再挑戦してね。";}
  else battle.turn="player";
  save();renderBattle();
  if(battle.over)$("#battle-status").textContent="DEFEAT · 敗北";
 },750);
}
function summonOne(){if(state.gems<300){toast("ジェムが足りません");return;}state.gems-=300;const r=Math.random()*100;let rarity=r<1?"UR":r<10?"SSR":r<30?"SR":r<60?"R":"N";const pool=starterData.filter(m=>m.rarity===rarity);const template=pool[Math.floor(Math.random()*pool.length)]||starterData[Math.floor(Math.random()*starterData.length)];const m={...template,uid:template.id+"-"+Math.random().toString(36).slice(2,8),level:1,xp:0};state.owned.push(m);if(!state.dex.includes(m.id))state.dex.push(m.id);save();$("#summon-result").innerHTML=`${m.art?`<img class="summon-character-image" src="${m.art}" alt="${m.name}">`:`<div class="reveal-emoji">${m.emoji}</div>`}<b>${m.name} が仲間になった！</b><p>${m.element}属性 · ${m.rarity} · ${m.species}</p>`;$("#gems").textContent=state.gems.toLocaleString();renderHome();}
function summonTen(){if(state.gems<3000){toast("ジェムが足りません");return;}for(let i=0;i<10;i++){state.gems-=300;const r=Math.random()*100;let rarity=r<1?"UR":r<10?"SSR":r<30?"SR":r<60?"R":"N";const pool=starterData.filter(m=>m.rarity===rarity);const t=pool[Math.floor(Math.random()*pool.length)]||starterData[0];state.owned.push({...t,uid:t.id+"-"+Math.random().toString(36).slice(2,8),level:1,xp:0});if(!state.dex.includes(t.id))state.dex.push(t.id);}save();$("#summon-result").textContent="10体の仲間を召喚したよ！ モンスター一覧で確認してね。";$("#gems").textContent=state.gems.toLocaleString();renderHome();}
function bind(){ $$("[data-go]").forEach(b=>b.addEventListener("click",()=>showScreen(b.dataset.go)));$$(".filter").forEach(b=>b.onclick=()=>{activeFilter=b.dataset.filter;$$(".filter").forEach(x=>x.classList.toggle("active",x===b));renderMonsters();});$("#attack-btn").onclick=()=>battleAction("attack");$("#skill-btn").onclick=()=>battleAction("skill");$("#guard-btn").onclick=()=>battleAction("guard");$("#new-battle-btn").onclick=()=>{startBattle();};$("#victory-next-btn").onclick=()=>startBattle();$("#single-summon").onclick=summonOne;$("#ten-summon").onclick=summonTen;$("#reset-save").onclick=async()=>{if(confirm("セーブデータを初期化しますか？")){state=freshState();ensureParty();await save();renderHome();toast("初期化しました");showScreen("home");}};$("#modal-close").onclick=()=>$("#modal").classList.add("hidden");}
async function init(){
 state=await load()||freshState();
 // Migrate older saves: attach current artwork data without overwriting player progress.
 state.owned=(state.owned||[]).map(m=>{const base=starterData.find(x=>x.id===m.id);const merged=base?{...base,...m,art:base.art||m.art}:m;merged.maxHp=merged.maxHp||merged.hp;return merged;});
 // Make the six launch characters visible in the collection, preserving existing progress.
 for(const base of starterData){if(!state.owned.some(m=>m.id===base.id)){state.owned.push({...base,uid:base.id+"-"+Math.random().toString(36).slice(2,7)});}if(!state.dex.includes(base.id))state.dex.push(base.id);}
 ensureParty();await save();bind();renderHome();showScreen("home");startBattle();if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
}
init();

// iPhone Safariの拡大操作を抑制
let lastTouchEnd = 0;

document.addEventListener("touchend", (event) => {
  const now = Date.now();

  if (now - lastTouchEnd <= 350) {
    event.preventDefault();
  }

  lastTouchEnd = now;
}, { passive: false });

// ピンチ操作による拡大を抑制
["gesturestart", "gesturechange", "gestureend"].forEach(type => {
  document.addEventListener(type, event => {
    event.preventDefault();
  }, { passive: false });
});
