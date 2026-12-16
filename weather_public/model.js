(function(root){
  'use strict';
  const week=7*86400000;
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
    const start=data?.current?.start;
    if(!Number.isSafeInteger(start)||start%week!==0||data.validUntil!==start+week||
       !Number.isFinite(data.asOf)||data.asOf<start||data.asOf>=data.validUntil||
       !Array.isArray(data.history)||data.history.length!==3||
       !Array.isArray(data.upcoming)||data.upcoming.length!==4)throw Error('Invalid weekly update');
    const rows=[...data.history].reverse().concat(data.current,data.upcoming);
    for(const [i,row] of rows.entries()){
      if(row?.start!==start+(i-3)*week||row.end!==row.start+week||
         typeof row.weather!=='string'||!Object.hasOwn(weather,row.weather)||
         typeof row.season!=='string'||!Object.hasOwn(seasons,row.season))throw Error('Invalid weather period');
    }
    return data;
  }
  const model={weather,seasons,bonuses,validate};
  if(typeof module==='object')module.exports=model;
  else root.PublicWeather=model;
})(globalThis);
