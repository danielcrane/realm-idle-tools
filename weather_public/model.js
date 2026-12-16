(function(root){
  'use strict';
  const week=7*86400000,pageSize=4;
  const weekCount=Math.ceil(Date.UTC(2101,0,1)/week);
  const currentWeek=time=>Math.max(0,Math.min(weekCount-1,Math.floor(time/week)));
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
    if(!Array.isArray(data?.types)||!Array.isArray(data.weeks)||data.weeks.length!==weekCount)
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

  function periods(data,first,count){
    const rows=[];
    const limit=Math.min(first+count,data.weeks.length);
    for(let i=Math.max(0,first);i<limit;i++){
      rows.push({...data.types[data.weeks[i]],start:i*week,end:(i+1)*week});
    }
    return rows;
  }

  const model={weather,seasons,bonuses,validate,currentWeek,periods,week,pageSize};
  if(typeof module==='object')module.exports=model;
  else root.PublicWeather=model;
})(globalThis);
