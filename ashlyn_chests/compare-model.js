/* Ashlyn chest loot for builds 4160 and 4162. */
'use strict';

const AshlynComparison = (() => {
  const before = '4.1.6.0';
  const after = '4.1.6.2';
  const pageSize = 200;
  const tiers = {
    full: {name: "Ashlyn's Chest", minTier: 14},
    lesser: {name: "Ashlyn's Lesser Chest", minTier: 12},
    minor: {name: "Ashlyn's Minor Chest", minTier: 10},
  };
  const itemDirectory = 'combat_simulator/Assets/WB/';
  const makeItem = ([name, icon]) => ({name, image: itemDirectory + icon + '.png'});
  const gear = [
    ["Ashlyn's Greatsword", 'vampire2hander'],
    ["Ashlyn's Longbow", 'vampire2hbow'],
    ["Ashlyn's Staff", 'vampire2hstaff'],
    ["Ashlyn's Crown", 'vampirecrown'],
    ["Ashlyn's Cuirass", 'vampirechest'],
    ["Ashlyn's Greaves", 'vampirelegs'],
    ["Ashlyn's Gauntlets", 'vampiregloves'],
    ["Ashlyn's Boots", 'vampireboots'],
    ["Ashlyn's Jerkin", 'vampirerangedchest'],
    ["Ashlyn's Chaps", 'vampirerangedpants'],
    ["Ashlyn's Bracers", 'vampirerangedgloves'],
    ["Ashlyn's Hunting Boots", 'vampirerangedboots'],
    ["Ashlyn's Robe", 'vampiremagechest'],
    ["Ashlyn's Silk Pants", 'vampiremagepants'],
    ["Ashlyn's Silk Gloves", 'vampiremagegloves'],
    ["Ashlyn's Silk Boots", 'vampiremageboots'],
  ].map(makeItem);
  const accessories = [
    ["Ashlyn's Ring", 'vampirering'],
    ["Ashlyn's Amulet", 'vampireamulet'],
  ].map(makeItem);
  const pet = makeItem(['Vampire Lord Pet', 'vampirelordpet']);
  const rarities = [
    ['Cursed', '#cc0066'],
    ['Eldritch', '#00cc99', '#00866a'],
    ['Forgotten', '#9999cc', '#5c5ca3'],
    ['Shadowbound', '#4a4a6e'],
    ['Hellforged', '#ff3300'],
    ['Godforged', '#FFD700', '#a88200'],
    ['Voidborn', '#9966ff', '#7a45f0'],
    ['Eternal', '#ffffff', '#1e293b'],
    ['Divine', '#ffffcc', '#85852a'],
    ['Celestial', '#99ccff', '#3d7fc4'],
    ['Transcendent', '#ff99ff', '#b8389f'],
    ['Primordial', '#7fffd4', '#0f9c7d'],
  ].map(([name, dark, light = dark], index) => ({tier: 10 + index, name, dark, light}));
  const rarityWeights = [0.55, 0.20, 0.10, 0.06, 0.03, 0.015, 0.007, 0.003, 0.001, 0.0005, 0.0002, 0.0001];
  const materialChances = [0.30, 0.22, 0.18, 0.15, 0.06];
  const gearChance = 0.004 * gear.length;
  const accessoryChance = 0.004 * accessories.length;
  const petChance = 0.005;

  function seedFrom(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
      hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6D2B79F5) >>> 0;
      let value = Math.imul(state ^ (state >>> 15), 1 | state);
      value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rollRarity(random, minTier) {
    const pool = rarities.slice(minTier - rarities[0].tier);
    const total = rarityWeights.slice(0, pool.length).reduce((sum, weight) => sum + weight, 0);
    let roll = random() * total;
    for (let index = 0; index < pool.length; index++) {
      const weight = rarityWeights[index];
      if (roll < weight) return pool[index];
      roll -= weight;
    }
    return pool[0];
  }

  function opening(uid, tier, number, version) {
    if (version !== before && version !== after) throw new RangeError('Unknown game version');
    const {name, minTier} = tiers[tier];
    const random = seededRandom(seedFrom(uid + '|' + name + '|' + (number - 1)));

    // Gold and successful material quantity rolls still advance the generator.
    random();
    for (const chance of materialChances) {
      if (random() < chance) random();
    }
    const item = random() < gearChance ? gear[Math.floor(random() * gear.length)] : null;
    const petRoll = random() < petChance;
    random(); // Castle Key roll precedes the gear rarity roll.
    const equipment = item && {item, rarity: rollRarity(random, minTier)};
    // Accessories can drop alongside the original gear, after its rarity is settled.
    let accessory = null;
    if (version === after && random() < accessoryChance) {
      const piece = accessories[Math.floor(random() * accessories.length)];
      accessory = {item: piece, rarity: rollRarity(random, minTier)};
    }
    return {number, gear: equipment, accessory, petRoll};
  }

  return {before, after, tiers, gear, accessories, pet, pageSize, opening};
})();

if (typeof module !== 'undefined') module.exports = AshlynComparison;
