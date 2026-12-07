/* Winter Wonderland planner. All calculations stay on this page. */
(() => {
  'use strict';
  const {winter}=EventData;
  const $=id=>document.getElementById(id);
  const format=(value,digits=2)=>value.toLocaleString('en-GB',{maximumFractionDigits:digits});
  const number=id=>{const el=$(id);return el.checkValidity()?el.valueAsNumber||0:0;};
  const lodgeKills=new Map();
  const conditions=monster=>({luck:number('winter-luck'),doubleChance:number('winter-double'),lodgeKills:lodgeKills.get(monster.id)||0,
    grace:$('winter-grace').checked,community:$('winter-community').checked,whistle:$('winter-whistle').checked,
    pet:$('winter-pet').value,highestZone:$('winter-unlocked').value});
  const pct=x=>format(x*100,4)+'%';
  function artwork(src,size=24){
    const image=document.createElement('img');
    Object.assign(image,{src,alt:'',width:size,height:size});
    return image;
  }
  function itemLabel(name, text=name){
    const line=document.createElement('span');
    line.className='winter-item';
    line.append(artwork(winter.icons[name]),text);
    return line;
  }

  for(const monster of winter.monsters)$('winter-target').add(new Option(monster.name,monster.id));
  for(const [id,name] of Object.entries(winter.zones))$('winter-unlocked').add(new Option(name,id));
  for(const name of winter.treats)$('treat-target').add(new Option(name,name));

  function renderTreatGuide(){
    const tier=document.querySelector('[name="treat-tier"]:checked').value;
    $('treat-guide-meta').textContent=winter.tiers[tier].mins+' minutes per treat · '+format(winter.treatPrices[tier])+' Gifts each';
    $('treat-guide-items').replaceChildren(...EventModel.treatEffects(winter,tier).map(effect=>{
      const item=document.createElement('li');
      item.className='treat-guide-item';
      const name=document.createElement('strong');
      name.textContent=effect.name;
      const bonuses=['+'+effect.pct+'% '+effect.effect];
      if(effect.winterEffect)bonuses.push('+'+effect.winterPct+'% '+effect.winterEffect+' in Winter Wonderland');
      if(effect.successPct)bonuses.push('+'+effect.successPct+'% Thieving Success');
      const list=document.createElement('div');
      list.className='treat-guide-bonuses';
      for(const text of bonuses){
        const bonus=document.createElement('span');
        bonus.className='treat-guide-bonus';
        bonus.textContent=text;
        list.append(bonus);
      }
      item.append(artwork(winter.icons[effect.name],36),name,list);
      return item;
    }));
  }
  function renderBossGuide(){
    const boss=winter.monsters.at(-1);
    const shopExamples=[];
    for(const estimate of winter.bossEstimates){
      const {label,hours,cheer,warmth,snowflakes,killsPerHour,luck,gear,stages}=estimate;
      const month=EventModel.treats(winter,boss,{months:1,kills:killsPerHour,luck,doubleChance:0,treat:''});
      const cocoa=month.rows.find(treat=>treat.name==='Hot Cocoa');
      const giftDrop=boss.drops.find(drop=>drop.item==='Christmas Gift');
      const shopPerHour=(EventModel.rate(giftDrop,killsPerHour).perHour+EventModel.passiveGiftRate(winter,false))/winter.treatPrices.Grand;
      const slower=month.rows.filter(treat=>treat!==cocoa);
      const withShop=slower.reduce((total,treat)=>total+treat.quantity,0)/
        (slower.reduce((total,treat)=>total+treat.perHour,0)+shopPerHour);
      shopExamples.push(format(withShop,1)+' h '+(luck===1?'at base drop rate':'with VIP and VIP+'));
      const row=$('boss-estimates').insertRow();
      const title=document.createElement('th');
      title.scope='row';
      title.textContent=label;
      row.append(title);
      for(const value of [format(hours,0)+' h',format(killsPerHour,0),format(cocoa.hours,1)+' h',format(month.hours,1)+' h']){
        row.insertCell().textContent=value;
      }

      const panel=document.createElement('article');
      const heading=document.createElement('h3');
      heading.textContent=label;
      const stats=document.createElement('p');
      stats.append(format(cheer)+' Cheer · '+format(warmth)+' Warmth · ',itemLabel('Snowflake',format(snowflakes)+' Snowflakes'));
      const items=document.createElement('dl');
      items.className='boss-gear-list';
      for(const [slot,{set,rarity}] of Object.entries(gear)){
        const name=document.createElement('dt');
        name.textContent=slot==='weapon'?'Blade':slot[0].toUpperCase()+slot.slice(1);
        const grade=document.createElement('dd');
        grade.textContent=set+' · '+rarity;
        items.append(name,grade);
      }
      const route=document.createElement('p');
      route.className='winter-note';
      route.textContent=stages.map(stage=>stage.name.replace(/^Jolly /,'')).join(' → ');
      panel.append(heading,stats,items,route);
      $('boss-gear').append(panel);
    }
    $('boss-shop-estimate').textContent='Spend your earned Gifts on the four slower Grand treats, and the all-five estimate drops to '+shopExamples.join(' or ')+'.';
  }

  const comparisons=winter.monsters.map(monster=>{
    const row=document.createElement('tr');
    const label=document.createElement('th');
    label.scope='row';
    const name=document.createElement('span');
    name.textContent=monster.name;
    label.append(artwork(monster.image,40),name);
    row.append(label);
    const tier=row.insertCell();
    const kph=document.createElement('input');
    Object.assign(kph,{type:'number',min:0,max:6000,step:'any',placeholder:'0'});
    kph.setAttribute('aria-label',monster.name+' kills per hour');
    row.insertCell().append(kph);
    const avg=row.insertCell();
    const time=row.insertCell();
    time.className='treat-time';
    $('treat-rows').append(row);
    kph.addEventListener('input',()=>{
      if(monster.id===$('winter-target').value)$('winter-kph').value=kph.value;
      renderFarm();
      renderLoot();
    });
    return {monster,row,tier,kph,avg,time};
  });

  function renderFarm(){
    const months=number('treat-months'),treat=$('treat-target').value;
    $('treat-target-art').src=winter.icons[treat||'Christmas Gift'];
    const plans=comparisons.map(view=>{
      const settings=conditions(view.monster);
      const luck=EventModel.dropLuck(winter,settings)*(settings.community?1.05:1);
      return {...view,plan:EventModel.treats(winter,view.monster,{
        months,treat,kills:view.kph.checkValidity()?view.kph.valueAsNumber||0:0,doubleChance:settings.doubleChance,luck
      })};
    });
    const best=Math.min(...plans.map(p=>p.plan.hours));
    for(const {row,tier,avg,time,plan} of plans){
      tier.textContent=plan.tier+' · '+plan.minutes+' min';
      avg.replaceChildren(...plan.rows.map(({name,perHour})=>itemLabel(
        plan.tier+' '+name,name+' '+format(perHour,3)+'/h'
      )));
      row.classList.toggle('fastest',Number.isFinite(best)&&plan.hours===best&&months>0);
      time.textContent=EventModel.duration(plan.hours);
    }
    const fastest=plans.find(p=>Number.isFinite(best)&&p.plan.hours===best);
    $('treat-summary').textContent=fastest&&months>0?
      fastest.monster.name+' has the shortest estimate at your entered rates: '+EventModel.duration(best)+'.':
      'Enter your kills per hour for any monsters you want to compare.';
    document.querySelectorAll('[data-months]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.months)===months)));
  }

  function renderLoot(){
    const monster=winter.monsters.find(m=>m.id===$('winter-target').value);
    const settings=conditions(monster),{pet}=settings,kills=number('winter-kph');
    const perHour=EventModel.passiveGiftRate(winter,pet==='reindeer');
    $('winter-target-art').src=monster.image;
    $('winter-pet-art').replaceChildren(...(pet==='elf'?[artwork(winter.icons.Elf)]:pet==='reindeer'?
      [artwork(winter.icons.Reindeer),artwork(winter.icons['Ice Reindeer'])]:pet==='penguin'?[artwork(winter.icons.Penguin)]:[]));
    $('winter-rates').replaceChildren(itemLabel('Christmas Gift',format(perHour)+' passive Gifts per credited hour, plus Gifts from kills.'));
    const lodge=EventModel.lodgeBonus(winter,settings.lodgeKills);
    $('winter-lodge-status').textContent=lodge.drop||lodge.cheer||lodge.warmth||lodge.walk?
      `${monster.name} milestones give +${pct(lodge.drop)} drop chance, +${pct(lodge.cheer)} Cheer, +${pct(lodge.warmth)} Warmth and ${pct(lodge.walk)} toward zone walk reduction.`:'';
    const drops=EventModel.loot(winter,monster,{...settings,kills});
    $('winter-drops').replaceChildren(...drops.map(({name,chance,perHour,requires})=>{
      const row=document.createElement('tr');
      const label=document.createElement('th');
      label.scope='row';
      label.append(itemLabel(name));
      if(requires){
        const lock=document.createElement('small');lock.className='winter-requirement';lock.textContent='Requires '+requires;label.append(lock);
      }
      row.append(label);
      row.insertCell().textContent=requires?'—':pct(chance);
      row.insertCell().textContent=requires?'—':format(perHour,4);
      return row;
    }));
  }

  for(const input of document.querySelectorAll('[name="treat-tier"]'))input.addEventListener('change',renderTreatGuide);
  for(const id of ['treat-months','treat-target'])$(id).addEventListener('input',renderFarm);
  for(const button of document.querySelectorAll('[data-months]'))button.addEventListener('click',()=>{
    $('treat-months').value=button.dataset.months;
    renderFarm();
  });
  for(const id of ['winter-luck','winter-double','winter-grace','winter-community','winter-pet'])$(id).addEventListener('input',()=>{renderFarm();renderLoot();});
  for(const id of ['winter-unlocked','winter-whistle'])$(id).addEventListener('input',renderLoot);
  $('winter-target').addEventListener('input',()=>{
    $('winter-kph').value=comparisons.find(v=>v.monster.id===$('winter-target').value).kph.value;
    $('winter-lodge-kills').value=lodgeKills.get($('winter-target').value)||0;
    renderLoot();
  });
  $('winter-kph').addEventListener('input',()=>{
    comparisons.find(v=>v.monster.id===$('winter-target').value).kph.value=$('winter-kph').value;
    renderFarm();
    renderLoot();
  });
  $('winter-lodge-kills').addEventListener('input',()=>{
    lodgeKills.set($('winter-target').value,number('winter-lodge-kills'));renderFarm();renderLoot();
  });
  renderTreatGuide();
  renderBossGuide();
  renderFarm();
  renderLoot();
})();

