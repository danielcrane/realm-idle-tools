(function(root){
  'use strict';
  const day=86400000,week=7*day;
  const min=Date.UTC(1970,0,1),max=Date.UTC(2100,11,31);
  const dateString=t=>new Date(t).toISOString().slice(0,10);
  const weather={
    sunny:{name:'Sunny',bonus:{'Melee Damage':8,Gold:6}},
    rain:{name:'Rain',bonus:{'Magic Damage':8,'Gathering Speed':6}},
    cloudy:{name:'Cloudy',bonus:{'Ranged Damage':8,'Production Speed':6}},
    foggy:{name:'Fog',bonus:{'Ranged Damage':8,'Thieving Success':6}},
    thunder:{name:'Thunderstorm',bonus:{'Magic Damage':8,'Divinity XP':6}},
    galewinds:{name:'Gale Winds',bonus:{'Melee Damage':8,'Gathering Speed':6}},
    snow:{name:'Snow',bonus:{'All Combat Damage':8,'Production Speed':6}},
    heatwave:{name:'Heatwave',bonus:{'All Combat Damage':8,'Double Monster Drops':5}}
  };
  const seasons={
    winter:{name:'Winter',bonus:{'Production Speed':5}},
    spring:{name:'Spring',bonus:{'Gathering Speed':5}},
    summer:{name:'Summer',bonus:{'Double Monster Drops':5}},
    fall:{name:'Fall',bonus:{'All XP':5}}
  };

  function bonuses(row){
    const result={...weather[row.weather].bonus};
    for(const [stat,amount] of Object.entries(seasons[row.season].bonus)){
      result[stat]=(result[stat]||0)+amount;
    }
    return result;
  }

  function validate(data){
    if(!Array.isArray(data?.types)||!Array.isArray(data.weeks)||data.weeks.length!==Math.floor(max/week)+1)
      throw Error('Invalid calendar length');
    for(const row of data.types){
      if(typeof row?.weather!=='string'||!Object.hasOwn(weather,row.weather)||
         typeof row.season!=='string'||!Object.hasOwn(seasons,row.season))throw Error('Unknown weather or season');
    }
    for(const i of data.weeks){
      if(!Number.isInteger(i)||i<0||i>=data.types.length)throw Error('Missing weather period');
    }
    return data;
  }

  function parseDate(value){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(value))throw Error('Choose both a start date and an end date.');
    const t=Date.parse(value+'T00:00:00Z');
    if(!Number.isFinite(t)||dateString(t)!==value)throw Error('Choose a valid calendar date.');
    if(t<min||t>max)throw Error('Choose dates between 1 January 1970 and 31 December 2100.');
    return t;
  }

  function selection(first,last){
    const start=parseDate(first),end=parseDate(last);
    if(end<start)throw Error('The end date must be on or after the start date.');
    if(end-start+day>3660*day)throw Error('Choose a range of 3,660 days or fewer.');
    return {start,end};
  }

  function shift(range,direction){
    const offset=direction*28*day;
    const start=range.start+offset,end=range.end+offset;
    return start<min||end>max?null:{start,end};
  }

  function today(now){
    const start=Math.min(max,Math.max(min,Math.floor(now/day)*day));
    return {start,end:Math.min(max,start+27*day)};
  }

  function periods(data,{start,end}){
    const rows=[];
    for(let i=Math.floor(start/week);i<=Math.floor(end/week);i++){
      rows.push({...data.types[data.weeks[i]],start:i*week,end:(i+1)*week});
    }
    return rows;
  }

  const model={weather,seasons,bonuses,validate,selection,shift,today,periods,dateString,day,week,min,max};
  if(typeof module==='object')module.exports=model;
  else root.PublicWeather=model;
})(globalThis);
