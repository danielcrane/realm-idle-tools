/* Winter Wonderland planner. All calculations stay on this page. */
(() => {
  'use strict';
  const {winter}=EventData;
  const $=id=>document.getElementById(id);
  const format=(value,digits=2)=>value.toLocaleString('en-GB',{maximumFractionDigits:digits});
  const number=id=>{const el=$(id);return el.checkValidity()?el.valueAsNumber||0:0;};
  const conditions=()=>({luck:number('winter-luck'),doubleChance:number('winter-double')});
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
  for(const name of winter.treats)$('treat-target').add(new Option(name,name));

  function renderUnlock(){
    const balance=number('gift-balance');
    const {hours,perHour,remaining}=EventModel.unlock(winter,balance,$('gift-reindeer').checked);
    $('gift-countdown').textContent=remaining?EventModel.duration(hours):'Ready to Unlock';
    $('gift-progress').value=Math.min(balance,winter.globeCost);
    $('gift-progress-label').textContent=format(Math.min(balance,winter.globeCost))+' / '+format(winter.globeCost)+' Gifts';
    $('gift-detail').textContent=remaining?format(remaining)+' Gifts left at '+format(perHour)+' per credited hour.':'Buy the Snow Globe in the Christmas Event Shop.';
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
    const plans=comparisons.map(view=>({...view,plan:EventModel.treats(winter,view.monster,{
      months,treat,kills:view.kph.checkValidity()?view.kph.valueAsNumber||0:0,...conditions()
    })}));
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
    const kills=number('winter-kph'),{luck,doubleChance}=conditions(),pet=$('winter-pet').value;
    const {perHour}=EventModel.unlock(winter,0,pet==='reindeer');
    $('winter-target-art').src=monster.image;
    $('winter-pet-art').replaceChildren(...(pet==='elf'?[artwork(winter.icons.Elf)]:pet==='reindeer'?
      [artwork(winter.icons.Reindeer),artwork(winter.icons['Ice Reindeer'])]:[]));
    $('winter-rates').replaceChildren(itemLabel('Christmas Gift',format(perHour)+' passive Gifts per credited hour, plus Gifts from kills.'));
    const drops=monster.drops.map(drop=>[drop.item,EventModel.rate(drop,kills,luck,doubleChance,pet==='elf')]);
    for(const {name,chance} of [{name:'Christmas Gear Roll',chance:monster.gearChance},...monster.pets])drops.push([name,{chance,perHour:chance*kills}]);
    $('winter-drops').replaceChildren(...drops.map(([name,{chance,perHour}])=>{
      const row=document.createElement('tr');
      const label=document.createElement('th');
      label.scope='row';
      label.append(itemLabel(name));
      row.append(label);
      row.insertCell().textContent=pct(chance);
      row.insertCell().textContent=format(perHour,4);
      return row;
    }));
  }

  for(const id of ['gift-balance','gift-reindeer'])$(id).addEventListener('input',renderUnlock);
  for(const id of ['treat-months','treat-target'])$(id).addEventListener('input',renderFarm);
  for(const button of document.querySelectorAll('[data-months]'))button.addEventListener('click',()=>{
    $('treat-months').value=button.dataset.months;
    renderFarm();
  });
  for(const id of ['winter-luck','winter-double'])$(id).addEventListener('input',()=>{renderFarm();renderLoot();});
  $('winter-target').addEventListener('input',()=>{
    $('winter-kph').value=comparisons.find(v=>v.monster.id===$('winter-target').value).kph.value;
    renderLoot();
  });
  $('winter-kph').addEventListener('input',()=>{
    comparisons.find(v=>v.monster.id===$('winter-target').value).kph.value=$('winter-kph').value;
    renderFarm();
    renderLoot();
  });
  $('winter-pet').addEventListener('input',renderLoot);
  $('treat-prices').textContent=Object.entries(winter.treatPrices).map(([tier,price])=>tier+' '+format(price)).join(' · ')+' Gifts per treat';
  renderUnlock();
  renderFarm();
  renderLoot();
})();

