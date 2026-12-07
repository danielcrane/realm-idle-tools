/* Winter Wonderland economy and expected drops. */
const EventModel = (() => {
  const hoursPerMonth = 365.2425 / 12 * 24;

  function rate(drop, kills, luck=1, doubleChance=0, elf=false){
    const chance=Math.min(1,drop.c*luck);
    const [low,high]=drop.q;
    let quantity=(low+high)/2;
    if(elf&&drop.item==='Snowflake'){
      let total=0;
      for(let n=low;n<=high;n++)total+=Math.round(n*1.2);
      quantity=total/(high-low+1);
    }
    return {chance,perHour:kills*chance*quantity*(1+doubleChance/100)};
  }

  function passiveGiftRate(winter,reindeer){
    return 3600000/winter.threshold*(reindeer?1.25:1);
  }

  function lodgeBonus(winter, kills){
    return winter.lodge.findLast(tier=>kills>=tier.kills)??{drop:0,cheer:0,warmth:0,walk:0};
  }

  function dropLuck(winter,{luck=1,lodgeKills=0,grace=false,pet}={}){
    return luck*(1+lodgeBonus(winter,lodgeKills).drop)*(grace?1+winter.grace.luck:1)*(pet==='penguin'?1+winter.penguinLuck:1);
  }

  function loot(winter,monster,options){
    const {kills,doubleChance,pet,highestZone,grace,whistle,community}=options;
    const luck=dropLuck(winter,options);
    const zones=Object.keys(winter.zones);
    const unlocked=zones.slice(0,zones.indexOf(highestZone)+1);
    const direct=monster.drops.map(drop=>{
      const requires=drop.zone&&!unlocked.includes(drop.zone)?winter.zones[drop.zone]:null;
      return {name:drop.item,requires,...rate(drop,kills,requires?0:luck*(community?1.05:1),doubleChance,pet==='elf')};
    });
    const pets=monster.pets.map(({name,chance,recolor})=>{
      const boosted=Math.min(1,chance*luck*(whistle?1+winter.petWhistle:1)*(grace&&recolor?1+winter.grace.ice_pets:1));
      return {name,chance:boosted,perHour:kills*boosted};
    });
    return [...direct,{name:'Christmas Gear Roll',chance:monster.gearChance,perHour:kills*monster.gearChance},...pets];
  }

  function treatEffects(winter,tier){
    const stats=winter.tiers[tier];
    return winter.treatStats.map(({kind,name,effect})=>({
      name,effect,pct:Math.round(stats[kind]*100),
      ...(kind==='dmg'||kind==='xp'?{winterEffect:kind==='dmg'?'Warmth':'Cheer',winterPct:Math.round(stats.dmg*100)}:{}),
      ...(kind==='thieve'?{successPct:Math.round(stats[kind]*60)}:{})
    }));
  }

  function treats(winter,monster,{months,kills,luck,doubleChance,treat}){
    const tier=monster.drops.find(d=>winter.treats.some(n=>d.item.endsWith(' '+n))).item.split(' ')[0];
    const minutes=winter.tiers[tier].mins;
    const wanted=treat?[treat]:winter.treats;
    const rows=wanted.map(name=>{
      const drop=monster.drops.find(d=>d.item===tier+' '+name);
      const quantity=Math.ceil(months*hoursPerMonth*60/minutes);
      const {chance,perHour}=rate(drop,kills,luck,doubleChance);
      return {name,quantity,chance,perHour,hours:quantity===0?0:perHour?quantity/perHour:Infinity};
    });
    return {tier,minutes,rows,hours:Math.max(...rows.map(row=>row.hours))};
  }

  function duration(hours){
    if(!Number.isFinite(hours))return '—';
    const minutes=Math.ceil(hours*60-1e-9);
    const parts=[];
    if(minutes>=1440)parts.push(Math.floor(minutes/1440).toLocaleString()+'d');
    if(minutes%1440>=60)parts.push(Math.floor(minutes%1440/60)+'h');
    if(minutes%60||!parts.length)parts.push(minutes%60+'m');
    return parts.join(' ');
  }

  return {rate,passiveGiftRate,lodgeBonus,dropLuck,loot,treatEffects,treats,duration};
})();
if(typeof module!=='undefined')module.exports=EventModel;

