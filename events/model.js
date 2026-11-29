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

  function treatEffects(winter,tier){
    const stats=winter.tiers[tier];
    return winter.treatStats.map(({kind,name,effect})=>({
      name,effect,pct:Math.round(stats[kind]*100),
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

  return {rate,passiveGiftRate,treatEffects,treats,duration};
})();
if(typeof module!=='undefined')module.exports=EventModel;

