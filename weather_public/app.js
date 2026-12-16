(() => {
  'use strict';
  const M=PublicWeather,$=id=>document.getElementById(id);
  let data=null,loading=false,followToday=true,dayShown;

  function setDates(range){
    $('start').value=M.dateString(range.start);
    $('end').value=M.dateString(range.end);
  }

  function label(id,entry){
    return '<span class="condition"><img src="assets/weather/'+id+'.png" width="42" height="42" alt="">'+entry.name+'</span>';
  }

  function weekRow(row,format,current){
    const active=row.start===current;
    const title=active?'This Week':row.start===current+M.week?'Next Week':'';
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
    const now=Date.now(),current=Math.floor(now/M.week)*M.week;
    const format=new Intl.DateTimeFormat('en-GB',{timeZone:$('zone').value,day:'numeric',month:'short',year:'numeric',
      hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'});
    const rowHtml=row=>weekRow(row,format,current);
    if(data){
      const previous={start:Math.max(M.min,current-3*M.week),end:Math.min(M.max,current-M.day)};
      const history=M.periods(data,previous).reverse();
      $('recent').hidden=!history.length;
      $('history').innerHTML=history.map(rowHtml).join('');
    }
    let range;
    try{
      range=M.selection($('start').value,$('end').value);
    }catch(error){
      $('schedule').hidden=true;
      $('forecast-body').replaceChildren();
      $('previous-weeks').disabled=$('next-weeks').disabled=true;
      $('error').textContent=error.message;
      $('error').hidden=false;
      return;
    }
    $('error').hidden=true;
    $('previous-weeks').disabled=!M.shift(range,-1);
    $('next-weeks').disabled=!M.shift(range,1);
    if(!data)return;
    const rows=M.periods(data,range);
    $('forecast-body').innerHTML=rows.map(rowHtml).join('');
    $('summary').textContent=rows.length+(rows.length===1?' week':' weeks')+' overlapping your dates';
    $('historical').hidden=range.start>=Date.UTC(2026,0,1);
    $('schedule').hidden=false;
  }

  function move(direction){
    let range;
    try{range=M.shift(M.selection($('start').value,$('end').value),direction);}
    catch{render();return;}
    if(!range)return;
    followToday=false;
    setDates(range);
    render();
  }

  function refreshDay(){
    const today=M.today(Date.now());
    if(dayShown===today.start)return;
    dayShown=today.start;
    if(followToday)setDates(today);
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

  $('forecast-form').addEventListener('submit',event=>{event.preventDefault();render();});
  for(const id of ['start','end'])$(id).addEventListener('change',()=>{followToday=false;render();});
  $('zone').addEventListener('change',render);
  $('previous-weeks').addEventListener('click',()=>move(-1));
  $('next-weeks').addEventListener('click',()=>move(1));
  $('today').addEventListener('click',()=>{followToday=true;dayShown=undefined;refreshDay();});
  $('retry-weather').addEventListener('click',load);
  function refresh(){if(!document.hidden){refreshDay();if(!data)load();}}
  document.addEventListener('visibilitychange',refresh);
  setInterval(refresh,60000);
  refreshDay();
  load();
})();
