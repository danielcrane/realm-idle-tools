/* Shared scenario bonuses. Fractions internally, percentages in controls. */
(function(root){'use strict';
 const D=typeof module!=='undefined'?require('./progression-data.js'):root.ProgressionData;
 const keys={gather:'talentGather',proc:'talentProduction',sxp:'talentXP',div:'talentDivinity',dmg:'talentDamage',dr:'talentReduction',drop:'talentDrop'};
 const defaults={...Object.fromEntries(Object.values(keys).map(k=>[k,0])),guildBlessing:'none',guildPercent:2,guildXP:0,alphaHeart:false};
 const guildKinds={gather:'gspeed',proc:'pspeed',sxp:'sxp',div:'dxp',dmg:'dmg',drop:'drop',cxp:'cxp'};
 const maximumGuildXP=Math.round((Math.max(...D.guild.WEEK_XP)+3*(D.guild.STAR_AT.length-1)*D.guild.STAR_XP)*100);
 const clamp=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,+v)):a;
 const percent=(value,min,max)=>Number(clamp(value,min,max).toFixed(10));
 function normalize(raw={}){const o={...defaults};for(const t of D.talents)o[keys[t.id]]=Math.floor(clamp(raw[keys[t.id]]??0,0,t.max));o.guildBlessing=Object.hasOwn(D.guild.BLESS,raw.guildBlessing)?raw.guildBlessing:'none';o.guildPercent=percent(raw.guildPercent??2,2,6);o.guildXP=percent(raw.guildXP??0,0,maximumGuildXP);o.alphaHeart=raw.alphaHeart===true;return o;}
 function talents(raw){const p=normalize(raw);return Object.fromEntries(D.talents.map(t=>[t.id,p[keys[t.id]]]));}
 function guild(raw){const p=normalize(raw);return Object.fromEntries(Object.entries(guildKinds).map(([id,kind])=>[id,p.guildBlessing===kind?p.guildPercent/100:0]));}
 function bonus(raw,id){const p=normalize(raw),t=D.talents.find(t=>t.id===id);return (t?p[keys[id]]*t.per:0)+(guild(raw)[id]||0);}
 function imported(game,at){const w=Math.floor(at/604800000),o={...defaults};for(const t of D.talents)o[keys[t.id]]=game.talents?.[t.id]||0;const g=game.guild||{};if(+g.wid===w&&D.guild.BLESS[g.wk?.b]){o.guildBlessing=g.wk.b;o.guildPercent=(+g.wk.bp||.02)*100;}if(+g.bf?.w===w)o.guildXP=(+g.bf.xp||0)*100;o.alphaHeart=(game.hunter?.hearts||0)>0;return normalize(o);}
 function fields(raw,binding='id',group='all'){
  const p=normalize(raw),attr=k=>binding==='path'?`data-path="${k}"`:binding==='profile'?`data-edit="progression" data-key="${k}"`:`id="${k}"`;
  const label=(name,input)=>`<label class="field"><span>${name}</span>${input}</label>`;
  const talentFields=group==='account'?'':D.talents.map(t=>label(t.name+` Talent (0–${t.max})`,`<input ${attr(keys[t.id])} aria-label="${t.name} Talent" type="number" min="0" max="${t.max}" step="1" value="${p[keys[t.id]]}">`)).join('');
  const accountFields=group==='talents'?'':[
   label('Guild Blessing',`<select ${attr('guildBlessing')}><option value="none">None</option>${Object.entries(D.guild.BLESS).map(([id,[n]])=>`<option value="${id}" ${p.guildBlessing===id?'selected':''}>${n}</option>`).join('')}</select>`),
   label('Guild Blessing (%)',`<input ${attr('guildPercent')} type="number" min="2" max="6" step="any" value="${p.guildPercent}">`),
   label('Weekly Guild XP (%)',`<input ${attr('guildXP')} type="number" min="0" max="${maximumGuildXP}" step="any" value="${p.guildXP}">`),
   label('Alpha Heart',`<input ${attr('alphaHeart')} type="checkbox" ${p.alphaHeart?'checked':''}>`)
  ].join('');
  const note=group==='all'?'<p class="note muted">Record Talent levels and the active Guild bonuses. Talent and matching blessing add within their category; weekly Guild XP multiplies separately. These scenario selections stay fixed for the plan.</p>':'';
  return `<div class="form-grid fields progression-fields">${talentFields}${accountFields}</div>${note}`;
 }
 function huntShards(hp, stars, bonus=0, scout=false, alpha=stars>10){
  const low=alpha?10:1, high=alpha?30:3;
  const scale=D.hunter.multipliers[stars]*Math.max(1,hp*250/1200000)*(1+bonus);
  let sum=0;
  for(let quantity=low;quantity<=high;quantity++)sum+=Math.round(quantity*scale);
  return sum/(high-low+1)*(alpha?1:.02*stars)*(scout?1.25:1);
 }
 const huntStarCap=level=>Math.min(10,1+Math.floor(level/13));
 const typicalHuntKills=hp=>D.hunter.size*Math.max(60,Math.min(250,Math.round(1200000/hp/10)*10));
 const huntBaseXP=(xp,stars)=>Math.max(1,Math.round(xp*D.hunter.xpShare*D.hunter.multipliers[stars]));
 function huntPoints(master,stars,pointXP,{lengthRatio=1,trophy=false,masterPerk=false}={}){
  const floor=(master.pts+stars)*D.hunter.size*lengthRatio;
  return Math.floor(Math.max(floor,Math.floor(pointXP/2500))*(1+(trophy?.1:0)+(masterPerk?.1:0)));
 }
 function hunterGearBonuses(name, rarityMultiplier=1){
  const piece=D.hunter.gear.find(g=>g.name===name);
  return piece?piece.bonus.map(([kind,value])=>[kind,value*(1+(rarityMultiplier-1)*D.hunter.gearScale)]):[];
 }
 function hunt(raw,g,m){
  const level=raw.levels?.hunter??raw.hunterLevel??1,star=Math.floor(clamp(raw.hunterStars??0,0,12));
  const enabled=star>0&&!m?false:star>0&&!m._worldBoss&&Object.values(D.hunter.monsters).some(rows=>rows.some(x=>x.id===m.id));
  const bonuses={dmg:0,dr:0,xp:0,shards:0};
  for(const [slot,name] of Object.entries(g.equip||{})){
   const piece=D.hunter.gear.find(p=>p.name===name);
   if(!piece||(!raw.allowAboveLevelHunterGear&&piece.wear>level))continue;
   const multiplier=raw.rarityMultiplier?.(g.equippedRarity?.[slot]||1)??1;
   for(const [kind,value] of hunterGearBonuses(name,multiplier))bonuses[kind]+=value;
  }
  const potion=(g.activeEffects||[]).filter(e=>e.stat==='hunt_damage'&&e.msLeft>0).reduce((s,e)=>s+(e.value||0),0);
  return {enabled,stars:enabled?star:0,mult:enabled?D.hunter.multipliers[star]:1,incoming:enabled?(1+.2*star)*Math.max(0,1-bonuses.dr):1,damage:enabled?1+bonuses.dmg+potion+(raw.hunterApex?.05:0):1,xp:bonuses.xp,shards:bonuses.shards};
 }
 const api={data:D,keys,defaults,normalize,talents,guild,bonus,imported,fields,hunt,huntShards,hunterGearBonuses,huntStarCap,typicalHuntKills,huntBaseXP,huntPoints};if(typeof module!=='undefined')module.exports=api;else root.Progression=api;
})(globalThis);
