'use strict';
(() => {
  const m = WorldChests;
  const $ = id => document.getElementById(id);
  const fmt = n => n.toLocaleString('en-GB');
  const num = n => '#'+fmt(n);
  const assets = 'combat_simulator/Assets/';
  const demo = 'RealmIdleExample000000000000';
  const imageURL = path => window.chestArt?.[path] || path;
  const el = (tag, text, className) => {
    const node=document.createElement(tag);
    if (text!==undefined) node.textContent=text;
    if (className) node.className=className;
    return node;
  };
  function icon(path) {
    const img=el('img');
    img.src=imageURL(path);
    img.alt='';
    return img;
  }
  function button(label,action,className) {
    const b=el('button',label,className);
    b.type='button';
    b.addEventListener('click',action);
    return b;
  }
  const pressed = (btn,active) => btn.setAttribute('aria-pressed',String(active));
  let boss=m.currentBoss(), uid='', imported=null, states=new Map();
  const selectedTiers={};
  const hiddenByChest=new Map();
  const tier=()=>selectedTiers[boss]||0;
  const group=()=>m.groups[boss];
  const key=()=>m.chestName(boss,tier());
  const gathering=()=>boss!=='ashlyn';
  const tierLabel=()=>group().tiers[tier()];
  const goldIcon=assets+'Icons/gold.png';
  function fresh() {
    return {page:0,manual:false,values:{},last:null,upcoming:false,matches:null,tail:0,question:null};
  }
  function state() {
    if (!states.has(key())) {
      const s=fresh();
      if (imported) {
        s.last=imported.counts[key()];
        s.upcoming=true;
        s.source='Saved';
      }
      states.set(key(),s);
    }
    return states.get(key());
  }
  function sequence() {
    const s=state();
    const v=$('version').value;
    if (!s.rows || v!==s.version) {
      s.rows=m.sequence(uid||demo,boss,tier(),v);
      s.version=v;
    }
    return s.rows;
  }
  function resetAccount(value,save=null) {
    uid=value;
    imported=save;
    states.clear();
    $('account-status').textContent=save?'Save imported. Showing positions from your export.':'';
    $('account-status').className='';
    $('clear-uid').hidden=!value;
    render();
  }
  function accept() {
    const value=$('uid').value.trim();
    if (!m.validUid(value)) {
      $('uid').setCustomValidity('Enter the 28-character UID from your diagnostic log.');
      $('uid').reportValidity();
      return false;
    }
    $('uid').value=value;
    if (uid!==value) {
      const draft=state();
      const preserve=!uid && (!draft.example || draft.manual);
      resetAccount(value);
      if (preserve) {
        state().values=draft.example?{opened:draft.values.opened}:{...draft.values};
        state().manual=draft.manual;
        renderFinder();
      }
    }
    return true;
  }
  function showResults() {
    const results=document.querySelector('.results');
    if (matchMedia('(max-width:810px)').matches) results.scrollIntoView({block:'start'});
  }
  $('account').onsubmit=e=>{
    e.preventDefault();
    if (accept()) showResults();
  };
  $('uid').oninput=()=>{
    $('uid').setCustomValidity('');
    $('account-status').textContent='';
    if (uid && $('uid').value.trim()!==uid) resetAccount('');
    $('clear-uid').hidden=!$('uid').value;
    $('demo-tools').hidden=state().manual || !!$('uid').value;
  };
  $('clear-uid').onclick=()=>{
    $('uid').value='';
    $('uid').setCustomValidity('');
    resetAccount('');
    $('uid').focus();
  };
  $('import').onclick=()=>$('save').click();
  $('save').onchange=async e=>{
    const file=e.target.files[0];
    if (!file) return;
    e.target.value='';
    try {
      if (file.size>15*1024*1024) throw Error('Choose a JSON save smaller than 15 MB.');
      const data=m.readSave(JSON.parse(await file.text()));
      $('uid').setCustomValidity('');
      $('uid').value=data.uid;
      resetAccount(data.uid,data);
      showResults();
    } catch (err) {
      $('account-status').className='error';
      $('account-status').textContent=err instanceof SyntaxError?'Could not read this file. Choose a Realm Idle JSON save.':err.message;
    }
  };
  $('version').onchange=render;
  $('open-help').onclick=()=>$('guide').showModal();
  $('close-help').onclick=()=>$('guide').close();

  function rotation() {
    const now=Date.now(), week=604800000;
    const end=(Math.floor(now/week)+1)*week;
    const date=new Date(end).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
    $('reset').textContent='Next rotation · '+date+', 00:00 UTC';
    for (const b of $('bosses').children) b.classList.toggle('active-week',b.dataset.boss===m.currentBoss(now));
  }
  for (const [id,info] of Object.entries(m.groups)) {
    const b=button('',()=>{boss=id;render();},'boss '+id);
    b.dataset.boss=id;
    const art=icon(assets+(id==='ashlyn'?'WB/vampirelord.png':'SWB/'+id+'boss.png'));
    art.className='portrait';
    const skill=el('span',undefined,'skill');
    skill.append(icon(assets+'Icons/'+(id==='ashlyn'?'attack':info.skill)+'_skill.png'),info.skill);
    b.append(art,el('span',info.name,'boss-name'),skill,el('span','This week','live'));
    $('bosses').append(b);
  }
  rotation();
  setInterval(rotation,60000);
  function render() {
    for (const b of $('bosses').children) pressed(b,b.dataset.boss===boss);
    $('tiers').replaceChildren(...group().tiers.map((label,index)=>{
      const b=button(label,()=>{
        selectedTiers[boss]=index;
        render();
        $('tiers').children[index].focus({preventScroll:true});
      });
      pressed(b,index===tier());
      return b;
    }));
    $('chest').src=imageURL(assets+(gathering()?'SWB/'+boss+'chest.png':'WB/cache.png'));
    $('note').textContent=gathering()?'Each boss and chest tier has its own count. Only opened chests advance it.':
      'At release, an update affected the first 10–20 Ashlyn chests. Early players may see differences.';
    $('tip').hidden=gathering();
    $('tip').textContent=$('version').value===AshlynComparison.after?'4.1.6.2 includes Ashlyn’s Ring and Amulet.':'4.1.6.0 predates Ashlyn’s Ring and Amulet.';
    renderFinder();
    renderFilters();
    renderResults();
  }
  function resetMatch(s) {
    Object.assign(s,{last:null,upcoming:false,source:null,matches:null,page:0,question:null,tail:0,skipped:false});
  }
  function setMode(manual) {
    const s=state();
    if (s.manual===manual) return;
    s.manual=manual;
    if (manual && s.last!==null) s.values.opened=String(s.last);
    renderFinder();
  }
  $('manual').onclick=()=>setMode(true);
  $('rewards').onclick=()=>setMode(false);
  $('clear').onclick=()=>{
    const manual=state().manual;
    states.delete(key());
    state().manual=manual;
    renderFinder();renderResults();
    $('fields').querySelector('input').focus();
  };
  const resourceIcons={'Bird Nest':'bird-nest.png','Underwater Chest':'underwater-chest.png','Gem Bag':'gem-bag.png',
    'Raw Salmon':'raw-salmon.svg','Logs':'logs.svg','Coal':'coal.svg'};
  function field(id,label,path,placeholder,initial='') {
    const s=state(),wrap=el('label',label);
    const box=el('span',undefined,'input');
    const input=el('input');
    input.id=id;
    input.type='text';
    input.inputMode=path?'decimal':'numeric';
    input.placeholder=placeholder;
    input.required=true;
    input.setAttribute('aria-describedby','instructions');
    input.value=s.values[id]??initial;
    input.oninput=()=>{
      s.values[id]=input.value;
      s.tieDemo=false;
      input.setCustomValidity('');
      if (s.matches || s.last!==null) {
        resetMatch(s);
        renderFeedback();
        renderResults();
      }
    };
    if (path) box.append(icon(path));
    box.append(input);
    wrap.append(box);
    $('fields').append(wrap);
  }
  function renderFinder() {
    const s=state();
    pressed($('rewards'),!s.manual);
    pressed($('manual'),s.manual);
    $('find-label').textContent=s.manual?'Set Position':'Find Position';
    $('fields').replaceChildren();
    const kind=tierLabel()+' chest';
    if (s.manual) {
      $('instructions').textContent='Enter the last '+kind+' you opened for '+group().name+'. Use 0 to start at #1.';
      field('opened','Last chest opened',null,'0–1,000',s.last===null?'':String(s.last));
    } else if (gathering()) {
      const [a,b]=group().items;
      $('instructions').textContent='Enter rewards from one '+kind+'. You can leave off the K. Keep the result open in case two chests match.';
      const example=exampleRewards();
      field('gold','Gold',goldIcon,'e.g. '+example.gold);
      field('item',a+'s','assets/gathering/'+resourceIcons[a],'e.g. '+example.item);
      field('staple',b,'assets/gathering/'+resourceIcons[b],'e.g. '+example.staple);
    } else {
      $('instructions').textContent='Open two consecutive '+kind+'s individually. Enter the gold in order.';
      field('gold','First chest gold',goldIcon,'e.g. 412.5K');
      field('second','Second chest gold',goldIcon,'e.g. 578K');
    }
    $('demo-tools').hidden=state().manual || !!$('uid').value;
    renderFeedback();
  }
  function consider(s) {
    if (s.matches.length===1) {
      s.last=s.matches[0];
      s.source='Matched';
      s.upcoming=true;
      s.page=0;
    }
    s.question=(!s.skipped && gathering() && s.matches.length>1) ?
      m.question(sequence(),s.matches):null;
    showPosition(s);
  }
  function showPosition(s) {
    renderFeedback();
    renderResults();
    const feedback=$('feedback');
    const panel=document.querySelector('.results');
    if (s.last!==null && panel.getBoundingClientRect().top<0) panel.scrollIntoView({block:'start'});
    else if (feedback.getBoundingClientRect().bottom>innerHeight || feedback.getBoundingClientRect().top<0)
      feedback.scrollIntoView({block:'center'});
  }
  function find() {
    const s=state();
    if (s.manual) {
      const opened=m.parseOpened($('opened').value);
      if (opened===null) {
        $('opened').setCustomValidity('Enter a whole number from 0 to 1,000.');
        $('opened').reportValidity();
        return;
      }
      resetMatch(s);
      s.last=opened;
      s.source='Manual';
      s.upcoming=true;
      showPosition(s);
      return;
    }
    const ids=gathering()?['gold','item','staple']:['gold','second'];
    const rewards=ids.map(id=>$(id).value);
    const invalid=rewards.findIndex(raw=>m.parse(raw,true)===null);
    if (invalid!==-1) {
      const input=$(ids[invalid]);
      input.setCustomValidity('Enter a positive amount. You can leave off the K.');
      input.reportValidity();
      return;
    }
    resetMatch(s);
    s.matches=m.find(sequence(),boss,rewards);
    consider(s);
  }
  $('finder').onsubmit=e=>{
    e.preventDefault();
    // Permit typing rewards before clicking Show Chests without losing them.
    const form=state();
    if (!uid && (form.manual || !form.example || $('uid').value.trim())) {
      if (!accept() || (form.example && !form.manual)) return;
    }
    find();
  };
  function exampleRewards(start=1) {
    const row=m.opening(demo,boss,tier(),start,$('version').value);
    const gold=m.display(row.gold);
    if (!gathering()) return {gold,second:m.display(m.opening(demo,boss,tier(),start+1,$('version').value).gold)};
    const [item,staple]=group().items;
    return {gold,item:m.display(row.items[item]),staple:m.display(row.items[staple])};
  }
  function example(tie) {
    if ($('uid').value.trim()) {
      if (accept()) $('gold').focus();
      return;
    }
    if (tie) {
      boss='treant';
      selectedTiers[boss]=1;
      state().manual=false;
    }
    const s=state();
    s.tieDemo=tie;
    s.example=true;
    s.values=exampleRewards(tie?131:1);
    render();
    find();
  }
  $('try-example').onclick=()=>example(false);
  $('try-tie').onclick=()=>example(true);

  function renderFeedback() {
    const s=state(),box=$('feedback');
    box.replaceChildren();
    box.className='';
    if (s.manual) {
      if (s.source==='Manual') {
        box.className='success';
        box.append(el('strong',s.last===m.maxChests?'You’ve reached #1,000':'Next chest '+num(s.last+1)));
      }
      return;
    }
    if (!s.matches) return;
    if (s.matches.length===0) {
      box.className='warning';
      box.append(el('strong','No matching chest'),el('p','Check your UID, boss, tier and rewards. The search covers #1–1,000.'));
      return;
    }
    if (s.last!==null) {
      box.className='success';
      const first=s.last-s.tail-(gathering()?0:1);
      box.append(el('strong',(uid?'':'Example · ')+'Next chest '+num(s.last+1)),
        el('p',first===s.last?'Matched chest '+num(s.last)+'.':'Matched chests '+num(first)+'–'+fmt(s.last)+'.'));
      return;
    }
    box.className='warning';
    if (s.tieDemo) box.append(el('p','Example · Elder Treant · Regular'));
    box.append(el('strong',s.matches.length+' possible matches'));
    if (s.matches.length<=6) box.append(el('p',s.matches.map(num).join(' · ')));
    if (s.question) {
      const q=s.question;
      const prompt=q.mode==='presence'?'Did you get '+q.item+'?':'How much '+q.item+' did you get?';
      box.append(el('p',prompt+' Check the same result.'));
      if (s.tieDemo) box.append(el('p','Try either answer to see how the next chest changes.'));
      const options=el('div',undefined,'answers');
      for (const [answer,matches] of q.answers) {
        options.append(button(answer,()=>{s.matches=matches;consider(s);}));
      }
      box.append(options,button('Use the next chest instead',()=>{
        s.question=null;
        s.skipped=true;
        renderFeedback();
        $('next-gold').focus();
      },'link'));
      return;
    }
    if (s.tieDemo && !s.tail) box.append(el('p','For this example, try 83.5K or 94.8K.'));
    const more=el('form',undefined,'follow');
    const label=el('label','Open one more '+tierLabel()+' chest of the same boss. Enter its gold.');
    const input=el('input');
    input.id='next-gold';input.required=true;input.inputMode='decimal';input.placeholder='Next gold reward';
    input.oninput=()=>input.setCustomValidity('');
    label.append(input);more.append(label,el('button','Check Gold'));
    more.onsubmit=e=>{
      e.preventDefault();
      const value=m.parse(input.value,true);
      const matches=s.matches.filter(n=>{
        const next=sequence()[n] || m.opening(uid||demo,boss,tier(),n+1,$('version').value);
        return m.display(next.gold)===value;
      }).map(n=>n+1);
      if (!matches.length) {
        input.setCustomValidity('No match. Check this reward or start again with Clear.');
        input.reportValidity();return;
      }
      s.matches=matches;s.tail++;s.skipped=false;
      consider(s);
    };
    box.append(more);
  }

  function renderFilters() {
    $('filters').hidden=!gathering();
    $('choices').replaceChildren();
    if (!gathering()) return;
    if (!hiddenByChest.has(key())) hiddenByChest.set(key(),new Set());
    const hidden=hiddenByChest.get(key());
    for (const {level,name,image,items} of m.itemTiers(boss,tier())) {
      const label=el('label'), box=el('input');
      label.dataset.tier=level;
      box.type='checkbox';
      box.setAttribute('aria-label','T'+level+' '+name);
      box.checked=!hidden.has(items[0]);
      box.onchange=()=>{
        for (const name of items) {
          if (box.checked) hidden.delete(name);
          else hidden.add(name);
        }
        renderResults();
      };
      label.append(icon(image),el('span','T'+level,'rank'),el('span',name,'set-name'),box);
      $('choices').append(label);
    }
  }
  $('show-all').onclick=()=>{
    hiddenByChest.get(key()).clear();
    for (const box of $('choices').querySelectorAll('input')) box.checked=true;
    renderResults();
  };

  function drop(number,item,rarity) {
    const tr=el('tr');
    const th=el('th',num(number));
    th.scope='row';
    const td=el('td'),label=el('span',undefined,'piece');
    label.append(icon(item.image),item.name);
    td.append(label);
    const status=el('td');
    const name=el('span',rarity?.name||'Pet roll',rarity?'rarity':'rarity pet');
    if (rarity) {
      tr.style.setProperty('--tone',rarity.dark);
      if (rarity.name==='Shadowbound' || rarity.name==='Cursed') name.classList.add('low-contrast');
    }
    status.append(name);
    if (!rarity) status.append(el('small','Only if unowned','pet-condition'));
    tr.append(th,td,status);
    return tr;
  }
  function goToPage(page) {
    state().page=page;
    renderResults();
    const panel=document.querySelector('.results');
    if (panel.getBoundingClientRect().top<0) panel.scrollIntoView({block:'start'});
  }
  $('prev').onclick=()=>goToPage(state().page-1);
  $('next').onclick=()=>goToPage(state().page+1);
  $('upcoming').onchange=()=>{
    const s=state();
    s.upcoming=$('upcoming').checked;
    s.page=0;
    renderResults();
  };
  function renderResults() {
    const s=state(),rows=sequence();
    const start=s.upcoming?s.last:0;
    const pages=Math.max(1,Math.ceil((m.maxChests-start)/m.pageSize));
    s.page=Math.min(pages-1,Math.max(0,s.page));
    const from=start+s.page*m.pageSize;
    const end=Math.min(from+m.pageSize,m.maxChests);
    const out=document.createDocumentFragment();
    const owned=imported?.owned.has(boss);
    const showPetRolls=!(owned && s.upcoming);
    const hidden=hiddenByChest.get(key());
    $('show-all').disabled=!hidden?.size;
    let total=0;
    for (const r of rows.slice(from,end)) {
      total+=r.gear.length;
      for (const {item,rarity} of r.gear) {
        if (!hidden?.has(item.name)) out.append(drop(r.number,item,rarity));
      }
      if (r.petRoll && showPetRolls) {
        total++;
        out.append(drop(r.number,m.pet(boss)));
      }
    }
    const count=out.childElementCount;
    const shown=count<total ? count+' of '+total : count;
    $('name').textContent=key().replace("'",'’');
    $('range').textContent=from>=end?'End of predictions':
      'Openings '+num(from+1)+'–'+fmt(end)+'  ·  '+shown+(total===1?' result':' results');
    $('sample').hidden=!!uid || s.last!==null;
    $('only').hidden=s.last===null;
    $('upcoming').checked=s.upcoming;
    $('position').hidden=s.last===null;
    $('position').textContent=s.last===null?'':(uid?'':'Example · ')+s.source+
      ' · '+fmt(s.last)+' opened'+(s.last<m.maxChests?' · Next '+num(s.last+1):' · End of list');
    $('drops').replaceChildren(out);
    $('empty').hidden=count>0;
    $('empty').textContent=from>=end?'Predictions end at #1,000. Uncheck Upcoming only to see earlier drops.':
      total?'No matching drops in this range. Choose Show all to see every drop.':
      'No equipment or pet rolls in this range.';
    $('prev').disabled=s.page===0;
    $('next').disabled=s.page>=pages-1;
    $('numbers').replaceChildren(...Array.from({length:pages},(_,n)=>{
      const b=button(String(n+1),()=>goToPage(n));
      b.setAttribute('aria-label','Page '+(n+1));
      if (s.page===n) b.setAttribute('aria-current','page');
      return b;
    }));
    $('pets').textContent=showPetRolls?
      'Each boss pet drops once per account. If you missed an earlier roll, the next one can still award it.':
      'Your save already includes the '+group().pet+'. Uncheck Upcoming only to see all pet rolls.';
  }
  render();
})();
