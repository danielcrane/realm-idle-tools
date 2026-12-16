(() => {
  'use strict';
  const M=PublicWeather,$=id=>document.getElementById(id);
  const format=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
  let data=null,loading=false;
  let current=M.currentWeek(Date.now()),first=current;

  function label(id,entry){
    return '<span class="condition"><img src="assets/weather/'+id+'.png" width="42" height="42" alt="">'+entry.name+'</span>';
  }

  function weekRow(row){
    const active=row.start===current*M.week;
    const title=active?'This Week':row.start===(current+1)*M.week?'Next Week':'';
    const lines=Object.entries(M.bonuses(row)).map(([stat,amount])=>
      '<span class="bonus"><b>+'+amount+'%</b> '+stat+'</span>').join('');
    const time=t=>'<time datetime="'+new Date(t).toISOString()+'">'+format.format(t)+'</time>';
    return '<tr data-start="'+row.start+'"'+(active?' aria-current="date"':'')+'><th scope="row">'+
      (title?'<span class="week-label">'+title+'</span>':'')+time(row.start)+'<small>until '+time(row.end)+'</small></th>'+
      '<td>'+label(row.weather,M.weather[row.weather])+'</td>'+
      '<td class="season">'+label(row.season,M.seasons[row.season])+'</td>'+
      '<td class="bonuses">'+lines+'</td></tr>';
  }

  function render(){
    if(!data)return;
    const rows=M.periods(data,first,M.pageSize);
    $('forecast-body').innerHTML=rows.map(weekRow).join('');
    $('previous-weeks').disabled=first<=0;
    $('next-weeks').disabled=first+M.pageSize>=data.weeks.length;
    $('historical').hidden=rows[0].start>=Date.UTC(2026,0,1);
    $('schedule').hidden=false;

    const history=M.periods(data,current-3,3).reverse();
    $('recent').hidden=!history.length;
    $('history').innerHTML=history.map(weekRow).join('');
  }

  function move(direction){
    if(!data)return;
    const next=first+direction*M.pageSize;
    if(next+M.pageSize<=0||next>=data.weeks.length)return;
    first=next;
    render();
  }

  function refreshWeek(){
    const week=M.currentWeek(Date.now());
    if(week===current)return;
    if(first===current)first=week;
    current=week;
    render();
  }

  async function load(){
    if(loading||data)return;
    loading=true;
    $('freshness').hidden=false;
    $('stale').hidden=true;
    try{
      data=M.validate(await PublicWeatherData.load());
    }catch{
      $('stale').hidden=false;
    }finally{
      loading=false;
      $('freshness').hidden=true;
    }
    render();
  }

  $('previous-weeks').addEventListener('click',()=>move(-1));
  $('next-weeks').addEventListener('click',()=>move(1));
  $('retry-weather').addEventListener('click',load);
  function refresh(){if(!document.hidden){refreshWeek();if(!data)load();}}
  document.addEventListener('visibilitychange',refresh);
  setInterval(refresh,60000);
  refresh();
})();
