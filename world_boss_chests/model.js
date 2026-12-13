'use strict';
const WorldChests = ((ashlyn, data) => {
  const {pageSize, maxChests} = ashlyn;
  const {bands, bosses, weights, rarities} = data;
  const gathering = Object.keys(bosses);
  const currentBoss = (date = Date.now()) => gathering[Math.floor(date / 604800000) % gathering.length];
  const groups = {ashlyn: {name: 'Ashlyn', skill: 'Combat', pet: ashlyn.pet.name, tiers: ['Full', 'Lesser', 'Minor']}};
  for (const [id, b] of Object.entries(bosses)) {
    groups[id] = {name:b.name, skill:b.skill, pet:b.pet, tiers:['Grand','Regular','Minor'], items:[b.table[0].item,b.staple]};
  }
  function chestName(id, tier) {
    if (id === 'ashlyn') return ashlyn.tiers[groups[id].tiers[tier].toLowerCase()].name;
    const suffix = bands[2 - tier].suffix;
    return bosses[id].chest.replace(' Chest', (suffix ? ' ' + suffix : '') + ' Chest');
  }
  function randomFor(uid, chest, number) {
    const text = uid + '|' + chest + '|' + (number - 1);
    let state = 2166136261;
    for (let i = 0; i < text.length; i++) state = Math.imul(state ^ text.charCodeAt(i), 16777619);
    return () => {
      state = (state + 0x6D2B79F5) >>> 0;
      let x = Math.imul(state ^ (state >>> 15), state | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pools = bands.map(b => rarities.filter(r => r.tier >= b.toolMin));
  const totals = pools.map(pool => weights.slice(0,pool.length).reduce((a,b) => a+b));
  function rarity(random, band) {
    const pool = pools[band];
    let roll = random() * totals[band];
    for (let k = 0; k < pool.length; k++) {
      if (roll < weights[k]) return pool[k];
      roll -= weights[k];
    }
    return pool[0];
  }
  const gearItem = name => ({name, image:'assets/gathering/' + name.toLowerCase().replaceAll(' ', '-') + '.png'});
  function opening(uid, id, tier, number, version = ashlyn.after) {
    if (id === 'ashlyn') {
      const a = ashlyn.opening(uid, groups[id].tiers[tier].toLowerCase(), number, version);
      return {number, gold:a.gold, items:{}, gear:[a.gear,a.accessory].filter(Boolean), petRoll:a.petRoll};
    }
    const boss = bosses[id], band = 2 - tier, rules = bands[band], pool = boss.pools[band];
    const random = randomFor(uid, chestName(id,tier), number);
    const int = (a,b) => a + Math.floor(random() * (b-a+1));
    const pick = values => values[int(0,values.length-1)];
    const gold = int(50000 * rules.mult,150000 * rules.mult);
    const items = {};
    function add(name, amount) {items[name] = (items[name] || 0) + amount;}
    function stack(name) {add(name, int(...pool.qty[name]));}
    for (const d of boss.table) {
      if (random() >= d.c) continue;
      if (d.stack) stack(d.item);
      else add(d.item, Math.round(int(...d.q) * rules.mult));
    }
    for (let i=0; i<rules.lines; i++) stack(pick(pool.main));
    for (let i=0; i<data.lowLines; i++) stack(pick(boss.low));
    stack(boss.staple);
    for (const chance of [rules.extraChance, rules.extraChance2]) {
      if (!chance || random() >= chance) continue;
      const extra = boss.extras[int(0,rules.extraDepth-1)];
      const scale = extra.q[0] === 1 && extra.q[1] === 1 ? 1 : rules.mult;
      add(extra.item, Math.round(int(...extra.q) * scale));
    }

    // Grand pets roll before base equipment rarities. Other pets roll after them.
    const base = [], gear = [];
    if (random() < rules.toolChance) base.push(boss.tools[band]);
    const ownArmor = random() < rules.armorChance;
    if (ownArmor) base.push(pick(boss.armor[band]));
    let petRoll = band === 2 && random() < rules.petChance;
    const equip = name => gear.push({item:gearItem(name), rarity:rarity(random,band)});
    base.forEach(equip);
    if (band !== 2) petRoll = random() < rules.petChance;
    for (const extra of rules.extraSets || []) {
      if (extra.set === band && ownArmor) continue;
      if (random() < extra.chance) equip(pick(boss.armor[extra.set]));
    }
    return {number, gold, items, gear, petRoll};
  }
  function sequence(uid,id,tier,version) {
    return Array.from({length:maxChests},(_,i)=>opening(uid,id,tier,i+1,version));
  }
  function pet(id) { return id === 'ashlyn' ? ashlyn.pet : gearItem(groups[id].pet); }
  function display(value) {
    const short = (unit,suffix) => (value/unit).toFixed(1).replace(/\.0$/,'')+suffix;
    if (value>=1e6) return short(1e6,'M');
    if (value>=1e3) return short(1e3,'K');
    return String(value);
  }
  function parse(raw, gold = false) {
    let text = String(raw).toUpperCase().trim().replace(/^\+/, '').replace(/\s/g,'');
    if (/^\d{1,3}(,\d{3})+$/.test(text)) text = text.replaceAll(',','');
    const m = /^(\d+(?:[.,]\d+)?)([KM]?)$/.exec(text);
    if (!m) return null;
    const value = Number(m[1].replace(',','.'));
    const unit = m[2] === 'M' ? 1e6 : m[2] === 'K' || (gold && value<1000) ? 1000 : 1;
    const amount = value*unit;
    if (!value || amount>1e9 || Math.abs(amount-Math.round(amount))>0.000001) return null;
    return display(Math.round(amount));
  }
  // Match rounded game displays, including the sum before rounding for Open All.
  function find(rows, id, rewards, size = 1) {
    const matches = [];
    if (id === 'ashlyn') {
      if (rewards.length<2) return matches;
      for (let i=rewards.length-1; i<rows.length; i++) {
        if (rewards.every((gold,k)=>display(rows[i-rewards.length+1+k].gold)===gold)) matches.push(i+1);
      }
      return matches;
    }
    if (!Number.isInteger(size) || size<1 || size>rows.length || rewards.length!==3) return matches;
    const [item, staple] = groups[id].items;
    let gold=0, count=0, amount=0;
    for (let i=0; i<rows.length; i++) {
      const r = rows[i], old = rows[i-size];
      gold += r.gold - (old?.gold || 0);
      count += r.items[item] - (old?.items[item] || 0);
      amount += r.items[staple] - (old?.items[staple] || 0);
      if (i+1>=size && display(gold)===rewards[0] && display(count)===rewards[1] &&
          display(amount)===rewards[2]) matches.push(i+1);
    }
    return matches;
  }
  function contents(rows,end,size) {
    const totals = {};
    for (const {items} of rows.slice(end-size,end)) {
      for (const [item,n] of Object.entries(items)) totals[item]=(totals[item]||0)+n;
    }
    return totals;
  }
  // Choose a visible reward that best separates remaining candidates. Exclude
  // pet rolls because another tier may have granted the same pet already.
  function question(rows, matches, size = 1) {
    if (matches.length<2) return null;
    const totals = matches.map(end=>contents(rows,end,size));
    const items = new Set(totals.flatMap(r=>Object.keys(r)));
    for (const mode of ['presence','quantity']) {
      let best = null, score = matches.length;
      for (const item of items) {
        const answers = new Map();
        totals.forEach((r,i)=>{
          const key = mode==='presence' ? (r[item]?'Yes':'No') : display(r[item]||0);
          if (!answers.has(key)) answers.set(key,[]);
          answers.get(key).push(matches[i]);
        });
        const worst = Math.max(...Array.from(answers.values(),a=>a.length));
        if (worst < score) {
          best={item,mode,answers};
          score=worst;
        }
        if (score===1) break;
      }
      if (best) return best;
    }
    return null;
  }
  function validUid(s) {return typeof s==='string' && /^[A-Za-z0-9]{28}$/.test(s);}
  function readSave(save) {
    if (!validUid(save?.ownerUid) || !save.openSeq || typeof save.openSeq!=='object' || Array.isArray(save.openSeq))
      throw Error('Choose a signed-in Realm Idle JSON save with chest counts.');
    const counts={}, owned = new Set();
    for (const [id,b] of Object.entries(groups)) {
      if (save.inv?.[b.pet]>0 || save.equip?.pet===b.pet) owned.add(id);
      for (const t of b.tiers.keys()) {
        const name = chestName(id,t);
        const n = save.openSeq[name] ?? 0;
        if (!Number.isSafeInteger(n) || n < 0) throw Error('Invalid saved chest count.');
        counts[name]=n;
      }
    }
    return {uid:save.ownerUid, counts, owned};
  }
  return {currentBoss,groups,chestName,opening,sequence,pet,display,parse,find,question,
    readSave,validUid,maxChests,pageSize};
})(typeof module === 'undefined' ? AshlynComparison : require('../ashlyn_chests/model.js'),
   typeof module === 'undefined' ? GatheringLoot : require('./loot.js'));
if (typeof module !== 'undefined') module.exports = WorldChests;
