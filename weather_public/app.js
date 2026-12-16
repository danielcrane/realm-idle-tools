(() => {
  'use strict';
  const M=PublicWeather,$=id=>document.getElementById(id);
  const CACHE_KEY='realm-public-weather-static-v2';
  let snapshot=null,busy=false,boundaryTimer;
  const dates=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
  const fresh=S=>!!S&&Date.now()>=S.current.start&&Date.now()<S.validUntil;

  function readCache(){
    try{
      const cached=M.validate(JSON.parse(localStorage.getItem(CACHE_KEY)));
      if(fresh(cached))return cached;
      localStorage.removeItem(CACHE_KEY);
    }catch{}
    return null;
  }

  function label(id,entry){
    return '<span class="condition"><img src="assets/weather/'+id+'.png" width="42" height="42" alt="">'+entry.name+'</span>';
  }
  function weekRow(row,title=''){
    const range=dates.formatRange(new Date(row.start),new Date(row.end-1));
    const lines=Object.entries(M.bonuses(row)).map(([stat,amount])=>
      '<span class="bonus"><b>+'+amount+'%</b> '+stat+'</span>').join('');
    return '<tr data-start="'+row.start+'"><th scope="row">'+(title?'<span class="week-label">'+title+'</span>':'')+range+'</th>'+
      '<td>'+label(row.weather,M.weather[row.weather])+'</td>'+
      '<td class="season">'+label(row.season,M.seasons[row.season])+'</td>'+
      '<td class="bonuses">'+lines+'</td></tr>';
  }

  function render(){
    const S=snapshot,isFresh=fresh(S);
    $('schedule').hidden=!isFresh;
    $('recent').hidden=!S;
    $('stale').hidden=isFresh||busy;
    $('freshness').textContent=busy?'Loading weather…':'';
    $('freshness').hidden=!busy;
    if(!S)return;
    if(isFresh){
      $('current').innerHTML=weekRow(S.current,'This Week');
      $('upcoming').innerHTML=S.upcoming.map((row,i)=>weekRow(row,i===0?'Next Week':'')).join('');
    }
    $('history').innerHTML=(isFresh?S.history:[S.current,...S.history]).map(row=>weekRow(row)).join('');
  }
  async function refresh(){
    if(busy||(fresh(snapshot)&&!$('schedule').hidden))return;
    busy=true;
    snapshot=readCache()||snapshot;
    try{
      if(!fresh(snapshot)){
        render();
        const next=M.validate(await PublicWeatherData.load(Date.now()));
        if(!fresh(next))throw Error('Expired weather data');
        snapshot=next;
        try{localStorage.setItem(CACHE_KEY,JSON.stringify(snapshot));}catch{}
      }
    }catch{
      // Show only completed weeks while the new release is unavailable.
    }finally{
      busy=false;
      render();
      clearTimeout(boundaryTimer);
      if(fresh(snapshot))boundaryTimer=setTimeout(refresh,snapshot.validUntil-Date.now()+50);
    }
  }
  $('retry-weather').addEventListener('click',refresh);
  refresh();setInterval(()=>{if(!document.hidden)refresh();},60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
})();
