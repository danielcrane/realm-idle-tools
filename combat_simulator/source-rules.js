/* GENERATED from bundled Realm Idle 4.1.6.2. Run node tools/extract.cjs. */
(function(root){ 'use strict';
const TALENTS = [
  {id:'gather', name:'Gathering Speed',  icon:'woodcutting', per:0.005,  max:30},
  {id:'proc',   name:'Production Speed', icon:'crafting',    per:0.005,  max:20},
  {id:'sxp',    name:'Skilling XP',      icon:'smithing',    per:0.005,  max:20},
  {id:'div',    name:'Divinity XP',      icon:'divinity',    per:0.005,  max:30},
  {id:'dmg',    name:'Damage',           icon:'strength',    per:0.005,  max:30},
  {id:'dr',     name:'Damage Reduction', icon:'defense',     per:0.0025, max:20},
  {id:'drop',   name:'Drop Rate',        icon:'gold',        per:0.0025, max:20},
];
const CC_TIERS = [
  {at:5000,  key:'gather', label:'+5% Gathering Speed'},
  {at:10000, key:'prod',   label:'+5% Production Speed'},
  {at:15000, key:'xp',     label:'+5% All XP'},
  {at:20000, key:'drops',  label:'+5% Drop Rate'}
];
const RARITIES = [
  {tier:1,name:'Common',chance:0.55,mult:1.00,color:'#9d9d9d'},
  {tier:2,name:'Uncommon',chance:0.215,mult:1.10,color:'#1eff00'},   
  {tier:3,name:'Rare',chance:0.109,mult:1.22,color:'#0070dd'},       
  {tier:4,name:'Epic',chance:0.065,mult:1.35,color:'#a335ee'},       
  {tier:5,name:'Legendary',chance:0.03,mult:1.50,color:'#ff8000'},
  {tier:6,name:'Mythic',chance:0.015,mult:1.67,color:'#e6cc80'},
  {tier:7,name:'Ancient',chance:0.007,mult:1.86,color:'#00cccc'},
  {tier:8,name:'Relic',chance:0.003,mult:2.07,color:'#cc6600'},
  {tier:9,name:'Abyss',chance:0.001,mult:2.30,color:'#6600cc'},
  {tier:10,name:'Cursed',chance:0.0005,mult:2.55,color:'#cc0066'},
  {tier:11,name:'Eldritch',chance:0.0002,mult:2.83,color:'#00cc99'},
  {tier:12,name:'Forgotten',chance:0.0001,mult:3.14,color:'#9999cc'},
  {tier:13,name:'Shadowbound',chance:0.00005,mult:3.48,color:'#4a4a6e'},
  {tier:14,name:'Hellforged',chance:0.00002,mult:3.86,color:'#ff3300'},
  {tier:15,name:'Godforged',chance:0.00001,mult:4.28,color:'#FFD700'},
  {tier:16,name:'Voidborn',chance:0.000005,mult:4.75,color:'#9966ff'},
  {tier:17,name:'Eternal',chance:0.000002,mult:5.28,color:'#ffffff'},
  {tier:18,name:'Divine',chance:0.0000015,mult:5.86,color:'#ffffcc'},
  {tier:19,name:'Celestial',chance:0.0000012,mult:6.50,color:'#99ccff'},
  {tier:20,name:'Transcendent',chance:0.000001,mult:7.20,color:'#ff99ff'},
  {tier:21,name:'Primordial',chance:0.0000005,mult:8.00,color:'#7fffd4'}
];
const EQUIPMENT = {
  
  'Chocolate Greataxe':{slot:'weapon',atk:111,str:25,twoHand:true},
  'Rose Crown':{slot:'helm',def:56,str:3},
  'Frozen Heart Pendant':{slot:'amulet',def:100},
  

  
  'Copper Sword':{slot:'weapon',atk:9,minHit:0.02,icon:'copper_sword'},'Copper Blade':{slot:'weapon',atk:13,str:2},'Copper Greatsword':{slot:'weapon',atk:20,str:4,twoHand:true},
  'Copper Helm':{slot:'helm',def:6,icon:'copper_helm'},
  'Copper Plate':{slot:'body',def:15,icon:'copper_plate'},'Copper Legs':{slot:'legs',def:11,icon:'copper_legs'},
  'Copper Shield':{slot:'shield',def:9,icon:'copper_shield'},'Copper Boots':{slot:'boots',def:3},
  
  'Iron Sword':{slot:'weapon',atk:20,minHit:0.03,icon:'iron_sword'},'Iron Blade':{slot:'weapon',atk:28,str:6},'Iron Greatsword':{slot:'weapon',atk:42,str:9,twoHand:true},
  'Iron Helm':{slot:'helm',def:13},
  'Iron Plate':{slot:'body',def:31},'Iron Legs':{slot:'legs',def:24},'Iron Shield':{slot:'shield',def:18},'Iron Boots':{slot:'boots',def:9},
  
  'Steel Sword':{slot:'weapon',atk:35,minHit:0.04},'Steel Blade':{slot:'weapon',atk:46,str:9},'Steel Greatsword':{slot:'weapon',atk:68,str:15,twoHand:true},
  'Steel Helm':{slot:'helm',def:24},
  'Steel Plate':{slot:'body',def:53},'Steel Legs':{slot:'legs',def:42},'Steel Shield':{slot:'shield',def:31},'Steel Boots':{slot:'boots',def:17},
  
  'Cobalt Sword':{slot:'weapon',atk:50,minHit:0.05},'Cobalt Blade':{slot:'weapon',atk:64,str:13},'Cobalt Greatsword':{slot:'weapon',atk:94,str:22,twoHand:true},
  'Cobalt Helm':{slot:'helm',def:35},
  'Cobalt Plate':{slot:'body',def:72},'Cobalt Legs':{slot:'legs',def:57},'Cobalt Shield':{slot:'shield',def:42},'Cobalt Boots':{slot:'boots',def:24},
  
  'Titanium Sword':{slot:'weapon',atk:68,minHit:0.06},'Titanium Blade':{slot:'weapon',atk:86,str:18},'Titanium Greatsword':{slot:'weapon',atk:127,str:31,twoHand:true},
  'Titanium Helm':{slot:'helm',def:50},
  'Titanium Plate':{slot:'body',def:97},'Titanium Legs':{slot:'legs',def:75},'Titanium Shield':{slot:'shield',def:57},'Titanium Boots':{slot:'boots',def:35},
  
  'Mythril Sword':{slot:'weapon',atk:105,minHit:0.07},'Mythril Blade':{slot:'weapon',atk:130,str:24},'Mythril Greatsword':{slot:'weapon',atk:182,str:44,twoHand:true},
  'Mythril Helm':{slot:'helm',def:79},
  'Mythril Plate':{slot:'body',def:149},'Mythril Legs':{slot:'legs',def:119},'Mythril Shield':{slot:'shield',def:90},'Mythril Boots':{slot:'boots',def:53},
  
  'Frost Sword':{slot:'weapon',atk:138,minHit:0.08},'Frost Blade':{slot:'weapon',atk:167,str:33},'Frost Greatsword':{slot:'weapon',atk:237,str:57,twoHand:true},
  'Frost Helm':{slot:'helm',def:108,str:9},
  'Frost Plate':{slot:'body',def:204,str:17},'Frost Legs':{slot:'legs',def:163,str:13},'Frost Shield':{slot:'shield',def:123,str:11},'Frost Boots':{slot:'boots',def:72,str:6},'Frost Gloves':{slot:'gloves',def:64,atk:9},

  
  'Abyssal Sword':{slot:'weapon',atk:195,minHit:0.1},'Abyssal Blade':{slot:'weapon',atk:238,str:48},'Abyssal Greatsword':{slot:'weapon',atk:338,str:82,twoHand:true},
  'Abyssal Helm':{slot:'helm',def:149,str:13},
  'Abyssal Plate':{slot:'body',def:282,str:24},'Abyssal Legs':{slot:'legs',def:225,str:19},'Abyssal Shield':{slot:'shield',def:170,str:16},'Abyssal Boots':{slot:'boots',def:99,str:9},'Abyssal Gloves':{slot:'gloves',def:88,atk:13},
  
  'Aeonsteel Sword':{slot:'weapon',atk:292,minHit:0.12},'Aeonsteel Blade':{slot:'weapon',atk:356,str:72},'Aeonsteel Greatsword':{slot:'weapon',atk:506,str:123,twoHand:true},
  'Aeonsteel Helm':{slot:'helm',def:220,str:19},
  'Aeonsteel Plate':{slot:'body',def:416,str:35},'Aeonsteel Legs':{slot:'legs',def:333,str:28},'Aeonsteel Shield':{slot:'shield',def:251,str:24},'Aeonsteel Boots':{slot:'boots',def:147,str:13},'Aeonsteel Gloves':{slot:'gloves',def:129,atk:19},
  
  'Short Bow':{slot:'weapon',rng:30,minHit:0.02,ranged:true,twoHand:true},      
  'Birch Bow':{slot:'weapon',rng:55,minHit:0.03,ranged:true,twoHand:true},      
  'Aspen Bow':{slot:'weapon',rng:75,minHit:0.04,ranged:true,twoHand:true},      
  'Redwood Bow':{slot:'weapon',rng:100,minHit:0.05,ranged:true,twoHand:true},    
  'Ebony Bow':{slot:'weapon',rng:140,minHit:0.06,ranged:true,twoHand:true},     
  'Elder Bow':{slot:'weapon',rng:185,minHit:0.07,ranged:true,twoHand:true},     
  'Frozen Bow':{slot:'weapon',rng:270,minHit:0.08,ranged:true,twoHand:true},    
  
  'Copper Arrows':{slot:'ammo',rngBonus:5},'Iron Arrows':{slot:'ammo',rngBonus:10},
  'Steel Arrows':{slot:'ammo',rngBonus:18},'Cobalt Arrows':{slot:'ammo',rngBonus:28},
  'Titanium Arrows':{slot:'ammo',rngBonus:42},'Mythril Arrows':{slot:'ammo',rngBonus:60},
  'Frost Arrows':{slot:'ammo',rngBonus:82},
  
  'Leather Hat':{slot:'helm',def:4,rng:2},'Leather Tunic':{slot:'body',def:11,rng:4},'Leather Pants':{slot:'legs',def:8,rng:3},
  'Leather Boots':{slot:'boots',def:2,rng:1},'Leather Gloves':{slot:'gloves',def:3,rng:1},
  
  'Reinforced Hat':{slot:'helm',def:9,rng:5},'Reinforced Tunic':{slot:'body',def:22,rng:8},'Reinforced Pants':{slot:'legs',def:17,rng:6},
  'Reinforced Boots':{slot:'boots',def:6,rng:3},'Reinforced Gloves':{slot:'gloves',def:6,rng:2},
  
  'Green Dragon Hat':{slot:'helm',def:17,rng:10},'Green Dragon Tunic':{slot:'body',def:37,rng:15},'Green Dragon Pants':{slot:'legs',def:29,rng:12},
  'Green Dragon Boots':{slot:'boots',def:12,rng:6},'Green Dragon Gloves':{slot:'gloves',def:10,rng:5},
  
  'Blue Dragon Hat':{slot:'helm',def:25,rng:16},'Blue Dragon Tunic':{slot:'body',def:50,rng:24},'Blue Dragon Pants':{slot:'legs',def:40,rng:18},
  'Blue Dragon Boots':{slot:'boots',def:17,rng:10},'Blue Dragon Gloves':{slot:'gloves',def:14,rng:8},
  
  'Red Dragon Hat':{slot:'helm',def:35,rng:24},'Red Dragon Tunic':{slot:'body',def:68,rng:35},'Red Dragon Pants':{slot:'legs',def:53,rng:28},
  'Red Dragon Boots':{slot:'boots',def:25,rng:15},'Red Dragon Gloves':{slot:'gloves',def:20,rng:12},
  
  'Black Dragon Hat':{slot:'helm',def:55,rng:35},'Black Dragon Tunic':{slot:'body',def:104,rng:50},'Black Dragon Pants':{slot:'legs',def:83,rng:40},
  'Black Dragon Boots':{slot:'boots',def:37,rng:22},'Black Dragon Gloves':{slot:'gloves',def:29,rng:18},
  
  'Frost Dragon Hat':{slot:'helm',def:76,rng:48},'Frost Dragon Tunic':{slot:'body',def:143,rng:68},'Frost Dragon Pants':{slot:'legs',def:114,rng:55},
  'Frost Dragon Boots':{slot:'boots',def:50,rng:30},'Frost Dragon Gloves':{slot:'gloves',def:45,rng:25},

  
  'Tidalscale Crossbow':{slot:'weapon',rng:380,minHit:0.1,ranged:true,twoHand:true},
  'Abyssal Arrows':{slot:'ammo',rngBonus:115},
  'Tidalscale Hat':{slot:'helm',def:104,rng:68},'Tidalscale Tunic':{slot:'body',def:197,rng:96},'Tidalscale Pants':{slot:'legs',def:158,rng:77},
  'Tidalscale Boots':{slot:'boots',def:69,rng:42},'Tidalscale Gloves':{slot:'gloves',def:62,rng:35},
  
  'Aeonscale Bow':{slot:'weapon',rng:569,minHit:0.12,ranged:true,twoHand:true},
  'Aeon Arrows':{slot:'ammo',rngBonus:172},

  'Runic Quiver':{slot:'shield',quiver:true,rangedMult:1.15},
  'Wraith Quiver':{slot:'shield',quiver:true,rangedMult:1.12,rangedScale:0.03},
  "Berserker's Sigil":{slot:'ammo',sigil:true,meleeMult:1.35,drPenalty:0.10},

  'Wraith Sigil':{slot:'ammo',sigil:true,meleeMult:1.32,meleeScale:0.033,drPenalty:0.10},

  "Hunter's Gloves":{slot:'gloves',def:106,atk:16,rng:44,magic:57,hunterLvl:15},
  "Hunter's Boots":{slot:'boots',def:121,str:11,rng:54,magic:57,hunterLvl:35},
  "Hunter's Cloak":{slot:'cape',def:114,atk:58,str:50,rng:126,magic:126,hunterLvl:50},
  "Hunter's Hood":{slot:'helm',def:176,str:15,rng:82,magic:102,hunterLvl:65},
  "Hunter's Charm":{slot:'amulet',def:50,atk:62,str:62,rng:94,magic:94,lifesteal:0.016,hunterLvl:80},
  "Hunter's Ring":{slot:'ring1',def:34,atk:86,str:74,rng:110,magic:110,hunterLvl:95},
  "Alpha Hunter's Cloak":{slot:'cape',def:114,atk:58,str:50,rng:126,magic:126,hunterLvl:110},
  "Alpha Hunter's Charm":{slot:'amulet',def:50,atk:62,str:62,rng:94,magic:94,lifesteal:0.016,hunterLvl:130},

  'Wraith Rune':{slot:'ammo',rune:true,infinite:true,magicMult:1.40,magicScale:0.05},

  'Sapling Helm':{slot:'helm',skillOf:'woodcutting',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_treant',setTier:1},
  'Sapling Chestplate':{slot:'body',skillOf:'woodcutting',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_treant',setTier:1},
  'Sapling Leggings':{slot:'legs',skillOf:'woodcutting',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_treant',setTier:1},
  'Sapling Boots':{slot:'boots',skillOf:'woodcutting',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_treant',setTier:1},
  'Sapling Gloves':{slot:'gloves',skillOf:'woodcutting',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_treant',setTier:1},
  'Heartwood Helm':{slot:'helm',skillOf:'woodcutting',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_treant',setTier:2},
  'Heartwood Chestplate':{slot:'body',skillOf:'woodcutting',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_treant',setTier:2},
  'Heartwood Leggings':{slot:'legs',skillOf:'woodcutting',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_treant',setTier:2},
  'Heartwood Boots':{slot:'boots',skillOf:'woodcutting',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_treant',setTier:2},
  'Heartwood Gloves':{slot:'gloves',skillOf:'woodcutting',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_treant',setTier:2},
  'Elderwood Helm':{slot:'helm',skillOf:'woodcutting',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_treant',setTier:3},
  'Elderwood Chestplate':{slot:'body',skillOf:'woodcutting',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_treant',setTier:3},
  'Elderwood Leggings':{slot:'legs',skillOf:'woodcutting',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_treant',setTier:3},
  'Elderwood Boots':{slot:'boots',skillOf:'woodcutting',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_treant',setTier:3},
  'Elderwood Gloves':{slot:'gloves',skillOf:'woodcutting',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_treant',setTier:3},
  'Reef Helm':{slot:'helm',skillOf:'fishing',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_kraken',setTier:1},
  'Reef Chestplate':{slot:'body',skillOf:'fishing',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_kraken',setTier:1},
  'Reef Leggings':{slot:'legs',skillOf:'fishing',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_kraken',setTier:1},
  'Reef Boots':{slot:'boots',skillOf:'fishing',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_kraken',setTier:1},
  'Reef Gloves':{slot:'gloves',skillOf:'fishing',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_kraken',setTier:1},
  'Deepsea Helm':{slot:'helm',skillOf:'fishing',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_kraken',setTier:2},
  'Deepsea Chestplate':{slot:'body',skillOf:'fishing',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_kraken',setTier:2},
  'Deepsea Leggings':{slot:'legs',skillOf:'fishing',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_kraken',setTier:2},
  'Deepsea Boots':{slot:'boots',skillOf:'fishing',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_kraken',setTier:2},
  'Deepsea Gloves':{slot:'gloves',skillOf:'fishing',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_kraken',setTier:2},
  'Leviathan Helm':{slot:'helm',skillOf:'fishing',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_kraken',setTier:3},
  'Leviathan Chestplate':{slot:'body',skillOf:'fishing',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_kraken',setTier:3},
  'Leviathan Leggings':{slot:'legs',skillOf:'fishing',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_kraken',setTier:3},
  'Leviathan Boots':{slot:'boots',skillOf:'fishing',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_kraken',setTier:3},
  'Leviathan Gloves':{slot:'gloves',skillOf:'fishing',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_kraken',setTier:3},
  'Slate Helm':{slot:'helm',skillOf:'mining',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_golem',setTier:1},
  'Slate Chestplate':{slot:'body',skillOf:'mining',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_golem',setTier:1},
  'Slate Leggings':{slot:'legs',skillOf:'mining',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_golem',setTier:1},
  'Slate Boots':{slot:'boots',skillOf:'mining',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_golem',setTier:1},
  'Slate Gloves':{slot:'gloves',skillOf:'mining',skillSpeed:0.01,skillScale:0.006,treasureFind:0.01,treasureScale:0.006,bossSet:'skill_boss_golem',setTier:1},
  'Jade Helm':{slot:'helm',skillOf:'mining',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_golem',setTier:2},
  'Jade Chestplate':{slot:'body',skillOf:'mining',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_golem',setTier:2},
  'Jade Leggings':{slot:'legs',skillOf:'mining',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_golem',setTier:2},
  'Jade Boots':{slot:'boots',skillOf:'mining',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_golem',setTier:2},
  'Jade Gloves':{slot:'gloves',skillOf:'mining',skillSpeed:0.02,skillScale:0.008,treasureFind:0.02,treasureScale:0.008,bossSet:'skill_boss_golem',setTier:2},
  'Obsidian Helm':{slot:'helm',skillOf:'mining',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_golem',setTier:3},
  'Obsidian Chestplate':{slot:'body',skillOf:'mining',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_golem',setTier:3},
  'Obsidian Leggings':{slot:'legs',skillOf:'mining',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_golem',setTier:3},
  'Obsidian Boots':{slot:'boots',skillOf:'mining',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_golem',setTier:3},
  'Obsidian Gloves':{slot:'gloves',skillOf:'mining',skillSpeed:0.03,skillScale:0.010,treasureFind:0.03,treasureScale:0.010,bossSet:'skill_boss_golem',setTier:3},
  'Aeonscale Hat':{slot:'helm',def:154,rng:102},'Aeonscale Tunic':{slot:'body',def:291,rng:143},'Aeonscale Pants':{slot:'legs',def:233,rng:116},
  'Aeonscale Boots':{slot:'boots',def:103,rng:63},'Aeonscale Gloves':{slot:'gloves',def:90,rng:52},
  
  'Copper Gloves':{slot:'gloves',def:4},'Iron Gloves':{slot:'gloves',def:8},'Steel Gloves':{slot:'gloves',def:14},
  'Cobalt Gloves':{slot:'gloves',def:20},'Titanium Gloves':{slot:'gloves',def:28},'Mythril Gloves':{slot:'gloves',def:42},
  
  'Copper Ring':{slot:'ring1',atk:2,def:2,rng:3},'Iron Ring':{slot:'ring1',atk:4,def:4},'Gold Ring':{slot:'ring1',magic:6,def:4},
  'Ruby Ring':{slot:'ring1',atk:15,str:6},'Sapphire Ring':{slot:'ring1',def:10,magic:10},
  'Emerald Ring':{slot:'ring1',rng:15,def:10},'Diamond Ring':{slot:'ring1',atk:5,str:5,def:25},
  'Void Ring':{slot:'ring1',atk:25,str:15,def:10,rng:35,magic:35},
  'Infernal Ring':{slot:'ring1',atk:30,str:20,def:15},
  
  'Copper Amulet':{slot:'amulet',atk:3,def:2},'Iron Amulet':{slot:'amulet',atk:5,def:4},'Gold Amulet':{slot:'amulet',magic:8,def:5},
  'Ruby Amulet':{slot:'amulet',atk:18,str:8},'Sapphire Amulet':{slot:'amulet',def:12,magic:12},
  'Emerald Amulet':{slot:'amulet',rng:18,def:12},'Diamond Amulet':{slot:'amulet',atk:8,str:8,def:30},

  'Topaz Amulet':{slot:'amulet',prodSpeed:0.06,prodScale:0.015},
  'Amethyst Amulet':{slot:'amulet',gathSpeed:0.06,gathScale:0.015},
  'Pearl Ring':{slot:'ring1',skillXp:0.05,skillXpScale:0.0125},
  'Ancient Amulet':{slot:'amulet',rng:25,def:15,atk:10},
  'Void Heart':{slot:'amulet',atk:28,str:18,def:12,rng:40,magic:40},
  'Infernal Pendant':{slot:'amulet',atk:35,str:25,def:18},
  'Glacial Amulet':{slot:'amulet',atk:15,str:15,def:30,rng:40,magic:40,lifesteal:0.01},
  
  'Leather Cape':{slot:'cape',def:3},'Wool Cape':{slot:'cape',def:6,str:2},
  'Silk Cape':{slot:'cape',def:12,rng:5},'Shadow Cape':{slot:'cape',def:25,atk:10,str:8,rng:45,magic:45},
  'Infernal Cape':{slot:'cape',def:45,atk:20,str:15,lifesteal:0.005},
  'Frost Cape':{slot:'cape',def:62,atk:15,str:12,rng:58,magic:58},
  
  'Volcanic Whip':{slot:'weapon',atk:115,str:25,lifesteal:0.01,legendary:true},
  'Volcanic Wand':{slot:'weapon',magic:165,lifesteal:0.01,legendary:true},
  'Volcanic Crossbow':{slot:'weapon',rng:240,minHit:0.08,ranged:true,twoHand:true,lifesteal:0.01,legendary:true},
  'Chieftain Crown':{slot:'helm',def:18,atk:8,str:7,rng:15,magic:19},'Lich Crown':{slot:'helm',def:55,atk:12,str:10,rng:24,magic:30},
  'Void Heart':{slot:'amulet',atk:20,str:20,def:20,rng:20,magic:20},
  'Frost Ring':{slot:'ring1',atk:35,str:25,def:15,rng:48,magic:48},
  'Frozen Crown':{slot:'helm',def:125,atk:25,str:20,rng:35,magic:35},


  'Abyssal Ring':{slot:'ring1',atk:72,str:62,def:28},
  'Abyssal Amulet':{slot:'amulet',atk:52,str:52,def:42,lifesteal:0.02},
  'Abyssal Cape':{slot:'cape',def:95,atk:48,str:42},
  
  'Tidalscale Ring':{slot:'ring1',rng:92,def:22},
  'Tidalscale Amulet':{slot:'amulet',rng:78,def:35,lifesteal:0.02},
  'Tidalscale Cape':{slot:'cape',rng:105,def:72},
  
  'Abyssal Crown':{slot:'helm',def:175,atk:47,str:41,rng:88,magic:110},

  
  'Aeonsteel Ring':{slot:'ring1',atk:108,str:93,def:42},
  'Aeonsteel Amulet':{slot:'amulet',atk:78,str:78,def:63,lifesteal:0.02},
  'Aeonsteel Cape':{slot:'cape',def:142,atk:72,str:63},
  'Aeonscale Ring':{slot:'ring1',rng:138,def:33},
  'Aeonscale Amulet':{slot:'amulet',rng:117,def:52,lifesteal:0.02},
  'Aeonscale Cape':{slot:'cape',rng:157,def:108},
  'Relic Crown':{slot:'helm',def:262,atk:70,str:62,rng:132,magic:165},
  
  'Tidegrave':{slot:'weapon',atk:577,str:140,lifesteal:0.01,twoHand:true,legendary:true},
  'Wraithpiercer':{slot:'weapon',rng:649,minHit:0.12,ranged:true,twoHand:true,lifesteal:0.01,legendary:true},
  'Relicbrand Staff':{slot:'weapon',magic:768,twoHand:true,lifesteal:0.01,legendary:true},


  "Ashlyn's Greatsword":{slot:'weapon',atk:512,str:126,lifesteal:0.01,twoHand:true},
  "Ashlyn's Longbow":{slot:'weapon',rng:576,minHit:0.12,ranged:true,twoHand:true,lifesteal:0.01},
  "Ashlyn's Staff":{slot:'weapon',magic:682,twoHand:true,lifesteal:0.01},
  "Ashlyn's Crown":{slot:'helm',def:226,atk:70,str:60,rng:108,magic:134},
  "Ashlyn's Cuirass":{slot:'body',def:424,str:37},
  "Ashlyn's Greaves":{slot:'legs',def:340,str:30},
  "Ashlyn's Gauntlets":{slot:'gloves',def:133,atk:20},
  "Ashlyn's Boots":{slot:'boots',def:151,str:14},
  
  "Ashlyn's Jerkin":{slot:'body',def:298,rng:151},
  "Ashlyn's Chaps":{slot:'legs',def:239,rng:123},
  "Ashlyn's Bracers":{slot:'gloves',def:93,rng:55},
  "Ashlyn's Hunting Boots":{slot:'boots',def:106,rng:67},
  
  "Ashlyn's Robe":{slot:'body',def:362,magic:174},
  "Ashlyn's Silk Pants":{slot:'legs',def:290,magic:130},
  "Ashlyn's Silk Gloves":{slot:'gloves',def:113,magic:71},
  "Ashlyn's Silk Boots":{slot:'boots',def:128,magic:71},

  "Ashlyn's Ring":{slot:'ring1',def:43,atk:114,str:98,rng:146,magic:146},
  "Ashlyn's Amulet":{slot:'amulet',def:64,atk:82,str:82,rng:124,magic:124,lifesteal:0.02},

  'Apprentice Staff':{slot:'weapon',magic:33,twoHand:true},
  'Apprentice Tome':{slot:'shield',def:5,magic:6},
  'Apprentice Hood':{slot:'helm',def:5,magic:3},
  'Apprentice Robe':{slot:'body',def:13,magic:6},
  'Apprentice Pants':{slot:'legs',def:9,magic:4},
  'Apprentice Boots':{slot:'boots',def:3,magic:2},
  'Apprentice Gloves':{slot:'gloves',def:3,magic:2},
  'Apprentice Cape':{slot:'cape',def:4,magic:3},
  'Adept Staff':{slot:'weapon',magic:55,twoHand:true},
  'Adept Tome':{slot:'shield',def:10,magic:12},
  'Adept Hood':{slot:'helm',def:11,magic:7},
  'Adept Robe':{slot:'body',def:26,magic:11},
  'Adept Pants':{slot:'legs',def:20,magic:8},
  'Adept Boots':{slot:'boots',def:8,magic:4},
  'Adept Gloves':{slot:'gloves',def:7,magic:4},
  'Adept Cape':{slot:'cape',def:8,magic:6},
  'Mage Staff':{slot:'weapon',magic:88,twoHand:true},
  'Mage Tome':{slot:'shield',def:21,magic:20},
  'Mage Hood':{slot:'helm',def:20,magic:14},
  'Mage Robe':{slot:'body',def:45,magic:19},
  'Mage Pants':{slot:'legs',def:36,magic:14},
  'Mage Boots':{slot:'boots',def:14,magic:7},
  'Mage Gloves':{slot:'gloves',def:12,magic:7},
  'Mage Cape':{slot:'cape',def:16,magic:10},
  'Sorcerer Staff':{slot:'weapon',magic:128,twoHand:true},
  'Sorcerer Tome':{slot:'shield',def:28,magic:30},
  'Sorcerer Hood':{slot:'helm',def:30,magic:21},
  'Sorcerer Robe':{slot:'body',def:61,magic:28},
  'Sorcerer Pants':{slot:'legs',def:48,magic:21},
  'Sorcerer Boots':{slot:'boots',def:20,magic:11},
  'Sorcerer Gloves':{slot:'gloves',def:17,magic:11},
  'Sorcerer Cape':{slot:'cape',def:26,magic:16},
  'Warlock Staff':{slot:'weapon',magic:175,twoHand:true},
  'Warlock Tome':{slot:'shield',def:48,magic:42},
  'Warlock Hood':{slot:'helm',def:43,magic:31},
  'Warlock Robe':{slot:'body',def:82,magic:40},
  'Warlock Pants':{slot:'legs',def:64,magic:30},
  'Warlock Boots':{slot:'boots',def:30,magic:16},
  'Warlock Gloves':{slot:'gloves',def:24,magic:16},
  'Warlock Cape':{slot:'cape',def:38,magic:23},
  'Archmage Staff':{slot:'weapon',magic:240,twoHand:true},
  'Archmage Tome':{slot:'shield',def:60,magic:58},
  'Archmage Hood':{slot:'helm',def:67,magic:44},
  'Archmage Robe':{slot:'body',def:127,magic:56},
  'Archmage Pants':{slot:'legs',def:101,magic:42},
  'Archmage Boots':{slot:'boots',def:45,magic:23},
  'Archmage Gloves':{slot:'gloves',def:36,magic:23},
  'Archmage Cape':{slot:'cape',def:52,magic:32},
  
  'Frostweave Staff':{slot:'weapon',magic:320,twoHand:true},
  'Frostweave Tome':{slot:'shield',def:78,magic:80},
  'Frostweave Hood':{slot:'helm',def:92,magic:60},
  'Frostweave Robe':{slot:'body',def:173,magic:78},
  'Frostweave Pants':{slot:'legs',def:139,magic:58},
  'Frostweave Boots':{slot:'boots',def:61,magic:32},
  'Frostweave Gloves':{slot:'gloves',def:54,magic:32},
  'Frostweave Cape':{slot:'cape',def:72,magic:44},

  
  'Abyssweave Staff':{slot:'weapon',magic:450,twoHand:true},
  'Abyssweave Wand':{slot:'weapon',magic:255},
  'Abyssweave Tome':{slot:'shield',def:110,magic:112},
  'Abyssweave Hood':{slot:'helm',def:127,magic:85},
  'Abyssweave Robe':{slot:'body',def:240,magic:110},
  'Abyssweave Pants':{slot:'legs',def:191,magic:82},
  'Abyssweave Boots':{slot:'boots',def:84,magic:45},
  'Abyssweave Gloves':{slot:'gloves',def:75,magic:45},
  'Abyssweave Ring':{slot:'ring1',magic:92,def:22},
  'Abyssweave Amulet':{slot:'amulet',magic:78,def:35,lifesteal:0.02},
  'Abyssweave Cape':{slot:'cape',magic:105,def:72},
  
  'Aeonweave Staff':{slot:'weapon',magic:674,twoHand:true},
  'Aeonweave Wand':{slot:'weapon',magic:382},
  'Aeonweave Tome':{slot:'shield',def:163,magic:168},
  'Aeonweave Hood':{slot:'helm',def:187,magic:127},
  'Aeonweave Robe':{slot:'body',def:354,magic:165},
  'Aeonweave Pants':{slot:'legs',def:283,magic:123},
  'Aeonweave Boots':{slot:'boots',def:125,magic:67},
  'Aeonweave Gloves':{slot:'gloves',def:110,magic:67},
  'Aeonweave Ring':{slot:'ring1',magic:138,def:33},
  'Aeonweave Amulet':{slot:'amulet',magic:117,def:52,lifesteal:0.02},
  'Aeonweave Cape':{slot:'cape',magic:157,def:108},


  
  'Apprentice Wand':{slot:'weapon',magic:14},
  'Adept Wand':{slot:'weapon',magic:30},
  'Mage Wand':{slot:'weapon',magic:50},
  'Sorcerer Wand':{slot:'weapon',magic:70},
  'Warlock Wand':{slot:'weapon',magic:94},
  'Archmage Wand':{slot:'weapon',magic:140},
  'Frostweave Wand':{slot:'weapon',magic:180},




  'Spark':{slot:'ammo',magicMult:1.02},
  'Fire Bolt':{slot:'ammo',magicMult:1.03},
  'Ice Shard':{slot:'ammo',magicMult:1.04},
  'Lightning Strike':{slot:'ammo',magicMult:1.05},
  
  'Flame Wave':{slot:'ammo',magicMult:1.06},
  'Frost Nova':{slot:'ammo',magicMult:1.07},
  'Chain Lightning':{slot:'ammo',magicMult:1.08},
  'Inferno':{slot:'ammo',magicMult:1.09},
  'Blizzard':{slot:'ammo',magicMult:1.10},
  
  'Thunder Storm':{slot:'ammo',magicMult:1.14},
  'Meteor':{slot:'ammo',magicMult:1.15},
  'Glacial Spike':{slot:'ammo',magicMult:1.16},
  'Arc Surge':{slot:'ammo',magicMult:1.18},
  
  'Pyroclasm':{slot:'ammo',magicMult:1.20},
  'Frozen Orb':{slot:'ammo',magicMult:1.22},
  'Plasma Bolt':{slot:'ammo',magicMult:1.24},
  'Flame Tempest':{slot:'ammo',magicMult:1.26},
  'Absolute Zero':{slot:'ammo',magicMult:1.28},
  
  'Voltaic Barrage':{slot:'ammo',magicMult:1.30},
  'Dragon Fire':{slot:'ammo',magicMult:1.33},
  'Glacial Fury':{slot:'ammo',magicMult:1.37},
  'Void Bolt':{slot:'ammo',magicMult:1.40},
  
  'Cataclysm':{slot:'ammo',magicMult:1.43},
  'Celestial Storm':{slot:'ammo',magicMult:1.46},
  'Armageddon':{slot:'ammo',magicMult:1.48},
  'Oblivion':{slot:'ammo',magicMult:1.50},
  'Tidal Surge':{slot:'ammo',magicMult:1.52},
  'Abyssal Wave':{slot:'ammo',magicMult:1.54},
  'Soul Rend':{slot:'ammo',magicMult:1.56},
  'Depth Collapse':{slot:'ammo',magicMult:1.59},
  'Abyssal Annihilation':{slot:'ammo',magicMult:1.61},
  'Wraith Torrent':{slot:'ammo',magicMult:1.66},
  'Drowned Cataclysm':{slot:'ammo',magicMult:1.72},
  'Spark Rune':     {slot:'ammo',magicMult:1.02,infinite:true},
  'Fire Rune':      {slot:'ammo',magicMult:1.03,infinite:true},
  'Ice Rune':       {slot:'ammo',magicMult:1.04,infinite:true},
  'Storm Rune':     {slot:'ammo',magicMult:1.05,infinite:true},
  'Flame Rune':     {slot:'ammo',magicMult:1.06,infinite:true},
  'Frost Rune':     {slot:'ammo',magicMult:1.07,infinite:true},
  'Chain Rune':     {slot:'ammo',magicMult:1.08,infinite:true},
  'Inferno Rune':   {slot:'ammo',magicMult:1.09,infinite:true},
  'Blizzard Rune':  {slot:'ammo',magicMult:1.10,infinite:true},
  'Thunder Rune':   {slot:'ammo',magicMult:1.14,infinite:true},
  'Dragonfire Rune':{slot:'ammo',magicMult:1.33,infinite:true},
  'Frost Covenant Rune': {slot:'ammo',magicMult:1.20,infinite:true}
};
const MONSTERS = {
  meadow:[
    {id:'chicken',name:'Chicken',level:1,hp:17,atk:2,str:2,def:1,xp:7,gold:[0,2],icon:'chicken',drops:[{item:'Feathers',c:1,q:[4,8]},{item:'Bones',c:1,q:[1,1]},{item:'Raw Chicken',c:1,q:[1,1]}]},
    {id:'rat',name:'Giant Rat',level:3,hp:30,atk:3,str:4,def:2,xp:9,gold:[2,6],icon:'rat',drops:[{item:'Bones',c:1,q:[1,1]},{item:'Rat Tail',c:0.4,q:[1,1]},{item:'Copper Ore',c:0.15,q:[1,2]},{item:'Leather Boots',c:0.02,q:[1,1]},{item:'Copper Boots',c:0.015,q:[1,1]},{item:'Apprentice Boots',c:0.015,q:[1,1]}]},
    {id:'cow',name:'Cow',level:6,hp:53,atk:7,str:8,def:4,xp:12,gold:[6,15],icon:'cow',drops:[{item:'Hide',c:1,q:[1,1]},{item:'Big Bones',c:1,q:[1,1]},{item:'Copper Boots',c:0.03,q:[1,1]},{item:'Leather Hat',c:0.02,q:[1,1]},{item:'Copper Gloves',c:0.015,q:[1,1]},{item:'Leather Gloves',c:0.02,q:[1,1]},{item:'Apprentice Gloves',c:0.015,q:[1,1]}]},
    {id:'goblin',name:'Goblin',level:12,hp:86,atk:13,str:18,def:7,xp:14,gold:[14,32],icon:'goblin',drops:[{item:'Bones',c:1,q:[1,2]},{item:'Hide',c:0.12,q:[1,1]},{item:'Copper Bar',c:0.03,q:[1,2]},{item:'Bowstring',c:0.65,q:[1,2]},{item:'Copper Blade',c:0.03,q:[1,1]},{item:'Copper Helm',c:0.02,q:[1,1]},{item:'Short Bow',c:0.02,q:[1,1]},{item:'Copper Gloves',c:0.02,q:[1,1]},{item:'Leather Gloves',c:0.02,q:[1,1]},{item:'Copper Amulet',c:0.01,q:[1,1]},{item:'Copper Ring',c:0.01,q:[1,1]},{item:'Apprentice Hood',c:0.015,q:[1,1]},{item:'Copper Axe',c:0.0015,q:[1,1]}]},
    {id:'bandit',name:'Bandit',level:20,hp:119,atk:22,str:26,def:12,xp:17,gold:[22,48],icon:'bandit',drops:[{item:'Big Bones',c:1,q:[1,1]},{item:'Hide',c:0.22,q:[1,2]},{item:'Iron Ore',c:0.18,q:[1,2]},{item:'Cloth',c:0.35,q:[1,3]},{item:'Iron Sword',c:0.02,q:[1,1]},{item:'Copper Arrows',c:0.08,q:[5,15]},{item:'Iron Boots',c:0.02,q:[1,1]},{item:'Apprentice Wand',c:0.015,q:[1,1]},{item:'Iron Helm',c:0.02,q:[1,1]},{item:'Reinforced Hat',c:0.015,q:[1,1]},{item:'Leather Tunic',c:0.02,q:[1,1]},{item:'Iron Ring',c:0.01,q:[1,1]},{item:'Iron Shield',c:0.018,q:[1,1]},{item:'Copper Pick',c:0.0015,q:[1,1]}]},
    {id:'scorpion',name:'Scorpion',level:22,hp:141,atk:26,str:32,def:16,xp:21,gold:[28,58],icon:'scorpion',drops:[{item:'Venom',c:0.55,q:[1,4]},{item:'Raw Scorpion Meat',c:1,q:[1,1]},{item:'Iron Ore',c:0.12,q:[1,3]},{item:'Iron Gloves',c:0.02,q:[1,1]},{item:'Leather Pants',c:0.02,q:[1,1]},{item:'Apprentice Robe',c:0.015,q:[1,1]},{item:'Iron Legs',c:0.018,q:[1,1]},{item:'Apprentice Pants',c:0.015,q:[1,1]}]},
    {id:'guard',name:'Guard',level:28,hp:182,atk:35,str:41,def:22,xp:27,gold:[38,78],icon:'guard',drops:[{item:'Big Bones',c:1,q:[1,2]},{item:'Iron Bar',c:0.06,q:[1,2]},{item:'Iron Blade',c:0.02,q:[1,1]},{item:'Iron Arrows',c:0.06,q:[5,15]},{item:'Iron Shield',c:0.02,q:[1,1]},{item:'Iron Legs',c:0.02,q:[1,1]},{item:'Iron Amulet',c:0.01,q:[1,1]},{item:'Birch Bow',c:0.02,q:[1,1]},{item:'Apprentice Tome',c:0.015,q:[1,1]},{item:'Reinforced Tunic',c:0.015,q:[1,1]},{item:'Apprentice Pants',c:0.012,q:[1,1]},{item:'Leather Cape',c:0.015,q:[1,1]},{item:'Iron Plate',c:0.018,q:[1,1]}]},
    {id:'meadow_boss',name:'Goblin Chieftain',level:35,hp:495,atk:55,str:50,def:42,xp:45,gold:[110,245],icon:'boss_meadow',boss:true,drops:[{item:'Chieftain Crown',c:0.01,q:[1,1]},{item:'Big Bones',c:1,q:[3,5]},{item:'Copper Bar',c:0.05,q:[3,7]},{item:'Iron Bar',c:0.08,q:[3,5]},{item:'Iron Greatsword',c:0.04,q:[1,1]},{item:'Apprentice Staff',c:0.03,q:[1,1]},{item:'Birch Bow',c:0.03,q:[1,1]},{item:'Iron Plate',c:0.02,q:[1,1]},{item:'Apprentice Hood',c:0.025,q:[1,1]},{item:'Gold Amulet',c:0.01,q:[1,1]},{item:'Reinforced Hat',c:0.025,q:[1,1]},{item:'Iron Helm',c:0.03,q:[1,1]},{item:'Apprentice Robe',c:0.02,q:[1,1]},{item:'Reinforced Tunic',c:0.02,q:[1,1]},{item:'Iron Arrows',c:0.15,q:[10,25]},{item:'Gold Ring',c:0.02,q:[1,1]}]}
  ],
  forest:[
    {id:'spider',name:'Giant Spider',level:38,hp:384,atk:66,str:82,def:38,xp:23,gold:[75,145],icon:'spider',drops:[{item:'Bowstring',c:0.65,q:[1,3]},{item:'Venom',c:0.4,q:[1,2]},{item:'Coal',c:0.25,q:[1,3]},{item:'Steel Arrows',c:0.05,q:[5,15]},{item:'Reinforced Boots',c:0.02,q:[1,1]},{item:'Adept Gloves',c:0.015,q:[1,1]},{item:'Steel Boots',c:0.018,q:[1,1]},{item:'Green Dragon Boots',c:0.015,q:[1,1]},{item:'Adept Boots',c:0.015,q:[1,1]}]},
    {id:'young_dragon',name:'Young Dragon',level:42,hp:576,atk:82,str:98,def:48,xp:30,gold:[120,220],icon:'young_dragon',drops:[{item:'Young Dragon Bones',c:1,q:[1,2]},{item:'Ember Core',c:0.05,q:[1,2]},{item:'Raw Young Dragon Meat',c:0.8,q:[1,1]},{item:'Glyphstone',c:0.18,q:[58,124]},{item:'Hide',c:0.5,q:[2,4]},{item:'Steel Boots',c:0.02,q:[1,1]},{item:'Adept Hood',c:0.015,q:[1,1]},{item:'Ruby Amulet',c:0.01,q:[1,1]},{item:'Reinforced Hat',c:0.02,q:[1,1]},{item:'Steel Gloves',c:0.018,q:[1,1]},{item:'Green Dragon Gloves',c:0.015,q:[1,1]}]},
    {id:'wolf',name:'Dire Wolf',level:46,hp:528,atk:90,str:110,def:52,xp:31,gold:[110,195],icon:'wolf',drops:[{item:'Wolf Pelt',c:0.58,q:[1,2]},{item:'Mossy Bones',c:1,q:[1,2]},{item:'Steel Sword',c:0.02,q:[1,1]},{item:'Steel Arrows',c:0.05,q:[5,15]},{item:'Aspen Bow',c:0.02,q:[1,1]},{item:'Steel Gloves',c:0.02,q:[1,1]},{item:'Reinforced Tunic',c:0.015,q:[1,1]},{item:'Ruby Ring',c:0.008,q:[1,1]},{item:'Steel Shield',c:0.018,q:[1,1]},{item:'Green Dragon Hat',c:0.015,q:[1,1]}]},
    {id:'orc',name:'Orc Warrior',level:52,hp:648,atk:106,str:130,def:62,xp:39,gold:[135,245],icon:'orc',drops:[{item:'Mossy Bones',c:1,q:[1,2]},{item:'Wolf Pelt',c:0.16,q:[1,1]},{item:'Steel Bar',c:0.04,q:[1,3]},{item:'Steel Blade',c:0.02,q:[1,1]},{item:'Adept Wand',c:0.015,q:[1,1]},{item:'Steel Arrows',c:0.06,q:[5,15]},{item:'Steel Legs',c:0.02,q:[1,1]},{item:'Adept Pants',c:0.015,q:[1,1]},{item:'Reinforced Gloves',c:0.02,q:[1,1]},{item:'Wool Cape',c:0.01,q:[1,1]},{item:'Green Dragon Pants',c:0.015,q:[1,1]},{item:'Steel Helm',c:0.018,q:[1,1]},{item:'Steel Axe',c:0.0015,q:[1,1]}]},
    {id:'green_dragon',name:'Green Dragon',level:57,hp:900,atk:114,str:142,def:72,xp:46,gold:[175,315],icon:'green_dragon',drops:[{item:'Small Dragon Bones',c:1,q:[2,3]},{item:'Green Dragonhide',c:1,q:[1,2]},{item:'Ember Core',c:0.1,q:[1,3]},{item:'Raw Small Dragon Meat',c:0.6,q:[1,2]},{item:'Glyphstone',c:0.18,q:[81,172]},{item:'Green Dragon Gloves',c:0.02,q:[1,1]},{item:'Sapphire Amulet',c:0.01,q:[1,1]},{item:'Green Dragon Tunic',c:0.015,q:[1,1]},{item:'Adept Robe',c:0.015,q:[1,1]},{item:'Green Dragon Pants',c:0.018,q:[1,1]},{item:'Steel Plate',c:0.018,q:[1,1]},{item:'Adept Hood',c:0.015,q:[1,1]}]},
    {id:'troll',name:'Forest Troll',level:60,hp:822,atk:122,str:150,def:75,xp:49,gold:[165,285],icon:'troll',drops:[{item:'Giant Bone',c:1,q:[1,2]},{item:'Troll Hide',c:0.35,q:[1,2]},{item:'Cobalt Ore',c:0.12,q:[1,2]},{item:'Steel Greatsword',c:0.02,q:[1,1]},{item:'Cobalt Arrows',c:0.04,q:[5,15]},{item:'Steel Helm',c:0.02,q:[1,1]},{item:'Ruby Amulet',c:0.01,q:[1,1]},{item:'Mage Wand',c:0.015,q:[1,1]},{item:'Steel Shield',c:0.02,q:[1,1]},{item:'Adept Tome',c:0.015,q:[1,1]},{item:'Sapphire Ring',c:0.008,q:[1,1]},{item:'Green Dragon Hat',c:0.015,q:[1,1]},{item:'Cobalt Axe',c:0.001,q:[1,1]}]},
    {id:'forest_boss',name:'Moss Giant Elder',level:68,hp:1500,atk:144,str:150,def:92,xp:110,gold:[315,490],icon:'boss_forest',boss:true,drops:[{item:'Ancient Seed',c:0.15,q:[1,1]},{item:'Giant Bone',c:1,q:[3,5]},{item:'Steel Bar',c:0.08,q:[5,10]},{item:'Cobalt Bar',c:0.02,q:[2,4]},{item:'Cobalt Blade',c:0.03,q:[1,1]},{item:'Redwood Bow',c:0.03,q:[1,1]},{item:'Mage Staff',c:0.025,q:[1,1]},{item:'Cobalt Arrows',c:0.12,q:[10,25]},{item:'Steel Plate',c:0.02,q:[1,1]},{item:'Green Dragon Tunic',c:0.02,q:[1,1]},{item:'Mage Robe',c:0.02,q:[1,1]},{item:'Cobalt Boots',c:0.03,q:[1,1]},{item:'Green Dragon Boots',c:0.02,q:[1,1]},{item:'Mage Boots',c:0.02,q:[1,1]},{item:'Emerald Ring',c:0.02,q:[1,1]},{item:'Silk Cape',c:0.015,q:[1,1]}]}
  ],
  dungeon:[
    {id:'skeleton',name:'Skeleton',level:65,hp:1196,atk:146,str:166,def:78,xp:62,gold:[205,375],icon:'skeleton',drops:[{item:'Ancient Bone',c:1,q:[2,4]},{item:'Cobalt Ore',c:0.15,q:[1,2]},{item:'Cobalt Sword',c:0.02,q:[1,1]},{item:'Cobalt Arrows',c:0.05,q:[5,15]},{item:'Cobalt Helm',c:0.02,q:[1,1]},{item:'Mage Hood',c:0.015,q:[1,1]},{item:'Cobalt Gloves',c:0.02,q:[1,1]},{item:'Cobalt Boots',c:0.018,q:[1,1]},{item:'Blue Dragon Boots',c:0.015,q:[1,1]},{item:'Sorcerer Boots',c:0.015,q:[1,1]},{item:'Cobalt Pick',c:0.001,q:[1,1]}]},
    {id:'zombie',name:'Zombie',level:68,hp:1463,atk:159,str:179,def:72,xp:68,gold:[235,415],icon:'zombie',drops:[{item:'Ancient Bone',c:1,q:[1,3]},{item:'Rotten Flesh',c:0.4,q:[1,2]},{item:'Cobalt Bar',c:0.01,q:[1,2]},{item:'Emerald Amulet',c:0.01,q:[1,1]},{item:'Cobalt Boots',c:0.02,q:[1,1]},{item:'Blue Dragon Boots',c:0.015,q:[1,1]},{item:'Sorcerer Boots',c:0.015,q:[1,1]},{item:'Green Dragon Tunic',c:0.01,q:[1,1]},{item:'Mage Robe',c:0.01,q:[1,1]},{item:'Cobalt Shield',c:0.018,q:[1,1]},{item:'Blue Dragon Gloves',c:0.015,q:[1,1]},{item:'Sorcerer Gloves',c:0.015,q:[1,1]}]},
    {id:'blue_dragon',name:'Blue Dragon',level:72,hp:1671,atk:179,str:211,def:92,xp:78,gold:[265,475],icon:'blue_dragon',drops:[{item:'Small Dragon Bones',c:1,q:[2,4]},{item:'Blue Dragonhide',c:1,q:[1,2]},{item:'Glyphstone',c:0.22,q:[115,208]},{item:'Ember Core',c:0.2,q:[1,3]},{item:'Raw Small Dragon Meat',c:0.5,q:[1,2]},{item:'Cobalt Arrows',c:0.05,q:[5,15]},{item:'Blue Dragon Gloves',c:0.02,q:[1,1]},{item:'Sorcerer Gloves',c:0.015,q:[1,1]},{item:'Cobalt Boots',c:0.018,q:[1,1]},{item:'Blue Dragon Hat',c:0.015,q:[1,1]},{item:'Sorcerer Hood',c:0.015,q:[1,1]}]},
    {id:'ghost',name:'Restless Ghost',level:72,hp:1736,atk:172,str:159,def:68,xp:65,gold:[225,395],icon:'ghost',drops:[{item:'Ectoplasm',c:0.7,q:[1,3]},{item:'Sorcerer Wand',c:0.015,q:[1,1]},{item:'Blue Dragon Hat',c:0.015,q:[1,1]},{item:'Emerald Amulet',c:0.01,q:[1,1]},{item:'Sorcerer Hood',c:0.012,q:[1,1]},{item:'Cobalt Gloves',c:0.018,q:[1,1]},{item:'Cobalt Legs',c:0.018,q:[1,1]}]},
    {id:'vampire',name:'Vampire',level:78,hp:1846,atk:198,str:192,def:95,xp:87,gold:[305,545],icon:'vampire',drops:[{item:'Vital Essence',c:0.45,q:[1,2]},{item:'Ancient Bone',c:1,q:[2,4]},{item:'Cobalt Ore',c:0.15,q:[1,2]},{item:'Cobalt Blade',c:0.02,q:[1,1]},{item:'Redwood Bow',c:0.02,q:[1,1]},{item:'Sapphire Amulet',c:0.01,q:[1,1]},{item:'Cobalt Arrows',c:0.05,q:[5,15]},{item:'Blue Dragon Boots',c:0.015,q:[1,1]},{item:'Blue Dragon Tunic',c:0.012,q:[1,1]},{item:'Sorcerer Pants',c:0.01,q:[1,1]},{item:'Cobalt Legs',c:0.018,q:[1,1]},{item:'Blue Dragon Pants',c:0.015,q:[1,1]},{item:'Cobalt Shield',c:0.018,q:[1,1]}]},
    {id:'demon',name:'Lesser Demon',level:81,hp:2002,atk:211,str:211,def:102,xp:97,gold:[335,605],icon:'demon',drops:[{item:'Demon Ash',c:0.4,q:[1,3]},{item:'Hellfire Bone',c:1,q:[1,2]},{item:'Cobalt Bar',c:0.03,q:[1,2]},{item:'Cobalt Greatsword',c:0.02,q:[1,1]},{item:'Cobalt Arrows',c:0.05,q:[5,15]},{item:'Cobalt Plate',c:0.02,q:[1,1]},{item:'Blue Dragon Tunic',c:0.012,q:[1,1]},{item:'Sorcerer Robe',c:0.015,q:[1,1]},{item:'Cobalt Helm',c:0.018,q:[1,1]},{item:'Cobalt Legs',c:0.018,q:[1,1]}]},
    {id:'dungeon_boss',name:'Lich King',level:85,hp:2925,atk:241,str:231,def:122,xp:190,gold:[465,785],icon:'boss_dungeon',boss:true,drops:[{item:'Lich Crown',c:0.01,q:[1,1]},{item:'Hellfire Bone',c:1,q:[4,8]},{item:'Cobalt Bar',c:0.05,q:[3,6]},{item:'Cobalt Blade',c:0.03,q:[1,1]},{item:'Redwood Bow',c:0.025,q:[1,1]},{item:'Sorcerer Staff',c:0.02,q:[1,1]},{item:'Cobalt Arrows',c:0.1,q:[10,25]},{item:'Cobalt Boots',c:0.03,q:[1,1]},{item:'Blue Dragon Hat',c:0.02,q:[1,1]},{item:'Sorcerer Hood',c:0.025,q:[1,1]},{item:'Sorcerer Tome',c:0.02,q:[1,1]},{item:'Cobalt Gloves',c:0.03,q:[1,1]},{item:'Blue Dragon Gloves',c:0.025,q:[1,1]},{item:'Diamond Ring',c:0.015,q:[1,1]},{item:'Diamond Amulet',c:0.01,q:[1,1]},{item:'Cobalt Helm',c:0.025,q:[1,1]},{item:'Cobalt Plate',c:0.02,q:[1,1]},{item:'Cobalt Legs',c:0.02,q:[1,1]},{item:'Cobalt Shield',c:0.02,q:[1,1]}]}
  ],
    shadowlands:[
    {id:'wraith',name:'Shadow Wraith',level:78,hp:2324,atk:207,str:203,def:85,xp:97,gold:[255,475],icon:'wraith',drops:[{item:'Shadow Essence',c:0.55,q:[1,3]},{item:'Giant Bone',c:0.6,q:[1,2]},{item:'Titanium Ore',c:0.15,q:[1,2]},{item:'Shadowsteel Ore',c:0.12,q:[1,1]},{item:'Titanium Arrows',c:0.04,q:[5,15]},{item:'Titanium Boots',c:0.02,q:[1,1]},{item:'Warlock Hood',c:0.015,q:[1,1]},{item:'Shadow Cape',c:0.01,q:[1,1]},{item:'Red Dragon Boots',c:0.015,q:[1,1]},{item:'Warlock Boots',c:0.015,q:[1,1]}]},
    {id:'shade',name:'Void Shade',level:82,hp:2450,atk:221,str:203,def:95,xp:109,gold:[295,545],icon:'shade',drops:[{item:'Void Crystal',c:0.3,q:[1,2]},{item:'Giant Bone',c:0.6,q:[1,2]},{item:'Titanium Bar',c:0.01,q:[1,2]},{item:'Titanium Sword',c:0.02,q:[1,1]},{item:'Titanium Arrows',c:0.04,q:[5,15]},{item:'Warlock Wand',c:0.015,q:[1,1]},{item:'Titanium Shield',c:0.02,q:[1,1]},{item:'Warlock Tome',c:0.015,q:[1,1]},{item:'Diamond Ring',c:0.008,q:[1,1]},{item:'Titanium Gloves',c:0.018,q:[1,1]},{item:'Red Dragon Gloves',c:0.015,q:[1,1]},{item:'Warlock Gloves',c:0.015,q:[1,1]}]},
    {id:'red_dragon',name:'Red Dragon',level:84,hp:2548,atk:245,str:269,def:115,xp:141,gold:[415,705],icon:'red_dragon',drops:[{item:'Dragon Bones',c:1,q:[2,4]},{item:'Red Dragonhide',c:1,q:[1,2]},{item:'Ember Core',c:0.4,q:[1,3]},{item:'Raw Dragon Meat',c:0.4,q:[2,3]},{item:'Glyphstone',c:0.3,q:[145,259]},{item:'Ebony Bow',c:0.02,q:[1,1]},{item:'Titanium Arrows',c:0.04,q:[5,15]},{item:'Warlock Staff',c:0.015,q:[1,1]},{item:'Red Dragon Gloves',c:0.02,q:[1,1]},{item:'Warlock Gloves',c:0.015,q:[1,1]},{item:'Red Dragon Tunic',c:0.015,q:[1,1]},{item:'Red Dragon Hat',c:0.015,q:[1,1]},{item:'Titanium Helm',c:0.018,q:[1,1]}]},
    {id:'shadow_knight',name:'Dark Knight',level:85,hp:2681,atk:235,str:235,def:108,xp:129,gold:[375,675],icon:'shadow_knight',drops:[{item:'Hellfire Bone',c:1,q:[1,3]},{item:'Shadowsteel Ore',c:0.25,q:[1,2]},{item:'Titanium Blade',c:0.02,q:[1,1]},{item:'Titanium Arrows',c:0.04,q:[5,15]},{item:'Diamond Amulet',c:0.01,q:[1,1]},{item:'Titanium Legs',c:0.02,q:[1,1]},{item:'Red Dragon Pants',c:0.012,q:[1,1]},{item:'Warlock Pants',c:0.015,q:[1,1]},{item:'Titanium Gloves',c:0.02,q:[1,1]},{item:'Titanium Plate',c:0.018,q:[1,1]},{item:'Red Dragon Tunic',c:0.015,q:[1,1]},{item:'Warlock Robe',c:0.015,q:[1,1]}]},
    {id:'nightmare',name:'Nightmare',level:86,hp:2870,atk:249,str:241,def:98,xp:121,gold:[345,635],icon:'nightmare',drops:[{item:'Shadow Essence',c:0.6,q:[2,4]},{item:'Ectoplasm',c:0.4,q:[1,2]},{item:'Void Crystal',c:0.2,q:[1,1]},{item:'Warlock Robe',c:0.015,q:[1,1]},{item:'Titanium Arrows',c:0.04,q:[5,15]},{item:'Void Ring',c:0.005,q:[1,1]},{item:'Warlock Hood',c:0.015,q:[1,1]},{item:'Red Dragon Hat',c:0.015,q:[1,1]}]},
    {id:'soul_devourer',name:'Soul Devourer',level:87,hp:3031,atk:258,str:249,def:105,xp:137,gold:[405,715],icon:'soul_devourer',drops:[{item:'Shadow Essence',c:0.7,q:[2,5]},{item:'Vital Essence',c:0.5,q:[1,3]},{item:'Shadowsteel Ore',c:0.18,q:[1,2]},{item:'Warlock Wand',c:0.015,q:[1,1]},{item:'Red Dragon Tunic',c:0.012,q:[1,1]},{item:'Red Dragon Pants',c:0.015,q:[1,1]},{item:'Warlock Pants',c:0.015,q:[1,1]},{item:'Titanium Boots',c:0.018,q:[1,1]}]},
    {id:'abyss_walker',name:'Abyss Walker',level:88,hp:3192,atk:269,str:263,def:115,xp:155,gold:[465,835],icon:'abyss_walker',drops:[{item:'Void Crystal',c:0.4,q:[1,3]},{item:'Shadow Essence',c:0.8,q:[3,6]},{item:'Shadowsteel Ore',c:0.22,q:[1,2]},{item:'Titanium Arrows',c:0.04,q:[5,15]},{item:'Titanium Boots',c:0.02,q:[1,1]},{item:'Red Dragon Boots',c:0.015,q:[1,1]},{item:'Warlock Boots',c:0.015,q:[1,1]},{item:'Shadow Cape',c:0.015,q:[1,1]},{item:'Titanium Legs',c:0.018,q:[1,1]},{item:'Titanium Shield',c:0.018,q:[1,1]}]},
    {id:'shadow_boss',name:'Voidspawn',level:94,hp:4690,atk:417,str:406,def:145,xp:317,gold:[945,1625],icon:'boss_shadow',boss:true,drops:[{item:'Void Heart',c:0.01,q:[1,1]},{item:'Hellfire Bone',c:1,q:[5,10]},{item:'Shadow Essence',c:1,q:[8,15]},{item:'Void Crystal',c:0.6,q:[3,6]},{item:'Titanium Bar',c:0.03,q:[2,4]},{item:'Titanium Greatsword',c:0.03,q:[1,1]},{item:'Ebony Bow',c:0.03,q:[1,1]},{item:'Warlock Staff',c:0.02,q:[1,1]},{item:'Titanium Arrows',c:0.1,q:[10,25]},{item:'Titanium Boots',c:0.02,q:[1,1]},{item:'Red Dragon Hat',c:0.018,q:[1,1]},{item:'Warlock Hood',c:0.018,q:[1,1]},{item:'Warlock Tome',c:0.018,q:[1,1]},{item:'Red Dragon Gloves',c:0.018,q:[1,1]},{item:'Void Ring',c:0.02,q:[1,1]},{item:'Titanium Helm',c:0.02,q:[1,1]},{item:'Titanium Plate',c:0.02,q:[1,1]},{item:'Red Dragon Tunic',c:0.018,q:[1,1]},{item:'Warlock Robe',c:0.018,q:[1,1]}]}
  ],
  volcano:[
    {id:'fire_elem',name:'Fire Elemental',level:91,hp:4328,atk:293,str:293,def:105,xp:145,gold:[425,775],icon:'fire_elem',drops:[{item:'Ember Core',c:0.5,q:[1,3]},{item:'Hellfire Bone',c:0.5,q:[1,2]},{item:'Mythril Ore',c:0.15,q:[1,2]},{item:'Mythril Arrows',c:0.04,q:[5,15]},{item:'Mythril Boots',c:0.02,q:[1,1]},{item:'Archmage Hood',c:0.015,q:[1,1]},{item:'Black Dragon Boots',c:0.015,q:[1,1]},{item:'Archmage Boots',c:0.015,q:[1,1]},{item:'Mythril Gloves',c:0.018,q:[1,1]}]},
    {id:'lava_golem',name:'Lava Golem',level:92,hp:4425,atk:303,str:297,def:135,xp:169,gold:[495,905],icon:'lava_golem',drops:[{item:'Molten Core',c:0.35,q:[1,2]},{item:'Hellfire Bone',c:0.6,q:[1,3]},{item:'Mythril Ore',c:0.2,q:[1,2]},{item:'Mythril Sword',c:0.02,q:[1,1]},{item:'Mythril Arrows',c:0.04,q:[5,15]},{item:'Archmage Wand',c:0.015,q:[1,1]},{item:'Mythril Shield',c:0.02,q:[1,1]},{item:'Archmage Tome',c:0.015,q:[1,1]},{item:'Black Dragon Gloves',c:0.015,q:[1,1]},{item:'Archmage Gloves',c:0.015,q:[1,1]},{item:'Mythril Helm',c:0.018,q:[1,1]}]},
    {id:'black_dragon',name:'Black Dragon',level:93,hp:4568,atk:357,str:378,def:152,xp:237,gold:[695,1185],icon:'black_dragon',drops:[{item:'Dragon Bones',c:1,q:[3,5]},{item:'Black Dragonhide',c:1,q:[1,3]},{item:'Ember Core',c:0.5,q:[1,3]},{item:'Raw Dragon Meat',c:0.3,q:[2,4]},{item:'Glyphstone',c:0.35,q:[187,285]},{item:'Mythril Arrows',c:0.04,q:[5,15]},{item:'Mythril Legs',c:0.02,q:[1,1]},{item:'Black Dragon Pants',c:0.015,q:[1,1]},{item:'Archmage Pants',c:0.015,q:[1,1]},{item:'Black Dragon Gloves',c:0.02,q:[1,1]},{item:'Archmage Gloves',c:0.015,q:[1,1]},{item:'Black Dragon Hat',c:0.015,q:[1,1]},{item:'Archmage Hood',c:0.015,q:[1,1]},{item:'Mythril Plate',c:0.018,q:[1,1]}]},
    {id:'magma_serpent',name:'Magma Serpent',level:96,hp:4620,atk:333,str:318,def:122,xp:197,gold:[595,1085],icon:'magma_serpent',drops:[{item:'Molten Core',c:0.45,q:[1,3]},{item:'Ember Core',c:0.6,q:[2,4]},{item:'Mythril Ore',c:0.18,q:[1,2]},{item:'Mythril Blade',c:0.02,q:[1,1]},{item:'Mythril Arrows',c:0.04,q:[5,15]},{item:'Archmage Staff',c:0.015,q:[1,1]},{item:'Black Dragon Tunic',c:0.015,q:[1,1]},{item:'Archmage Robe',c:0.015,q:[1,1]},{item:'Mythril Shield',c:0.018,q:[1,1]}]},
    {id:'phoenix',name:'Phoenix',level:97,hp:4538,atk:342,str:333,def:128,xp:209,gold:[635,1145],icon:'phoenix',drops:[{item:'Phoenix Feather',c:0.25,q:[1,2]},{item:'Feathers',c:1,q:[8,16]},{item:'Hellfire Bone',c:0.7,q:[2,4]},{item:'Eternal Ember',c:0.1,q:[1,1]},{item:'Mythril Bar',c:0.012,q:[1,2]},{item:'Mythril Blade',c:0.02,q:[1,1]},{item:'Mythril Arrows',c:0.04,q:[5,15]},{item:'Mythril Helm',c:0.02,q:[1,1]},{item:'Black Dragon Hat',c:0.015,q:[1,1]},{item:'Archmage Hood',c:0.015,q:[1,1]},{item:'Infernal Pendant',c:0.008,q:[1,1]},{item:'Black Dragon Tunic',c:0.015,q:[1,1]},{item:'Archmage Robe',c:0.015,q:[1,1]}]},
    {id:'inferno_titan',name:'Inferno Titan',level:98,hp:4770,atk:378,str:368,def:148,xp:261,gold:[795,1445],icon:'inferno_titan',drops:[{item:'Molten Core',c:0.55,q:[2,4]},{item:'Eternal Ember',c:0.15,q:[1,2]},{item:'Hellfire Bone',c:0.8,q:[3,5]},{item:'Mythril Greatsword',c:0.02,q:[1,1]},{item:'Mythril Arrows',c:0.04,q:[5,15]},{item:'Mythril Gloves',c:0.02,q:[1,1]},{item:'Black Dragon Tunic',c:0.012,q:[1,1]},{item:'Archmage Robe',c:0.012,q:[1,1]},{item:'Infernal Cape',c:0.008,q:[1,1]},{item:'Mythril Plate',c:0.018,q:[1,1]},{item:'Mythril Legs',c:0.018,q:[1,1]}]},
    {id:'ash_demon',name:'Ash Demon',level:99,hp:4853,atk:398,str:357,def:138,xp:241,gold:[715,1285],icon:'ash_demon',drops:[{item:'Eternal Ember',c:0.2,q:[1,2]},{item:'Vital Essence',c:0.4,q:[2,4]},{item:'Hellfire Bone',c:0.9,q:[2,5]},{item:'Mythril Shield',c:0.02,q:[1,1]},{item:'Mythril Arrows',c:0.04,q:[5,15]},{item:'Black Dragon Hat',c:0.02,q:[1,1]},{item:'Archmage Hood',c:0.02,q:[1,1]},{item:'Black Dragon Pants',c:0.018,q:[1,1]},{item:'Infernal Ring',c:0.008,q:[1,1]},{item:'Archmage Pants',c:0.018,q:[1,1]},{item:'Archmage Tome',c:0.015,q:[1,1]}]},
    {id:'volcano_boss',name:'Infernal Lord',level:103,hp:7575,atk:591,str:570,def:165,xp:625,gold:[1885,3075],icon:'boss_volcano',boss:true,drops:[{item:'Volcanic Whip',c:0.02,q:[1,1]},{item:'Volcanic Wand',c:0.02,q:[1,1]},{item:'Volcanic Crossbow',c:0.02,q:[1,1]},{item:'Dragon Bones',c:1,q:[6,10]},{item:'Eternal Ember',c:0.5,q:[2,4]},{item:'Mythril Bar',c:0.03,q:[2,5]},{item:'Mythril Greatsword',c:0.03,q:[1,1]},{item:'Archmage Staff',c:0.025,q:[1,1]},{item:'Mythril Arrows',c:0.12,q:[15,30]},{item:'Mythril Plate',c:0.02,q:[1,1]},{item:'Black Dragon Tunic',c:0.02,q:[1,1]},{item:'Archmage Robe',c:0.02,q:[1,1]},{item:'Black Dragon Hat',c:0.018,q:[1,1]},{item:'Archmage Hood',c:0.018,q:[1,1]},{item:'Archmage Cape',c:0.012,q:[1,1]},{item:'Infernal Cape',c:0.015,q:[1,1]},{item:'Mythril Helm',c:0.02,q:[1,1]},{item:'Mythril Legs',c:0.02,q:[1,1]},{item:'Mythril Shield',c:0.02,q:[1,1]},{item:'Black Dragon Boots',c:0.018,q:[1,1]},{item:'Archmage Boots',c:0.018,q:[1,1]},{item:'Infernal Pendant',c:0.02,q:[1,1]},{item:'Infernal Ring',c:0.02,q:[1,1]}]}
  ],
  frostlands:[
    {id:'ice_wolf',name:'Frost Wolf',level:101,hp:7360,atk:472,str:456,def:175,xp:650,gold:[1950,3175],icon:'ice_wolf',drops:[{item:'Frozen Pelt',c:0.8,q:[1,3]},{item:'Frost Bone',c:1,q:[2,4]},{item:'Mythril Arrows',c:0.05,q:[5,15]},{item:'Frost Gloves',c:0.02,q:[1,1]},{item:'Frost Dragonhide',c:0.15,q:[1,1]},{item:'Frost Boots',c:0.018,q:[1,1]},{item:'Frost Dragon Boots',c:0.015,q:[1,1]},{item:'Frostweave Boots',c:0.015,q:[1,1]}]},
    {id:'ice_elemental',name:'Ice Elemental',level:102,hp:7760,atk:504,str:488,def:185,xp:725,gold:[2175,3525],icon:'ice_elemental',drops:[{item:'Frozen Core',c:0.6,q:[1,3]},{item:'Frost Bone',c:0.7,q:[1,3]},{item:'Frost Arrows',c:0.04,q:[5,15]},{item:'Frostweave Hood',c:0.015,q:[1,1]},{item:'Frostweave Gloves',c:0.015,q:[1,1]},{item:'Frost Dragon Gloves',c:0.015,q:[1,1]}]},
    {id:'yeti',name:'Frozen Yeti',level:104,hp:8400,atk:536,str:520,def:198,xp:800,gold:[2400,3900],icon:'yeti',drops:[{item:'Frozen Pelt',c:1,q:[2,4]},{item:'Frost Bone',c:1,q:[2,5]},{item:'Glacial Bar',c:0.02,q:[1,2]},{item:'Frost Sword',c:0.02,q:[1,1]},{item:'Frost Boots',c:0.02,q:[1,1]},{item:'Frost Shield',c:0.018,q:[1,1]},{item:'Frost Dragon Hat',c:0.015,q:[1,1]},{item:'Frostweave Hood',c:0.015,q:[1,1]}]},
    {id:'frost_giant',name:'Frost Giant',level:106,hp:9096,atk:573,str:557,def:212,xp:885,gold:[2655,4305],icon:'frost_giant',drops:[{item:'Giant Frost Bone',c:1,q:[3,5]},{item:'Frozen Core',c:0.5,q:[2,4]},{item:'Frost Greatsword',c:0.025,q:[1,1]},{item:'Frost Shield',c:0.02,q:[1,1]},{item:'Frost Helm',c:0.02,q:[1,1]},{item:'Frost Legs',c:0.018,q:[1,1]},{item:'Frost Dragon Pants',c:0.015,q:[1,1]},{item:'Frostweave Pants',c:0.015,q:[1,1]},{item:'Frozen Bow',c:0.018,q:[1,1]}]},
    {id:'ice_dragon',name:'Frost Dragon',level:108,hp:9896,atk:616,str:600,def:228,xp:975,gold:[2925,4725],icon:'ice_dragon',drops:[{item:'Frost Dragon Bones',c:1,q:[3,6]},{item:'Frost Dragonhide',c:1,q:[2,4]},{item:'Frozen Bow',c:0.03,q:[1,1]},{item:'Raw Frost Dragon Meat',c:0.5,q:[2,4]},{item:'Frost Arrows',c:0.05,q:[10,20]},{item:'Ember Core',c:1,q:[1,3]},{item:'Glyphstone',c:0.45,q:[267,395]},{item:'Frost Dragon Gloves',c:0.02,q:[1,1]},{item:'Frost Dragon Hat',c:0.018,q:[1,1]},{item:'Frost Dragon Pants',c:0.018,q:[1,1]}]},
    {id:'blizzard_wraith',name:'Blizzard Wraith',level:109,hp:9416,atk:648,str:616,def:215,xp:1050,gold:[3150,5100],icon:'blizzard_wraith',drops:[{item:'Frozen Essence',c:0.7,q:[2,5]},{item:'Frost Bone',c:0.8,q:[2,4]},{item:'Glacial Crystal',c:0.25,q:[1,2]},{item:'Ice Shard',c:0.3,q:[2,8]},{item:'Frostweave Staff',c:0.015,q:[1,1]},{item:'Frostweave Hood',c:0.018,q:[1,1]},{item:'Frostweave Robe',c:0.015,q:[1,1]},{item:'Frostweave Pants',c:0.015,q:[1,1]},{item:'Frostweave Cape',c:0.012,q:[1,1]},{item:'Frost Dragon Hat',c:0.015,q:[1,1]}]},
    {id:'ice_golem',name:'Glacial Golem',level:111,hp:10696,atk:696,str:680,def:245,xp:1175,gold:[3525,5625],icon:'ice_golem',drops:[{item:'Glacial Core',c:0.4,q:[1,2]},{item:'Frozen Heart Pendant',c:0.005,q:[1,1]},{item:'Giant Frost Bone',c:0.9,q:[3,6]},{item:'Frost Blade',c:0.02,q:[1,1]},{item:'Frost Legs',c:0.02,q:[1,1]},{item:'Frostweave Pants',c:0.015,q:[1,1]},{item:'Frost Plate',c:0.018,q:[1,1]},{item:'Frost Dragon Tunic',c:0.015,q:[1,1]},{item:'Frost Helm',c:0.018,q:[1,1]},{item:'Frozen Bow',c:0.018,q:[1,1]}]},
    {id:'ice_lich',name:'Frozen Lich',level:113,hp:10056,atk:744,str:696,def:235,xp:1265,gold:[3795,6075],icon:'ice_lich',drops:[{item:'Frozen Essence',c:0.8,q:[3,6]},{item:'Glacial Crystal',c:0.35,q:[1,3]},{item:'Frost Bone',c:1,q:[3,5]},{item:'Frostweave Wand',c:0.018,q:[1,1]},{item:'Frostweave Tome',c:0.015,q:[1,1]},{item:'Frost Dragon Hat',c:0.015,q:[1,1]},{item:'Frost Ring',c:0.01,q:[1,1]},{item:'Frostweave Gloves',c:0.015,q:[1,1]},{item:'Frostweave Cape',c:0.012,q:[1,1]}]},
    {id:'frost_boss',name:'Frozen Overlord',level:115,hp:14000,atk:856,str:792,def:275,xp:1850,gold:[5550,8850],icon:'boss_frost',boss:true,drops:[{item:'Frozen Crown',c:0.001,q:[1,1]},{item:'Frost Dragon Bones',c:1,q:[8,12]},{item:'Glacial Crystal',c:0.7,q:[4,8]},{item:'Frozen Essence',c:1,q:[10,18]},{item:'Glacial Bar',c:0.03,q:[1,3]},{item:'Frost Greatsword',c:0.035,q:[1,1]},{item:'Frozen Bow',c:0.03,q:[1,1]},{item:'Frostweave Staff',c:0.025,q:[1,1]},{item:'Frost Arrows',c:0.15,q:[20,40]},{item:'Frost Plate',c:0.025,q:[1,1]},{item:'Frost Dragon Tunic',c:0.02,q:[1,1]},{item:'Frostweave Robe',c:0.02,q:[1,1]},{item:'Frost Helm',c:0.02,q:[1,1]},{item:'Frost Dragon Hat',c:0.02,q:[1,1]},{item:'Frostweave Hood',c:0.02,q:[1,1]},{item:'Frost Cape',c:0.018,q:[1,1]},{item:'Frost Ring',c:0.015,q:[1,1]},{item:'Glacial Amulet',c:0.005,q:[1,1]},{item:'Frost Legs',c:0.02,q:[1,1]},{item:'Frost Dragon Pants',c:0.018,q:[1,1]},{item:'Frostweave Pants',c:0.018,q:[1,1]},{item:'Frost Shield',c:0.02,q:[1,1]},{item:'Frost Boots',c:0.02,q:[1,1]},{item:'Frost Dragon Boots',c:0.018,q:[1,1]},{item:'Frostweave Boots',c:0.018,q:[1,1]},{item:'Frost Gloves',c:0.02,q:[1,1]},{item:'Frost Dragon Gloves',c:0.018,q:[1,1]},{item:'Frostweave Gloves',c:0.018,q:[1,1]},{item:'Frostweave Cape',c:0.015,q:[1,1]}]}
  ],
  abyssal:[
    {id:'siltjaw',name:'Siltjaw',level:131,hp:16000,atk:1000,str:680,def:420,xp:2800,gold:[8400,13600],icon:'siltjaw',drops:[{item:'Abyssal Scale',c:0.9,q:[2,4]},{item:'Abyssal Bone',c:1,q:[2,4]},{item:'Abyssalite Ore',c:0.15,q:[1,2]},{item:'Abyssal Boots',c:0.018,q:[1,1]},{item:'Abyssal Gloves',c:0.015,q:[1,1]},{item:'Tidalscale Hat',c:0.015,q:[1,1]},{item:'Abyssweave Pants',c:0.015,q:[1,1]}]},
    {id:'abyssal_ray',name:'Abyssal Ray',level:132,hp:17200,atk:1060,str:710,def:445,xp:3050,gold:[9150,14850],icon:'abyssal_ray',drops:[{item:'Abyssal Scale',c:0.8,q:[2,4]},{item:'Deep Crystal',c:0.5,q:[1,2]},{item:'Tidalscale Gloves',c:0.015,q:[1,1]},{item:'Abyssweave Hood',c:0.015,q:[1,1]},{item:'Abyssal Helm',c:0.015,q:[1,1]}]},
    {id:'depth_stalker',name:'Depth Stalker',level:133,hp:18400,atk:1120,str:740,def:465,xp:3300,gold:[9900,16100],icon:'depth_stalker',drops:[{item:'Abyssal Bone',c:1,q:[2,5]},{item:'Deep Shard',c:0.35,q:[1,2]},{item:'Abyssalite Ore',c:0.2,q:[1,2]},{item:'Abyssal Sword',c:0.02,q:[1,1]},{item:'Abyssal Arrows',c:0.05,q:[5,15]},{item:'Abyssal Legs',c:0.018,q:[1,1]},{item:'Tidalscale Boots',c:0.015,q:[1,1]},{item:'Abyssweave Gloves',c:0.015,q:[1,1]}]},
    {id:'deepfin_shark',name:'Deepfin Shark',level:134,hp:19800,atk:1185,str:775,def:490,xp:3600,gold:[10800,17400],icon:'deepfin_shark',drops:[{item:'Abyssal Scale',c:1,q:[3,5]},{item:'Raw Deepfin Meat',c:0.6,q:[2,4]},{item:'Deep Crystal',c:0.4,q:[1,2]},{item:'Abyssalite Bar',c:0.01,q:[1,1]},{item:'Abyssal Blade',c:0.02,q:[1,1]},{item:'Tidalscale Pants',c:0.015,q:[1,1]},{item:'Abyssweave Boots',c:0.015,q:[1,1]},{item:'Abyssal Ring',c:0.006,q:[1,1]}]},
    {id:'lurking_horror',name:'Lurking Horror',level:135,hp:21000,atk:1255,str:810,def:510,xp:3900,gold:[11700,18900],icon:'lurking_horror',drops:[{item:'Deep Shard',c:0.5,q:[1,3]},{item:'Abyssal Bone',c:1,q:[3,6]},{item:'Abyssal Shield',c:0.018,q:[1,1]},{item:'Tidalscale Hat',c:0.015,q:[1,1]},{item:'Tidalscale Pants',c:0.015,q:[1,1]},{item:'Abyssweave Robe',c:0.015,q:[1,1]},{item:'Tidalscale Ring',c:0.006,q:[1,1]}]},
    {id:'razorjaw_eel',name:'Razorjaw Eel',level:136,hp:22400,atk:1320,str:845,def:530,xp:4200,gold:[12600,20400],icon:'razorjaw_eel',drops:[{item:'Raw Razorjaw Meat',c:0.7,q:[2,4]},{item:'Abyssal Scale',c:0.9,q:[2,5]},{item:'Deep Crystal',c:0.45,q:[1,3]},{item:'Abyssal Greatsword',c:0.02,q:[1,1]},{item:'Abyssal Legs',c:0.015,q:[1,1]},{item:'Tidalscale Tunic',c:0.015,q:[1,1]},{item:'Abyssweave Hood',c:0.015,q:[1,1]},{item:'Abyssweave Pants',c:0.015,q:[1,1]},{item:'Abyssweave Ring',c:0.006,q:[1,1]}]},
    {id:'void_banshee',name:'Void Banshee',level:137,hp:23200,atk:1425,str:860,def:545,xp:4370,gold:[13100,21200],icon:'void_banshee',drops:[{item:'Deep Crystal',c:0.7,q:[2,4]},{item:'Abyssweave Amulet',c:0.005,q:[1,1]},{item:'Abyssal Bone',c:1,q:[2,5]},{item:'Abyssalite Ore',c:0.22,q:[1,2]},{item:'Abyssweave Staff',c:0.018,q:[1,1]},{item:'Abyssweave Hood',c:0.016,q:[1,1]},{item:'Abyssweave Robe',c:0.016,q:[1,1]},{item:'Abyssweave Ring',c:0.006,q:[1,1]}]},
    {id:'crushclaw_crab',name:'Crushclaw Crab',level:138,hp:24000,atk:1390,str:880,def:560,xp:4550,gold:[13650,22050],icon:'crushclaw_crab',drops:[{item:'Abyssal Bone',c:1,q:[3,6]},{item:'Deep Shard',c:0.6,q:[2,4]},{item:'Abyssalite Ore',c:0.25,q:[1,2]},{item:'Abyssal Blade',c:0.018,q:[1,1]},{item:'Abyssal Arrows',c:0.05,q:[5,15]},{item:'Abyssal Helm',c:0.018,q:[1,1]},{item:'Tidalscale Boots',c:0.015,q:[1,1]},{item:'Tidalscale Gloves',c:0.015,q:[1,1]},{item:'Abyssweave Gloves',c:0.015,q:[1,1]},{item:'Abyssal Amulet',c:0.005,q:[1,1]}]},
    {id:'tidewitch',name:'Tidewitch',level:139,hp:24800,atk:1490,str:930,def:570,xp:4720,gold:[14150,22850],icon:'tidewitch',drops:[{item:'Abyssal Scale',c:0.8,q:[2,5]},{item:'Deep Shard',c:0.65,q:[2,4]},{item:'Bowstring',c:0.65,q:[3,5]},{item:'Abyssalite Bar',c:0.012,q:[1,1]},{item:'Tidalscale Crossbow',c:0.018,q:[1,1]},{item:'Tidalscale Tunic',c:0.016,q:[1,1]},{item:'Tidalscale Pants',c:0.016,q:[1,1]},{item:'Tidalscale Amulet',c:0.005,q:[1,1]}]},
    {id:'coral_fiend',name:'Coral Fiend',level:140,hp:25600,atk:1460,str:915,def:580,xp:4900,gold:[14700,23700],icon:'coral_fiend',drops:[{item:'Deep Shard',c:0.7,q:[2,5]},{item:'Deep Crystal',c:0.55,q:[1,3]},{item:'Abyssalite Bar',c:0.015,q:[1,2]},{item:'Abyssweave Wand',c:0.015,q:[1,1]},{item:'Abyssweave Tome',c:0.015,q:[1,1]},{item:'Abyssal Plate',c:0.018,q:[1,1]},{item:'Tidalscale Pants',c:0.015,q:[1,1]},{item:'Abyssweave Robe',c:0.015,q:[1,1]},{item:'Tidalscale Amulet',c:0.005,q:[1,1]},{item:'Abyssweave Amulet',c:0.005,q:[1,1]}]},
    {id:'abyssal_siren',name:'Abyssal Siren',level:141,hp:26400,atk:1510,str:940,def:590,xp:5100,gold:[15300,24600],icon:'abyssal_siren',drops:[{item:'Deep Crystal',c:0.65,q:[2,4]},{item:'Deep Shard',c:0.75,q:[2,5]},{item:'Abyssalite Bar',c:0.018,q:[1,2]},{item:'Abyssal Blade',c:0.016,q:[1,1]},{item:'Abyssal Plate',c:0.018,q:[1,1]},{item:'Abyssweave Wand',c:0.016,q:[1,1]},{item:'Abyssal Cape',c:0.01,q:[1,1]},{item:'Abyssweave Cape',c:0.01,q:[1,1]},{item:'Abyssweave Amulet',c:0.006,q:[1,1]}]},
    {id:'abyssal_angler',name:'Abyssal Angler',level:142,hp:27200,atk:1530,str:950,def:600,xp:5300,gold:[15900,25500],icon:'abyssal_angler',drops:[{item:'Raw Abyssal Angler',c:0.5,q:[1,2]},{item:'Deep Shard',c:0.8,q:[3,6]},{item:'Deep Crystal',c:0.6,q:[2,4]},{item:'Abyssalite Bar',c:0.02,q:[1,2]},{item:'Abyssweave Staff',c:0.015,q:[1,1]},{item:'Abyssal Shield',c:0.018,q:[1,1]},{item:'Abyssal Cape',c:0.01,q:[1,1]},{item:'Tidalscale Cape',c:0.01,q:[1,1]},{item:'Abyssweave Cape',c:0.01,q:[1,1]},{item:'Abyssal Amulet',c:0.006,q:[1,1]},{item:'Tidalscale Ring',c:0.006,q:[1,1]}]},
    {id:'abyssal_boss',name:'Drowned Colossus',level:160,hp:42000,atk:1950,str:1200,def:720,xp:9500,gold:[28500,45500],icon:'abyssal_boss',boss:true,drops:[{item:'Abyssal Crown',c:0.001,q:[1,1]},{item:'Tome of Abyssal Knowledge',c:0.00004,q:[1,1]},{item:'Pet Whistle (1 day)',c:0.0002,q:[1,1]},{item:'Pet Whistle (7 days)',c:0.00002,q:[1,1]},{item:'Colossus Bone',c:1,q:[10,16]},{item:'Deep Crystal',c:0.8,q:[5,10]},{item:'Deep Shard',c:1,q:[12,20]},{item:'Abyssalite Bar',c:0.04,q:[2,5]},{item:'Abyssal Greatsword',c:0.035,q:[1,1]},{item:'Tidalscale Crossbow',c:0.03,q:[1,1]},{item:'Abyssweave Staff',c:0.025,q:[1,1]},{item:'Abyssal Arrows',c:0.05,q:[25,50]},{item:'Abyssal Plate',c:0.02,q:[1,1]},{item:'Abyssal Helm',c:0.02,q:[1,1]},{item:'Abyssal Legs',c:0.02,q:[1,1]},{item:'Abyssal Shield',c:0.018,q:[1,1]},{item:'Abyssal Boots',c:0.018,q:[1,1]},{item:'Abyssal Gloves',c:0.018,q:[1,1]},{item:'Abyssal Ring',c:0.012,q:[1,1]},{item:'Abyssal Amulet',c:0.008,q:[1,1]},{item:'Abyssal Cape',c:0.012,q:[1,1]},{item:'Tidalscale Tunic',c:0.02,q:[1,1]},{item:'Tidalscale Hat',c:0.02,q:[1,1]},{item:'Tidalscale Pants',c:0.018,q:[1,1]},{item:'Tidalscale Boots',c:0.018,q:[1,1]},{item:'Tidalscale Gloves',c:0.018,q:[1,1]},{item:'Tidalscale Ring',c:0.012,q:[1,1]},{item:'Tidalscale Amulet',c:0.008,q:[1,1]},{item:'Tidalscale Cape',c:0.012,q:[1,1]},{item:'Abyssweave Robe',c:0.02,q:[1,1]},{item:'Abyssweave Hood',c:0.02,q:[1,1]},{item:'Abyssweave Pants',c:0.018,q:[1,1]},{item:'Abyssweave Boots',c:0.018,q:[1,1]},{item:'Abyssweave Gloves',c:0.018,q:[1,1]},{item:'Abyssweave Ring',c:0.012,q:[1,1]},{item:'Abyssweave Amulet',c:0.008,q:[1,1]},{item:'Abyssweave Cape',c:0.012,q:[1,1]}]}
  ],
  ruins:[
    {id:'stone_warden',name:'Stone Warden',level:146,hp:54000,atk:2070,str:1415,def:760,xp:9790,gold:[29200,47300],icon:'stone_warden',drops:[{item:'Aeon Scale',c:0.9,q:[2,4]},{item:'Ruin Bone',c:1,q:[2,4]},{item:'Aeonite Ore',c:0.15,q:[1,2]},{item:'Relic Shard',c:0.2,q:[1,2]},{item:'Aeonsteel Greatsword',c:0.012,q:[1,1]},{item:'Aeonsteel Shield',c:0.014,q:[1,1]},{item:'Aeonsteel Boots',c:0.018,q:[1,1]},{item:'Aeonsteel Gloves',c:0.015,q:[1,1]},{item:'Aeonsteel Helm',c:0.012,q:[1,1]},{item:'Aeonscale Hat',c:0.015,q:[1,1]},{item:'Aeonweave Pants',c:0.015,q:[1,1]},{item:'Aeonsteel Amulet',c:0.005,q:[1,1]}]},
    {id:'tomb_eel',name:'Tomb Eel',level:148,hp:58000,atk:2210,str:1485,def:805,xp:10680,gold:[31900,51600],icon:'tomb_eel',drops:[{item:'Aeon Scale',c:0.8,q:[2,4]},{item:'Raw Relicfin',c:0.6,q:[2,4]},{item:'Aeon Crystal',c:0.5,q:[1,2]},{item:'Ruin Bone',c:1,q:[1,3]},{item:'Bowstring',c:0.65,q:[4,6]},{item:'Aeon Arrows',c:0.04,q:[5,15]},{item:'Aeonscale Bow',c:0.012,q:[1,1]},{item:'Aeonscale Gloves',c:0.015,q:[1,1]},{item:'Aeonscale Pants',c:0.012,q:[1,1]},{item:'Aeonweave Hood',c:0.015,q:[1,1]},{item:'Aeonsteel Helm',c:0.015,q:[1,1]},{item:'Aeonscale Amulet',c:0.005,q:[1,1]}]},
    {id:'ruin_guardian',name:'Ruin Guardian',level:150,hp:63000,atk:2345,str:1545,def:850,xp:11590,gold:[34800,56000],icon:'ruin_guardian',drops:[{item:'Ruin Bone',c:1,q:[2,5]},{item:'Relic Shard',c:0.35,q:[1,2]},{item:'Aeonite Ore',c:0.2,q:[1,2]},{item:'Aeon Scale',c:0.5,q:[1,3]},{item:'Aeon Arrows',c:0.05,q:[5,15]},{item:'Aeonite Bar',c:0.008,q:[1,1]},{item:'Aeonsteel Sword',c:0.015,q:[1,1]},{item:'Aeonsteel Blade',c:0.012,q:[1,1]},{item:'Aeonsteel Legs',c:0.018,q:[1,1]},{item:'Aeonsteel Gloves',c:0.012,q:[1,1]},{item:'Aeonscale Boots',c:0.015,q:[1,1]},{item:'Aeonweave Gloves',c:0.015,q:[1,1]}]},
    {id:'golem_drifter',name:'Golem Drifter',level:152,hp:68000,atk:2485,str:1615,def:895,xp:12580,gold:[37700,60800],icon:'golem_drifter',drops:[{item:'Ruin Bone',c:1,q:[3,6]},{item:'Relic Shard',c:0.5,q:[1,3]},{item:'Aeonite Ore',c:0.25,q:[1,2]},{item:'Aeonite Bar',c:0.01,q:[1,1]},{item:'Aeonsteel Greatsword',c:0.012,q:[1,1]},{item:'Aeonsteel Shield',c:0.018,q:[1,1]},{item:'Aeonsteel Plate',c:0.012,q:[1,1]},{item:'Aeonscale Hat',c:0.015,q:[1,1]},{item:'Aeonweave Robe',c:0.015,q:[1,1]},{item:'Aeonweave Boots',c:0.012,q:[1,1]},{item:'Aeonsteel Ring',c:0.006,q:[1,1]},{item:'Aeonsteel Amulet',c:0.004,q:[1,1]}]},
    {id:'hollow_sentinel',name:'Hollow Sentinel',level:154,hp:72500,atk:2620,str:1690,def:945,xp:13660,gold:[41000,66200],icon:'hollow_sentinel',drops:[{item:'Aeon Crystal',c:0.7,q:[2,4]},{item:'Ruin Bone',c:1,q:[2,5]},{item:'Aeonite Ore',c:0.22,q:[1,2]},{item:'Relic Shard',c:0.4,q:[1,2]},{item:'Aeonweave Staff',c:0.018,q:[1,1]},{item:'Aeonweave Wand',c:0.012,q:[1,1]},{item:'Aeonweave Tome',c:0.01,q:[1,1]},{item:'Aeonweave Hood',c:0.016,q:[1,1]},{item:'Aeonsteel Plate',c:0.015,q:[1,1]},{item:'Aeonsteel Boots',c:0.012,q:[1,1]},{item:'Aeonweave Ring',c:0.006,q:[1,1]}]},
    {id:'cursed_archivist',name:'Cursed Archivist',level:156,hp:78000,atk:2770,str:1770,def:995,xp:14810,gold:[44400,71800],icon:'cursed_archivist',drops:[{item:'Aeon Crystal',c:0.65,q:[2,4]},{item:'Relic Shard',c:0.65,q:[2,4]},{item:'Ruin Bone',c:1,q:[2,4]},{item:'Aeonite Bar',c:0.012,q:[1,1]},{item:'Aeon Arrows',c:0.04,q:[5,15]},{item:'Aeonweave Wand',c:0.016,q:[1,1]},{item:'Aeonweave Tome',c:0.014,q:[1,1]},{item:'Aeonweave Pants',c:0.016,q:[1,1]},{item:'Aeonscale Tunic',c:0.015,q:[1,1]},{item:'Aeonweave Amulet',c:0.005,q:[1,1]}]},
    {id:'relic_dragon',name:'Relic Dragon',level:157,hp:80500,atk:2850,str:1810,def:1022,xp:15480,gold:[46200,74400],icon:'relic_dragon',drops:[{item:'Glyphstone',c:0.45,q:[260,420]},{item:'Dragon Fire',c:0.3,q:[15,40]},{item:'Ruin Bone',c:1,q:[2,5]},{item:'Aeon Scale',c:0.7,q:[2,5]},{item:'Aeon Crystal',c:0.4,q:[1,2]},{item:'Aeonite Ore',c:0.2,q:[1,2]},{item:'Aeonweave Staff',c:0.014,q:[1,1]},{item:'Aeonweave Hood',c:0.014,q:[1,1]},{item:'Aeonweave Robe',c:0.014,q:[1,1]},{item:'Aeonweave Cape',c:0.008,q:[1,1]},{item:'Aeonweave Amulet',c:0.004,q:[1,1]}]},
    {id:'ruin_specter',name:'Ruin Specter',level:158,hp:83500,atk:2930,str:1845,def:1050,xp:16080,gold:[48200,78000],icon:'ruin_specter',drops:[{item:'Aeon Scale',c:0.8,q:[2,5]},{item:'Relic Shard',c:0.65,q:[2,4]},{item:'Aeon Crystal',c:0.45,q:[1,2]},{item:'Aeonscale Bow',c:0.018,q:[1,1]},{item:'Aeonscale Pants',c:0.016,q:[1,1]},{item:'Aeonscale Hat',c:0.012,q:[1,1]},{item:'Aeonweave Hood',c:0.012,q:[1,1]},{item:'Aeonsteel Cape',c:0.01,q:[1,1]},{item:'Aeonscale Ring',c:0.006,q:[1,1]}]},
    {id:'void_lurker',name:'Void Lurker',level:160,hp:89500,atk:3095,str:1930,def:1105,xp:17450,gold:[52400,84700],icon:'void_lurker',drops:[{item:'Aeon Crystal',c:0.65,q:[2,4]},{item:'Relic Shard',c:0.75,q:[2,5]},{item:'Raw Gravemaw',c:0.35,q:[1,2]},{item:'Aeonite Bar',c:0.018,q:[1,2]},{item:'Aeonsteel Sword',c:0.02,q:[1,1]},{item:'Aeonsteel Blade',c:0.016,q:[1,1]},{item:'Aeonsteel Legs',c:0.012,q:[1,1]},{item:'Aeonweave Boots',c:0.015,q:[1,1]},{item:'Aeonscale Amulet',c:0.006,q:[1,1]},{item:'Aeonweave Ring',c:0.006,q:[1,1]},{item:'Aeonweave Cape',c:0.01,q:[1,1]},{item:'Aeonscale Cape',c:0.01,q:[1,1]}]},
    {id:'ruins_boss',name:'Relic Wraith',level:185,hp:141500,atk:4070,str:2500,def:1305,xp:33100,gold:[99100,158400],icon:'ruins_boss',boss:true,drops:[{item:'Relic Crown',c:0.001,q:[1,1]},{item:'Tome of the Ancients',c:0.00004,q:[1,1]},{item:'Skilling Pet Whistle (1 day)',c:0.0001,q:[1,1]},{item:'Skilling Pet Whistle (7 days)',c:0.00001,q:[1,1]},{item:'Tidegrave',c:0.001,q:[1,1]},{item:'Wraithpiercer',c:0.001,q:[1,1]},{item:'Relicbrand Staff',c:0.001,q:[1,1]},{item:'Wraith Bone',c:1,q:[10,16]},{item:'Aeon Crystal',c:0.8,q:[5,10]},{item:'Relic Shard',c:1,q:[12,20]},{item:'Aeonite Bar',c:0.04,q:[2,5]},{item:'Aeonsteel Greatsword',c:0.035,q:[1,1]},{item:'Aeonscale Bow',c:0.03,q:[1,1]},{item:'Aeonsteel Sword',c:0.03,q:[1,1]},{item:'Aeonweave Staff',c:0.025,q:[1,1]},{item:'Aeon Arrows',c:0.05,q:[25,50]},{item:'Aeonsteel Plate',c:0.02,q:[1,1]},{item:'Aeonsteel Helm',c:0.02,q:[1,1]},{item:'Aeonsteel Legs',c:0.02,q:[1,1]},{item:'Aeonsteel Shield',c:0.018,q:[1,1]},{item:'Aeonsteel Boots',c:0.018,q:[1,1]},{item:'Aeonsteel Gloves',c:0.018,q:[1,1]},{item:'Aeonsteel Ring',c:0.012,q:[1,1]},{item:'Aeonsteel Amulet',c:0.008,q:[1,1]},{item:'Aeonsteel Cape',c:0.012,q:[1,1]},{item:'Aeonscale Tunic',c:0.02,q:[1,1]},{item:'Aeonscale Hat',c:0.02,q:[1,1]},{item:'Aeonscale Pants',c:0.018,q:[1,1]},{item:'Aeonscale Boots',c:0.018,q:[1,1]},{item:'Aeonscale Gloves',c:0.018,q:[1,1]},{item:'Aeonscale Ring',c:0.012,q:[1,1]},{item:'Aeonscale Amulet',c:0.008,q:[1,1]},{item:'Aeonscale Cape',c:0.012,q:[1,1]},{item:'Aeonweave Robe',c:0.02,q:[1,1]},{item:'Aeonweave Hood',c:0.02,q:[1,1]},{item:'Aeonweave Pants',c:0.018,q:[1,1]},{item:'Aeonweave Boots',c:0.018,q:[1,1]},{item:'Aeonweave Gloves',c:0.018,q:[1,1]},{item:'Aeonweave Ring',c:0.012,q:[1,1]},{item:'Aeonweave Amulet',c:0.008,q:[1,1]},{item:'Aeonweave Cape',c:0.012,q:[1,1]},{item:'Aeonweave Wand',c:0.02,q:[1,1]},{item:'Aeonweave Tome',c:0.018,q:[1,1]},{item:'Wraith Essence',c:0.008,q:[1,1]}]}
  ],

  haunted:[
    {id:'h_chicken',name:'Haunted Chicken',level:5,hp:45,atk:6,str:7,def:3,xp:11,gold:[4,12],icon:'chicken',tint:'green',drops:[{item:'Feathers',c:1,q:[4,8]},{item:'Bones',c:1,q:[1,1]},{item:'Raw Chicken',c:1,q:[1,1]},{item:'Halloween Candy',c:0.1,q:[1,1]},{item:'Small Gathering Candy',c:0.00313,q:[1,1]},{item:'Small Processing Candy',c:0.00313,q:[1,1]},{item:'Small Combat Candy',c:0.00313,q:[1,1]},{item:'Small XP Candy',c:0.00313,q:[1,1]}]},
    {id:'h_spider',name:'Haunted Spider',level:20,hp:130,atk:24,str:28,def:13,xp:18,gold:[24,50],icon:'spider',tint:'purple',drops:[{item:'Bowstring',c:0.65,q:[1,3]},{item:'Venom',c:0.4,q:[1,2]},{item:'Coal',c:0.25,q:[1,3]},{item:'Halloween Candy',c:0.15,q:[1,1]},{item:'Small Gathering Candy',c:0.00313,q:[1,1]},{item:'Small Processing Candy',c:0.00313,q:[1,1]},{item:'Small Combat Candy',c:0.00313,q:[1,1]},{item:'Small XP Candy',c:0.00313,q:[1,1]}]},
    {id:'h_chieftain',name:'Haunted Chieftain',level:40,hp:430,atk:72,str:88,def:42,xp:26,gold:[85,160],icon:'boss_meadow',tint:'green',drops:[{item:'Big Bones',c:1,q:[3,5]},{item:'Iron Arrows',c:0.15,q:[10,25]},{item:'Halloween Candy',c:0.2,q:[1,2]},{item:'Small Gathering Candy',c:0.00375,q:[1,1]},{item:'Small Processing Candy',c:0.00375,q:[1,1]},{item:'Small Combat Candy',c:0.00375,q:[1,1]},{item:'Small XP Candy',c:0.00375,q:[1,1]}]},
    {id:'h_zombie',name:'Haunted Zombie',level:60,hp:850,atk:125,str:155,def:78,xp:50,gold:[170,290],icon:'zombie',tint:'purple',drops:[{item:'Ancient Bone',c:1,q:[1,3]},{item:'Rotten Flesh',c:0.4,q:[1,2]},{item:'Halloween Candy',c:0.3,q:[1,2]},{item:'Large Gathering Candy',c:0.00313,q:[1,1]},{item:'Large Processing Candy',c:0.00313,q:[1,1]},{item:'Large Combat Candy',c:0.00313,q:[1,1]},{item:'Large XP Candy',c:0.00313,q:[1,1]}]},
    {id:'h_demon',name:'Haunted Demon',level:80,hp:1950,atk:205,str:205,def:100,xp:95,gold:[330,600],icon:'demon',tint:'green',drops:[{item:'Demon Ash',c:0.4,q:[1,3]},{item:'Hellfire Bone',c:1,q:[1,2]},{item:'Halloween Candy',c:0.4,q:[2,3]},{item:'Large Gathering Candy',c:0.00313,q:[1,1]},{item:'Large Processing Candy',c:0.00313,q:[1,1]},{item:'Large Combat Candy',c:0.00313,q:[1,1]},{item:'Large XP Candy',c:0.00313,q:[1,1]}]},
    {id:'h_vampire',name:'Haunted Vampire',level:100,hp:6800,atk:450,str:430,def:165,xp:400,gold:[1500,2500],icon:'vampire',tint:'purple',drops:[{item:'Vital Essence',c:0.45,q:[1,2]},{item:'Ancient Bone',c:1,q:[2,4]},{item:'Cobalt Ore',c:0.15,q:[1,2]},{item:'Halloween Candy',c:0.5,q:[2,4]},{item:'Large Gathering Candy',c:0.00375,q:[1,1]},{item:'Large Processing Candy',c:0.00375,q:[1,1]},{item:'Large Combat Candy',c:0.00375,q:[1,1]},{item:'Large XP Candy',c:0.00375,q:[1,1]}]},
    {id:'h_tidewitch',name:'Haunted Tidewitch',level:120,hp:16500,atk:980,str:830,def:340,xp:2400,gold:[6500,10500],icon:'tidewitch',tint:'green',drops:[{item:'Abyssal Scale',c:0.8,q:[2,5]},{item:'Deep Shard',c:0.65,q:[2,4]},{item:'Halloween Candy',c:0.6,q:[3,5]},{item:'Grand Gathering Candy',c:0.0025,q:[1,1]},{item:'Grand Processing Candy',c:0.0025,q:[1,1]},{item:'Grand Combat Candy',c:0.0025,q:[1,1]},{item:'Grand XP Candy',c:0.0025,q:[1,1]}]},
    {id:'h_lich',name:'Haunted Lich',level:140,hp:25600,atk:1460,str:915,def:580,xp:4900,gold:[14700,23700],icon:'ice_lich',tint:'purple',drops:[{item:'Frozen Essence',c:0.8,q:[3,6]},{item:'Glacial Crystal',c:0.35,q:[1,3]},{item:'Frost Bone',c:1,q:[3,5]},{item:'Frozen Core',c:0.5,q:[2,4]},{item:'Halloween Candy',c:0.7,q:[4,6]},{item:'Grand Gathering Candy',c:0.0025,q:[1,1]},{item:'Grand Processing Candy',c:0.0025,q:[1,1]},{item:'Grand Combat Candy',c:0.0025,q:[1,1]},{item:'Grand XP Candy',c:0.0025,q:[1,1]}]},
    {id:'h_guardian',name:'Haunted Guardian',level:165,hp:98500,atk:3400,str:2120,def:1215,xp:19500,gold:[58000,93000],icon:'ruin_guardian',tint:'green',drops:[{item:'Ruin Bone',c:1,q:[2,5]},{item:'Relic Shard',c:0.35,q:[1,2]},{item:'Aeonite Ore',c:0.2,q:[1,2]},{item:'Aeon Scale',c:0.5,q:[1,3]},{item:'Halloween Candy',c:0.8,q:[5,8]},{item:'Grand Gathering Candy',c:0.00313,q:[1,1]},{item:'Grand Processing Candy',c:0.00313,q:[1,1]},{item:'Grand Combat Candy',c:0.00313,q:[1,1]},{item:'Grand XP Candy',c:0.00313,q:[1,1]}]},
    {id:'haunted_boss',name:'Haunted Relic Wraith',level:210,hp:300000,atk:7000,str:4300,def:2300,xp:62000,gold:[180000,290000],icon:'ruins_boss',tint:'boss',boss:true,drops:[{item:'Wraith Bone',c:1,q:[10,16]},{item:'Aeon Crystal',c:0.8,q:[5,10]},{item:'Relic Shard',c:1,q:[12,20]},{item:'Aeon Scale',c:0.6,q:[6,12]},{item:'Ruin Bone',c:0.7,q:[6,12]},{item:'Vital Essence',c:0.5,q:[4,8]},{item:'Aeonite Bar',c:0.05,q:[2,5]},{item:'Wraith Essence',c:0.016,q:[1,1]},{item:'Frozen Core',c:0.6,q:[6,12]},{item:'Halloween Candy',c:1,q:[20,30]},{item:'Grand Combat Candy',c:0.125,q:[1,1]},{item:'Grand Gathering Candy',c:0.04375,q:[1,1]},{item:'Grand Processing Candy',c:0.04375,q:[1,1]},{item:'Grand XP Candy',c:0.04375,q:[1,1]}]}
  ],

  winter: [
    {id:'x_chicken',name:'Jolly Chicken',level:10,hp:40,atk:8,str:10,def:0,hitPct:0.005,cutK:10,xp:0,gold:[0,0],icon:'xmas_chicken',tint:'xgreen',drops:[{item:'Snowflake',c:1,q:[4,6]},{item:'Christmas Gift',c:0.1,q:[1,1]},{item:'Sugar Cookies',c:0.6,q:[1,1]},{item:'Small Candy Cane',c:0.00313,q:[1,1]},{item:'Small Gingerbread',c:0.00313,q:[1,1]},{item:'Small Hot Cocoa',c:0.00313,q:[1,1]},{item:'Small Christmas Chocolate',c:0.00313,q:[1,1]},{item:'Small Coal',c:0.00313,q:[1,1]},{item:'Feathers',c:0.338,q:[4,8],zone:'meadow'},{item:'Hide',c:0.225,q:[1,2],zone:'meadow'},{item:'Iron Ore',c:0.0675,q:[1,2],zone:'meadow'}]},
    {id:'x_goblin',name:'Jolly Goblin',level:20,hp:130,atk:46,str:100,def:0,hitPct:0.05,cutK:88.5,xp:0,gold:[0,0],icon:'xmas_goblin',tint:'xred',drops:[{item:'Snowflake',c:1,q:[6,9]},{item:'Christmas Gift',c:0.15,q:[1,1]},{item:'Sugar Cookies',c:0.9,q:[1,1]},{item:'Small Candy Cane',c:0.00313,q:[1,1]},{item:'Small Gingerbread',c:0.00313,q:[1,1]},{item:'Small Hot Cocoa',c:0.00313,q:[1,1]},{item:'Small Christmas Chocolate',c:0.00313,q:[1,1]},{item:'Small Coal',c:0.00313,q:[1,1]},{item:'Wolf Pelt',c:0.224,q:[1,2],zone:'forest'},{item:'Bowstring',c:0.251,q:[1,3],zone:'forest'},{item:'Coal',c:0.0853,q:[1,3],zone:'forest'}]},
    {id:'x_skeleton',name:'Jolly Skeleton',level:30,hp:260,atk:72,str:130,def:0,hitPct:0.065,cutK:80.2,xp:0,gold:[0,0],icon:'xmas_skeleton',tint:'xgreen',drops:[{item:'Snowflake',c:1,q:[9,14]},{item:'Christmas Gift',c:0.2,q:[1,2]},{item:'Sugar Cookies',c:0.9,q:[1,2]},{item:'Small Candy Cane',c:0.00375,q:[1,1]},{item:'Small Gingerbread',c:0.00375,q:[1,1]},{item:'Small Hot Cocoa',c:0.00375,q:[1,1]},{item:'Small Christmas Chocolate',c:0.00375,q:[1,1]},{item:'Small Coal',c:0.00375,q:[1,1]},{item:'Ectoplasm',c:0.22,q:[1,3],zone:'dungeon'},{item:'Vital Essence',c:0.145,q:[1,2],zone:'dungeon'},{item:'Cobalt Ore',c:0.0573,q:[1,2],zone:'dungeon'}]},
    {id:'x_troll',name:'Jolly Troll',level:40,hp:480,atk:97,str:160,def:0,hitPct:0.08,cutK:76.6,xp:0,gold:[0,0],icon:'xmas_troll',tint:'xred',drops:[{item:'Snowflake',c:1,q:[15,23]},{item:'Christmas Gift',c:0.3,q:[1,2]},{item:'Yule Log',c:0.9,q:[1,1]},{item:'Large Candy Cane',c:0.00313,q:[1,1]},{item:'Large Gingerbread',c:0.00313,q:[1,1]},{item:'Large Hot Cocoa',c:0.00313,q:[1,1]},{item:'Large Christmas Chocolate',c:0.00313,q:[1,1]},{item:'Large Coal',c:0.00313,q:[1,1]},{item:'Shadow Essence',c:0.327,q:[2,4],zone:'shadowlands'},{item:'Void Crystal',c:0.143,q:[1,2],zone:'shadowlands'},{item:'Shadowsteel Ore',c:0.0758,q:[1,2],zone:'shadowlands'}]},
    {id:'x_wolf',name:'Jolly Frost Wolf',level:50,hp:850,atk:127,str:190,def:0,hitPct:0.095,cutK:42.4,xp:0,gold:[0,0],icon:'xmas_frostwolf',tint:'xgreen',drops:[{item:'Snowflake',c:1,q:[25,38]},{item:'Christmas Gift',c:0.4,q:[2,3]},{item:'Yule Log',c:0.9,q:[1,1]},{item:'Large Candy Cane',c:0.00313,q:[1,1]},{item:'Large Gingerbread',c:0.00313,q:[1,1]},{item:'Large Hot Cocoa',c:0.00313,q:[1,1]},{item:'Large Christmas Chocolate',c:0.00313,q:[1,1]},{item:'Large Coal',c:0.00313,q:[1,1]},{item:'Ember Core',c:0.207,q:[1,3],zone:'volcano'},{item:'Molten Core',c:0.191,q:[1,3],zone:'volcano'},{item:'Eternal Ember',c:0.0516,q:[1,2],zone:'volcano'},{item:'Mythril Ore',c:0.0459,q:[1,2],zone:'volcano'}]},
    {id:'x_elemental',name:'Jolly Ice Elemental',level:60,hp:1400,atk:306,str:220,def:0,hitPct:0.11,cutK:139.7,xp:0,gold:[0,0],icon:'xmas_iceelemental',tint:'xred',drops:[{item:'Snowflake',c:1,q:[40,60]},{item:'Christmas Gift',c:0.5,q:[2,4]},{item:'Yule Log',c:0.9,q:[1,1]},{item:'Large Candy Cane',c:0.00375,q:[1,1]},{item:'Large Gingerbread',c:0.00375,q:[1,1]},{item:'Large Hot Cocoa',c:0.00375,q:[1,1]},{item:'Large Christmas Chocolate',c:0.00375,q:[1,1]},{item:'Large Coal',c:0.00375,q:[1,1]},{item:'Frozen Pelt',c:0.318,q:[1,3],zone:'frostlands'},{item:'Frozen Core',c:0.154,q:[1,3],zone:'frostlands'}]},
    {id:'x_golem',name:'Jolly Glacial Golem',level:70,hp:2300,atk:484,str:260,def:0,hitPct:0.13,cutK:149.7,xp:0,gold:[0,0],icon:'xmas_glacialgolem',tint:'xgreen',drops:[{item:'Snowflake',c:1,q:[64,96]},{item:'Christmas Gift',c:0.6,q:[3,5]},{item:'Roast Turkey',c:0.51,q:[1,1]},{item:'Grand Candy Cane',c:0.0025,q:[1,1]},{item:'Grand Gingerbread',c:0.0025,q:[1,1]},{item:'Grand Hot Cocoa',c:0.0025,q:[1,1]},{item:'Grand Christmas Chocolate',c:0.0025,q:[1,1]},{item:'Grand Coal',c:0.0025,q:[1,1]},{item:'Frozen Essence',c:0.221,q:[2,5],zone:'frostlands'},{item:'Glacial Crystal',c:0.102,q:[1,2],zone:'frostlands'},{item:'Glacial Core',c:0.0895,q:[1,2],zone:'frostlands'}]},
    {id:'x_giant',name:'Jolly Frost Giant',level:80,hp:3600,atk:764,str:300,def:0,hitPct:0.15,cutK:195.6,xp:0,gold:[0,0],icon:'xmas_frostgiant',tint:'xred',drops:[{item:'Snowflake',c:1,q:[98,148]},{item:'Christmas Gift',c:0.7,q:[4,6]},{item:'Roast Turkey',c:0.51,q:[1,1]},{item:'Grand Candy Cane',c:0.0025,q:[1,1]},{item:'Grand Gingerbread',c:0.0025,q:[1,1]},{item:'Grand Hot Cocoa',c:0.0025,q:[1,1]},{item:'Grand Christmas Chocolate',c:0.0025,q:[1,1]},{item:'Grand Coal',c:0.0025,q:[1,1]},{item:'Abyssal Scale',c:0.184,q:[2,4],zone:'abyssal'},{item:'Deep Shard',c:0.202,q:[1,3],zone:'abyssal'},{item:'Deep Crystal',c:0.176,q:[1,2],zone:'abyssal'},{item:'Abyssalite Ore',c:0.031,q:[1,2],zone:'abyssal'}]},
    {id:'x_yeti',name:'Jolly Frozen Yeti',level:90,hp:5500,atk:1655,str:350,def:0,hitPct:0.175,cutK:555.9,xp:0,gold:[0,0],icon:'xmas_frozenyeti',tint:'xgreen',drops:[{item:'Snowflake',c:1,q:[149,223]},{item:'Christmas Gift',c:0.8,q:[5,8]},{item:'Roast Turkey',c:0.51,q:[1,1]},{item:'Grand Candy Cane',c:0.00313,q:[1,1]},{item:'Grand Gingerbread',c:0.00313,q:[1,1]},{item:'Grand Hot Cocoa',c:0.00313,q:[1,1]},{item:'Grand Christmas Chocolate',c:0.00313,q:[1,1]},{item:'Grand Coal',c:0.00313,q:[1,1]},{item:'Aeon Scale',c:0.134,q:[2,4],zone:'ruins'},{item:'Aeonite Ore',c:0.0404,q:[1,2],zone:'ruins'}]},
    {id:'winter_boss',name:'Jolly Overlord',level:100,hp:12000,atk:2547,str:400,def:0,hitPct:0.2,cutK:455.2,xp:0,gold:[0,0],icon:'xmas_frozenoverlord',tint:'xboss',boss:true,drops:[{item:'Snowflake',c:1,q:[322,484]},{item:'Christmas Gift',c:1,q:[20,30]},{item:'Roast Turkey',c:0.51,q:[1,1]},{item:'Grand Hot Cocoa',c:0.125,q:[1,1]},{item:'Grand Candy Cane',c:0.04375,q:[1,1]},{item:'Grand Gingerbread',c:0.04375,q:[1,1]},{item:'Grand Christmas Chocolate',c:0.04375,q:[1,1]},{item:'Grand Coal',c:0.04375,q:[1,1]},{item:'Relic Shard',c:0.218,q:[1,3],zone:'ruins'},{item:'Aeon Crystal',c:0.261,q:[1,2],zone:'ruins'},{item:"Tome of Winter's Grace",c:0.0004,q:[1,1]}]}
  ]
};
const ZONES = {
  meadow:{id:'meadow',name:'Verdant Meadows',level:1,cost:0,bossId:'meadow_boss'},
  forest:{id:'forest',name:'Darkwood Forest',level:38,cost:5000,bossId:'forest_boss',requires:'meadow'},
  dungeon:{id:'dungeon',name:'Ancient Dungeon',level:65,cost:25000,bossId:'dungeon_boss',requires:'forest'},
  shadowlands:{id:'shadowlands',name:'Shadowlands',level:78,cost:100000,bossId:'shadow_boss',requires:'dungeon'},
  volcano:{id:'volcano',name:'Molten Peak',level:91,cost:350000,bossId:'volcano_boss',requires:'shadowlands'},
  frostlands:{id:'frostlands',name:'Frozen Wastes',level:101,cost:1000000,bossId:'frost_boss',requires:'volcano'},
  abyssal:{id:'abyssal',name:'Abyssal Depths',level:130,cost:5000000,bossId:'abyssal_boss',requires:'frostlands'},
  ruins:{id:'ruins',name:'The Drowned Ruins',level:145,cost:15000000,bossId:'ruins_boss',requires:'abyssal'},

  haunted:{id:'haunted',name:'Haunted Hollow',level:1,cost:0,event:'halloween'},
  
  winter:{id:'winter',name:'Winter Wonderland',level:1,cost:0,event:'christmas'}
};
const POTIONS = {
  'Minor Attack Potion': {stat:'atk_pct',value:0.005,flat:10,attacks:250,level:1,desc:'+0.5% ATK (min +10) for 250 attacks'},
  'Attack Potion': {stat:'atk_pct',value:0.01,flat:25,attacks:250,level:20,desc:'+1% ATK (min +25) for 250 attacks'},
  'Greater Attack Potion': {stat:'atk_pct',value:0.015,flat:50,attacks:250,level:45,desc:'+1.5% ATK (min +50) for 250 attacks'},
  'Supreme Attack Potion': {stat:'atk_pct',value:0.02,flat:85,attacks:250,level:70,desc:'+2% ATK (min +85) for 250 attacks'},
  'Frost Attack Potion': {stat:'atk_pct',value:0.025,flat:100,attacks:250,level:85,desc:'+2.5% ATK (min +100) for 250 attacks'},
  'Minor Defense Potion': {stat:'def_pct',value:0.005,flat:15,attacks:250,level:5,desc:'+0.5% DEF (min +15) for 250 attacks'},
  'Defense Potion': {stat:'def_pct',value:0.01,flat:35,attacks:250,level:25,desc:'+1% DEF (min +35) for 250 attacks'},
  'Greater Defense Potion': {stat:'def_pct',value:0.015,flat:75,attacks:250,level:52,desc:'+1.5% DEF (min +75) for 250 attacks'},
  'Supreme Defense Potion': {stat:'def_pct',value:0.02,flat:125,attacks:250,level:76,desc:'+2% DEF (min +125) for 250 attacks'},
  'Frost Defense Potion': {stat:'def_pct',value:0.025,flat:150,attacks:250,level:88,desc:'+2.5% DEF (min +150) for 250 attacks'},
  'Minor Strength Potion': {stat:'str_pct',value:0.005,flat:10,attacks:250,level:3,desc:'+0.5% STR (min +10) for 250 attacks'},
  'Strength Potion': {stat:'str_pct',value:0.01,flat:25,attacks:250,level:22,desc:'+1% STR (min +25) for 250 attacks'},
  'Greater Strength Potion': {stat:'str_pct',value:0.015,flat:50,attacks:250,level:48,desc:'+1.5% STR (min +50) for 250 attacks'},
  'Supreme Strength Potion': {stat:'str_pct',value:0.02,flat:85,attacks:250,level:73,desc:'+2% STR (min +85) for 250 attacks'},
  'Frost Strength Potion': {stat:'str_pct',value:0.025,flat:100,attacks:250,level:86,desc:'+2.5% STR (min +100) for 250 attacks'},
  'Minor Ranging Potion': {stat:'rng_pct',value:0.005,flat:10,attacks:250,level:8,desc:'+0.5% RNG (min +10) for 250 attacks'},
  'Ranging Potion': {stat:'rng_pct',value:0.01,flat:25,attacks:250,level:28,desc:'+1% RNG (min +25) for 250 attacks'},
  'Greater Ranging Potion': {stat:'rng_pct',value:0.015,flat:50,attacks:250,level:56,desc:'+1.5% RNG (min +50) for 250 attacks'},
  'Supreme Ranging Potion': {stat:'rng_pct',value:0.02,flat:85,attacks:250,level:79,desc:'+2% RNG (min +85) for 250 attacks'},
  'Frost Ranging Potion': {stat:'rng_pct',value:0.025,flat:100,attacks:250,level:90,desc:'+2.5% RNG (min +100) for 250 attacks'},
  'Minor Magic Potion': {stat:'mag_pct',value:0.005,flat:10,attacks:250,level:12,desc:'+0.5% MAG (min +10) for 250 attacks'},
  'Magic Potion': {stat:'mag_pct',value:0.01,flat:25,attacks:250,level:32,desc:'+1% MAG (min +25) for 250 attacks'},
  'Greater Magic Potion': {stat:'mag_pct',value:0.015,flat:50,attacks:250,level:60,desc:'+1.5% MAG (min +50) for 250 attacks'},
  'Supreme Magic Potion': {stat:'mag_pct',value:0.02,flat:85,attacks:250,level:82,desc:'+2% MAG (min +85) for 250 attacks'},
  'Frost Magic Potion': {stat:'mag_pct',value:0.025,flat:100,attacks:250,level:92,desc:'+2.5% MAG (min +100) for 250 attacks'},
  'Lifesteal Elixir': {stat:'lifesteal',value:0.005,attacks:250,level:35,desc:'+0.5% LS for 250 attacks'},
  'Greater Lifesteal Elixir': {stat:'lifesteal',value:0.01,attacks:250,level:62,desc:'+1% LS for 250 attacks'},
  'Supreme Lifesteal Elixir': {stat:'lifesteal',value:0.015,attacks:250,level:84,desc:'+1.5% LS for 250 attacks'},
  
  'Minor Gathering Potion': {stat:'gathering_speed',value:0.05,attacks:100,level:6,desc:'+5% Gathering Speed for 100 actions'},
  'Gathering Potion': {stat:'gathering_speed',value:0.10,attacks:140,level:18,desc:'+10% Gathering Speed for 140 actions'},
  'Greater Gathering Potion': {stat:'gathering_speed',value:0.15,attacks:180,level:42,desc:'+15% Gathering Speed for 180 actions'},
  'Supreme Gathering Potion': {stat:'gathering_speed',value:0.25,attacks:220,level:68,desc:'+25% Gathering Speed for 220 actions'},
  
  'Minor Production Potion': {stat:'production_speed',value:0.05,attacks:100,level:6,desc:'+5% Production Speed for 100 actions'},
  'Production Potion': {stat:'production_speed',value:0.10,attacks:140,level:18,desc:'+10% Production Speed for 140 actions'},
  'Greater Production Potion': {stat:'production_speed',value:0.15,attacks:180,level:42,desc:'+15% Production Speed for 180 actions'},
  'Supreme Production Potion': {stat:'production_speed',value:0.25,attacks:220,level:68,desc:'+25% Production Speed for 220 actions'},
  'Abyssal Production Potion': {stat:'production_speed',value:0.40,attacks:400,level:106,desc:'+40% Production Speed for 400 actions'},
  'Aeon Production Potion': {stat:'production_speed',value:0.50,attacks:500,level:121,desc:'+50% Production Speed for 500 actions'},
  
  'Minor Gathering XP Potion': {stat:'gathering_xp_boost',value:0.05,attacks:100,level:10,desc:'+5% Gathering XP for 100 actions'},
  'Gathering XP Potion': {stat:'gathering_xp_boost',value:0.10,attacks:140,level:24,desc:'+10% Gathering XP for 140 actions'},
  'Greater Gathering XP Potion': {stat:'gathering_xp_boost',value:0.15,attacks:180,level:50,desc:'+15% Gathering XP for 180 actions'},
  'Supreme Gathering XP Potion': {stat:'gathering_xp_boost',value:0.25,attacks:220,level:75,desc:'+25% Gathering XP for 220 actions'},
  
  'Minor Combat XP Potion': {stat:'combat_xp_boost',value:0.05,attacks:250,level:12,desc:'+5% Combat XP for 250 attacks'},
  'Combat XP Potion': {stat:'combat_xp_boost',value:0.10,attacks:250,level:26,desc:'+10% Combat XP for 250 attacks'},
  'Greater Combat XP Potion': {stat:'combat_xp_boost',value:0.15,attacks:250,level:52,desc:'+15% Combat XP for 250 attacks'},
  'Supreme Combat XP Potion': {stat:'combat_xp_boost',value:0.25,attacks:250,level:77,desc:'+25% Combat XP for 250 attacks'},
  
  'Minor Protection Potion': {stat:'damage_reduction',value:0.05,attacks:250,level:14,desc:'+5% DR for 250 attacks'},
  'Protection Potion': {stat:'damage_reduction',value:0.10,attacks:250,level:30,desc:'+10% DR for 250 attacks'},
  'Greater Protection Potion': {stat:'damage_reduction',value:0.15,attacks:250,level:54,desc:'+15% DR for 250 attacks'},
  'Supreme Protection Potion': {stat:'damage_reduction',value:0.25,attacks:250,level:78,desc:'+25% DR for 250 attacks'},
  
  'Minor Fortune Potion': {stat:'gold_boost',value:0.10,attacks:250,level:16,desc:'+10% Gold Drops for 250 attacks'},
  'Fortune Potion': {stat:'gold_boost',value:0.20,attacks:250,level:38,desc:'+20% Gold Drops for 250 attacks'},
  'Greater Fortune Potion': {stat:'gold_boost',value:0.35,attacks:250,level:65,desc:'+35% Gold Drops for 250 attacks'},
  'Supreme Fortune Potion': {stat:'gold_boost',value:0.50,attacks:250,level:90,desc:'+50% Gold Drops for 250 attacks'},
  'Abyssal Lifesteal Elixir': {stat:'lifesteal',value:0.025,attacks:400,level:108,desc:'+2.5% LS for 400 attacks'},
  'Abyssal Gathering Potion': {stat:'gathering_speed',value:0.40,attacks:400,level:106,desc:'+40% Gathering Speed for 400 actions'},
  'Abyssal Gathering XP Potion': {stat:'gathering_xp_boost',value:0.40,attacks:400,level:106,desc:'+40% Gathering XP for 400 actions'},
  'Abyssal Combat XP Potion': {stat:'combat_xp_boost',value:0.40,attacks:400,level:107,desc:'+40% Combat XP for 400 attacks'},
  'Abyssal Fortune Potion': {stat:'gold_boost',value:0.75,attacks:400,level:109,desc:'+75% Gold Drops for 400 attacks'},
  'Abyssal Attack Potion': {stat:'atk_pct',value:0.035,flat:150,attacks:400,level:110,desc:'+3.5% ATK (min +150) for 400 attacks'},
  'Abyssal Strength Potion': {stat:'str_pct',value:0.035,flat:150,attacks:400,level:112,desc:'+3.5% STR (min +150) for 400 attacks'},
  'Abyssal Defense Potion': {stat:'def_pct',value:0.035,flat:200,attacks:400,level:114,desc:'+3.5% DEF (min +200) for 400 attacks'},
  'Abyssal Ranging Potion': {stat:'rng_pct',value:0.035,flat:150,attacks:400,level:116,desc:'+3.5% RNG (min +150) for 400 attacks'},
  'Abyssal Magic Potion': {stat:'mag_pct',value:0.035,flat:150,attacks:400,level:118,desc:'+3.5% MAG (min +150) for 400 attacks'},
  'Abyssal Protection Potion': {stat:'damage_reduction',value:0.35,attacks:400,level:120,desc:'+35% DR for 400 attacks'},
  'Aeon Attack Potion': {stat:'atk_pct',value:0.045,flat:200,attacks:500,level:121,desc:'+4.5% ATK (min +200) for 500 attacks'},
  'Aeon Strength Potion': {stat:'str_pct',value:0.045,flat:200,attacks:500,level:123,desc:'+4.5% STR (min +200) for 500 attacks'},
  'Aeon Defense Potion': {stat:'def_pct',value:0.045,flat:260,attacks:500,level:125,desc:'+4.5% DEF (min +260) for 500 attacks'},
  'Aeon Ranging Potion': {stat:'rng_pct',value:0.045,flat:200,attacks:500,level:127,desc:'+4.5% RNG (min +200) for 500 attacks'},
  'Aeon Magic Potion': {stat:'mag_pct',value:0.045,flat:200,attacks:500,level:129,desc:'+4.5% MAG (min +200) for 500 attacks'},
  'Aeon Lifesteal Elixir': {stat:'lifesteal',value:0.03,attacks:500,level:122,desc:'+3% LS for 500 attacks'},
  'Aeon Protection Potion': {stat:'damage_reduction',value:0.40,attacks:500,level:130,desc:'+40% DR for 500 attacks'},
  'Aeon Gathering Potion': {stat:'gathering_speed',value:0.50,attacks:500,level:121,desc:'+50% Gathering Speed for 500 actions'},
  'Aeon Gathering XP Potion': {stat:'gathering_xp_boost',value:0.50,attacks:500,level:121,desc:'+50% Gathering XP for 500 actions'},
  'Aeon Combat XP Potion': {stat:'combat_xp_boost',value:0.50,attacks:500,level:122,desc:'+50% Combat XP for 500 attacks'},
  
  'Divinity XP Potion': {stat:'divinity_xp',value:0.10,attacks:250,level:40,desc:'+10% Divinity XP for 250 actions'},
  'Greater Divinity XP Potion': {stat:'divinity_xp',value:0.20,attacks:250,level:75,desc:'+20% Divinity XP for 250 actions'},
  'Supreme Divinity XP Potion': {stat:'divinity_xp',value:0.25,attacks:250,level:105,desc:'+25% Divinity XP for 250 actions'},
  'Aeon Divinity XP Potion': {stat:'divinity_xp',value:0.30,attacks:250,level:124,desc:'+30% Divinity XP for 250 actions'},
  "Hunter's Potion": {stat:'hunt_damage',value:0.10,attacks:250,level:50,desc:'+10% Hunt Damage for 250 attacks'},
  "Greater Hunter's Potion": {stat:'hunt_damage',value:0.20,attacks:250,level:95,desc:'+20% Hunt Damage for 250 attacks'},
  "Supreme Hunter's Potion": {stat:'hunt_damage',value:0.25,attacks:250,level:112,desc:'+25% Hunt Damage for 250 attacks'},
  "Aeon Hunter's Potion": {stat:'hunt_damage',value:0.30,attacks:250,level:130,desc:'+30% Hunt Damage for 250 attacks'},
  
  'Drop Rate Potion': {stat:'drop_rate',value:0.05,attacks:250,level:1,desc:'+5% Drop Rate for 250 attacks'},
  'Aeon Fortune Potion': {stat:'gold_boost',value:0.90,attacks:500,level:124,desc:'+90% Gold Drops for 500 attacks'},
  
  'Easter Attack Potion': {stat:'atk_pct',value:0.02,flat:85,attacks:250,level:1,desc:'+2% ATK (min +85) for 250 attacks'},
  'Easter Strength Potion': {stat:'str_pct',value:0.02,flat:85,attacks:250,level:1,desc:'+2% STR (min +85) for 250 attacks'},
  'Easter Defense Potion': {stat:'def_pct',value:0.02,flat:125,attacks:250,level:1,desc:'+2% DEF (min +125) for 250 attacks'},
  'Easter Ranging Potion': {stat:'rng_pct',value:0.02,flat:85,attacks:250,level:1,desc:'+2% RNG (min +85) for 250 attacks'},
  'Easter Magic Potion': {stat:'mag_pct',value:0.02,flat:85,attacks:250,level:1,desc:'+2% MAG (min +85) for 250 attacks'},
  'Easter Gathering Potion': {stat:'gathering_speed',value:0.25,attacks:220,level:1,desc:'+25% Gathering Speed for 220 actions'},
  'Easter Gathering XP Potion': {stat:'gathering_xp_boost',value:0.25,attacks:220,level:1,desc:'+25% Gathering XP for 220 actions'},
  
  'Firework Attack Potion': {stat:'atk_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% ATK (min +25) for 250 attacks'},
  'Firework Strength Potion': {stat:'str_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% STR (min +25) for 250 attacks'},
  'Firework Ranging Potion': {stat:'rng_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% RNG (min +25) for 250 attacks'},
  'Firework Magic Potion': {stat:'mag_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% MAG (min +25) for 250 attacks'},
  'Firework Gathering Potion': {stat:'gathering_speed',value:0.10,attacks:140,level:1,desc:'+10% Gathering Speed for 140 actions'},
  'Firework Gathering XP Potion': {stat:'gathering_xp_boost',value:0.10,attacks:140,level:1,desc:'+10% Gathering XP for 140 actions'},
  'Firework Fortune Potion': {stat:'gold_boost',value:0.20,attacks:250,level:1,desc:'+20% Gold Drops for 250 attacks'},
  
  'Rose Attack Potion': {stat:'atk_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% ATK (min +25) for 250 attacks'},
  'Rose Strength Potion': {stat:'str_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% STR (min +25) for 250 attacks'},
  'Rose Ranging Potion': {stat:'rng_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% RNG (min +25) for 250 attacks'},
  'Rose Magic Potion': {stat:'mag_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% MAG (min +25) for 250 attacks'},
  'Rose Gathering Potion': {stat:'gathering_speed',value:0.10,attacks:140,level:1,desc:'+10% Gathering Speed for 140 actions'},
  'Rose Gathering XP Potion': {stat:'gathering_xp_boost',value:0.10,attacks:140,level:1,desc:'+10% Gathering XP for 140 actions'},
  'Rose Fortune Potion': {stat:'gold_boost',value:0.20,attacks:250,level:1,desc:'+20% Gold Drops for 250 attacks'},
  
  'Haunted Attack Potion': {stat:'atk_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% ATK (min +25) for 250 attacks'},
  'Haunted Strength Potion': {stat:'str_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% STR (min +25) for 250 attacks'},
  'Haunted Ranging Potion': {stat:'rng_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% RNG (min +25) for 250 attacks'},
  'Haunted Magic Potion': {stat:'mag_pct',value:0.01,flat:25,attacks:250,level:1,desc:'+1% MAG (min +25) for 250 attacks'},
  'Haunted Gathering Potion': {stat:'gathering_speed',value:0.10,attacks:140,level:1,desc:'+10% Gathering Speed for 140 actions'},
  'Haunted Gathering XP Potion': {stat:'gathering_xp_boost',value:0.10,attacks:140,level:1,desc:'+10% Gathering XP for 140 actions'},
  'Haunted Fortune Potion': {stat:'gold_boost',value:0.20,attacks:250,level:1,desc:'+20% Gold Drops for 250 attacks'}
};
const POTION_MINUTES = {Minor:4, Greater:6, Supreme:7, Frost:7, Easter:7, Abyssal:8, Aeon:10};
const POTION_KIND = {gathering_speed:'gathering', gathering_xp_boost:'gathering', production_speed:'production', divinity_xp:'divinity'};
const FOOD_HEALS = {'Cooked Minnow':5,'Cooked Chicken':8,'Cooked Perch':8,'Cooked Salmon':11,'Cooked Carp':14,'Cooked Pike':22,'Cooked Eel':30,'Cooked Barracuda':40,'Cooked Sea Snake':55,'Cooked Anglerfish':70,'Cooked Octopus':90,'Chocolate Chunks':40,'Heart Slime Jelly':20,'Cooked Scorpion Meat':18,'Cooked Young Dragon Meat':24,'Cooked Small Dragon Meat':36,'Cooked Dragon Meat':48,'Cooked Frost Dragon Meat':115,'Cooked Frozen Tuna':125,'Cooked Deepfin':145,'Cooked Razorjaw':160,'Cooked Abyssal Angler':180,'Cooked Relicfin':250,'Cooked Gravemaw':280,'Easter Chocolate Egg':100,'Fries':30,'Hotdog':60,'Hamburger':100,'Maple Syrup':45,'Nanaimo Bar':80,'Poutine':140,'Candy Apple':40,'Pumpkin Pie':90,'Ghost Cake':140,'Sugar Cookies':40,'Yule Log':80,'Roast Turkey':140};
const BONE_TYPES = [
  { id: 'bones', name: 'Bones', xp: 5, time: 2500 },
  { id: 'big_bones', name: 'Big Bones', xp: 18, time: 3000 },
  { id: 'mossy_bones', name: 'Mossy Bones', xp: 38, time: 3200 },
  { id: 'young_dragon_bones', name: 'Young Dragon Bones', xp: 42, time: 3600 },
  { id: 'giant_bones', name: 'Giant Bone', xp: 55, time: 3800 },
  { id: 'small_dragon_bones', name: 'Small Dragon Bones', xp: 62, time: 4000 },
  { id: 'ancient_bones', name: 'Ancient Bone', xp: 67, time: 4000 },
  { id: 'hellfire_bones', name: 'Hellfire Bone', xp: 78, time: 4200 },
  { id: 'dragon_bones', name: 'Dragon Bones', xp: 85, time: 4500 },
  { id: 'frost_bone', name: 'Frost Bone', xp: 115, time: 4800 },
  { id: 'giant_frost_bone', name: 'Giant Frost Bone', xp: 155, time: 5100 },
  { id: 'frost_dragon_bones', name: 'Frost Dragon Bones', xp: 190, time: 5500 },
  { id: 'abyssal_bone', name: 'Abyssal Bone', xp: 260, time: 6000 },
  { id: 'colossus_bone', name: 'Colossus Bone', xp: 390, time: 6500 },
  { id: 'ruin_bone', name: 'Ruin Bone', xp: 480, time: 6000 },
  { id: 'wraith_bone', name: 'Wraith Bone', xp: 720, time: 6500 },
];
const EVENT_PETS = [
  {name:'Chocolate Bear', icon:'chocolate_bear', desc:'+5% STR, RNG, MAG (min +100)',
   bonus:{str_pct:0.05,rng_pct:0.05,mag_pct:0.05,min:{str:100,rng:100,mag:100}}, eventOnly:true},
  {name:'Chocolate Turtle', icon:'chocolate_turtle', desc:'+15% DEF (min +300)',
   bonus:{def_pct:0.15,min:{def:300}}, eventOnly:true},
  {name:'Chocolate Rabbit', icon:'chocolate_rabbit', desc:'+10% Drop Rate',
   bonus:{luck:0.10}, eventOnly:true},
  {name:'Chocolate Horse', icon:'chocolate_horse', desc:'+10% All XP',
   bonus:{xp_boost:0.10}, eventOnly:true},
  {name:'Bear', icon:'bear', desc:'+5% STR, RNG, MAG (min +100)',
   bonus:{str_pct:0.05,rng_pct:0.05,mag_pct:0.05,min:{str:100,rng:100,mag:100}}, cost:{gold:100000000}},
  {name:'Turtle', icon:'turtle', desc:'+15% DEF (min +300)',
   bonus:{def_pct:0.15,min:{def:300}}, cost:{gold:100000000}},
  {name:'Easter Bunny', icon:'easter_bunny', desc:'+10% Gathering Speed',
   bonus:{tool_speed:0.10}, eventOnly:true},
  {name:'Easter Chick', icon:'easter_chick', desc:'+25 HP per combat tick',
   bonus:{hp_per_tick:25}, eventOnly:true},
  {name:'Easter Lamb', icon:'easter_lamb', desc:'+20% Divinity XP',
   bonus:{divinity_xp_boost:0.20}, eventOnly:true},
  {name:'Easter Duckling', icon:'easter_duckling', desc:'+10% Production Speed',
   bonus:{production_speed:0.10}, eventOnly:true},
  {name:'American Eagle', icon:'aeagle', desc:'-25% Walk Time in all zones',
   bonus:{walk_speed:0.25}, eventOnly:true},
  {name:'Canadian Moose', icon:'moose', desc:'+10% DEF, +10 HP per tick, +1% LS, -20% Gold',
   bonus:{def_pct:0.10, hp_per_tick:10, lifesteal:0.01, gold_boost:-0.20}, eventOnly:true},
  {name:'Black Cat', icon:'black_cat', desc:'+10% Gathering Speed, +10% Production Speed',
   bonus:{tool_speed:0.10, production_speed:0.10}, eventOnly:true},
  {name:'Pumpkin Slime', icon:'pumpkin_slime', desc:'+6% STR, RNG, MAG (min +120), +15 HP per tick',
   bonus:{str_pct:0.06, rng_pct:0.06, mag_pct:0.06, min:{str:120, rng:120, mag:120}, hp_per_tick:15}, eventOnly:true},
  
  {name:'Penguin', icon:'penguin', desc:'+10% All XP, +10% Drop Rate',
   bonus:{xp_boost:0.10, luck:0.10}, eventOnly:true},
  
  {name:'Snowman', icon:'snowman', desc:'+12% DEF (min +240), +15 HP per tick, +10% Warmth',
   bonus:{def_pct:0.12, min:{def:240}, hp_per_tick:15, xmas_warmth:0.10}, eventOnly:true},

  {name:'Elf', icon:'elf', desc:'+20% Snowflakes, food heals 25% more, +10% Cheer',
   bonus:{snowflakes:0.20, food_heal:0.25, xmas_cheer:0.10}, eventOnly:true},
  {name:'White Bear', icon:'bearpremium', desc:'+5% STR, RNG, MAG (min +100)',
   bonus:{str_pct:0.05,rng_pct:0.05,mag_pct:0.05,min:{str:100,rng:100,mag:100}}, cost:{gold:0}, iapOnly:true},
  {name:'Orange Turtle', icon:'turtlepremium', desc:'+15% DEF (min +300)',
   bonus:{def_pct:0.15,min:{def:300}}, cost:{gold:0}, iapOnly:true},
  {name:'Rabbit', icon:'rabbit', desc:'+10% Drop Rate',
   bonus:{luck:0.10}, cost:{gold:100000000}},
  {name:'Horse', icon:'horse', desc:'+10% All XP',
   bonus:{xp_boost:0.10}, cost:{gold:100000000}},
  {name:'Bunny', icon:'bunny', desc:'+10% Gathering Speed',
   bonus:{tool_speed:0.10}, cost:{gold:100000000}},
  {name:'Chick', icon:'chick', desc:'+25 HP per combat tick',
   bonus:{hp_per_tick:25}, cost:{gold:100000000}},
  {name:'Duckling', icon:'duckling', desc:'+10% Production Speed',
   bonus:{production_speed:0.10}, cost:{gold:100000000}},
  {name:'Lamb', icon:'lamb', desc:'+20% Divinity XP',
   bonus:{divinity_xp_boost:0.20}, cost:{gold:100000000}},
  {name:'Eagle', icon:'eagle', desc:'-25% Walk Time in all zones',
   bonus:{walk_speed:0.25}, cost:{gold:100000000}},
  {name:'Moose', icon:'goldmoose', desc:'+10% DEF, +10 HP per tick, +1% LS, -20% Gold',
   bonus:{def_pct:0.10, hp_per_tick:10, lifesteal:0.01, gold_boost:-0.20}, cost:{gold:100000000}},
  {name:'Snow Cat', icon:'snow_cat', desc:'+10% Gathering Speed, +10% Production Speed',
   bonus:{tool_speed:0.10, production_speed:0.10}, cost:{gold:200000000}},
  {name:'Frost Slime', icon:'frost_slime', desc:'+6% STR, RNG, MAG (min +120), +15 HP per tick',
   bonus:{str_pct:0.06, rng_pct:0.06, mag_pct:0.06, min:{str:120, rng:120, mag:120}, hp_per_tick:15}, cost:{gold:200000000}},
  {name:'Black & White Horse', icon:'black_white_horse', desc:'+10% All XP',
   bonus:{xp_boost:0.10}, cost:{gold:0}, iapOnly:true},
  {name:'Orange Rabbit', icon:'orange_rabbit', desc:'+10% Drop Rate',
   bonus:{luck:0.10}, cost:{gold:0}, iapOnly:true},
  {name:'Brown Bunny', icon:'brown_bunny', desc:'+10% Gathering Speed',
   bonus:{tool_speed:0.10}, cost:{gold:0}, iapOnly:true},
  {name:'Green Chick', icon:'green_chick', desc:'+25 HP per combat tick',
   bonus:{hp_per_tick:25}, cost:{gold:0}, iapOnly:true},
  {name:'Blue Duckling', icon:'blue_duckling', desc:'+10% Production Speed',
   bonus:{production_speed:0.10}, cost:{gold:0}, iapOnly:true},
  {name:'Brown Lamb', icon:'brown_lamb', desc:'+20% Divinity XP',
   bonus:{divinity_xp_boost:0.20}, cost:{gold:0}, iapOnly:true},
  {name:'Red Eagle', icon:'redeagle', desc:'-25% Walk Time in all zones',
   bonus:{walk_speed:0.25}, cost:{gold:0}, iapOnly:true},
  {name:'Purple Moose', icon:'purplemoose', desc:'+10% DEF, +10 HP per tick, +1% LS, -20% Gold',
   bonus:{def_pct:0.10, hp_per_tick:10, lifesteal:0.01, gold_boost:-0.20}, cost:{gold:0}, iapOnly:true},
  {name:'Ember Cat', icon:'ember_cat', desc:'+10% Gathering Speed, +10% Production Speed',
   bonus:{tool_speed:0.10, production_speed:0.10}, cost:{gold:0}, iapOnly:true},
  {name:'Royal Slime', icon:'royal_slime', desc:'+6% STR, RNG, MAG (min +120), +15 HP per tick',
   bonus:{str_pct:0.06, rng_pct:0.06, mag_pct:0.06, min:{str:120, rng:120, mag:120}, hp_per_tick:15}, cost:{gold:0}, iapOnly:true},

  {name:'Golden Polar Bear', icon:'golden_polar_bear', desc:'+8% minimum hit, +15% boss damage',
   bonus:{min_hit:0.08, boss_dmg:0.15}, cost:{gold:200000000}, after:{ev:'christmas', y:2026}},
  {name:'Aurora Polar Bear', icon:'aurora_polar_bear', desc:'+8% minimum hit, +15% boss damage',
   bonus:{min_hit:0.08, boss_dmg:0.15}, cost:{gold:0}, iapOnly:true, after:{ev:'christmas', y:2026}}
];
const BOSS_PETS = [
  {name:'Goblin Chieftain Pet', id:'goblin_chieftain_pet', icon:'goblin_chieftain_pet',
   desc:'+35% Gold from combat', lore:'A greedy little runt that hoards every coin it finds.', bonus:{gold_boost:0.35}, bossId:'meadow_boss', dropChance:0.00001,
   recolor:{name:'Mutated Goblin Chieftain Pet', icon:'goblin_chieftain_pet_1'}},
  {name:'Moss Giant Pet', id:'moss_giant_pet', icon:'moss_giant_pet',
   desc:'+15% Gathering Speed', lore:'Born from the roots of the Darkwood, it hums with ancient energy.', bonus:{tool_speed:0.15}, bossId:'forest_boss', dropChance:0.00001,
   recolor:{name:'Mutated Moss Giant Pet', icon:'moss_giant_pet_1'}},
  {name:'Lich King Pet', id:'lich_king_pet', icon:'lich_king_pet',
   desc:'+10% ATK & STR', lore:'A fragment of undying will, bound to serve beyond death.', bonus:{atk_pct:0.10,str_pct:0.10}, bossId:'dungeon_boss', dropChance:0.00001,
   recolor:{name:'Mutated Lich King Pet', icon:'lich_king_pet_1', desc:"Affected by Renaru's curse"}},
  {name:'Voidspawn Pet', id:'void_spawn_pet', icon:'void_spawn_pet',
   desc:'+10% MAG & RNG', lore:'Torn from the rift between worlds. Its red eyes never blink.', bonus:{mag_pct:0.10,rng_pct:0.10}, bossId:'shadow_boss', dropChance:0.00001,
   recolor:{name:'Mutated Voidspawn Pet', icon:'void_spawn_pet_1'}},
  {name:'Infernal Lord Pet', id:'infernal_lord_pet', icon:'infernal_lord_pet',
   desc:'+2% LS', lore:'Forged in the heart of Molten Peak. Its core burns eternal.', bonus:{lifesteal:0.02}, bossId:'volcano_boss', dropChance:0.00001,
   recolor:{name:'Mutated Infernal Lord Pet', icon:'infernal_lord_pet_1'}},
  {name:'Frozen Overlord Pet', id:'frozen_overlord_pet', icon:'frozen_overlord_pet',
   desc:'+20% DEF', lore:'Encased in permafrost, it endures what would shatter mountains.', bonus:{def_pct:0.20}, bossId:'frost_boss', dropChance:0.00001,
   recolor:{name:'Mutated Frozen Overlord Pet', icon:'frozen_overlord_pet_1'}},
  {name:'Drowned Colossus Pet', id:'drowned_colossus_pet', icon:'drowned_colossus_pet',
   desc:'+15% ATK, STR, RNG, MAG + 1% LS', lore:'A shard of the Colossus itself. The abyss trembles in its presence.', bonus:{atk_pct:0.15,str_pct:0.15,rng_pct:0.15,mag_pct:0.15,lifesteal:0.01}, bossId:'abyssal_boss', dropChance:0.00001,
   recolor:{name:'Mutated Drowned Colossus Pet', icon:'drowned_colossus_pet_1'}},
  {name:'Relic Wraith Pet', id:'relic_wraith_pet', icon:'relic_wraith_pet',
   desc:'+20% DEF, +3% LS, +30 HP/tick', lore:'A guardian spirit that held its post long after everyone it protected was gone. At your side, it finally remembers what it was for.', bonus:{def_pct:0.20,lifesteal:0.03,hp_per_tick:30}, bossId:'ruins_boss', dropChance:0.00001,
   recolor:{name:'Mutated Relic Wraith Pet', icon:'relic_wraith_pet_1'}},

  {name:'Pokoli', id:'haunted_ghost', icon:'ghost_pet',
   desc:'+25% passive Halloween Candy, +2% LS, +15 HP/tick', lore:'It used to do something with trains... probably.', bonus:{halloween_candy:0.25,lifesteal:0.02,hp_per_tick:15}, bossId:'haunted_boss', dropChance:0.01},

  {name:'Polar Bear', id:'winter_polar_bear', icon:'polar_bear',
   desc:'+8% minimum hit, +15% boss damage', lore:'It has never once felt the cold.', bonus:{min_hit:0.08, boss_dmg:0.15}, bossId:'winter_boss', dropChance:1/5000,
   
   recolor:{name:'Ice Polar Bear', icon:'ice_polar_bear', desc:'Carved from winter ice', chance:1/20000, color:'var(--tx-60a5fa,#60a5fa)'}},

  {name:'Reindeer', id:'winter_reindeer', icon:'reindeer',
   desc:'+25% passive Christmas Gifts, -20% Walk Time, +15 HP/tick', lore:'It knows the way to every rooftop.', bonus:{christmas_gifts:0.25,walk_speed:0.20,hp_per_tick:15}, bossId:'winter_boss', dropChance:0,
   recolor:{name:'Ice Reindeer', icon:'ice_reindeer', desc:'Its hooves ring like glass', chance:1/20000, color:'var(--tx-60a5fa,#60a5fa)'}},
  
  {name:'Vampire Lord Pet', id:'vampire_lord_pet', icon:'vampire_lord_pet',
   desc:'+25% ATK & STR, +5% LS', lore:'A sliver of Ashlyn\'s power.', bonus:{atk_pct:0.25,str_pct:0.25,lifesteal:0.05}, bossId:'world_boss_ashlyn', dropChance:0},

  {name:'Elder Treant Pet', id:'treant_pet', icon:'treant_pet', skill:'woodcutting',
   desc:'+25% Woodcutting Speed, 2x Bird Nests, 10% chance for 3x Logs', lore:'A seed that remembers the oldest tree.', bonus:{skill_speed:0.25, treasure_find:1, wc_triple:0.10}, bossId:'skill_boss_treant', dropChance:0},
  {name:'Kraken Pet', id:'kraken_pet', icon:'kraken_pet', skill:'fishing',
   desc:'+25% Fishing Speed, 2x Underwater Chests, bonus Pearls', lore:'An ink cloud that follows the nets.', bonus:{skill_speed:0.25, treasure_find:1, fish_pearl:12}, bossId:'skill_boss_kraken', dropChance:0},
  {name:'Stone Golem Pet', id:'golem_pet', icon:'golem_pet', skill:'mining',
   desc:'+25% Mining Speed, 2x Gem Bags, bonus Gems', lore:'A chip off the mountain that walks.', bonus:{skill_speed:0.25, treasure_find:1, mine_gem:20}, bossId:'skill_boss_golem', dropChance:0}
];
const SKILL_PETS = [
  {name:'Cole',     icon:'miningpet',      skill:'mining',      desc:'Chance for bonus Coal while Mining', bonus:{mining_coal:1}},
  {name:'Chuck',    icon:'woodcuttingpet', skill:'woodcutting', desc:'25% chance for an extra Log', bonus:{wc_double:0.25}},
  {name:'Otto',     icon:'fishingpet',     skill:'fishing',     desc:'20% chance for a Fish one tier higher', bonus:{fish_bonus:0.20}},
  {name:'Sparky',   icon:'smithingpet',    skill:'smithing',    desc:'12% chance to Smith an extra item for free', bonus:{smith_extra:0.12}},
  {name:'Webber',   icon:'craftingpet',    skill:'crafting',    desc:'12% chance to Craft an extra item for free', bonus:{craft_extra:0.12}},
  {name:'Sushi',    icon:'cookingpet',     skill:'cooking',     desc:'12% chance to Cook an extra portion for free', bonus:{cook_extra:0.12}},
  {name:'Newt',     icon:'alchemypet',     skill:'alchemy',     desc:'12% chance to Brew an extra potion for free', bonus:{alch_extra:0.12}},
  {name:'Sage',     icon:'arcaneartspet',  skill:'arcane_arts', desc:'12% chance to Imbue an extra item for free', bonus:{arcane_extra:0.12}},
  
  {name:'Halo',     icon:'divinitypet',    skill:'divinity',    desc:'+30% Blessing Power', bonus:{blessing_power:0.30},
   recolor:{name:'Blessed Halo', icon:'divinitypet_gold', desc:"The very first Golden Halo awakened through pure divinity, tamed by the leader of the Holy Order of KEKC Knights"}},
  {name:'Robin',    icon:'thievingpet',    skill:'thieving',    desc:'+15% Thieving Success, +10% double loot', bonus:{thieving_success:0.15, thieving_double:0.10}},
  {name:'Scout',    icon:'scout',          skill:'hunter',      desc:'25% chance to double Mutation Shards', bonus:{hunt_shard_double:0.25}}
];
const MONSTER_PETS = [
  {name:'Tracker', id:'tracker', icon:'bonedog', desc:'25% chance to double Bone drops', lore:'A loyal hound that digs an extra set of bones out of every hunt.', bonus:{bone_double:0.25}, monsterId:'wolf', dropChance:0.00001},
  {name:'Nibbles', id:'nibbles', icon:'nibbles', desc:'+10 damage every hit', lore:'A scrappy rat that gnaws on anything that moves.', bonus:{flat_dmg:10}, monsterId:'rat', dropChance:0.00002}
];
const PRAYERS = [
  
  { id: 'iron_hide', name: 'Iron Hide', level: 1, effect: { def: 0.05 }, desc: '+5% DEF' },
  { id: 'swift_strike', name: 'Swift Strike', level: 8, effect: { atk: 0.05 }, desc: '+5% ATK' },
  { id: 'mighty_resolve', name: 'Mighty Resolve', level: 15, effect: { str: 0.05 }, desc: '+5% STR' },
  { id: 'piercing_gaze', name: 'Piercing Gaze', level: 22, effect: { rng: 0.08 }, desc: '+8% RNG' },
  { id: 'mystic_focus', name: 'Mystic Focus', level: 24, effect: { mag: 0.08 }, desc: '+8% MAG' },
  { id: 'light_fingers', name: 'Light Fingers', level: 26, effect: { thieving_success: 0.05 }, desc: '+5% Thieving Success' },
  { id: 'hardened_shell', name: 'Hardened Shell', level: 28, effect: { def: 0.10 }, desc: '+10% DEF' },
  
  { id: 'endurance', name: 'Endurance', level: 35, effect: { tool_speed: 0.1 }, desc: '+10% Gathering Speed' },
  { id: 'falcon_vision', name: 'Falcon Vision', level: 40, effect: { atk: 0.10, rng: 0.10 }, desc: '+10% ATK/RNG' },
  { id: 'arcane_sight', name: 'Arcane Sight', level: 42, effect: { atk: 0.10, mag: 0.10 }, desc: '+10% ATK/MAG' },
  { id: 'favorable_winds', name: 'Favorable Winds', level: 45, effect: { luck: 0.08 }, desc: '+8% Drop Rates' },
  { id: 'shadow_step', name: 'Shadow Step', level: 50, effect: { thieving_success: 0.10 }, desc: '+10% Thieving Success' },
  { id: 'steely_determination', name: 'Steely Determination', level: 52, effect: { str: 0.12, def: 0.15 }, desc: '+12% STR, +15% DEF' },
  { id: 'vital_regen', name: 'Vital Regen', level: 55, effect: { hp_regen: 6 }, desc: '+6 HP/tick' },
  { id: 'soul_drain', name: 'Soul Drain', level: 58, effect: { lifesteal: 0.01 }, desc: '+1% LS' },
  { id: 'steady_hands', name: 'Steady Hands', level: 60, effect: { craft_speed: 0.05 }, desc: '+5% Production Speed' },
  
  { id: 'attunement', name: 'Attunement', level: 65, effect: { xp_boost: 0.1 }, desc: '+10% All XP' },
  { id: 'divine_shield', name: 'Divine Shield', level: 70, effect: { dmg_reduction: 0.15 }, desc: '+15% DR' },
  { id: 'titan_might', name: 'Titan Might', level: 75, effect: { str: 0.20 }, desc: '+20% STR' },
  { id: 'master_thief', name: 'Master Thief', level: 76, effect: { thieving_success: 0.15 }, desc: '+15% Thieving Success' },
  { id: 'artisan_focus', name: 'Artisan Focus', level: 77, effect: { craft_speed: 0.08 }, desc: '+8% Production Speed' },
  { id: 'predator_gaze', name: 'Predator Gaze', level: 78, effect: { rng: 0.22 }, desc: '+22% RNG' },
  { id: 'mana_surge', name: 'Mana Surge', level: 80, effect: { mag: 0.22 }, desc: '+22% MAG' },
  { id: 'holy_vengeance', name: 'Holy Vengeance', level: 82, effect: { boss_dmg: 0.25 }, desc: '+25% Boss DMG' },
  { id: 'sanctity', name: 'Sanctity', level: 85, effect: { atk: 0.25, str: 0.18, def: 0.25 }, desc: '+25% ATK/DEF, +18% STR' },
  { id: 'tenacity', name: 'Tenacity', level: 88, effect: { rng: 0.25, rngBonus: 150, def: 0.12 }, desc: '+25% RNG, +150 RNG Bonus, +12% DEF' },
  { id: 'cosmic_power', name: 'Cosmic Power', level: 90, effect: { mag: 0.25, def: 0.12 }, desc: '+25% MAG, +12% DEF' },
  { id: 'forge_rhythm', name: 'Forge Rhythm', level: 91, effect: { craft_speed: 0.12 }, desc: '+12% Production Speed' },
  { id: 'divination', name: 'Divination', level: 92, effect: { xp_boost: 0.15, luck: 0.12 }, desc: '+15% All XP, +12% Drop Rates' },
  
  { id: 'berserk_fury', name: 'Berserk Fury', level: 93, effect: { str: 0.35, atk: 0.35, dmg_increase: 0.05 }, desc: '+35% ATK/STR, <span style="color:var(--tx-f87171,#f87171)">-5%</span> DR' },
  { id: 'arcane_mastery', name: 'Arcane Mastery', level: 94, effect: { mag: 0.30 }, desc: '+30% MAG' },
  { id: 'unyielding_spirit', name: 'Unyielding Spirit', level: 95, effect: { def: 0.25, dmg_reduction: 0.20 }, desc: '+25% DEF, +20% DR' },
  { id: 'ultimate_fortune', name: 'Ultimate Fortune', level: 96, effect: { luck: 0.25 }, desc: '+25% Drop Rates' },
  { id: 'transcendence', name: 'Transcendence', level: 97, effect: { xp_boost: 0.30 }, desc: '+30% All XP' },
  { id: 'vampiric_aura', name: 'Vampiric Aura', level: 98, effect: { lifesteal: 0.02 }, desc: '+2% LS' },
  { id: 'divine_apex', name: 'Divine Apex', level: 99, effect: { atk: 0.25, str: 0.25, rng: 0.25, mag: 0.25, def: 0.25 }, desc: '+25% ATK/STR/RNG/MAG/DEF' },
  
  { id: 'glacial_fortitude', name: 'Glacial Fortitude', level: 100, effect: { def: 0.35, hp_regen: 18 }, desc: '+35% DEF, +18 HP/tick' },
  { id: 'silent_predator', name: 'Silent Predator', level: 101, effect: { thieving_success: 0.20 }, desc: '+20% Thieving Success' },
  { id: 'frozen_wrath', name: 'Frozen Wrath', level: 102, effect: { str: 0.25, atk: 0.25, boss_dmg: 0.30 }, desc: '+25% ATK/STR, +30% Boss DMG' },
  { id: 'master_artisan', name: 'Master Artisan', level: 103, effect: { craft_speed: 0.18 }, desc: '+18% Production Speed' },
  { id: 'arctic_precision', name: 'Arctic Precision', level: 104, effect: { rng: 0.32, rngBonus: 250 }, desc: '+32% RNG, +250 RNG Bonus' },
  { id: 'frostweave_mastery', name: 'Frostweave Mastery', level: 106, effect: { mag: 0.35, dmg_reduction: 0.15 }, desc: '+35% MAG, +15% DR' },
  { id: 'eternal_harvest', name: 'Eternal Harvest', level: 107, effect: { tool_speed: 0.25, luck: 0.20 }, desc: '+25% Gathering Speed, +20% Drop Rates' },
  { id: 'blood_of_winter', name: 'Heart of Winter', level: 108, effect: { lifesteal: 0.03, hp_regen: 12 }, desc: '+3% LS, +12 HP/tick' },
  { id: 'frozen_perfection', name: 'Frozen Perfection', level: 109, effect: { xp_boost: 0.40 }, desc: '+40% All XP' },
  { id: 'absolute_zero', name: 'Frozen Supremacy', level: 110, effect: { atk: 0.35, str: 0.35, rng: 0.35, mag: 0.35, def: 0.25, boss_dmg: 0.35 }, desc: '+35% ATK/STR/RNG/MAG, +25% DEF, +35% Boss DMG' },
  { id: 'frozen_forge', name: 'Frozen Forge', level: 110, effect: { craft_speed: 0.24 }, desc: '+24% Production Speed' },
  { id: 'abyssal_sight', name: 'Abyssal Sight', level: 111, effect: { luck: 0.40 }, desc: '+40% Drop Rates' },
  { id: 'crushing_depths', name: 'Crushing Depths', level: 112, effect: { str: 0.40, atk: 0.40, def: 0.30 }, desc: '+40% ATK/STR, +30% DEF' },
  { id: 'voidborn_resilience', name: 'Voidborn Resilience', level: 113, effect: { def: 0.40, dmg_reduction: 0.25 }, desc: '+40% DEF, +25% DR' },
  { id: 'deep_current', name: 'Deep Current', level: 114, effect: { rng: 0.42, rngBonus: 350 }, desc: '+42% RNG, +350 RNG Bonus' },
  { id: 'void_channeling', name: 'Void Channeling', level: 115, effect: { mag: 0.45, dmg_reduction: 0.20 }, desc: '+45% MAG, +20% DR' },
  { id: 'abyssal_feast', name: 'Abyssal Feast', level: 116, effect: { lifesteal: 0.04, hp_regen: 18 }, desc: '+4% LS, +18 HP/tick' },
  { id: 'tidal_harvest', name: 'Tidal Harvest', level: 117, effect: { tool_speed: 0.40 }, desc: '+40% Gathering Speed' },
  { id: 'eternal_abyss', name: 'Eternal Abyss', level: 118, effect: { xp_boost: 0.50 }, desc: '+50% All XP' },
  { id: 'colossus_will', name: 'Colossus Will', level: 119, effect: { boss_dmg: 0.50, dmg_reduction: 0.30 }, desc: '+50% Boss DMG, +30% DR' },
  { id: 'abyssal_supremacy', name: 'Abyssal Supremacy', level: 120, effect: { atk: 0.45, str: 0.45, rng: 0.45, mag: 0.45, def: 0.35, boss_dmg: 0.50 }, desc: '+45% ATK/STR/RNG/MAG, +35% DEF, +50% Boss DMG' },
  
  { id: 'drowned_fortune', name: 'Drowned Fortune', level: 121, effect: { luck: 0.50 }, desc: '+50% Drop Rates' },
  { id: 'aeon_harvest', name: 'Aeon Harvest', level: 121, effect: { tool_speed: 0.50 }, desc: '+50% Gathering Speed' },
  { id: 'relic_breaker', name: 'Relic Breaker', level: 122, effect: { str: 0.52, atk: 0.52, def: 0.38 }, desc: '+52% ATK/STR, +38% DEF' },
  { id: 'phantom_hands', name: 'Phantom Hands', level: 122, effect: { thieving_success: 0.25 }, desc: '+25% Thieving Success' },
  { id: 'drowned_ward', name: 'Drowned Ward', level: 123, effect: { boss_dmg: 0.60, dmg_reduction: 0.35 }, desc: '+60% Boss DMG, +35% DR' },
  { id: 'wardens_bulwark', name: "Warden's Bulwark", level: 124, effect: { def: 0.50, dmg_reduction: 0.30 }, desc: '+50% DEF, +30% DR' },
  { id: 'wraith_precision', name: 'Wraith Precision', level: 125, effect: { rng: 0.52, rngBonus: 450 }, desc: '+52% RNG, +450 RNG Bonus' },
  { id: 'wraith_sight', name: 'Wraith Sight', level: 126, effect: { xp_boost: 0.60 }, desc: '+60% All XP' },
  { id: 'ruin_channeling', name: 'Ruin Channeling', level: 127, effect: { mag: 0.55, dmg_reduction: 0.25 }, desc: '+55% MAG, +25% DR' },
  { id: 'wraith_feast', name: 'Wraith Feast', level: 128, effect: { lifesteal: 0.05, hp_regen: 25 }, desc: '+5% LS, +25 HP/tick' },
  { id: 'aeon_artificer', name: 'Aeon Artificer', level: 129, effect: { craft_speed: 0.30 }, desc: '+30% Production Speed' },
  { id: 'primordial_dominion', name: 'Primordial Dominion', level: 130, effect: { atk: 0.55, str: 0.55, rng: 0.55, mag: 0.55, def: 0.45, boss_dmg: 0.60 }, desc: '+55% ATK/STR/RNG/MAG, +45% DEF, +60% Boss DMG' },
];
const TOME_UNLOCKED_PRAYERS = [
  {id:'abyssal_pact', name:'Abyssal Pact', level:1, desc:'+30% ATK/STR/RNG/MAG, +5% LS, <span style="color:var(--tx-f87171,#f87171)">-25%</span> DR', effect:{atk:0.30, str:0.30, rng:0.30, mag:0.30, lifesteal:0.05, dmg_increase:0.25}},
  {id:'knights_vow', name:"Knight's Vow", level:1, desc:'+35% DEF, +35% DR', effect:{def:0.35, dmg_reduction:0.35}},
  {id:'wraith_pact', name:'Wraith Pact', level:1, desc:'+8% LS, +30 HP/tick', effect:{lifesteal:0.08, hp_regen:30}},

  {id:'winters_grace', name:"Winter's Grace", level:1, winter:true, desc:"+10% Drop Rate, -10% Walk Time, and in Winter Wonderland +10% Warmth, +10% Cheer, ice pets twice as likely", effect:{luck:0.10, walk:0.10, xmas_warmth:0.10, xmas_cheer:0.10, ice_pets:1}}
];
const BESTIARY_TIERS = [
  {kills:500,      label:'I',    drop:0.005,             walk:0.001},
  {kills:1500,     label:'II',   drop:0.01,              walk:0.002},
  {kills:5000,     label:'III',  drop:0.015,             walk:0.003},
  {kills:15000,    label:'IV',   drop:0.025,             walk:0.005},
  {kills:50000,    label:'V',    drop:0.04,              walk:0.008},
  {kills:150000,   label:'VI',   drop:0.06,  dmg:0.02,   walk:0.012},
  {kills:300000,   label:'VII',  drop:0.08,  dmg:0.04, def:0.02, walk:0.018},
  {kills:600000,   label:'VIII', drop:0.10,  dmg:0.06, def:0.04, walk:0.028},
  {kills:1200000,  label:'IX',   drop:0.13,  dmg:0.08, def:0.06, walk:0.042},
  {kills:2500000,  label:'X',    drop:0.16,  dmg:0.10, def:0.08, walk:0.060},
];
const WORLD_BOSS = {
  id:'world_boss_ashlyn', name:'Vampire Lord Ashlyn',
  img:'Assets/WB/vampirelord.png', color:'#dc2626',
  attemptsPerWeek:5, attemptTicks:200,   

  hp:20000000000,
  milestones:[0.025,0.075,0.15,0.25,0.5,1],
  gearDropChance:0.004, petDropChance:0.005,   
  keyDropChance:0.05,                    
  gearMinRarity:14,                      
  weekDmgCap:100000000,                  

  cacheMinChance:0.05,
  cacheMaxChance:0.90,                   
  gearWeapons:["Ashlyn's Greatsword","Ashlyn's Longbow","Ashlyn's Staff"],
  
  gearMelee:["Ashlyn's Cuirass","Ashlyn's Greaves","Ashlyn's Gauntlets","Ashlyn's Boots"],
  gearRanged:["Ashlyn's Jerkin","Ashlyn's Chaps","Ashlyn's Bracers","Ashlyn's Hunting Boots"],
  gearMagic:["Ashlyn's Robe","Ashlyn's Silk Pants","Ashlyn's Silk Gloves","Ashlyn's Silk Boots"],

  gearAccessories:["Ashlyn's Ring","Ashlyn's Amulet"]
};
const ASHLYN_CHEST_SIZES = [
  {suffix:'Minor',  upTo:650000, minRarity:10},    
  {suffix:'Lesser', upTo:1200000, minRarity:12},   
  {suffix:'',       upTo:3000000, minRarity:14}    
];
const MUSEUM_TIER_MULT = [0, 1, 2, 3, 4.5, 6, 8, 10.5, 13, 16];
const MUSEUM_BASE = {
  
  melee:  {str:0.00022, atk:0.00022, def:0.00026, dr:0.00013},
  ranged: {rng:0.000468, rngBonus:1.0, def:0.00016, lifesteal:0.000015},
  magic:  {mag:0.000414, def:0.00022, dr:0.00011},
};
const MUSEUM_CAP = {def:0.40, dr:0.20, str:0.45, atk:0.45, rng:0.45, mag:0.45, lifesteal:0.0075};
const MUSEUM_DEF_CAP = {melee:0.40, magic:0.32, ranged:0.26};
const MUSEUM_DR_CAP  = {melee:0.20, magic:0.12, ranged:0};
const MUSEUM_EXCLUDED = new Set(['Chocolate Greataxe','Rose Crown','Topaz Amulet','Amethyst Amulet','Pearl Ring']);
const FORGE_MATERIAL_TIER = {
  
  'Copper':1,'Iron':2,'Steel':3,'Cobalt':4,'Titanium':5,'Mythril':6,'Shadowsteel':6,'Frost':7,'Abyssal':8,'Aeonsteel':9,
  
  'Leather':1,'Reinforced':2,'Green Dragon':3,'Blue Dragon':4,'Red Dragon':5,'Black Dragon':6,'Frost Dragon':7,'Tidalscale':8,'Aeonscale':9,
  
  'Apprentice':1,'Adept':2,'Mage':3,'Sorcerer':4,'Warlock':5,'Archmage':6,'Frostweave':7,'Abyssweave':8,'Aeonweave':9,
  
  'Short Bow':1,'Birch Bow':2,'Aspen Bow':3,'Redwood Bow':4,'Ebony Bow':5,'Elder Bow':6,'Frozen Bow':7,'Tidalscale Crossbow':8,'Aeonscale Bow':9,
  
  'Copper Gloves':1,'Iron Gloves':2,'Steel Gloves':3,'Cobalt Gloves':4,'Titanium Gloves':5,'Mythril Gloves':6,
  
  'Copper Ring':1,'Iron Ring':2,'Gold Ring':3,'Ruby Ring':4,'Sapphire Ring':4,'Emerald Ring':4,'Diamond Ring':5,'Infernal Ring':6,'Frost Ring':7,
  
  'Copper Amulet':1,'Iron Amulet':2,'Gold Amulet':3,'Ruby Amulet':4,'Sapphire Amulet':4,'Emerald Amulet':4,'Diamond Amulet':5,'Ancient Amulet':5,'Infernal Pendant':6,
  
  'Leather Cape':1,'Wool Cape':2,'Silk Cape':3,'Shadow Cape':5,'Infernal Cape':6,'Frost Cape':7,
  
  'Copper Axe':1,'Iron Axe':2,'Steel Axe':3,'Cobalt Axe':4,'Titanium Axe':5,'Mythril Axe':6,'Shadowsteel Axe':6,'Glacial Axe':7,'Abyssalite Axe':8,'Tidal Axe':9,'Aeon Axe':10,
  'Copper Pick':1,'Iron Pick':2,'Steel Pick':3,'Cobalt Pick':4,'Titanium Pick':5,'Mythril Pick':6,'Shadowsteel Pick':6,'Glacial Pick':7,'Abyssalite Pick':8,'Tidal Pick':9,'Aeon Pick':10,
  'Basic Rod':1,'Iron Rod':2,'Steel Rod':3,'Cobalt Rod':4,'Titanium Rod':5,'Mythril Rod':6,'Shadowsteel Rod':6,'Glacial Rod':7,'Abyssalite Rod':8,'Tidal Rod':9,'Aeon Rod':10,
  
  'Chocolate Greataxe':5,'Rose Crown':5,
  'Chieftain Crown':3,'Lich Crown':4,
  'Void Ring':5,'Void Heart':5,
  'Volcanic Whip':6,'Volcanic Wand':6,'Volcanic Crossbow':6,
  'Frozen Heart Pendant':7,'Glacial Amulet':7,'Frozen Crown':7,
  
  'Abyssal Ring':8,'Abyssal Amulet':8,'Abyssal Cape':8,'Abyssal Crown':8,
  'Tidalscale Ring':8,'Tidalscale Amulet':8,'Tidalscale Cape':8,
  'Abyssweave Ring':8,'Abyssweave Amulet':8,'Abyssweave Cape':8,
  
  'Relic Crown':9,'Aeon Arrows':9,
  "Hunter's":9,"Alpha Hunter's":9,   
  'Tidegrave':9,'Wraithpiercer':9,'Relicbrand Staff':9,

  'Wraith Quiver':9,'Wraith Sigil':9,'Wraith Rune':9,
  
  "Ashlyn's":9,
  
  'Treant Axe':9,'Greater Treant Axe':9,'Ancient Treant Axe':9,'Golem Pick':9,'Greater Golem Pick':9,'Ancient Golem Pick':9,'Kraken Rod':9,'Greater Kraken Rod':9,'Ancient Kraken Rod':9,
  
  'Amethyst Amulet':7,'Topaz Amulet':8,'Pearl Ring':9,
};
const ASSET_PATHS = {
  icons: 'Assets/Icons/',
  hunter: 'Assets/Items/Hunter/',   
  armor: 'Assets/Items/Armor/',
  weapons: 'Assets/Items/Weapons/',
  tools: 'Assets/Items/Tools/',
  misc: 'Assets/Items/Misc/',
  xmas: 'Assets/Items/Christmas/',   
  monsters: 'Assets/Monsters/',
  pets: 'Assets/Pets/',
  ranks: 'Assets/Ranks/',
  wb: 'Assets/WB/',
  swb: 'Assets/SWB/'
};
const PNG_ICONS = {
  pet_whistle: {path: 'misc', file: 'petwhistle.png'},
  skill_whistle: {path: 'misc', file: 'petwhistle1.png'},
  runic_quiver:    {path: 'misc', file: 'runicquiver.png'},
  wraith_quiver:   {path: 'misc', file: 'wraithquiver.png'},
  berserker_sigil: {path: 'misc', file: 'berserkersigil.png'},
  wraith_sigil:    {path: 'misc', file: 'wraithsigil.png'},
  gem_bag:         {path: 'misc', file: 'gembag.png'},
  underwater_chest:{path: 'misc', file: 'underwaterchest.png'},
  bird_nest:       {path: 'misc', file: 'birdnest.png'},
  rubber_ducky:    {path: 'misc', file: 'rubberducky.png'},
  old_boot:        {path: 'misc', file: 'oldboot.png'},
  pearl:           {path: 'misc', file: 'pearl.png'},
  pearl_ring:      {path: 'misc', file: 'pearlring.png'},
  topaz_amulet:    {path: 'misc', file: 'topazamulet.png'},
  amethyst_amulet: {path: 'misc', file: 'amethystamulet.png'},
  wraith_essence:  {path: 'misc', file: 'wraithessence.png'},
  
  vampire_lord_pet:  {path: 'wb', file: 'vampirelordpet.png'},
  ashlyn_cache:      {path: 'wb', file: 'cache.png'},
  castle_key:        {path: 'wb', file: 'castlekey.png'},
  ashlyn_greatsword: {path: 'wb', file: 'vampire2hander.png'},
  ashlyn_longbow:    {path: 'wb', file: 'vampire2hbow.png'},
  ashlyn_staff:      {path: 'wb', file: 'vampire2hstaff.png'},
  ashlyn_crown:      {path: 'wb', file: 'vampirecrown.png'},
  ashlyn_cuirass:    {path: 'wb', file: 'vampirechest.png'},
  ashlyn_greaves:    {path: 'wb', file: 'vampirelegs.png'},
  ashlyn_gauntlets:  {path: 'wb', file: 'vampiregloves.png'},
  ashlyn_boots:      {path: 'wb', file: 'vampireboots.png'},
  ashlyn_jerkin:     {path: 'wb', file: 'vampirerangedchest.png'},
  ashlyn_chaps:      {path: 'wb', file: 'vampirerangedpants.png'},
  ashlyn_bracers:    {path: 'wb', file: 'vampirerangedgloves.png'},
  ashlyn_hunting_boots: {path: 'wb', file: 'vampirerangedboots.png'},
  ashlyn_robe:       {path: 'wb', file: 'vampiremagechest.png'},
  ashlyn_silk_pants: {path: 'wb', file: 'vampiremagepants.png'},
  ashlyn_silk_gloves: {path: 'wb', file: 'vampiremagegloves.png'},
  ashlyn_silk_boots: {path: 'wb', file: 'vampiremageboots.png'},
  ashlyn_ring:       {path: 'wb', file: 'vampirering.png'},
  ashlyn_amulet:     {path: 'wb', file: 'vampireamulet.png'},
  
  treants_chest: {path: 'swb', file: 'treantchest.png'},
  krakens_chest: {path: 'swb', file: 'krakenchest.png'},
  golems_chest: {path: 'swb', file: 'golemchest.png'},
  treant_axe: {path: 'swb', file: 'treantaxe1.png'},
  sapling_helm: {path: 'swb', file: 'treanthelm_copper.png'},
  sapling_chestplate: {path: 'swb', file: 'treantchest_copper.png'},
  sapling_leggings: {path: 'swb', file: 'treantlegs_copper.png'},
  sapling_boots: {path: 'swb', file: 'treantboots_copper.png'},
  sapling_gloves: {path: 'swb', file: 'treantgloves_copper.png'},
  heartwood_helm: {path: 'swb', file: 'treanthelm_jade.png'},
  heartwood_chestplate: {path: 'swb', file: 'treantchest_jade.png'},
  heartwood_leggings: {path: 'swb', file: 'treantlegs_jade.png'},
  heartwood_boots: {path: 'swb', file: 'treantboots_jade.png'},
  heartwood_gloves: {path: 'swb', file: 'treantgloves_jade.png'},
  elderwood_helm: {path: 'swb', file: 'treanthelm_sapphire.png'},
  elderwood_chestplate: {path: 'swb', file: 'treantchest_sapphire.png'},
  elderwood_leggings: {path: 'swb', file: 'treantlegs_sapphire.png'},
  elderwood_boots: {path: 'swb', file: 'treantboots_sapphire.png'},
  elderwood_gloves: {path: 'swb', file: 'treantgloves_sapphire.png'},
  reef_helm: {path: 'swb', file: 'krakenhelm_copper.png'},
  reef_chestplate: {path: 'swb', file: 'krakenchest_copper.png'},
  reef_leggings: {path: 'swb', file: 'krakenlegs_copper.png'},
  reef_boots: {path: 'swb', file: 'krakenboots_copper.png'},
  reef_gloves: {path: 'swb', file: 'krakengloves_copper.png'},
  deepsea_helm: {path: 'swb', file: 'krakenhelm_platinum.png'},
  deepsea_chestplate: {path: 'swb', file: 'krakenchest_platinum.png'},
  deepsea_leggings: {path: 'swb', file: 'krakenlegs_platinum.png'},
  deepsea_boots: {path: 'swb', file: 'krakenboots_platinum.png'},
  deepsea_gloves: {path: 'swb', file: 'krakengloves_platinum.png'},
  leviathan_helm: {path: 'swb', file: 'krakenhelm_obsidian.png'},
  leviathan_chestplate: {path: 'swb', file: 'krakenchest_obsidian.png'},
  leviathan_leggings: {path: 'swb', file: 'krakenlegs_obsidian.png'},
  leviathan_boots: {path: 'swb', file: 'krakenboots_obsidian.png'},
  leviathan_gloves: {path: 'swb', file: 'krakengloves_obsidian.png'},
  slate_helm: {path: 'swb', file: 'stonegolemhelm_bronze.png'},
  slate_chestplate: {path: 'swb', file: 'stonegolemchest_bronze.png'},
  slate_leggings: {path: 'swb', file: 'stonegolempants_bronze.png'},
  slate_boots: {path: 'swb', file: 'stonegolemboots_bronze.png'},
  slate_gloves: {path: 'swb', file: 'stonegolemgloves_bronze.png'},
  jade_helm: {path: 'swb', file: 'stonegolemhelm_jade.png'},
  jade_chestplate: {path: 'swb', file: 'stonegolemchest_jade.png'},
  jade_leggings: {path: 'swb', file: 'stonegolempants_jade.png'},
  jade_boots: {path: 'swb', file: 'stonegolemboots_jade.png'},
  jade_gloves: {path: 'swb', file: 'stonegolemgloves_jade.png'},
  obsidian_helm: {path: 'swb', file: 'stonegolemhelm_obsidian.png'},
  obsidian_chestplate: {path: 'swb', file: 'stonegolemchest_obsidian.png'},
  obsidian_leggings: {path: 'swb', file: 'stonegolempants_obsidian.png'},
  obsidian_boots: {path: 'swb', file: 'stonegolemboots_obsidian.png'},
  obsidian_gloves: {path: 'swb', file: 'stonegolemgloves_obsidian.png'},
  treant_pet: {path: 'swb', file: 'treantpet.png'},
  kraken_pet: {path: 'swb', file: 'krakenpet.png'},
  golem_pet: {path: 'swb', file: 'golempet.png'},
  greater_treant_axe: {path: 'swb', file: 'treantaxe2.png'},
  ancient_treant_axe: {path: 'swb', file: 'treantaxe3.png'},
  kraken_rod: {path: 'swb', file: 'krakenfishingrod1.png'},
  greater_kraken_rod: {path: 'swb', file: 'krakenfishingrod2.png'},
  ancient_kraken_rod: {path: 'swb', file: 'krakenfishingrod3.png'},
  golem_pick: {path: 'swb', file: 'golempickaxe1.png'},
  greater_golem_pick: {path: 'swb', file: 'golempickaxe2.png'},
  ancient_golem_pick: {path: 'swb', file: 'golempickaxe3.png'},
  
  clock: {path: 'icons', file: 'clock.png'},
  pack_autoforge: {path: 'icons', file: 'autoforge.png'},
  pack_afk:       {path: 'icons', file: '7afk.png'},
  attack: {path: 'icons', file: 'attack_skill.png'},
  strength: {path: 'icons', file: 'strength_skill.png'},
  defense: {path: 'icons', file: 'defense_skill.png'},
  ranged: {path: 'icons', file: 'ranged_skill.png'},
  magic: {path: 'icons', file: 'magic_skill.png'},
  divinity: {path: 'icons', file: 'divinity_skill.png'},
  woodcutting: {path: 'icons', file: 'woodcutting_skill.png'},
  mining: {path: 'icons', file: 'mining_skill.png'},
  fishing: {path: 'icons', file: 'fishing_skill.png'},
  cooking: {path: 'icons', file: 'cooking_skill.png'},
  smithing: {path: 'icons', file: 'smithing_skill.png'},
  crafting: {path: 'icons', file: 'crafting_skill.png'},
  arcane_arts: {path: 'icons', file: 'arcane_arts_skill.png'},
  thieving: {path: 'icons', file: 'thieving_skill.png'},
  hunter: {path: 'hunter', file: 'hunter_skill.png'},
  
  hunters_gloves: {path: 'hunter', file: 'hunter_gloves.png'},
  hunters_boots: {path: 'hunter', file: 'hunter_boots.png'},
  hunters_cloak: {path: 'hunter', file: 'hunter_cloak.png'},
  hunters_hood: {path: 'hunter', file: 'hunter_hood.png'},
  hunters_charm: {path: 'hunter', file: 'hunter_charm.png'},
  hunters_ring: {path: 'hunter', file: 'hunter_ring.png'},
  alpha_hunters_cloak: {path: 'hunter', file: 'alpha_hunter_cloak.png'},
  alpha_hunters_charm: {path: 'hunter', file: 'alpha_hunter_charm.png'},
  alpha_heart: {path: 'hunter', file: 'alpha_heart.png'},
  fx_hunter_mark: {path: 'hunter', file: 'hunter_attack.png'},
  hunters_mark: {path: 'hunter', file: 'hunter_attack.png'},   
  scout: {path: 'hunter', file: 'scout.png'},
  hunter_points: {path: 'icons', file: 'huntertoken.png'},
  guild_material_crate: {path: 'icons', file: 'guild_material_crate.png'},
  guild_talent_reset: {path: 'icons', file: 'guild_talent_reset.png'}, guild_map: {path: 'icons', file: 'map.png'},
  
  sword: {path: 'icons', file: 'attack_skill.png'},
  str: {path: 'icons', file: 'strength_skill.png'},
  shield: {path: 'icons', file: 'defense_skill.png'},
  bow: {path: 'icons', file: 'ranged_skill.png'},
  prayer: {path: 'icons', file: 'divinity_skill.png'},
  potion: {path: 'icons', file: 'alchemy_skill.png'},
  axe: {path: 'icons', file: 'woodcutting_skill.png'},
  pick: {path: 'icons', file: 'mining_skill.png'},
  fish: {path: 'icons', file: 'fishing_skill.png'},
  fire: {path: 'icons', file: 'cooking_skill.png'},
  anvil: {path: 'icons', file: 'smithing_skill.png'},
  craft: {path: 'icons', file: 'crafting_skill.png'},
  
  copper_axe: {path: 'tools', file: 'copper_axe.png'},
  iron_axe: {path: 'tools', file: 'iron_axe.png'},
  steel_axe: {path: 'tools', file: 'steel_axe.png'},
  cobalt_axe: {path: 'tools', file: 'cobalt_axe.png'},
  titanium_axe: {path: 'tools', file: 'titanium_axe.png'},
  mythril_axe: {path: 'tools', file: 'mythril_axe.png'},
  shadowsteel_axe: {path: 'tools', file: 'shadowsteel_axe.png'},
  glacial_axe: {path: 'tools', file: 'glacial_axe.png'},
  copper_pick: {path: 'tools', file: 'copper_pick.png'},
  iron_pick: {path: 'tools', file: 'iron_pick.png'},
  steel_pick: {path: 'tools', file: 'steel_pick.png'},
  cobalt_pick: {path: 'tools', file: 'cobalt_pick.png'},
  titanium_pick: {path: 'tools', file: 'titanium_pick.png'},
  mythril_pick: {path: 'tools', file: 'mythril_pick.png'},
  shadowsteel_pick: {path: 'tools', file: 'shadowsteel_pick.png'},
  glacial_pick: {path: 'tools', file: 'glacial_pick.png'},
  basic_rod: {path: 'tools', file: 'basic_rod.png'},
  iron_rod: {path: 'tools', file: 'iron_rod.png'},
  steel_rod: {path: 'tools', file: 'steel_rod.png'},
  cobalt_rod: {path: 'tools', file: 'cobalt_rod.png'},
  titanium_rod: {path: 'tools', file: 'titanium_rod.png'},
  mythril_rod: {path: 'tools', file: 'mythril_rod.png'},
  shadowsteel_rod: {path: 'tools', file: 'shadowsteel_rod.png'},
  glacial_rod: {path: 'tools', file: 'glacial_rod.png'},
  abyssalite_axe: {path: 'tools', file: 'abyssalite_axe.png'},
  abyssalite_pick: {path: 'tools', file: 'abyssalite_pick.png'},
  abyssalite_rod: {path: 'tools', file: 'abyssalite_rod.png'},
  tidal_axe: {path: 'tools', file: 'tidal_axe.png'},
  tidal_pick: {path: 'tools', file: 'tidal_pick.png'},
  tidal_rod: {path: 'tools', file: 'tidal_rod.png'},
  
  gold: {path: 'icons', file: 'gold.png'},
  guild: {path: 'icons', file: 'guild.png'},
  communitycenter: {path: 'icons', file: 'communitycenter.png'},
  lantern1: {path: 'icons', file: 'lantern1.png'},
  lantern2: {path: 'icons', file: 'lantern2.png'},
  lantern3: {path: 'icons', file: 'lantern3.png'},
  hall: {path: 'icons', file: 'hall.png'},
  easter_egg: {path: 'misc', file: 'easter_egg.png'},
  pet_shop: {path: 'icons', file: 'pet_shop.png'},
  supply_shop: {path: 'icons', file: 'supply_shop.png'},
  tool_shop: {path: 'icons', file: 'tool_shop.png'},
  pawnshop: {path: 'icons', file: 'pawnshop.png'},
  museum: {path: 'icons', file: 'museum.png'},
  hunterslodge: {path: 'icons', file: 'hunterslodge.png'},
  easter_bunny: {path: 'pets', file: 'easter_bunny.png'},
  easter_chick: {path: 'pets', file: 'easter_chick.png'},
  easter_lamb: {path: 'pets', file: 'easter_lamb.png'},
  easter_duckling: {path: 'pets', file: 'easter_duckling.png'},
  easter_chocolate_egg: {path: 'misc', file: 'easter_chocolate_egg.png'},
  aeagle: {path: 'pets', file: 'aeagle.png'},
  moose: {path: 'pets', file: 'cmoose.png'},
  eagle: {path: 'pets', file: 'eagle.png'},
  goldmoose: {path: 'pets', file: 'moose.png'},
  redeagle: {path: 'pets', file: 'redeagle.png'},
  purplemoose: {path: 'pets', file: 'purplemoose.png'},
  fireworks: {path: 'misc', file: 'firework.png'},
  fries: {path: 'misc', file: 'fries.png'},
  hotdog: {path: 'misc', file: 'hotdog.png'},
  hamburger: {path: 'misc', file: 'hamburger.png'},
  maple_syrup: {path: 'misc', file: 'maplesyrup.png'},
  nanaimo_bar: {path: 'misc', file: 'nanaimo.png'},
  poutine: {path: 'misc', file: 'poutine.png'},
  maple_leaf: {path: 'misc', file: 'canadaday.png'},
  artificer: {path: 'icons', file: 'artificer.png'},
  gold_firework: {path: 'misc', file: 'goldfirework.png'},
  rainbow_firework: {path: 'misc', file: 'rainbowfirework.png'},
  gold_leaves: {path: 'misc', file: 'goldleaves.png'},
  rainbow_leaves: {path: 'misc', file: 'rainbowleaves.png'},
  arrow_shafts: {path: 'misc', file: 'arrowshaft.png'},
  thank_you_flower: {path: 'misc', file: 'dflower.png'},
  kills: {path: 'icons', file: 'kills.png'},
  
  heart_slime_jelly: {path: 'misc', file: 'heartslimejelly.png'},
  chocolate_bar: {path: 'misc', file: 'chocolatebar.png'},
  chocolate_chunks: {path: 'misc', file: 'chocolatechunks.png'},
  chocolate_greataxe: {path: 'weapons', file: 'greataxe_chocolate.png'},
  heartslime: {path: 'monsters', file: 'verdantmeadows/heartslime.png'},
  chocolate_minotaur: {path: 'monsters', file: 'dungeon/chocolateminotaur.png'},
  rose_crown_knight: {path: 'monsters', file: 'shadowlands/rosecrownknight.png'},
  rose_crown: {path: 'armor', file: 'rose_crown.png'},
  broken_heart_colossus: {path: 'monsters', file: 'frostlands/brokenheartcolossus.png'},
  frozen_heart_pendant: {path: 'armor', file: 'frozen_heart_pendant.png'},
  
  tome_of_abyssal_knowledge: {path: 'misc', file: 'tome_abyssal.png'},
  gathering_pass: {path: 'misc', file: 'scroll.png'},
  guild_charter: {path: 'misc', file: 'guild_charter.png'},   
  tome_knightstome: {path: 'misc', file: 'tome_knightstome.png'},
  tome_wintersgrace: {path: 'misc', file: 'tome_wintersgrace.png'},

  
  chicken: {path: 'monsters', file: 'verdantmeadows/chicken.png'},
  rat: {path: 'monsters', file: 'verdantmeadows/giantrat.png'},
  cow: {path: 'monsters', file: 'verdantmeadows/cow.png'},
  goblin: {path: 'monsters', file: 'verdantmeadows/goblin.png'},
  bandit: {path: 'monsters', file: 'verdantmeadows/bandit.png'},
  scorpion: {path: 'monsters', file: 'verdantmeadows/scorpion.png'},
  guard: {path: 'monsters', file: 'verdantmeadows/guard.png'},
  boss_meadow: {path: 'monsters', file: 'verdantmeadows/goblinchieftain.png'},
  
  spider: {path: 'monsters', file: 'forest/spider.png'},
  wolf: {path: 'monsters', file: 'forest/wolf.png'},
  orc: {path: 'monsters', file: 'forest/orc.png'},
  troll: {path: 'monsters', file: 'forest/troll.png'},
  young_dragon: {path: 'monsters', file: 'forest/youngdragon.png'},
  green_dragon: {path: 'monsters', file: 'forest/greendragon.png'},
  boss_forest: {path: 'monsters', file: 'forest/mossgiant.png'},
  
  skeleton: {path: 'monsters', file: 'dungeon/skeleton.png'},
  zombie: {path: 'monsters', file: 'dungeon/zombie.png'},
  blue_dragon: {path: 'monsters', file: 'dungeon/bluedragon.png'},
  ghost: {path: 'monsters', file: 'dungeon/ghost.png'},
  vampire: {path: 'monsters', file: 'dungeon/vampire.png'},
  demon: {path: 'monsters', file: 'dungeon/demon.png'},
  boss_dungeon: {path: 'monsters', file: 'dungeon/lichking.png'},
  
  wraith: {path: 'monsters', file: 'shadowlands/wraith.png'},
  shade: {path: 'monsters', file: 'shadowlands/shade.png'},
  red_dragon: {path: 'monsters', file: 'shadowlands/reddragon.png'},
  shadow_knight: {path: 'monsters', file: 'shadowlands/darkknight.png'},
  nightmare: {path: 'monsters', file: 'shadowlands/nightmare.png'},
  soul_devourer: {path: 'monsters', file: 'shadowlands/souldevourer.png'},
  abyss_walker: {path: 'monsters', file: 'shadowlands/abysswalker.png'},
  boss_shadow: {path: 'monsters', file: 'shadowlands/voidspawn.png'},
  
  fire_elem: {path: 'monsters', file: 'volcano/fireelemental.png'},
  lava_golem: {path: 'monsters', file: 'volcano/lavagolem.png'},
  black_dragon: {path: 'monsters', file: 'volcano/blackdragon.png'},
  phoenix: {path: 'monsters', file: 'volcano/phoenix.png'},
  magma_serpent: {path: 'monsters', file: 'volcano/magmaserpent.png'},
  inferno_titan: {path: 'monsters', file: 'volcano/infernotitan.png'},
  ash_demon: {path: 'monsters', file: 'volcano/ashdemon.png'},
  boss_volcano: {path: 'monsters', file: 'volcano/infernallord.png'},
  
  siltjaw: {path: 'monsters', file: 'abyssal/siltjaw.png'},
  abyssal_ray: {path: 'monsters', file: 'abyssal/abyssalray.png'},
  depth_stalker: {path: 'monsters', file: 'abyssal/depthstalker.png'},
  deepfin_shark: {path: 'monsters', file: 'abyssal/deepfinshark.png'},
  lurking_horror: {path: 'monsters', file: 'abyssal/lurkinghorror.png'},
  razorjaw_eel: {path: 'monsters', file: 'abyssal/razorjaweel.png'},
  crushclaw_crab: {path: 'monsters', file: 'abyssal/crushclawcrab.png'},
  void_banshee: {path: 'monsters', file: 'abyssal/voidbanshee.png'},
  tidewitch: {path: 'monsters', file: 'abyssal/tidewitch.png'},
  abyssal_siren: {path: 'monsters', file: 'abyssal/abyssalsiren.png'},
  coral_fiend: {path: 'monsters', file: 'abyssal/coralfiend.png'},
  abyssal_angler: {path: 'monsters', file: 'abyssal/abyssalangler.png'},
  abyssal_boss: {path: 'monsters', file: 'abyssal/drownedcolossus.png'},
  
  stone_warden: {path: 'monsters', file: 'ruins/stonewarden.png'},
  tomb_eel: {path: 'monsters', file: 'ruins/tombeel.png'},
  ruin_guardian: {path: 'monsters', file: 'ruins/ruinguardian.png'},
  golem_drifter: {path: 'monsters', file: 'ruins/golemdrifter.png'},
  hollow_sentinel: {path: 'monsters', file: 'ruins/hollowsentinel.png'},
  cursed_archivist: {path: 'monsters', file: 'ruins/cursedarchivist.png'},
  relic_dragon: {path: 'monsters', file: 'ruins/relicdragon.png'},
  ruin_specter: {path: 'monsters', file: 'ruins/ruinspecter.png'},
  void_lurker: {path: 'monsters', file: 'ruins/voidlurker.png'},
  ruins_boss: {path: 'monsters', file: 'ruins/relicwraith.png'},
  
  ice_wolf: {path: 'monsters', file: 'frostlands/frostwolf.png'},
  ice_elemental: {path: 'monsters', file: 'frostlands/iceelemental.png'},
  yeti: {path: 'monsters', file: 'frostlands/frozenyeti.png'},
  frost_giant: {path: 'monsters', file: 'frostlands/frostgiant.png'},
  ice_dragon: {path: 'monsters', file: 'frostlands/frostdragon.png'},
  blizzard_wraith: {path: 'monsters', file: 'frostlands/blizzardwraith.png'},
  ice_golem: {path: 'monsters', file: 'frostlands/glacialgolem.png'},
  ice_lich: {path: 'monsters', file: 'frostlands/frozenlich.png'},
  boss_frost: {path: 'monsters', file: 'frostlands/frozenoverlord.png'},

  helmet_copper: {path: 'armor', file: 'helmet_copper.png'},
  platebody_copper: {path: 'armor', file: 'platebody_copper.png'},
  platelegs_copper: {path: 'armor', file: 'platelegs_copper.png'},
  shield_copper: {path: 'armor', file: 'shield_copper.png'},
  boots_copper: {path: 'armor', file: 'boots_copper.png'},
  gloves_copper: {path: 'armor', file: 'gloves_copper.png'},
  
  helmet_iron: {path: 'armor', file: 'helmet_iron.png'},
  platebody_iron: {path: 'armor', file: 'platebody_iron.png'},
  platelegs_iron: {path: 'armor', file: 'platelegs_iron.png'},
  shield_iron: {path: 'armor', file: 'shield_iron.png'},
  boots_iron: {path: 'armor', file: 'boots_iron.png'},
  gloves_iron: {path: 'armor', file: 'gloves_iron.png'},
  
  helmet_steel: {path: 'armor', file: 'helmet_steel.png'},
  platebody_steel: {path: 'armor', file: 'platebody_steel.png'},
  platelegs_steel: {path: 'armor', file: 'platelegs_steel.png'},
  shield_steel: {path: 'armor', file: 'shield_steel.png'},
  boots_steel: {path: 'armor', file: 'boots_steel.png'},
  gloves_steel: {path: 'armor', file: 'gloves_steel.png'},
  
  helmet_cobalt: {path: 'armor', file: 'helmet_cobalt.png'},
  platebody_cobalt: {path: 'armor', file: 'platebody_cobalt.png'},
  platelegs_cobalt: {path: 'armor', file: 'platelegs_cobalt.png'},
  shield_cobalt: {path: 'armor', file: 'shield_cobalt.png'},
  boots_cobalt: {path: 'armor', file: 'boots_cobalt.png'},
  gloves_cobalt: {path: 'armor', file: 'gloves_cobalt.png'},
  
  helmet_titanium: {path: 'armor', file: 'helmet_titanium.png'},
  platebody_titanium: {path: 'armor', file: 'platebody_titanium.png'},
  platelegs_titanium: {path: 'armor', file: 'platelegs_titanium.png'},
  shield_titanium: {path: 'armor', file: 'shield_titanium.png'},
  boots_titanium: {path: 'armor', file: 'boots_titanium.png'},
  gloves_titanium: {path: 'armor', file: 'gloves_titanium.png'},
  
  helmet_mythril: {path: 'armor', file: 'helmet_mythril.png'},
  platebody_mythril: {path: 'armor', file: 'platebody_mythril.png'},
  platelegs_mythril: {path: 'armor', file: 'platelegs_mythril.png'},
  shield_mythril: {path: 'armor', file: 'shield_mythril.png'},
  boots_mythril: {path: 'armor', file: 'boots_mythril.png'},
  gloves_mythril: {path: 'armor', file: 'gloves_mythril.png'},
  
  helmet_frost: {path: 'armor', file: 'helmet_frost.png'},
  platebody_frost: {path: 'armor', file: 'platebody_frost.png'},
  platelegs_frost: {path: 'armor', file: 'platelegs_frost.png'},
  shield_frost: {path: 'armor', file: 'shield_frost.png'},
  boots_frost: {path: 'armor', file: 'boots_frost.png'},
  gloves_frost: {path: 'armor', file: 'gloves_frost.png'},
  
  copper_ring: {path: 'armor', file: 'copper_ring.png'},
  iron_ring: {path: 'armor', file: 'iron_ring.png'},
  gold_ring: {path: 'armor', file: 'gold_ring.png'},
  ruby_ring: {path: 'armor', file: 'ruby_ring.png'},
  sapphire_ring: {path: 'armor', file: 'sapphire_ring.png'},
  emerald_ring: {path: 'armor', file: 'emerald_ring.png'},
  diamond_ring: {path: 'armor', file: 'diamond_ring.png'},
  void_ring: {path: 'armor', file: 'void_ring.png'},
  infernal_ring: {path: 'armor', file: 'infernal_ring.png'},
  frost_ring: {path: 'armor', file: 'frost_ring.png'},
  
  copper_amulet: {path: 'armor', file: 'copper_amulet.png'},
  iron_amulet: {path: 'armor', file: 'iron_amulet.png'},
  gold_amulet: {path: 'armor', file: 'gold_amulet.png'},
  ruby_amulet: {path: 'armor', file: 'ruby_amulet.png'},
  sapphire_amulet: {path: 'armor', file: 'sapphire_amulet.png'},
  emerald_amulet: {path: 'armor', file: 'emerald_amulet.png'},
  diamond_amulet: {path: 'armor', file: 'diamond_amulet.png'},
  ancient_amulet: {path: 'armor', file: 'ancient_amulet.png'},
  void_heart: {path: 'armor', file: 'void_heart.png'},
  infernal_pendant: {path: 'armor', file: 'infernal_pendant.png'},
  glacial_amulet: {path: 'armor', file: 'glacial_amulet.png'},
  
  leather_cape: {path: 'armor', file: 'leather_cape.png'},
  wool_cape: {path: 'armor', file: 'wool_cape.png'},
  silk_cape: {path: 'armor', file: 'silk_cape.png'},
  shadow_cape: {path: 'armor', file: 'shadow_cape.png'},
  infernal_cape: {path: 'armor', file: 'infernal_cape.png'},
  frost_cape: {path: 'armor', file: 'frost_cape.png'},
  
  chieftain_crown: {path: 'armor', file: 'chieftain_crown.png'},
  lich_crown: {path: 'armor', file: 'lich_crown.png'},
  frozen_crown: {path: 'armor', file: 'frozen_crown.png'},
  
  sword_copper: {path: 'weapons', file: 'sword_copper.png'},
  sword_iron: {path: 'weapons', file: 'sword_iron.png'},
  sword_steel: {path: 'weapons', file: 'sword_steel.png'},
  sword_cobalt: {path: 'weapons', file: 'sword_cobalt.png'},
  sword_titanium: {path: 'weapons', file: 'sword_titanium.png'},
  sword_mythril: {path: 'weapons', file: 'sword_mythril.png'},
  sword_frost: {path: 'weapons', file: 'sword_frost.png'},
  
  blade_copper: {path: 'weapons', file: 'blade_copper.png'},
  blade_iron: {path: 'weapons', file: 'blade_iron.png'},
  blade_steel: {path: 'weapons', file: 'blade_steel.png'},
  blade_cobalt: {path: 'weapons', file: 'blade_cobalt.png'},
  blade_titanium: {path: 'weapons', file: 'blade_titanium.png'},
  blade_mythril: {path: 'weapons', file: 'blade_mythril.png'},
  blade_frost: {path: 'weapons', file: 'blade_frost.png'},
  
  copper_greatsword: {path: 'weapons', file: 'greatsword_copper.png'},
  iron_greatsword: {path: 'weapons', file: 'greatsword_iron.png'},
  steel_greatsword: {path: 'weapons', file: 'greatsword_steel.png'},
  cobalt_greatsword: {path: 'weapons', file: 'greatsword_cobalt.png'},
  titanium_greatsword: {path: 'weapons', file: 'greatsword_titanium.png'},
  mythril_greatsword: {path: 'weapons', file: 'greatsword_mythril.png'},
  frost_greatsword: {path: 'weapons', file: 'greatsword_frost.png'},
  adventure_log: {path: 'icons', file: 'adventure_log.png'},
  gear_log: {path: 'armor', file: 'platebody_steel.png'},
  resources: {path: 'icons', file: 'resources.png'},
  tidegrave: {path: 'weapons', file: 'tidegrave.png'},
  wraithpiercer: {path: 'weapons', file: 'wraithpiercer.png'},
  relicbrand_staff: {path: 'weapons', file: 'relicbrand_staff.png'},
  aeonsteel_sword: {path: 'weapons', file: 'sword_aeonsteel.png'},
  aeonsteel_blade: {path: 'weapons', file: 'blade_aeonsteel.png'},
  aeonsteel_greatsword: {path: 'weapons', file: 'greatsword_aeonsteel.png'},
  aeonscale_bow: {path: 'weapons', file: 'bow_aeonscale.png'},
  aeon_arrows: {path: 'weapons', file: 'arrows_aeon.png'},
  aeonweave_staff: {path: 'weapons', file: 'staff_aeonweave.png'},
  aeonweave_wand: {path: 'weapons', file: 'wand_aeonweave.png'},
  wraith_torrent: {path: 'weapons', file: 'spell_wraith_torrent.png'},
  drowned_cataclysm: {path: 'weapons', file: 'spell_drowned_cataclysm.png'},
  dragonfire_rune: {path: 'weapons', file: 'rune_dragonfire.png'},
  aeonsteel_helm: {path: 'armor', file: 'helm_aeonsteel.png'},
  aeonsteel_plate: {path: 'armor', file: 'plate_aeonsteel.png'},
  aeonsteel_legs: {path: 'armor', file: 'legs_aeonsteel.png'},
  aeonsteel_shield: {path: 'armor', file: 'shield_aeonsteel.png'},
  aeonsteel_boots: {path: 'armor', file: 'boots_aeonsteel.png'},
  aeonsteel_gloves: {path: 'armor', file: 'gloves_aeonsteel.png'},
  aeonscale_hat: {path: 'armor', file: 'hat_aeonscale.png'},
  aeonscale_tunic: {path: 'armor', file: 'tunic_aeonscale.png'},
  aeonscale_pants: {path: 'armor', file: 'legs_aeonscale.png'},
  aeonscale_boots: {path: 'armor', file: 'boots_aeonscale.png'},
  aeonscale_gloves: {path: 'armor', file: 'gloves_aeonscale.png'},
  aeonweave_tome: {path: 'armor', file: 'tome_aeonweave.png'},
  aeonweave_hood: {path: 'armor', file: 'hood_aeonweave.png'},
  aeonweave_robe: {path: 'armor', file: 'robe_aeonweave.png'},
  aeonweave_pants: {path: 'armor', file: 'pants_aeonweave.png'},
  aeonweave_boots: {path: 'armor', file: 'boots_aeonweave.png'},
  aeonweave_gloves: {path: 'armor', file: 'gloves_aeonweave.png'},
  aeonsteel_ring: {path: 'armor', file: 'aeonsteel_ring.png'},
  aeonsteel_amulet: {path: 'armor', file: 'aeonsteel_amulet.png'},
  aeonsteel_cape: {path: 'armor', file: 'cape_aeonsteel.png'},
  aeonscale_ring: {path: 'armor', file: 'aeonscale_ring.png'},
  aeonscale_amulet: {path: 'armor', file: 'aeonscale_amulet.png'},
  aeonscale_cape: {path: 'armor', file: 'cape_aeonscale.png'},
  aeonweave_ring: {path: 'armor', file: 'aeonweave_ring.png'},
  aeonweave_amulet: {path: 'armor', file: 'aeonweave_amulet.png'},
  aeonweave_cape: {path: 'armor', file: 'cape_aeonweave.png'},
  relic_crown: {path: 'armor', file: 'relic_crown.png'},
  aeon_axe: {path: 'tools', file: 'aeon_axe.png'},
  aeon_pick: {path: 'tools', file: 'aeon_pick.png'},
  aeon_rod: {path: 'tools', file: 'aeon_rod.png'},
  tome_of_the_ancients: {path: 'misc', file: 'tome_ancients.png'},
  abyssal_sword: {path: 'weapons', file: 'sword_abyssal.png'},
  abyssal_blade: {path: 'weapons', file: 'blade_abyssal.png'},
  abyssal_greatsword: {path: 'weapons', file: 'greatsword_abyssal.png'},
  helmet_abyssal: {path: 'armor', file: 'helmet_abyssal.png'},
  platebody_abyssal: {path: 'armor', file: 'platebody_abyssal.png'},
  platelegs_abyssal: {path: 'armor', file: 'platelegs_abyssal.png'},
  shield_abyssal: {path: 'armor', file: 'shield_abyssal.png'},
  boots_abyssal: {path: 'armor', file: 'boots_abyssal.png'},
  gloves_abyssal: {path: 'armor', file: 'gloves_abyssal.png'},
  
  short_bow: {path: 'weapons', file: 'bow_short.png'},
  birch_bow: {path: 'weapons', file: 'bow_birch.png'},
  aspen_bow: {path: 'weapons', file: 'bow_aspen.png'},
  redwood_bow: {path: 'weapons', file: 'bow_redwood.png'},
  ebony_bow: {path: 'weapons', file: 'bow_ebony.png'},
  elder_bow: {path: 'weapons', file: 'bow_elder.png'},
  frozen_bow: {path: 'weapons', file: 'bow_frozen.png'},
  volcanic_crossbow: {path: 'weapons', file: 'crossbow_volcanic.png'},
  volcanic_wand: {path: 'weapons', file: 'volcanic_wand.png'},
  volcanic_whip: {path: 'weapons', file: 'volcanic_whip.png'},
  apprentice_staff: {path: 'weapons', file: 'staff_apprentice.png'},
  adept_staff: {path: 'weapons', file: 'staff_adept.png'},
  mage_staff: {path: 'weapons', file: 'staff_mage.png'},
  sorcerer_staff: {path: 'weapons', file: 'staff_sorcerer.png'},
  warlock_staff: {path: 'weapons', file: 'staff_warlock.png'},
  archmage_staff: {path: 'weapons', file: 'staff_archmage.png'},
  frostweave_staff: {path: 'weapons', file: 'staff_frostweave.png'},
  apprentice_wand: {path: 'weapons', file: 'wand_apprentice.png'},
  adept_wand: {path: 'weapons', file: 'wand_adept.png'},
  mage_wand: {path: 'weapons', file: 'wand_mage.png'},
  sorcerer_wand: {path: 'weapons', file: 'wand_sorcerer.png'},
  warlock_wand: {path: 'weapons', file: 'wand_warlock.png'},
  archmage_wand: {path: 'weapons', file: 'wand_archmage.png'},
  frostweave_wand: {path: 'weapons', file: 'wand_frostweave.png'},
  spark: {path: 'weapons', file: 'spell_spark.png'},
  fire_bolt: {path: 'weapons', file: 'spell_fire_bolt.png'},
  ice_shard: {path: 'weapons', file: 'spell_ice_shard.png'},
  lightning_strike: {path: 'weapons', file: 'spell_lightning_strike.png'},
  flame_wave: {path: 'weapons', file: 'spell_flame_wave.png'},
  frost_nova: {path: 'weapons', file: 'spell_frost_nova.png'},
  chain_lightning: {path: 'weapons', file: 'spell_chain_lightning.png'},
  inferno: {path: 'weapons', file: 'spell_inferno.png'},
  blizzard: {path: 'weapons', file: 'spell_blizzard.png'},
  thunder_storm: {path: 'weapons', file: 'spell_thunder_storm.png'},
  spark_rune: {path: 'weapons', file: 'rune_spark.png'},
  fire_rune: {path: 'weapons', file: 'rune_fire.png'},
  ice_rune: {path: 'weapons', file: 'rune_ice.png'},
  storm_rune: {path: 'weapons', file: 'rune_storm.png'},
  flame_rune: {path: 'weapons', file: 'rune_flame.png'},
  frost_rune: {path: 'weapons', file: 'rune_frost.png'},
  rune_frost_covenant: {path: 'weapons', file: 'rune_frost_covenant.png'},
  wraith_rune: {path: 'weapons', file: 'wraithrune.png'},
  chain_rune: {path: 'weapons', file: 'rune_chain.png'},
  inferno_rune: {path: 'weapons', file: 'rune_inferno.png'},
  blizzard_rune: {path: 'weapons', file: 'rune_blizzard.png'},
  thunder_rune: {path: 'weapons', file: 'rune_thunder.png'},
  meteor: {path: 'weapons', file: 'spell_meteor.png'},
  glacial_spike: {path: 'weapons', file: 'spell_glacial_spike.png'},
  arc_surge: {path: 'weapons', file: 'spell_arc_surge.png'},
  pyroclasm: {path: 'weapons', file: 'spell_pyroclasm.png'},
  frozen_orb: {path: 'weapons', file: 'spell_frozen_orb.png'},
  plasma_bolt: {path: 'weapons', file: 'spell_plasma_bolt.png'},
  flame_tempest: {path: 'weapons', file: 'spell_flame_tempest.png'},
  absolute_zero: {path: 'weapons', file: 'spell_absolute_zero.png'},
  voltaic_barrage: {path: 'weapons', file: 'spell_voltaic_barrage.png'},
  dragon_fire: {path: 'weapons', file: 'spell_dragon_fire.png'},
  glacial_fury: {path: 'weapons', file: 'spell_glacial_fury.png'},
  void_bolt: {path: 'weapons', file: 'spell_void_bolt.png'},
  cataclysm: {path: 'weapons', file: 'spell_cataclysm.png'},
  celestial_storm: {path: 'weapons', file: 'spell_celestial_storm.png'},
  armageddon: {path: 'weapons', file: 'spell_armageddon.png'},
  oblivion: {path: 'weapons', file: 'spell_oblivion.png'},
  tidal_surge: {path: 'weapons', file: 'spell_tidal_surge.png'},
  abyssal_wave: {path: 'weapons', file: 'spell_abyssal_wave.png'},
  soul_rend: {path: 'weapons', file: 'spell_soul_rend.png'},
  depth_collapse: {path: 'weapons', file: 'spell_depth_collapse.png'},
  abyssal_annihilation: {path: 'weapons', file: 'spell_abyssal_annihilation.png'},
  
  copper_arrows: {path: 'weapons', file: 'arrows_copper.png'},
  iron_arrows: {path: 'weapons', file: 'arrows_iron.png'},
  steel_arrows: {path: 'weapons', file: 'arrows_steel.png'},
  cobalt_arrows: {path: 'weapons', file: 'arrows_cobalt.png'},
  titanium_arrows: {path: 'weapons', file: 'arrows_titanium.png'},
  mythril_arrows: {path: 'weapons', file: 'arrows_mythril.png'},
  frost_arrows: {path: 'weapons', file: 'arrows_frost.png'},
  tidalscale_crossbow: {path: 'weapons', file: 'crossbow_tidalscale.png'},
  abyssal_arrows: {path: 'weapons', file: 'arrows_abyssal.png'},
  abyssal_helm: {path: 'armor', file: 'helm_abyssal.png'},
  abyssal_plate: {path: 'armor', file: 'plate_abyssal.png'},
  abyssal_legs: {path: 'armor', file: 'legs_abyssal.png'},
  abyssal_boots: {path: 'armor', file: 'boots_abyssal.png'},
  abyssal_gloves: {path: 'armor', file: 'gloves_abyssal.png'},
  abyssal_shield: {path: 'armor', file: 'shield_abyssal.png'},
  tidalscale_hat: {path: 'armor', file: 'hat_tidalscale.png'},
  tidalscale_tunic: {path: 'armor', file: 'tunic_tidalscale.png'},
  tidalscale_pants: {path: 'armor', file: 'pants_tidalscale.png'},
  tidalscale_boots: {path: 'armor', file: 'boots_tidalscale.png'},
  tidalscale_gloves: {path: 'armor', file: 'gloves_tidalscale.png'},
  
  leather_hat: {path: 'armor', file: 'leather_hat.png'},
  leather_tunic: {path: 'armor', file: 'leather_tunic.png'},
  leather_pants: {path: 'armor', file: 'leather_pants.png'},
  leather_boots: {path: 'armor', file: 'leather_boots.png'},
  leather_gloves: {path: 'armor', file: 'leather_gloves.png'},
  
  reinforced_hat: {path: 'armor', file: 'reinforced_hat.png'},
  reinforced_tunic: {path: 'armor', file: 'reinforced_tunic.png'},
  reinforced_pants: {path: 'armor', file: 'reinforced_pants.png'},
  reinforced_boots: {path: 'armor', file: 'reinforced_boots.png'},
  reinforced_gloves: {path: 'armor', file: 'reinforced_gloves.png'},
  
  green_dragon_hat: {path: 'armor', file: 'green_dragon_hat.png'},
  green_dragon_tunic: {path: 'armor', file: 'green_dragon_tunic.png'},
  green_dragon_pants: {path: 'armor', file: 'green_dragon_pants.png'},
  green_dragon_boots: {path: 'armor', file: 'green_dragon_boots.png'},
  green_dragon_gloves: {path: 'armor', file: 'green_dragon_gloves.png'},
  
  blue_dragon_hat: {path: 'armor', file: 'blue_dragon_hat.png'},
  blue_dragon_tunic: {path: 'armor', file: 'blue_dragon_tunic.png'},
  blue_dragon_pants: {path: 'armor', file: 'blue_dragon_pants.png'},
  blue_dragon_boots: {path: 'armor', file: 'blue_dragon_boots.png'},
  blue_dragon_gloves: {path: 'armor', file: 'blue_dragon_gloves.png'},
  
  red_dragon_hat: {path: 'armor', file: 'red_dragon_hat.png'},
  red_dragon_tunic: {path: 'armor', file: 'red_dragon_tunic.png'},
  red_dragon_pants: {path: 'armor', file: 'red_dragon_pants.png'},
  red_dragon_boots: {path: 'armor', file: 'red_dragon_boots.png'},
  red_dragon_gloves: {path: 'armor', file: 'red_dragon_gloves.png'},
  
  black_dragon_hat: {path: 'armor', file: 'black_dragon_hat.png'},
  black_dragon_tunic: {path: 'armor', file: 'black_dragon_tunic.png'},
  black_dragon_pants: {path: 'armor', file: 'black_dragon_pants.png'},
  black_dragon_boots: {path: 'armor', file: 'black_dragon_boots.png'},
  black_dragon_gloves: {path: 'armor', file: 'black_dragon_gloves.png'},
  
  frost_dragon_hat: {path: 'armor', file: 'frost_dragon_hat.png'},
  frost_dragon_tunic: {path: 'armor', file: 'frost_dragon_tunic.png'},
  frost_dragon_pants: {path: 'armor', file: 'frost_dragon_pants.png'},
  frost_dragon_boots: {path: 'armor', file: 'frost_dragon_boots.png'},
  frost_dragon_gloves: {path: 'armor', file: 'frost_dragon_gloves.png'},
  apprentice_tome: {path: 'armor', file: 'tome_apprentice.png'},
  apprentice_hood: {path: 'armor', file: 'hood_apprentice.png'},
  apprentice_robe: {path: 'armor', file: 'robe_apprentice.png'},
  apprentice_pants: {path: 'armor', file: 'pants_apprentice.png'},
  apprentice_boots: {path: 'armor', file: 'boots_apprentice.png'},
  apprentice_gloves: {path: 'armor', file: 'gloves_apprentice.png'},
  apprentice_cape: {path: 'armor', file: 'cape_apprentice.png'},
  adept_tome: {path: 'armor', file: 'tome_adept.png'},
  adept_hood: {path: 'armor', file: 'hood_adept.png'},
  adept_robe: {path: 'armor', file: 'robe_adept.png'},
  adept_pants: {path: 'armor', file: 'pants_adept.png'},
  adept_boots: {path: 'armor', file: 'boots_adept.png'},
  adept_gloves: {path: 'armor', file: 'gloves_adept.png'},
  adept_cape: {path: 'armor', file: 'cape_adept.png'},
  mage_tome: {path: 'armor', file: 'tome_mage.png'},
  mage_hood: {path: 'armor', file: 'hood_mage.png'},
  mage_robe: {path: 'armor', file: 'robe_mage.png'},
  mage_pants: {path: 'armor', file: 'pants_mage.png'},
  mage_boots: {path: 'armor', file: 'boots_mage.png'},
  mage_gloves: {path: 'armor', file: 'gloves_mage.png'},
  mage_cape: {path: 'armor', file: 'cape_mage.png'},
  sorcerer_tome: {path: 'armor', file: 'tome_sorcerer.png'},
  sorcerer_hood: {path: 'armor', file: 'hood_sorcerer.png'},
  sorcerer_robe: {path: 'armor', file: 'robe_sorcerer.png'},
  sorcerer_pants: {path: 'armor', file: 'pants_sorcerer.png'},
  sorcerer_boots: {path: 'armor', file: 'boots_sorcerer.png'},
  sorcerer_gloves: {path: 'armor', file: 'gloves_sorcerer.png'},
  sorcerer_cape: {path: 'armor', file: 'cape_sorcerer.png'},
  warlock_tome: {path: 'armor', file: 'tome_warlock.png'},
  warlock_hood: {path: 'armor', file: 'hood_warlock.png'},
  warlock_robe: {path: 'armor', file: 'robe_warlock.png'},
  warlock_pants: {path: 'armor', file: 'pants_warlock.png'},
  warlock_boots: {path: 'armor', file: 'boots_warlock.png'},
  warlock_gloves: {path: 'armor', file: 'gloves_warlock.png'},
  warlock_cape: {path: 'armor', file: 'cape_warlock.png'},
  archmage_tome: {path: 'armor', file: 'tome_archmage.png'},
  archmage_hood: {path: 'armor', file: 'hood_archmage.png'},
  archmage_robe: {path: 'armor', file: 'robe_archmage.png'},
  archmage_pants: {path: 'armor', file: 'pants_archmage.png'},
  archmage_boots: {path: 'armor', file: 'boots_archmage.png'},
  archmage_gloves: {path: 'armor', file: 'gloves_archmage.png'},
  archmage_cape: {path: 'armor', file: 'cape_archmage.png'},
  
  frostweave_tome: {path: 'armor', file: 'tome_frostweave.png'},
  frostweave_hood: {path: 'armor', file: 'hood_frostweave.png'},
  frostweave_robe: {path: 'armor', file: 'robe_frostweave.png'},
  frostweave_pants: {path: 'armor', file: 'pants_frostweave.png'},
  frostweave_boots: {path: 'armor', file: 'boots_frostweave.png'},
  frostweave_gloves: {path: 'armor', file: 'gloves_frostweave.png'},
  frostweave_cape: {path: 'armor', file: 'cape_frostweave.png'},
  abyssweave_staff: {path: 'weapons', file: 'staff_abyssweave.png'},
  abyssweave_wand: {path: 'weapons', file: 'wand_abyssweave.png'},
  abyssweave_tome: {path: 'armor', file: 'tome_abyssweave.png'},
  abyssweave_hood: {path: 'armor', file: 'hood_abyssweave.png'},
  abyssweave_robe: {path: 'armor', file: 'robe_abyssweave.png'},
  abyssweave_pants: {path: 'armor', file: 'pants_abyssweave.png'},
  abyssweave_boots: {path: 'armor', file: 'boots_abyssweave.png'},
  abyssweave_gloves: {path: 'armor', file: 'gloves_abyssweave.png'},
  abyssal_ring: {path: 'armor', file: 'abyssal_ring.png'},
  abyssal_amulet: {path: 'armor', file: 'abyssal_amulet.png'},
  abyssal_cape: {path: 'armor', file: 'cape_abyssal.png'},
  tidalscale_ring: {path: 'armor', file: 'tidalscale_ring.png'},
  tidalscale_amulet: {path: 'armor', file: 'tidalscale_amulet.png'},
  tidalscale_cape: {path: 'armor', file: 'cape_tidalscale.png'},
  abyssweave_ring: {path: 'armor', file: 'abyssweave_ring.png'},
  abyssweave_amulet: {path: 'armor', file: 'abyssweave_amulet.png'},
  abyssweave_cape: {path: 'armor', file: 'cape_abyssweave.png'},
  abyssal_crown: {path: 'armor', file: 'abyssal_crown.png'},

  na_boots: {path: 'armor', file: 'na_boots.png'},
  na_gloves: {path: 'armor', file: 'na_gloves.png'},
  
  crown: {path: 'icons', file: 'crown.png'},
  
  chocolate_bear: {path: 'pets', file: 'chocolate_bear.png'},
  chocolate_turtle: {path: 'pets', file: 'chocolate_turtle.png'},
  chocolate_rabbit: {path: 'pets', file: 'chocolate_rabbit.png'},
  chocolate_horse: {path: 'pets', file: 'chocolate_horse.png'},
  bear: {path: 'pets', file: 'bear.png'},
  turtle: {path: 'pets', file: 'turtle.png'},
  bearpremium: {path: 'pets', file: 'bearpremium.png'},
  turtlepremium: {path: 'pets', file: 'turtlepremium.png'},
  rabbit: {path: 'pets', file: 'rabbit.png'},
  horse: {path: 'pets', file: 'horse.png'},
  bunny: {path: 'pets', file: 'bunny.png'},
  chick: {path: 'pets', file: 'chick.png'},
  duckling: {path: 'pets', file: 'duckling.png'},
  lamb: {path: 'pets', file: 'lamb.png'},
  black_white_horse: {path: 'pets', file: 'black_white_horse.png'},
  orange_rabbit: {path: 'pets', file: 'orange_rabbit.png'},
  brown_bunny: {path: 'pets', file: 'brown_bunny.png'},
  green_chick: {path: 'pets', file: 'green_chick.png'},
  blue_duckling: {path: 'pets', file: 'blue_duckling.png'},
  brown_lamb: {path: 'pets', file: 'brown_lamb.png'},
  goblin_chieftain_pet: {path: 'pets', file: 'goblin_chieftain_pet.png'},
  moss_giant_pet: {path: 'pets', file: 'moss_giant_pet.png'},
  lich_king_pet: {path: 'pets', file: 'lich_king_pet.png'},
  void_spawn_pet: {path: 'pets', file: 'void_spawn_pet.png'},
  infernal_lord_pet: {path: 'pets', file: 'infernal_lord_pet.png'},
  frozen_overlord_pet: {path: 'pets', file: 'frozen_overlord_pet.png'},
  drowned_colossus_pet: {path: 'pets', file: 'drowned_colossus_pet.png'},
  relic_wraith_pet: {path: 'pets', file: 'relic_wraith_pet.png'},
  
  rank_e:  {path: 'ranks', file: 'e.png'},
  rank_d:  {path: 'ranks', file: 'd.png'},
  rank_c:  {path: 'ranks', file: 'c.png'},
  rank_b:  {path: 'ranks', file: 'b.png'},
  rank_a:  {path: 'ranks', file: 'a.png'},
  rank_s:  {path: 'ranks', file: 's.png'},
  rank_ss: {path: 'ranks', file: 'ss.png'},
  
  goblin_chieftain_pet_1:  {path: 'pets', file: 'goblin_chieftain_pet_1.png'},
  moss_giant_pet_1:        {path: 'pets', file: 'moss_giant_pet_1.png'},
  lich_king_pet_1:         {path: 'pets', file: 'lich_king_pet_1.png'},
  void_spawn_pet_1:        {path: 'pets', file: 'void_spawn_pet_1.png'},
  infernal_lord_pet_1:     {path: 'pets', file: 'infernal_lord_pet_1.png'},
  frozen_overlord_pet_1:   {path: 'pets', file: 'frozen_overlord_pet_1.png'},
  drowned_colossus_pet_1:  {path: 'pets', file: 'drowned_colossus_pet_1.png'},
  relic_wraith_pet_1:      {path: 'pets', file: 'relic_wraith_pet_1.png'},
  halloween_candy: {path: 'misc', file: 'halloweencandy.png'},
  haunted_portal: {path: 'misc', file: 'haunted_portal.png'},
  candy_apple: {path: 'misc', file: 'caramelapple.png'},
  fx_candy: {path: 'misc', file: 'candyburst.png'},
  fx_ghost: {path: 'misc', file: 'ghostwisps.png'},
  fx_cauldron: {path: 'misc', file: 'cauldronsplash.png'},
  fx_gold_candy: {path: 'misc', file: 'goldcandy.png'},
  fx_frost_candy: {path: 'misc', file: 'frostcandy.png'},
  fx_gold_ghost: {path: 'misc', file: 'goldspirits.png'},
  fx_emerald_ghost: {path: 'misc', file: 'emeraldspirits.png'},
  fx_gold_cauldron: {path: 'misc', file: 'goldbrew.png'},
  fx_void_cauldron: {path: 'misc', file: 'voidbrew.png'},
  pumpkin_pie: {path: 'misc', file: 'pumpkinpie.png'},
  ghost_cake: {path: 'misc', file: 'ghostcake.png'},
  black_cat: {path: 'pets', file: 'black_cat.png'},
  pumpkin_slime: {path: 'pets', file: 'pumpkin_slime.png'},
  snow_cat: {path: 'pets', file: 'snow_cat.png'},
  ember_cat: {path: 'pets', file: 'ember_cat.png'},
  frost_slime: {path: 'pets', file: 'frost_slime.png'},
  royal_slime: {path: 'pets', file: 'royal_slime.png'},
  golden_polar_bear: {path: 'pets', file: 'golden_polar_bear.png'},
  aurora_polar_bear: {path: 'pets', file: 'aurora_polar_bear.png'},
  ghost_pet: {path: 'pets', file: 'ghost.png'},
  candy_gather: {path: 'misc', file: 'candy_gathering.png'},
  candy_process: {path: 'misc', file: 'candy_processing.png'},
  candy_dmg: {path: 'misc', file: 'candy_combat.png'},
  candy_xp: {path: 'misc', file: 'candy_xp.png'},
  
  christmas_gift: {path: 'misc', file: 'christmasgifts.png'},
  candy_cane: {path: 'misc', file: 'candycane.png'},
  gingerbread: {path: 'misc', file: 'gingerbread.png'},
  hot_cocoa: {path: 'misc', file: 'hotcocoa.png'},
  xmas_chocolate: {path: 'misc', file: 'christmaschocolate.png'},
  sugar_cookies: {path: 'misc', file: 'sugarcookies.png'},
  yule_log: {path: 'misc', file: 'yulelog.png'},
  roast_turkey: {path: 'misc', file: 'roastturkey.png'},
  fx_snowburst: {path: 'misc', file: 'snowburst.png'},
  fx_ornaments: {path: 'misc', file: 'ornaments.png'},
  fx_giftpop: {path: 'misc', file: 'giftpop.png'},
  snowflake: {path: 'misc', file: 'snowflakes.png'},
  snow_globe: {path: 'misc', file: 'snowglobe.png'},
  xmas_coal: {path: 'misc', file: 'christmascoal.png'},   
  fx_coal: {path: 'misc', file: 'coalburst.png'},
  
  xmas1_weapon: {path: 'xmas', file: 'xmas1_weapon.png'}, xmas1_bow: {path: 'xmas', file: 'xmas1_bow.png'}, xmas1_staff: {path: 'xmas', file: 'xmas1_staff.png'}, xmas1_hat: {path: 'xmas', file: 'xmas1_hat.png'}, xmas1_coat: {path: 'xmas', file: 'xmas1_coat.png'}, xmas1_mittens: {path: 'xmas', file: 'xmas1_mittens.png'}, xmas1_boots: {path: 'xmas', file: 'xmas1_boots.png'},
  xmas2_weapon: {path: 'xmas', file: 'xmas2_weapon.png'}, xmas2_bow: {path: 'xmas', file: 'xmas2_bow.png'}, xmas2_staff: {path: 'xmas', file: 'xmas2_staff.png'}, xmas2_hat: {path: 'xmas', file: 'xmas2_hat.png'}, xmas2_coat: {path: 'xmas', file: 'xmas2_coat.png'}, xmas2_mittens: {path: 'xmas', file: 'xmas2_mittens.png'}, xmas2_boots: {path: 'xmas', file: 'xmas2_boots.png'},
  xmas3_weapon: {path: 'xmas', file: 'xmas3_weapon.png'}, xmas3_bow: {path: 'xmas', file: 'xmas3_bow.png'}, xmas3_staff: {path: 'xmas', file: 'xmas3_staff.png'}, xmas3_hat: {path: 'xmas', file: 'xmas3_hat.png'}, xmas3_coat: {path: 'xmas', file: 'xmas3_coat.png'}, xmas3_mittens: {path: 'xmas', file: 'xmas3_mittens.png'}, xmas3_boots: {path: 'xmas', file: 'xmas3_boots.png'},
  
  xmas_chicken: {path: 'monsters', file: 'winter/chicken.png'},
  xmas_goblin: {path: 'monsters', file: 'winter/goblin.png'},
  xmas_skeleton: {path: 'monsters', file: 'winter/skeleton.png'},
  xmas_troll: {path: 'monsters', file: 'winter/troll.png'},
  xmas_frostwolf: {path: 'monsters', file: 'winter/frostwolf.png'},
  xmas_iceelemental: {path: 'monsters', file: 'winter/iceelemental.png'},
  xmas_glacialgolem: {path: 'monsters', file: 'winter/glacialgolem.png'},
  xmas_frostgiant: {path: 'monsters', file: 'winter/frostgiant.png'},
  xmas_frozenyeti: {path: 'monsters', file: 'winter/frozenyeti.png'},
  xmas_frozenoverlord: {path: 'monsters', file: 'winter/frozenoverlord.png'},
  
  miningpet:      {path: 'pets', file: 'miningpet.png'},
  woodcuttingpet: {path: 'pets', file: 'woodcuttingpet.png'},
  fishingpet:     {path: 'pets', file: 'fishingpet.png'},
  smithingpet:    {path: 'pets', file: 'smithingpet.png'},
  craftingpet:    {path: 'pets', file: 'craftingpet.png'},
  cookingpet:     {path: 'pets', file: 'cookingpet.png'},
  alchemypet:     {path: 'pets', file: 'alchemypet.png'},
  arcaneartspet:  {path: 'pets', file: 'arcaneartspet.png'},
  divinitypet:    {path: 'pets', file: 'divinitypet.png'},
  divinitypet_gold: {path: 'pets', file: 'divinitypet_gold.png'},   
  thievingpet:    {path: 'pets', file: 'thievingpet.png'},
  
  bonedog:        {path: 'pets', file: 'bonedog.png'},
  nibbles:        {path: 'pets', file: 'nibbles.png'},
  
  penguin: {path: 'pets', file: 'penguin.png'}, snowman: {path: 'pets', file: 'snowman.png'}, elf: {path: 'pets', file: 'elf.png'},
  polar_bear: {path: 'pets', file: 'polarbear.png'}, reindeer: {path: 'pets', file: 'reindeer.png'},
  ice_polar_bear: {path: 'pets', file: 'icepolarbear.png'}, ice_reindeer: {path: 'pets', file: 'icereindeer.png'},   
};
const SVG = {
  
  google: `<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6.5 19a4.5 4.5 0 0 1-.42-8.98 6 6 0 0 1 11.84 0A4.5 4.5 0 0 1 17.5 19h-11z"/><path d="M12 13v4m0 0l-2-2m2 2l2-2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
  wraith_essence: `<svg viewBox="0 0 24 24"><path d="M12 2.5c-1.2 2-2.8 2.6-2.8 4.6h5.6c0-2-1.6-2.6-2.8-4.6z" fill="#5eead4" opacity="0.55"/><circle cx="12" cy="13.5" r="6.8" fill="#134e4a"/><circle cx="12" cy="13.5" r="5.4" fill="#0d9488"/><circle cx="12" cy="13.5" r="3.6" fill="#2dd4bf"/><circle cx="10.6" cy="12" r="1.5" fill="#ccfbf1" opacity="0.9"/><path d="M6.2 17.5c.9 2.2 3 3.6 5.8 3.6s4.9-1.4 5.8-3.6c-1.1 1-2.3.2-3.2 1-.8.7-1.7.8-2.6.1-1-.8-2.1.1-3-.4-.9-.5-2 .1-2.8-.7z" fill="#134e4a" opacity="0.85"/></svg>`,

  
  gold: `<svg viewBox="0 0 16 16"><rect x="4" y="4" width="8" height="8" fill="#FFD700"/><rect x="6" y="6" width="4" height="4" fill="#FFF8DC"/></svg>`,
  heart: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#3a0610" d="M3 2h3v1H3zM10 2h3v1H10zM2 3h1v1H2zM6 3h1v1H6zM9 3h1v1H9zM13 3h1v1H13zM1 4h1v1H1zM7 4h3v1H7zM14 4h1v1H14zM1 5h1v1H1zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM2 8h1v1H2zM13 8h1v1H13zM3 9h1v1H3zM12 9h1v1H12zM4 10h1v1H4zM11 10h1v1H11zM5 11h1v1H5zM10 11h1v1H10zM6 12h1v1H6zM9 12h1v1H9zM7 13h2v1H7z"/><path fill="#e11d48" d="M3 3h3v1H3zM10 3h3v1H10zM2 4h1v1H2zM5 4h2v1H5zM10 4h4v1H10zM2 5h1v1H2zM4 5h10v1H4zM2 6h11v1H2zM2 7h11v1H2zM3 8h9v1H3zM4 9h7v1H4zM5 10h5v1H5zM6 11h3v1H6zM7 12h2v1H7z"/><path fill="#fda4af" d="M3 4h2v1H3zM3 5h1v1H3z"/><path fill="#9f1239" d="M13 6h1v1H13zM13 7h1v1H13zM12 8h1v1H12zM11 9h1v1H11zM10 10h1v1H10zM9 11h1v1H9z"/></svg>`,
  skull: `<svg viewBox="0 0 16 16"><rect x="4" y="3" width="8" height="7" fill="#F5F5DC"/><rect x="5" y="4" width="2" height="3" fill="#1a1a1a"/><rect x="9" y="4" width="2" height="3" fill="#1a1a1a"/><rect x="5" y="10" width="6" height="3" fill="#F5F5DC"/></svg>`,

  
  pack_steel: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#10141a" d="M12 1h2v1H12zM11 2h1v1H11zM14 2h1v1H14zM10 3h1v1H10zM14 3h1v1H14zM9 4h1v1H9zM13 4h1v1H13zM8 5h1v1H8zM12 5h1v1H12zM7 6h1v1H7zM11 6h1v1H11zM3 7h1v1H3zM6 7h1v1H6zM10 7h1v1H10zM2 8h1v1H2zM4 8h2v1H4zM9 8h1v1H9zM2 9h1v1H2zM8 9h1v1H8zM3 10h1v1H3zM7 10h1v1H7zM3 11h1v1H3zM7 11h1v1H7zM2 12h1v1H2zM4 12h2v1H4zM8 12h1v1H8zM2 13h1v1H2zM4 13h1v1H4zM6 13h2v1H6zM3 14h1v1H3z"/><path fill="#e8f0f8" d="M12 2h1v1H12zM11 3h1v1H11zM10 4h1v1H10zM9 5h2v1H9zM8 6h1v1H8zM7 7h1v1H7zM6 8h1v1H6zM5 9h1v1H5z"/><path fill="#8696a6" d="M13 2h1v1H13zM12 3h2v1H12zM11 4h2v1H11zM11 5h1v1H11zM9 6h2v1H9zM8 7h2v1H8zM7 8h2v1H7zM6 9h2v1H6zM6 10h1v1H6z"/><path fill="#d4a024" d="M3 8h1v1H3zM3 9h2v1H3zM4 10h2v1H4zM5 11h2v1H5zM6 12h2v1H6zM3 13h1v1H3z"/><path fill="#6a4424" d="M4 11h1v1H4zM3 12h1v1H3z"/></svg>`,
  pack_cobalt: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1030" d="M2 1h2v1H2zM12 1h2v1H12zM1 2h1v1H1zM4 2h1v1H4zM11 2h1v1H11zM14 2h1v1H14zM1 3h1v1H1zM5 3h1v1H5zM10 3h1v1H10zM14 3h1v1H14zM2 4h1v1H2zM6 4h1v1H6zM9 4h1v1H9zM13 4h1v1H13zM3 5h1v1H3zM7 5h2v1H7zM12 5h1v1H12zM4 6h1v1H4zM11 6h1v1H11zM5 7h1v1H5zM10 7h1v1H10zM3 8h1v1H3zM5 8h1v1H5zM10 8h1v1H10zM12 8h1v1H12zM2 9h1v1H2zM4 9h1v1H4zM11 9h1v1H11zM13 9h1v1H13zM3 10h1v1H3zM7 10h2v1H7zM12 10h1v1H12zM3 11h1v1H3zM6 11h1v1H6zM9 11h1v1H9zM12 11h1v1H12zM2 12h1v1H2zM4 12h2v1H4zM7 12h2v1H7zM10 12h2v1H10zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM6 13h1v1H6zM9 13h1v1H9zM12 13h1v1H12zM14 13h1v1H14zM3 14h1v1H3zM13 14h1v1H13z"/><path fill="#2c5bd0" d="M2 2h1v1H2zM13 2h1v1H13zM2 3h2v1H2zM12 3h2v1H12zM3 4h2v1H3zM11 4h2v1H11zM4 5h2v1H4zM10 5h2v1H10zM5 6h2v1H5zM9 6h2v1H9zM6 7h2v1H6zM9 7h1v1H9zM7 8h2v1H7zM6 9h4v1H6zM5 10h2v1H5zM9 10h2v1H9z"/><path fill="#b4d0ff" d="M3 2h1v1H3zM12 2h1v1H12zM4 3h1v1H4zM11 3h1v1H11zM5 4h1v1H5zM10 4h1v1H10zM6 5h1v1H6zM9 5h1v1H9zM7 6h2v1H7zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM5 9h1v1H5zM10 9h1v1H10z"/><path fill="#d4a024" d="M3 9h1v1H3zM12 9h1v1H12zM4 10h1v1H4zM11 10h1v1H11zM5 11h1v1H5zM10 11h1v1H10zM6 12h1v1H6zM9 12h1v1H9zM3 13h1v1H3zM13 13h1v1H13z"/><path fill="#6a4424" d="M4 11h1v1H4zM11 11h1v1H11zM3 12h1v1H3zM12 12h1v1H12z"/></svg>`,
  pack_titanium: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#101413" d="M4 1h8v1H4zM2 2h2v1H2zM12 2h2v1H12zM1 3h1v1H1zM3 3h1v1H3zM12 3h1v1H12zM14 3h1v1H14zM0 4h1v1H0zM2 4h2v1H2zM12 4h2v1H12zM15 4h1v1H15zM0 5h1v1H0zM2 5h2v1H2zM12 5h2v1H12zM15 5h1v1H15zM1 6h1v1H1zM14 6h1v1H14zM2 7h3v1H2zM11 7h3v1H11zM5 8h1v1H5zM10 8h1v1H10zM6 9h1v1H6zM9 9h1v1H9zM6 10h1v1H6zM9 10h1v1H9zM4 11h3v1H4zM9 11h3v1H9zM3 12h1v1H3zM12 12h1v1H12zM3 13h1v1H3zM12 13h1v1H12zM4 14h8v1H4z"/><path fill="#f0fff6" d="M4 2h2v1H4zM4 3h1v1H4zM4 4h1v1H4zM4 5h2v1H4zM4 6h2v1H4zM5 7h1v1H5z"/><path fill="#c4dccf" d="M6 2h4v1H6zM6 3h4v1H6zM6 4h4v1H6zM6 5h4v1H6zM6 6h4v1H6zM6 7h4v1H6zM6 8h4v1H6zM7 9h1v1H7zM7 10h1v1H7zM7 11h1v1H7zM4 12h3v1H4z"/><path fill="#8ea89a" d="M10 2h2v1H10zM2 3h1v1H2zM10 3h2v1H10zM13 3h1v1H13zM1 4h1v1H1zM10 4h2v1H10zM14 4h1v1H14zM1 5h1v1H1zM10 5h2v1H10zM14 5h1v1H14zM2 6h2v1H2zM10 6h4v1H10zM10 7h1v1H10zM8 9h1v1H8zM8 10h1v1H8zM8 11h1v1H8zM7 12h5v1H7z"/><path fill="#ffffff" d="M5 3h1v1H5zM5 4h1v1H5z"/><path fill="#5f7268" d="M4 13h8v1H4z"/></svg>`,
  pack_mythril: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1c0a28" d="M8 2h1v1H8zM7 3h1v1H7zM9 3h1v1H9zM2 4h1v1H2zM7 4h2v1H7zM14 4h1v1H14zM1 5h1v1H1zM3 5h1v1H3zM6 5h1v1H6zM9 5h1v1H9zM13 5h1v1H13zM15 5h1v1H15zM2 6h1v1H2zM5 6h1v1H5zM10 6h1v1H10zM13 6h2v1H13zM1 7h1v1H1zM3 7h1v1H3zM5 7h1v1H5zM10 7h1v1H10zM12 7h1v1H12zM14 7h1v1H14zM1 8h1v1H1zM4 8h1v1H4zM11 8h1v1H11zM14 8h1v1H14zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM13 12h1v1H13zM3 13h10v1H3z"/><path fill="#7dd3fc" d="M8 3h1v1H8zM5 11h1v1H5zM11 11h1v1H11z"/><path fill="#fbbf24" d="M2 5h1v1H2zM14 5h1v1H14zM8 11h1v1H8z"/><path fill="#c690ec" d="M7 5h2v1H7zM6 6h4v1H6zM6 7h4v1H6zM6 8h5v1H6zM6 9h5v1H6zM6 10h5v1H6z"/><path fill="#f2d4ff" d="M2 7h1v1H2zM2 8h2v1H2zM5 8h1v1H5zM3 9h3v1H3zM3 10h3v1H3z"/><path fill="#a060d0" d="M13 7h1v1H13zM12 8h2v1H12zM11 9h2v1H11zM11 10h2v1H11z"/><path fill="#7c3caa" d="M3 11h2v1H3zM6 11h2v1H6zM9 11h2v1H9zM12 11h1v1H12zM3 12h10v1H3z"/></svg>`,
  pack_frost: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1e2e" d="M4 1h3v1H4zM9 1h3v1H9zM3 2h1v1H3zM7 2h2v1H7zM12 2h1v1H12zM3 3h1v1H3zM7 3h2v1H7zM12 3h1v1H12zM3 4h1v1H3zM7 4h2v1H7zM12 4h1v1H12zM2 5h1v1H2zM4 5h2v1H4zM7 5h2v1H7zM10 5h2v1H10zM13 5h1v1H13zM1 6h1v1H1zM3 6h3v1H3zM10 6h3v1H10zM14 6h1v1H14zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM1 9h1v1H1zM3 9h3v1H3zM10 9h3v1H10zM14 9h1v1H14zM2 10h1v1H2zM4 10h2v1H4zM7 10h2v1H7zM10 10h2v1H10zM13 10h1v1H13zM3 11h1v1H3zM7 11h2v1H7zM12 11h1v1H12zM3 12h1v1H3zM7 12h2v1H7zM12 12h1v1H12zM3 13h1v1H3zM7 13h2v1H7zM12 13h1v1H12zM4 14h3v1H4zM9 14h3v1H9z"/><path fill="#9fd8f0" d="M4 2h2v1H4zM10 2h2v1H10zM6 4h1v1H6zM9 4h1v1H9zM6 5h1v1H6zM9 5h1v1H9zM6 6h4v1H6zM1 7h2v1H1zM4 7h3v1H4zM9 7h3v1H9zM13 7h2v1H13zM1 8h2v1H1zM4 8h3v1H4zM9 8h3v1H9zM13 8h2v1H13zM6 9h4v1H6zM6 10h1v1H6zM9 10h1v1H9zM6 11h1v1H6zM9 11h1v1H9zM4 13h2v1H4zM10 13h2v1H10z"/><path fill="#e6f6ff" d="M6 2h1v1H6zM9 2h1v1H9zM4 3h3v1H4zM9 3h3v1H9zM4 4h2v1H4zM10 4h2v1H10zM2 6h1v1H2zM13 6h1v1H13zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM2 9h1v1H2zM13 9h1v1H13zM4 11h2v1H4zM10 11h2v1H10zM4 12h3v1H4zM9 12h3v1H9zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#ffffff" d="M7 7h2v1H7zM7 8h2v1H7z"/></svg>`,
  pack_autoforge: `<svg viewBox="0 0 16 16"><polygon points="9.5,1 3.5,9 7,9 6,15 12.5,6.5 8.7,6.5" fill="#FFD700"/><polygon points="9.5,1 6.2,5.4 7.8,5.4" fill="#FFF8DC" opacity="0.55"/></svg>`,

  
  skills: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
  combat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/></svg>`,
  bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
  gathering_pass: `<svg viewBox="0 0 16 16"><rect x="2.5" y="2" width="11" height="12" rx="1.2" fill="#e6d3a1" stroke="#7a5f33" stroke-width="1"/><rect x="1.5" y="1.5" width="13" height="2.6" rx="1.3" fill="#c7ac72" stroke="#7a5f33" stroke-width="0.8"/><rect x="1.5" y="11.9" width="13" height="2.6" rx="1.3" fill="#c7ac72" stroke="#7a5f33" stroke-width="0.8"/><rect x="6.6" y="6.6" width="2.8" height="2.8" rx="0.5" fill="#6ee7b7"/></svg>`,
  forge: `<svg viewBox="16 100 480 280" fill="none" stroke="currentColor" stroke-width="43" stroke-linejoin="round"><path d="M128.688 115.594v147.75h285v-147.75h-285zm-111.844 20.47c17.374 47.14 54.372 80.413 94.906 93.81v-93.81H16.844zM176.97 263.344L155 370h220l-21.5-106.656H176.97z"/></svg>`,
  shop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  account: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>`,
  tools: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4" stroke-linecap="round"/></svg>`,

  axe: `<svg viewBox="0 0 16 16"><rect x="7" y="1" width="2" height="10" fill="#8B4513"/><rect x="2" y="3" width="5" height="2" fill="#A0A0A0"/><rect x="1" y="4" width="2" height="3" fill="#C0C0C0"/></svg>`,
  pick: `<svg viewBox="0 0 16 16"><rect x="7" y="1" width="2" height="9" fill="#8B4513"/><path d="M2,14 L8,10 L14,14 L14,12 L8,8 L2,12 Z" fill="#707070"/><path d="M3,13 L8,9.5 L13,13" stroke="#909090" stroke-width="1" fill="none"/></svg>`,
  fish: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="8" rx="5" ry="3" fill="#4682B4"/><polygon points="13,8 15,6 15,10" fill="#4682B4"/><circle cx="5" cy="7" r="1" fill="#000"/></svg>`,
  fire: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="11" rx="5" ry="3" fill="#D2691E"/><ellipse cx="8" cy="10" rx="4" ry="2.5" fill="#F4A460"/><ellipse cx="6" cy="9" rx="1.5" ry="1" fill="#228B22"/><circle cx="10" cy="10" r="1" fill="#FF6347"/><ellipse cx="8" cy="9" rx="1" ry="0.7" fill="#FFD700"/></svg>`,
  anvil: `<svg viewBox="0 0 16 16"><rect x="2" y="4" width="12" height="3" fill="#404040"/><rect x="4" y="7" width="8" height="2" fill="#353535"/><rect x="4" y="9" width="3" height="4" fill="#303030"/><rect x="9" y="9" width="3" height="4" fill="#303030"/></svg>`,
  craft: `<svg viewBox="0 0 16 16"><rect x="1" y="6" width="14" height="3" fill="#8B4513"/><rect x="2" y="9" width="3" height="5" fill="#654321"/><rect x="11" y="9" width="3" height="5" fill="#654321"/></svg>`,
  sword: `<svg viewBox="0 0 16 16"><rect x="12" y="1" width="2" height="2" fill="#C0C0C0"/><rect x="10" y="3" width="2" height="2" fill="#A0A0A0"/><rect x="8" y="5" width="2" height="2" fill="#A0A0A0"/><rect x="6" y="7" width="2" height="2" fill="#808080"/><rect x="4" y="9" width="2" height="2" fill="#808080"/><rect x="2" y="11" width="3" height="3" fill="#8B4513"/></svg>`,
  str: `<svg viewBox="0 0 16 16"><rect x="1" y="6" width="3" height="4" fill="#CD853F"/><rect x="4" y="5" width="2" height="6" fill="#D2691E"/><rect x="6" y="4" width="4" height="8" fill="#CD853F"/><rect x="10" y="5" width="2" height="6" fill="#D2691E"/><rect x="12" y="6" width="3" height="4" fill="#CD853F"/></svg>`,
  shield: `<svg viewBox="0 0 16 16"><path d="M8,2 L14,4 L14,8 Q14,12 8,14 Q2,12 2,8 L2,4 Z" fill="#4682B4"/><rect x="6" y="5" width="4" height="4" fill="#FFD700"/></svg>`,
  bow: `<svg viewBox="0 0 16 16"><path d="M3,2 Q3,8 8,8 Q3,8 3,14" stroke="#8B4513" fill="none" stroke-width="2"/><line x1="8" y1="8" x2="14" y2="8" stroke="#666" stroke-width="1"/><polygon points="14,8 12,6 12,10" fill="#888"/></svg>`,
  magic: `<svg viewBox="0 0 16 16"><polygon points="8,1 9,6 14,6 10,9 12,14 8,11 4,14 6,9 2,6 7,6" fill="#9400D3"/></svg>`,
  prayer: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="3" rx="5" ry="2" fill="none" stroke="#FFD700" stroke-width="1.5"/><ellipse cx="8" cy="2.5" rx="4" ry="1.5" fill="none" stroke="#FFF8DC" stroke-width="0.5"/><path d="M6,6 L8,14 L10,6" fill="#A78BFA"/><path d="M6,6 Q8,8 10,6" fill="#A78BFA"/><circle cx="8" cy="7" r="1" fill="#D4B8FF"/></svg>`,
  potion: `<svg viewBox="0 0 16 16"><rect x="6" y="1" width="4" height="2" fill="#5A2D5A"/><path d="M6,3 L5,5 L5,12 Q8,14 11,12 L11,5 L10,3 Z" fill="#3A1E3A" stroke="#8C7C8C" stroke-width="0.7" stroke-linejoin="round"/><path d="M6,5 L6,11 Q8,12.5 10,11 L10,5 Z" fill="#A93FA5"/><rect x="6.35" y="5.6" width="0.5" height="4.4" fill="#FFFFFF" opacity="0.22"/><circle cx="7.1" cy="7.6" r="0.42" fill="#FFF" opacity="0.7"/><circle cx="9" cy="9.1" r="0.32" fill="#FFF" opacity="0.7"/></svg>`,

  chicken: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="4" ry="3" fill="#F5F5DC"/><circle cx="8" cy="6" r="3" fill="#F5F5DC"/><rect x="7" y="8" width="2" height="1" fill="#FF6347"/><polygon points="8,4 7,3 9,3" fill="#DC143C"/><circle cx="7" cy="5" r="0.5" fill="#000"/></svg>`,
  rat: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="4" ry="3" fill="#696969"/><circle cx="6" cy="7" r="2" fill="#696969"/><circle cx="5" cy="6" r="1" fill="#000"/><rect x="12" y="9" width="3" height="1" fill="#808080"/></svg>`,
  cow: `<svg viewBox="0 0 16 16"><rect x="4" y="6" width="8" height="6" fill="#F5F5DC"/><rect x="3" y="5" width="2" height="3" fill="#8B4513"/><rect x="11" y="5" width="2" height="3" fill="#8B4513"/><rect x="5" y="12" width="2" height="2" fill="#654321"/><rect x="9" y="12" width="2" height="2" fill="#654321"/><circle cx="6" cy="8" r="1" fill="#000"/><circle cx="10" cy="8" r="1" fill="#000"/></svg>`,
  goblin: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4" fill="#6B8E23"/><polygon points="4,6 3,3 5,5" fill="#6B8E23"/><polygon points="12,6 13,3 11,5" fill="#6B8E23"/><circle cx="6" cy="7" r="1" fill="#FF0000"/><circle cx="10" cy="7" r="1" fill="#FF0000"/><rect x="7" y="10" width="2" height="1" fill="#2F4F2F"/></svg>`,
  bandit: `<svg viewBox="0 0 16 16"><circle cx="8" cy="7" r="3" fill="#D2B48C"/><rect x="5" y="4" width="6" height="2" fill="#2F2F2F"/><rect x="6" y="6" width="4" height="1" fill="#1a1a1a"/><circle cx="7" cy="6" r="0.5" fill="#000"/><circle cx="9" cy="6" r="0.5" fill="#000"/><rect x="6" y="10" width="4" height="4" fill="#4a4a4a"/></svg>`,
  scorpion: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="10" rx="4" ry="2" fill="#8B4513"/><rect x="3" y="9" width="2" height="1" fill="#A0522D"/><rect x="11" y="9" width="2" height="1" fill="#A0522D"/><path d="M8,8 Q10,4 8,2" stroke="#8B4513" fill="none" stroke-width="2"/><circle cx="8" cy="2" r="1" fill="#FFD700"/></svg>`,
  guard: `<svg viewBox="0 0 16 16"><circle cx="8" cy="6" r="3" fill="#D2B48C"/><rect x="5" y="3" width="6" height="3" fill="#C0C0C0"/><circle cx="7" cy="5" r="0.5" fill="#000"/><circle cx="9" cy="5" r="0.5" fill="#000"/><rect x="5" y="9" width="6" height="5" fill="#4169E1"/><rect x="11" y="8" width="3" height="1" fill="#A0A0A0"/></svg>`,
  spider: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="4" ry="3" fill="#1a1a1a"/><circle cx="8" cy="6" r="2" fill="#1a1a1a"/><circle cx="7" cy="5" r="1" fill="#8B0000"/><circle cx="9" cy="5" r="1" fill="#8B0000"/><line x1="4" y1="7" x2="1" y2="5" stroke="#1a1a1a" stroke-width="1"/><line x1="12" y1="7" x2="15" y2="5" stroke="#1a1a1a" stroke-width="1"/><line x1="4" y1="10" x2="1" y2="12" stroke="#1a1a1a" stroke-width="1"/><line x1="12" y1="10" x2="15" y2="12" stroke="#1a1a1a" stroke-width="1"/></svg>`,
  wolf: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="10" rx="5" ry="3" fill="#4a4a4a"/><polygon points="6,7 5,3 7,6" fill="#4a4a4a"/><polygon points="10,7 11,3 9,6" fill="#4a4a4a"/><circle cx="6" cy="8" r="1" fill="#FFD700"/><circle cx="10" cy="8" r="1" fill="#FFD700"/><rect x="7" y="10" width="2" height="1" fill="#2F2F2F"/></svg>`,
  orc: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4" fill="#556B2F"/><rect x="6" y="5" width="1" height="2" fill="#8B0000"/><rect x="9" y="5" width="1" height="2" fill="#8B0000"/><rect x="6" y="10" width="1" height="2" fill="#FFF"/><rect x="9" y="10" width="1" height="2" fill="#FFF"/></svg>`,
  troll: `<svg viewBox="0 0 16 16"><rect x="5" y="4" width="6" height="8" fill="#708090"/><polygon points="5,5 4,2 6,4" fill="#708090"/><polygon points="11,5 12,2 10,4" fill="#708090"/><circle cx="6" cy="7" r="1" fill="#FFD700"/><circle cx="10" cy="7" r="1" fill="#FFD700"/><rect x="7" y="10" width="2" height="2" fill="#556B2F"/></svg>`,
  skeleton: `<svg viewBox="0 0 16 16"><circle cx="8" cy="5" r="3" fill="#F5F5DC"/><rect x="6" y="4" width="1" height="1" fill="#000"/><rect x="9" y="4" width="1" height="1" fill="#000"/><rect x="7" y="6" width="2" height="1" fill="#000"/><rect x="7" y="8" width="2" height="5" fill="#F5F5DC"/><rect x="5" y="9" width="2" height="1" fill="#F5F5DC"/><rect x="9" y="9" width="2" height="1" fill="#F5F5DC"/></svg>`,
  zombie: `<svg viewBox="0 0 16 16"><circle cx="8" cy="7" r="3" fill="#8FBC8F"/><rect x="6" y="6" width="1" height="2" fill="#000"/><rect x="9" y="5" width="1" height="2" fill="#000"/><rect x="7" y="9" width="2" height="1" fill="#8B0000"/><rect x="6" y="10" width="4" height="4" fill="#556B2F"/></svg>`,
  ghost: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="8" rx="4" ry="5" fill="#E0E0E0" opacity="0.8"/><circle cx="6" cy="7" r="1" fill="#000"/><circle cx="10" cy="7" r="1" fill="#000"/><ellipse cx="8" cy="10" rx="2" ry="1" fill="#000"/><path d="M4,12 Q6,14 8,12 Q10,14 12,12" stroke="#E0E0E0" fill="none"/></svg>`,
  vampire: `<svg viewBox="0 0 16 16"><circle cx="8" cy="7" r="3" fill="#FFFACD"/><rect x="6" y="6" width="1" height="2" fill="#8B0000"/><rect x="9" y="6" width="1" height="2" fill="#8B0000"/><polygon points="6,10 7,12 8,10" fill="#FFF"/><polygon points="8,10 9,12 10,10" fill="#FFF"/><path d="M5,4 L11,4" stroke="#2F2F2F" fill="none" stroke-width="2"/></svg>`,
  demon: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4" fill="#8B0000"/><polygon points="5,5 4,1 6,4" fill="#FF4500"/><polygon points="11,5 12,1 10,4" fill="#FF4500"/><circle cx="6" cy="7" r="1" fill="#FFD700"/><circle cx="10" cy="7" r="1" fill="#FFD700"/><rect x="7" y="10" width="2" height="2" fill="#000"/></svg>`,
  wraith: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="8" rx="4" ry="6" fill="#2F4F4F" opacity="0.7"/><circle cx="6" cy="6" r="1" fill="#00FFFF"/><circle cx="10" cy="6" r="1" fill="#00FFFF"/><path d="M4,13 Q8,11 12,13" stroke="#2F4F4F" fill="none" stroke-width="2"/></svg>`,
  shade: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="8" rx="4" ry="5" fill="#2a2a3a" opacity="0.8"/><circle cx="6" cy="7" r="1" fill="#6a4a8a"/><circle cx="10" cy="7" r="1" fill="#6a4a8a"/></svg>`,
  phoenix: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="10" rx="4" ry="3" fill="#DC143C"/><polygon points="8,2 6,7 10,7" fill="#FFD700"/><polygon points="6,7 4,5 5,8" fill="#FF4500"/><polygon points="10,7 12,5 11,8" fill="#FF4500"/><circle cx="7" cy="9" r="1" fill="#FFD700"/><circle cx="9" cy="9" r="1" fill="#FFD700"/></svg>`,
  infernal: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="#4B0000"/><polygon points="4,5 3,1 5,4" fill="#8B0000"/><polygon points="12,5 13,1 11,4" fill="#8B0000"/><circle cx="6" cy="7" r="1.5" fill="#FF4500"/><circle cx="10" cy="7" r="1.5" fill="#FF4500"/><rect x="6" y="10" width="4" height="2" fill="#FFD700"/></svg>`,
  fire_elem: `<svg viewBox="0 0 16 16"><polygon points="8,1 11,5 13,4 11,8 14,10 10,10 11,14 8,11 5,14 6,10 2,10 5,8 3,4 5,5" fill="#FF4500"/><polygon points="8,4 10,7 9,10 8,8 7,10 6,7" fill="#FFD700"/></svg>`,
  lava_golem: `<svg viewBox="0 0 16 16"><rect x="4" y="4" width="8" height="8" fill="#4a2a1a"/><rect x="5" y="5" width="2" height="2" fill="#FF4500"/><rect x="9" y="5" width="2" height="2" fill="#FF4500"/><rect x="6" y="9" width="4" height="2" fill="#FF6347"/><rect x="3" y="12" width="3" height="2" fill="#3a1a0a"/><rect x="10" y="12" width="3" height="2" fill="#3a1a0a"/></svg>`,

  arrow_shafts: `<svg viewBox="0 0 16 16"><rect x="7" y="1" width="2" height="14" fill="#8B4513"/><rect x="6" y="1" width="1" height="14" fill="#A0522D"/><polygon points="8,1 6,3 10,3" fill="#654321"/></svg>`,
  demon_ash: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0c0a0a" d="M7 6h2v1H7zM6 7h1v1H6zM9 7h1v1H9zM5 8h1v1H5zM10 8h1v1H10zM4 9h1v1H4zM11 9h1v1H11zM3 10h1v1H3zM12 10h1v1H12zM2 11h1v1H2zM13 11h1v1H13zM1 12h1v1H1zM14 12h1v1H14zM2 13h12v1H2z"/><path fill="#5e5454" d="M7 7h2v1H7zM6 8h2v1H6zM5 9h3v1H5zM4 10h2v1H4zM3 11h1v1H3zM2 12h1v1H2z"/><path fill="#ffb04a" d="M8 8h1v1H8z"/><path fill="#443c3c" d="M9 8h1v1H9zM8 9h1v1H8zM10 9h1v1H10zM6 10h1v1H6zM8 10h2v1H8zM4 11h5v1H4zM3 12h2v1H3zM6 12h1v1H6z"/><path fill="#ff5a2a" d="M9 9h1v1H9zM7 10h1v1H7zM10 11h1v1H10zM5 12h1v1H5z"/><path fill="#2e2828" d="M10 10h2v1H10zM9 11h1v1H9zM11 11h2v1H11zM7 12h4v1H7z"/><path fill="#1e1a1a" d="M11 12h3v1H11z"/></svg>`,
  ancient_seed: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1e1408" d="M9 1h2v1H9zM7 2h2v1H7zM11 2h1v1H11zM6 3h1v1H6zM9 3h2v1H9zM5 4h3v1H5zM9 4h2v1H9zM4 5h1v1H4zM11 5h1v1H11zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#6ad44a" d="M9 2h2v1H9zM7 3h2v1H7z"/><path fill="#3a8a2a" d="M8 4h1v1H8z"/><path fill="#d8aa6a" d="M5 5h4v1H5zM4 6h4v1H4zM4 7h2v1H4z"/><path fill="#b88a4c" d="M9 5h2v1H9zM8 6h3v1H8zM6 7h4v1H6zM4 8h4v1H4zM4 9h1v1H4zM6 9h1v1H6zM4 10h1v1H4z"/><path fill="#9a6c36" d="M11 6h1v1H11zM10 7h2v1H10zM8 8h4v1H8zM7 9h3v1H7zM5 10h1v1H5zM4 11h4v1H4zM5 12h1v1H5z"/><path fill="#7a5226" d="M5 9h1v1H5zM10 9h2v1H10zM6 10h6v1H6zM8 11h3v1H8zM6 12h4v1H6zM6 13h2v1H6z"/><path fill="#5a3a18" d="M11 11h1v1H11zM10 12h1v1H10zM8 13h2v1H8z"/></svg>`,
  empty_vial: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#5c6a7c" d="M6 4h4v1H6zM7 5h3v1H7zM6 6h4v1H6zM6 7h4v1H6zM6 8h4v1H6zM5 9h5v1H5zM5 10h5v1H5zM6 11h3v1H6z"/><path fill="#f2f8ff" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#46525f" d="M10 6h1v1H10zM10 7h1v1H10zM10 8h1v1H10zM10 9h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/><path fill="#aab8c8" d="M5 8h1v1H5z"/></svg>`,

  raw_minnow: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#18222e" d="M6 4h3v1H6zM5 5h1v1H5zM9 5h1v1H9zM14 5h1v1H14zM3 6h2v1H3zM9 6h2v1H9zM13 6h1v1H13zM15 6h1v1H15zM2 7h1v1H2zM11 7h2v1H11zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM9 10h4v1H9zM14 10h1v1H14zM3 11h3v1H3zM8 11h1v1H8zM13 11h1v1H13zM15 11h1v1H15zM6 12h2v1H6zM14 12h1v1H14z"/><path fill="#7d97ab" d="M6 5h3v1H6zM14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM6 11h2v1H6zM14 11h1v1H14z"/><path fill="#5b7488" d="M5 6h4v1H5zM4 7h1v1H4zM9 7h2v1H9zM2 8h1v1H2z"/><path fill="#0e141b" d="M3 7h1v1H3z"/><path fill="#8ea8bc" d="M5 7h4v1H5z"/><path fill="#3a4c5c" d="M3 8h9v1H3z"/><path fill="#e2ecf3" d="M2 9h1v1H2zM5 9h7v1H5zM3 10h6v1H3z"/><path fill="#b8cbd8" d="M3 9h2v1H3z"/></svg>`,
  raw_perch: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#18220e" d="M6 2h1v1H6zM8 2h1v1H8zM5 3h1v1H5zM7 3h1v1H7zM9 3h1v1H9zM4 4h1v1H4zM9 4h1v1H9zM4 5h1v1H4zM10 5h1v1H10zM14 5h1v1H14zM3 6h1v1H3zM10 6h1v1H10zM13 6h1v1H13zM15 6h1v1H15zM2 7h1v1H2zM11 7h2v1H11zM15 7h1v1H15zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM10 10h3v1H10zM15 10h1v1H15zM3 11h1v1H3zM8 11h1v1H8zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM4 12h1v1H4zM7 12h1v1H7zM9 12h2v1H9zM14 12h1v1H14zM5 13h2v1H5z"/><path fill="#2f4016" d="M6 3h1v1H6zM8 3h1v1H8zM5 4h4v1H5zM9 5h1v1H9z"/><path fill="#2c3a14" d="M5 5h1v1H5zM7 5h1v1H7zM5 6h1v1H5zM7 6h1v1H7zM9 6h1v1H9zM5 7h1v1H5zM7 7h1v1H7zM9 7h1v1H9zM5 8h1v1H5zM7 8h1v1H7zM9 8h1v1H9zM5 9h1v1H5zM7 9h1v1H7z"/><path fill="#56702a" d="M6 5h1v1H6zM8 5h1v1H8zM4 6h1v1H4zM6 6h1v1H6zM8 6h1v1H8zM3 7h2v1H3zM10 7h1v1H10zM2 8h1v1H2zM11 8h1v1H11z"/><path fill="#7a9a34" d="M14 6h1v1H14zM13 7h2v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h2v1H13zM14 11h1v1H14z"/><path fill="#8ba23c" d="M6 7h1v1H6zM8 7h1v1H8zM4 8h1v1H4z"/><path fill="#0d1208" d="M3 8h1v1H3z"/><path fill="#b9c35a" d="M6 8h1v1H6zM8 8h1v1H8zM10 8h1v1H10zM3 9h2v1H3zM6 9h1v1H6z"/><path fill="#e8e2a0" d="M2 9h1v1H2zM8 9h4v1H8zM3 10h7v1H3zM4 11h4v1H4z"/><path fill="#e2783a" d="M9 11h2v1H9zM5 12h2v1H5z"/></svg>`,
  raw_salmon: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1418" d="M7 3h1v1H7zM6 4h1v1H6zM8 4h1v1H8zM4 5h2v1H4zM8 5h3v1H8zM14 5h1v1H14zM2 6h2v1H2zM11 6h1v1H11zM13 6h1v1H13zM15 6h1v1H15zM1 7h1v1H1zM11 7h2v1H11zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM0 10h1v1H0zM2 10h1v1H2zM9 10h4v1H9zM14 10h1v1H14zM1 11h1v1H1zM3 11h6v1H3zM13 11h1v1H13zM15 11h1v1H15zM14 12h1v1H14z"/><path fill="#8e7a84" d="M7 4h1v1H7zM6 5h2v1H6zM10 6h1v1H10zM14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14z"/><path fill="#6f8496" d="M4 6h2v1H4zM7 6h2v1H7zM2 7h2v1H2zM5 7h3v1H5zM9 7h2v1H9zM1 8h1v1H1zM11 8h1v1H11z"/><path fill="#2a1a1c" d="M6 6h1v1H6zM9 6h1v1H9zM4 7h1v1H4zM8 7h1v1H8z"/><path fill="#c3c4cc" d="M2 8h1v1H2zM4 8h7v1H4z"/><path fill="#160a0c" d="M3 8h1v1H3z"/><path fill="#f8d8cc" d="M1 9h2v1H1zM9 9h3v1H9zM3 10h6v1H3z"/><path fill="#ec9a8c" d="M3 9h6v1H3zM1 10h1v1H1z"/></svg>`,
  raw_carp: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2e1e06" d="M5 2h2v1H5zM4 3h1v1H4zM7 3h3v1H7zM4 4h1v1H4zM10 4h1v1H10zM14 4h1v1H14zM4 5h1v1H4zM10 5h1v1H10zM12 5h2v1H12zM15 5h1v1H15zM3 6h1v1H3zM11 6h1v1H11zM15 6h1v1H15zM2 7h1v1H2zM14 7h1v1H14zM1 8h1v1H1zM13 8h1v1H13zM1 9h1v1H1zM14 9h1v1H14zM0 10h1v1H0zM11 10h1v1H11zM15 10h1v1H15zM0 11h1v1H0zM2 11h1v1H2zM10 11h1v1H10zM12 11h2v1H12zM15 11h1v1H15zM1 12h1v1H1zM3 12h2v1H3zM8 12h2v1H8zM14 12h1v1H14zM0 13h1v1H0zM5 13h3v1H5z"/><path fill="#8a5412" d="M5 3h2v1H5zM5 4h5v1H5z"/><path fill="#a8721a" d="M5 5h5v1H5zM4 6h7v1H4zM3 7h2v1H3zM11 7h1v1H11zM2 8h1v1H2z"/><path fill="#c07a20" d="M14 5h1v1H14zM12 6h3v1H12zM12 7h2v1H12zM12 8h1v1H12zM12 9h2v1H12zM12 10h3v1H12zM14 11h1v1H14z"/><path fill="#fff0b8" d="M5 7h1v1H5zM7 7h1v1H7zM9 7h1v1H9zM6 9h1v1H6zM8 9h1v1H8z"/><path fill="#d6a02a" d="M6 7h1v1H6zM8 7h1v1H8zM10 7h1v1H10zM4 8h4v1H4z"/><path fill="#1a1004" d="M3 8h1v1H3z"/><path fill="#eec04e" d="M8 8h4v1H8zM2 9h4v1H2zM7 9h1v1H7zM9 9h1v1H9zM5 10h3v1H5z"/><path fill="#f8e09a" d="M10 9h2v1H10zM2 10h3v1H2zM8 10h3v1H8zM3 11h7v1H3zM5 12h3v1H5z"/><path fill="#5a3a0a" d="M1 10h1v1H1zM1 11h1v1H1zM0 12h1v1H0z"/></svg>`,
  raw_pike: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#121c0a" d="M10 4h1v1H10zM9 5h1v1H9zM11 5h1v1H11zM14 5h1v1H14zM4 6h5v1H4zM11 6h1v1H11zM13 6h1v1H13zM15 6h1v1H15zM1 7h3v1H1zM12 7h1v1H12zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM14 9h1v1H14zM0 10h2v1H0zM10 10h3v1H10zM14 10h1v1H14zM2 11h7v1H2zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM9 12h2v1H9zM14 12h1v1H14z"/><path fill="#4a6626" d="M10 5h1v1H10zM9 6h2v1H9zM11 7h1v1H11zM9 11h2v1H9z"/><path fill="#6f8a3a" d="M14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14z"/><path fill="#3e5a22" d="M4 7h7v1H4zM1 8h2v1H1zM11 8h1v1H11z"/><path fill="#0a1006" d="M3 8h1v1H3z"/><path fill="#5f8236" d="M4 8h1v1H4zM6 8h2v1H6zM9 8h1v1H9z"/><path fill="#d8e8a0" d="M5 8h1v1H5zM8 8h1v1H8zM3 9h1v1H3zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#86a648" d="M10 8h1v1H10zM0 9h1v1H0zM2 9h1v1H2zM4 9h3v1H4zM8 9h2v1H8z"/><path fill="#dce6a8" d="M1 9h1v1H1zM11 9h1v1H11zM2 10h8v1H2z"/></svg>`,
  raw_eel: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0d1a12" d="M10 4h3v1H10zM9 5h1v1H9zM13 5h1v1H13zM1 6h2v1H1zM8 6h1v1H8zM13 6h1v1H13zM0 7h1v1H0zM3 7h2v1H3zM6 7h2v1H6zM13 7h2v1H13zM0 8h1v1H0zM5 8h1v1H5zM15 8h1v1H15zM0 9h1v1H0zM10 9h3v1H10zM14 9h1v1H14zM1 10h2v1H1zM9 10h1v1H9zM13 10h1v1H13zM3 11h2v1H3zM8 11h1v1H8zM5 12h3v1H5z"/><path fill="#3e6a46" d="M10 5h3v1H10zM9 6h1v1H9zM8 7h1v1H8zM6 8h2v1H6z"/><path fill="#2f5a3c" d="M10 6h3v1H10zM1 7h1v1H1zM9 7h1v1H9zM3 8h2v1H3zM8 8h1v1H8zM5 9h3v1H5z"/><path fill="#050a06" d="M2 7h1v1H2z"/><path fill="#4a7a52" d="M10 7h3v1H10zM1 8h2v1H1zM9 8h1v1H9zM13 8h2v1H13zM3 9h2v1H3zM8 9h1v1H8zM5 10h3v1H5z"/><path fill="#9ab88a" d="M10 8h3v1H10zM1 9h2v1H1zM9 9h1v1H9zM13 9h1v1H13zM3 10h2v1H3zM8 10h1v1H8zM5 11h3v1H5z"/></svg>`,
  raw_barracuda: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#121a24" d="M6 4h1v1H6zM14 4h1v1H14zM5 5h1v1H5zM7 5h1v1H7zM9 5h2v1H9zM13 5h1v1H13zM15 5h1v1H15zM3 6h2v1H3zM7 6h2v1H7zM11 6h1v1H11zM13 6h1v1H13zM15 6h1v1H15zM1 7h2v1H1zM11 7h2v1H11zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM12 9h1v1H12zM14 9h1v1H14zM1 10h3v1H1zM10 10h2v1H10zM13 10h1v1H13zM15 10h1v1H15zM0 11h1v1H0zM4 11h6v1H4zM13 11h1v1H13zM15 11h1v1H15zM14 12h1v1H14z"/><path fill="#3c4f60" d="M6 5h1v1H6zM5 6h2v1H5zM9 6h2v1H9z"/><path fill="#6a8296" d="M14 5h1v1H14zM14 6h1v1H14zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM14 10h1v1H14zM14 11h1v1H14z"/><path fill="#4d6478" d="M3 7h1v1H3zM5 7h1v1H5zM7 7h1v1H7zM9 7h1v1H9zM1 8h1v1H1zM11 8h1v1H11z"/><path fill="#2c3c4c" d="M4 7h1v1H4zM6 7h1v1H6zM8 7h1v1H8zM10 7h1v1H10zM5 8h1v1H5zM7 8h1v1H7zM9 8h1v1H9z"/><path fill="#0a1018" d="M2 8h1v1H2z"/><path fill="#b6c8d6" d="M3 8h1v1H3zM10 8h1v1H10zM12 8h1v1H12zM0 9h1v1H0zM4 9h6v1H4zM0 10h1v1H0z"/><path fill="#8aa2b6" d="M4 8h1v1H4zM6 8h1v1H6zM8 8h1v1H8z"/><path fill="#e6eef4" d="M1 9h3v1H1zM10 9h2v1H10zM4 10h6v1H4z"/></svg>`,
  raw_leviathan: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#062028" d="M1 4h2v1H1zM13 4h1v1H13zM0 5h1v1H0zM3 5h1v1H3zM11 5h2v1H11zM14 5h1v1H14zM0 6h1v1H0zM4 6h1v1H4zM9 6h2v1H9zM15 6h1v1H15zM5 7h4v1H5zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM1 9h2v1H1zM11 9h2v1H11zM14 9h1v1H14zM3 10h2v1H3zM9 10h2v1H9zM13 10h1v1H13zM5 11h4v1H5z"/><path fill="#2aa6b0" d="M1 5h2v1H1zM13 5h1v1H13zM1 6h1v1H1zM3 6h1v1H3zM11 6h1v1H11zM13 6h2v1H13zM1 7h3v1H1zM10 7h2v1H10zM14 7h1v1H14zM1 8h3v1H1zM6 8h2v1H6zM10 8h2v1H10zM13 8h2v1H13zM3 9h1v1H3zM6 9h2v1H6zM10 9h1v1H10zM13 9h1v1H13zM6 10h2v1H6z"/><path fill="#04141a" d="M2 6h1v1H2z"/><path fill="#16606c" d="M12 6h1v1H12zM4 7h1v1H4zM9 7h1v1H9zM12 7h1v1H12zM4 8h2v1H4zM8 8h2v1H8zM12 8h1v1H12zM4 9h2v1H4zM8 9h2v1H8zM5 10h1v1H5zM8 10h1v1H8z"/><path fill="#e05a5a" d="M0 7h1v1H0z"/><path fill="#6fd0d6" d="M13 7h1v1H13z"/></svg>`,
  raw_anglerfish: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#120e0b" d="M3 2h3v1H3zM2 3h1v1H2zM6 3h1v1H6zM1 4h1v1H1zM3 4h3v1H3zM7 4h1v1H7zM0 5h1v1H0zM3 5h3v1H3zM7 5h1v1H7zM13 5h1v1H13zM1 6h3v1H1zM8 6h2v1H8zM12 6h1v1H12zM14 6h1v1H14zM2 7h1v1H2zM10 7h2v1H10zM13 7h1v1H13zM1 8h1v1H1zM13 8h1v1H13zM1 9h1v1H1zM13 9h1v1H13zM1 10h1v1H1zM11 10h1v1H11zM13 10h1v1H13zM1 11h1v1H1zM10 11h1v1H10zM12 11h1v1H12zM14 11h1v1H14zM2 12h1v1H2zM8 12h2v1H8zM13 12h1v1H13zM3 13h5v1H3z"/><path fill="#6e5e4c" d="M3 3h3v1H3zM2 4h1v1H2zM6 4h1v1H6zM6 5h1v1H6z"/><path fill="#ffe58a" d="M1 5h2v1H1z"/><path fill="#2e2620" d="M4 6h4v1H4zM3 7h7v1H3zM2 8h2v1H2zM10 8h1v1H10z"/><path fill="#3a3029" d="M13 6h1v1H13zM12 7h1v1H12zM11 8h2v1H11zM11 9h2v1H11zM12 10h1v1H12zM13 11h1v1H13z"/><path fill="#4a3e34" d="M4 8h1v1H4zM6 8h4v1H6zM3 9h1v1H3z"/><path fill="#ffd84a" d="M5 8h1v1H5z"/><path fill="#f2ead8" d="M2 9h1v1H2zM4 9h1v1H4zM3 11h1v1H3zM5 11h1v1H5z"/><path fill="#625446" d="M5 9h6v1H5zM6 10h2v1H6z"/><path fill="#1a0a08" d="M2 10h4v1H2z"/><path fill="#7e6e5c" d="M8 10h3v1H8zM2 11h1v1H2zM4 11h1v1H4zM6 11h4v1H6zM3 12h5v1H3z"/></svg>`,
  raw_kraken: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0808" d="M5 1h6v1H5zM4 2h1v1H4zM11 2h1v1H11zM3 3h1v1H3zM12 3h1v1H12zM3 4h1v1H3zM12 4h1v1H12zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM4 7h1v1H4zM11 7h1v1H11zM3 8h1v1H3zM7 8h1v1H7zM12 8h1v1H12zM2 9h1v1H2zM4 9h1v1H4zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM12 9h2v1H12zM2 10h1v1H2zM5 10h1v1H5zM7 10h2v1H7zM10 10h2v1H10zM1 11h2v1H1zM4 11h1v1H4zM7 11h2v1H7zM10 11h1v1H10zM12 11h1v1H12zM1 12h1v1H1zM4 12h2v1H4zM7 12h1v1H7zM11 12h2v1H11z"/><path fill="#d0584a" d="M5 2h2v1H5zM4 3h1v1H4z"/><path fill="#a42828" d="M7 2h4v1H7zM5 3h6v1H5zM4 4h7v1H4zM6 5h3v1H6zM4 6h7v1H4zM6 7h4v1H6zM4 8h2v1H4zM8 8h1v1H8zM11 8h1v1H11zM3 9h1v1H3zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM11 9h1v1H11zM3 10h1v1H3zM6 10h1v1H6zM9 10h1v1H9zM12 10h1v1H12zM5 11h1v1H5zM11 11h1v1H11z"/><path fill="#6a1414" d="M11 3h1v1H11zM11 4h1v1H11zM11 5h1v1H11zM11 6h1v1H11zM5 7h1v1H5zM10 7h1v1H10zM6 8h1v1H6zM9 8h2v1H9z"/><path fill="#f6e0d8" d="M4 5h1v1H4zM9 5h1v1H9z"/><path fill="#1a0606" d="M5 5h1v1H5zM10 5h1v1H10z"/></svg>`,
  raw_frozen_tuna: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0e2236" d="M6 3h2v1H6zM14 3h1v1H14zM4 4h2v1H4zM8 4h2v1H8zM13 4h1v1H13zM15 4h1v1H15zM3 5h1v1H3zM10 5h1v1H10zM13 5h1v1H13zM15 5h1v1H15zM2 6h1v1H2zM11 6h2v1H11zM14 6h1v1H14zM1 7h1v1H1zM11 7h1v1H11zM13 7h1v1H13zM0 8h1v1H0zM13 8h1v1H13zM0 9h1v1H0zM11 9h1v1H11zM13 9h1v1H13zM1 10h1v1H1zM10 10h1v1H10zM12 10h1v1H12zM14 10h1v1H14zM2 11h1v1H2zM8 11h2v1H8zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM3 12h6v1H3zM10 12h1v1H10zM13 12h1v1H13zM15 12h1v1H15zM9 13h1v1H9zM14 13h1v1H14z"/><path fill="#f4fbff" d="M6 4h1v1H6zM4 5h5v1H4zM3 6h2v1H3zM8 6h2v1H8zM2 7h1v1H2z"/><path fill="#245a80" d="M7 4h1v1H7zM9 5h1v1H9zM10 6h1v1H10zM10 11h1v1H10zM9 12h1v1H9z"/><path fill="#3a7ca6" d="M14 4h1v1H14zM14 5h1v1H14zM13 6h1v1H13zM12 7h1v1H12zM12 8h1v1H12zM12 9h1v1H12zM13 10h1v1H13zM14 11h1v1H14zM14 12h1v1H14z"/><path fill="#2f6a92" d="M5 6h3v1H5zM3 7h2v1H3zM10 7h1v1H10zM1 8h1v1H1z"/><path fill="#4f92ba" d="M5 7h5v1H5zM2 8h1v1H2zM4 8h1v1H4z"/><path fill="#081624" d="M3 8h1v1H3z"/><path fill="#86c0dc" d="M5 8h7v1H5zM2 9h6v1H2z"/><path fill="#d6eef8" d="M1 9h1v1H1zM8 9h3v1H8zM2 10h8v1H2zM3 11h5v1H3z"/></svg>`,

  cooked_minnow: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#331d11" d="M6 4h3v1H6zM5 5h1v1H5zM9 5h1v1H9zM14 5h1v1H14zM3 6h2v1H3zM9 6h2v1H9zM13 6h1v1H13zM15 6h1v1H15zM2 7h1v1H2zM11 7h2v1H11zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM9 10h4v1H9zM14 10h1v1H14zM3 11h3v1H3zM8 11h1v1H8zM13 11h1v1H13zM15 11h1v1H15zM6 12h2v1H6zM14 12h1v1H14z"/><path fill="#a07c55" d="M6 5h3v1H6zM14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM6 11h2v1H6zM14 11h1v1H14z"/><path fill="#957149" d="M5 6h4v1H5zM4 7h1v1H4zM9 7h2v1H9zM2 8h1v1H2z"/><path fill="#f2e6d0" d="M3 7h1v1H3z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#be9e70" d="M6 7h2v1H6z"/><path fill="#66472e" d="M3 8h3v1H3zM7 8h2v1H7zM10 8h2v1H10z"/><path fill="#e9d4aa" d="M2 9h1v1H2zM5 9h2v1H5zM8 9h2v1H8zM11 9h1v1H11zM3 10h6v1H3z"/><path fill="#cbaa79" d="M3 9h2v1H3z"/></svg>`,
  cooked_perch: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#331d0b" d="M6 2h1v1H6zM8 2h1v1H8zM5 3h1v1H5zM7 3h1v1H7zM9 3h1v1H9zM4 4h1v1H4zM9 4h1v1H9zM4 5h1v1H4zM10 5h1v1H10zM14 5h1v1H14zM3 6h1v1H3zM10 6h1v1H10zM13 6h1v1H13zM15 6h1v1H15zM2 7h1v1H2zM11 7h2v1H11zM15 7h1v1H15zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM10 10h3v1H10zM15 10h1v1H15zM3 11h1v1H3zM8 11h1v1H8zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM4 12h1v1H4zM7 12h1v1H7zM9 12h2v1H9zM14 12h1v1H14zM5 13h2v1H5z"/><path fill="#624317" d="M6 3h1v1H6zM8 3h1v1H8zM5 4h4v1H5zM9 5h1v1H9z"/><path fill="#36260d" d="M5 5h1v1H5zM7 5h1v1H7zM5 6h1v1H5zM7 6h1v1H7zM9 6h1v1H9zM7 7h1v1H7zM9 7h1v1H9zM5 8h1v1H5zM7 8h1v1H7zM5 9h1v1H5z"/><path fill="#6e521e" d="M6 5h1v1H6zM8 5h1v1H8zM4 6h1v1H4zM6 6h1v1H6zM8 6h1v1H8zM3 7h2v1H3zM10 7h1v1H10zM2 8h1v1H2zM11 8h1v1H11z"/><path fill="#9f7d2f" d="M14 6h1v1H14zM13 7h2v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h2v1H13zM14 11h1v1H14z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#a48031" d="M6 7h1v1H6zM4 8h1v1H4z"/><path fill="#f2e6d0" d="M3 8h1v1H3z"/><path fill="#cba750" d="M8 8h1v1H8zM10 8h1v1H10zM3 9h2v1H3zM6 9h1v1H6z"/><path fill="#ebd090" d="M2 9h1v1H2zM8 9h2v1H8zM11 9h1v1H11zM3 10h7v1H3zM4 11h4v1H4z"/><path fill="#c07330" d="M9 11h2v1H9zM5 12h2v1H5z"/></svg>`,
  cooked_salmon: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#371a0d" d="M7 3h1v1H7zM6 4h1v1H6zM8 4h1v1H8zM4 5h2v1H4zM8 5h3v1H8zM14 5h1v1H14zM2 6h2v1H2zM11 6h1v1H11zM13 6h1v1H13zM15 6h1v1H15zM1 7h1v1H1zM11 7h2v1H11zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM0 10h1v1H0zM2 10h1v1H2zM9 10h4v1H9zM14 10h1v1H14zM1 11h1v1H1zM3 11h6v1H3zM13 11h1v1H13zM15 11h1v1H15zM14 12h1v1H14z"/><path fill="#a57348" d="M7 4h1v1H7zM6 5h2v1H6zM10 6h1v1H10zM14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14z"/><path fill="#9b764e" d="M4 6h2v1H4zM7 6h2v1H7zM2 7h2v1H2zM6 7h2v1H6zM9 7h2v1H9zM1 8h1v1H1zM11 8h1v1H11z"/><path fill="#351b10" d="M6 6h1v1H6zM9 6h1v1H9zM4 7h1v1H4z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#cfa775" d="M2 8h1v1H2zM4 8h2v1H4zM7 8h2v1H7zM10 8h1v1H10z"/><path fill="#f2e6d0" d="M3 8h1v1H3z"/><path fill="#f0cd9e" d="M1 9h2v1H1zM9 9h1v1H9zM11 9h1v1H11zM3 10h6v1H3z"/><path fill="#dc9a60" d="M3 9h4v1H3zM8 9h1v1H8zM1 10h1v1H1z"/></svg>`,
  cooked_carp: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#381c09" d="M5 2h2v1H5zM4 3h1v1H4zM7 3h3v1H7zM4 4h1v1H4zM10 4h1v1H10zM14 4h1v1H14zM4 5h1v1H4zM10 5h1v1H10zM12 5h2v1H12zM15 5h1v1H15zM3 6h1v1H3zM11 6h1v1H11zM15 6h1v1H15zM2 7h1v1H2zM14 7h1v1H14zM1 8h1v1H1zM13 8h1v1H13zM1 9h1v1H1zM14 9h1v1H14zM0 10h1v1H0zM11 10h1v1H11zM15 10h1v1H15zM0 11h1v1H0zM2 11h1v1H2zM10 11h1v1H10zM12 11h2v1H12zM15 11h1v1H15zM1 12h1v1H1zM3 12h2v1H3zM8 12h2v1H8zM14 12h1v1H14zM0 13h1v1H0zM5 13h3v1H5z"/><path fill="#7f4916" d="M5 3h2v1H5zM5 4h5v1H5z"/><path fill="#ad7126" d="M5 5h5v1H5zM4 6h7v1H4zM3 7h2v1H3zM11 7h1v1H11zM2 8h1v1H2z"/><path fill="#b57328" d="M14 5h1v1H14zM12 6h3v1H12zM12 7h2v1H12zM12 8h1v1H12zM12 9h2v1H12zM12 10h3v1H12zM14 11h1v1H14z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#d59c41" d="M6 7h1v1H6zM10 7h1v1H10zM4 8h2v1H4zM7 8h1v1H7z"/><path fill="#f2d597" d="M7 7h1v1H7zM9 7h1v1H9zM6 9h1v1H6zM8 9h1v1H8z"/><path fill="#f2e6d0" d="M3 8h1v1H3z"/><path fill="#dca64d" d="M8 8h1v1H8zM10 8h2v1H10zM2 9h4v1H2zM9 9h1v1H9zM5 10h3v1H5z"/><path fill="#f0d08e" d="M11 9h1v1H11zM2 10h3v1H2zM8 10h3v1H8zM3 11h7v1H3zM5 12h3v1H5z"/><path fill="#704114" d="M1 10h1v1H1zM1 11h1v1H1zM0 12h1v1H0z"/></svg>`,
  cooked_pike: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#321c0a" d="M10 4h1v1H10zM9 5h1v1H9zM11 5h1v1H11zM14 5h1v1H14zM4 6h5v1H4zM11 6h1v1H11zM13 6h1v1H13zM15 6h1v1H15zM1 7h3v1H1zM12 7h1v1H12zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM14 9h1v1H14zM0 10h2v1H0zM10 10h3v1H10zM14 10h1v1H14zM2 11h7v1H2zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM9 12h2v1H9zM14 12h1v1H14z"/><path fill="#6b4f1c" d="M10 5h1v1H10zM9 6h2v1H9zM11 7h1v1H11zM9 11h2v1H9z"/><path fill="#9b7830" d="M14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14z"/><path fill="#674b1b" d="M4 7h1v1H4zM6 7h2v1H6zM9 7h2v1H9zM1 8h2v1H1zM11 8h1v1H11z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#f2e6d0" d="M3 8h1v1H3z"/><path fill="#96762f" d="M4 8h1v1H4zM7 8h1v1H7z"/><path fill="#e6d290" d="M5 8h1v1H5zM8 8h1v1H8zM3 9h1v1H3z"/><path fill="#a38135" d="M10 8h1v1H10zM0 9h1v1H0zM2 9h1v1H2zM4 9h3v1H4zM8 9h2v1H8z"/><path fill="#e7d292" d="M1 9h1v1H1zM11 9h1v1H11zM2 10h8v1H2z"/></svg>`,
  cooked_eel: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#311c0c" d="M10 4h3v1H10zM9 5h1v1H9zM13 5h1v1H13zM1 6h2v1H1zM8 6h1v1H8zM13 6h1v1H13zM0 7h1v1H0zM3 7h2v1H3zM6 7h2v1H6zM13 7h2v1H13zM0 8h1v1H0zM5 8h1v1H5zM15 8h1v1H15zM0 9h1v1H0zM10 9h3v1H10zM14 9h1v1H14zM1 10h2v1H1zM9 10h1v1H9zM13 10h1v1H13zM3 11h2v1H3zM8 11h1v1H8zM5 12h3v1H5z"/><path fill="#675027" d="M10 5h3v1H10zM9 6h1v1H9zM8 7h1v1H8zM6 8h2v1H6z"/><path fill="#624b24" d="M10 6h2v1H10zM1 7h1v1H1zM4 8h1v1H4zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7z"/><path fill="#4a2410" d="M12 6h1v1H12zM9 7h1v1H9zM12 7h1v1H12zM3 8h1v1H3zM9 8h1v1H9zM12 8h1v1H12zM3 9h1v1H3zM6 9h1v1H6zM9 9h1v1H9zM3 10h1v1H3zM6 10h1v1H6zM6 11h1v1H6z"/><path fill="#f2e6d0" d="M2 7h1v1H2z"/><path fill="#8f7338" d="M10 7h2v1H10zM1 8h2v1H1zM13 8h2v1H13zM4 9h1v1H4zM8 9h1v1H8zM5 10h1v1H5zM7 10h1v1H7z"/><path fill="#c1a460" d="M10 8h2v1H10zM1 9h2v1H1zM13 9h1v1H13zM4 10h1v1H4zM8 10h1v1H8zM5 11h1v1H5zM7 11h1v1H7z"/></svg>`,
  cooked_barracuda: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#321c0f" d="M6 4h1v1H6zM14 4h1v1H14zM5 5h1v1H5zM7 5h1v1H7zM9 5h2v1H9zM13 5h1v1H13zM15 5h1v1H15zM3 6h2v1H3zM7 6h2v1H7zM11 6h1v1H11zM13 6h1v1H13zM15 6h1v1H15zM1 7h2v1H1zM11 7h2v1H11zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM12 9h1v1H12zM14 9h1v1H14zM1 10h3v1H1zM10 10h2v1H10zM13 10h1v1H13zM15 10h1v1H15zM0 11h1v1H0zM4 11h6v1H4zM13 11h1v1H13zM15 11h1v1H15zM14 12h1v1H14z"/><path fill="#66482f" d="M6 5h1v1H6zM5 6h2v1H5zM9 6h2v1H9z"/><path fill="#9a764e" d="M14 5h1v1H14zM14 6h1v1H14zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM14 10h1v1H14zM14 11h1v1H14z"/><path fill="#6c4e37" d="M3 7h1v1H3zM7 7h1v1H7zM9 7h1v1H9zM1 8h1v1H1zM11 8h1v1H11z"/><path fill="#614129" d="M4 7h1v1H4zM6 7h1v1H6zM10 7h1v1H10zM5 8h1v1H5zM7 8h1v1H7z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#f2e6d0" d="M2 8h1v1H2z"/><path fill="#caa978" d="M3 8h1v1H3zM10 8h1v1H10zM12 8h1v1H12zM0 9h1v1H0zM4 9h3v1H4zM8 9h2v1H8zM0 10h1v1H0z"/><path fill="#bc9d6e" d="M4 8h1v1H4zM8 8h1v1H8z"/><path fill="#ead4ab" d="M1 9h3v1H1zM11 9h1v1H11zM4 10h6v1H4z"/></svg>`,
  cooked_leviathan: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#301d10" d="M1 4h2v1H1zM13 4h1v1H13zM0 5h1v1H0zM3 5h1v1H3zM11 5h2v1H11zM14 5h1v1H14zM0 6h1v1H0zM4 6h1v1H4zM9 6h2v1H9zM15 6h1v1H15zM5 7h4v1H5zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM1 9h2v1H1zM11 9h2v1H11zM14 9h1v1H14zM3 10h2v1H3zM9 10h2v1H9zM13 10h1v1H13zM5 11h4v1H5z"/><path fill="#858156" d="M1 5h2v1H1zM13 5h1v1H13zM1 6h1v1H1zM11 6h1v1H11zM13 6h2v1H13zM1 7h2v1H1zM10 7h2v1H10zM14 7h1v1H14zM1 8h2v1H1zM7 8h1v1H7zM10 8h2v1H10zM13 8h2v1H13zM7 9h1v1H7zM10 9h1v1H10zM13 9h1v1H13zM7 10h1v1H7z"/><path fill="#f2e6d0" d="M2 6h1v1H2z"/><path fill="#4a2410" d="M3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM9 7h1v1H9zM12 7h1v1H12zM3 8h1v1H3zM6 8h1v1H6zM9 8h1v1H9zM12 8h1v1H12zM3 9h1v1H3zM6 9h1v1H6zM9 9h1v1H9zM6 10h1v1H6z"/><path fill="#bf693b" d="M0 7h1v1H0z"/><path fill="#5a4d33" d="M4 7h1v1H4zM4 8h2v1H4zM8 8h1v1H8zM4 9h2v1H4zM8 9h1v1H8zM5 10h1v1H5zM8 10h1v1H8z"/><path fill="#b4ab78" d="M13 7h1v1H13z"/></svg>`,
  cooked_anglerfish: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#32190a" d="M3 2h3v1H3zM2 3h1v1H2zM6 3h1v1H6zM1 4h1v1H1zM3 4h3v1H3zM7 4h1v1H7zM0 5h1v1H0zM3 5h3v1H3zM7 5h1v1H7zM13 5h1v1H13zM1 6h3v1H1zM8 6h2v1H8zM12 6h1v1H12zM14 6h1v1H14zM2 7h1v1H2zM10 7h2v1H10zM13 7h1v1H13zM1 8h1v1H1zM13 8h1v1H13zM1 9h1v1H1zM13 9h1v1H13zM1 10h1v1H1zM11 10h1v1H11zM13 10h1v1H13zM1 11h1v1H1zM10 11h1v1H10zM12 11h1v1H12zM14 11h1v1H14zM2 12h1v1H2zM8 12h2v1H8zM13 12h1v1H13zM3 13h5v1H3z"/><path fill="#764c29" d="M3 3h3v1H3zM2 4h1v1H2zM6 4h1v1H6zM6 5h1v1H6z"/><path fill="#e6bb68" d="M1 5h2v1H1z"/><path fill="#361f11" d="M4 6h4v1H4zM3 7h2v1H3zM6 7h2v1H6zM9 7h1v1H9zM2 8h2v1H2zM10 8h1v1H10z"/><path fill="#3a2214" d="M13 6h1v1H13zM12 7h1v1H12zM11 8h2v1H11zM11 9h2v1H11zM12 10h1v1H12zM13 11h1v1H13z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#6b4221" d="M4 8h1v1H4zM7 8h2v1H7zM3 9h1v1H3z"/><path fill="#f2e6d0" d="M5 8h1v1H5z"/><path fill="#eed3a2" d="M2 9h1v1H2zM4 9h1v1H4zM3 11h1v1H3zM5 11h1v1H5z"/><path fill="#724927" d="M5 9h2v1H5zM8 9h2v1H8zM6 10h2v1H6z"/><path fill="#301609" d="M2 10h4v1H2z"/><path fill="#a06f3b" d="M8 10h3v1H8zM2 11h1v1H2zM4 11h1v1H4zM6 11h4v1H6zM3 12h5v1H3z"/></svg>`,
  cooked_kraken: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#37180a" d="M5 1h6v1H5zM4 2h1v1H4zM11 2h1v1H11zM3 3h1v1H3zM12 3h1v1H12zM3 4h1v1H3zM12 4h1v1H12zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM4 7h1v1H4zM11 7h1v1H11zM3 8h1v1H3zM7 8h1v1H7zM12 8h1v1H12zM2 9h1v1H2zM4 9h1v1H4zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM12 9h2v1H12zM2 10h1v1H2zM5 10h1v1H5zM7 10h2v1H7zM10 10h2v1H10zM1 11h2v1H1zM4 11h1v1H4zM7 11h2v1H7zM10 11h1v1H10zM12 11h1v1H12zM1 12h1v1H1zM4 12h2v1H4zM7 12h1v1H7zM11 12h2v1H11z"/><path fill="#4a2410" d="M5 2h1v1H5zM8 2h1v1H8zM6 3h1v1H6zM9 3h1v1H9z"/><path fill="#ba6836" d="M6 2h1v1H6zM4 3h1v1H4z"/><path fill="#873b1d" d="M7 2h1v1H7zM9 2h2v1H9zM5 3h1v1H5zM7 3h2v1H7zM10 3h1v1H10zM4 4h7v1H4zM6 5h3v1H6zM4 6h7v1H4zM6 7h4v1H6zM4 8h2v1H4zM8 8h1v1H8zM11 8h1v1H11zM3 9h1v1H3zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM11 9h1v1H11zM3 10h1v1H3zM6 10h1v1H6zM9 10h1v1H9zM12 10h1v1H12zM5 11h1v1H5zM11 11h1v1H11z"/><path fill="#49190d" d="M11 3h1v1H11zM11 4h1v1H11zM11 5h1v1H11zM11 6h1v1H11zM5 7h1v1H5zM10 7h1v1H10zM6 8h1v1H6zM9 8h2v1H9z"/><path fill="#efd0a2" d="M4 5h1v1H4zM9 5h1v1H9z"/><path fill="#f2e6d0" d="M5 5h1v1H5zM10 5h1v1H10z"/></svg>`,
   cooked_frozen_tuna: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#311d13" d="M6 3h2v1H6zM14 3h1v1H14zM4 4h2v1H4zM8 4h2v1H8zM13 4h1v1H13zM15 4h1v1H15zM3 5h1v1H3zM10 5h1v1H10zM13 5h1v1H13zM15 5h1v1H15zM2 6h1v1H2zM11 6h2v1H11zM14 6h1v1H14zM1 7h1v1H1zM11 7h1v1H11zM13 7h1v1H13zM0 8h1v1H0zM13 8h1v1H13zM0 9h1v1H0zM11 9h1v1H11zM13 9h1v1H13zM1 10h1v1H1zM10 10h1v1H10zM12 10h1v1H12zM14 10h1v1H14zM2 11h1v1H2zM8 11h2v1H8zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM3 12h6v1H3zM10 12h1v1H10zM13 12h1v1H13zM15 12h1v1H15zM9 13h1v1H9zM14 13h1v1H14z"/><path fill="#efd8ae" d="M6 4h1v1H6zM4 5h5v1H4zM3 6h2v1H3zM8 6h2v1H8zM2 7h1v1H2z"/><path fill="#5e4b39" d="M7 4h1v1H7zM9 5h1v1H9zM10 6h1v1H10zM10 11h1v1H10zM9 12h1v1H9z"/><path fill="#8a7453" d="M14 4h1v1H14zM14 5h1v1H14zM13 6h1v1H13zM12 7h1v1H12zM12 8h1v1H12zM12 9h1v1H12zM13 10h1v1H13zM14 11h1v1H14zM14 12h1v1H14z"/><path fill="#62503f" d="M5 6h3v1H5zM3 7h2v1H3zM10 7h1v1H10zM1 8h1v1H1z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#917b59" d="M6 7h2v1H6zM9 7h1v1H9zM2 8h1v1H2zM4 8h1v1H4z"/><path fill="#f2e6d0" d="M3 8h1v1H3z"/><path fill="#bba67a" d="M5 8h1v1H5zM7 8h2v1H7zM10 8h2v1H10zM2 9h5v1H2z"/><path fill="#e5d4ac" d="M1 9h1v1H1zM8 9h2v1H8zM2 10h8v1H2zM3 11h5v1H3z"/></svg>`,
  raw_deepfin: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#120920" d="M5 1h2v1H5zM4 2h1v1H4zM7 2h1v1H7zM4 3h1v1H4zM8 3h1v1H8zM4 4h1v1H4zM9 4h1v1H9zM4 5h1v1H4zM10 5h1v1H10zM3 6h1v1H3zM10 6h1v1H10zM14 6h1v1H14zM3 7h2v1H3zM11 7h1v1H11zM13 7h1v1H13zM15 7h1v1H15zM2 8h1v1H2zM11 8h2v1H11zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM10 11h3v1H10zM14 11h1v1H14zM3 12h2v1H3zM8 12h2v1H8zM13 12h1v1H13zM15 12h1v1H15zM5 13h3v1H5zM14 13h1v1H14z"/><path fill="#9a58dc" d="M5 2h2v1H5zM6 3h2v1H6zM6 4h1v1H6zM8 4h1v1H8zM5 5h2v1H5zM8 5h2v1H8zM4 6h6v1H4zM9 7h2v1H9zM14 7h1v1H14zM13 8h1v1H13zM12 9h2v1H12zM12 10h2v1H12zM13 11h1v1H13zM14 12h1v1H14z"/><path fill="#5e2a9a" d="M5 3h1v1H5zM5 4h1v1H5zM7 4h1v1H7zM7 5h1v1H7z"/><path fill="#3a1a62" d="M5 7h4v1H5zM3 8h5v1H3zM9 8h2v1H9zM2 9h1v1H2zM11 9h1v1H11z"/><path fill="#5a2a8e" d="M8 8h1v1H8zM4 9h4v1H4zM9 9h1v1H9z"/><path fill="#f0e4ff" d="M3 9h1v1H3z"/><path fill="#7a46b4" d="M8 9h1v1H8zM10 9h1v1H10zM3 10h5v1H3zM9 10h1v1H9z"/><path fill="#b48ae0" d="M2 10h1v1H2zM8 10h1v1H8zM10 10h2v1H10zM3 11h7v1H3zM5 12h3v1H5z"/></svg>`,
  cooked_deepfin: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#32180e" d="M5 1h2v1H5zM4 2h1v1H4zM7 2h1v1H7zM4 3h1v1H4zM8 3h1v1H8zM4 4h1v1H4zM9 4h1v1H9zM4 5h1v1H4zM10 5h1v1H10zM3 6h1v1H3zM10 6h1v1H10zM14 6h1v1H14zM3 7h2v1H3zM11 7h1v1H11zM13 7h1v1H13zM15 7h1v1H15zM2 8h1v1H2zM11 8h2v1H11zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM10 11h3v1H10zM14 11h1v1H14zM3 12h2v1H3zM8 12h2v1H8zM13 12h1v1H13zM15 12h1v1H15zM5 13h3v1H5zM14 13h1v1H14z"/><path fill="#a96864" d="M5 2h2v1H5zM6 3h2v1H6zM6 4h1v1H6zM8 4h1v1H8zM5 5h2v1H5zM8 5h2v1H8zM4 6h6v1H4zM9 7h2v1H9zM14 7h1v1H14zM13 8h1v1H13zM12 9h2v1H12zM12 10h2v1H12zM13 11h1v1H13zM14 12h1v1H14z"/><path fill="#713c42" d="M5 3h1v1H5zM5 4h1v1H5zM7 4h1v1H7zM7 5h1v1H7z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#3a1b26" d="M6 7h2v1H6zM3 8h3v1H3zM7 8h1v1H7zM10 8h1v1H10zM2 9h1v1H2zM11 9h1v1H11z"/><path fill="#703c3e" d="M8 8h1v1H8zM4 9h3v1H4zM9 9h1v1H9z"/><path fill="#f2e6d0" d="M3 9h1v1H3z"/><path fill="#7a454a" d="M8 9h1v1H8zM3 10h5v1H3zM9 10h1v1H9z"/><path fill="#ca957b" d="M2 10h1v1H2zM8 10h1v1H8zM10 10h2v1H10zM3 11h7v1H3zM5 12h3v1H5z"/></svg>`,
  raw_razorjaw: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#06120a" d="M7 2h1v1H7zM6 3h1v1H6zM8 3h1v1H8zM5 4h1v1H5zM9 4h1v1H9zM4 5h2v1H4zM9 5h1v1H9zM14 5h1v1H14zM2 6h2v1H2zM10 6h1v1H10zM13 6h1v1H13zM15 6h1v1H15zM1 7h1v1H1zM11 7h2v1H11zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM0 10h1v1H0zM10 10h3v1H10zM14 10h1v1H14zM0 11h1v1H0zM4 11h2v1H4zM8 11h2v1H8zM13 11h1v1H13zM15 11h1v1H15zM1 12h3v1H1zM6 12h2v1H6zM14 12h1v1H14z"/><path fill="#163a20" d="M7 3h1v1H7zM6 4h3v1H6z"/><path fill="#0f2a16" d="M6 5h3v1H6zM4 6h6v1H4zM3 7h1v1H3zM10 7h1v1H10zM11 8h1v1H11z"/><path fill="#245a32" d="M14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14z"/><path fill="#1e4a2a" d="M2 7h1v1H2zM5 7h5v1H5zM2 8h1v1H2zM1 10h3v1H1zM1 11h3v1H1z"/><path fill="#7dff9a" d="M4 7h1v1H4z"/><path fill="#2e6a3c" d="M3 8h8v1H3zM6 9h2v1H6z"/><path fill="#f2f6ea" d="M1 9h3v1H1z"/><path fill="#4e8a58" d="M4 9h2v1H4zM8 9h4v1H8zM4 10h6v1H4zM6 11h2v1H6z"/></svg>`,
  cooked_razorjaw: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#301a0a" d="M7 2h1v1H7zM6 3h1v1H6zM8 3h1v1H8zM5 4h1v1H5zM9 4h1v1H9zM4 5h2v1H4zM9 5h1v1H9zM14 5h1v1H14zM2 6h2v1H2zM10 6h1v1H10zM13 6h1v1H13zM15 6h1v1H15zM1 7h1v1H1zM11 7h2v1H11zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM0 10h1v1H0zM10 10h3v1H10zM14 10h1v1H14zM0 11h1v1H0zM4 11h2v1H4zM8 11h2v1H8zM13 11h1v1H13zM15 11h1v1H15zM1 12h3v1H1zM6 12h2v1H6zM14 12h1v1H14z"/><path fill="#2e2611" d="M7 3h1v1H7zM6 4h3v1H6z"/><path fill="#2c200e" d="M6 5h3v1H6zM4 6h6v1H4zM3 7h1v1H3zM10 7h1v1H10zM11 8h1v1H11z"/><path fill="#5e4b20" d="M14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14z"/><path fill="#5d461e" d="M2 7h1v1H2zM6 7h2v1H6zM9 7h1v1H9zM2 8h1v1H2zM1 10h3v1H1zM1 11h3v1H1z"/><path fill="#ccc06c" d="M4 7h1v1H4z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#625024" d="M3 8h3v1H3zM7 8h2v1H7zM10 8h1v1H10zM6 9h1v1H6z"/><path fill="#eed7a7" d="M1 9h3v1H1z"/><path fill="#91783a" d="M4 9h2v1H4zM8 9h2v1H8zM11 9h1v1H11zM4 10h6v1H4zM6 11h2v1H6z"/></svg>`,
  raw_abyssal_angler: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#08061a" d="M3 1h3v1H3zM2 2h1v1H2zM6 2h1v1H6zM1 3h1v1H1zM3 3h3v1H3zM7 3h1v1H7zM0 4h1v1H0zM3 4h1v1H3zM6 4h1v1H6zM8 4h1v1H8zM0 5h1v1H0zM3 5h4v1H3zM8 5h1v1H8zM14 5h1v1H14zM1 6h3v1H1zM9 6h2v1H9zM13 6h1v1H13zM15 6h1v1H15zM2 7h1v1H2zM11 7h2v1H11zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM12 10h1v1H12zM14 10h1v1H14zM1 11h1v1H1zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM2 12h1v1H2zM9 12h2v1H9zM14 12h1v1H14zM3 13h6v1H3z"/><path fill="#4a3e7a" d="M3 2h3v1H3zM2 3h1v1H2zM6 3h1v1H6zM7 4h1v1H7zM7 5h1v1H7z"/><path fill="#5ff2ff" d="M1 4h2v1H1zM1 5h2v1H1zM8 8h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 11h1v1H9z"/><path fill="#1a1238" d="M4 6h5v1H4zM3 7h8v1H3zM2 8h2v1H2zM11 8h1v1H11z"/><path fill="#2a1e5a" d="M14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14z"/><path fill="#2a1e52" d="M4 8h1v1H4zM6 8h2v1H6zM9 8h2v1H9zM2 9h1v1H2z"/><path fill="#9be7ff" d="M5 8h1v1H5z"/><path fill="#e8f6ff" d="M3 9h1v1H3zM5 9h1v1H5zM2 11h1v1H2zM4 11h1v1H4z"/><path fill="#3c2c6e" d="M4 9h1v1H4zM6 9h4v1H6zM11 9h1v1H11zM6 10h1v1H6zM8 10h1v1H8z"/><path fill="#05030c" d="M2 10h4v1H2z"/><path fill="#55408e" d="M9 10h3v1H9zM3 11h1v1H3zM5 11h4v1H5zM10 11h1v1H10zM3 12h6v1H3z"/></svg>`,
  cooked_abyssal_angler: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#30180d" d="M3 1h3v1H3zM2 2h1v1H2zM6 2h1v1H6zM1 3h1v1H1zM3 3h3v1H3zM7 3h1v1H7zM0 4h1v1H0zM3 4h1v1H3zM6 4h1v1H6zM8 4h1v1H8zM0 5h1v1H0zM3 5h4v1H3zM8 5h1v1H8zM14 5h1v1H14zM1 6h3v1H1zM9 6h2v1H9zM13 6h1v1H13zM15 6h1v1H15zM2 7h1v1H2zM11 7h2v1H11zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM12 10h1v1H12zM14 10h1v1H14zM1 11h1v1H1zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM2 12h1v1H2zM9 12h2v1H9zM14 12h1v1H14zM3 13h6v1H3z"/><path fill="#6b4237" d="M3 2h3v1H3zM2 3h1v1H2zM6 3h1v1H6zM7 4h1v1H7zM7 5h1v1H7z"/><path fill="#c6bd80" d="M1 4h2v1H1zM1 5h2v1H1zM8 8h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 11h1v1H9z"/><path fill="#301919" d="M4 6h5v1H4zM3 7h2v1H3zM6 7h2v1H6zM9 7h2v1H9zM2 8h2v1H2zM11 8h1v1H11z"/><path fill="#351d24" d="M14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7z"/><path fill="#351d21" d="M4 8h1v1H4zM7 8h1v1H7zM10 8h1v1H10zM2 9h1v1H2z"/><path fill="#f2e6d0" d="M5 8h1v1H5z"/><path fill="#ebd7ae" d="M3 9h1v1H3zM5 9h1v1H5zM2 11h1v1H2zM4 11h1v1H4z"/><path fill="#663c34" d="M4 9h1v1H4zM6 9h1v1H6zM8 9h2v1H8zM11 9h1v1H11zM6 10h1v1H6zM8 10h1v1H8z"/><path fill="#29140b" d="M2 10h4v1H2z"/><path fill="#6e433e" d="M9 10h3v1H9zM3 11h1v1H3zM5 11h4v1H5zM10 11h1v1H10zM3 12h6v1H3z"/></svg>`,
  raw_relicfin: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#04201e" d="M6 2h1v1H6zM5 3h1v1H5zM7 3h1v1H7zM5 4h1v1H5zM8 4h1v1H8zM14 4h1v1H14zM4 5h1v1H4zM9 5h1v1H9zM13 5h1v1H13zM15 5h1v1H15zM3 6h1v1H3zM10 6h1v1H10zM13 6h1v1H13zM15 6h1v1H15zM2 7h1v1H2zM11 7h2v1H11zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM11 10h2v1H11zM14 10h1v1H14zM2 11h2v1H2zM9 11h2v1H9zM13 11h1v1H13zM15 11h1v1H15zM4 12h2v1H4zM8 12h1v1H8zM13 12h1v1H13zM15 12h1v1H15zM6 13h2v1H6zM14 13h1v1H14z"/><path fill="#e0b23a" d="M6 3h1v1H6zM6 4h2v1H6zM5 5h1v1H5zM8 5h1v1H8zM14 5h1v1H14zM14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14zM6 12h2v1H6zM14 12h1v1H14z"/><path fill="#0a5650" d="M6 5h2v1H6zM4 6h6v1H4zM3 7h3v1H3zM8 7h1v1H8zM10 7h1v1H10zM2 8h1v1H2zM11 8h1v1H11z"/><path fill="#0f7a72" d="M6 7h2v1H6zM9 7h1v1H9zM4 8h2v1H4zM8 8h1v1H8zM10 8h1v1H10z"/><path fill="#021412" d="M3 8h1v1H3z"/><path fill="#25a598" d="M6 8h2v1H6zM9 8h1v1H9zM2 9h1v1H2z"/><path fill="#f0c64a" d="M3 9h9v1H3z"/><path fill="#7ce0d2" d="M2 10h9v1H2zM4 11h5v1H4z"/></svg>`,
  cooked_relicfin: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2f1d0e" d="M6 2h1v1H6zM5 3h1v1H5zM7 3h1v1H7zM5 4h1v1H5zM8 4h1v1H8zM14 4h1v1H14zM4 5h1v1H4zM9 5h1v1H9zM13 5h1v1H13zM15 5h1v1H15zM3 6h1v1H3zM10 6h1v1H10zM13 6h1v1H13zM15 6h1v1H15zM2 7h1v1H2zM11 7h2v1H11zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM11 10h2v1H11zM14 10h1v1H14zM2 11h2v1H2zM9 11h2v1H9zM13 11h1v1H13zM15 11h1v1H15zM4 12h2v1H4zM8 12h1v1H8zM13 12h1v1H13zM15 12h1v1H15zM6 13h2v1H6zM14 13h1v1H14z"/><path fill="#d8a246" d="M6 3h1v1H6zM6 4h2v1H6zM5 5h1v1H5zM8 5h1v1H8zM14 5h1v1H14zM14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14zM6 12h2v1H6zM14 12h1v1H14z"/><path fill="#564a2a" d="M6 5h2v1H6zM4 6h6v1H4zM3 7h2v1H3zM10 7h1v1H10zM2 8h1v1H2zM11 8h1v1H11z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#585535" d="M6 7h2v1H6zM9 7h1v1H9zM4 8h2v1H4zM8 8h1v1H8zM10 8h1v1H10z"/><path fill="#f2e6d0" d="M3 8h1v1H3z"/><path fill="#84814f" d="M7 8h1v1H7zM2 9h1v1H2z"/><path fill="#dda84b" d="M3 9h4v1H3zM8 9h2v1H8zM11 9h1v1H11z"/><path fill="#b8b077" d="M2 10h9v1H2zM4 11h5v1H4z"/></svg>`,
  raw_gravemaw: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1010" d="M6 3h1v1H6zM8 3h1v1H8zM5 4h1v1H5zM7 4h1v1H7zM9 4h2v1H9zM14 4h1v1H14zM3 5h3v1H3zM9 5h1v1H9zM11 5h1v1H11zM13 5h1v1H13zM15 5h1v1H15zM2 6h1v1H2zM10 6h1v1H10zM13 6h1v1H13zM15 6h1v1H15zM1 7h1v1H1zM11 7h2v1H11zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM0 10h1v1H0zM11 10h2v1H11zM14 10h1v1H14zM1 11h1v1H1zM9 11h2v1H9zM13 11h1v1H13zM15 11h1v1H15zM2 12h7v1H2zM13 12h1v1H13zM15 12h1v1H15zM14 13h1v1H14z"/><path fill="#6a7a78" d="M6 4h1v1H6zM8 4h1v1H8zM10 5h1v1H10z"/><path fill="#1c2a2c" d="M6 5h3v1H6zM6 6h1v1H6zM8 6h1v1H8zM10 7h1v1H10zM11 8h1v1H11z"/><path fill="#2a3a3c" d="M14 5h1v1H14zM14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14zM14 12h1v1H14z"/><path fill="#ddd5bd" d="M3 6h3v1H3zM2 7h1v1H2zM5 7h1v1H5zM1 8h5v1H1zM5 9h1v1H5zM1 10h1v1H1zM3 10h1v1H3zM5 10h1v1H5zM2 11h4v1H2z"/><path fill="#bdb6a0" d="M7 6h1v1H7zM9 6h1v1H9zM7 7h1v1H7zM9 7h1v1H9zM7 8h1v1H7zM9 8h1v1H9zM7 9h1v1H7zM9 9h1v1H9zM7 10h1v1H7zM9 10h1v1H9z"/><path fill="#f4f0e0" d="M3 7h2v1H3z"/><path fill="#2c3e40" d="M6 7h1v1H6zM8 7h1v1H8zM10 8h1v1H10z"/><path fill="#3c5254" d="M6 8h1v1H6zM8 8h1v1H8zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10z"/><path fill="#f4f0e0" d="M1 9h1v1H1zM3 9h1v1H3zM2 10h1v1H2zM4 10h1v1H4z"/><path fill="#140808" d="M2 9h1v1H2zM4 9h1v1H4z"/><path fill="#5a7072" d="M11 9h1v1H11zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10zM6 11h3v1H6z"/></svg>`,
  cooked_gravemaw: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#301a0b" d="M6 3h1v1H6zM8 3h1v1H8zM5 4h1v1H5zM7 4h1v1H7zM9 4h2v1H9zM14 4h1v1H14zM3 5h3v1H3zM9 5h1v1H9zM11 5h1v1H11zM13 5h1v1H13zM15 5h1v1H15zM2 6h1v1H2zM10 6h1v1H10zM13 6h1v1H13zM15 6h1v1H15zM1 7h1v1H1zM11 7h2v1H11zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM0 10h1v1H0zM11 10h2v1H11zM14 10h1v1H14zM1 11h1v1H1zM9 11h2v1H9zM13 11h1v1H13zM15 11h1v1H15zM2 12h7v1H2zM13 12h1v1H13zM15 12h1v1H15zM14 13h1v1H14z"/><path fill="#9a7344" d="M6 4h1v1H6zM8 4h1v1H8zM10 5h1v1H10z"/><path fill="#302015" d="M6 5h3v1H6zM6 6h1v1H6zM8 6h1v1H8zM10 7h1v1H10zM11 8h1v1H11z"/><path fill="#604124" d="M14 5h1v1H14zM14 6h1v1H14zM13 7h1v1H13zM12 8h2v1H12zM12 9h2v1H12zM13 10h1v1H13zM14 11h1v1H14zM14 12h1v1H14z"/><path fill="#e7cc99" d="M3 6h3v1H3zM2 7h1v1H2zM1 8h5v1H1zM5 9h1v1H5zM1 10h1v1H1zM3 10h1v1H3zM5 10h1v1H5zM2 11h4v1H2z"/><path fill="#cda367" d="M7 6h1v1H7zM9 6h1v1H9zM7 7h1v1H7zM9 7h1v1H9zM7 8h1v1H7zM9 9h1v1H9zM7 10h1v1H7zM9 10h1v1H9z"/><path fill="#f2e6d0" d="M3 7h2v1H3z"/><path fill="#4a2410" d="M5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#614225" d="M6 7h1v1H6zM10 8h1v1H10z"/><path fill="#66482b" d="M8 8h1v1H8zM6 9h1v1H6zM8 9h1v1H8z"/><path fill="#efd5a4" d="M1 9h1v1H1zM3 9h1v1H3zM2 10h1v1H2zM4 10h1v1H4z"/><path fill="#2e1609" d="M2 9h1v1H2zM4 9h1v1H4z"/><path fill="#947042" d="M11 9h1v1H11zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10zM6 11h3v1H6z"/></svg>`,
  aeonite_ore: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#03110f" d="M5 2h1v1H5zM4 3h1v1H4zM6 3h1v1H6zM11 3h1v1H11zM4 4h1v1H4zM7 4h1v1H7zM10 4h1v1H10zM12 4h1v1H12zM3 5h2v1H3zM8 5h1v1H8zM10 5h1v1H10zM13 5h1v1H13zM2 6h1v1H2zM4 6h2v1H4zM8 6h3v1H8zM13 6h1v1H13zM2 7h1v1H2zM5 7h2v1H5zM8 7h1v1H8zM10 7h1v1H10zM13 7h1v1H13zM1 8h2v1H1zM5 8h1v1H5zM7 8h2v1H7zM11 8h4v1H11zM1 9h1v1H1zM3 9h2v1H3zM14 9h1v1H14zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h2v1H2zM12 13h2v1H12zM4 14h8v1H4z"/><path fill="#d8fff6" d="M5 3h1v1H5zM11 4h1v1H11zM3 6h1v1H3z"/><path fill="#5eead4" d="M5 4h1v1H5zM5 5h1v1H5zM11 5h1v1H11zM11 6h1v1H11zM3 7h1v1H3z"/><path fill="#14a394" d="M6 4h1v1H6zM6 5h1v1H6zM12 5h1v1H12zM6 6h1v1H6zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4z"/><path fill="#0f665e" d="M7 5h1v1H7zM7 6h1v1H7zM12 6h1v1H12zM7 7h1v1H7zM12 7h1v1H12zM3 8h1v1H3z"/><path fill="#3e5861" d="M9 7h1v1H9zM6 8h1v1H6zM2 9h1v1H2zM5 9h1v1H5zM1 10h2v1H1zM2 11h1v1H2z"/><path fill="#2b434b" d="M9 8h2v1H9zM6 9h5v1H6zM3 10h5v1H3zM1 11h1v1H1zM3 11h3v1H3zM2 12h2v1H2z"/><path fill="#1d3238" d="M11 9h3v1H11zM8 10h6v1H8zM6 11h6v1H6zM4 12h6v1H4zM4 13h4v1H4z"/><path fill="#13252a" d="M14 10h1v1H14zM12 11h3v1H12zM10 12h4v1H10zM8 13h4v1H8z"/></svg>`,
  aeonite_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#86f2e0" d="M5 6h9v1H5zM6 7h7v1H6z"/><path fill="#eafff9" d="M4 7h2v1H4zM7 9h1v1H7zM9 9h1v1H9zM8 10h1v1H8z"/><path fill="#0f7a6e" d="M13 7h1v1H13zM3 11h9v1H3z"/><path fill="#3ed0ba" d="M3 8h9v1H3z"/><path fill="#0a4e48" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#1ba494" d="M3 9h4v1H3zM8 9h1v1H8zM10 9h2v1H10zM3 10h5v1H3zM9 10h3v1H9z"/></svg>`,
  aeonwood: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#031512" d="M2 4h12v1H2zM1 5h1v1H1zM14 5h1v1H14zM0 6h1v1H0zM15 6h1v1H15zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h12v1H2z"/><path fill="#0a2a26" d="M2 5h1v1H2zM4 5h1v1H4zM1 6h1v1H1zM5 6h1v1H5zM1 7h1v1H1zM5 7h1v1H5zM1 9h1v1H1zM5 9h1v1H5zM1 10h1v1H1zM5 10h4v1H5zM10 10h5v1H10zM2 11h1v1H2zM4 11h10v1H4z"/><path fill="#b5fff1" d="M3 5h1v1H3zM2 6h3v1H2zM2 7h1v1H2zM1 8h1v1H1zM5 8h1v1H5zM2 10h3v1H2zM3 11h1v1H3z"/><path fill="#2dd4bf" d="M5 5h9v1H5z"/><path fill="#1f6f66" d="M6 6h4v1H6zM11 6h4v1H11zM6 7h1v1H6zM9 7h6v1H9z"/><path fill="#fbbf24" d="M10 6h1v1H10z"/><path fill="#14a394" d="M3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3z"/><path fill="#5eead4" d="M4 7h1v1H4zM2 8h1v1H2zM4 8h1v1H4zM2 9h1v1H2zM4 9h1v1H4z"/><path fill="#0d3a35" d="M7 7h2v1H7zM11 9h2v1H11zM9 10h1v1H9z"/><path fill="#134e48" d="M6 8h9v1H6zM6 9h5v1H6zM13 9h2v1H13z"/></svg>`,
  ruin_bone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#06201c" d="M10 0h1v1H10zM9 1h1v1H9zM11 1h2v1H11zM8 2h1v1H8zM13 2h1v1H13zM8 3h1v1H8zM14 3h1v1H14zM8 4h1v1H8zM14 4h1v1H14zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM14 6h1v1H14zM5 7h1v1H5zM11 7h3v1H11zM2 8h3v1H2zM10 8h1v1H10zM1 9h1v1H1zM9 9h1v1H9zM0 10h1v1H0zM8 10h1v1H8zM1 11h1v1H1zM7 11h1v1H7zM1 12h1v1H1zM7 12h1v1H7zM2 13h1v1H2zM7 13h1v1H7zM3 14h4v1H3z"/><path fill="#d8ece6" d="M10 1h1v1H10zM9 2h1v1H9zM12 3h1v1H12zM11 4h1v1H11zM2 9h1v1H2zM1 10h1v1H1zM4 11h1v1H4zM3 12h1v1H3z"/><path fill="#b4d4cc" d="M10 2h3v1H10zM9 3h2v1H9zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM11 5h2v1H11zM7 6h2v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h3v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM2 12h1v1H2zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#8ab4aa" d="M11 3h1v1H11zM10 4h1v1H10zM13 5h1v1H13zM12 6h1v1H12zM4 10h2v1H4zM3 11h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#628e84" d="M13 3h1v1H13zM10 6h1v1H10zM13 6h1v1H13zM9 7h2v1H9zM8 8h2v1H8zM7 9h2v1H7zM6 10h2v1H6zM3 13h1v1H3zM6 13h1v1H6z"/><path fill="#2dd4bf" d="M10 5h1v1H10zM9 6h1v1H9zM7 8h1v1H7zM6 9h1v1H6z"/><path fill="#fbbf24" d="M8 7h1v1H8z"/></svg>`,
  wraith_bone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1a12" d="M10 0h1v1H10zM9 1h1v1H9zM11 1h2v1H11zM8 2h1v1H8zM13 2h1v1H13zM8 3h1v1H8zM8 4h1v1H8zM14 4h1v1H14zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM14 6h1v1H14zM5 7h1v1H5zM11 7h3v1H11zM2 8h3v1H2zM10 8h1v1H10zM1 9h1v1H1zM9 9h1v1H9zM0 10h1v1H0zM8 10h1v1H8zM1 11h1v1H1zM7 11h1v1H7zM1 12h1v1H1zM7 12h1v1H7zM7 13h1v1H7zM3 14h4v1H3z"/><path fill="#eafff2" d="M10 1h1v1H10zM9 2h1v1H9zM12 3h1v1H12zM11 4h1v1H11zM2 9h1v1H2zM1 10h1v1H1zM4 11h1v1H4zM3 12h1v1H3z"/><path fill="#86efac" d="M13 1h1v1H13zM14 2h1v1H14zM13 3h1v1H13zM2 13h1v1H2zM1 14h1v1H1z"/><path fill="#c8f0d8" d="M10 2h3v1H10zM9 3h2v1H9zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM11 5h2v1H11zM7 6h2v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h3v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM2 12h1v1H2zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#9ad8b4" d="M11 3h1v1H11zM10 4h1v1H10zM10 5h1v1H10zM13 5h1v1H13zM9 6h1v1H9zM12 6h1v1H12zM8 7h1v1H8zM7 8h1v1H7zM6 9h1v1H6zM4 10h2v1H4zM3 11h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#6aaa88" d="M10 6h1v1H10zM13 6h1v1H13zM9 7h2v1H9zM8 8h2v1H8zM7 9h2v1H7zM6 10h2v1H6zM3 13h1v1H3zM6 13h1v1H6z"/></svg>`,
  abyssal_scale: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M6 1h4v1H6zM5 2h1v1H5zM10 2h1v1H10zM3 3h2v1H3zM11 3h2v1H11zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM3 10h1v1H3zM12 10h1v1H12zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h1v1H6zM9 13h1v1H9zM7 14h2v1H7z"/><path fill="#a88aff" d="M6 2h3v1H6zM5 3h3v1H5zM3 4h3v1H3zM3 5h1v1H3z"/><path fill="#7a52d8" d="M9 2h1v1H9zM8 3h3v1H8zM6 4h2v1H6zM9 4h2v1H9zM4 5h4v1H4zM3 6h2v1H3zM6 6h2v1H6zM3 7h3v1H3zM3 8h1v1H3z"/><path fill="#2a1458" d="M8 4h1v1H8zM8 5h1v1H8zM8 6h1v1H8zM8 7h1v1H8zM8 8h1v1H8zM8 9h1v1H8zM12 9h1v1H12zM8 10h1v1H8zM10 10h2v1H10zM8 11h3v1H8zM7 12h3v1H7zM7 13h2v1H7z"/><path fill="#5a2fb0" d="M11 4h2v1H11zM9 5h4v1H9zM9 6h2v1H9zM12 6h1v1H12zM6 7h2v1H6zM9 7h2v1H9zM4 8h2v1H4zM7 8h1v1H7zM3 9h5v1H3zM4 10h2v1H4z"/><path fill="#3e1f7a" d="M5 6h1v1H5zM11 6h1v1H11zM11 7h2v1H11zM6 8h1v1H6zM9 8h4v1H9zM9 9h3v1H9zM6 10h2v1H6zM9 10h1v1H9zM5 11h3v1H5zM6 12h1v1H6z"/></svg>`,
  aeon_scale: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M6 1h4v1H6zM5 2h1v1H5zM10 2h1v1H10zM3 3h2v1H3zM11 3h2v1H11zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM14 5h1v1H14zM2 6h1v1H2zM14 6h1v1H14zM2 7h1v1H2zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM13 9h1v1H13zM3 10h1v1H3zM12 10h1v1H12zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h1v1H6zM9 13h1v1H9zM7 14h2v1H7z"/><path fill="#86f2e0" d="M6 2h3v1H6zM5 3h3v1H5zM3 4h3v1H3z"/><path fill="#2ed4bf" d="M9 2h1v1H9zM8 3h3v1H8zM6 4h2v1H6zM9 4h2v1H9zM4 5h4v1H4zM4 6h4v1H4zM4 7h2v1H4z"/><path fill="#0f665e" d="M8 4h1v1H8zM8 5h1v1H8zM8 6h1v1H8zM8 7h1v1H8zM11 7h2v1H11zM8 8h5v1H8zM8 9h4v1H8zM6 10h4v1H6zM5 11h4v1H5zM6 12h1v1H6z"/><path fill="#14a394" d="M11 4h2v1H11zM9 5h4v1H9zM9 6h4v1H9zM6 7h2v1H6zM9 7h2v1H9zM4 8h4v1H4zM3 9h5v1H3zM4 10h2v1H4z"/><path fill="#e0b23a" d="M3 5h1v1H3zM13 5h1v1H13zM3 6h1v1H3zM13 6h1v1H13zM3 7h1v1H3zM13 7h1v1H13zM3 8h1v1H3zM13 8h1v1H13z"/><path fill="#06302b" d="M12 9h1v1H12zM10 10h2v1H10zM9 11h2v1H9zM7 12h3v1H7zM7 13h2v1H7z"/></svg>`,
  deep_crystal: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#04081a" d="M7 0h1v1H7zM6 1h1v1H6zM8 1h1v1H8zM5 2h1v1H5zM9 2h1v1H9zM4 3h1v1H4zM10 3h1v1H10zM3 4h1v1H3zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h1v1H6zM9 13h1v1H9zM7 14h2v1H7z"/><path fill="#8ab4ff" d="M7 1h1v1H7zM6 2h2v1H6zM5 3h3v1H5zM4 4h2v1H4zM7 4h1v1H7z"/><path fill="#0c1a4a" d="M8 2h1v1H8zM8 3h1v1H8zM8 4h1v1H8zM8 5h1v1H8zM8 6h1v1H8zM8 7h1v1H8zM8 8h1v1H8zM8 9h1v1H8zM8 10h1v1H8zM8 11h1v1H8zM8 12h1v1H8zM8 13h1v1H8z"/><path fill="#2450b4" d="M9 3h1v1H9zM9 4h2v1H9z"/><path fill="#e0ecff" d="M6 4h1v1H6z"/><path fill="#3a78e0" d="M4 5h4v1H4zM4 6h4v1H4zM4 7h4v1H4zM4 8h4v1H4zM4 9h4v1H4zM4 10h4v1H4zM5 11h3v1H5zM6 12h2v1H6zM7 13h1v1H7z"/><path fill="#16307a" d="M9 5h3v1H9zM9 6h3v1H9zM9 7h3v1H9zM9 8h3v1H9zM9 9h3v1H9zM9 10h3v1H9zM9 11h2v1H9zM9 12h1v1H9z"/></svg>`,
  deep_shard: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#04081a" d="M11 1h2v1H11zM10 2h1v1H10zM13 2h1v1H13zM10 3h1v1H10zM13 3h1v1H13zM9 4h1v1H9zM13 4h1v1H13zM8 5h1v1H8zM13 5h1v1H13zM8 6h1v1H8zM12 6h1v1H12zM7 7h1v1H7zM12 7h1v1H12zM6 8h1v1H6zM11 8h1v1H11zM5 9h1v1H5zM11 9h1v1H11zM4 10h1v1H4zM10 10h1v1H10zM4 11h1v1H4zM10 11h1v1H10zM3 12h1v1H3zM9 12h1v1H9zM3 13h1v1H3zM7 13h2v1H7zM4 14h3v1H4z"/><path fill="#3a78e0" d="M11 2h2v1H11zM10 4h1v1H10zM9 5h1v1H9z"/><path fill="#8ab4ff" d="M11 3h1v1H11zM10 5h1v1H10zM9 7h1v1H9zM8 9h1v1H8z"/><path fill="#16307a" d="M12 3h1v1H12zM11 4h2v1H11zM11 5h2v1H11zM9 6h3v1H9zM8 7h1v1H8zM10 7h2v1H10zM7 8h4v1H7zM6 9h2v1H6zM9 9h2v1H9zM5 10h5v1H5zM5 11h5v1H5zM4 12h5v1H4zM4 13h3v1H4z"/></svg>`,
  relic_shard: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#04120f" d="M7 1h3v1H7zM4 2h3v1H4zM10 2h1v1H10zM3 3h1v1H3zM11 3h1v1H11zM2 4h1v1H2zM12 4h1v1H12zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM1 9h1v1H1zM13 9h1v1H13zM2 10h1v1H2zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM8 13h3v1H8zM6 14h2v1H6z"/><path fill="#7a9a9e" d="M7 2h3v1H7zM4 3h4v1H4zM3 4h3v1H3zM3 5h2v1H3z"/><path fill="#56717a" d="M8 3h3v1H8zM6 4h6v1H6zM5 5h5v1H5zM3 6h3v1H3zM3 7h4v1H3zM3 8h2v1H3zM2 9h1v1H2z"/><path fill="#3e5658" d="M10 5h3v1H10zM9 6h4v1H9zM7 7h1v1H7zM9 7h3v1H9zM5 8h3v1H5zM3 9h6v1H3zM3 10h4v1H3zM4 11h1v1H4z"/><path fill="#f0c64a" d="M6 6h2v1H6zM8 7h1v1H8zM8 8h3v1H8zM7 10h3v1H7z"/><path fill="#ffe38a" d="M8 6h1v1H8z"/><path fill="#2c3e40" d="M12 7h1v1H12zM11 8h2v1H11zM9 9h4v1H9zM10 10h2v1H10zM5 11h5v1H5zM5 12h3v1H5zM6 13h1v1H6z"/><path fill="#1c2a2c" d="M10 11h2v1H10zM8 12h3v1H8zM7 13h1v1H7z"/></svg>`,
  aeon_crystal: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h1v1H7zM6 1h1v1H6zM8 1h1v1H8zM5 2h1v1H5zM9 2h1v1H9zM4 3h1v1H4zM10 3h1v1H10zM3 4h1v1H3zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h1v1H6zM9 13h1v1H9zM7 14h2v1H7z"/><path fill="#86f2e0" d="M7 1h1v1H7zM6 2h2v1H6zM5 3h3v1H5zM4 4h4v1H4z"/><path fill="#14a394" d="M8 2h1v1H8zM8 3h2v1H8zM8 4h3v1H8z"/><path fill="#2ed4bf" d="M4 5h4v1H4zM4 6h4v1H4zM4 7h3v1H4zM4 8h3v1H4zM4 9h3v1H4zM4 10h4v1H4zM5 11h3v1H5zM6 12h2v1H6zM7 13h1v1H7z"/><path fill="#0f665e" d="M8 5h4v1H8zM8 6h4v1H8zM9 7h3v1H9zM9 8h3v1H9zM9 9h3v1H9zM8 10h4v1H8zM8 11h3v1H8zM8 12h2v1H8zM8 13h1v1H8z"/><path fill="#ffe38a" d="M7 7h1v1H7z"/><path fill="#f0c64a" d="M8 7h1v1H8zM7 8h2v1H7zM7 9h2v1H7z"/></svg>`,
  gem_ruby: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1e0408" d="M5 2h6v1H5zM4 3h1v1H4zM11 3h1v1H11zM3 4h1v1H3zM12 4h1v1H12zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM3 10h1v1H3zM12 10h1v1H12zM4 11h1v1H4zM11 11h1v1H11zM5 12h6v1H5z"/><path fill="#ff8a8a" d="M5 3h3v1H5zM4 4h1v1H4zM6 4h2v1H6zM3 5h4v1H3z"/><path fill="#e0303a" d="M8 3h3v1H8zM8 4h3v1H8zM7 5h4v1H7zM3 6h7v1H3zM3 7h6v1H3zM5 8h4v1H5zM7 9h2v1H7z"/><path fill="#ffffff" d="M5 4h1v1H5z"/><path fill="#a8141e" d="M11 4h1v1H11zM11 5h2v1H11zM10 6h3v1H10zM9 7h3v1H9zM3 8h2v1H3zM9 8h2v1H9zM3 9h4v1H3zM9 9h1v1H9zM4 10h4v1H4zM5 11h2v1H5z"/><path fill="#6a0a10" d="M12 7h1v1H12zM11 8h2v1H11zM10 9h3v1H10zM8 10h4v1H8zM7 11h4v1H7z"/></svg>`,
  gem_sapphire: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#04081e" d="M3 2h10v1H3zM2 3h1v1H2zM13 3h1v1H13zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#8ab4ff" d="M3 3h5v1H3zM3 4h1v1H3zM5 4h3v1H5zM3 5h2v1H3zM3 6h1v1H3zM3 7h1v1H3zM6 7h1v1H6z"/><path fill="#2a5adc" d="M8 3h4v1H8zM8 4h4v1H8zM11 5h1v1H11zM5 6h6v1H5zM5 7h1v1H5zM7 7h4v1H7zM3 8h1v1H3zM5 8h5v1H5zM3 9h1v1H3zM3 10h2v1H3z"/><path fill="#1a3a9e" d="M12 3h1v1H12zM12 4h1v1H12zM12 5h1v1H12zM12 6h1v1H12zM12 7h1v1H12zM10 8h1v1H10zM12 8h1v1H12zM12 9h1v1H12zM5 10h6v1H5zM12 10h1v1H12zM3 11h5v1H3zM12 11h1v1H12z"/><path fill="#ffffff" d="M4 4h1v1H4z"/><path fill="#0e2266" d="M5 5h6v1H5zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h8v1H4zM11 10h1v1H11zM8 11h4v1H8z"/></svg>`,
  gem_emerald: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021a0c" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h8v1H4z"/><path fill="#7cf0a8" d="M4 3h4v1H4zM3 4h1v1H3zM3 5h1v1H3zM6 5h3v1H6zM3 6h1v1H3zM6 6h1v1H6z"/><path fill="#16a856" d="M8 3h4v1H8zM11 4h1v1H11zM5 5h1v1H5zM9 5h2v1H9zM5 6h1v1H5zM7 6h3v1H7zM3 7h1v1H3zM5 7h5v1H5zM3 8h1v1H3zM5 8h4v1H5zM3 9h1v1H3zM3 10h2v1H3z"/><path fill="#ffffff" d="M4 4h1v1H4z"/><path fill="#064a24" d="M5 4h6v1H5zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h8v1H4zM10 10h2v1H10zM9 11h3v1H9z"/><path fill="#0c7a3c" d="M12 4h1v1H12zM12 5h1v1H12zM10 6h1v1H10zM12 6h1v1H12zM10 7h1v1H10zM12 7h1v1H12zM9 8h2v1H9zM12 8h1v1H12zM12 9h1v1H12zM5 10h5v1H5zM12 10h1v1H12zM4 11h5v1H4z"/></svg>`,
  gem_diamond: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1a24" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM1 5h1v1H1zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM2 7h1v1H2zM13 7h1v1H13zM3 8h1v1H3zM12 8h1v1H12zM4 9h1v1H4zM11 9h1v1H11zM5 10h1v1H5zM10 10h1v1H10zM6 11h1v1H6zM9 11h1v1H9zM7 12h2v1H7z"/><path fill="#eafcff" d="M4 3h3v1H4zM8 3h1v1H8zM3 4h6v1H3zM2 5h12v1H2zM2 6h3v1H2zM3 7h2v1H3zM4 8h1v1H4zM5 9h1v1H5zM6 10h1v1H6z"/><path fill="#ffffff" d="M7 3h1v1H7z"/><path fill="#b4ecfa" d="M9 3h3v1H9zM9 4h3v1H9zM5 6h6v1H5zM5 7h5v1H5zM5 8h4v1H5zM6 9h3v1H6zM7 10h2v1H7zM7 11h1v1H7z"/><path fill="#6ac8e8" d="M12 4h1v1H12zM11 6h2v1H11zM10 7h2v1H10zM9 8h2v1H9zM9 9h1v1H9z"/><path fill="#3a9ac8" d="M13 6h1v1H13zM12 7h1v1H12zM11 8h1v1H11zM10 9h1v1H10zM9 10h1v1H9zM8 11h1v1H8z"/></svg>`,
  gem_topaz: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1e0e02" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h6v1H5z"/><path fill="#ffe08a" d="M7 2h1v1H7zM6 3h2v1H6zM5 4h1v1H5zM7 4h1v1H7zM4 5h4v1H4zM4 6h3v1H4zM3 7h2v1H3zM3 8h1v1H3z"/><path fill="#f5a524" d="M8 2h1v1H8zM8 3h2v1H8zM8 4h3v1H8zM8 5h3v1H8zM7 6h4v1H7zM5 7h6v1H5zM4 8h6v1H4zM3 9h6v1H3zM3 10h5v1H3z"/><path fill="#ffffff" d="M6 4h1v1H6z"/><path fill="#c06e0e" d="M11 5h1v1H11zM11 6h1v1H11zM11 7h2v1H11zM10 8h3v1H10zM9 9h4v1H9zM8 10h3v1H8zM4 11h5v1H4zM5 12h3v1H5z"/><path fill="#7a4206" d="M11 10h2v1H11zM9 11h3v1H9zM8 12h3v1H8z"/></svg>`,
  gem_amethyst: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#12041e" d="M7 1h1v1H7zM6 2h1v1H6zM8 2h1v1H8zM5 3h1v1H5zM9 3h1v1H9zM5 4h1v1H5zM9 4h1v1H9zM12 4h1v1H12zM4 5h1v1H4zM10 5h1v1H10zM12 5h2v1H12zM4 6h1v1H4zM10 6h1v1H10zM12 6h1v1H12zM14 6h1v1H14zM4 7h1v1H4zM10 7h2v1H10zM14 7h1v1H14zM2 8h1v1H2zM4 8h1v1H4zM10 8h1v1H10zM14 8h1v1H14zM1 9h1v1H1zM3 9h3v1H3zM10 9h1v1H10zM14 9h1v1H14zM1 10h1v1H1zM5 10h1v1H5zM10 10h2v1H10zM14 10h1v1H14zM1 11h1v1H1zM5 11h1v1H5zM11 11h1v1H11zM14 11h1v1H14zM2 12h3v1H2zM11 12h3v1H11zM3 13h1v1H3zM12 13h1v1H12zM4 14h8v1H4z"/><path fill="#e2b8ff" d="M7 2h1v1H7zM6 3h2v1H6zM6 4h1v1H6zM5 5h2v1H5zM5 6h1v1H5zM13 6h1v1H13zM5 7h1v1H5zM12 7h1v1H12zM5 8h1v1H5zM11 8h1v1H11zM2 9h1v1H2zM11 9h1v1H11zM2 10h2v1H2zM2 11h1v1H2z"/><path fill="#a855f7" d="M8 3h1v1H8zM8 4h1v1H8zM7 5h2v1H7zM6 6h3v1H6zM6 7h3v1H6zM6 8h3v1H6zM12 8h1v1H12zM6 9h3v1H6zM12 9h1v1H12zM4 10h1v1H4zM6 10h2v1H6zM12 10h1v1H12zM3 11h1v1H3zM6 11h2v1H6z"/><path fill="#ffffff" d="M7 4h1v1H7z"/><path fill="#7a2ec8" d="M9 5h1v1H9zM9 6h1v1H9zM9 7h1v1H9zM13 7h1v1H13zM9 8h1v1H9zM13 8h1v1H13zM9 9h1v1H9zM13 9h1v1H13zM8 10h2v1H8zM13 10h1v1H13zM4 11h1v1H4zM8 11h2v1H8zM12 11h2v1H12z"/><path fill="#4a1680" d="M10 11h1v1H10z"/><path fill="#5a4a6a" d="M5 12h1v1H5zM9 12h2v1H9zM4 13h1v1H4zM11 13h1v1H11z"/><path fill="#3a2e48" d="M6 12h3v1H6zM5 13h6v1H5z"/></svg>`,

  
  young_dragon: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="10" rx="4" ry="3" fill="#7a8a5a"/><circle cx="8" cy="6" r="3" fill="#8a9a6a"/><circle cx="6" cy="5" r="1" fill="#FFD700"/><circle cx="10" cy="5" r="1" fill="#FFD700"/><polygon points="4,7 2,4 5,6" fill="#6a7a4a"/><polygon points="12,7 14,4 11,6" fill="#6a7a4a"/><polygon points="8,3 7,1 9,1" fill="#8a9a6a"/></svg>`,
  green_dragon: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="10" rx="5" ry="3" fill="#228B22"/><circle cx="8" cy="5" r="3.5" fill="#2E8B2E"/><circle cx="6" cy="4" r="1" fill="#FFD700"/><circle cx="10" cy="4" r="1" fill="#FFD700"/><polygon points="3,6 1,3 4,5" fill="#1a6a1a"/><polygon points="13,6 15,3 12,5" fill="#1a6a1a"/><polygon points="8,2 6,0 10,0" fill="#2E8B2E"/><rect x="6" y="7" width="4" height="1" fill="#1a5a1a"/></svg>`,
  blue_dragon: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="10" rx="5" ry="3" fill="#1E90FF"/><circle cx="8" cy="5" r="3.5" fill="#4169E1"/><circle cx="6" cy="4" r="1" fill="#FFD700"/><circle cx="10" cy="4" r="1" fill="#FFD700"/><polygon points="3,6 1,3 4,5" fill="#0a4a8a"/><polygon points="13,6 15,3 12,5" fill="#0a4a8a"/><polygon points="8,2 6,0 10,0" fill="#4169E1"/><rect x="6" y="7" width="4" height="1" fill="#0a3a7a"/></svg>`,
  red_dragon: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="10" rx="5" ry="3" fill="#B22222"/><circle cx="8" cy="5" r="3.5" fill="#DC143C"/><circle cx="6" cy="4" r="1" fill="#FFD700"/><circle cx="10" cy="4" r="1" fill="#FFD700"/><polygon points="3,6 1,3 4,5" fill="#8B0000"/><polygon points="13,6 15,3 12,5" fill="#8B0000"/><polygon points="8,2 6,0 10,0" fill="#DC143C"/><rect x="6" y="7" width="4" height="1" fill="#6a0a0a"/><polygon points="7,8 8,10 9,8" fill="#FF4500"/></svg>`,
  black_dragon: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="10" rx="5" ry="3" fill="#1a1a1a"/><circle cx="8" cy="5" r="3.5" fill="#2a2a2a"/><circle cx="6" cy="4" r="1.2" fill="#8B0000"/><circle cx="10" cy="4" r="1.2" fill="#8B0000"/><polygon points="3,6 1,2 4,5" fill="#0a0a0a"/><polygon points="13,6 15,2 12,5" fill="#0a0a0a"/><polygon points="8,1 6,-1 10,-1" fill="#2a2a2a"/><rect x="6" y="7" width="4" height="1" fill="#3a3a3a"/><path d="M6,8 Q8,10 10,8" stroke="#4a0a4a" fill="none" stroke-width="0.5"/></svg>`,

  boss_meadow: `<svg viewBox="0 0 16 16"><rect x="4" y="3" width="8" height="9" fill="#556B2F"/><polygon points="4,4 2,1 5,3" fill="#6B8E23"/><polygon points="12,4 14,1 11,3" fill="#6B8E23"/><circle cx="6" cy="6" r="1.5" fill="#FF0000"/><circle cx="10" cy="6" r="1.5" fill="#FF0000"/><rect x="6" y="9" width="4" height="2" fill="#3a5a1a"/><rect x="2" y="6" width="2" height="4" fill="#556B2F"/><rect x="12" y="6" width="2" height="4" fill="#556B2F"/></svg>`,
  boss_forest: `<svg viewBox="0 0 16 16"><rect x="3" y="2" width="10" height="10" fill="#556B2F"/><rect x="4" y="3" width="8" height="8" fill="#228B22"/><circle cx="6" cy="6" r="1.5" fill="#8B0000"/><circle cx="10" cy="6" r="1.5" fill="#8B0000"/><rect x="5" y="9" width="6" height="2" fill="#2F4F2F"/><rect x="2" y="5" width="2" height="5" fill="#228B22"/><rect x="12" y="5" width="2" height="5" fill="#228B22"/></svg>`,
  boss_dungeon: `<svg viewBox="0 0 16 16"><circle cx="8" cy="6" r="4" fill="#F5F5DC"/><rect x="5" y="4" width="2" height="2" fill="#8B0000"/><rect x="9" y="4" width="2" height="2" fill="#8B0000"/><rect x="6" y="10" width="4" height="4" fill="#F5F5DC"/><polygon points="8,1 6,3 10,3" fill="#FFD700"/><rect x="4" y="8" width="2" height="3" fill="#F5F5DC"/><rect x="10" y="8" width="2" height="3" fill="#F5F5DC"/></svg>`,
  boss_shadow: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="5" ry="4" fill="#1a1a2a"/><circle cx="8" cy="5" r="3" fill="#2a2a3a"/><circle cx="6" cy="5" r="1.5" fill="#6a2a8a"/><circle cx="10" cy="5" r="1.5" fill="#6a2a8a"/><polygon points="5,3 4,0 6,2" fill="#4a2a5a"/><polygon points="11,3 12,0 10,2" fill="#4a2a5a"/></svg>`,
  boss_volcano: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="#8B0000"/><polygon points="5,4 4,0 6,3" fill="#FF4500"/><polygon points="11,4 12,0 10,3" fill="#FF4500"/><circle cx="6" cy="7" r="1.5" fill="#FFD700"/><circle cx="10" cy="7" r="1.5" fill="#FFD700"/><rect x="6" y="10" width="4" height="2" fill="#FF4500"/><path d="M3,12 Q8,14 13,12" stroke="#FFD700" fill="none" stroke-width="1"/></svg>`,

  copper_sword: `<svg viewBox="0 0 16 16"><rect x="7" y="2" width="2" height="8" fill="#CD7F32"/><rect x="6" y="3" width="4" height="1" fill="#E9A950"/><rect x="5" y="10" width="6" height="2" fill="#8B5A00"/><rect x="6" y="12" width="4" height="2" fill="#8B4513"/></svg>`,
  iron_sword: `<svg viewBox="0 0 16 16"><rect x="7" y="2" width="2" height="8" fill="#808080"/><rect x="6" y="3" width="4" height="1" fill="#A0A0A0"/><rect x="5" y="10" width="6" height="2" fill="#505050"/><rect x="6" y="12" width="4" height="2" fill="#8B4513"/></svg>`,
  steel_sword: `<svg viewBox="0 0 16 16"><rect x="7" y="2" width="2" height="8" fill="#B0B0B0"/><rect x="6" y="3" width="4" height="1" fill="#D0D0D0"/><rect x="5" y="10" width="6" height="2" fill="#707070"/><rect x="6" y="12" width="4" height="2" fill="#8B4513"/></svg>`,
  copper_helm: `<svg viewBox="0 0 16 16"><rect x="4" y="4" width="8" height="6" fill="#CD7F32"/><rect x="3" y="6" width="10" height="2" fill="#8B5A00"/><rect x="5" y="5" width="6" height="1" fill="#E9A950"/><rect x="6" y="7" width="2" height="2" fill="#1a1a1a"/><rect x="8" y="7" width="2" height="2" fill="#1a1a1a"/></svg>`,
  copper_plate: `<svg viewBox="0 0 16 16"><rect x="4" y="3" width="8" height="10" fill="#CD7F32"/><rect x="5" y="4" width="6" height="1" fill="#E9A950"/><rect x="3" y="5" width="10" height="6" fill="#8B5A00"/><rect x="6" y="6" width="4" height="4" fill="#CD7F32"/></svg>`,
  copper_legs: `<svg viewBox="0 0 16 16"><rect x="4" y="2" width="8" height="6" fill="#CD7F32"/><rect x="4" y="8" width="3" height="6" fill="#8B5A00"/><rect x="9" y="8" width="3" height="6" fill="#8B5A00"/><rect x="5" y="3" width="6" height="1" fill="#E9A950"/></svg>`,
  copper_shield: `<svg viewBox="0 0 16 16"><path d="M8,2 L14,4 L14,8 Q14,12 8,14 Q2,12 2,8 L2,4 Z" fill="#CD7F32"/><path d="M8,4 L12,5.5 L12,8 Q12,11 8,12.5 Q4,11 4,8 L4,5.5 Z" fill="#E9A950"/></svg>`,

  log: `<svg viewBox="0 0 16 16"><ellipse cx="4.2" cy="8" rx="2.55" ry="4.45" fill="#5A2B0D"/><rect x="4.2" y="3.55" width="7.6" height="8.9" fill="#5A2B0D"/><ellipse cx="11.8" cy="8" rx="2.55" ry="4.45" fill="#5A2B0D"/><ellipse cx="4.2" cy="8" rx="2.1" ry="4" fill="#6B3410"/><rect x="4.2" y="4" width="7.6" height="8" fill="#8B4513"/><ellipse cx="11.8" cy="8" rx="2.1" ry="4" fill="#C68642"/><ellipse cx="11.8" cy="8" rx="1.42" ry="2.7" fill="#96602C"/><ellipse cx="11.8" cy="8" rx="0.82" ry="1.56" fill="#C68642"/><ellipse cx="11.8" cy="8" rx="0.3" ry="0.56" fill="#96602C"/></svg>`,
  ore: `<svg viewBox="0 0 16 16"><path d="M3.2,11.2 L5.2,5.4 L8,3.4 L10.8,5.4 L12.8,11.2 L8,13.2 Z" fill="#6E6E78" stroke="#3C3C44" stroke-width="0.9" stroke-linejoin="round"/><path d="M5.4,9.6 L6.4,6.4 L8,5.4 L9.6,6.4 L10.6,9.6 L8,10.6 Z" fill="#8E8E9A"/><circle cx="7.1" cy="7.9" r="1.25" fill="#B8B8C4"/><circle cx="9.2" cy="9.3" r="0.8" fill="#B8B8C4"/></svg>`,
  bar: `<svg viewBox="0 0 16 16"><polygon points="3.4,7.6 10.2,7.6 12.4,5.7 5.6,5.7" fill="#E9A950" stroke="#7A4A1C" stroke-width="0.7" stroke-linejoin="round"/><polygon points="10.2,7.6 11.2,11.3 13.4,9.4 12.4,5.7" fill="#8F5823" stroke="#7A4A1C" stroke-width="0.7" stroke-linejoin="round"/><polygon points="2.4,11.3 11.2,11.3 10.2,7.6 3.4,7.6" fill="#CD7F32" stroke="#7A4A1C" stroke-width="0.7" stroke-linejoin="round"/></svg>`,
  feathers: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#26262e" d="M11 1h1v1H11zM9 2h2v1H9zM12 2h1v1H12zM8 3h1v1H8zM11 3h1v1H11zM6 4h2v1H6zM11 4h1v1H11zM5 5h1v1H5zM11 5h3v1H11zM4 6h1v1H4zM10 6h2v1H10zM14 6h1v1H14zM3 7h1v1H3zM13 7h1v1H13zM3 8h1v1H3zM13 8h1v1H13zM2 9h1v1H2zM12 9h1v1H12zM2 10h1v1H2zM11 10h1v1H11zM2 11h1v1H2zM11 11h1v1H11zM2 12h1v1H2zM9 12h2v1H9zM1 13h1v1H1zM3 13h1v1H3zM7 13h2v1H7zM2 14h1v1H2zM4 14h3v1H4z"/><path fill="#e2e6ee" d="M11 2h1v1H11zM12 6h1v1H12zM8 7h4v1H8zM7 8h4v1H7zM6 9h4v1H6zM6 10h3v1H6zM6 11h1v1H6zM5 12h1v1H5zM4 13h1v1H4z"/><path fill="#ffffff" d="M9 3h1v1H9zM8 4h1v1H8zM6 5h3v1H6zM5 6h3v1H5zM4 7h3v1H4zM4 8h2v1H4zM3 9h2v1H3zM3 10h1v1H3zM3 11h1v1H3z"/><path fill="#c2a27a" d="M10 3h1v1H10zM9 4h2v1H9zM9 5h1v1H9zM8 6h1v1H8zM7 7h1v1H7zM6 8h1v1H6zM5 9h1v1H5zM4 10h2v1H4zM4 11h1v1H4zM3 12h1v1H3zM2 13h1v1H2z"/><path fill="#b8bfcc" d="M10 5h1v1H10zM9 6h1v1H9zM5 11h1v1H5zM4 12h1v1H4z"/><path fill="#8a92a2" d="M13 6h1v1H13zM12 7h1v1H12zM11 8h2v1H11zM10 9h2v1H10zM9 10h2v1H9zM7 11h4v1H7zM6 12h3v1H6zM5 13h2v1H5z"/></svg>`,
  bones: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a2418" d="M10 1h1v1H10zM9 2h1v1H9zM11 2h1v1H11zM8 3h1v1H8zM12 3h1v1H12zM8 4h1v1H8zM13 4h1v1H13zM7 5h1v1H7zM13 5h1v1H13zM6 6h1v1H6zM12 6h1v1H12zM5 7h1v1H5zM10 7h2v1H10zM3 8h2v1H3zM9 8h1v1H9zM2 9h1v1H2zM8 9h1v1H8zM1 10h1v1H1zM7 10h1v1H7zM2 11h1v1H2zM7 11h1v1H7zM3 12h1v1H3zM6 12h1v1H6zM4 13h2v1H4z"/><path fill="#fffaf0" d="M10 2h1v1H10zM9 3h1v1H9zM10 4h2v1H10zM10 5h1v1H10zM3 9h1v1H3zM2 10h1v1H2zM4 10h2v1H4zM4 11h1v1H4z"/><path fill="#efe6d2" d="M10 3h1v1H10zM9 4h1v1H9zM12 4h1v1H12zM8 5h1v1H8zM11 5h1v1H11zM7 6h1v1H7zM6 7h1v1H6zM5 8h1v1H5zM4 9h1v1H4zM3 10h1v1H3zM5 11h1v1H5zM4 12h1v1H4z"/><path fill="#d6c9ac" d="M11 3h1v1H11zM9 5h1v1H9zM12 5h1v1H12zM8 6h2v1H8zM11 6h1v1H11zM7 7h2v1H7zM6 8h2v1H6zM5 9h2v1H5zM3 11h1v1H3zM6 11h1v1H6zM5 12h1v1H5z"/><path fill="#b0a284" d="M10 6h1v1H10zM9 7h1v1H9zM8 8h1v1H8zM7 9h1v1H7zM6 10h1v1H6z"/></svg>`,
  hide: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1a0c" d="M3 2h1v1H3zM12 2h1v1H12zM2 3h1v1H2zM4 3h8v1H4zM13 3h1v1H13zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM5 12h6v1H5zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11z"/><path fill="#f0d2a8" d="M3 3h1v1H3zM3 4h4v1H3zM3 5h2v1H3zM3 6h1v1H3z"/><path fill="#dcb07e" d="M12 3h1v1H12zM7 4h5v1H7zM5 5h6v1H5zM4 6h2v1H4zM8 6h1v1H8zM3 7h3v1H3zM3 8h3v1H3zM3 9h1v1H3z"/><path fill="#c08a58" d="M12 4h1v1H12zM11 5h2v1H11zM9 6h4v1H9zM7 7h6v1H7zM6 8h5v1H6zM4 9h5v1H4zM3 10h5v1H3zM3 11h3v1H3zM3 12h1v1H3z"/><path fill="#5a3a20" d="M6 6h2v1H6zM6 7h1v1H6zM10 9h2v1H10zM10 10h1v1H10zM8 11h1v1H8z"/><path fill="#9a6a40" d="M11 8h2v1H11zM9 9h1v1H9zM12 9h1v1H12zM8 10h2v1H8zM11 10h1v1H11zM6 11h2v1H6zM9 11h2v1H9zM4 12h1v1H4z"/></svg>`,
  leather: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1e1206" d="M3 2h9v1H3zM2 3h1v1H2zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM13 12h1v1H13zM3 13h10v1H3z"/><path fill="#c88848" d="M3 3h7v1H3zM3 4h5v1H3zM3 5h1v1H3z"/><path fill="#a86a34" d="M10 3h1v1H10zM8 4h3v1H8zM5 5h1v1H5zM7 5h1v1H7zM9 5h1v1H9zM12 5h1v1H12zM3 6h10v1H3zM3 7h1v1H3zM5 7h7v1H5zM3 8h6v1H3zM3 9h1v1H3zM5 9h2v1H5zM3 10h1v1H3z"/><path fill="#e0b07a" d="M11 3h1v1H11zM11 4h2v1H11zM11 5h1v1H11z"/><path fill="#f2d6a8" d="M4 5h1v1H4zM6 5h1v1H6zM8 5h1v1H8zM10 5h1v1H10zM4 7h1v1H4zM12 7h1v1H12zM4 9h1v1H4zM12 9h1v1H12zM4 11h1v1H4zM6 11h1v1H6zM8 11h1v1H8zM10 11h1v1H10z"/><path fill="#8a5226" d="M9 8h4v1H9zM7 9h5v1H7zM4 10h9v1H4zM3 11h1v1H3zM5 11h1v1H5zM7 11h1v1H7zM9 11h1v1H9zM3 12h5v1H3z"/><path fill="#6a3c1a" d="M11 11h2v1H11zM8 12h5v1H8z"/></svg>`,
  reinforced_leather: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140a04" d="M3 2h9v1H3zM2 3h1v1H2zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM13 12h1v1H13zM3 13h10v1H3z"/><path fill="#965a30" d="M3 3h7v1H3zM3 4h1v1H3zM5 4h3v1H5zM3 5h1v1H3z"/><path fill="#7c4622" d="M10 3h1v1H10zM8 4h3v1H8zM5 5h1v1H5zM7 5h1v1H7zM9 5h1v1H9zM12 5h1v1H12zM3 6h10v1H3zM3 7h1v1H3zM5 7h7v1H5zM3 9h1v1H3zM5 9h2v1H5zM3 10h1v1H3z"/><path fill="#c08a58" d="M11 3h1v1H11zM12 4h1v1H12zM11 5h1v1H11z"/><path fill="#e2e8f0" d="M4 4h1v1H4zM8 8h1v1H8z"/><path fill="#8a94a6" d="M11 4h1v1H11zM4 12h1v1H4zM12 12h1v1H12z"/><path fill="#d8b888" d="M4 5h1v1H4zM6 5h1v1H6zM8 5h1v1H8zM10 5h1v1H10zM4 7h1v1H4zM12 7h1v1H12zM4 9h1v1H4zM12 9h1v1H12zM4 11h1v1H4zM6 11h1v1H6zM8 11h1v1H8zM10 11h1v1H10z"/><path fill="#2e1a0a" d="M3 8h5v1H3zM9 8h4v1H9z"/><path fill="#623618" d="M7 9h5v1H7zM4 10h9v1H4zM3 11h1v1H3zM5 11h1v1H5zM7 11h1v1H7zM9 11h1v1H9zM3 12h1v1H3zM5 12h3v1H5z"/><path fill="#4a2810" d="M11 11h2v1H11zM8 12h4v1H8z"/></svg>`,
  venom: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0c140a" d="M4 1h6v1H4zM3 2h1v1H3zM10 2h1v1H10zM4 3h1v1H4zM10 3h1v1H10zM4 4h1v1H4zM10 4h1v1H10zM5 5h1v1H5zM9 5h1v1H9zM5 6h1v1H5zM9 6h1v1H9zM6 7h1v1H6zM9 7h1v1H9zM6 8h1v1H6zM8 8h1v1H8zM6 9h1v1H6zM8 9h1v1H8zM6 10h1v1H6zM8 10h1v1H8zM7 11h1v1H7zM6 12h1v1H6zM8 12h1v1H8zM5 13h1v1H5zM9 13h1v1H9zM5 14h1v1H5zM9 14h1v1H9zM6 15h3v1H6z"/><path fill="#fffaf0" d="M4 2h3v1H4zM5 3h2v1H5zM5 4h2v1H5zM6 5h1v1H6zM6 6h1v1H6z"/><path fill="#e2dcc8" d="M7 2h3v1H7zM7 3h3v1H7zM7 4h3v1H7zM7 5h2v1H7zM7 6h2v1H7zM7 7h2v1H7zM7 8h1v1H7zM7 9h1v1H7zM7 10h1v1H7z"/><path fill="#7cf03a" d="M7 12h1v1H7zM7 13h1v1H7zM6 14h2v1H6z"/><path fill="#d6ffb0" d="M6 13h1v1H6z"/><path fill="#3aa81a" d="M8 13h1v1H8zM8 14h1v1H8z"/></svg>`,

  logs: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#190c05" d="M10 2h2v1H10zM9 3h1v1H9zM12 3h1v1H12zM2 4h8v1H2zM12 4h2v1H12zM1 5h1v1H1zM14 5h1v1H14zM0 6h1v1H0zM15 6h1v1H15zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h12v1H2z"/><path fill="#a26c36" d="M10 3h1v1H10zM5 5h9v1H5z"/><path fill="#7c4a21" d="M11 3h1v1H11zM10 4h1v1H10zM8 6h7v1H8zM6 7h4v1H6zM13 7h2v1H13z"/><path fill="#5c3417" d="M11 4h1v1H11zM6 8h9v1H6zM6 9h1v1H6zM9 9h6v1H9z"/><path fill="#3b1f0c" d="M2 5h1v1H2zM4 5h1v1H4zM1 6h1v1H1zM5 6h1v1H5zM1 7h1v1H1zM5 7h1v1H5zM1 9h1v1H1zM5 9h1v1H5zM1 10h1v1H1zM5 10h6v1H5zM13 10h2v1H13zM2 11h1v1H2zM4 11h10v1H4z"/><path fill="#e8c48a" d="M3 5h1v1H3zM2 6h3v1H2zM2 7h1v1H2zM1 8h1v1H1zM5 8h1v1H5zM2 10h3v1H2zM3 11h1v1H3z"/><path fill="#2c1708" d="M6 6h2v1H6zM10 7h3v1H10zM7 9h2v1H7zM11 10h2v1H11z"/><path fill="#a87038" d="M3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3z"/><path fill="#c8965a" d="M4 7h1v1H4zM2 8h1v1H2zM4 8h1v1H4zM2 9h1v1H2zM4 9h1v1H4z"/></svg>`,
  birch_logs: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#24221d" d="M2 4h12v1H2zM1 5h1v1H1zM14 5h1v1H14zM0 6h1v1H0zM15 6h1v1H15zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h12v1H2z"/><path fill="#9c9786" d="M2 5h1v1H2zM4 5h1v1H4zM1 6h1v1H1zM5 6h1v1H5zM1 7h1v1H1zM5 7h1v1H5zM1 9h1v1H1zM5 9h1v1H5zM1 10h1v1H1zM5 10h4v1H5zM11 10h4v1H11zM2 11h1v1H2zM4 11h10v1H4z"/><path fill="#f2e6c8" d="M3 5h1v1H3zM2 6h3v1H2zM2 7h1v1H2zM1 8h1v1H1zM5 8h1v1H5zM2 10h3v1H2zM3 11h1v1H3z"/><path fill="#fbf9f1" d="M5 5h9v1H5z"/><path fill="#1f1f1f" d="M6 6h2v1H6zM12 6h1v1H12zM10 7h2v1H10zM7 9h2v1H7zM12 9h2v1H12zM9 10h2v1H9z"/><path fill="#ebe7da" d="M8 6h4v1H8zM13 6h2v1H13zM6 7h4v1H6zM12 7h3v1H12z"/><path fill="#c0a070" d="M3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3z"/><path fill="#d8c49a" d="M4 7h1v1H4zM2 8h1v1H2zM4 8h1v1H4zM2 9h1v1H2zM4 9h1v1H4z"/><path fill="#cfcab9" d="M6 8h9v1H6zM6 9h1v1H6zM9 9h3v1H9zM14 9h1v1H14z"/></svg>`,
  aspen_logs: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#27271f" d="M2 4h12v1H2zM1 5h1v1H1zM14 5h1v1H14zM0 6h1v1H0zM15 6h1v1H15zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h12v1H2z"/><path fill="#97998a" d="M2 5h1v1H2zM4 5h1v1H4zM1 6h1v1H1zM5 6h1v1H5zM1 7h1v1H1zM5 7h1v1H5zM1 9h1v1H1zM5 9h1v1H5zM1 10h1v1H1zM5 10h10v1H5zM2 11h1v1H2zM4 11h10v1H4z"/><path fill="#f0e2c0" d="M3 5h1v1H3zM2 6h3v1H2zM2 7h1v1H2zM1 8h1v1H1zM5 8h1v1H5zM2 10h3v1H2zM3 11h1v1H3z"/><path fill="#f3f5ea" d="M5 5h9v1H5z"/><path fill="#dfe2d3" d="M6 6h5v1H6zM12 6h3v1H12zM6 7h1v1H6zM8 7h2v1H8zM11 7h1v1H11zM13 7h2v1H13z"/><path fill="#3a3b30" d="M11 6h1v1H11zM7 7h1v1H7zM10 7h1v1H10zM12 7h1v1H12zM6 8h1v1H6zM8 8h1v1H8zM11 8h1v1H11zM7 9h1v1H7z"/><path fill="#bfa070" d="M3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3z"/><path fill="#d6c08e" d="M4 7h1v1H4zM2 8h1v1H2zM4 8h1v1H4zM2 9h1v1H2zM4 9h1v1H4z"/><path fill="#c4c7b7" d="M7 8h1v1H7zM9 8h2v1H9zM12 8h3v1H12zM6 9h1v1H6zM8 9h7v1H8z"/></svg>`,
  redwood_logs: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1d0a05" d="M2 4h12v1H2zM1 5h1v1H1zM14 5h1v1H14zM0 6h1v1H0zM15 6h1v1H15zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h12v1H2z"/><path fill="#5e2716" d="M2 5h1v1H2zM4 5h1v1H4zM1 6h1v1H1zM5 6h1v1H5zM1 7h1v1H1zM1 9h1v1H1zM5 9h1v1H5zM1 10h1v1H1zM6 10h3v1H6zM10 10h3v1H10zM14 10h1v1H14zM2 11h1v1H2zM4 11h10v1H4z"/><path fill="#eaa274" d="M3 5h1v1H3zM2 6h3v1H2zM2 7h1v1H2zM1 8h1v1H1zM5 8h1v1H5zM2 10h3v1H2zM3 11h1v1H3z"/><path fill="#d78450" d="M5 5h9v1H5z"/><path fill="#b45b30" d="M6 6h9v1H6zM6 7h1v1H6zM9 7h1v1H9zM12 7h1v1H12zM14 7h1v1H14z"/><path fill="#9a4a2a" d="M3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3z"/><path fill="#c46e44" d="M4 7h1v1H4zM2 8h1v1H2zM4 8h1v1H4zM2 9h1v1H2zM4 9h1v1H4z"/><path fill="#6e2d17" d="M5 7h1v1H5zM7 7h2v1H7zM10 7h2v1H10zM13 7h1v1H13zM6 9h2v1H6zM9 9h2v1H9zM12 9h2v1H12zM5 10h1v1H5zM9 10h1v1H9zM13 10h1v1H13z"/><path fill="#8c4024" d="M6 8h9v1H6zM8 9h1v1H8zM11 9h1v1H11zM14 9h1v1H14z"/></svg>`,
  ebony_logs: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#020203" d="M2 4h12v1H2zM1 5h1v1H1zM14 5h1v1H14zM0 6h1v1H0zM15 6h1v1H15zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h12v1H2z"/><path fill="#0d0d12" d="M2 5h1v1H2zM4 5h1v1H4zM1 6h1v1H1zM5 6h1v1H5zM1 7h1v1H1zM5 7h1v1H5zM1 9h1v1H1zM5 9h1v1H5zM1 10h1v1H1zM5 10h4v1H5zM10 10h5v1H10zM2 11h1v1H2zM4 11h10v1H4z"/><path fill="#d8c8a8" d="M3 5h1v1H3zM2 6h3v1H2zM2 7h1v1H2zM1 8h1v1H1zM5 8h1v1H5zM2 10h3v1H2zM3 11h1v1H3z"/><path fill="#6a6a80" d="M5 5h9v1H5z"/><path fill="#2b2b35" d="M6 6h9v1H6zM6 7h1v1H6zM9 7h6v1H9z"/><path fill="#16121a" d="M3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3z"/><path fill="#4a3e50" d="M4 7h1v1H4zM2 8h1v1H2zM4 8h1v1H4zM2 9h1v1H2zM4 9h1v1H4z"/><path fill="#3a3a48" d="M7 7h2v1H7zM11 8h2v1H11zM6 9h1v1H6zM9 10h1v1H9z"/><path fill="#19191f" d="M6 8h5v1H6zM13 8h2v1H13zM7 9h8v1H7z"/></svg>`,
  elder_logs: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1d1c13" d="M2 4h12v1H2zM1 5h1v1H1zM14 5h1v1H14zM0 6h1v1H0zM15 6h1v1H15zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h12v1H2z"/><path fill="#2c2b1e" d="M2 5h1v1H2zM4 5h1v1H4zM1 6h1v1H1zM5 6h1v1H5zM1 7h1v1H1zM5 7h1v1H5zM1 9h1v1H1zM5 9h1v1H5zM1 10h1v1H1zM5 10h5v1H5zM12 10h3v1H12zM2 11h1v1H2zM4 11h10v1H4z"/><path fill="#d8c890" d="M3 5h1v1H3zM2 6h3v1H2zM2 7h1v1H2zM1 8h1v1H1zM5 8h1v1H5zM2 10h3v1H2zM3 11h1v1H3z"/><path fill="#8a8868" d="M5 5h1v1H5zM9 5h2v1H9zM13 5h1v1H13z"/><path fill="#86a345" d="M6 5h3v1H6zM11 5h2v1H11zM6 6h2v1H6zM12 6h1v1H12z"/><path fill="#5f7a2e" d="M8 6h1v1H8zM13 6h1v1H13zM7 7h1v1H7zM10 10h2v1H10z"/><path fill="#64634a" d="M9 6h3v1H9zM14 6h1v1H14zM6 7h1v1H6zM8 7h7v1H8z"/><path fill="#8a7848" d="M3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3z"/><path fill="#b0a068" d="M4 7h1v1H4zM2 8h1v1H2zM4 8h1v1H4zM2 9h1v1H2zM4 9h1v1H4z"/><path fill="#46452f" d="M6 8h9v1H6zM6 9h9v1H6z"/></svg>`,
  frozen_logs: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0e2430" d="M2 4h12v1H2zM1 5h1v1H1zM14 5h1v1H14zM0 6h1v1H0zM15 6h1v1H15zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h12v1H2z"/><path fill="#3f7389" d="M2 5h1v1H2zM4 5h1v1H4zM1 6h1v1H1zM5 6h1v1H5zM1 7h1v1H1zM5 7h1v1H5zM1 9h1v1H1zM5 9h1v1H5zM1 10h1v1H1zM5 10h1v1H5zM7 10h8v1H7zM2 11h1v1H2zM4 11h10v1H4z"/><path fill="#e8f6fb" d="M3 5h1v1H3zM2 6h3v1H2zM2 7h1v1H2zM1 8h1v1H1zM5 8h1v1H5zM2 10h3v1H2zM3 11h1v1H3z"/><path fill="#f5fbff" d="M5 5h2v1H5zM8 5h2v1H8zM11 5h3v1H11zM7 6h1v1H7zM10 6h1v1H10z"/><path fill="#d2e9f3" d="M7 5h1v1H7zM10 5h1v1H10z"/><path fill="#9fc6d8" d="M6 6h1v1H6zM8 6h2v1H8zM11 6h4v1H11zM6 7h9v1H6z"/><path fill="#7ab0c8" d="M3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3z"/><path fill="#a8d4e4" d="M4 7h1v1H4zM2 8h1v1H2zM4 8h1v1H4zM2 9h1v1H2zM4 9h1v1H4z"/><path fill="#7ab8cc" d="M6 8h2v1H6zM9 8h6v1H9zM6 9h5v1H6zM12 9h3v1H12z"/><path fill="#a5f3fc" d="M8 8h1v1H8zM11 9h1v1H11zM6 10h1v1H6z"/></svg>`,
  abyssal_driftwood: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#120a20" d="M2 4h12v1H2zM1 5h1v1H1zM14 5h1v1H14zM0 6h1v1H0zM15 6h1v1H15zM0 7h1v1H0zM15 7h1v1H15zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h12v1H2z"/><path fill="#2e1a4e" d="M2 5h1v1H2zM4 5h1v1H4zM1 6h1v1H1zM5 6h1v1H5zM1 7h1v1H1zM5 7h1v1H5zM1 9h1v1H1zM5 9h1v1H5zM1 10h1v1H1zM5 10h10v1H5zM2 11h1v1H2zM4 11h10v1H4z"/><path fill="#d4c0ee" d="M3 5h1v1H3zM2 6h3v1H2zM2 7h1v1H2zM1 8h1v1H1zM5 8h1v1H5zM2 10h3v1H2zM3 11h1v1H3z"/><path fill="#9a7ac0" d="M5 5h9v1H5z"/><path fill="#6a4a96" d="M6 6h9v1H6zM6 7h2v1H6zM10 7h5v1H10z"/><path fill="#5a3a88" d="M3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3z"/><path fill="#8a6ab8" d="M4 7h1v1H4zM2 8h1v1H2zM4 8h1v1H4zM2 9h1v1H2zM4 9h1v1H4z"/><path fill="#c38bff" d="M8 7h2v1H8zM6 8h2v1H6zM10 8h2v1H10zM12 9h1v1H12z"/><path fill="#4a2e72" d="M8 8h2v1H8zM12 8h3v1H12zM6 9h6v1H6zM13 9h2v1H13z"/></svg>`,
  
  copper_ore: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0f08" d="M5 3h6v1H5zM3 4h2v1H3zM11 4h2v1H11zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h2v1H2zM12 12h2v1H12zM4 13h8v1H4z"/><path fill="#b08355" d="M5 4h2v1H5zM3 5h3v1H3zM2 6h1v1H2z"/><path fill="#ffd28a" d="M7 4h1v1H7zM4 9h1v1H4z"/><path fill="#f0913f" d="M8 4h1v1H8zM6 5h1v1H6zM10 8h1v1H10zM5 9h1v1H5zM9 9h1v1H9zM3 10h1v1H3z"/><path fill="#8c613b" d="M9 4h2v1H9zM10 5h2v1H10zM3 6h1v1H3zM5 6h2v1H5zM2 7h1v1H2zM5 7h1v1H5zM2 8h3v1H2zM1 9h2v1H1zM2 10h1v1H2z"/><path fill="#c75d22" d="M7 5h2v1H7zM7 6h1v1H7zM11 8h1v1H11zM10 9h2v1H10zM4 10h2v1H4z"/><path fill="#7a3512" d="M9 5h1v1H9zM8 6h1v1H8zM12 9h1v1H12zM6 10h1v1H6zM10 10h2v1H10zM4 11h2v1H4z"/><path fill="#694529" d="M12 5h1v1H12zM9 6h3v1H9zM6 7h5v1H6zM5 8h4v1H5zM3 9h1v1H3zM6 9h2v1H6zM1 10h1v1H1zM2 11h2v1H2z"/><path fill="#7fdcc4" d="M4 6h1v1H4zM11 7h1v1H11z"/><path fill="#2f9480" d="M12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12z"/><path fill="#1e5a50" d="M13 6h1v1H13zM4 7h1v1H4z"/><path fill="#4c311c" d="M13 7h1v1H13zM9 8h1v1H9zM12 8h2v1H12zM8 9h1v1H8zM13 9h1v1H13zM7 10h3v1H7zM6 11h4v1H6zM4 12h4v1H4z"/><path fill="#33210f" d="M14 9h1v1H14zM12 10h3v1H12zM10 11h4v1H10zM8 12h4v1H8z"/></svg>`,
  tin_ore: `<svg viewBox="0 0 16 16"><path d="M3.2,11.2 L5.2,5.4 L8,3.4 L10.8,5.4 L12.8,11.2 L8,13.2 Z" fill="#5A5A5A" stroke="#333333" stroke-width="0.9" stroke-linejoin="round"/><path d="M5.4,9.6 L6.4,6.4 L8,5.4 L9.6,6.4 L10.6,9.6 L8,10.6 Z" fill="#7A7A7A"/><circle cx="7.1" cy="7.9" r="1.25" fill="#C6C6C6"/><circle cx="9.2" cy="9.3" r="0.8" fill="#C6C6C6"/></svg>`,
  iron_ore: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141210" d="M5 3h6v1H5zM3 4h2v1H3zM11 4h2v1H11zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h2v1H2zM12 12h2v1H12zM4 13h8v1H4z"/><path fill="#978b7d" d="M5 4h4v1H5zM3 5h2v1H3zM2 6h1v1H2z"/><path fill="#776d62" d="M9 4h2v1H9zM7 5h3v1H7zM11 5h1v1H11zM3 6h1v1H3zM2 7h3v1H2zM3 8h2v1H3zM1 9h1v1H1zM2 10h1v1H2z"/><path fill="#e08a4f" d="M5 5h1v1H5zM12 7h1v1H12zM6 9h1v1H6z"/><path fill="#b0532a" d="M6 5h1v1H6zM4 6h1v1H4zM7 6h1v1H7zM13 7h1v1H13zM11 8h1v1H11zM7 9h1v1H7zM5 10h1v1H5z"/><path fill="#b9c4d2" d="M10 5h1v1H10zM2 8h1v1H2zM11 11h1v1H11z"/><path fill="#5a524a" d="M12 5h1v1H12zM8 6h2v1H8zM11 6h3v1H11zM8 7h3v1H8zM5 8h4v1H5zM3 9h3v1H3zM1 10h1v1H1zM3 10h2v1H3zM2 11h2v1H2z"/><path fill="#7d321a" d="M5 6h2v1H5zM5 7h1v1H5zM12 8h1v1H12zM6 10h2v1H6z"/><path fill="#353a42" d="M10 6h1v1H10zM2 9h1v1H2zM11 12h1v1H11z"/><path fill="#4a1a0c" d="M6 7h2v1H6zM13 8h1v1H13zM12 9h1v1H12zM8 10h1v1H8zM6 11h2v1H6z"/><path fill="#433c36" d="M11 7h1v1H11zM9 8h2v1H9zM8 9h4v1H8zM13 9h1v1H13zM9 10h3v1H9zM4 11h2v1H4zM8 11h2v1H8zM4 12h4v1H4z"/><path fill="#2f2a26" d="M14 9h1v1H14zM12 10h3v1H12zM10 11h1v1H10zM12 11h2v1H12zM8 12h3v1H8z"/></svg>`,
  coal: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#08080a" d="M6 3h5v1H6zM5 4h1v1H5zM11 4h1v1H11zM4 5h1v1H4zM12 5h1v1H12zM4 6h1v1H4zM13 6h1v1H13zM2 7h3v1H2zM13 7h1v1H13zM1 8h1v1H1zM5 8h2v1H5zM12 8h4v1H12zM0 9h1v1H0zM6 9h4v1H6zM12 9h1v1H12zM15 9h1v1H15zM0 10h1v1H0zM9 10h1v1H9zM11 10h1v1H11zM15 10h1v1H15zM0 11h1v1H0zM9 11h2v1H9zM15 11h1v1H15zM0 12h1v1H0zM9 12h1v1H9zM15 12h1v1H15zM1 13h1v1H1zM8 13h2v1H8zM15 13h1v1H15zM2 14h13v1H2z"/><path fill="#6f788c" d="M6 4h1v1H6zM5 5h1v1H5zM2 8h2v1H2zM1 9h1v1H1zM13 9h2v1H13zM12 10h1v1H12zM11 11h1v1H11z"/><path fill="#c9d1df" d="M7 4h1v1H7z"/><path fill="#343846" d="M8 4h3v1H8zM6 5h2v1H6zM5 6h1v1H5zM4 8h1v1H4zM2 9h2v1H2zM1 10h1v1H1zM13 10h2v1H13zM12 11h1v1H12zM10 12h1v1H10z"/><path fill="#252833" d="M8 5h3v1H8zM6 6h4v1H6zM5 7h1v1H5zM4 9h2v1H4zM2 10h4v1H2zM2 11h3v1H2zM13 11h2v1H13zM12 12h1v1H12z"/><path fill="#191b22" d="M11 5h1v1H11zM10 6h2v1H10zM6 7h5v1H6zM7 8h3v1H7zM6 10h1v1H6zM1 11h1v1H1zM5 11h2v1H5zM2 12h4v1H2zM11 12h1v1H11zM13 12h1v1H13zM10 13h3v1H10z"/><path fill="#101116" d="M12 6h1v1H12zM11 7h2v1H11zM10 8h2v1H10zM10 9h2v1H10zM7 10h2v1H7zM7 11h2v1H7zM1 12h1v1H1zM6 12h3v1H6zM14 12h1v1H14zM2 13h6v1H2zM13 13h2v1H13z"/></svg>`,
  cobalt_ore: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0e1016" d="M5 3h6v1H5zM3 4h2v1H3zM11 4h2v1H11zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h2v1H2zM12 12h2v1H12zM4 13h8v1H4z"/><path fill="#6d7689" d="M5 4h4v1H5zM3 5h3v1H3zM2 6h1v1H2z"/><path fill="#535b6e" d="M9 4h2v1H9zM8 5h4v1H8zM3 6h2v1H3zM2 7h4v1H2zM2 8h1v1H2zM1 9h1v1H1zM2 10h1v1H2z"/><path fill="#b9d3ff" d="M6 5h1v1H6zM12 6h1v1H12zM3 8h1v1H3zM9 9h1v1H9z"/><path fill="#4f8af0" d="M7 5h1v1H7zM5 6h1v1H5zM13 6h1v1H13zM11 7h1v1H11zM4 8h1v1H4zM2 9h1v1H2zM10 9h1v1H10zM8 10h1v1H8z"/><path fill="#3e4455" d="M12 5h1v1H12zM9 6h3v1H9zM8 7h3v1H8zM5 8h4v1H5zM6 9h2v1H6zM1 10h1v1H1zM5 10h1v1H5zM2 11h2v1H2z"/><path fill="#2c5bd0" d="M6 6h2v1H6zM12 7h1v1H12zM3 9h1v1H3zM9 10h2v1H9z"/><path fill="#1b3a8f" d="M8 6h1v1H8zM6 7h1v1H6zM13 7h1v1H13zM4 9h2v1H4zM3 10h1v1H3zM11 10h1v1H11zM9 11h1v1H9z"/><path fill="#0d1a4a" d="M7 7h1v1H7zM12 8h1v1H12zM4 10h1v1H4zM10 11h1v1H10z"/><path fill="#2d3240" d="M9 8h3v1H9zM13 8h1v1H13zM8 9h1v1H8zM11 9h3v1H11zM6 10h2v1H6zM4 11h5v1H4zM4 12h4v1H4z"/><path fill="#20242f" d="M14 9h1v1H14zM12 10h3v1H12zM11 11h3v1H11zM8 12h4v1H8z"/></svg>`,
  titanium_ore: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0f1011" d="M5 3h6v1H5zM3 4h2v1H3zM11 4h2v1H11zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h2v1H2zM12 12h2v1H12zM4 13h8v1H4z"/><path fill="#70777d" d="M5 4h4v1H5zM3 5h3v1H3zM2 6h1v1H2z"/><path fill="#555b61" d="M9 4h2v1H9zM6 5h1v1H6zM8 5h4v1H8zM3 6h3v1H3zM2 7h3v1H2zM2 8h2v1H2zM1 9h2v1H1z"/><path fill="#ffffff" d="M7 5h1v1H7zM12 6h1v1H12z"/><path fill="#3f4449" d="M12 5h1v1H12zM8 6h4v1H8zM13 6h1v1H13zM8 7h3v1H8zM7 8h2v1H7zM6 9h2v1H6zM1 10h1v1H1zM5 10h1v1H5zM2 11h1v1H2z"/><path fill="#e2f0e6" d="M6 6h1v1H6zM5 7h1v1H5zM11 7h1v1H11zM4 8h1v1H4zM10 8h1v1H10zM3 9h1v1H3zM9 9h1v1H9zM2 10h1v1H2zM8 10h1v1H8z"/><path fill="#9dbca5" d="M7 6h1v1H7zM6 7h1v1H6zM12 7h1v1H12zM5 8h1v1H5zM11 8h1v1H11zM4 9h1v1H4zM10 9h1v1H10zM3 10h1v1H3zM9 10h1v1H9zM8 11h1v1H8z"/><path fill="#43614b" d="M7 7h1v1H7zM6 8h1v1H6zM12 8h1v1H12zM5 9h1v1H5zM11 9h1v1H11zM4 10h1v1H4zM10 10h1v1H10zM3 11h1v1H3zM9 11h1v1H9z"/><path fill="#2e3236" d="M13 7h1v1H13zM9 8h1v1H9zM13 8h1v1H13zM8 9h1v1H8zM12 9h2v1H12zM6 10h2v1H6zM11 10h1v1H11zM4 11h4v1H4zM4 12h4v1H4z"/><path fill="#212427" d="M14 9h1v1H14zM12 10h3v1H12zM10 11h4v1H10zM8 12h4v1H8z"/></svg>`,
  mythril_ore: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#17121b" d="M5 3h6v1H5zM3 4h2v1H3zM11 4h2v1H11zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h2v1H2zM12 12h2v1H12zM4 13h8v1H4z"/><path fill="#8a7c91" d="M5 4h4v1H5zM3 5h3v1H3zM2 6h1v1H2z"/><path fill="#6c5f74" d="M9 4h2v1H9zM6 5h1v1H6zM8 5h4v1H8zM3 6h3v1H3zM2 7h4v1H2zM2 8h1v1H2zM4 8h1v1H4zM1 9h1v1H1zM2 10h1v1H2z"/><path fill="#fbefff" d="M7 5h1v1H7zM12 6h1v1H12zM3 8h1v1H3zM8 9h1v1H8z"/><path fill="#54485c" d="M12 5h1v1H12zM9 6h3v1H9zM13 6h1v1H13zM6 7h1v1H6zM8 7h3v1H8zM5 8h4v1H5zM5 9h3v1H5zM1 10h1v1H1zM5 10h1v1H5zM2 11h2v1H2z"/><path fill="#d8a9f0" d="M6 6h1v1H6zM11 7h1v1H11zM2 9h1v1H2zM7 10h1v1H7z"/><path fill="#a965d0" d="M7 6h1v1H7zM12 7h1v1H12zM3 9h1v1H3zM8 10h1v1H8z"/><path fill="#6c2f8f" d="M8 6h1v1H8zM7 7h1v1H7zM13 7h1v1H13zM12 8h1v1H12zM4 9h1v1H4zM3 10h1v1H3zM9 10h1v1H9zM8 11h1v1H8z"/><path fill="#3f3446" d="M9 8h3v1H9zM13 8h1v1H13zM9 9h5v1H9zM6 10h1v1H6zM10 10h2v1H10zM4 11h4v1H4zM4 12h4v1H4z"/><path fill="#2e2534" d="M14 9h1v1H14zM12 10h3v1H12zM10 11h4v1H10zM8 12h4v1H8z"/><path fill="#3b1450" d="M4 10h1v1H4zM9 11h1v1H9z"/></svg>`,
  gold_nugget: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#3a2404" d="M6 3h2v1H6zM4 4h2v1H4zM8 4h4v1H8zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM3 9h1v1H3zM13 9h1v1H13zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM11 11h1v1H11zM4 12h3v1H4zM8 12h3v1H8zM7 13h1v1H7z"/><path fill="#fff1b0" d="M6 4h2v1H6zM4 5h3v1H4zM8 5h1v1H8zM4 6h2v1H4zM3 7h1v1H3z"/><path fill="#f9cb3e" d="M7 5h1v1H7zM9 5h3v1H9zM6 6h4v1H6zM4 7h2v1H4zM7 7h1v1H7zM3 8h4v1H3zM4 9h1v1H4z"/><path fill="#d99a16" d="M10 6h3v1H10zM8 7h3v1H8zM12 7h1v1H12zM7 8h4v1H7zM5 9h4v1H5zM4 10h4v1H4zM4 11h2v1H4z"/><path fill="#b07812" d="M6 7h1v1H6zM11 7h1v1H11zM11 8h2v1H11zM9 9h4v1H9zM8 10h4v1H8zM6 11h4v1H6zM7 12h1v1H7z"/><path fill="#8a5a0c" d="M10 11h1v1H10z"/></svg>`,

  copper_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1406" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#f6b47c" d="M5 6h9v1H5zM6 7h7v1H6z"/><path fill="#ffe0b8" d="M4 7h2v1H4z"/><path fill="#a8501e" d="M13 7h1v1H13zM3 11h9v1H3z"/><path fill="#e89458" d="M3 8h9v1H3z"/><path fill="#6a2c0e" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#cc6e34" d="M3 9h9v1H3zM3 10h6v1H3zM11 10h1v1H11z"/><path fill="#3a8a6a" d="M9 10h2v1H9z"/></svg>`,
  iron_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141210" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#a49d94" d="M5 6h9v1H5zM6 7h7v1H6z"/><path fill="#d6d0c8" d="M4 7h2v1H4z"/><path fill="#55504a" d="M13 7h1v1H13zM7 9h1v1H7zM9 10h1v1H9zM3 11h9v1H3z"/><path fill="#8a847c" d="M3 8h9v1H3z"/><path fill="#34302c" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#6e6862" d="M3 9h4v1H3zM8 9h4v1H8zM3 10h6v1H3zM10 10h2v1H10z"/></svg>`,
  steel_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#10141a" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#c2d0dc" d="M5 6h9v1H5zM6 7h7v1H6z"/><path fill="#ffffff" d="M4 7h2v1H4zM4 8h7v1H4z"/><path fill="#5d6b7a" d="M13 7h1v1H13zM3 11h9v1H3z"/><path fill="#a2b2c2" d="M3 8h1v1H3zM11 8h1v1H11z"/><path fill="#384452" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#7d8d9e" d="M3 9h9v1H3zM3 10h9v1H3z"/></svg>`,
  cobalt_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1030" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#8ab8ff" d="M5 6h9v1H5zM6 7h7v1H6z"/><path fill="#e0ecff" d="M4 7h2v1H4z"/><path fill="#2350b4" d="M13 7h1v1H13zM3 11h9v1H3z"/><path fill="#62a0f6" d="M3 8h9v1H3z"/><path fill="#14307a" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#3a72dc" d="M3 9h9v1H3zM3 10h9v1H3z"/></svg>`,
  titanium_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#101413" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#c4dccf" d="M5 6h9v1H5zM6 7h7v1H6z"/><path fill="#f6fffa" d="M4 7h2v1H4z"/><path fill="#5c6e64" d="M13 7h1v1H13zM3 11h9v1H3z"/><path fill="#a2bcae" d="M3 8h9v1H3z"/><path fill="#3a4842" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#7c9286" d="M3 9h9v1H3zM3 10h9v1H3z"/></svg>`,
  mythril_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1c0a28" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#dcb4f6" d="M5 6h9v1H5zM6 7h7v1H6z"/><path fill="#fff4ff" d="M4 7h2v1H4zM10 9h1v1H10z"/><path fill="#7c3caa" d="M13 7h1v1H13zM3 11h9v1H3z"/><path fill="#c690ec" d="M3 8h9v1H3z"/><path fill="#4e2070" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#a060d0" d="M3 9h7v1H3zM11 9h1v1H11zM3 10h9v1H3z"/></svg>`,
  shadowsteel_ore: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#08070c" d="M5 3h6v1H5zM3 4h2v1H3zM11 4h2v1H11zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM1 11h1v1H1zM14 11h1v1H14zM2 12h2v1H2zM12 12h2v1H12zM4 13h8v1H4z"/><path fill="#544e66" d="M5 4h4v1H5zM3 5h3v1H3zM2 6h1v1H2z"/><path fill="#3f3a4d" d="M9 4h2v1H9zM8 5h4v1H8zM3 6h2v1H3zM2 7h4v1H2zM4 8h1v1H4zM1 9h1v1H1zM2 10h1v1H2z"/><path fill="#a898d8" d="M6 5h1v1H6zM11 6h1v1H11zM2 8h1v1H2zM7 9h1v1H7z"/><path fill="#e4dcff" d="M7 5h1v1H7zM8 9h1v1H8z"/><path fill="#2f2b3a" d="M12 5h1v1H12zM9 6h2v1H9zM12 6h2v1H12zM9 7h1v1H9zM5 8h4v1H5zM5 9h2v1H5zM1 10h1v1H1zM3 10h3v1H3zM2 11h2v1H2z"/><path fill="#6a58a0" d="M5 6h3v1H5zM10 7h1v1H10zM3 8h1v1H3zM6 10h2v1H6z"/><path fill="#3a2c5e" d="M8 6h1v1H8zM6 7h2v1H6zM11 7h1v1H11zM2 9h2v1H2zM8 10h2v1H8zM7 11h1v1H7z"/><path fill="#1c1430" d="M8 7h1v1H8zM11 8h1v1H11zM4 9h1v1H4zM8 11h1v1H8z"/><path fill="#221f2b" d="M12 7h2v1H12zM9 8h2v1H9zM12 8h2v1H12zM9 9h5v1H9zM10 10h2v1H10zM4 11h3v1H4zM9 11h1v1H9zM4 12h4v1H4z"/><path fill="#17151e" d="M14 9h1v1H14zM12 10h3v1H12zM10 11h4v1H10zM8 12h4v1H8z"/></svg>`,
  shadowsteel_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#08060e" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#7466a8" d="M5 6h9v1H5zM6 7h7v1H6z"/><path fill="#d4c8f6" d="M4 7h2v1H4zM6 9h1v1H6zM9 10h1v1H9z"/><path fill="#2c2446" d="M13 7h1v1H13zM3 11h9v1H3z"/><path fill="#544a82" d="M3 8h9v1H3z"/><path fill="#1e1830" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#3c3260" d="M3 9h3v1H3zM7 9h5v1H7zM3 10h6v1H3zM10 10h2v1H10z"/></svg>`,

  nightmare: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="10" rx="5" ry="4" fill="#1a1a2e" opacity="0.8"/><circle cx="8" cy="7" r="4" fill="#2d2d4a"/><circle cx="6" cy="6" r="1.5" fill="#ff0000"/><circle cx="10" cy="6" r="1.5" fill="#ff0000"/><path d="M5,9 Q8,11 11,9" stroke="#4a4a6a" stroke-width="1"/></svg>`,
  soul_devourer: `<svg viewBox="0 0 16 16"><path d="M8,2 Q12,4 13,8 Q12,12 8,14 Q4,12 3,8 Q4,4 8,2" fill="#2d2d4a"/><circle cx="6" cy="7" r="1.5" fill="#9966ff"/><circle cx="10" cy="7" r="1.5" fill="#9966ff"/><path d="M5,10 L7,11 L8,10 L9,11 L11,10" stroke="#cc99ff" stroke-width="1" fill="none"/><path d="M4,5 L6,6 M12,5 L10,6" stroke="#6a6a8e" stroke-width="0.5"/></svg>`,
  abyss_walker: `<svg viewBox="0 0 16 16"><rect x="5" y="3" width="6" height="10" fill="#1a1a2e"/><circle cx="8" cy="6" r="2" fill="#4a4a6a"/><circle cx="8" cy="6" r="1" fill="#9966ff"/><path d="M3,8 L5,7 M13,8 L11,7" stroke="#2d2d4a" stroke-width="2"/><path d="M6,12 L6,15 M10,12 L10,15" stroke="#1a1a2e" stroke-width="2"/></svg>`,
  magma_serpent: `<svg viewBox="0 0 16 16"><path d="M2,10 Q4,6 8,8 Q12,10 14,6" stroke="#FF4500" stroke-width="3" fill="none"/><circle cx="14" cy="6" r="2" fill="#FF6347"/><circle cx="13" cy="5" r="0.8" fill="#FFD700"/><path d="M3,9 L4,11 M7,7 L8,9 M11,9 L12,7" stroke="#FFD700" stroke-width="0.5"/></svg>`,
  inferno_titan: `<svg viewBox="0 0 16 16"><rect x="5" y="4" width="6" height="8" fill="#8B0000"/><circle cx="8" cy="6" r="2.5" fill="#DC143C"/><circle cx="7" cy="5.5" r="0.8" fill="#FFD700"/><circle cx="9" cy="5.5" r="0.8" fill="#FFD700"/><path d="M3,7 L5,6 L5,10 L3,9" fill="#DC143C"/><path d="M13,7 L11,6 L11,10 L13,9" fill="#DC143C"/><path d="M6,2 L8,4 L10,2" stroke="#FF4500" stroke-width="1" fill="none"/></svg>`,
  ash_demon: `<svg viewBox="0 0 16 16"><path d="M8,2 L5,5 L3,4 L5,8 L3,12 L8,10 L13,12 L11,8 L13,4 L11,5 Z" fill="#4a4a4a"/><circle cx="7" cy="6" r="1" fill="#FF4500"/><circle cx="9" cy="6" r="1" fill="#FF4500"/><path d="M6,8 L8,9 L10,8" stroke="#666" stroke-width="0.8"/><path d="M5,3 L6,5 M11,3 L10,5" stroke="#FF6347" stroke-width="0.5"/></svg>`,

  green_dragonhide: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0c1a0c" d="M3 2h1v1H3zM12 2h1v1H12zM2 3h1v1H2zM4 3h8v1H4zM13 3h1v1H13zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM5 12h6v1H5zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11z"/><path fill="#22501c" d="M3 3h1v1H3zM12 3h1v1H12zM5 4h1v1H5zM8 4h1v1H8zM11 4h1v1H11zM4 5h1v1H4zM7 5h1v1H7zM10 5h1v1H10zM3 6h1v1H3zM6 6h1v1H6zM9 6h1v1H9zM12 6h1v1H12zM5 7h1v1H5zM8 7h1v1H8zM11 7h1v1H11zM4 8h1v1H4zM7 8h1v1H7zM10 8h1v1H10zM3 9h1v1H3zM6 9h1v1H6zM9 9h1v1H9zM12 9h1v1H12zM5 10h1v1H5zM8 10h1v1H8zM11 10h2v1H11zM4 11h1v1H4zM7 11h1v1H7zM10 11h3v1H10zM3 12h1v1H3zM11 12h2v1H11z"/><path fill="#8fd46a" d="M3 4h2v1H3zM6 4h1v1H6zM3 5h1v1H3z"/><path fill="#62b04a" d="M7 4h1v1H7zM9 4h2v1H9zM5 5h2v1H5zM8 5h2v1H8zM4 6h2v1H4zM7 6h2v1H7zM3 7h2v1H3zM6 7h1v1H6zM3 8h1v1H3zM5 8h1v1H5z"/><path fill="#468a36" d="M12 4h1v1H12zM11 5h2v1H11zM10 6h2v1H10zM7 7h1v1H7zM9 7h2v1H9zM12 7h1v1H12zM6 8h1v1H6zM8 8h2v1H8zM4 9h2v1H4zM7 9h2v1H7zM3 10h2v1H3zM6 10h2v1H6zM3 11h1v1H3zM5 11h1v1H5z"/><path fill="#326a28" d="M11 8h2v1H11zM10 9h2v1H10zM9 10h2v1H9zM6 11h1v1H6zM8 11h2v1H8zM4 12h1v1H4z"/></svg>`,
  blue_dragonhide: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1428" d="M3 2h1v1H3zM12 2h1v1H12zM2 3h1v1H2zM4 3h8v1H4zM13 3h1v1H13zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM5 12h6v1H5zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11z"/><path fill="#1c3470" d="M3 3h1v1H3zM12 3h1v1H12zM5 4h1v1H5zM8 4h1v1H8zM11 4h1v1H11zM4 5h1v1H4zM7 5h1v1H7zM10 5h1v1H10zM3 6h1v1H3zM6 6h1v1H6zM9 6h1v1H9zM12 6h1v1H12zM5 7h1v1H5zM8 7h1v1H8zM11 7h1v1H11zM4 8h1v1H4zM7 8h1v1H7zM10 8h1v1H10zM3 9h1v1H3zM6 9h1v1H6zM9 9h1v1H9zM12 9h1v1H12zM5 10h1v1H5zM8 10h1v1H8zM11 10h2v1H11zM4 11h1v1H4zM7 11h1v1H7zM10 11h3v1H10zM3 12h1v1H3zM11 12h2v1H11z"/><path fill="#8ab8ff" d="M3 4h2v1H3zM6 4h1v1H6zM3 5h1v1H3z"/><path fill="#5a8ae8" d="M7 4h1v1H7zM9 4h2v1H9zM5 5h2v1H5zM8 5h2v1H8zM4 6h2v1H4zM7 6h2v1H7zM3 7h2v1H3zM6 7h1v1H6zM3 8h1v1H3zM5 8h1v1H5z"/><path fill="#3c66c4" d="M12 4h1v1H12zM11 5h2v1H11zM10 6h2v1H10zM7 7h1v1H7zM9 7h2v1H9zM12 7h1v1H12zM6 8h1v1H6zM8 8h2v1H8zM4 9h2v1H4zM7 9h2v1H7zM3 10h2v1H3zM6 10h2v1H6zM3 11h1v1H3zM5 11h1v1H5z"/><path fill="#2a4a98" d="M11 8h2v1H11zM10 9h2v1H10zM9 10h2v1H9zM6 11h1v1H6zM8 11h2v1H8zM4 12h1v1H4z"/></svg>`,
  red_dragonhide: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#200808" d="M3 2h1v1H3zM12 2h1v1H12zM2 3h1v1H2zM4 3h8v1H4zM13 3h1v1H13zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM5 12h6v1H5zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11z"/><path fill="#621a16" d="M3 3h1v1H3zM12 3h1v1H12zM5 4h1v1H5zM8 4h1v1H8zM11 4h1v1H11zM4 5h1v1H4zM7 5h1v1H7zM10 5h1v1H10zM3 6h1v1H3zM6 6h1v1H6zM9 6h1v1H9zM12 6h1v1H12zM5 7h1v1H5zM8 7h1v1H8zM11 7h1v1H11zM4 8h1v1H4zM7 8h1v1H7zM10 8h1v1H10zM3 9h1v1H3zM6 9h1v1H6zM9 9h1v1H9zM12 9h1v1H12zM5 10h1v1H5zM8 10h1v1H8zM11 10h2v1H11zM4 11h1v1H4zM7 11h1v1H7zM10 11h3v1H10zM3 12h1v1H3zM11 12h2v1H11z"/><path fill="#ff8a7a" d="M3 4h2v1H3zM6 4h1v1H6zM3 5h1v1H3z"/><path fill="#e05a4a" d="M7 4h1v1H7zM9 4h2v1H9zM5 5h2v1H5zM8 5h2v1H8zM4 6h2v1H4zM7 6h2v1H7zM3 7h2v1H3zM6 7h1v1H6zM3 8h1v1H3zM5 8h1v1H5z"/><path fill="#b43a30" d="M12 4h1v1H12zM11 5h2v1H11zM10 6h2v1H10zM7 7h1v1H7zM9 7h2v1H9zM12 7h1v1H12zM6 8h1v1H6zM8 8h2v1H8zM4 9h2v1H4zM7 9h2v1H7zM3 10h2v1H3zM6 10h2v1H6zM3 11h1v1H3zM5 11h1v1H5z"/><path fill="#8a2822" d="M11 8h2v1H11zM10 9h2v1H10zM9 10h2v1H9zM6 11h1v1H6zM8 11h2v1H8zM4 12h1v1H4z"/></svg>`,
  black_dragonhide: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#4a4a58" d="M3 2h1v1H3zM12 2h1v1H12zM2 3h1v1H2zM4 3h8v1H4zM13 3h1v1H13zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM5 12h6v1H5zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11z"/><path fill="#16161c" d="M3 3h1v1H3zM12 3h1v1H12zM5 4h1v1H5zM8 4h1v1H8zM11 4h1v1H11zM4 5h1v1H4zM7 5h1v1H7zM10 5h1v1H10zM3 6h1v1H3zM6 6h1v1H6zM9 6h1v1H9zM12 6h1v1H12zM5 7h1v1H5zM8 7h1v1H8zM11 7h1v1H11zM4 8h1v1H4zM7 8h1v1H7zM10 8h1v1H10zM3 9h1v1H3zM6 9h1v1H6zM9 9h1v1H9zM12 9h1v1H12zM5 10h1v1H5zM8 10h1v1H8zM11 10h2v1H11zM4 11h1v1H4zM7 11h1v1H7zM10 11h3v1H10zM3 12h1v1H3zM11 12h2v1H11z"/><path fill="#6a6a7a" d="M3 4h2v1H3zM6 4h1v1H6zM3 5h1v1H3z"/><path fill="#4a4a58" d="M7 4h1v1H7zM9 4h2v1H9zM5 5h2v1H5zM8 5h2v1H8zM4 6h2v1H4zM7 6h2v1H7zM3 7h2v1H3zM6 7h1v1H6zM3 8h1v1H3zM5 8h1v1H5z"/><path fill="#33333e" d="M12 4h1v1H12zM11 5h2v1H11zM10 6h2v1H10zM7 7h1v1H7zM9 7h2v1H9zM12 7h1v1H12zM6 8h1v1H6zM8 8h2v1H8zM4 9h2v1H4zM7 9h2v1H7zM3 10h2v1H3zM6 10h2v1H6zM3 11h1v1H3zM5 11h1v1H5z"/><path fill="#24242c" d="M11 8h2v1H11zM10 9h2v1H10zM9 10h2v1H9zM6 11h1v1H6zM8 11h2v1H8zM4 12h1v1H4z"/></svg>`,

  raw_chicken: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1418" d="M5 2h4v1H5zM3 3h2v1H3zM9 3h2v1H9zM2 4h1v1H2zM11 4h1v1H11zM2 5h1v1H2zM11 5h1v1H11zM1 6h1v1H1zM12 6h1v1H12zM1 7h1v1H1zM12 7h1v1H12zM2 8h1v1H2zM11 8h1v1H11zM2 9h1v1H2zM11 9h1v1H11zM3 10h2v1H3zM12 10h1v1H12zM5 11h5v1H5zM13 11h2v1H13zM10 12h1v1H10zM15 12h1v1H15zM11 13h1v1H11zM15 13h1v1H15zM11 14h1v1H11zM15 14h1v1H15zM12 15h3v1H12z"/><path fill="#ffd6d6" d="M5 3h3v1H5zM3 4h3v1H3zM3 5h2v1H3zM2 6h1v1H2z"/><path fill="#f4b0b0" d="M8 3h1v1H8zM6 4h5v1H6zM5 5h5v1H5zM3 6h5v1H3zM2 7h4v1H2zM3 8h1v1H3z"/><path fill="#e08888" d="M10 5h1v1H10zM8 6h4v1H8zM6 7h5v1H6zM4 8h5v1H4zM3 9h4v1H3z"/><path fill="#c06464" d="M11 7h1v1H11zM9 8h2v1H9zM7 9h4v1H7zM5 10h4v1H5z"/><path fill="#fff6ea" d="M9 10h3v1H9zM10 11h3v1H10zM11 12h4v1H11zM12 13h3v1H12zM12 14h3v1H12z"/></svg>`,
  cooked_chicken: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1404" d="M5 2h4v1H5zM3 3h2v1H3zM9 3h2v1H9zM2 4h1v1H2zM11 4h1v1H11zM2 5h1v1H2zM11 5h1v1H11zM1 6h1v1H1zM12 6h1v1H12zM1 7h1v1H1zM12 7h1v1H12zM2 8h1v1H2zM11 8h1v1H11zM2 9h1v1H2zM11 9h1v1H11zM3 10h2v1H3zM12 10h1v1H12zM5 11h5v1H5zM13 11h2v1H13zM10 12h1v1H10zM15 12h1v1H15zM11 13h1v1H11zM15 13h1v1H15zM11 14h1v1H11zM15 14h1v1H15zM12 15h3v1H12z"/><path fill="#f6c66a" d="M5 3h3v1H5zM3 4h3v1H3zM3 5h2v1H3zM2 6h1v1H2z"/><path fill="#e09a3a" d="M8 3h1v1H8zM6 4h5v1H6zM5 5h5v1H5zM3 6h1v1H3zM5 6h2v1H5zM2 7h3v1H2zM3 8h1v1H3z"/><path fill="#b86a1e" d="M10 5h1v1H10zM8 6h4v1H8zM6 7h2v1H6zM9 7h2v1H9zM4 8h2v1H4zM7 8h2v1H7zM3 9h4v1H3z"/><path fill="#5a2a0a" d="M4 6h1v1H4zM7 6h1v1H7zM5 7h1v1H5zM8 7h1v1H8zM6 8h1v1H6zM9 8h1v1H9zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#8a4a12" d="M11 7h1v1H11zM10 8h1v1H10zM8 9h2v1H8zM5 10h4v1H5z"/><path fill="#fff6ea" d="M9 10h3v1H9zM10 11h3v1H10zM11 12h4v1H11zM12 13h3v1H12zM12 14h3v1H12z"/></svg>`,
  raw_shrimp: `<svg viewBox="0 0 16 16"><path d="M4,8 Q8,4 12,8 Q10,12 6,10 Z" fill="#FFA07A"/><circle cx="5" cy="9" r="0.5" fill="#000"/></svg>`,
  cooked_shrimp: `<svg viewBox="0 0 16 16"><path d="M4,8 Q8,4 12,8 Q10,12 6,10 Z" fill="#FF6347"/><circle cx="5" cy="9" r="0.5" fill="#000"/></svg>`,

  copper_axe: `<svg viewBox="0 0 16 16"><rect x="7" y="1" width="2" height="10" fill="#8B4513"/><rect x="2" y="3" width="5" height="2" fill="#CD7F32"/><rect x="1" y="4" width="2" height="3" fill="#E9A950"/></svg>`,
  copper_pick: `<svg viewBox="0 0 16 16"><rect x="7" y="1" width="2" height="9" fill="#8B4513"/><path d="M2,14 L8,10 L14,14 L14,12 L8,8 L2,12 Z" fill="#CD7F32"/><path d="M3,13 L8,9.5 L13,13" stroke="#E9A950" stroke-width="1" fill="none"/></svg>`,
  basic_rod: `<svg viewBox="0 0 16 16"><rect x="2" y="7" width="10" height="2" fill="#8B4513"/><line x1="12" y1="8" x2="14" y2="12" stroke="#666" stroke-width="1"/><circle cx="14" cy="12" r="1" fill="#888"/></svg>`,

  copper_gloves: `<svg viewBox="0 0 16 16"><path d="M3,6 L5,4 L7,4 L7,8 L5,10 L3,10 Z" fill="#CD7F32"/><path d="M9,6 L11,4 L13,4 L13,10 L11,10 L9,8 Z" fill="#CD7F32"/><rect x="5" y="10" width="6" height="4" fill="#B87333"/></svg>`,
  iron_gloves: `<svg viewBox="0 0 16 16"><path d="M3,6 L5,4 L7,4 L7,8 L5,10 L3,10 Z" fill="#A0A0A0"/><path d="M9,6 L11,4 L13,4 L13,10 L11,10 L9,8 Z" fill="#A0A0A0"/><rect x="5" y="10" width="6" height="4" fill="#808080"/></svg>`,
  steel_gloves: `<svg viewBox="0 0 16 16"><path d="M3,6 L5,4 L7,4 L7,8 L5,10 L3,10 Z" fill="#71797E"/><path d="M9,6 L11,4 L13,4 L13,10 L11,10 L9,8 Z" fill="#71797E"/><rect x="5" y="10" width="6" height="4" fill="#5a6268"/></svg>`,
  cobalt_gloves: `<svg viewBox="0 0 16 16"><path d="M3,6 L5,4 L7,4 L7,8 L5,10 L3,10 Z" fill="#0047AB"/><path d="M9,6 L11,4 L13,4 L13,10 L11,10 L9,8 Z" fill="#0047AB"/><rect x="5" y="10" width="6" height="4" fill="#00308F"/></svg>`,
  titanium_gloves: `<svg viewBox="0 0 16 16"><path d="M3,6 L5,4 L7,4 L7,8 L5,10 L3,10 Z" fill="#3a7a3a"/><path d="M9,6 L11,4 L13,4 L13,10 L11,10 L9,8 Z" fill="#3a7a3a"/><rect x="5" y="10" width="6" height="4" fill="#2a6a2a"/></svg>`,
  mythril_gloves: `<svg viewBox="0 0 16 16"><path d="M3,6 L5,4 L7,4 L7,8 L5,10 L3,10 Z" fill="#9a4a9a"/><path d="M9,6 L11,4 L13,4 L13,10 L11,10 L9,8 Z" fill="#9a4a9a"/><rect x="5" y="10" width="6" height="4" fill="#7a3a7a"/></svg>`,

  copper_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#CD7F32" stroke-width="3"/><circle cx="8" cy="8" r="2" fill="#1a1a1a"/></svg>`,
  iron_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#A0A0A0" stroke-width="3"/><circle cx="8" cy="8" r="2" fill="#1a1a1a"/></svg>`,
  gold_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#FFD700" stroke-width="3"/><circle cx="8" cy="8" r="2" fill="#1a1a1a"/></svg>`,
  ruby_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#FFD700" stroke-width="2"/><circle cx="8" cy="4" r="2.5" fill="#E0115F"/><circle cx="8" cy="8" r="2" fill="#1a1a1a"/></svg>`,
  sapphire_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#C0C0C0" stroke-width="2"/><circle cx="8" cy="4" r="2.5" fill="#0F52BA"/><circle cx="8" cy="8" r="2" fill="#1a1a1a"/></svg>`,
  emerald_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#FFD700" stroke-width="2"/><circle cx="8" cy="4" r="2.5" fill="#50C878"/><circle cx="8" cy="8" r="2" fill="#1a1a1a"/></svg>`,
  diamond_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#E5E4E2" stroke-width="2"/><polygon points="8,2 6,5 10,5" fill="#B9F2FF"/><polygon points="6,5 10,5 8,7" fill="#E0FFFF"/><circle cx="8" cy="8" r="2" fill="#1a1a1a"/></svg>`,
  void_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#4a4a6e" stroke-width="2"/><circle cx="8" cy="4" r="2.5" fill="#6600cc"/><circle cx="8" cy="8" r="2" fill="#1a1a1a"/><path d="M6,3 L10,5 M10,3 L6,5" stroke="#9966ff" stroke-width="0.5"/></svg>`,
  infernal_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#8B0000" stroke-width="2"/><circle cx="8" cy="4" r="2.5" fill="#FF4500"/><circle cx="8" cy="8" r="2" fill="#1a1a1a"/><path d="M6,3 Q8,2 10,3" stroke="#FFD700" stroke-width="0.8" fill="none"/></svg>`,

  copper_amulet: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#CD7F32"/><path d="M8,7 L8,2" stroke="#8B4513" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#8B4513"/></svg>`,
  iron_amulet: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#A0A0A0"/><path d="M8,7 L8,2" stroke="#696969" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#696969"/></svg>`,
  gold_amulet: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#FFD700"/><path d="M8,7 L8,2" stroke="#DAA520" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#DAA520"/></svg>`,
  ruby_amulet: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#FFD700"/><polygon points="8,9 7,10 9,10" fill="#E0115F"/><path d="M8,7 L8,2" stroke="#DAA520" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#DAA520"/></svg>`,
  sapphire_amulet: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#C0C0C0"/><polygon points="8,9 7,10 9,10" fill="#0F52BA"/><path d="M8,7 L8,2" stroke="#A9A9A9" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#A9A9A9"/></svg>`,
  emerald_amulet: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#FFD700"/><polygon points="8,9 7,10 9,10" fill="#50C878"/><path d="M8,7 L8,2" stroke="#DAA520" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#DAA520"/></svg>`,
  diamond_amulet: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#E5E4E2"/><polygon points="8,8 7,10 9,10" fill="#B9F2FF"/><path d="M8,7 L8,2" stroke="#C0C0C0" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#C0C0C0"/></svg>`,
  ancient_amulet: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#8B4513"/><path d="M8,9 Q6,10 7,11 Q8,10 9,11 Q10,10 8,9" fill="#2E8B57"/><path d="M8,7 L8,2" stroke="#654321" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#2E8B57"/><circle cx="7" cy="9.5" r="0.5" fill="#FFD700"/><circle cx="9" cy="9.5" r="0.5" fill="#FFD700"/></svg>`,
  void_heart: `<svg viewBox="0 0 16 16"><path d="M8,13 L3,8 Q3,5 5,4 Q8,3 8,6 Q8,3 11,4 Q13,5 13,8 Z" fill="#6600cc"/><circle cx="8" cy="8" r="2" fill="#9966ff"/></svg>`,
  infernal_pendant: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#8B0000"/><polygon points="8,8 6,10 10,10" fill="#FF4500"/><path d="M8,7 L8,2" stroke="#8B0000" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#FF4500"/><path d="M7,9 L9,11" stroke="#FFD700" stroke-width="0.5"/></svg>`,
  glacial_amulet: `<svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="3" fill="#87CEEB"/><polygon points="8,8 6,10 10,10 8,8" fill="#B0E0E6"/><path d="M8,7 L8,2" stroke="#87CEEB" stroke-width="1.5"/><circle cx="8" cy="2" r="1" fill="#B0E0E6"/><polygon points="8,9 7,10 9,10" fill="#FFF"/></svg>`,
  
  abyssal_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#1a0533" stroke-width="3"/><circle cx="8" cy="8" r="5" fill="none" stroke="#7c3aed" stroke-width="1.5"/><circle cx="8" cy="3" r="1.5" fill="#4c1d95"/><circle cx="8" cy="3" r="0.8" fill="#a78bfa"/><path d="M6,3 Q8,1 10,3" stroke="#7c3aed" stroke-width="0.5" fill="none"/></svg>`,
  abyssal_amulet: `<svg viewBox="0 0 16 16"><polygon points="8,4 10,9 8,12 6,9" fill="#2d1b4e"/><polygon points="8,5 9.5,9 8,11 6.5,9" fill="#4c1d95"/><circle cx="8" cy="8" r="1.2" fill="#7c3aed"/><circle cx="8" cy="8" r="0.6" fill="#a78bfa"/><path d="M8,4 L8,2" stroke="#4c1d95" stroke-width="1.5"/><circle cx="8" cy="1.5" r="1" fill="#2d1b4e"/></svg>`,
  abyssal_cape: `<svg viewBox="0 0 16 16"><path d="M4,2 L12,2 L14,14 L8,12 L2,14 Z" fill="#1a0533"/><path d="M5,3 L11,3 L12,12 L8,10 L4,12 Z" fill="#2d1b4e"/><path d="M6,5 Q8,4 10,5 Q8,7 6,5" fill="#4c1d95"/><path d="M7,8 L9,8 M8,7 L8,9" stroke="#7c3aed" stroke-width="0.5"/></svg>`,
  tidalscale_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#0c2a4a" stroke-width="3"/><circle cx="8" cy="8" r="5" fill="none" stroke="#0ea5e9" stroke-width="1.5"/><circle cx="8" cy="3" r="1.5" fill="#0c4a6e"/><circle cx="8" cy="3" r="0.8" fill="#38bdf8"/><path d="M6,3 Q8,1 10,3" stroke="#0ea5e9" stroke-width="0.5" fill="none"/></svg>`,
  tidalscale_amulet: `<svg viewBox="0 0 16 16"><polygon points="8,4 10,9 8,12 6,9" fill="#0c2a4a"/><polygon points="8,5 9.5,9 8,11 6.5,9" fill="#0c4a6e"/><circle cx="8" cy="8" r="1.2" fill="#0ea5e9"/><circle cx="8" cy="8" r="0.6" fill="#7dd3fc"/><path d="M8,4 L8,2" stroke="#0c4a6e" stroke-width="1.5"/><circle cx="8" cy="1.5" r="1" fill="#0c2a4a"/></svg>`,
  tidalscale_cape: `<svg viewBox="0 0 16 16"><path d="M4,2 L12,2 L14,14 L8,12 L2,14 Z" fill="#0c2a4a"/><path d="M5,3 L11,3 L12,12 L8,10 L4,12 Z" fill="#0c4a6e"/><path d="M6,5 Q8,4 10,5 Q8,7 6,5" fill="#0ea5e9"/><path d="M7,8 L9,8 M8,7 L8,9" stroke="#38bdf8" stroke-width="0.5"/></svg>`,
  abyssweave_ring: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#0a1a2e" stroke-width="3"/><circle cx="8" cy="8" r="5" fill="none" stroke="#06b6d4" stroke-width="1.5"/><circle cx="8" cy="3" r="1.5" fill="#0e3a4a"/><circle cx="8" cy="3" r="0.8" fill="#67e8f9"/><path d="M6,3 Q8,1 10,3" stroke="#06b6d4" stroke-width="0.5" fill="none"/></svg>`,
  abyssweave_amulet: `<svg viewBox="0 0 16 16"><polygon points="8,4 10,9 8,12 6,9" fill="#0a1a2e"/><polygon points="8,5 9.5,9 8,11 6.5,9" fill="#0e3a4a"/><circle cx="8" cy="8" r="1.2" fill="#06b6d4"/><circle cx="8" cy="8" r="0.6" fill="#a5f3fc"/><path d="M8,4 L8,2" stroke="#0e3a4a" stroke-width="1.5"/><circle cx="8" cy="1.5" r="1" fill="#0a1a2e"/></svg>`,
  abyssweave_cape: `<svg viewBox="0 0 16 16"><path d="M4,2 L12,2 L14,14 L8,12 L2,14 Z" fill="#0a1a2e"/><path d="M5,3 L11,3 L12,12 L8,10 L4,12 Z" fill="#0e3a4a"/><path d="M6,5 Q8,4 10,5 Q8,7 6,5" fill="#06b6d4"/><path d="M7,8 L9,8 M8,7 L8,9" stroke="#67e8f9" stroke-width="0.5"/></svg>`,

  leather_cape: `<svg viewBox="0 0 16 16"><path d="M4,2 L12,2 L14,14 L8,12 L2,14 Z" fill="#8B4513"/><path d="M5,3 L11,3 L12,12 L8,10 L4,12 Z" fill="#A0522D"/></svg>`,
  wool_cape: `<svg viewBox="0 0 16 16"><path d="M4,2 L12,2 L14,14 L8,12 L2,14 Z" fill="#E8E8E8"/><path d="M5,3 L11,3 L12,12 L8,10 L4,12 Z" fill="#F5F5F5"/></svg>`,
  silk_cape: `<svg viewBox="0 0 16 16"><path d="M4,2 L12,2 L14,14 L8,12 L2,14 Z" fill="#DC143C"/><path d="M5,3 L11,3 L12,12 L8,10 L4,12 Z" fill="#FF6347"/></svg>`,
  shadow_cape: `<svg viewBox="0 0 16 16"><path d="M4,2 L12,2 L14,14 L8,12 L2,14 Z" fill="#1a1a2e"/><path d="M5,3 L11,3 L12,12 L8,10 L4,12 Z" fill="#2d2d4a"/><path d="M6,5 L10,5 M7,8 L9,8" stroke="#4a4a6a" stroke-width="0.5"/></svg>`,
  infernal_cape: `<svg viewBox="0 0 16 16"><path d="M4,2 L12,2 L14,14 L8,12 L2,14 Z" fill="#8B0000"/><path d="M5,3 L11,3 L12,12 L8,10 L4,12 Z" fill="#DC143C"/><path d="M6,6 Q8,4 10,6 Q8,8 6,6" fill="#FF4500"/></svg>`,

  ectoplasm: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1e14" d="M5 3h6v1H5zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM5 11h1v1H5zM11 11h1v1H11zM13 11h1v1H13zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h1v1H10zM12 12h1v1H12zM7 13h1v1H7zM9 13h1v1H9z"/><path fill="#e2ffe6" d="M5 4h2v1H5zM4 5h1v1H4zM6 6h1v1H6zM5 7h1v1H5z"/><path fill="#a8f8b8" d="M7 4h4v1H7zM5 5h5v1H5zM4 6h2v1H4zM7 6h2v1H7zM3 7h2v1H3zM6 7h1v1H6zM3 8h2v1H3zM3 9h1v1H3z"/><path fill="#6ae68a" d="M10 5h2v1H10zM9 6h3v1H9zM7 7h5v1H7zM5 8h5v1H5zM4 9h4v1H4zM3 10h4v1H3zM4 11h1v1H4z"/><path fill="#3ac066" d="M12 7h1v1H12zM10 8h3v1H10zM8 9h5v1H8zM7 10h4v1H7zM6 11h3v1H6zM7 12h1v1H7z"/><path fill="#1e8a46" d="M11 10h2v1H11zM9 11h2v1H9zM12 11h1v1H12zM9 12h1v1H9z"/></svg>`,
  vital_essence: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#061a22" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h2v1H5zM9 4h1v1H9zM4 5h1v1H4zM10 5h1v1H10zM3 6h1v1H3zM11 6h1v1H11zM3 7h1v1H3zM12 7h1v1H12zM2 8h1v1H2zM12 8h1v1H12zM2 9h1v1H2zM12 9h1v1H12zM2 10h1v1H2zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM11 12h1v1H11zM4 13h2v1H4zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#7a6040" d="M7 2h1v1H7z"/><path fill="#4a3a2a" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#2a4a58" d="M7 4h2v1H7zM5 5h5v1H5zM4 6h7v1H4z"/><path fill="#e2fbff" d="M4 7h2v1H4zM3 8h3v1H3zM3 9h3v1H3z"/><path fill="#3ad8f0" d="M6 7h6v1H6zM6 8h2v1H6zM9 8h3v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM3 10h5v1H3zM9 10h1v1H9zM4 11h5v1H4zM4 12h4v1H4zM6 13h1v1H6z"/><path fill="#e6fdff" d="M8 8h1v1H8zM7 9h1v1H7zM9 9h1v1H9zM8 10h1v1H8z"/><path fill="#1a9ab8" d="M11 9h1v1H11zM10 10h2v1H10zM9 11h3v1H9zM8 12h3v1H8zM7 13h3v1H7z"/></svg>`,
  rotten_flesh: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141a0c" d="M4 3h8v1H4zM3 4h1v1H3zM12 4h1v1H12zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h3v1H3zM11 12h2v1H11zM6 13h5v1H6z"/><path fill="#b4c48a" d="M4 4h3v1H4zM3 5h2v1H3zM3 6h1v1H3z"/><path fill="#94a46a" d="M7 4h5v1H7zM5 5h6v1H5zM4 6h5v1H4zM2 7h3v1H2zM2 8h4v1H2zM2 9h2v1H2z"/><path fill="#768a52" d="M11 5h2v1H11zM9 6h1v1H9zM11 6h2v1H11zM7 7h4v1H7zM12 7h1v1H12zM6 8h5v1H6zM4 9h2v1H4zM7 9h2v1H7zM3 10h5v1H3zM3 11h3v1H3z"/><path fill="#44562e" d="M10 6h1v1H10zM6 9h1v1H6zM12 10h1v1H12zM11 11h2v1H11zM9 12h2v1H9z"/><path fill="#6a4a6a" d="M5 7h2v1H5zM11 7h1v1H11zM9 10h2v1H9z"/><path fill="#5a6e3e" d="M13 7h1v1H13zM11 8h3v1H11zM9 9h5v1H9zM8 10h1v1H8zM11 10h1v1H11zM6 11h5v1H6zM6 12h3v1H6z"/></svg>`,
  void_crystal: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#06020e" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h1v1H6zM9 13h1v1H9zM7 14h2v1H7z"/><path fill="#b07aff" d="M7 2h1v1H7zM6 3h2v1H6zM5 4h2v1H5zM5 5h3v1H5z"/><path fill="#4a2280" d="M8 2h1v1H8zM8 3h2v1H8zM8 4h3v1H8zM8 5h3v1H8z"/><path fill="#f0e2ff" d="M7 4h1v1H7z"/><path fill="#7a3ec0" d="M5 6h3v1H5zM5 7h3v1H5zM5 8h3v1H5zM5 9h3v1H5zM5 10h3v1H5zM5 11h3v1H5zM6 12h2v1H6zM7 13h1v1H7z"/><path fill="#1a0a2e" d="M8 6h1v1H8zM8 7h1v1H8zM8 8h1v1H8zM8 9h1v1H8zM8 10h1v1H8z"/><path fill="#2e1452" d="M9 6h2v1H9zM9 7h2v1H9zM9 8h2v1H9zM9 9h2v1H9zM9 10h2v1H9zM8 11h3v1H8zM8 12h2v1H8zM8 13h1v1H8z"/></svg>`,
  shadow_essence: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#08040e" d="M7 2h2v1H7zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h6v1H5z"/><path fill="#6a40a0" d="M7 3h2v1H7zM7 4h4v1H7zM9 5h2v1H9zM9 6h3v1H9zM6 7h1v1H6zM9 7h2v1H9zM5 8h2v1H5zM9 8h2v1H9zM5 9h2v1H5zM5 10h2v1H5zM5 11h2v1H5zM5 12h6v1H5z"/><path fill="#2e1a48" d="M5 4h2v1H5zM4 5h5v1H4zM11 5h1v1H11zM3 6h3v1H3zM12 6h1v1H12zM3 7h3v1H3zM11 7h2v1H11zM3 8h2v1H3zM11 8h2v1H11zM3 9h2v1H3zM10 9h3v1H10zM3 10h2v1H3zM9 10h1v1H9zM11 10h2v1H11zM4 11h1v1H4zM7 11h5v1H7z"/><path fill="#9a6ad0" d="M6 6h1v1H6zM10 10h1v1H10z"/><path fill="#4a2a72" d="M7 6h2v1H7zM7 7h2v1H7zM7 8h1v1H7zM7 9h3v1H7zM7 10h2v1H7z"/><path fill="#e2ccff" d="M8 8h1v1H8z"/></svg>`,
  eternal_ember: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0602" d="M8 1h1v1H8zM7 2h1v1H7zM9 2h1v1H9zM7 3h1v1H7zM9 3h1v1H9zM6 4h1v1H6zM10 4h1v1H10zM5 5h2v1H5zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h7v1H5zM4 13h1v1H4zM12 13h1v1H12zM5 14h1v1H5zM11 14h1v1H11zM6 15h5v1H6z"/><path fill="#ff6a1a" d="M8 2h1v1H8zM8 3h1v1H8zM7 4h3v1H7zM10 5h1v1H10z"/><path fill="#ffb02a" d="M7 5h3v1H7zM5 6h2v1H5zM9 6h2v1H9zM5 7h1v1H5zM10 7h2v1H10zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM5 11h1v1H5zM10 11h1v1H10z"/><path fill="#ffe14a" d="M7 6h2v1H7zM6 7h1v1H6zM9 7h1v1H9zM5 8h1v1H5zM10 8h1v1H10zM5 9h1v1H5zM10 9h1v1H10zM5 10h1v1H5zM10 10h1v1H10zM6 11h4v1H6z"/><path fill="#fff8d8" d="M7 7h2v1H7zM6 8h4v1H6zM6 9h4v1H6zM6 10h4v1H6z"/><path fill="#3a2a24" d="M5 13h2v1H5zM8 13h4v1H8zM6 14h3v1H6zM10 14h1v1H10z"/><path fill="#5a4438" d="M7 13h1v1H7zM9 14h1v1H9z"/></svg>`,
  molten_core: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#200402" d="M7 1h2v1H7zM5 2h2v1H5zM9 2h2v1H9zM4 3h1v1H4zM11 3h1v1H11zM3 4h1v1H3zM12 4h1v1H12zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h2v1H5zM9 13h2v1H9zM7 14h2v1H7z"/><path fill="#ffc04a" d="M7 2h2v1H7zM5 3h4v1H5zM4 4h4v1H4zM3 5h3v1H3zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#ff8a2a" d="M9 3h2v1H9zM8 4h4v1H8zM6 5h4v1H6zM4 6h1v1H4zM7 6h2v1H7zM3 7h3v1H3zM7 7h1v1H7zM2 8h4v1H2zM3 9h1v1H3z"/><path fill="#3a1006" d="M10 5h1v1H10zM5 6h2v1H5zM11 6h1v1H11zM6 7h1v1H6zM5 10h1v1H5zM9 10h2v1H9zM10 11h1v1H10z"/><path fill="#e05a14" d="M11 5h2v1H11zM9 6h2v1H9zM12 6h1v1H12zM8 7h5v1H8zM6 8h5v1H6zM4 9h5v1H4zM3 10h2v1H3zM6 10h2v1H6zM4 11h2v1H4z"/><path fill="#b0300e" d="M13 7h1v1H13zM11 8h3v1H11zM9 9h4v1H9zM8 10h1v1H8zM11 10h1v1H11zM6 11h4v1H6zM5 12h4v1H5z"/><path fill="#7a1a0a" d="M12 10h1v1H12zM11 11h1v1H11zM9 12h2v1H9zM7 13h2v1H7z"/></svg>`,
  ember_core: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140604" d="M7 1h2v1H7zM5 2h2v1H5zM9 2h2v1H9zM4 3h1v1H4zM11 3h1v1H11zM3 4h1v1H3zM12 4h1v1H12zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h2v1H5zM9 13h2v1H9zM7 14h2v1H7z"/><path fill="#9a5034" d="M7 2h2v1H7zM5 3h4v1H5zM4 4h4v1H4zM3 5h3v1H3zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#7a3a24" d="M9 3h2v1H9zM8 4h4v1H8zM6 5h2v1H6zM9 5h2v1H9zM4 6h4v1H4zM3 7h2v1H3zM6 7h2v1H6zM2 8h4v1H2zM3 9h1v1H3z"/><path fill="#ff8a1a" d="M8 5h1v1H8zM8 6h1v1H8zM5 7h1v1H5zM6 8h1v1H6zM10 8h1v1H10zM9 9h1v1H9zM6 10h1v1H6zM9 10h1v1H9z"/><path fill="#5a2a1a" d="M11 5h2v1H11zM9 6h4v1H9zM8 7h5v1H8zM8 8h2v1H8zM4 9h4v1H4zM3 10h3v1H3zM7 10h1v1H7zM4 11h2v1H4z"/><path fill="#3e1c12" d="M13 7h1v1H13zM11 8h3v1H11zM10 9h3v1H10zM8 10h1v1H8zM10 10h2v1H10zM6 11h4v1H6zM5 12h4v1H5z"/><path fill="#ffd34a" d="M7 8h1v1H7zM8 9h1v1H8z"/><path fill="#2a120c" d="M12 10h1v1H12zM10 11h2v1H10zM9 12h2v1H9zM7 13h2v1H7z"/></svg>`,
  phoenix_feather: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#200804" d="M12 0h1v1H12zM11 1h1v1H11zM13 1h1v1H13zM9 2h2v1H9zM14 2h1v1H14zM8 3h1v1H8zM12 3h2v1H12zM15 3h1v1H15zM6 4h2v1H6zM12 4h1v1H12zM14 4h1v1H14zM5 5h1v1H5zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM3 7h1v1H3zM11 7h1v1H11zM3 8h1v1H3zM10 8h1v1H10zM3 9h1v1H3zM9 9h1v1H9zM2 10h1v1H2zM9 10h1v1H9zM2 11h1v1H2zM7 11h2v1H7zM2 12h1v1H2zM5 12h2v1H5zM3 13h2v1H3z"/><path fill="#ffe14a" d="M12 1h1v1H12zM11 2h3v1H11zM9 3h2v1H9zM14 3h1v1H14zM9 4h1v1H9zM11 4h1v1H11zM10 5h1v1H10z"/><path fill="#f2c070" d="M11 3h1v1H11zM10 4h1v1H10zM9 5h1v1H9zM8 6h1v1H8zM7 7h1v1H7zM6 8h2v1H6zM5 9h2v1H5zM5 10h1v1H5zM4 11h1v1H4zM3 12h1v1H3z"/><path fill="#ffb02a" d="M8 4h1v1H8zM6 5h3v1H6zM5 6h3v1H5zM4 7h3v1H4zM4 8h2v1H4zM4 9h1v1H4zM3 10h2v1H3zM3 11h1v1H3z"/><path fill="#ff6a1a" d="M9 6h1v1H9zM8 7h1v1H8z"/><path fill="#d8321a" d="M10 6h1v1H10zM9 7h2v1H9zM8 8h2v1H8zM7 9h2v1H7zM6 10h3v1H6zM5 11h2v1H5zM4 12h1v1H4z"/></svg>`,
  big_bones: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a2418" d="M9 1h3v1H9zM8 2h1v1H8zM12 2h1v1H12zM8 3h1v1H8zM13 3h1v1H13zM8 4h1v1H8zM14 4h1v1H14zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM13 6h1v1H13zM5 7h1v1H5zM10 7h3v1H10zM2 8h3v1H2zM9 8h1v1H9zM1 9h1v1H1zM8 9h1v1H8zM1 10h1v1H1zM7 10h1v1H7zM1 11h1v1H1zM7 11h1v1H7zM2 12h1v1H2zM7 12h1v1H7zM3 13h1v1H3zM6 13h1v1H6zM4 14h2v1H4z"/><path fill="#fffaf0" d="M9 2h2v1H9zM9 3h1v1H9zM11 4h1v1H11zM10 5h1v1H10zM2 9h1v1H2zM5 10h1v1H5zM4 11h1v1H4z"/><path fill="#efe6d2" d="M11 2h1v1H11zM10 3h1v1H10zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM11 5h2v1H11zM7 6h2v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h2v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#d6c9ac" d="M11 3h2v1H11zM10 4h1v1H10zM13 5h1v1H13zM9 6h1v1H9zM12 6h1v1H12zM8 7h1v1H8zM7 8h1v1H7zM5 9h2v1H5zM4 10h1v1H4zM3 11h1v1H3zM3 12h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#b0a284" d="M10 6h1v1H10zM9 7h1v1H9zM8 8h1v1H8zM7 9h1v1H7zM6 10h1v1H6z"/></svg>`,
  mossy_bones: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1e2416" d="M9 1h3v1H9zM8 2h1v1H8zM12 2h1v1H12zM8 3h1v1H8zM13 3h1v1H13zM8 4h1v1H8zM14 4h1v1H14zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM13 6h1v1H13zM5 7h1v1H5zM11 7h2v1H11zM2 8h3v1H2zM9 8h2v1H9zM1 9h1v1H1zM8 9h1v1H8zM1 10h1v1H1zM8 10h1v1H8zM1 11h1v1H1zM7 11h1v1H7zM2 12h1v1H2zM7 12h1v1H7zM3 13h1v1H3zM6 13h1v1H6zM4 14h2v1H4z"/><path fill="#f4f0dc" d="M9 2h2v1H9zM9 3h1v1H9zM2 9h1v1H2zM4 11h1v1H4z"/><path fill="#e2dcc0" d="M11 2h1v1H11zM10 3h1v1H10zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM11 5h2v1H11zM7 6h2v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h2v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#c8c0a0" d="M11 3h2v1H11zM10 4h1v1H10zM13 5h1v1H13zM12 6h1v1H12zM8 7h1v1H8zM7 8h1v1H7zM4 10h1v1H4zM3 11h1v1H3zM3 12h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#6e9a3a" d="M11 4h1v1H11zM10 5h1v1H10zM9 6h2v1H9zM5 9h2v1H5zM6 10h1v1H6z"/><path fill="#a49c7c" d="M9 7h1v1H9zM8 8h1v1H8zM7 9h1v1H7z"/><path fill="#46702a" d="M10 7h1v1H10zM5 10h1v1H5zM7 10h1v1H7z"/></svg>`,
  young_dragon_bones: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1e2418" d="M9 1h3v1H9zM8 2h1v1H8zM12 2h1v1H12zM8 3h1v1H8zM13 3h1v1H13zM8 4h1v1H8zM14 4h1v1H14zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM13 6h1v1H13zM5 7h1v1H5zM10 7h3v1H10zM2 8h3v1H2zM9 8h1v1H9zM1 9h1v1H1zM8 9h1v1H8zM1 10h1v1H1zM7 10h1v1H7zM1 11h1v1H1zM7 11h1v1H7zM2 12h1v1H2zM7 12h1v1H7zM3 13h1v1H3zM6 13h1v1H6zM4 14h2v1H4z"/><path fill="#f6fbe8" d="M9 2h2v1H9zM9 3h1v1H9zM11 4h1v1H11zM10 5h1v1H10zM2 9h1v1H2zM5 10h1v1H5zM4 11h1v1H4z"/><path fill="#e0ecc8" d="M11 2h1v1H11zM10 3h1v1H10zM12 4h2v1H12zM9 5h1v1H9zM11 5h2v1H11zM7 6h1v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h2v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#c2d4a4" d="M11 3h2v1H11zM10 4h1v1H10zM13 5h1v1H13zM9 6h1v1H9zM12 6h1v1H12zM8 7h1v1H8zM7 8h1v1H7zM5 9h2v1H5zM4 10h1v1H4zM3 11h1v1H3zM3 12h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#6a8a4a" d="M9 4h1v1H9zM8 5h1v1H8zM8 6h1v1H8z"/><path fill="#98ac7c" d="M10 6h1v1H10zM9 7h1v1H9zM8 8h1v1H8zM7 9h1v1H7zM6 10h1v1H6z"/></svg>`,
  small_dragon_bones: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1a10" d="M9 1h3v1H9zM8 2h1v1H8zM12 2h1v1H12zM8 3h1v1H8zM13 3h1v1H13zM6 4h1v1H6zM8 4h1v1H8zM14 4h1v1H14zM5 5h1v1H5zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM13 6h1v1H13zM5 7h1v1H5zM10 7h3v1H10zM2 8h3v1H2zM9 8h2v1H9zM1 9h1v1H1zM8 9h2v1H8zM11 9h1v1H11zM1 10h1v1H1zM7 10h1v1H7zM9 10h1v1H9zM11 10h1v1H11zM1 11h1v1H1zM7 11h1v1H7zM10 11h1v1H10zM2 12h1v1H2zM7 12h1v1H7zM3 13h1v1H3zM6 13h1v1H6zM4 14h2v1H4z"/><path fill="#fff4e6" d="M9 2h2v1H9zM9 3h1v1H9zM11 4h1v1H11zM10 5h1v1H10zM2 9h1v1H2zM5 10h1v1H5zM4 11h1v1H4z"/><path fill="#f2dcc0" d="M11 2h1v1H11zM10 3h1v1H10zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM11 5h2v1H11zM8 6h1v1H8zM11 6h1v1H11zM6 7h1v1H6zM5 8h2v1H5zM3 9h2v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#dcbc94" d="M11 3h2v1H11zM10 4h1v1H10zM13 5h1v1H13zM9 6h1v1H9zM12 6h1v1H12zM8 7h1v1H8zM7 8h1v1H7zM5 9h2v1H5zM4 10h1v1H4zM3 11h1v1H3zM3 12h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#c2702a" d="M6 5h1v1H6zM7 6h1v1H7zM7 7h1v1H7zM10 9h1v1H10zM10 10h1v1H10z"/><path fill="#b89468" d="M10 6h1v1H10zM9 7h1v1H9zM8 8h1v1H8zM7 9h1v1H7zM6 10h1v1H6z"/></svg>`,
  giant_bone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a2418" d="M9 0h4v1H9zM8 1h1v1H8zM13 1h1v1H13zM7 2h1v1H7zM14 2h1v1H14zM8 3h1v1H8zM14 3h1v1H14zM8 4h1v1H8zM15 4h1v1H15zM7 5h1v1H7zM15 5h1v1H15zM6 6h1v1H6zM15 6h1v1H15zM2 7h2v1H2zM5 7h1v1H5zM11 7h4v1H11zM1 8h1v1H1zM4 8h1v1H4zM10 8h1v1H10zM0 9h1v1H0zM9 9h1v1H9zM0 10h1v1H0zM8 10h1v1H8zM0 11h1v1H0zM7 11h1v1H7zM0 12h1v1H0zM7 12h1v1H7zM1 13h1v1H1zM7 13h1v1H7zM2 14h2v1H2zM7 14h1v1H7zM4 15h3v1H4z"/><path fill="#fffaf0" d="M9 1h2v1H9zM8 2h2v1H8zM12 3h1v1H12zM11 4h1v1H11zM2 8h2v1H2zM1 9h2v1H1zM1 10h1v1H1zM3 11h2v1H3zM3 12h1v1H3z"/><path fill="#efe6d2" d="M11 1h2v1H11zM10 2h2v1H10zM9 3h2v1H9zM13 3h1v1H13zM9 4h1v1H9zM12 4h3v1H12zM8 5h1v1H8zM11 5h3v1H11zM7 6h1v1H7zM11 6h2v1H11zM6 7h1v1H6zM5 8h1v1H5zM3 9h2v1H3zM2 10h2v1H2zM1 11h2v1H1zM5 11h2v1H5zM1 12h1v1H1zM4 12h2v1H4zM3 13h2v1H3z"/><path fill="#d6c9ac" d="M12 2h2v1H12zM11 3h1v1H11zM10 4h1v1H10zM9 5h2v1H9zM14 5h1v1H14zM8 6h2v1H8zM13 6h1v1H13zM7 7h2v1H7zM6 8h2v1H6zM5 9h2v1H5zM4 10h2v1H4zM2 12h1v1H2zM6 12h1v1H6zM2 13h1v1H2zM5 13h2v1H5zM4 14h2v1H4z"/><path fill="#b0a284" d="M10 6h1v1H10zM14 6h1v1H14zM9 7h2v1H9zM8 8h2v1H8zM7 9h2v1H7zM6 10h2v1H6zM6 14h1v1H6z"/></svg>`,
  dragon_bones: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#26180e" d="M10 0h1v1H10zM9 1h1v1H9zM11 1h2v1H11zM8 2h1v1H8zM13 2h1v1H13zM5 3h1v1H5zM8 3h1v1H8zM14 3h1v1H14zM4 4h1v1H4zM6 4h1v1H6zM8 4h1v1H8zM14 4h1v1H14zM5 5h1v1H5zM7 5h1v1H7zM14 5h1v1H14zM5 6h1v1H5zM14 6h1v1H14zM5 7h1v1H5zM11 7h3v1H11zM2 8h3v1H2zM10 8h1v1H10zM1 9h1v1H1zM10 9h1v1H10zM0 10h1v1H0zM8 10h2v1H8zM1 11h1v1H1zM7 11h1v1H7zM1 12h1v1H1zM7 12h1v1H7zM2 13h1v1H2zM7 13h1v1H7zM3 14h4v1H3z"/><path fill="#fff6ea" d="M10 1h1v1H10zM9 2h1v1H9zM12 3h1v1H12zM11 4h1v1H11zM2 9h1v1H2zM1 10h1v1H1zM4 11h1v1H4zM3 12h1v1H3z"/><path fill="#ecdcc4" d="M10 2h3v1H10zM9 3h2v1H9zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM11 5h2v1H11zM7 6h2v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h3v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM2 12h1v1H2zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#d0b896" d="M11 3h1v1H11zM10 4h1v1H10zM10 5h1v1H10zM13 5h1v1H13zM9 6h1v1H9zM12 6h1v1H12zM7 8h1v1H7zM6 9h1v1H6zM4 10h2v1H4zM3 11h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#a88c66" d="M13 3h1v1H13zM10 6h1v1H10zM13 6h1v1H13zM9 7h2v1H9zM8 8h1v1H8zM7 9h2v1H7zM6 10h2v1H6zM3 13h1v1H3zM6 13h1v1H6z"/><path fill="#7a4a2a" d="M5 4h1v1H5zM6 5h1v1H6zM6 6h1v1H6zM8 7h1v1H8zM9 8h1v1H9zM9 9h1v1H9z"/></svg>`,
  hellfire_bone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#120604" d="M10 0h1v1H10zM9 1h1v1H9zM11 1h2v1H11zM8 2h1v1H8zM13 2h1v1H13zM8 3h1v1H8zM14 3h1v1H14zM8 4h1v1H8zM14 4h1v1H14zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM14 6h1v1H14zM5 7h1v1H5zM11 7h3v1H11zM2 8h3v1H2zM10 8h1v1H10zM1 9h1v1H1zM9 9h1v1H9zM0 10h1v1H0zM8 10h1v1H8zM1 11h1v1H1zM7 11h1v1H7zM1 12h1v1H1zM7 12h1v1H7zM2 13h1v1H2zM7 13h1v1H7zM3 14h4v1H3z"/><path fill="#6a5248" d="M10 1h1v1H10zM9 2h1v1H9zM12 3h1v1H12zM11 4h1v1H11zM2 9h1v1H2zM1 10h1v1H1zM4 11h1v1H4zM3 12h1v1H3z"/><path fill="#4a3630" d="M10 2h3v1H10zM9 3h2v1H9zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM12 5h1v1H12zM7 6h2v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h3v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM2 12h1v1H2zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#33231e" d="M11 3h1v1H11zM10 4h1v1H10zM13 5h1v1H13zM9 6h1v1H9zM12 6h1v1H12zM8 7h1v1H8zM4 10h1v1H4zM3 11h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#1e1412" d="M13 3h1v1H13zM13 6h1v1H13zM10 7h1v1H10zM9 8h1v1H9zM8 9h1v1H8zM6 10h2v1H6zM3 13h1v1H3zM6 13h1v1H6z"/><path fill="#ffcf4a" d="M10 5h1v1H10zM7 8h1v1H7z"/><path fill="#ff7a1a" d="M11 5h1v1H11zM10 6h1v1H10zM9 7h1v1H9zM8 8h1v1H8zM6 9h2v1H6zM5 10h1v1H5z"/></svg>`,

  
  strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#ef4444" d="M3 8h10v1H3zM3 9h2v1H3zM6 9h3v1H6zM10 9h3v1H10zM2 10h3v1H2zM10 10h3v1H10zM2 11h3v1H2zM6 11h3v1H6zM10 11h2v1H10zM4 12h7v1H4z"/><path fill="#991b1b" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/><path fill="#ffe4e4" d="M5 9h1v1H5zM9 9h1v1H9zM5 10h5v1H5zM5 11h1v1H5zM9 11h1v1H9z"/></svg>`,
  attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#fb923c" d="M3 8h5v1H3zM10 8h3v1H10zM3 9h4v1H3zM9 9h4v1H9zM2 10h3v1H2zM6 10h1v1H6zM8 10h5v1H8zM2 11h4v1H2zM7 11h5v1H7zM4 12h1v1H4zM6 12h1v1H6zM8 12h3v1H8z"/><path fill="#fff1e0" d="M8 8h2v1H8zM7 9h2v1H7zM5 10h1v1H5zM7 10h1v1H7zM6 11h1v1H6zM5 12h1v1H5zM7 12h1v1H7z"/><path fill="#c2410c" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#3b82f6" d="M3 8h2v1H3zM10 8h3v1H10zM3 9h2v1H3zM10 9h3v1H10zM2 10h3v1H2zM10 10h3v1H10zM2 11h4v1H2zM9 11h3v1H9zM4 12h3v1H4zM8 12h3v1H8z"/><path fill="#e0ecff" d="M5 8h5v1H5zM5 9h5v1H5zM5 10h5v1H5zM6 11h3v1H6zM7 12h1v1H7z"/><path fill="#1e40af" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#4ade80" d="M3 8h4v1H3zM10 8h3v1H10zM3 9h5v1H3zM10 9h3v1H10zM2 10h5v1H2zM8 10h1v1H8zM10 10h3v1H10zM2 11h4v1H2zM7 11h5v1H7zM4 12h1v1H4zM6 12h5v1H6z"/><path fill="#14361f" d="M7 8h3v1H7zM8 9h2v1H8zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM5 12h1v1H5z"/><path fill="#15803d" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#8b5cf6" d="M3 8h4v1H3zM8 8h5v1H8zM3 9h3v1H3zM9 9h4v1H9zM2 10h3v1H2zM10 10h3v1H10zM2 11h4v1H2zM9 11h3v1H9zM4 12h3v1H4zM8 12h3v1H8z"/><path fill="#efe7ff" d="M7 8h1v1H7zM6 9h3v1H6zM5 10h5v1H5zM6 11h3v1H6zM7 12h1v1H7z"/><path fill="#4c1d95" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  lifesteal_potion: `<svg viewBox="0 0 16 16"><rect x="6" y="1" width="4" height="2" fill="#888"/><path d="M6,3 L5,5 L5,12 Q8,14 11,12 L11,5 L10,3 Z" fill="#333" stroke="#888888" stroke-width="0.7" stroke-linejoin="round"/><path d="M6,5 L6,11 Q8,12.5 10,11 L10,5 Z" fill="#8B008B"/><rect x="6.35" y="5.6" width="0.5" height="4.4" fill="#FFFFFF" opacity="0.22"/><path d="M8,6 Q9,7 8,8 Q7,7 8,6" fill="#FF1493"/></svg>`,
  
  supreme_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#fb923c" d="M4 6h8v1H4zM3 7h6v1H3zM11 7h2v1H11zM3 8h5v1H3zM10 8h3v1H10zM2 9h4v1H2zM7 9h1v1H7zM9 9h4v1H9zM2 10h5v1H2zM8 10h4v1H8zM3 11h3v1H3zM7 11h1v1H7zM9 11h2v1H9zM5 12h5v1H5z"/><path fill="#c2410c" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#fff1e0" d="M9 7h2v1H9zM8 8h2v1H8zM6 9h1v1H6zM8 9h1v1H8zM7 10h1v1H7zM6 11h1v1H6zM8 11h1v1H8z"/></svg>`,
  supreme_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#ef4444" d="M4 6h8v1H4zM3 7h10v1H3zM3 8h3v1H3zM7 8h3v1H7zM11 8h2v1H11zM2 9h4v1H2zM11 9h2v1H11zM2 10h4v1H2zM7 10h3v1H7zM11 10h1v1H11zM3 11h8v1H3zM5 12h5v1H5z"/><path fill="#991b1b" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#ffe4e4" d="M6 8h1v1H6zM10 8h1v1H10zM6 9h5v1H6zM6 10h1v1H6zM10 10h1v1H10z"/></svg>`,
  supreme_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#3b82f6" d="M4 6h8v1H4zM3 7h3v1H3zM11 7h2v1H11zM3 8h3v1H3zM11 8h2v1H11zM2 9h4v1H2zM11 9h2v1H11zM2 10h5v1H2zM10 10h2v1H10zM3 11h5v1H3zM9 11h2v1H9zM5 12h5v1H5z"/><path fill="#1e40af" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#e0ecff" d="M6 7h5v1H6zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  supreme_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#4ade80" d="M4 6h8v1H4zM3 7h5v1H3zM11 7h2v1H11zM3 8h6v1H3zM11 8h2v1H11zM2 9h6v1H2zM9 9h1v1H9zM11 9h2v1H11zM2 10h5v1H2zM8 10h4v1H8zM3 11h3v1H3zM7 11h4v1H7zM5 12h5v1H5z"/><path fill="#15803d" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#14361f" d="M8 7h3v1H8zM9 8h2v1H9zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM6 11h1v1H6z"/></svg>`,
  supreme_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#8b5cf6" d="M4 6h8v1H4zM3 7h5v1H3zM9 7h4v1H9zM3 8h4v1H3zM10 8h3v1H10zM2 9h4v1H2zM11 9h2v1H11zM2 10h5v1H2zM10 10h2v1H10zM3 11h5v1H3zM9 11h2v1H9zM5 12h5v1H5z"/><path fill="#4c1d95" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#efe7ff" d="M8 7h1v1H8zM7 8h3v1H7zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  supreme_lifesteal_elixir: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#ec4899" d="M4 6h8v1H4zM3 7h3v1H3zM8 7h1v1H8zM11 7h2v1H11zM3 8h3v1H3zM11 8h2v1H11zM2 9h4v1H2zM11 9h2v1H11zM2 10h5v1H2zM10 10h2v1H10zM3 11h5v1H3zM9 11h2v1H9zM5 12h5v1H5z"/><path fill="#9d174d" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#ffe4f1" d="M6 7h2v1H6zM9 7h2v1H9zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  
  minor_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#fb923c" d="M6 6h5v1H6zM6 7h3v1H6zM5 8h3v1H5zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8zM7 11h1v1H7z"/><path fill="#fff1e0" d="M9 7h2v1H9zM8 8h2v1H8zM6 9h1v1H6zM8 9h1v1H8zM7 10h1v1H7zM6 11h1v1H6zM8 11h1v1H8z"/><path fill="#c2410c" d="M10 8h1v1H10zM10 9h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/></svg>`,
  attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#fb923c" d="M3 8h5v1H3zM10 8h3v1H10zM3 9h4v1H3zM9 9h4v1H9zM2 10h3v1H2zM6 10h1v1H6zM8 10h5v1H8zM2 11h4v1H2zM7 11h5v1H7zM4 12h1v1H4zM6 12h1v1H6zM8 12h3v1H8z"/><path fill="#fff1e0" d="M8 8h2v1H8zM7 9h2v1H7zM5 10h1v1H5zM7 10h1v1H7zM6 11h1v1H6zM5 12h1v1H5zM7 12h1v1H7z"/><path fill="#c2410c" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#fb923c" d="M2 8h7v1H2zM11 8h3v1H11zM2 9h6v1H2zM10 9h4v1H10zM1 10h5v1H1zM7 10h1v1H7zM9 10h5v1H9zM1 11h6v1H1zM8 11h5v1H8zM3 12h3v1H3zM7 12h1v1H7zM9 12h3v1H9zM5 13h6v1H5z"/><path fill="#fff1e0" d="M9 8h2v1H9zM8 9h2v1H8zM6 10h1v1H6zM8 10h1v1H8zM7 11h1v1H7zM6 12h1v1H6zM8 12h1v1H8z"/><path fill="#c2410c" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#fb923c" d="M4 6h8v1H4zM3 7h6v1H3zM11 7h2v1H11zM3 8h5v1H3zM10 8h3v1H10zM2 9h4v1H2zM7 9h1v1H7zM9 9h4v1H9zM2 10h5v1H2zM8 10h4v1H8zM3 11h3v1H3zM7 11h1v1H7zM9 11h2v1H9zM5 12h5v1H5z"/><path fill="#c2410c" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#fff1e0" d="M9 7h2v1H9zM8 8h2v1H8zM6 9h1v1H6zM8 9h1v1H8zM7 10h1v1H7zM6 11h1v1H6zM8 11h1v1H8z"/></svg>`,
  frost_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1a26" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h1v1H5zM10 5h1v1H10zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#e8f8ff" d="M7 2h1v1H7z"/><path fill="#9fd8e8" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#4a6a80" d="M7 4h2v1H7zM7 5h2v1H7zM7 6h1v1H7zM9 6h1v1H9zM4 7h1v1H4zM6 7h5v1H6zM12 7h1v1H12z"/><path fill="#e8f8ff" d="M6 5h1v1H6zM9 5h1v1H9zM5 6h2v1H5zM8 6h1v1H8zM10 6h1v1H10zM5 7h1v1H5zM11 7h1v1H11z"/><path fill="#f0fbff" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#fb923c" d="M3 8h5v1H3zM10 8h3v1H10zM3 9h4v1H3zM9 9h4v1H9zM2 10h3v1H2zM6 10h1v1H6zM8 10h5v1H8zM2 11h4v1H2zM7 11h5v1H7zM4 12h1v1H4zM6 12h1v1H6zM8 12h3v1H8z"/><path fill="#fff1e0" d="M8 8h2v1H8zM7 9h2v1H7zM5 10h1v1H5zM7 10h1v1H7zM6 11h1v1H6zM5 12h1v1H5zM7 12h1v1H7z"/><path fill="#c2410c" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  
  minor_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#ef4444" d="M6 6h5v1H6zM6 7h5v1H6zM5 8h1v1H5zM7 8h3v1H7zM5 9h1v1H5zM5 10h1v1H5zM7 10h3v1H7zM6 11h3v1H6z"/><path fill="#ffe4e4" d="M6 8h1v1H6zM10 8h1v1H10zM6 9h5v1H6zM6 10h1v1H6zM10 10h1v1H10z"/><path fill="#991b1b" d="M5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/></svg>`,
  strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#ef4444" d="M3 8h10v1H3zM3 9h2v1H3zM6 9h3v1H6zM10 9h3v1H10zM2 10h3v1H2zM10 10h3v1H10zM2 11h3v1H2zM6 11h3v1H6zM10 11h2v1H10zM4 12h7v1H4z"/><path fill="#991b1b" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/><path fill="#ffe4e4" d="M5 9h1v1H5zM9 9h1v1H9zM5 10h5v1H5zM5 11h1v1H5zM9 11h1v1H9z"/></svg>`,
  greater_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#ef4444" d="M2 8h12v1H2zM2 9h4v1H2zM7 9h3v1H7zM11 9h3v1H11zM1 10h5v1H1zM11 10h3v1H11zM1 11h5v1H1zM7 11h3v1H7zM11 11h2v1H11zM3 12h9v1H3zM5 13h6v1H5z"/><path fill="#991b1b" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/><path fill="#ffe4e4" d="M6 9h1v1H6zM10 9h1v1H10zM6 10h5v1H6zM6 11h1v1H6zM10 11h1v1H10z"/></svg>`,
  supreme_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#ef4444" d="M4 6h8v1H4zM3 7h10v1H3zM3 8h3v1H3zM7 8h3v1H7zM11 8h2v1H11zM2 9h4v1H2zM11 9h2v1H11zM2 10h4v1H2zM7 10h3v1H7zM11 10h1v1H11zM3 11h8v1H3zM5 12h5v1H5z"/><path fill="#991b1b" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#ffe4e4" d="M6 8h1v1H6zM10 8h1v1H10zM6 9h5v1H6zM6 10h1v1H6zM10 10h1v1H10z"/></svg>`,
  frost_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1a26" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h1v1H5zM10 5h1v1H10zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#e8f8ff" d="M7 2h1v1H7zM6 5h1v1H6zM9 5h1v1H9zM5 6h2v1H5zM8 6h1v1H8zM10 6h1v1H10zM5 7h1v1H5zM11 7h1v1H11z"/><path fill="#9fd8e8" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#4a6a80" d="M7 4h2v1H7zM7 5h2v1H7zM7 6h1v1H7zM9 6h1v1H9zM4 7h1v1H4zM6 7h5v1H6zM12 7h1v1H12z"/><path fill="#e8f8ff" d="M7 2h1v1H7zM6 5h1v1H6zM9 5h1v1H9zM5 6h2v1H5zM8 6h1v1H8zM10 6h1v1H10zM5 7h1v1H5zM11 7h1v1H11z"/><path fill="#f0fbff" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#ef4444" d="M3 8h10v1H3zM3 9h2v1H3zM6 9h3v1H6zM10 9h3v1H10zM2 10h3v1H2zM10 10h3v1H10zM2 11h3v1H2zM6 11h3v1H6zM10 11h2v1H10zM4 12h7v1H4z"/><path fill="#ffe4e4" d="M5 9h1v1H5zM9 9h1v1H9zM5 10h5v1H5zM5 11h1v1H5zM9 11h1v1H9z"/><path fill="#991b1b" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  
  minor_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#3b82f6" d="M6 6h5v1H6zM5 8h1v1H5zM5 9h1v1H5zM5 10h2v1H5zM6 11h2v1H6z"/><path fill="#e0ecff" d="M6 7h5v1H6zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/><path fill="#1e40af" d="M10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/></svg>`,
  defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#3b82f6" d="M3 8h2v1H3zM10 8h3v1H10zM3 9h2v1H3zM10 9h3v1H10zM2 10h3v1H2zM10 10h3v1H10zM2 11h4v1H2zM9 11h3v1H9zM4 12h3v1H4zM8 12h3v1H8z"/><path fill="#e0ecff" d="M5 8h5v1H5zM5 9h5v1H5zM5 10h5v1H5zM6 11h3v1H6zM7 12h1v1H7z"/><path fill="#1e40af" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#3b82f6" d="M2 8h4v1H2zM11 8h3v1H11zM2 9h4v1H2zM11 9h3v1H11zM1 10h5v1H1zM11 10h3v1H11zM1 11h6v1H1zM10 11h3v1H10zM3 12h5v1H3zM9 12h3v1H9zM5 13h6v1H5z"/><path fill="#e0ecff" d="M6 8h5v1H6zM6 9h5v1H6zM6 10h5v1H6zM7 11h3v1H7zM8 12h1v1H8z"/><path fill="#1e40af" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#3b82f6" d="M4 6h8v1H4zM3 7h3v1H3zM11 7h2v1H11zM3 8h3v1H3zM11 8h2v1H11zM2 9h4v1H2zM11 9h2v1H11zM2 10h5v1H2zM10 10h2v1H10zM3 11h5v1H3zM9 11h2v1H9zM5 12h5v1H5z"/><path fill="#1e40af" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#e0ecff" d="M6 7h5v1H6zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  frost_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1a26" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h1v1H5zM10 5h1v1H10zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#e8f8ff" d="M7 2h1v1H7z"/><path fill="#9fd8e8" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#4a6a80" d="M7 4h2v1H7zM7 5h2v1H7zM7 6h1v1H7zM9 6h1v1H9zM4 7h1v1H4zM6 7h5v1H6zM12 7h1v1H12z"/><path fill="#e8f8ff" d="M6 5h1v1H6zM9 5h1v1H9zM5 6h2v1H5zM8 6h1v1H8zM10 6h1v1H10zM5 7h1v1H5zM11 7h1v1H11z"/><path fill="#f0fbff" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#3b82f6" d="M3 8h2v1H3zM10 8h3v1H10zM3 9h2v1H3zM10 9h3v1H10zM2 10h3v1H2zM10 10h3v1H10zM2 11h4v1H2zM9 11h3v1H9zM4 12h3v1H4zM8 12h3v1H8z"/><path fill="#e0ecff" d="M5 8h5v1H5zM5 9h5v1H5zM5 10h5v1H5zM6 11h3v1H6zM7 12h1v1H7z"/><path fill="#1e40af" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  
  minor_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#4ade80" d="M6 6h5v1H6zM6 7h2v1H6zM5 8h4v1H5zM5 9h3v1H5zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8zM7 11h2v1H7z"/><path fill="#14361f" d="M8 7h3v1H8zM9 8h2v1H9zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM6 11h1v1H6z"/><path fill="#15803d" d="M10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/></svg>`,
  ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#4ade80" d="M3 8h4v1H3zM10 8h3v1H10zM3 9h5v1H3zM10 9h3v1H10zM2 10h5v1H2zM8 10h1v1H8zM10 10h3v1H10zM2 11h4v1H2zM7 11h5v1H7zM4 12h1v1H4zM6 12h5v1H6z"/><path fill="#14361f" d="M7 8h3v1H7zM8 9h2v1H8zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM5 12h1v1H5z"/><path fill="#15803d" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#4ade80" d="M2 8h6v1H2zM11 8h3v1H11zM2 9h7v1H2zM11 9h3v1H11zM1 10h7v1H1zM9 10h1v1H9zM11 10h3v1H11zM1 11h6v1H1zM8 11h5v1H8zM3 12h3v1H3zM7 12h5v1H7zM5 13h6v1H5z"/><path fill="#14361f" d="M8 8h3v1H8zM9 9h2v1H9zM8 10h1v1H8zM10 10h1v1H10zM7 11h1v1H7zM6 12h1v1H6z"/><path fill="#15803d" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#4ade80" d="M4 6h8v1H4zM3 7h5v1H3zM11 7h2v1H11zM3 8h6v1H3zM11 8h2v1H11zM2 9h6v1H2zM9 9h1v1H9zM11 9h2v1H11zM2 10h5v1H2zM8 10h4v1H8zM3 11h3v1H3zM7 11h4v1H7zM5 12h5v1H5z"/><path fill="#15803d" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#14361f" d="M8 7h3v1H8zM9 8h2v1H9zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM6 11h1v1H6z"/></svg>`,
  frost_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1a26" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h1v1H5zM10 5h1v1H10zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#e8f8ff" d="M7 2h1v1H7zM6 5h1v1H6zM9 5h1v1H9zM5 6h2v1H5zM8 6h1v1H8zM10 6h1v1H10zM5 7h1v1H5zM11 7h1v1H11z"/><path fill="#9fd8e8" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#4a6a80" d="M7 4h2v1H7zM7 5h2v1H7zM7 6h1v1H7zM9 6h1v1H9zM4 7h1v1H4zM6 7h5v1H6zM12 7h1v1H12z"/><path fill="#e8f8ff" d="M7 2h1v1H7zM6 5h1v1H6zM9 5h1v1H9zM5 6h2v1H5zM8 6h1v1H8zM10 6h1v1H10zM5 7h1v1H5zM11 7h1v1H11z"/><path fill="#f0fbff" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#4ade80" d="M3 8h4v1H3zM10 8h3v1H10zM3 9h5v1H3zM10 9h3v1H10zM2 10h5v1H2zM8 10h1v1H8zM10 10h3v1H10zM2 11h4v1H2zM7 11h5v1H7zM4 12h1v1H4zM6 12h5v1H6z"/><path fill="#14361f" d="M7 8h3v1H7zM8 9h2v1H8zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM5 12h1v1H5z"/><path fill="#15803d" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  
  minor_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#8b5cf6" d="M6 6h5v1H6zM6 7h2v1H6zM9 7h2v1H9zM5 8h2v1H5zM5 9h1v1H5zM5 10h2v1H5zM6 11h2v1H6z"/><path fill="#efe7ff" d="M8 7h1v1H8zM7 8h3v1H7zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/><path fill="#4c1d95" d="M10 8h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/></svg>`,
  magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#8b5cf6" d="M3 8h4v1H3zM8 8h5v1H8zM3 9h3v1H3zM9 9h4v1H9zM2 10h3v1H2zM10 10h3v1H10zM2 11h4v1H2zM9 11h3v1H9zM4 12h3v1H4zM8 12h3v1H8z"/><path fill="#efe7ff" d="M7 8h1v1H7zM6 9h3v1H6zM5 10h5v1H5zM6 11h3v1H6zM7 12h1v1H7z"/><path fill="#4c1d95" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#8b5cf6" d="M2 8h6v1H2zM9 8h5v1H9zM2 9h5v1H2zM10 9h4v1H10zM1 10h5v1H1zM11 10h3v1H11zM1 11h6v1H1zM10 11h3v1H10zM3 12h5v1H3zM9 12h3v1H9zM5 13h6v1H5z"/><path fill="#efe7ff" d="M8 8h1v1H8zM7 9h3v1H7zM6 10h5v1H6zM7 11h3v1H7zM8 12h1v1H8z"/><path fill="#4c1d95" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#8b5cf6" d="M4 6h8v1H4zM3 7h5v1H3zM9 7h4v1H9zM3 8h4v1H3zM10 8h3v1H10zM2 9h4v1H2zM11 9h2v1H11zM2 10h5v1H2zM10 10h2v1H10zM3 11h5v1H3zM9 11h2v1H9zM5 12h5v1H5z"/><path fill="#4c1d95" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#efe7ff" d="M8 7h1v1H8zM7 8h3v1H7zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  frost_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1a26" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h1v1H5zM10 5h1v1H10zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#e8f8ff" d="M7 2h1v1H7zM6 5h1v1H6zM9 5h1v1H9zM5 6h2v1H5zM8 6h1v1H8zM10 6h1v1H10zM5 7h1v1H5zM11 7h1v1H11z"/><path fill="#9fd8e8" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#4a6a80" d="M7 4h2v1H7zM7 5h2v1H7zM7 6h1v1H7zM9 6h1v1H9zM4 7h1v1H4zM6 7h5v1H6zM12 7h1v1H12z"/><path fill="#e8f8ff" d="M7 2h1v1H7zM6 5h1v1H6zM9 5h1v1H9zM5 6h2v1H5zM8 6h1v1H8zM10 6h1v1H10zM5 7h1v1H5zM11 7h1v1H11z"/><path fill="#f0fbff" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#8b5cf6" d="M3 8h4v1H3zM8 8h5v1H8zM3 9h3v1H3zM9 9h4v1H9zM2 10h3v1H2zM10 10h3v1H10zM2 11h4v1H2zM9 11h3v1H9zM4 12h3v1H4zM8 12h3v1H8z"/><path fill="#efe7ff" d="M7 8h1v1H7zM6 9h3v1H6zM5 10h5v1H5zM6 11h3v1H6zM7 12h1v1H7z"/><path fill="#4c1d95" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  
  lifesteal_elixir: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#ec4899" d="M3 8h2v1H3zM7 8h1v1H7zM10 8h3v1H10zM3 9h2v1H3zM10 9h3v1H10zM2 10h3v1H2zM10 10h3v1H10zM2 11h4v1H2zM9 11h3v1H9zM4 12h3v1H4zM8 12h3v1H8z"/><path fill="#ffe4f1" d="M5 8h2v1H5zM8 8h2v1H8zM5 9h5v1H5zM5 10h5v1H5zM6 11h3v1H6zM7 12h1v1H7z"/><path fill="#9d174d" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_lifesteal_elixir: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#ec4899" d="M2 8h4v1H2zM8 8h1v1H8zM11 8h3v1H11zM2 9h4v1H2zM11 9h3v1H11zM1 10h5v1H1zM11 10h3v1H11zM1 11h6v1H1zM10 11h3v1H10zM3 12h5v1H3zM9 12h3v1H9zM5 13h6v1H5z"/><path fill="#ffe4f1" d="M6 8h2v1H6zM9 8h2v1H9zM6 9h5v1H6zM6 10h5v1H6zM7 11h3v1H7zM8 12h1v1H8z"/><path fill="#9d174d" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_lifesteal_elixir: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#ec4899" d="M4 6h8v1H4zM3 7h3v1H3zM8 7h1v1H8zM11 7h2v1H11zM3 8h3v1H3zM11 8h2v1H11zM2 9h4v1H2zM11 9h2v1H11zM2 10h5v1H2zM10 10h2v1H10zM3 11h5v1H3zM9 11h2v1H9zM5 12h5v1H5z"/><path fill="#9d174d" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#ffe4f1" d="M6 7h2v1H6zM9 7h2v1H9zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  
  minor_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#a3e635" d="M6 6h5v1H6zM6 7h3v1H6zM5 8h3v1H5zM5 9h2v1H5zM5 10h1v1H5zM9 10h1v1H9zM7 11h2v1H7z"/><path fill="#22320a" d="M9 7h2v1H9zM8 8h3v1H8zM7 9h3v1H7zM6 10h3v1H6zM6 11h1v1H6z"/><path fill="#4d7c0f" d="M10 9h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/></svg>`,
  gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#a3e635" d="M3 8h5v1H3zM10 8h3v1H10zM3 9h4v1H3zM10 9h3v1H10zM2 10h4v1H2zM9 10h4v1H9zM2 11h3v1H2zM8 11h4v1H8zM4 12h1v1H4zM6 12h5v1H6z"/><path fill="#22320a" d="M8 8h2v1H8zM7 9h3v1H7zM6 10h3v1H6zM5 11h3v1H5zM5 12h1v1H5z"/><path fill="#4d7c0f" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#a3e635" d="M2 8h7v1H2zM11 8h3v1H11zM2 9h6v1H2zM11 9h3v1H11zM1 10h6v1H1zM10 10h4v1H10zM1 11h5v1H1zM9 11h4v1H9zM3 12h3v1H3zM7 12h5v1H7zM5 13h6v1H5z"/><path fill="#22320a" d="M9 8h2v1H9zM8 9h3v1H8zM7 10h3v1H7zM6 11h3v1H6zM6 12h1v1H6z"/><path fill="#4d7c0f" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#a3e635" d="M4 6h8v1H4zM3 7h6v1H3zM11 7h2v1H11zM3 8h5v1H3zM11 8h2v1H11zM2 9h5v1H2zM10 9h3v1H10zM2 10h4v1H2zM9 10h3v1H9zM3 11h3v1H3zM7 11h4v1H7zM5 12h5v1H5z"/><path fill="#4d7c0f" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#22320a" d="M9 7h2v1H9zM8 8h3v1H8zM7 9h3v1H7zM6 10h3v1H6zM6 11h1v1H6z"/></svg>`,
  minor_production_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#d97706" d="M6 6h5v1H6zM7 7h1v1H7zM9 7h1v1H9zM5 8h2v1H5zM5 9h1v1H5zM8 9h1v1H8zM5 10h2v1H5zM7 11h1v1H7z"/><path fill="#fff3dc" d="M6 7h1v1H6zM8 7h1v1H8zM10 7h1v1H10zM7 8h3v1H7zM6 9h2v1H6zM9 9h2v1H9zM7 10h3v1H7zM6 11h1v1H6zM8 11h1v1H8zM10 11h1v1H10z"/><path fill="#7c3a06" d="M10 8h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h1v1H9zM6 12h4v1H6z"/></svg>`,
  production_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#d97706" d="M3 8h2v1H3zM6 8h1v1H6zM8 8h1v1H8zM10 8h3v1H10zM3 9h3v1H3zM9 9h4v1H9zM2 10h3v1H2zM7 10h1v1H7zM10 10h3v1H10zM2 11h4v1H2zM9 11h3v1H9zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h1v1H10z"/><path fill="#fff3dc" d="M5 8h1v1H5zM7 8h1v1H7zM9 8h1v1H9zM6 9h3v1H6zM5 10h2v1H5zM8 10h2v1H8zM6 11h3v1H6zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9z"/><path fill="#7c3a06" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_production_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#d97706" d="M2 8h4v1H2zM7 8h1v1H7zM9 8h1v1H9zM11 8h3v1H11zM2 9h5v1H2zM10 9h4v1H10zM1 10h5v1H1zM8 10h1v1H8zM11 10h3v1H11zM1 11h6v1H1zM10 11h3v1H10zM3 12h3v1H3zM7 12h1v1H7zM9 12h1v1H9zM11 12h1v1H11zM5 13h6v1H5z"/><path fill="#fff3dc" d="M6 8h1v1H6zM8 8h1v1H8zM10 8h1v1H10zM7 9h3v1H7zM6 10h2v1H6zM9 10h2v1H9zM7 11h3v1H7zM6 12h1v1H6zM8 12h1v1H8zM10 12h1v1H10z"/><path fill="#7c3a06" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_production_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#d97706" d="M4 6h8v1H4zM3 7h3v1H3zM7 7h1v1H7zM9 7h1v1H9zM11 7h2v1H11zM3 8h4v1H3zM10 8h3v1H10zM2 9h4v1H2zM8 9h1v1H8zM11 9h2v1H11zM2 10h5v1H2zM10 10h2v1H10zM3 11h3v1H3zM7 11h1v1H7zM9 11h1v1H9zM5 12h5v1H5z"/><path fill="#7c3a06" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#fff3dc" d="M6 7h1v1H6zM8 7h1v1H8zM10 7h1v1H10zM7 8h3v1H7zM6 9h2v1H6zM9 9h2v1H9zM7 10h3v1H7zM6 11h1v1H6zM8 11h1v1H8zM10 11h1v1H10z"/></svg>`,
  abyssal_production_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#d97706" d="M5 6h6v1H5zM5 7h1v1H5zM7 7h1v1H7zM9 7h1v1H9zM4 8h3v1H4zM10 8h1v1H10zM4 9h2v1H4zM8 9h1v1H8zM4 10h3v1H4zM10 10h1v1H10zM4 11h2v1H4zM7 11h1v1H7zM9 11h1v1H9zM6 12h3v1H6z"/><path fill="#7c3a06" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM11 11h1v1H11zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#fff3dc" d="M6 7h1v1H6zM8 7h1v1H8zM10 7h1v1H10zM7 8h3v1H7zM6 9h2v1H6zM9 9h2v1H9zM7 10h3v1H7zM6 11h1v1H6zM8 11h1v1H8zM10 11h1v1H10z"/></svg>`,
  aeon_production_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#d97706" d="M4 6h8v1H4zM3 7h2v1H3zM6 7h1v1H6zM8 7h1v1H8zM10 7h3v1H10zM3 8h3v1H3zM9 8h4v1H9zM2 9h3v1H2zM7 9h1v1H7zM10 9h3v1H10zM3 10h3v1H3zM9 10h3v1H9zM6 11h1v1H6zM8 11h1v1H8zM10 11h1v1H10zM6 12h4v1H6z"/><path fill="#7c3a06" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#fff3dc" d="M5 7h1v1H5zM7 7h1v1H7zM9 7h1v1H9zM6 8h3v1H6zM5 9h2v1H5zM8 9h2v1H8zM6 10h3v1H6zM5 11h1v1H5zM7 11h1v1H7zM9 11h1v1H9z"/></svg>`,
  
  minor_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#67e8f9" d="M6 6h5v1H6zM6 7h2v1H6zM9 7h2v1H9zM5 8h2v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h1v1H8zM7 11h2v1H7z"/><path fill="#083344" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM10 11h1v1H10z"/><path fill="#0e7490" d="M10 8h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h1v1H9zM6 12h4v1H6z"/></svg>`,
  gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#67e8f9" d="M3 8h4v1H3zM8 8h5v1H8zM3 9h3v1H3zM7 9h1v1H7zM9 9h4v1H9zM2 10h3v1H2zM6 10h1v1H6zM8 10h1v1H8zM10 10h3v1H10zM2 11h4v1H2zM7 11h1v1H7zM9 11h3v1H9zM4 12h1v1H4zM6 12h3v1H6zM10 12h1v1H10z"/><path fill="#083344" d="M7 8h1v1H7zM6 9h1v1H6zM8 9h1v1H8zM5 10h1v1H5zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM8 11h1v1H8zM5 12h1v1H5zM9 12h1v1H9z"/><path fill="#0e7490" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#67e8f9" d="M2 8h6v1H2zM9 8h5v1H9zM2 9h5v1H2zM8 9h1v1H8zM10 9h4v1H10zM1 10h5v1H1zM7 10h1v1H7zM9 10h1v1H9zM11 10h3v1H11zM1 11h6v1H1zM8 11h1v1H8zM10 11h3v1H10zM3 12h3v1H3zM7 12h3v1H7zM11 12h1v1H11zM5 13h6v1H5z"/><path fill="#083344" d="M8 8h1v1H8zM7 9h1v1H7zM9 9h1v1H9zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10zM7 11h1v1H7zM9 11h1v1H9zM6 12h1v1H6zM10 12h1v1H10z"/><path fill="#0e7490" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#67e8f9" d="M4 6h8v1H4zM3 7h5v1H3zM9 7h4v1H9zM3 8h4v1H3zM8 8h1v1H8zM10 8h3v1H10zM2 9h4v1H2zM7 9h1v1H7zM9 9h1v1H9zM11 9h2v1H11zM2 10h5v1H2zM8 10h1v1H8zM10 10h2v1H10zM3 11h3v1H3zM7 11h3v1H7zM5 12h5v1H5z"/><path fill="#0e7490" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#083344" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM10 11h1v1H10z"/></svg>`,
  
  minor_combat_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#cbd5e1" d="M6 6h5v1H6zM6 7h2v1H6zM9 7h2v1H9zM5 8h2v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h1v1H8zM7 11h2v1H7z"/><path fill="#1e3a8a" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM10 11h1v1H10z"/><path fill="#64748b" d="M10 8h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h1v1H9zM6 12h4v1H6z"/></svg>`,
  combat_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#cbd5e1" d="M3 8h4v1H3zM8 8h5v1H8zM3 9h3v1H3zM7 9h1v1H7zM9 9h4v1H9zM2 10h3v1H2zM6 10h1v1H6zM8 10h1v1H8zM10 10h3v1H10zM2 11h4v1H2zM7 11h1v1H7zM9 11h3v1H9zM4 12h1v1H4zM6 12h3v1H6zM10 12h1v1H10z"/><path fill="#1e3a8a" d="M7 8h1v1H7zM6 9h1v1H6zM8 9h1v1H8zM5 10h1v1H5zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM8 11h1v1H8zM5 12h1v1H5zM9 12h1v1H9z"/><path fill="#64748b" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_combat_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#cbd5e1" d="M2 8h6v1H2zM9 8h5v1H9zM2 9h5v1H2zM8 9h1v1H8zM10 9h4v1H10zM1 10h5v1H1zM7 10h1v1H7zM9 10h1v1H9zM11 10h3v1H11zM1 11h6v1H1zM8 11h1v1H8zM10 11h3v1H10zM3 12h3v1H3zM7 12h3v1H7zM11 12h1v1H11zM5 13h6v1H5z"/><path fill="#1e3a8a" d="M8 8h1v1H8zM7 9h1v1H7zM9 9h1v1H9zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10zM7 11h1v1H7zM9 11h1v1H9zM6 12h1v1H6zM10 12h1v1H10z"/><path fill="#64748b" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_combat_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#cbd5e1" d="M4 6h8v1H4zM3 7h5v1H3zM9 7h4v1H9zM3 8h4v1H3zM8 8h1v1H8zM10 8h3v1H10zM2 9h4v1H2zM7 9h1v1H7zM9 9h1v1H9zM11 9h2v1H11zM2 10h5v1H2zM8 10h1v1H8zM10 10h2v1H10zM3 11h3v1H3zM7 11h3v1H7zM5 12h5v1H5z"/><path fill="#64748b" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#1e3a8a" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM10 11h1v1H10z"/></svg>`,
  
  minor_protection_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#14b8a6" d="M6 6h5v1H6zM6 7h1v1H6zM10 7h1v1H10zM5 8h1v1H5zM7 8h3v1H7zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h1v1H5zM7 10h3v1H7zM6 11h1v1H6z"/><path fill="#e0fffb" d="M7 7h3v1H7zM6 8h1v1H6zM10 8h1v1H10zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h1v1H6zM10 10h1v1H10zM7 11h3v1H7z"/><path fill="#0f5f57" d="M5 11h1v1H5zM10 11h1v1H10zM6 12h4v1H6z"/></svg>`,
  protection_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#14b8a6" d="M3 8h3v1H3zM9 8h4v1H9zM3 9h2v1H3zM6 9h3v1H6zM10 9h3v1H10zM2 10h3v1H2zM6 10h1v1H6zM8 10h1v1H8zM10 10h3v1H10zM2 11h3v1H2zM6 11h3v1H6zM10 11h2v1H10zM4 12h2v1H4zM9 12h2v1H9z"/><path fill="#e0fffb" d="M6 8h3v1H6zM5 9h1v1H5zM9 9h1v1H9zM5 10h1v1H5zM7 10h1v1H7zM9 10h1v1H9zM5 11h1v1H5zM9 11h1v1H9zM6 12h3v1H6z"/><path fill="#0f5f57" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_protection_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#14b8a6" d="M2 8h5v1H2zM10 8h4v1H10zM2 9h4v1H2zM7 9h3v1H7zM11 9h3v1H11zM1 10h5v1H1zM7 10h1v1H7zM9 10h1v1H9zM11 10h3v1H11zM1 11h5v1H1zM7 11h3v1H7zM11 11h2v1H11zM3 12h4v1H3zM10 12h2v1H10zM5 13h6v1H5z"/><path fill="#e0fffb" d="M7 8h3v1H7zM6 9h1v1H6zM10 9h1v1H10zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10zM6 11h1v1H6zM10 11h1v1H10zM7 12h3v1H7z"/><path fill="#0f5f57" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  supreme_protection_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#14b8a6" d="M4 6h8v1H4zM3 7h4v1H3zM10 7h3v1H10zM3 8h3v1H3zM7 8h3v1H7zM11 8h2v1H11zM2 9h4v1H2zM7 9h1v1H7zM9 9h1v1H9zM11 9h2v1H11zM2 10h4v1H2zM7 10h3v1H7zM11 10h1v1H11zM3 11h4v1H3zM10 11h1v1H10zM5 12h5v1H5z"/><path fill="#0f5f57" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#e0fffb" d="M7 7h3v1H7zM6 8h1v1H6zM10 8h1v1H10zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h1v1H6zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  
  minor_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM5 5h1v1H5zM10 5h1v1H10zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M6 4h4v1H6zM7 5h3v1H7z"/><path fill="#c8d4e0" d="M6 5h1v1H6zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#fbbf24" d="M6 6h5v1H6zM6 7h1v1H6zM10 7h1v1H10zM5 8h1v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h1v1H5zM8 10h1v1H8zM6 11h1v1H6z"/><path fill="#5a3a04" d="M7 7h3v1H7zM6 8h2v1H6zM9 8h2v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h2v1H6zM9 10h2v1H9zM7 11h3v1H7z"/><path fill="#a16207" d="M5 11h1v1H5zM10 11h1v1H10zM6 12h4v1H6z"/></svg>`,
  fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM6 4h1v1H6zM9 4h1v1H9zM5 5h2v1H5zM9 5h2v1H9zM3 6h2v1H3zM11 6h2v1H11zM2 7h1v1H2zM13 7h1v1H13zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM2 12h1v1H2zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11zM5 14h6v1H5z"/><path fill="#9a6a3c" d="M7 2h1v1H7z"/><path fill="#6a4424" d="M8 2h1v1H8zM7 3h2v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM5 6h6v1H5zM4 7h9v1H4z"/><path fill="#c8d4e0" d="M3 7h1v1H3zM2 8h1v1H2zM2 9h1v1H2z"/><path fill="#fbbf24" d="M3 8h3v1H3zM9 8h4v1H9zM3 9h2v1H3zM7 9h1v1H7zM10 9h3v1H10zM2 10h3v1H2zM6 10h1v1H6zM8 10h1v1H8zM10 10h3v1H10zM2 11h3v1H2zM7 11h1v1H7zM10 11h2v1H10zM4 12h2v1H4zM9 12h2v1H9z"/><path fill="#5a3a04" d="M6 8h3v1H6zM5 9h2v1H5zM8 9h2v1H8zM5 10h1v1H5zM7 10h1v1H7zM9 10h1v1H9zM5 11h2v1H5zM8 11h2v1H8zM6 12h3v1H6z"/><path fill="#a16207" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM12 11h2v1H12zM3 12h1v1H3zM11 12h2v1H11zM5 13h6v1H5z"/></svg>`,
  greater_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141018" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM4 5h3v1H4zM9 5h3v1H9zM2 6h2v1H2zM12 6h2v1H12zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM15 8h1v1H15zM0 9h1v1H0zM15 9h1v1H15zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h1v1H2zM13 13h1v1H13zM3 14h3v1H3zM10 14h3v1H10zM6 15h4v1H6z"/><path fill="#9a6a3c" d="M7 1h1v1H7z"/><path fill="#6a4424" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#8a94a6" d="M6 3h1v1H6zM8 3h2v1H8z"/><path fill="#d0d8e4" d="M7 3h1v1H7z"/><path fill="#3a4250" d="M7 4h2v1H7zM7 5h2v1H7zM4 6h8v1H4zM3 7h11v1H3z"/><path fill="#dbe4ee" d="M2 7h1v1H2zM1 8h1v1H1zM1 9h1v1H1z"/><path fill="#fbbf24" d="M2 8h5v1H2zM10 8h4v1H10zM2 9h4v1H2zM8 9h1v1H8zM11 9h3v1H11zM1 10h5v1H1zM7 10h1v1H7zM9 10h1v1H9zM11 10h3v1H11zM1 11h5v1H1zM8 11h1v1H8zM11 11h2v1H11zM3 12h4v1H3zM10 12h2v1H10zM5 13h6v1H5z"/><path fill="#5a3a04" d="M7 8h3v1H7zM6 9h2v1H6zM9 9h2v1H9zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10zM6 11h2v1H6zM9 11h2v1H9zM7 12h3v1H7z"/><path fill="#a16207" d="M14 8h1v1H14zM14 9h1v1H14zM14 10h1v1H14zM13 11h2v1H13zM2 12h1v1H2zM12 12h2v1H12zM3 13h2v1H3zM11 13h2v1H11zM6 14h4v1H6z"/></svg>`,
  abyssal_lifesteal_elixir: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#ec4899" d="M5 6h6v1H5zM5 7h1v1H5zM8 7h1v1H8zM4 8h2v1H4zM4 9h2v1H4zM4 10h3v1H4zM10 10h1v1H10zM4 11h4v1H4zM9 11h1v1H9zM6 12h3v1H6z"/><path fill="#9d174d" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM10 11h2v1H10zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#ffe4f1" d="M6 7h2v1H6zM9 7h2v1H9zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  abyssal_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#a3e635" d="M5 6h6v1H5zM5 7h4v1H5zM4 8h4v1H4zM4 9h3v1H4zM10 9h1v1H10zM4 10h2v1H4zM9 10h2v1H9zM4 11h2v1H4zM7 11h3v1H7zM6 12h3v1H6z"/><path fill="#4d7c0f" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM10 11h2v1H10zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#22320a" d="M9 7h2v1H9zM8 8h3v1H8zM7 9h3v1H7zM6 10h3v1H6zM6 11h1v1H6z"/></svg>`,
  abyssal_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#67e8f9" d="M5 6h6v1H5zM5 7h3v1H5zM9 7h2v1H9zM4 8h3v1H4zM8 8h1v1H8zM10 8h1v1H10zM4 9h2v1H4zM7 9h1v1H7zM9 9h1v1H9zM4 10h3v1H4zM8 10h1v1H8zM10 10h1v1H10zM4 11h2v1H4zM7 11h3v1H7zM6 12h3v1H6z"/><path fill="#0e7490" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM11 11h1v1H11zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#083344" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM10 11h1v1H10z"/></svg>`,
  abyssal_combat_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#cbd5e1" d="M5 6h6v1H5zM5 7h3v1H5zM9 7h2v1H9zM4 8h3v1H4zM8 8h1v1H8zM10 8h1v1H10zM4 9h2v1H4zM7 9h1v1H7zM9 9h1v1H9zM4 10h3v1H4zM8 10h1v1H8zM10 10h1v1H10zM4 11h2v1H4zM7 11h3v1H7zM6 12h3v1H6z"/><path fill="#64748b" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM11 11h1v1H11zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#1e3a8a" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM10 11h1v1H10z"/></svg>`,
  abyssal_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#fbbf24" d="M5 6h6v1H5zM5 7h2v1H5zM10 7h1v1H10zM4 8h2v1H4zM8 8h1v1H8zM4 9h2v1H4zM7 9h1v1H7zM9 9h1v1H9zM4 10h2v1H4zM8 10h1v1H8zM4 11h3v1H4zM6 12h3v1H6z"/><path fill="#a16207" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM10 11h2v1H10zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#5a3a04" d="M7 7h3v1H7zM6 8h2v1H6zM9 8h2v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h2v1H6zM9 10h2v1H9zM7 11h3v1H7z"/></svg>`,
  supreme_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#140e06" d="M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM10 1h1v1H10zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h1v1H4zM11 13h1v1H11zM5 14h6v1H5z"/><path fill="#d4a024" d="M6 0h4v1H6zM7 1h3v1H7zM7 2h2v1H7zM5 13h1v1H5zM7 13h4v1H7z"/><path fill="#ffe08a" d="M6 1h1v1H6zM6 13h1v1H6z"/><path fill="#3e3a34" d="M7 3h2v1H7zM6 4h5v1H6zM5 5h7v1H5z"/><path fill="#fff1c8" d="M5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#fbbf24" d="M4 6h8v1H4zM3 7h4v1H3zM10 7h3v1H10zM3 8h3v1H3zM8 8h1v1H8zM11 8h2v1H11zM2 9h4v1H2zM7 9h1v1H7zM9 9h1v1H9zM11 9h2v1H11zM2 10h4v1H2zM8 10h1v1H8zM11 10h1v1H11zM3 11h4v1H3zM10 11h1v1H10zM5 12h5v1H5z"/><path fill="#a16207" d="M12 6h1v1H12zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h2v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10z"/><path fill="#5a3a04" d="M7 7h3v1H7zM6 8h2v1H6zM9 8h2v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h2v1H6zM9 10h2v1H9zM7 11h3v1H7z"/></svg>`,

  abyssal_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#fb923c" d="M5 6h6v1H5zM5 7h4v1H5zM4 8h4v1H4zM10 8h1v1H10zM4 9h2v1H4zM7 9h1v1H7zM9 9h2v1H9zM4 10h3v1H4zM8 10h3v1H8zM4 11h2v1H4zM7 11h1v1H7zM9 11h1v1H9zM6 12h3v1H6z"/><path fill="#c2410c" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM10 11h2v1H10zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#fff1e0" d="M9 7h2v1H9zM8 8h2v1H8zM6 9h1v1H6zM8 9h1v1H8zM7 10h1v1H7zM6 11h1v1H6zM8 11h1v1H8z"/></svg>`,
  abyssal_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#ef4444" d="M5 6h6v1H5zM5 7h6v1H5zM4 8h2v1H4zM7 8h3v1H7zM4 9h2v1H4zM4 10h2v1H4zM7 10h3v1H7zM4 11h6v1H4zM6 12h3v1H6z"/><path fill="#991b1b" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM10 11h2v1H10zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#ffe4e4" d="M6 8h1v1H6zM10 8h1v1H10zM6 9h5v1H6zM6 10h1v1H6zM10 10h1v1H10z"/></svg>`,
  abyssal_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#3b82f6" d="M5 6h6v1H5zM5 7h1v1H5zM4 8h2v1H4zM4 9h2v1H4zM4 10h3v1H4zM10 10h1v1H10zM4 11h4v1H4zM9 11h1v1H9zM6 12h3v1H6z"/><path fill="#1e40af" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM10 11h2v1H10zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#e0ecff" d="M6 7h5v1H6zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  abyssal_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#4ade80" d="M5 6h6v1H5zM5 7h3v1H5zM4 8h5v1H4zM4 9h4v1H4zM9 9h1v1H9zM4 10h3v1H4zM8 10h3v1H8zM4 11h2v1H4zM7 11h3v1H7zM6 12h3v1H6z"/><path fill="#15803d" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM10 11h2v1H10zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#14361f" d="M8 7h3v1H8zM9 8h2v1H9zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM6 11h1v1H6z"/></svg>`,
  abyssal_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#8b5cf6" d="M5 6h6v1H5zM5 7h3v1H5zM9 7h2v1H9zM4 8h3v1H4zM10 8h1v1H10zM4 9h2v1H4zM4 10h3v1H4zM10 10h1v1H10zM4 11h4v1H4zM9 11h1v1H9zM6 12h3v1H6z"/><path fill="#4c1d95" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM10 11h2v1H10zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#efe7ff" d="M8 7h1v1H8zM7 8h3v1H7zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  abyssal_protection_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0518" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h2v1H5zM9 3h2v1H9zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#5a2fd0" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#9a7aff" d="M7 2h1v1H7z"/><path fill="#2a1a48" d="M7 3h2v1H7zM5 4h6v1H5zM5 5h7v1H5z"/><path fill="#b8a0e8" d="M4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4z"/><path fill="#14b8a6" d="M5 6h6v1H5zM5 7h2v1H5zM10 7h1v1H10zM4 8h2v1H4zM7 8h3v1H7zM4 9h2v1H4zM7 9h1v1H7zM9 9h1v1H9zM4 10h2v1H4zM7 10h3v1H7zM4 11h3v1H4zM6 12h3v1H6z"/><path fill="#0f5f57" d="M11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 10h1v1H11zM10 11h2v1H10zM5 12h1v1H5zM9 12h2v1H9zM6 13h4v1H6z"/><path fill="#e0fffb" d="M7 7h3v1H7zM6 8h1v1H6zM10 8h1v1H10zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h1v1H6zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,

  
  aeon_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#fb923c" d="M4 6h8v1H4zM3 7h5v1H3zM10 7h3v1H10zM3 8h4v1H3zM9 8h4v1H9zM2 9h3v1H2zM6 9h1v1H6zM8 9h5v1H8zM3 10h3v1H3zM7 10h5v1H7zM6 11h1v1H6zM8 11h3v1H8zM6 12h4v1H6z"/><path fill="#c2410c" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#fff1e0" d="M8 7h2v1H8zM7 8h2v1H7zM5 9h1v1H5zM7 9h1v1H7zM6 10h1v1H6zM5 11h1v1H5zM7 11h1v1H7z"/></svg>`,
  aeon_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#ef4444" d="M4 6h8v1H4zM3 7h10v1H3zM3 8h2v1H3zM6 8h3v1H6zM10 8h3v1H10zM2 9h3v1H2zM10 9h3v1H10zM3 10h2v1H3zM6 10h3v1H6zM10 10h2v1H10zM5 11h6v1H5zM6 12h4v1H6z"/><path fill="#991b1b" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#ffe4e4" d="M5 8h1v1H5zM9 8h1v1H9zM5 9h5v1H5zM5 10h1v1H5zM9 10h1v1H9z"/></svg>`,
  aeon_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#3b82f6" d="M4 6h8v1H4zM3 7h2v1H3zM10 7h3v1H10zM3 8h2v1H3zM10 8h3v1H10zM2 9h3v1H2zM10 9h3v1H10zM3 10h3v1H3zM9 10h3v1H9zM5 11h2v1H5zM8 11h3v1H8zM6 12h4v1H6z"/><path fill="#1e40af" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#e0ecff" d="M5 7h5v1H5zM5 8h5v1H5zM5 9h5v1H5zM6 10h3v1H6zM7 11h1v1H7z"/></svg>`,
  aeon_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#4ade80" d="M4 6h8v1H4zM3 7h4v1H3zM10 7h3v1H10zM3 8h5v1H3zM10 8h3v1H10zM2 9h5v1H2zM8 9h1v1H8zM10 9h3v1H10zM3 10h3v1H3zM7 10h5v1H7zM6 11h5v1H6zM6 12h4v1H6z"/><path fill="#15803d" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#14361f" d="M7 7h3v1H7zM8 8h2v1H8zM7 9h1v1H7zM9 9h1v1H9zM6 10h1v1H6zM5 11h1v1H5z"/></svg>`,
  aeon_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#8b5cf6" d="M4 6h8v1H4zM3 7h4v1H3zM8 7h5v1H8zM3 8h3v1H3zM9 8h4v1H9zM2 9h3v1H2zM10 9h3v1H10zM3 10h3v1H3zM9 10h3v1H9zM5 11h2v1H5zM8 11h3v1H8zM6 12h4v1H6z"/><path fill="#4c1d95" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#efe7ff" d="M7 7h1v1H7zM6 8h3v1H6zM5 9h5v1H5zM6 10h3v1H6zM7 11h1v1H7z"/></svg>`,
  aeon_lifesteal_elixir: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#ec4899" d="M4 6h8v1H4zM3 7h2v1H3zM7 7h1v1H7zM10 7h3v1H10zM3 8h2v1H3zM10 8h3v1H10zM2 9h3v1H2zM10 9h3v1H10zM3 10h3v1H3zM9 10h3v1H9zM5 11h2v1H5zM8 11h3v1H8zM6 12h4v1H6z"/><path fill="#9d174d" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#ffe4f1" d="M5 7h2v1H5zM8 7h2v1H8zM5 8h5v1H5zM5 9h5v1H5zM6 10h3v1H6zM7 11h1v1H7z"/></svg>`,
  aeon_protection_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#14b8a6" d="M4 6h8v1H4zM3 7h3v1H3zM9 7h4v1H9zM3 8h2v1H3zM6 8h3v1H6zM10 8h3v1H10zM2 9h3v1H2zM6 9h1v1H6zM8 9h1v1H8zM10 9h3v1H10zM3 10h2v1H3zM6 10h3v1H6zM10 10h2v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/><path fill="#0f5f57" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#e0fffb" d="M6 7h3v1H6zM5 8h1v1H5zM9 8h1v1H9zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h1v1H5zM9 10h1v1H9zM6 11h3v1H6z"/></svg>`,
  aeon_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#a3e635" d="M4 6h8v1H4zM3 7h5v1H3zM10 7h3v1H10zM3 8h4v1H3zM10 8h3v1H10zM2 9h4v1H2zM9 9h4v1H9zM3 10h2v1H3zM8 10h4v1H8zM6 11h5v1H6zM6 12h4v1H6z"/><path fill="#4d7c0f" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#22320a" d="M8 7h2v1H8zM7 8h3v1H7zM6 9h3v1H6zM5 10h3v1H5zM5 11h1v1H5z"/></svg>`,
  aeon_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#67e8f9" d="M4 6h8v1H4zM3 7h4v1H3zM8 7h5v1H8zM3 8h3v1H3zM7 8h1v1H7zM9 8h4v1H9zM2 9h3v1H2zM6 9h1v1H6zM8 9h1v1H8zM10 9h3v1H10zM3 10h3v1H3zM7 10h1v1H7zM9 10h3v1H9zM6 11h3v1H6zM10 11h1v1H10zM6 12h4v1H6z"/><path fill="#0e7490" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#083344" d="M7 7h1v1H7zM6 8h1v1H6zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM6 10h1v1H6zM8 10h1v1H8zM5 11h1v1H5zM9 11h1v1H9z"/></svg>`,
  aeon_combat_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#cbd5e1" d="M4 6h8v1H4zM3 7h4v1H3zM8 7h5v1H8zM3 8h3v1H3zM7 8h1v1H7zM9 8h4v1H9zM2 9h3v1H2zM6 9h1v1H6zM8 9h1v1H8zM10 9h3v1H10zM3 10h3v1H3zM7 10h1v1H7zM9 10h3v1H9zM6 11h3v1H6zM10 11h1v1H10zM6 12h4v1H6z"/><path fill="#64748b" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#1e3a8a" d="M7 7h1v1H7zM6 8h1v1H6zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM6 10h1v1H6zM8 10h1v1H8zM5 11h1v1H5zM9 11h1v1H9z"/></svg>`,
  aeon_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#d4a024" d="M7 1h2v1H7zM8 2h1v1H8z"/><path fill="#ffe08a" d="M7 2h1v1H7z"/><path fill="#2ec4b0" d="M6 3h1v1H6zM9 3h1v1H9zM5 4h1v1H5zM10 4h1v1H10zM2 8h1v1H2zM13 8h1v1H13zM4 11h1v1H4zM11 11h1v1H11zM6 13h1v1H6zM9 13h1v1H9z"/><path fill="#1a3a38" d="M7 3h2v1H7zM6 4h4v1H6zM5 5h7v1H5z"/><path fill="#d8fff6" d="M4 5h1v1H4zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#fbbf24" d="M4 6h8v1H4zM3 7h3v1H3zM9 7h4v1H9zM3 8h2v1H3zM7 8h1v1H7zM10 8h3v1H10zM2 9h3v1H2zM6 9h1v1H6zM8 9h1v1H8zM10 9h3v1H10zM3 10h2v1H3zM7 10h1v1H7zM10 10h2v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/><path fill="#a16207" d="M12 6h1v1H12zM13 7h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM5 12h1v1H5zM10 12h1v1H10zM7 13h2v1H7z"/><path fill="#5a3a04" d="M6 7h3v1H6zM5 8h2v1H5zM8 8h2v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8zM6 11h3v1H6z"/></svg>`,

  
  easter_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1a2a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h2v1H4zM10 13h2v1H10zM6 14h4v1H6z"/><path fill="#fde68a" d="M7 1h1v1H7z"/><path fill="#f9a8d4" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#f2e6f8" d="M6 3h4v1H6zM6 4h1v1H6zM8 4h3v1H8zM5 5h5v1H5zM11 5h1v1H11z"/><path fill="#ffffff" d="M5 4h1v1H5zM4 5h1v1H4zM4 6h1v1H4zM3 7h1v1H3z"/><path fill="#93c5fd" d="M7 4h1v1H7zM10 5h1v1H10zM3 8h1v1H3zM10 9h1v1H10zM4 11h1v1H4z"/><path fill="#fb923c" d="M5 6h7v1H5zM4 7h4v1H4zM10 7h2v1H10zM4 8h3v1H4zM9 8h3v1H9zM3 9h2v1H3zM6 9h1v1H6zM8 9h2v1H8zM11 9h1v1H11zM3 10h3v1H3zM7 10h5v1H7zM3 11h1v1H3zM6 11h1v1H6zM8 11h3v1H8zM5 12h5v1H5z"/><path fill="#fff1e0" d="M8 7h2v1H8zM7 8h2v1H7zM5 9h1v1H5zM7 9h1v1H7zM6 10h1v1H6zM5 11h1v1H5zM7 11h1v1H7z"/><path fill="#c2410c" d="M12 7h1v1H12zM12 8h1v1H12zM12 9h1v1H12zM12 10h1v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10zM6 13h4v1H6z"/></svg>`,
  easter_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1a2a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h2v1H4zM10 13h2v1H10zM6 14h4v1H6z"/><path fill="#fde68a" d="M7 1h1v1H7z"/><path fill="#f9a8d4" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#f2e6f8" d="M6 3h4v1H6zM6 4h1v1H6zM8 4h3v1H8zM5 5h5v1H5zM11 5h1v1H11z"/><path fill="#ffffff" d="M5 4h1v1H5zM4 5h1v1H4zM4 6h1v1H4zM3 7h1v1H3z"/><path fill="#93c5fd" d="M7 4h1v1H7zM10 5h1v1H10zM3 8h1v1H3zM10 9h1v1H10zM4 11h1v1H4z"/><path fill="#ef4444" d="M5 6h7v1H5zM4 7h8v1H4zM4 8h1v1H4zM6 8h3v1H6zM10 8h2v1H10zM3 9h2v1H3zM11 9h1v1H11zM3 10h2v1H3zM6 10h3v1H6zM10 10h2v1H10zM3 11h1v1H3zM5 11h6v1H5zM5 12h5v1H5z"/><path fill="#991b1b" d="M12 7h1v1H12zM12 8h1v1H12zM12 9h1v1H12zM12 10h1v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10zM6 13h4v1H6z"/><path fill="#ffe4e4" d="M5 8h1v1H5zM9 8h1v1H9zM5 9h5v1H5zM5 10h1v1H5zM9 10h1v1H9z"/></svg>`,
  easter_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1a2a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h2v1H4zM10 13h2v1H10zM6 14h4v1H6z"/><path fill="#fde68a" d="M7 1h1v1H7z"/><path fill="#f9a8d4" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#f2e6f8" d="M6 3h4v1H6zM6 4h1v1H6zM8 4h3v1H8zM5 5h5v1H5zM11 5h1v1H11z"/><path fill="#ffffff" d="M5 4h1v1H5zM4 5h1v1H4zM4 6h1v1H4zM3 7h1v1H3z"/><path fill="#93c5fd" d="M7 4h1v1H7zM10 5h1v1H10zM3 8h1v1H3zM10 9h1v1H10zM4 11h1v1H4z"/><path fill="#3b82f6" d="M5 6h7v1H5zM4 7h1v1H4zM10 7h2v1H10zM4 8h1v1H4zM10 8h2v1H10zM3 9h2v1H3zM11 9h1v1H11zM3 10h3v1H3zM9 10h3v1H9zM3 11h1v1H3zM5 11h2v1H5zM8 11h3v1H8zM5 12h5v1H5z"/><path fill="#e0ecff" d="M5 7h5v1H5zM5 8h5v1H5zM5 9h5v1H5zM6 10h3v1H6zM7 11h1v1H7z"/><path fill="#1e40af" d="M12 7h1v1H12zM12 8h1v1H12zM12 9h1v1H12zM12 10h1v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10zM6 13h4v1H6z"/></svg>`,
  easter_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1a2a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h2v1H4zM10 13h2v1H10zM6 14h4v1H6z"/><path fill="#fde68a" d="M7 1h1v1H7z"/><path fill="#f9a8d4" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#f2e6f8" d="M6 3h4v1H6zM6 4h1v1H6zM8 4h3v1H8zM5 5h5v1H5zM11 5h1v1H11z"/><path fill="#ffffff" d="M5 4h1v1H5zM4 5h1v1H4zM4 6h1v1H4zM3 7h1v1H3z"/><path fill="#93c5fd" d="M7 4h1v1H7zM10 5h1v1H10zM3 8h1v1H3zM10 9h1v1H10zM4 11h1v1H4z"/><path fill="#4ade80" d="M5 6h7v1H5zM4 7h3v1H4zM10 7h2v1H10zM4 8h4v1H4zM10 8h2v1H10zM3 9h4v1H3zM8 9h1v1H8zM11 9h1v1H11zM3 10h3v1H3zM7 10h5v1H7zM3 11h1v1H3zM6 11h5v1H6zM5 12h5v1H5z"/><path fill="#14361f" d="M7 7h3v1H7zM8 8h2v1H8zM7 9h1v1H7zM9 9h1v1H9zM6 10h1v1H6zM5 11h1v1H5z"/><path fill="#15803d" d="M12 7h1v1H12zM12 8h1v1H12zM12 9h1v1H12zM12 10h1v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10zM6 13h4v1H6z"/></svg>`,
  easter_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1a2a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h2v1H4zM10 13h2v1H10zM6 14h4v1H6z"/><path fill="#fde68a" d="M7 1h1v1H7z"/><path fill="#f9a8d4" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#f2e6f8" d="M6 3h4v1H6zM6 4h1v1H6zM8 4h3v1H8zM5 5h5v1H5zM11 5h1v1H11z"/><path fill="#ffffff" d="M5 4h1v1H5zM4 5h1v1H4zM4 6h1v1H4zM3 7h1v1H3z"/><path fill="#93c5fd" d="M7 4h1v1H7zM10 5h1v1H10zM3 8h1v1H3zM10 9h1v1H10zM4 11h1v1H4z"/><path fill="#8b5cf6" d="M5 6h7v1H5zM4 7h3v1H4zM8 7h4v1H8zM4 8h2v1H4zM9 8h3v1H9zM3 9h2v1H3zM11 9h1v1H11zM3 10h3v1H3zM9 10h3v1H9zM3 11h1v1H3zM5 11h2v1H5zM8 11h3v1H8zM5 12h5v1H5z"/><path fill="#efe7ff" d="M7 7h1v1H7zM6 8h3v1H6zM5 9h5v1H5zM6 10h3v1H6zM7 11h1v1H7z"/><path fill="#4c1d95" d="M12 7h1v1H12zM12 8h1v1H12zM12 9h1v1H12zM12 10h1v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10zM6 13h4v1H6z"/></svg>`,
  easter_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1a2a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h2v1H4zM10 13h2v1H10zM6 14h4v1H6z"/><path fill="#fde68a" d="M7 1h1v1H7z"/><path fill="#f9a8d4" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#f2e6f8" d="M6 3h4v1H6zM6 4h1v1H6zM8 4h3v1H8zM5 5h5v1H5zM11 5h1v1H11z"/><path fill="#ffffff" d="M5 4h1v1H5zM4 5h1v1H4zM4 6h1v1H4zM3 7h1v1H3z"/><path fill="#93c5fd" d="M7 4h1v1H7zM10 5h1v1H10zM3 8h1v1H3zM10 9h1v1H10zM4 11h1v1H4z"/><path fill="#a3e635" d="M5 6h7v1H5zM4 7h4v1H4zM10 7h2v1H10zM4 8h3v1H4zM10 8h2v1H10zM3 9h3v1H3zM9 9h1v1H9zM11 9h1v1H11zM3 10h2v1H3zM8 10h4v1H8zM3 11h1v1H3zM6 11h5v1H6zM5 12h5v1H5z"/><path fill="#22320a" d="M8 7h2v1H8zM7 8h3v1H7zM6 9h3v1H6zM5 10h3v1H5zM5 11h1v1H5z"/><path fill="#4d7c0f" d="M12 7h1v1H12zM12 8h1v1H12zM12 9h1v1H12zM12 10h1v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10zM6 13h4v1H6z"/></svg>`,
  easter_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1a2a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h2v1H4zM10 13h2v1H10zM6 14h4v1H6z"/><path fill="#fde68a" d="M7 1h1v1H7z"/><path fill="#f9a8d4" d="M8 1h1v1H8zM7 2h2v1H7z"/><path fill="#f2e6f8" d="M6 3h4v1H6zM6 4h1v1H6zM8 4h3v1H8zM5 5h5v1H5zM11 5h1v1H11z"/><path fill="#ffffff" d="M5 4h1v1H5zM4 5h1v1H4zM4 6h1v1H4zM3 7h1v1H3z"/><path fill="#93c5fd" d="M7 4h1v1H7zM10 5h1v1H10zM3 8h1v1H3zM10 9h1v1H10zM4 11h1v1H4z"/><path fill="#67e8f9" d="M5 6h7v1H5zM4 7h3v1H4zM8 7h4v1H8zM4 8h2v1H4zM7 8h1v1H7zM9 8h3v1H9zM3 9h2v1H3zM6 9h1v1H6zM8 9h1v1H8zM11 9h1v1H11zM3 10h3v1H3zM7 10h1v1H7zM9 10h3v1H9zM3 11h1v1H3zM6 11h3v1H6zM10 11h1v1H10zM5 12h5v1H5z"/><path fill="#083344" d="M7 7h1v1H7zM6 8h1v1H6zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM6 10h1v1H6zM8 10h1v1H8zM5 11h1v1H5zM9 11h1v1H9z"/><path fill="#0e7490" d="M12 7h1v1H12zM12 8h1v1H12zM12 9h1v1H12zM12 10h1v1H12zM11 11h2v1H11zM4 12h1v1H4zM10 12h2v1H10zM6 13h4v1H6z"/></svg>`,

  
  firework_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a0a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM5 2h1v1H5zM10 2h1v1H10zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM3 11h2v1H3zM11 11h2v1H11zM2 12h1v1H2zM5 12h1v1H5zM10 12h1v1H10zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM6 13h4v1H6zM11 13h1v1H11zM13 13h1v1H13zM2 14h2v1H2zM12 14h2v1H12z"/><path fill="#e11d48" d="M7 1h2v1H7zM6 2h4v1H6zM7 3h3v1H7zM3 12h2v1H3zM11 12h2v1H11zM3 13h1v1H3zM12 13h1v1H12z"/><path fill="#fda4af" d="M6 3h1v1H6z"/><path fill="#3a3a44" d="M5 4h6v1H5zM6 5h5v1H6z"/><path fill="#f0f0f8" d="M5 5h1v1H5zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#fb923c" d="M6 6h4v1H6zM6 7h3v1H6zM5 8h3v1H5zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8zM7 11h1v1H7z"/><path fill="#c2410c" d="M10 6h1v1H10zM10 8h1v1H10zM10 9h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/><path fill="#fff1e0" d="M9 7h2v1H9zM8 8h2v1H8zM6 9h1v1H6zM8 9h1v1H8zM7 10h1v1H7zM6 11h1v1H6zM8 11h1v1H8z"/></svg>`,
  firework_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a0a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM5 2h1v1H5zM10 2h1v1H10zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM3 11h2v1H3zM11 11h2v1H11zM2 12h1v1H2zM5 12h1v1H5zM10 12h1v1H10zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM6 13h4v1H6zM11 13h1v1H11zM13 13h1v1H13zM2 14h2v1H2zM12 14h2v1H12z"/><path fill="#e11d48" d="M7 1h2v1H7zM6 2h4v1H6zM7 3h3v1H7zM3 12h2v1H3zM11 12h2v1H11zM3 13h1v1H3zM12 13h1v1H12z"/><path fill="#fda4af" d="M6 3h1v1H6z"/><path fill="#3a3a44" d="M5 4h6v1H5zM6 5h5v1H6z"/><path fill="#f0f0f8" d="M5 5h1v1H5zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#ef4444" d="M6 6h4v1H6zM6 7h4v1H6zM5 8h1v1H5zM7 8h3v1H7zM5 9h1v1H5zM5 10h1v1H5zM7 10h3v1H7zM6 11h3v1H6z"/><path fill="#991b1b" d="M10 6h1v1H10zM10 7h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/><path fill="#ffe4e4" d="M6 8h1v1H6zM10 8h1v1H10zM6 9h5v1H6zM6 10h1v1H6zM10 10h1v1H10z"/></svg>`,
  firework_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a0a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM5 2h1v1H5zM10 2h1v1H10zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM3 11h2v1H3zM11 11h2v1H11zM2 12h1v1H2zM5 12h1v1H5zM10 12h1v1H10zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM6 13h4v1H6zM11 13h1v1H11zM13 13h1v1H13zM2 14h2v1H2zM12 14h2v1H12z"/><path fill="#e11d48" d="M7 1h2v1H7zM6 2h4v1H6zM7 3h3v1H7zM3 12h2v1H3zM11 12h2v1H11zM3 13h1v1H3zM12 13h1v1H12z"/><path fill="#fda4af" d="M6 3h1v1H6z"/><path fill="#3a3a44" d="M5 4h6v1H5zM6 5h5v1H6z"/><path fill="#f0f0f8" d="M5 5h1v1H5zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#4ade80" d="M6 6h4v1H6zM6 7h2v1H6zM5 8h4v1H5zM5 9h3v1H5zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8zM7 11h2v1H7z"/><path fill="#15803d" d="M10 6h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/><path fill="#14361f" d="M8 7h3v1H8zM9 8h2v1H9zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM6 11h1v1H6z"/></svg>`,
  firework_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a0a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM5 2h1v1H5zM10 2h1v1H10zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM3 11h2v1H3zM11 11h2v1H11zM2 12h1v1H2zM5 12h1v1H5zM10 12h1v1H10zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM6 13h4v1H6zM11 13h1v1H11zM13 13h1v1H13zM2 14h2v1H2zM12 14h2v1H12z"/><path fill="#e11d48" d="M7 1h2v1H7zM6 2h4v1H6zM7 3h3v1H7zM3 12h2v1H3zM11 12h2v1H11zM3 13h1v1H3zM12 13h1v1H12z"/><path fill="#fda4af" d="M6 3h1v1H6z"/><path fill="#3a3a44" d="M5 4h6v1H5zM6 5h5v1H6z"/><path fill="#f0f0f8" d="M5 5h1v1H5zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#8b5cf6" d="M6 6h4v1H6zM6 7h2v1H6zM9 7h1v1H9zM5 8h2v1H5zM5 9h1v1H5zM5 10h2v1H5zM6 11h2v1H6z"/><path fill="#4c1d95" d="M10 6h1v1H10zM10 7h1v1H10zM10 8h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/><path fill="#efe7ff" d="M8 7h1v1H8zM7 8h3v1H7zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  firework_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a0a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM5 2h1v1H5zM10 2h1v1H10zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM3 11h2v1H3zM11 11h2v1H11zM2 12h1v1H2zM5 12h1v1H5zM10 12h1v1H10zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM6 13h4v1H6zM11 13h1v1H11zM13 13h1v1H13zM2 14h2v1H2zM12 14h2v1H12z"/><path fill="#e11d48" d="M7 1h2v1H7zM6 2h4v1H6zM7 3h3v1H7zM3 12h2v1H3zM11 12h2v1H11zM3 13h1v1H3zM12 13h1v1H12z"/><path fill="#fda4af" d="M6 3h1v1H6z"/><path fill="#3a3a44" d="M5 4h6v1H5zM6 5h5v1H6z"/><path fill="#f0f0f8" d="M5 5h1v1H5zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#a3e635" d="M6 6h4v1H6zM6 7h3v1H6zM5 8h3v1H5zM5 9h2v1H5zM5 10h1v1H5zM9 10h1v1H9zM7 11h2v1H7z"/><path fill="#4d7c0f" d="M10 6h1v1H10zM10 9h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h2v1H9zM6 12h4v1H6z"/><path fill="#22320a" d="M9 7h2v1H9zM8 8h3v1H8zM7 9h3v1H7zM6 10h3v1H6zM6 11h1v1H6z"/></svg>`,
  firework_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a0a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM5 2h1v1H5zM10 2h1v1H10zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM3 11h2v1H3zM11 11h2v1H11zM2 12h1v1H2zM5 12h1v1H5zM10 12h1v1H10zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM6 13h4v1H6zM11 13h1v1H11zM13 13h1v1H13zM2 14h2v1H2zM12 14h2v1H12z"/><path fill="#e11d48" d="M7 1h2v1H7zM6 2h4v1H6zM7 3h3v1H7zM3 12h2v1H3zM11 12h2v1H11zM3 13h1v1H3zM12 13h1v1H12z"/><path fill="#fda4af" d="M6 3h1v1H6z"/><path fill="#3a3a44" d="M5 4h6v1H5zM6 5h5v1H6z"/><path fill="#f0f0f8" d="M5 5h1v1H5zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#67e8f9" d="M6 6h4v1H6zM6 7h2v1H6zM9 7h1v1H9zM5 8h2v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h1v1H8zM7 11h2v1H7z"/><path fill="#0e7490" d="M10 6h1v1H10zM10 7h1v1H10zM10 8h1v1H10zM10 10h1v1H10zM5 11h1v1H5zM9 11h1v1H9zM6 12h4v1H6z"/><path fill="#083344" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM10 11h1v1H10z"/></svg>`,
  firework_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a0a" d="M7 0h2v1H7zM6 1h1v1H6zM9 1h1v1H9zM5 2h1v1H5zM10 2h1v1H10zM5 3h1v1H5zM10 3h1v1H10zM4 4h1v1H4zM11 4h1v1H11zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM3 11h2v1H3zM11 11h2v1H11zM2 12h1v1H2zM5 12h1v1H5zM10 12h1v1H10zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM6 13h4v1H6zM11 13h1v1H11zM13 13h1v1H13zM2 14h2v1H2zM12 14h2v1H12z"/><path fill="#e11d48" d="M7 1h2v1H7zM6 2h4v1H6zM7 3h3v1H7zM3 12h2v1H3zM11 12h2v1H11zM3 13h1v1H3zM12 13h1v1H12z"/><path fill="#fda4af" d="M6 3h1v1H6z"/><path fill="#3a3a44" d="M5 4h6v1H5zM6 5h5v1H6z"/><path fill="#f0f0f8" d="M5 5h1v1H5zM5 6h1v1H5zM5 7h1v1H5z"/><path fill="#fbbf24" d="M6 6h4v1H6zM6 7h1v1H6zM5 8h1v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h1v1H5zM8 10h1v1H8zM6 11h1v1H6z"/><path fill="#a16207" d="M10 6h1v1H10zM10 7h1v1H10zM5 11h1v1H5zM10 11h1v1H10zM6 12h4v1H6z"/><path fill="#5a3a04" d="M7 7h3v1H7zM6 8h2v1H6zM9 8h2v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h2v1H6zM9 10h2v1H9zM7 11h3v1H7z"/></svg>`,
  rose_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0a14" d="M5 0h2v1H5zM9 0h2v1H9zM4 1h1v1H4zM7 1h2v1H7zM11 1h1v1H11zM4 2h1v1H4zM11 2h1v1H11zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM3 5h3v1H3zM10 5h3v1H10zM2 6h1v1H2zM6 6h1v1H6zM9 6h1v1H9zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h1v1H6zM9 14h1v1H9zM7 15h2v1H7z"/><path fill="#e11d48" d="M5 1h2v1H5zM9 1h2v1H9zM5 2h1v1H5zM7 2h2v1H7zM10 2h1v1H10zM6 3h4v1H6z"/><path fill="#fb7185" d="M6 2h1v1H6zM9 2h1v1H9z"/><path fill="#16a34a" d="M7 4h2v1H7z"/><path fill="#f2d4dc" d="M7 5h2v1H7zM4 6h2v1H4zM7 6h2v1H7zM10 6h3v1H10z"/><path fill="#ffffff" d="M3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#fb923c" d="M3 7h10v1H3zM3 8h5v1H3zM10 8h3v1H10zM2 9h5v1H2zM9 9h4v1H9zM3 10h2v1H3zM6 10h1v1H6zM8 10h4v1H8zM4 11h2v1H4zM7 11h4v1H7zM6 12h1v1H6zM8 12h2v1H8z"/><path fill="#c2410c" d="M13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM11 11h1v1H11zM10 12h1v1H10zM6 13h4v1H6zM7 14h2v1H7z"/><path fill="#fff1e0" d="M8 8h2v1H8zM7 9h2v1H7zM5 10h1v1H5zM7 10h1v1H7zM6 11h1v1H6zM5 12h1v1H5zM7 12h1v1H7z"/></svg>`,
  rose_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0a14" d="M5 0h2v1H5zM9 0h2v1H9zM4 1h1v1H4zM7 1h2v1H7zM11 1h1v1H11zM4 2h1v1H4zM11 2h1v1H11zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM3 5h3v1H3zM10 5h3v1H10zM2 6h1v1H2zM6 6h1v1H6zM9 6h1v1H9zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h1v1H6zM9 14h1v1H9zM7 15h2v1H7z"/><path fill="#e11d48" d="M5 1h2v1H5zM9 1h2v1H9zM5 2h1v1H5zM7 2h2v1H7zM10 2h1v1H10zM6 3h4v1H6z"/><path fill="#fb7185" d="M6 2h1v1H6zM9 2h1v1H9z"/><path fill="#16a34a" d="M7 4h2v1H7z"/><path fill="#f2d4dc" d="M7 5h2v1H7zM4 6h2v1H4zM7 6h2v1H7zM10 6h3v1H10z"/><path fill="#ffffff" d="M3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#ef4444" d="M3 7h10v1H3zM3 8h10v1H3zM2 9h3v1H2zM6 9h3v1H6zM10 9h3v1H10zM3 10h2v1H3zM10 10h2v1H10zM4 11h1v1H4zM6 11h3v1H6zM10 11h1v1H10zM6 12h4v1H6z"/><path fill="#991b1b" d="M13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6zM7 14h2v1H7z"/><path fill="#ffe4e4" d="M5 9h1v1H5zM9 9h1v1H9zM5 10h5v1H5zM5 11h1v1H5zM9 11h1v1H9z"/></svg>`,
  rose_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0a14" d="M5 0h2v1H5zM9 0h2v1H9zM4 1h1v1H4zM7 1h2v1H7zM11 1h1v1H11zM4 2h1v1H4zM11 2h1v1H11zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM3 5h3v1H3zM10 5h3v1H10zM2 6h1v1H2zM6 6h1v1H6zM9 6h1v1H9zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h1v1H6zM9 14h1v1H9zM7 15h2v1H7z"/><path fill="#e11d48" d="M5 1h2v1H5zM9 1h2v1H9zM5 2h1v1H5zM7 2h2v1H7zM10 2h1v1H10zM6 3h4v1H6z"/><path fill="#fb7185" d="M6 2h1v1H6zM9 2h1v1H9z"/><path fill="#16a34a" d="M7 4h2v1H7z"/><path fill="#f2d4dc" d="M7 5h2v1H7zM4 6h2v1H4zM7 6h2v1H7zM10 6h3v1H10z"/><path fill="#ffffff" d="M3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#4ade80" d="M3 7h10v1H3zM3 8h4v1H3zM10 8h3v1H10zM2 9h6v1H2zM10 9h3v1H10zM3 10h4v1H3zM8 10h1v1H8zM10 10h2v1H10zM4 11h2v1H4zM7 11h4v1H7zM6 12h4v1H6z"/><path fill="#15803d" d="M13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM11 11h1v1H11zM10 12h1v1H10zM6 13h4v1H6zM7 14h2v1H7z"/><path fill="#14361f" d="M7 8h3v1H7zM8 9h2v1H8zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM5 12h1v1H5z"/></svg>`,
  rose_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0a14" d="M5 0h2v1H5zM9 0h2v1H9zM4 1h1v1H4zM7 1h2v1H7zM11 1h1v1H11zM4 2h1v1H4zM11 2h1v1H11zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM3 5h3v1H3zM10 5h3v1H10zM2 6h1v1H2zM6 6h1v1H6zM9 6h1v1H9zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h1v1H6zM9 14h1v1H9zM7 15h2v1H7z"/><path fill="#e11d48" d="M5 1h2v1H5zM9 1h2v1H9zM5 2h1v1H5zM7 2h2v1H7zM10 2h1v1H10zM6 3h4v1H6z"/><path fill="#fb7185" d="M6 2h1v1H6zM9 2h1v1H9z"/><path fill="#16a34a" d="M7 4h2v1H7z"/><path fill="#f2d4dc" d="M7 5h2v1H7zM4 6h2v1H4zM7 6h2v1H7zM10 6h3v1H10z"/><path fill="#ffffff" d="M3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#8b5cf6" d="M3 7h10v1H3zM3 8h4v1H3zM8 8h5v1H8zM2 9h4v1H2zM9 9h4v1H9zM3 10h2v1H3zM10 10h2v1H10zM4 11h2v1H4zM9 11h2v1H9zM6 12h1v1H6zM8 12h2v1H8z"/><path fill="#4c1d95" d="M13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6zM7 14h2v1H7z"/><path fill="#efe7ff" d="M7 8h1v1H7zM6 9h3v1H6zM5 10h5v1H5zM6 11h3v1H6zM7 12h1v1H7z"/></svg>`,
  rose_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0a14" d="M5 0h2v1H5zM9 0h2v1H9zM4 1h1v1H4zM7 1h2v1H7zM11 1h1v1H11zM4 2h1v1H4zM11 2h1v1H11zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM3 5h3v1H3zM10 5h3v1H10zM2 6h1v1H2zM6 6h1v1H6zM9 6h1v1H9zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h1v1H6zM9 14h1v1H9zM7 15h2v1H7z"/><path fill="#e11d48" d="M5 1h2v1H5zM9 1h2v1H9zM5 2h1v1H5zM7 2h2v1H7zM10 2h1v1H10zM6 3h4v1H6z"/><path fill="#fb7185" d="M6 2h1v1H6zM9 2h1v1H9z"/><path fill="#16a34a" d="M7 4h2v1H7z"/><path fill="#f2d4dc" d="M7 5h2v1H7zM4 6h2v1H4zM7 6h2v1H7zM10 6h3v1H10z"/><path fill="#ffffff" d="M3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#a3e635" d="M3 7h10v1H3zM3 8h5v1H3zM10 8h3v1H10zM2 9h5v1H2zM10 9h3v1H10zM3 10h3v1H3zM9 10h3v1H9zM4 11h1v1H4zM8 11h3v1H8zM6 12h4v1H6z"/><path fill="#4d7c0f" d="M13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM11 11h1v1H11zM10 12h1v1H10zM6 13h4v1H6zM7 14h2v1H7z"/><path fill="#22320a" d="M8 8h2v1H8zM7 9h3v1H7zM6 10h3v1H6zM5 11h3v1H5zM5 12h1v1H5z"/></svg>`,
  rose_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0a14" d="M5 0h2v1H5zM9 0h2v1H9zM4 1h1v1H4zM7 1h2v1H7zM11 1h1v1H11zM4 2h1v1H4zM11 2h1v1H11zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM3 5h3v1H3zM10 5h3v1H10zM2 6h1v1H2zM6 6h1v1H6zM9 6h1v1H9zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h1v1H6zM9 14h1v1H9zM7 15h2v1H7z"/><path fill="#e11d48" d="M5 1h2v1H5zM9 1h2v1H9zM5 2h1v1H5zM7 2h2v1H7zM10 2h1v1H10zM6 3h4v1H6z"/><path fill="#fb7185" d="M6 2h1v1H6zM9 2h1v1H9z"/><path fill="#16a34a" d="M7 4h2v1H7z"/><path fill="#f2d4dc" d="M7 5h2v1H7zM4 6h2v1H4zM7 6h2v1H7zM10 6h3v1H10z"/><path fill="#ffffff" d="M3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#67e8f9" d="M3 7h10v1H3zM3 8h4v1H3zM8 8h5v1H8zM2 9h4v1H2zM7 9h1v1H7zM9 9h4v1H9zM3 10h2v1H3zM6 10h1v1H6zM8 10h1v1H8zM10 10h2v1H10zM4 11h2v1H4zM7 11h1v1H7zM9 11h2v1H9zM6 12h3v1H6z"/><path fill="#0e7490" d="M13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM11 11h1v1H11zM10 12h1v1H10zM6 13h4v1H6zM7 14h2v1H7z"/><path fill="#083344" d="M7 8h1v1H7zM6 9h1v1H6zM8 9h1v1H8zM5 10h1v1H5zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6zM8 11h1v1H8zM5 12h1v1H5zM9 12h1v1H9z"/></svg>`,
  rose_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0a14" d="M5 0h2v1H5zM9 0h2v1H9zM4 1h1v1H4zM7 1h2v1H7zM11 1h1v1H11zM4 2h1v1H4zM11 2h1v1H11zM5 3h1v1H5zM10 3h1v1H10zM6 4h1v1H6zM9 4h1v1H9zM3 5h3v1H3zM10 5h3v1H10zM2 6h1v1H2zM6 6h1v1H6zM9 6h1v1H9zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h1v1H6zM9 14h1v1H9zM7 15h2v1H7z"/><path fill="#e11d48" d="M5 1h2v1H5zM9 1h2v1H9zM5 2h1v1H5zM7 2h2v1H7zM10 2h1v1H10zM6 3h4v1H6z"/><path fill="#fb7185" d="M6 2h1v1H6zM9 2h1v1H9z"/><path fill="#16a34a" d="M7 4h2v1H7z"/><path fill="#f2d4dc" d="M7 5h2v1H7zM4 6h2v1H4zM7 6h2v1H7zM10 6h3v1H10z"/><path fill="#ffffff" d="M3 6h1v1H3zM2 7h1v1H2zM2 8h1v1H2z"/><path fill="#fbbf24" d="M3 7h10v1H3zM3 8h3v1H3zM9 8h4v1H9zM2 9h3v1H2zM7 9h1v1H7zM10 9h3v1H10zM3 10h2v1H3zM6 10h1v1H6zM8 10h1v1H8zM10 10h2v1H10zM4 11h1v1H4zM7 11h1v1H7zM10 11h1v1H10zM9 12h1v1H9z"/><path fill="#a16207" d="M13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM12 10h1v1H12zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM6 13h4v1H6zM7 14h2v1H7z"/><path fill="#5a3a04" d="M6 8h3v1H6zM5 9h2v1H5zM8 9h2v1H8zM5 10h1v1H5zM7 10h1v1H7zM9 10h1v1H9zM5 11h2v1H5zM8 11h2v1H8zM6 12h3v1H6z"/></svg>`,
  haunted_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a03" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#9a3412" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#ea7a2a" d="M7 2h2v1H7z"/><path fill="#fde047" d="M7 3h2v1H7z"/><path fill="#431407" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#fed7aa" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#fb923c" d="M6 6h5v1H6zM5 7h4v1H5zM5 8h3v1H5zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8z"/><path fill="#fff1e0" d="M9 7h2v1H9zM8 8h2v1H8zM6 9h1v1H6zM8 9h1v1H8zM7 10h1v1H7zM6 11h1v1H6zM8 11h1v1H8z"/><path fill="#c2410c" d="M10 8h1v1H10zM10 9h1v1H10zM10 10h1v1H10zM7 11h1v1H7zM9 11h1v1H9z"/></svg>`,
  haunted_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a03" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#9a3412" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#ea7a2a" d="M7 2h2v1H7z"/><path fill="#fde047" d="M7 3h2v1H7z"/><path fill="#431407" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#fed7aa" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#ef4444" d="M6 6h5v1H6zM5 7h6v1H5zM5 8h1v1H5zM7 8h3v1H7zM5 9h1v1H5zM5 10h1v1H5zM7 10h3v1H7z"/><path fill="#ffe4e4" d="M6 8h1v1H6zM10 8h1v1H10zM6 9h5v1H6zM6 10h1v1H6zM10 10h1v1H10z"/><path fill="#991b1b" d="M6 11h4v1H6z"/></svg>`,
  haunted_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a03" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#9a3412" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#ea7a2a" d="M7 2h2v1H7z"/><path fill="#fde047" d="M7 3h2v1H7z"/><path fill="#431407" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#fed7aa" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#4ade80" d="M6 6h5v1H6zM5 7h3v1H5zM5 8h4v1H5zM5 9h3v1H5zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8z"/><path fill="#14361f" d="M8 7h3v1H8zM9 8h2v1H9zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM6 11h1v1H6z"/><path fill="#15803d" d="M10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  haunted_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a03" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#9a3412" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#ea7a2a" d="M7 2h2v1H7z"/><path fill="#fde047" d="M7 3h2v1H7z"/><path fill="#431407" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#fed7aa" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#8b5cf6" d="M6 6h5v1H6zM5 7h3v1H5zM9 7h2v1H9zM5 8h2v1H5zM5 9h1v1H5zM5 10h2v1H5z"/><path fill="#efe7ff" d="M8 7h1v1H8zM7 8h3v1H7zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/><path fill="#4c1d95" d="M10 8h1v1H10zM10 10h1v1H10zM6 11h2v1H6zM9 11h1v1H9z"/></svg>`,
  haunted_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a03" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#9a3412" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#ea7a2a" d="M7 2h2v1H7z"/><path fill="#fde047" d="M7 3h2v1H7z"/><path fill="#431407" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#fed7aa" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#a3e635" d="M6 6h5v1H6zM5 7h4v1H5zM5 8h3v1H5zM5 9h2v1H5zM5 10h1v1H5zM9 10h1v1H9z"/><path fill="#22320a" d="M9 7h2v1H9zM8 8h3v1H8zM7 9h3v1H7zM6 10h3v1H6zM6 11h1v1H6z"/><path fill="#4d7c0f" d="M10 9h1v1H10zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  haunted_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a03" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#9a3412" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#ea7a2a" d="M7 2h2v1H7z"/><path fill="#fde047" d="M7 3h2v1H7z"/><path fill="#431407" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#fed7aa" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#67e8f9" d="M6 6h5v1H6zM5 7h3v1H5zM9 7h2v1H9zM5 8h2v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h1v1H8z"/><path fill="#083344" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6z"/><path fill="#0e7490" d="M10 8h1v1H10zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  haunted_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a03" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#9a3412" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#ea7a2a" d="M7 2h2v1H7z"/><path fill="#fde047" d="M7 3h2v1H7z"/><path fill="#431407" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#fed7aa" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#fbbf24" d="M6 6h5v1H6zM5 7h2v1H5zM10 7h1v1H10zM5 8h1v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h1v1H5zM8 10h1v1H8z"/><path fill="#5a3a04" d="M7 7h3v1H7zM6 8h2v1H6zM9 8h2v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h2v1H6zM9 10h2v1H9zM7 11h3v1H7z"/><path fill="#a16207" d="M6 11h1v1H6z"/></svg>`,
  cursed_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0b0514" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#4c1d95" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#7c4dce" d="M7 2h2v1H7z"/><path fill="#c084fc" d="M7 3h2v1H7z"/><path fill="#24103f" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#e9d5ff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#fb923c" d="M6 6h5v1H6zM5 7h4v1H5zM5 8h3v1H5zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8z"/><path fill="#fff1e0" d="M9 7h2v1H9zM8 8h2v1H8zM6 9h1v1H6zM8 9h1v1H8zM7 10h1v1H7zM6 11h1v1H6zM8 11h1v1H8z"/><path fill="#c2410c" d="M10 8h1v1H10zM10 9h1v1H10zM10 10h1v1H10zM7 11h1v1H7zM9 11h1v1H9z"/></svg>`,
  cursed_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0b0514" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#4c1d95" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#7c4dce" d="M7 2h2v1H7z"/><path fill="#c084fc" d="M7 3h2v1H7z"/><path fill="#24103f" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#e9d5ff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#ef4444" d="M6 6h5v1H6zM5 7h6v1H5zM5 8h1v1H5zM7 8h3v1H7zM5 9h1v1H5zM5 10h1v1H5zM7 10h3v1H7z"/><path fill="#ffe4e4" d="M6 8h1v1H6zM10 8h1v1H10zM6 9h5v1H6zM6 10h1v1H6zM10 10h1v1H10z"/><path fill="#991b1b" d="M6 11h4v1H6z"/></svg>`,
  cursed_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0b0514" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#4c1d95" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#7c4dce" d="M7 2h2v1H7z"/><path fill="#c084fc" d="M7 3h2v1H7z"/><path fill="#24103f" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#e9d5ff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#4ade80" d="M6 6h5v1H6zM5 7h3v1H5zM5 8h4v1H5zM5 9h3v1H5zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8z"/><path fill="#14361f" d="M8 7h3v1H8zM9 8h2v1H9zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM6 11h1v1H6z"/><path fill="#15803d" d="M10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  cursed_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0b0514" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#4c1d95" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM10 8h2v1H10zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM10 10h2v1H10zM4 11h4v1H4zM9 11h3v1H9zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#7c4dce" d="M7 2h2v1H7z"/><path fill="#c084fc" d="M7 3h2v1H7z"/><path fill="#24103f" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#e9d5ff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#8b5cf6" d="M6 6h5v1H6zM5 7h3v1H5zM9 7h2v1H9zM5 8h2v1H5zM5 9h1v1H5zM5 10h2v1H5z"/><path fill="#efe7ff" d="M8 7h1v1H8zM7 8h3v1H7zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/></svg>`,
  cursed_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0b0514" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#4c1d95" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#7c4dce" d="M7 2h2v1H7z"/><path fill="#c084fc" d="M7 3h2v1H7z"/><path fill="#24103f" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#e9d5ff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#a3e635" d="M6 6h5v1H6zM5 7h4v1H5zM5 8h3v1H5zM5 9h2v1H5zM5 10h1v1H5zM9 10h1v1H9z"/><path fill="#22320a" d="M9 7h2v1H9zM8 8h3v1H8zM7 9h3v1H7zM6 10h3v1H6zM6 11h1v1H6z"/><path fill="#4d7c0f" d="M10 9h1v1H10zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  cursed_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0b0514" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#4c1d95" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#7c4dce" d="M7 2h2v1H7z"/><path fill="#c084fc" d="M7 3h2v1H7z"/><path fill="#24103f" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#e9d5ff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#67e8f9" d="M6 6h5v1H6zM5 7h3v1H5zM9 7h2v1H9zM5 8h2v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h1v1H8z"/><path fill="#083344" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6z"/><path fill="#0e7490" d="M10 8h1v1H10zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  cursed_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0b0514" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#4c1d95" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#7c4dce" d="M7 2h2v1H7z"/><path fill="#c084fc" d="M7 3h2v1H7z"/><path fill="#24103f" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#e9d5ff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#fbbf24" d="M6 6h5v1H6zM5 7h2v1H5zM10 7h1v1H10zM5 8h1v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h1v1H5zM8 10h1v1H8z"/><path fill="#5a3a04" d="M7 7h3v1H7zM6 8h2v1H6zM9 8h2v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h2v1H6zM9 10h2v1H9zM7 11h3v1H7z"/><path fill="#a16207" d="M6 11h1v1H6z"/></svg>`,
  phantom_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141824" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#b8c2d4" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#e8eef8" d="M7 2h2v1H7z"/><path fill="#1e293b" d="M7 3h2v1H7z"/><path fill="#6b7486" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#ffffff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#fb923c" d="M6 6h5v1H6zM5 7h4v1H5zM5 8h3v1H5zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8z"/><path fill="#fff1e0" d="M9 7h2v1H9zM8 8h2v1H8zM6 9h1v1H6zM8 9h1v1H8zM7 10h1v1H7zM6 11h1v1H6zM8 11h1v1H8z"/><path fill="#c2410c" d="M10 8h1v1H10zM10 9h1v1H10zM10 10h1v1H10zM7 11h1v1H7zM9 11h1v1H9z"/></svg>`,
  phantom_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141824" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#b8c2d4" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#e8eef8" d="M7 2h2v1H7z"/><path fill="#1e293b" d="M7 3h2v1H7z"/><path fill="#6b7486" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#ffffff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#ef4444" d="M6 6h5v1H6zM5 7h6v1H5zM5 8h1v1H5zM7 8h3v1H7zM5 9h1v1H5zM5 10h1v1H5zM7 10h3v1H7z"/><path fill="#ffe4e4" d="M6 8h1v1H6zM10 8h1v1H10zM6 9h5v1H6zM6 10h1v1H6zM10 10h1v1H10z"/><path fill="#991b1b" d="M6 11h4v1H6z"/></svg>`,
  phantom_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141824" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#b8c2d4" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#e8eef8" d="M7 2h2v1H7z"/><path fill="#1e293b" d="M7 3h2v1H7z"/><path fill="#6b7486" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#ffffff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#4ade80" d="M6 6h5v1H6zM5 7h3v1H5zM5 8h4v1H5zM5 9h3v1H5zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8z"/><path fill="#14361f" d="M8 7h3v1H8zM9 8h2v1H9zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM6 11h1v1H6z"/><path fill="#15803d" d="M10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  phantom_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141824" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#b8c2d4" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#e8eef8" d="M7 2h2v1H7z"/><path fill="#1e293b" d="M7 3h2v1H7z"/><path fill="#6b7486" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#ffffff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#8b5cf6" d="M6 6h5v1H6zM5 7h3v1H5zM9 7h2v1H9zM5 8h2v1H5zM5 9h1v1H5zM5 10h2v1H5z"/><path fill="#efe7ff" d="M8 7h1v1H8zM7 8h3v1H7zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/><path fill="#4c1d95" d="M10 8h1v1H10zM10 10h1v1H10zM6 11h2v1H6zM9 11h1v1H9z"/></svg>`,
  phantom_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141824" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#b8c2d4" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#e8eef8" d="M7 2h2v1H7z"/><path fill="#1e293b" d="M7 3h2v1H7z"/><path fill="#6b7486" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#ffffff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#a3e635" d="M6 6h5v1H6zM5 7h4v1H5zM5 8h3v1H5zM5 9h2v1H5zM5 10h1v1H5zM9 10h1v1H9z"/><path fill="#22320a" d="M9 7h2v1H9zM8 8h3v1H8zM7 9h3v1H7zM6 10h3v1H6zM6 11h1v1H6z"/><path fill="#4d7c0f" d="M10 9h1v1H10zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  phantom_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141824" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#b8c2d4" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#e8eef8" d="M7 2h2v1H7z"/><path fill="#1e293b" d="M7 3h2v1H7z"/><path fill="#6b7486" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#ffffff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#67e8f9" d="M6 6h5v1H6zM5 7h3v1H5zM9 7h2v1H9zM5 8h2v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h1v1H8z"/><path fill="#083344" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6z"/><path fill="#0e7490" d="M10 8h1v1H10zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  phantom_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141824" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#b8c2d4" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#e8eef8" d="M7 2h2v1H7z"/><path fill="#1e293b" d="M7 3h2v1H7z"/><path fill="#6b7486" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#ffffff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#fbbf24" d="M6 6h5v1H6zM5 7h2v1H5zM10 7h1v1H10zM5 8h1v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h1v1H5zM8 10h1v1H8z"/><path fill="#5a3a04" d="M7 7h3v1H7zM6 8h2v1H6zM9 8h2v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h2v1H6zM9 10h2v1H9zM7 11h3v1H7z"/><path fill="#a16207" d="M6 11h1v1H6z"/></svg>`,
  wraith_attack_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#05080a" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#1e2a26" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#3a4a44" d="M7 2h2v1H7z"/><path fill="#4ade80" d="M7 3h2v1H7z"/><path fill="#1a2420" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#a8ffd0" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#fb923c" d="M6 6h5v1H6zM5 7h4v1H5zM5 8h3v1H5zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8z"/><path fill="#fff1e0" d="M9 7h2v1H9zM8 8h2v1H8zM6 9h1v1H6zM8 9h1v1H8zM7 10h1v1H7zM6 11h1v1H6zM8 11h1v1H8z"/><path fill="#c2410c" d="M10 8h1v1H10zM10 9h1v1H10zM10 10h1v1H10zM7 11h1v1H7zM9 11h1v1H9z"/></svg>`,
  wraith_strength_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#05080a" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#1e2a26" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#3a4a44" d="M7 2h2v1H7z"/><path fill="#4ade80" d="M7 3h2v1H7z"/><path fill="#1a2420" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#a8ffd0" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#ef4444" d="M6 6h5v1H6zM5 7h6v1H5zM5 8h1v1H5zM7 8h3v1H7zM5 9h1v1H5zM5 10h1v1H5zM7 10h3v1H7z"/><path fill="#ffe4e4" d="M6 8h1v1H6zM10 8h1v1H10zM6 9h5v1H6zM6 10h1v1H6zM10 10h1v1H10z"/><path fill="#991b1b" d="M6 11h4v1H6z"/></svg>`,
  wraith_ranging_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#05080a" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#1e2a26" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#3a4a44" d="M7 2h2v1H7z"/><path fill="#4ade80" d="M7 3h2v1H7z"/><path fill="#1a2420" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#a8ffd0" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#4ade80" d="M6 6h5v1H6zM5 7h3v1H5zM5 8h4v1H5zM5 9h3v1H5zM9 9h1v1H9zM5 10h2v1H5zM8 10h2v1H8z"/><path fill="#14361f" d="M8 7h3v1H8zM9 8h2v1H9zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM6 11h1v1H6z"/><path fill="#15803d" d="M10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  wraith_magic_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#05080a" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#1e2a26" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#3a4a44" d="M7 2h2v1H7z"/><path fill="#4ade80" d="M7 3h2v1H7z"/><path fill="#1a2420" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#a8ffd0" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#8b5cf6" d="M6 6h5v1H6zM5 7h3v1H5zM9 7h2v1H9zM5 8h2v1H5zM5 9h1v1H5zM5 10h2v1H5z"/><path fill="#efe7ff" d="M8 7h1v1H8zM7 8h3v1H7zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/><path fill="#4c1d95" d="M10 8h1v1H10zM10 10h1v1H10zM6 11h2v1H6zM9 11h1v1H9z"/></svg>`,
  wraith_gathering_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#05080a" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#1e2a26" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#3a4a44" d="M7 2h2v1H7z"/><path fill="#4ade80" d="M7 3h2v1H7z"/><path fill="#1a2420" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#a8ffd0" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#a3e635" d="M6 6h5v1H6zM5 7h4v1H5zM5 8h3v1H5zM5 9h2v1H5zM5 10h1v1H5zM9 10h1v1H9z"/><path fill="#22320a" d="M9 7h2v1H9zM8 8h3v1H8zM7 9h3v1H7zM6 10h3v1H6zM6 11h1v1H6z"/><path fill="#4d7c0f" d="M10 9h1v1H10zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  wraith_gathering_xp_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#05080a" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#1e2a26" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#3a4a44" d="M7 2h2v1H7z"/><path fill="#4ade80" d="M7 3h2v1H7z"/><path fill="#1a2420" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#a8ffd0" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#67e8f9" d="M6 6h5v1H6zM5 7h3v1H5zM9 7h2v1H9zM5 8h2v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h2v1H5zM8 10h1v1H8z"/><path fill="#083344" d="M8 7h1v1H8zM7 8h1v1H7zM9 8h1v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM7 10h1v1H7zM9 10h1v1H9zM6 11h1v1H6z"/><path fill="#0e7490" d="M10 8h1v1H10zM10 10h1v1H10zM7 11h3v1H7z"/></svg>`,
  wraith_fortune_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#05080a" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#1e2a26" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#3a4a44" d="M7 2h2v1H7z"/><path fill="#4ade80" d="M7 3h2v1H7z"/><path fill="#1a2420" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#a8ffd0" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#fbbf24" d="M6 6h5v1H6zM5 7h2v1H5zM10 7h1v1H10zM5 8h1v1H5zM8 8h1v1H8zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM5 10h1v1H5zM8 10h1v1H8z"/><path fill="#5a3a04" d="M7 7h3v1H7zM6 8h2v1H6zM9 8h2v1H9zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM6 10h2v1H6zM9 10h2v1H9zM7 11h3v1H7z"/><path fill="#a16207" d="M6 11h1v1H6z"/></svg>`,
  
  haunted_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a0a03" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#9a3412" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#ea7a2a" d="M7 2h2v1H7z"/><path fill="#fde047" d="M7 3h2v1H7z"/><path fill="#431407" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#fed7aa" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#3b82f6" d="M6 6h5v1H6zM5 7h1v1H5zM5 8h1v1H5zM5 9h1v1H5zM5 10h2v1H5z"/><path fill="#e0ecff" d="M6 7h5v1H6zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/><path fill="#1e40af" d="M10 10h1v1H10zM6 11h2v1H6zM9 11h1v1H9z"/></svg>`,
  cursed_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0b0514" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#4c1d95" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#7c4dce" d="M7 2h2v1H7z"/><path fill="#c084fc" d="M7 3h2v1H7z"/><path fill="#24103f" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#e9d5ff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#3b82f6" d="M6 6h5v1H6zM5 7h1v1H5zM5 8h1v1H5zM5 9h1v1H5zM5 10h2v1H5z"/><path fill="#e0ecff" d="M6 7h5v1H6zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/><path fill="#1e40af" d="M10 10h1v1H10zM6 11h2v1H6zM9 11h1v1H9z"/></svg>`,
  phantom_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141824" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#b8c2d4" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#e8eef8" d="M7 2h2v1H7z"/><path fill="#1e293b" d="M7 3h2v1H7z"/><path fill="#6b7486" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#ffffff" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#3b82f6" d="M6 6h5v1H6zM5 7h1v1H5zM5 8h1v1H5zM5 9h1v1H5zM5 10h2v1H5z"/><path fill="#e0ecff" d="M6 7h5v1H6zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/><path fill="#1e40af" d="M10 10h1v1H10zM6 11h2v1H6zM9 11h1v1H9z"/></svg>`,
  wraith_defense_potion: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#05080a" d="M6 0h4v1H6zM5 1h1v1H5zM10 1h1v1H10zM4 2h1v1H4zM11 2h1v1H11zM4 3h1v1H4zM6 3h1v1H6zM9 3h1v1H9zM11 3h1v1H11zM4 4h1v1H4zM11 4h1v1H11zM3 5h1v1H3zM12 5h1v1H12zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM3 11h1v1H3zM12 11h1v1H12zM3 12h1v1H3zM5 12h1v1H5zM7 12h1v1H7zM9 12h1v1H9zM12 12h1v1H12zM4 13h1v1H4zM6 13h1v1H6zM8 13h1v1H8zM10 13h2v1H10z"/><path fill="#1e2a26" d="M6 1h4v1H6zM5 2h2v1H5zM9 2h2v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM4 6h1v1H4zM11 6h1v1H11zM4 7h1v1H4zM11 7h1v1H11zM4 8h1v1H4zM11 8h1v1H11zM4 9h1v1H4zM11 9h1v1H11zM4 10h1v1H4zM11 10h1v1H11zM4 11h2v1H4zM10 11h2v1H10zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h2v1H10z"/><path fill="#3a4a44" d="M7 2h2v1H7z"/><path fill="#4ade80" d="M7 3h2v1H7z"/><path fill="#1a2420" d="M6 4h4v1H6zM6 5h5v1H6z"/><path fill="#a8ffd0" d="M5 5h1v1H5zM5 6h1v1H5z"/><path fill="#3b82f6" d="M6 6h5v1H6zM5 7h1v1H5zM5 8h1v1H5zM5 9h1v1H5zM5 10h2v1H5z"/><path fill="#e0ecff" d="M6 7h5v1H6zM6 8h5v1H6zM6 9h5v1H6zM7 10h3v1H7zM8 11h1v1H8z"/><path fill="#1e40af" d="M10 10h1v1H10zM6 11h2v1H6zM9 11h1v1H9z"/></svg>`,

  
  moose: `<svg viewBox="0 0 32 32"><path d="M9,10 Q4,10 3,5 Q6,7 8,6 Q6,4 6,2 Q9,4 10,7 L11,10 Z" fill="#c98d4b"/><path d="M23,10 Q28,10 29,5 Q26,7 24,6 Q26,4 26,2 Q23,4 22,7 L21,10 Z" fill="#c98d4b"/><path d="M16,8 Q21,8 22,13 Q25,16 24,20 Q23,23 20,23 L19,26 Q16,28 13,26 L12,23 Q9,23 8,20 Q7,16 10,13 Q11,8 16,8 Z" fill="#8a5a2b"/><path d="M13,22 Q16,25 19,22 L19,25 Q16,27.5 13,25 Z" fill="#6b4423"/><circle cx="13" cy="14" r="1.2" fill="#1c0f08"/><circle cx="19" cy="14" r="1.2" fill="#1c0f08"/><circle cx="14" cy="23" r="0.8" fill="#3b2314"/><circle cx="18" cy="23" r="0.8" fill="#3b2314"/></svg>`,
  maple_syrup: `<svg viewBox="0 0 16 16"><rect x="6.5" y="1" width="3" height="2.2" rx="0.5" fill="#7c2d12"/><path d="M6.5,3.2 L5,6 L5,13.5 Q5,14.5 6,14.5 L10,14.5 Q11,14.5 11,13.5 L11,6 L9.5,3.2 Z" fill="#d97706"/><path d="M5.6,7 L10.4,7 L10.4,12 L5.6,12 Z" fill="#fef3c7" opacity="0.92"/><path d="M8,7.8 L8.4,8.8 L9.5,8.8 L8.6,9.5 L9,10.6 L8,9.9 L7,10.6 L7.4,9.5 L6.5,8.8 L7.6,8.8 Z" fill="#dc2626"/></svg>`,
  nanaimo_bar: `<svg viewBox="0 0 16 16"><rect x="2.5" y="10" width="11" height="2.8" rx="0.6" fill="#2b1608"/><rect x="2.5" y="6.8" width="11" height="3.2" fill="#fde68a"/><rect x="2.5" y="3.5" width="11" height="3.3" rx="0.6" fill="#3f2212"/><path d="M3,4.5 Q5,5.5 8,4.5 Q11,3.8 13,4.8" stroke="#1f0f05" stroke-width="0.5" fill="none" opacity="0.6"/><rect x="2.5" y="6.8" width="11" height="0.6" fill="#fbbf24" opacity="0.7"/></svg>`,
  maple_leaf: `<svg viewBox="0 0 16 16"><path d="M8,1 L9.3,4 L12.3,3 L11,5.8 L14,7.2 L10.8,8.6 L11.8,11.6 L8.7,10.2 L8,14.8 L7.3,10.2 L4.2,11.6 L5.2,8.6 L2,7.2 L5,5.8 L3.7,3 L6.7,4 Z" fill="#ef4444"/></svg>`,
  halloween_candy: `<svg viewBox="0 0 16 16"><polygon points="4,8 1,5 1.8,8 1,11" fill="#f97316" stroke="#7c2d12" stroke-width="0.6"/><polygon points="12,8 15,5 14.2,8 15,11" fill="#f97316" stroke="#7c2d12" stroke-width="0.6"/><rect x="3.5" y="5" width="9" height="6" rx="3" fill="#f97316" stroke="#7c2d12" stroke-width="0.7"/><path d="M6.5,5.4 L5.8,10.6 M9.5,5.4 L8.8,10.6" stroke="#a855f7" stroke-width="1"/></svg>`,
  haunted_portal: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="8" rx="5.2" ry="6.6" fill="#1e1030" stroke="#a855f7" stroke-width="1.2"/><ellipse cx="8" cy="8" rx="3" ry="4.2" fill="#4ade80" opacity="0.55"/><path d="M8,4.5 Q10,8 8,11.5 Q6,8 8,4.5 Z" fill="#a855f7"/></svg>`,
  candy_apple: `<svg viewBox="0 0 16 16"><rect x="7.4" y="9" width="1.2" height="6" fill="#d6b27a"/><circle cx="8" cy="6.5" r="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="0.7"/><ellipse cx="6.3" cy="4.8" rx="1.2" ry="0.7" fill="#fca5a5" opacity="0.8"/></svg>`,
  pumpkin_pie: `<svg viewBox="0 0 16 16"><path d="M2,12 L8,3 L14,12 Z" fill="#f59e0b" stroke="#78350f" stroke-width="0.7"/><path d="M2,12 L14,12 L14,14 L2,14 Z" fill="#d6b27a" stroke="#78350f" stroke-width="0.6"/><circle cx="8" cy="7" r="1.3" fill="#fef3c7"/></svg>`,
  ghost_cake: `<svg viewBox="0 0 16 16"><path d="M3.5,9 L12.5,9 L11.5,15 L4.5,15 Z" fill="#a855f7" stroke="#3b0764" stroke-width="0.7"/><path d="M8,1.5 C5,1.5 3.5,4 3.5,6.5 L3.5,9 L12.5,9 L12.5,6.5 C12.5,4 11,1.5 8,1.5 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="0.6"/><circle cx="6.5" cy="5.5" r="0.8" fill="#1e1030"/><circle cx="9.5" cy="5.5" r="0.8" fill="#1e1030"/></svg>`,
  
  fx_coal: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M2,8h4v1h1v3h-1v1h-4v-1h-1v-3h1z" fill="#1f2937"/><path d="M9,3h4v1h1v3h-1v1h-4v-1h-1v-3h1z" fill="#374151"/><path d="M9,11h3v1h1v2h-1v1h-3v-1h-1v-2h1z" fill="#111827"/><path d="M3,9h1v1h-1zM10,4h1v1h-1z" fill="#9ca3af"/><path d="M7,5h1v1h-1zM13,10h1v1h-1z" fill="#f97316"/></svg>`,
  polar_bear: `<svg viewBox="0 0 32 32"><ellipse cx="16" cy="21" rx="11" ry="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="0.8"/><circle cx="9" cy="10" r="2.6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="0.8"/><circle cx="23" cy="10" r="2.6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="0.8"/><ellipse cx="16" cy="14" rx="7.5" ry="6.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/><circle cx="13" cy="13" r="0.9" fill="#111"/><circle cx="19" cy="13" r="0.9" fill="#111"/><ellipse cx="16" cy="16.4" rx="1.6" ry="1.1" fill="#111"/><rect x="8" y="26" width="4" height="3" rx="1" fill="#e2e8f0"/><rect x="20" y="26" width="4" height="3" rx="1" fill="#e2e8f0"/></svg>`,
  elf: `<svg viewBox="0 0 32 32"><path d="M9,12 L16,2 L24,12 Z" fill="#16a34a"/><circle cx="16" cy="2.5" r="1.6" fill="#fbbf24"/><rect x="8" y="11" width="16" height="2.4" fill="#ef4444"/><path d="M7,15 L4,12 L8,17 Z" fill="#fcd34d"/><path d="M25,15 L28,12 L24,17 Z" fill="#fcd34d"/><ellipse cx="16" cy="17" rx="7" ry="5" fill="#fde68a"/><circle cx="13.5" cy="16.5" r="0.9" fill="#111"/><circle cx="18.5" cy="16.5" r="0.9" fill="#111"/><path d="M13.5,19 Q16,21 18.5,19" stroke="#b45309" stroke-width="0.9" fill="none"/><path d="M9,22 h14 v8 h-14 z" fill="#16a34a"/><rect x="9" y="25" width="14" height="1.8" fill="#ef4444"/></svg>`,
  reindeer: `<svg viewBox="0 0 32 32"><path d="M10,9 L8,3 M8,5 L5,3 M10,7 L12,3 M22,9 L24,3 M24,5 L27,3 M22,7 L20,3" stroke="#92400e" stroke-width="1.6" stroke-linecap="round" fill="none"/><ellipse cx="16" cy="22" rx="9" ry="7" fill="#a16207" stroke="#78350f" stroke-width="0.8"/><ellipse cx="16" cy="13" rx="6" ry="5.5" fill="#b45309" stroke="#78350f" stroke-width="0.8"/><circle cx="13.6" cy="12" r="0.9" fill="#111"/><circle cx="18.4" cy="12" r="0.9" fill="#111"/><circle cx="16" cy="16.2" r="1.9" fill="#ef4444"/><rect x="10" y="27" width="2.4" height="4" fill="#78350f"/><rect x="19.6" y="27" width="2.4" height="4" fill="#78350f"/></svg>`,
  penguin: `<svg viewBox="0 0 32 32"><path d="M7,17 Q4,21 6,25" stroke="#1f2937" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M25,17 Q28,21 26,25" stroke="#1f2937" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="16" cy="18" rx="9" ry="11" fill="#1f2937" stroke="#0f172a" stroke-width="0.8"/><ellipse cx="16" cy="20.5" rx="6" ry="7.5" fill="#f8fafc"/><circle cx="13" cy="12" r="1.4" fill="#fff"/><circle cx="19" cy="12" r="1.4" fill="#fff"/><circle cx="13.3" cy="12.2" r="0.7" fill="#111"/><circle cx="18.7" cy="12.2" r="0.7" fill="#111"/><path d="M14.4,14.4 L17.6,14.4 L16,16.6 Z" fill="#f59e0b"/><ellipse cx="12" cy="29" rx="3" ry="1.3" fill="#f59e0b"/><ellipse cx="20" cy="29" rx="3" ry="1.3" fill="#f59e0b"/><path d="M9.5,16.5 Q16,19.5 22.5,16.5 L22.5,18.4 Q16,21.4 9.5,18.4 Z" fill="#ef4444"/></svg>`,
  snowman: `<svg viewBox="0 0 32 32"><circle cx="16" cy="23" r="7.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/><circle cx="16" cy="12.5" r="5.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/><rect x="11.5" y="6" width="9" height="1.6" fill="#1f2937"/><rect x="13" y="1.6" width="6" height="4.6" fill="#1f2937"/><rect x="13" y="4.6" width="6" height="1" fill="#ef4444"/><circle cx="14.2" cy="11.6" r="0.8" fill="#111"/><circle cx="17.8" cy="11.6" r="0.8" fill="#111"/><path d="M16,13 L20.5,14 L16,14.4 Z" fill="#f97316"/><path d="M10.8,17 Q16,19.6 21.2,17 L21.2,18.9 Q16,21.4 10.8,18.9 Z" fill="#22c55e"/><rect x="18.4" y="18.2" width="2" height="5" fill="#22c55e"/><circle cx="16" cy="22.2" r="0.8" fill="#111"/><circle cx="16" cy="25.4" r="0.8" fill="#111"/></svg>`,
  black_cat: `<svg viewBox="0 0 32 32"><path d="M8,12 L6,4 L12,9 Z" fill="#1e1b2e" stroke="#a855f7" stroke-width="0.8"/><path d="M24,12 L26,4 L20,9 Z" fill="#1e1b2e" stroke="#a855f7" stroke-width="0.8"/><path d="M26,24 Q31,22 29,16" fill="none" stroke="#1e1b2e" stroke-width="2.6"/><ellipse cx="16" cy="25" rx="10" ry="5" fill="#1e1b2e" stroke="#a855f7" stroke-width="0.8"/><ellipse cx="16" cy="15" rx="9" ry="7.5" fill="#1e1b2e" stroke="#a855f7" stroke-width="0.8"/><ellipse cx="12.5" cy="14" rx="1.6" ry="2" fill="#4ade80"/><ellipse cx="19.5" cy="14" rx="1.6" ry="2" fill="#4ade80"/><circle cx="12.5" cy="14" r="0.6" fill="#0f172a"/><circle cx="19.5" cy="14" r="0.6" fill="#0f172a"/><path d="M15,18 L16,19 L17,18 Z" fill="#f472b6"/></svg>`,
  poutine: `<svg viewBox="0 0 16 16"><g fill="#fbbf24"><rect x="4.4" y="2.4" width="1.3" height="5" rx="0.4"/><rect x="7.3" y="1.6" width="1.3" height="5.5" rx="0.4"/><rect x="10" y="2.6" width="1.3" height="4.8" rx="0.4"/></g><path d="M2.5,7 L13.5,7 L12.5,14 Q8,15.5 3.5,14 Z" fill="#b91c1c"/><path d="M3,7 Q8,9.4 13,7 L13,8.4 Q8,10.6 3,8.4 Z" fill="#92400e"/><circle cx="6" cy="8" r="0.9" fill="#fefce8"/><circle cx="9.6" cy="8.3" r="0.8" fill="#fefce8"/><circle cx="7.8" cy="7.3" r="0.7" fill="#fef3c7"/></svg>`,

  
  rat_tail: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1418" d="M11 2h1v1H11zM10 3h1v1H10zM12 3h1v1H12zM10 4h1v1H10zM12 4h1v1H12zM10 5h1v1H10zM13 5h1v1H13zM10 6h1v1H10zM12 6h1v1H12zM5 7h2v1H5zM10 7h1v1H10zM12 7h1v1H12zM3 8h2v1H3zM7 8h3v1H7zM12 8h1v1H12zM2 9h1v1H2zM11 9h1v1H11zM1 10h1v1H1zM10 10h1v1H10zM1 11h1v1H1zM5 11h5v1H5zM1 12h1v1H1zM4 12h1v1H4zM2 13h2v1H2z"/><path fill="#b06474" d="M11 3h1v1H11zM12 5h1v1H12zM11 8h1v1H11zM4 10h4v1H4zM9 10h1v1H9zM3 12h1v1H3z"/><path fill="#f2aab8" d="M11 4h1v1H11zM11 5h1v1H11zM11 6h1v1H11zM5 8h2v1H5zM10 8h1v1H10zM3 9h2v1H3zM8 9h2v1H8zM2 10h1v1H2zM2 11h1v1H2z"/><path fill="#d88494" d="M11 7h1v1H11zM5 9h1v1H5zM7 9h1v1H7zM10 9h1v1H10zM3 10h1v1H3zM3 11h1v1H3zM2 12h1v1H2z"/><path fill="#ffd6dc" d="M6 9h1v1H6zM8 10h1v1H8zM4 11h1v1H4z"/></svg>`,
  cloth: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#26221c" d="M2 3h12v1H2zM1 4h1v1H1zM14 4h1v1H14zM1 5h1v1H1zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM1 12h1v1H1zM14 12h1v1H14zM2 13h12v1H2z"/><path fill="#ffffff" d="M2 4h12v1H2zM2 5h12v1H2zM2 6h1v1H2zM6 6h8v1H6z"/><path fill="#b8b0a2" d="M3 6h3v1H3zM3 9h3v1H3zM3 12h3v1H3z"/><path fill="#f2eee6" d="M2 7h12v1H2zM2 8h12v1H2zM2 9h1v1H2zM6 9h8v1H6z"/><path fill="#dcd6ca" d="M2 10h12v1H2zM2 11h12v1H2zM2 12h1v1H2zM6 12h8v1H6z"/></svg>`,
  wolf_pelt: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#14161a" d="M3 2h1v1H3zM5 2h1v1H5zM9 2h1v1H9zM12 2h2v1H12zM2 3h1v1H2zM4 3h1v1H4zM6 3h3v1H6zM10 3h2v1H10zM14 3h1v1H14zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM13 6h1v1H13zM2 7h1v1H2zM14 7h1v1H14zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM14 11h1v1H14zM2 12h1v1H2zM5 12h3v1H5zM9 12h2v1H9zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM8 13h1v1H8zM10 13h1v1H10zM12 13h1v1H12zM3 14h1v1H3zM11 14h1v1H11z"/><path fill="#e2e6ec" d="M3 3h1v1H3zM3 4h4v1H3zM3 5h2v1H3zM3 6h1v1H3z"/><path fill="#8a929e" d="M5 3h1v1H5zM9 3h1v1H9zM13 3h1v1H13zM12 4h1v1H12zM11 5h2v1H11zM2 6h1v1H2zM9 6h4v1H9zM9 7h1v1H9zM11 7h3v1H11zM6 8h1v1H6zM9 8h2v1H9zM4 9h3v1H4zM2 10h4v1H2zM3 11h3v1H3zM13 11h1v1H13zM3 12h1v1H3zM8 12h1v1H8zM3 13h1v1H3zM11 13h1v1H11z"/><path fill="#b4bac4" d="M12 3h1v1H12zM9 4h3v1H9zM5 5h2v1H5zM9 5h2v1H9zM4 6h3v1H4zM3 7h4v1H3zM10 7h1v1H10zM3 8h3v1H3zM3 9h1v1H3zM6 10h1v1H6zM11 10h1v1H11z"/><path fill="#626a76" d="M7 4h2v1H7zM7 5h2v1H7zM7 6h2v1H7zM7 7h2v1H7zM7 8h2v1H7zM11 8h2v1H11zM7 9h6v1H7zM7 10h4v1H7zM6 11h5v1H6zM4 12h1v1H4z"/><path fill="#464c56" d="M12 10h1v1H12zM11 11h2v1H11zM11 12h2v1H11z"/></svg>`,
  troll_hide: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#141a10" d="M3 2h1v1H3zM12 2h1v1H12zM2 3h1v1H2zM4 3h8v1H4zM13 3h1v1H13zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM5 12h6v1H5zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11z"/><path fill="#a4ac8c" d="M3 3h1v1H3zM3 4h4v1H3zM3 5h2v1H3zM3 6h1v1H3z"/><path fill="#86907a" d="M12 3h1v1H12zM7 4h5v1H7zM5 5h5v1H5zM4 6h1v1H4zM7 6h2v1H7zM3 7h4v1H3zM3 8h3v1H3zM3 9h1v1H3z"/><path fill="#6a7460" d="M12 4h1v1H12zM11 5h2v1H11zM9 6h4v1H9zM7 7h2v1H7zM10 7h3v1H10zM6 8h4v1H6zM4 9h5v1H4zM3 10h4v1H3zM3 11h3v1H3zM3 12h1v1H3z"/><path fill="#c4c8a8" d="M10 5h1v1H10zM5 6h1v1H5zM9 7h1v1H9zM7 10h1v1H7zM11 10h1v1H11z"/><path fill="#4e584a" d="M6 6h1v1H6zM10 8h3v1H10zM9 9h4v1H9zM8 10h3v1H8zM6 11h5v1H6zM4 12h1v1H4z"/></svg>`,
  chocolate_chunks: `<svg viewBox="0 0 16 16"><rect x="3" y="4" width="4" height="4" rx="0.5" fill="#5c3317"/><rect x="9" y="4" width="4" height="4" rx="0.5" fill="#5c3317"/><rect x="3" y="10" width="4" height="4" rx="0.5" fill="#5c3317"/><rect x="9" y="10" width="4" height="4" rx="0.5" fill="#5c3317"/><rect x="3.5" y="4.5" width="3" height="1" fill="#8b5a2b" opacity="0.5"/><rect x="9.5" y="4.5" width="3" height="1" fill="#8b5a2b" opacity="0.5"/><rect x="3.5" y="10.5" width="3" height="1" fill="#8b5a2b" opacity="0.5"/><rect x="9.5" y="10.5" width="3" height="1" fill="#8b5a2b" opacity="0.5"/></svg>`,
  chocolate_bar: `<svg viewBox="0 0 16 16"><rect x="2" y="4" width="12" height="8" rx="1" fill="#5c3317"/><line x1="6" y1="4" x2="6" y2="12" stroke="#3d2010" stroke-width="0.8"/><line x1="10" y1="4" x2="10" y2="12" stroke="#3d2010" stroke-width="0.8"/><line x1="2" y1="8" x2="14" y2="8" stroke="#3d2010" stroke-width="0.8"/><rect x="2.5" y="4.5" width="11" height="1.5" fill="#8b5a2b" opacity="0.3"/></svg>`,
  heart_slime_jelly: `<svg viewBox="0 0 16 16"><path d="M8,13 Q3,9 3,6 Q3,3 6,3 Q7.5,3 8,4.5 Q8.5,3 10,3 Q13,3 13,6 Q13,9 8,13Z" fill="#ff6b8a" opacity="0.9"/><path d="M8,11 Q5,8 5,6.5 Q5,5 6.5,5 Q7.2,5 8,6 Q8.8,5 9.5,5 Q11,5 11,6.5 Q11,8 8,11Z" fill="#ff9eb5" opacity="0.7"/><circle cx="6.5" cy="5.5" r="0.6" fill="#fff" opacity="0.6"/></svg>`,
  ancient_bone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#26200e" d="M10 0h1v1H10zM9 1h1v1H9zM11 1h2v1H11zM8 2h1v1H8zM13 2h1v1H13zM8 3h1v1H8zM14 3h1v1H14zM8 4h1v1H8zM14 4h1v1H14zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM14 6h1v1H14zM5 7h1v1H5zM11 7h3v1H11zM2 8h3v1H2zM10 8h1v1H10zM1 9h1v1H1zM9 9h1v1H9zM0 10h1v1H0zM8 10h1v1H8zM1 11h1v1H1zM7 11h1v1H7zM1 12h1v1H1zM7 12h1v1H7zM2 13h1v1H2zM7 13h1v1H7zM3 14h4v1H3z"/><path fill="#f0e2b0" d="M10 1h1v1H10zM9 2h1v1H9zM12 3h1v1H12zM11 4h1v1H11zM2 9h1v1H2zM1 10h1v1H1zM4 11h1v1H4zM3 12h1v1H3z"/><path fill="#dccb90" d="M10 2h3v1H10zM9 3h2v1H9zM9 4h1v1H9zM12 4h2v1H12zM8 5h1v1H8zM11 5h2v1H11zM7 6h2v1H7zM11 6h1v1H11zM6 7h1v1H6zM5 8h2v1H5zM3 9h3v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM2 12h1v1H2zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#bfae72" d="M11 3h1v1H11zM10 4h1v1H10zM10 5h1v1H10zM13 5h1v1H13zM9 6h1v1H9zM12 6h1v1H12zM8 7h1v1H8zM4 10h2v1H4zM3 11h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#9a8a52" d="M13 3h1v1H13zM13 6h1v1H13zM9 7h2v1H9zM8 8h2v1H8zM7 9h2v1H7zM6 10h2v1H6zM3 13h1v1H3zM6 13h1v1H6z"/><path fill="#6a5a30" d="M9 5h1v1H9zM10 6h1v1H10zM7 7h1v1H7zM7 8h1v1H7zM6 9h1v1H6z"/></svg>`,
  bowstring: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a2014" d="M5 4h6v1H5zM4 5h1v1H4zM11 5h1v1H11zM3 6h1v1H3zM6 6h4v1H6zM12 6h1v1H12zM3 7h1v1H3zM5 7h1v1H5zM10 7h1v1H10zM12 7h2v1H12zM3 8h1v1H3zM5 8h1v1H5zM10 8h1v1H10zM12 8h1v1H12zM14 8h1v1H14zM3 9h1v1H3zM5 9h1v1H5zM7 9h1v1H7zM12 9h1v1H12zM14 9h1v1H14zM3 10h1v1H3zM11 10h1v1H11zM14 10h1v1H14zM4 11h1v1H4zM7 11h4v1H7zM14 11h1v1H14zM5 12h1v1H5zM12 12h2v1H12zM15 12h1v1H15zM6 13h6v1H6zM13 13h1v1H13zM15 13h1v1H15zM14 14h1v1H14z"/><path fill="#efdcb4" d="M5 5h6v1H5zM4 6h2v1H4zM10 6h2v1H10zM4 7h1v1H4zM6 7h4v1H6zM11 7h1v1H11zM4 8h1v1H4zM6 8h1v1H6z"/><path fill="#fff4dc" d="M7 8h2v1H7zM8 9h2v1H8z"/><path fill="#d4bc8a" d="M9 8h1v1H9zM11 8h1v1H11zM4 9h1v1H4zM6 9h1v1H6zM10 9h2v1H10zM4 10h7v1H4zM12 10h1v1H12zM5 11h2v1H5zM11 11h2v1H11zM6 12h6v1H6z"/><path fill="#a8905e" d="M13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM13 11h1v1H13zM14 12h1v1H14zM14 13h1v1H14z"/></svg>`,

  arrow: `<svg viewBox="0 0 16 16"><rect x="2" y="7" width="10" height="2" fill="#8B4513"/><polygon points="12,5 12,11 15,8" fill="#A0A0A0"/><path d="M2,6 L1,8 L2,10" stroke="#654321" fill="none"/></svg>`,
  potion: `<svg viewBox="0 0 16 16"><rect x="6" y="1" width="4" height="2" fill="#5A2D5A"/><path d="M6,3 L5,5 L5,12 Q8,14 11,12 L11,5 L10,3 Z" fill="#3A1E3A" stroke="#8C7C8C" stroke-width="0.7" stroke-linejoin="round"/><path d="M6,5 L6,11 Q8,12.5 10,11 L10,5 Z" fill="#A93FA5"/><rect x="6.35" y="5.6" width="0.5" height="4.4" fill="#FFFFFF" opacity="0.22"/><circle cx="7.1" cy="7.6" r="0.42" fill="#FFF" opacity="0.7"/><circle cx="9" cy="9.1" r="0.32" fill="#FFF" opacity="0.7"/></svg>`,
  player: `<svg viewBox="0 0 16 16"><circle cx="8" cy="5" r="3" fill="#D2B48C"/><rect x="5" y="8" width="6" height="6" fill="#4682B4"/><rect x="4" y="9" width="2" height="4" fill="#D2B48C"/><rect x="10" y="9" width="2" height="4" fill="#D2B48C"/></svg>`,

  frozen_pelt: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0e2230" d="M3 2h1v1H3zM5 2h1v1H5zM9 2h1v1H9zM12 2h2v1H12zM2 3h1v1H2zM4 3h1v1H4zM6 3h3v1H6zM10 3h2v1H10zM14 3h1v1H14zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM13 6h1v1H13zM2 7h1v1H2zM14 7h1v1H14zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM14 11h1v1H14zM2 12h1v1H2zM5 12h3v1H5zM9 12h2v1H9zM13 12h1v1H13zM2 13h1v1H2zM4 13h1v1H4zM8 13h1v1H8zM10 13h1v1H10zM12 13h1v1H12zM3 14h1v1H3zM11 14h1v1H11z"/><path fill="#ffffff" d="M3 3h1v1H3zM3 4h4v1H3zM3 5h2v1H3zM3 6h1v1H3zM5 6h1v1H5zM10 7h1v1H10zM6 10h1v1H6z"/><path fill="#c2e0ee" d="M5 3h1v1H5zM9 3h1v1H9zM13 3h1v1H13zM7 4h2v1H7zM12 4h1v1H12zM7 5h2v1H7zM11 5h2v1H11zM2 6h1v1H2zM7 6h6v1H7zM7 7h3v1H7zM11 7h3v1H11zM6 8h5v1H6zM4 9h5v1H4zM2 10h4v1H2zM7 10h2v1H7zM3 11h3v1H3zM7 11h2v1H7zM13 11h1v1H13zM3 12h1v1H3zM8 12h1v1H8zM3 13h1v1H3zM11 13h1v1H11z"/><path fill="#e6f4fc" d="M12 3h1v1H12zM9 4h3v1H9zM5 5h2v1H5zM9 5h2v1H9zM4 6h1v1H4zM6 6h1v1H6zM3 7h4v1H3zM3 8h1v1H3zM5 8h1v1H5zM3 9h1v1H3z"/><path fill="#a5f3fc" d="M4 8h1v1H4zM11 10h1v1H11z"/><path fill="#94c4dc" d="M11 8h2v1H11zM9 9h4v1H9zM9 10h2v1H9zM6 11h1v1H6zM9 11h2v1H9zM4 12h1v1H4z"/><path fill="#6aa4c4" d="M12 10h1v1H12zM11 11h2v1H11zM11 12h2v1H11z"/></svg>`,
  frost_bone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0e2230" d="M9 1h3v1H9zM8 2h1v1H8zM12 2h1v1H12zM8 3h1v1H8zM13 3h1v1H13zM8 4h1v1H8zM14 4h1v1H14zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM13 6h1v1H13zM5 7h1v1H5zM10 7h3v1H10zM2 8h3v1H2zM9 8h1v1H9zM1 9h1v1H1zM8 9h1v1H8zM1 10h1v1H1zM7 10h1v1H7zM1 11h1v1H1zM7 11h1v1H7zM2 12h1v1H2zM7 12h1v1H7zM3 13h1v1H3zM6 13h1v1H6zM4 14h2v1H4z"/><path fill="#ffffff" d="M9 2h2v1H9zM9 3h1v1H9zM11 4h1v1H11zM10 5h1v1H10zM2 9h1v1H2zM5 10h1v1H5zM4 11h1v1H4z"/><path fill="#e6f6fc" d="M11 2h1v1H11zM10 3h1v1H10zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM11 5h2v1H11zM7 6h2v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h2v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#bfe2f0" d="M11 3h2v1H11zM10 4h1v1H10zM13 5h1v1H13zM12 6h1v1H12zM5 9h2v1H5zM4 10h1v1H4zM3 11h1v1H3zM3 12h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#a5f3fc" d="M9 6h1v1H9zM7 8h1v1H7zM6 10h1v1H6z"/><path fill="#8cc4dc" d="M10 6h1v1H10zM9 7h1v1H9zM8 8h1v1H8zM7 9h1v1H7z"/><path fill="#ffffff" d="M8 7h1v1H8z"/></svg>`,
  giant_frost_bone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0e2230" d="M9 0h4v1H9zM8 1h1v1H8zM13 1h1v1H13zM7 2h1v1H7zM14 2h1v1H14zM8 3h1v1H8zM14 3h1v1H14zM8 4h1v1H8zM15 4h1v1H15zM7 5h1v1H7zM15 5h1v1H15zM6 6h1v1H6zM15 6h1v1H15zM2 7h2v1H2zM5 7h1v1H5zM11 7h4v1H11zM1 8h1v1H1zM4 8h1v1H4zM10 8h1v1H10zM0 9h1v1H0zM9 9h1v1H9zM0 10h1v1H0zM8 10h1v1H8zM0 11h1v1H0zM7 11h1v1H7zM0 12h1v1H0zM7 12h1v1H7zM1 13h1v1H1zM7 13h1v1H7zM2 14h2v1H2zM7 14h1v1H7zM4 15h3v1H4z"/><path fill="#ffffff" d="M9 1h2v1H9zM8 2h2v1H8zM12 3h1v1H12zM11 4h1v1H11zM2 8h2v1H2zM1 9h2v1H1zM1 10h1v1H1zM3 11h2v1H3zM3 12h1v1H3z"/><path fill="#e6f6fc" d="M11 1h2v1H11zM10 2h2v1H10zM9 3h2v1H9zM13 3h1v1H13zM9 4h1v1H9zM12 4h3v1H12zM8 5h1v1H8zM11 5h3v1H11zM7 6h1v1H7zM11 6h2v1H11zM6 7h1v1H6zM5 8h1v1H5zM3 9h2v1H3zM2 10h2v1H2zM1 11h2v1H1zM5 11h2v1H5zM1 12h1v1H1zM4 12h2v1H4zM3 13h2v1H3z"/><path fill="#bfe2f0" d="M12 2h2v1H12zM11 3h1v1H11zM10 4h1v1H10zM9 5h1v1H9zM14 5h1v1H14zM8 6h1v1H8zM13 6h1v1H13zM7 7h2v1H7zM6 8h1v1H6zM5 9h1v1H5zM4 10h2v1H4zM2 12h1v1H2zM6 12h1v1H6zM2 13h1v1H2zM5 13h2v1H5zM4 14h2v1H4z"/><path fill="#a5f3fc" d="M10 5h1v1H10zM9 6h1v1H9zM7 8h2v1H7zM6 9h1v1H6z"/><path fill="#8cc4dc" d="M10 6h1v1H10zM14 6h1v1H14zM9 7h2v1H9zM9 8h1v1H9zM7 9h2v1H7zM6 10h2v1H6zM6 14h1v1H6z"/></svg>`,
  glacial_ore: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0d151c" d="M7 2h1v1H7zM6 3h1v1H6zM8 3h1v1H8zM13 3h1v1H13zM6 4h1v1H6zM9 4h1v1H9zM12 4h1v1H12zM14 4h1v1H14zM2 5h1v1H2zM6 5h1v1H6zM10 5h1v1H10zM12 5h1v1H12zM15 5h1v1H15zM1 6h1v1H1zM3 6h4v1H3zM10 6h3v1H10zM15 6h1v1H15zM1 7h1v1H1zM4 7h3v1H4zM10 7h5v1H10zM1 8h1v1H1zM4 8h1v1H4zM6 8h1v1H6zM10 8h1v1H10zM13 8h2v1H13zM1 9h3v1H1zM7 9h3v1H7zM14 9h1v1H14zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h2v1H2zM12 13h2v1H12zM4 14h8v1H4z"/><path fill="#ecfdff" d="M7 3h1v1H7zM7 4h1v1H7zM13 4h1v1H13zM2 6h1v1H2zM2 7h1v1H2z"/><path fill="#a5e8f8" d="M8 4h1v1H8zM7 5h1v1H7zM13 5h1v1H13zM7 6h1v1H7zM13 6h1v1H13zM3 7h1v1H3zM7 7h1v1H7zM2 8h1v1H2z"/><path fill="#5fc3e4" d="M8 5h1v1H8zM8 6h1v1H8zM8 7h1v1H8z"/><path fill="#2a86b0" d="M9 5h1v1H9zM14 5h1v1H14zM9 6h1v1H9zM14 6h1v1H14zM9 7h1v1H9zM3 8h1v1H3zM7 8h2v1H7z"/><path fill="#4c6a7a" d="M5 8h1v1H5zM4 9h2v1H4zM1 10h2v1H1zM2 11h1v1H2z"/><path fill="#0f4560" d="M9 8h1v1H9z"/><path fill="#37505f" d="M11 8h2v1H11zM6 9h1v1H6zM10 9h1v1H10zM3 10h1v1H3zM5 10h3v1H5zM1 11h1v1H1zM3 11h3v1H3zM2 12h2v1H2z"/><path fill="#283b4b" d="M11 9h1v1H11zM13 9h1v1H13zM8 10h6v1H8zM6 11h6v1H6zM4 12h6v1H4zM4 13h4v1H4z"/><path fill="#e3f1f8" d="M12 9h1v1H12zM4 10h1v1H4zM10 12h1v1H10z"/><path fill="#1c2b38" d="M14 10h1v1H14zM12 11h3v1H12zM11 12h3v1H11zM8 13h4v1H8z"/></svg>`,
  abyssalite_ore: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#07060f" d="M8 1h1v1H8zM7 2h1v1H7zM9 2h1v1H9zM2 3h1v1H2zM7 3h1v1H7zM10 3h1v1H10zM1 4h1v1H1zM3 4h1v1H3zM7 4h1v1H7zM11 4h1v1H11zM14 4h1v1H14zM1 5h1v1H1zM4 5h1v1H4zM7 5h1v1H7zM11 5h1v1H11zM13 5h1v1H13zM15 5h1v1H15zM1 6h1v1H1zM4 6h5v1H4zM11 6h1v1H11zM13 6h1v1H13zM15 6h1v1H15zM1 7h2v1H1zM4 7h2v1H4zM7 7h1v1H7zM11 7h3v1H11zM15 7h1v1H15zM1 8h1v1H1zM3 8h1v1H3zM7 8h1v1H7zM11 8h1v1H11zM13 8h2v1H13zM1 9h1v1H1zM8 9h3v1H8zM14 9h1v1H14zM0 10h1v1H0zM15 10h1v1H15zM0 11h1v1H0zM15 11h1v1H15zM1 12h1v1H1zM14 12h1v1H14zM2 13h2v1H2zM12 13h2v1H12zM4 14h8v1H4z"/><path fill="#e3d5ff" d="M8 2h1v1H8zM2 4h1v1H2zM14 5h1v1H14z"/><path fill="#a77bff" d="M8 3h1v1H8zM8 4h1v1H8zM2 5h1v1H2zM8 5h1v1H8zM2 6h1v1H2zM14 6h1v1H14z"/><path fill="#7a3ff0" d="M9 3h1v1H9zM9 4h1v1H9zM3 5h1v1H3zM9 5h1v1H9zM9 6h1v1H9zM8 7h1v1H8z"/><path fill="#4b1d9e" d="M10 4h1v1H10zM10 5h1v1H10zM3 6h1v1H3zM10 6h1v1H10zM3 7h1v1H3zM9 7h1v1H9zM14 7h1v1H14zM8 8h1v1H8z"/><path fill="#454566" d="M6 7h1v1H6zM4 8h3v1H4zM2 9h4v1H2zM1 10h2v1H1zM2 11h1v1H2z"/><path fill="#2a0d5c" d="M10 7h1v1H10zM9 8h2v1H9z"/><path fill="#5c5c82" d="M2 8h1v1H2z"/><path fill="#32314d" d="M12 8h1v1H12zM6 9h2v1H6zM3 10h5v1H3zM1 11h1v1H1zM3 11h3v1H3zM2 12h2v1H2z"/><path fill="#24233a" d="M11 9h3v1H11zM8 10h6v1H8zM6 11h6v1H6zM4 12h6v1H4zM4 13h4v1H4z"/><path fill="#181729" d="M14 10h1v1H14zM12 11h3v1H12zM10 12h4v1H10zM8 13h4v1H8z"/></svg>`,
  glacial_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a2030" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#bceefa" d="M5 6h2v1H5zM8 6h1v1H8zM10 6h1v1H10zM12 6h1v1H12zM6 7h2v1H6zM9 7h1v1H9zM11 7h2v1H11z"/><path fill="#ffffff" d="M7 6h1v1H7zM9 6h1v1H9zM11 6h1v1H11zM13 6h1v1H13zM4 7h2v1H4zM8 7h1v1H8zM10 7h1v1H10z"/><path fill="#3492bc" d="M13 7h1v1H13zM3 11h9v1H3z"/><path fill="#8cd8f0" d="M3 8h9v1H3z"/><path fill="#1a6488" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#5ab8dc" d="M3 9h9v1H3zM3 10h9v1H3z"/></svg>`,
  abyssalite_bar: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a0420" d="M5 5h9v1H5zM4 6h1v1H4zM14 6h1v1H14zM3 7h1v1H3zM14 7h1v1H14zM2 8h1v1H2zM14 8h1v1H14zM2 9h1v1H2zM14 9h1v1H14zM2 10h1v1H2zM14 10h1v1H14zM2 11h1v1H2zM13 11h1v1H13zM3 12h10v1H3z"/><path fill="#bca4ff" d="M5 6h9v1H5zM6 7h7v1H6z"/><path fill="#f2ecff" d="M4 7h2v1H4zM8 9h1v1H8zM5 10h1v1H5z"/><path fill="#4c27b8" d="M13 7h1v1H13zM3 11h9v1H3z"/><path fill="#9a74ff" d="M3 8h9v1H3z"/><path fill="#30137a" d="M12 8h2v1H12zM12 9h2v1H12zM12 10h2v1H12zM12 11h1v1H12z"/><path fill="#6c44e8" d="M3 9h5v1H3zM9 9h3v1H9zM3 10h2v1H3zM6 10h6v1H6z"/></svg>`,
  frozen_core: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081a2a" d="M7 1h2v1H7zM5 2h2v1H5zM9 2h2v1H9zM4 3h1v1H4zM11 3h1v1H11zM3 4h1v1H3zM12 4h1v1H12zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h2v1H5zM9 13h2v1H9zM7 14h2v1H7z"/><path fill="#b8dcfa" d="M7 2h2v1H7zM5 3h4v1H5zM4 4h4v1H4zM3 5h3v1H3zM3 6h1v1H3zM2 7h1v1H2z"/><path fill="#7ab8e8" d="M9 3h2v1H9zM8 4h4v1H8zM6 5h2v1H6zM9 5h2v1H9zM4 6h2v1H4zM7 6h1v1H7zM3 7h5v1H3zM2 8h3v1H2zM3 9h1v1H3z"/><path fill="#ffffff" d="M8 5h1v1H8zM6 6h1v1H6zM8 6h1v1H8zM10 6h1v1H10zM8 7h1v1H8zM5 8h7v1H5zM8 9h1v1H8zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10zM8 11h1v1H8z"/><path fill="#4a92c8" d="M11 5h2v1H11zM9 6h1v1H9zM11 6h2v1H11zM9 7h4v1H9zM4 9h4v1H4zM3 10h3v1H3zM7 10h1v1H7zM4 11h2v1H4z"/><path fill="#2a6a9e" d="M13 7h1v1H13zM12 8h2v1H12zM9 9h4v1H9zM9 10h1v1H9zM11 10h1v1H11zM6 11h2v1H6zM9 11h1v1H9zM5 12h4v1H5z"/><path fill="#1a4a72" d="M12 10h1v1H12zM10 11h2v1H10zM9 12h2v1H9zM7 13h2v1H7z"/></svg>`,
  glacial_core: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081a26" d="M7 1h2v1H7zM5 2h2v1H5zM9 2h2v1H9zM4 3h1v1H4zM11 3h1v1H11zM3 4h1v1H3zM12 4h1v1H12zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM3 11h1v1H3zM12 11h1v1H12zM4 12h1v1H4zM11 12h1v1H11zM5 13h2v1H5zM9 13h2v1H9zM7 14h2v1H7z"/><path fill="#ecfdff" d="M7 2h2v1H7zM5 3h4v1H5zM4 4h4v1H4zM3 5h3v1H3zM8 5h1v1H8zM3 6h1v1H3zM8 6h1v1H8zM2 7h1v1H2zM8 7h2v1H8zM8 8h1v1H8zM8 9h1v1H8zM8 10h1v1H8z"/><path fill="#a5e8f8" d="M9 3h2v1H9zM8 4h4v1H8zM6 5h1v1H6zM9 5h2v1H9zM4 6h3v1H4zM3 7h3v1H3zM2 8h4v1H2zM3 9h1v1H3z"/><path fill="#ffffff" d="M7 5h1v1H7zM7 6h1v1H7zM6 7h2v1H6zM7 8h1v1H7zM7 9h1v1H7zM7 10h1v1H7z"/><path fill="#5fc3e4" d="M11 5h2v1H11zM9 6h4v1H9zM10 7h3v1H10zM6 8h1v1H6zM9 8h2v1H9zM4 9h3v1H4zM3 10h4v1H3zM4 11h2v1H4z"/><path fill="#2a86b0" d="M13 7h1v1H13zM11 8h3v1H11zM9 9h4v1H9zM9 10h3v1H9zM6 11h4v1H6zM5 12h4v1H5z"/><path fill="#0f4560" d="M12 10h1v1H12zM10 11h2v1H10zM9 12h2v1H9zM7 13h2v1H7z"/></svg>`,
  frozen_essence: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0a1e2e" d="M7 1h2v1H7zM6 2h1v1H6zM9 2h1v1H9zM5 3h1v1H5zM10 3h1v1H10zM5 4h1v1H5zM10 4h1v1H10zM4 5h1v1H4zM11 5h1v1H11zM3 6h1v1H3zM12 6h1v1H12zM3 7h1v1H3zM12 7h1v1H12zM3 8h1v1H3zM12 8h1v1H12zM3 9h1v1H3zM12 9h1v1H12zM3 10h1v1H3zM12 10h1v1H12zM4 11h1v1H4zM11 11h1v1H11zM5 12h1v1H5zM10 12h1v1H10zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#e6f6ff" d="M7 2h2v1H7zM6 3h3v1H6zM6 4h1v1H6zM5 5h1v1H5zM4 6h1v1H4z"/><path fill="#b8dcf6" d="M9 3h1v1H9zM7 4h3v1H7zM6 5h4v1H6zM5 6h3v1H5zM4 7h2v1H4zM7 7h1v1H7zM4 8h2v1H4zM4 9h1v1H4z"/><path fill="#8ac0e6" d="M10 5h1v1H10zM9 6h3v1H9zM9 7h3v1H9zM6 8h1v1H6zM10 8h1v1H10zM5 9h3v1H5zM4 10h4v1H4zM5 11h1v1H5z"/><path fill="#ffffff" d="M8 6h1v1H8zM6 7h1v1H6zM8 7h1v1H8zM7 8h3v1H7zM8 9h1v1H8zM10 9h1v1H10zM8 10h1v1H8z"/><path fill="#5a9ac8" d="M11 8h1v1H11zM9 9h1v1H9zM11 9h1v1H11zM9 10h3v1H9zM6 11h4v1H6zM6 12h3v1H6zM6 13h2v1H6z"/><path fill="#3a7aa8" d="M10 11h1v1H10zM9 12h1v1H9zM8 13h2v1H8z"/></svg>`,
  glacial_crystal: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081a26" d="M6 1h2v1H6zM5 2h1v1H5zM8 2h1v1H8zM4 3h1v1H4zM9 3h1v1H9zM4 4h1v1H4zM10 4h2v1H10zM4 5h1v1H4zM10 5h1v1H10zM12 5h1v1H12zM4 6h1v1H4zM13 6h1v1H13zM3 7h2v1H3zM14 7h1v1H14zM2 8h1v1H2zM4 8h1v1H4zM14 8h1v1H14zM1 9h1v1H1zM9 9h1v1H9zM14 9h1v1H14zM1 10h1v1H1zM9 10h1v1H9zM14 10h1v1H14zM1 11h1v1H1zM9 11h1v1H9zM13 11h1v1H13zM1 12h1v1H1zM9 12h1v1H9zM13 12h1v1H13zM1 13h1v1H1zM9 13h1v1H9zM13 13h1v1H13zM2 14h7v1H2zM10 14h3v1H10z"/><path fill="#ecfdff" d="M6 2h1v1H6zM5 3h2v1H5zM5 4h1v1H5zM5 5h1v1H5zM5 6h1v1H5zM5 7h2v1H5zM5 8h2v1H5zM5 9h2v1H5zM5 10h2v1H5zM5 11h2v1H5zM5 12h2v1H5zM5 13h2v1H5z"/><path fill="#a5e8f8" d="M7 2h1v1H7zM7 3h2v1H7zM7 4h3v1H7zM7 5h3v1H7zM11 5h1v1H11zM7 6h5v1H7zM7 7h5v1H7zM7 8h5v1H7zM2 9h1v1H2zM7 9h2v1H7zM10 9h2v1H10zM2 10h1v1H2zM7 10h2v1H7zM10 10h2v1H10zM2 11h1v1H2zM7 11h2v1H7zM10 11h2v1H10zM2 12h1v1H2zM7 12h2v1H7zM10 12h2v1H10zM2 13h1v1H2zM7 13h2v1H7zM10 13h2v1H10z"/><path fill="#ffffff" d="M6 4h1v1H6zM6 5h1v1H6zM6 6h1v1H6z"/><path fill="#5fc3e4" d="M12 6h1v1H12zM12 7h2v1H12zM3 8h1v1H3zM12 8h2v1H12zM3 9h2v1H3zM12 9h2v1H12zM3 10h2v1H3zM12 10h2v1H12zM3 11h2v1H3zM12 11h1v1H12zM3 12h2v1H3zM12 12h1v1H12zM3 13h2v1H3zM12 13h1v1H12z"/></svg>`,
  frost_dragonhide: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0c2030" d="M3 2h1v1H3zM12 2h1v1H12zM2 3h1v1H2zM4 3h8v1H4zM13 3h1v1H13zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM2 12h1v1H2zM5 12h6v1H5zM13 12h1v1H13zM3 13h2v1H3zM11 13h2v1H11z"/><path fill="#3a84aa" d="M3 3h1v1H3zM12 3h1v1H12zM5 4h1v1H5zM8 4h1v1H8zM11 4h1v1H11zM4 5h1v1H4zM7 5h1v1H7zM10 5h1v1H10zM3 6h1v1H3zM6 6h1v1H6zM9 6h1v1H9zM12 6h1v1H12zM5 7h1v1H5zM8 7h1v1H8zM11 7h1v1H11zM4 8h1v1H4zM7 8h1v1H7zM10 8h1v1H10zM3 9h1v1H3zM6 9h1v1H6zM9 9h1v1H9zM12 9h1v1H12zM5 10h1v1H5zM8 10h1v1H8zM11 10h2v1H11zM4 11h1v1H4zM7 11h1v1H7zM10 11h3v1H10zM3 12h1v1H3zM11 12h2v1H11z"/><path fill="#ecfaff" d="M3 4h2v1H3zM6 4h1v1H6zM3 5h1v1H3z"/><path fill="#bfe6f6" d="M7 4h1v1H7zM9 4h2v1H9zM5 5h2v1H5zM8 5h2v1H8zM4 6h2v1H4zM7 6h2v1H7zM3 7h2v1H3zM6 7h1v1H6zM3 8h1v1H3zM5 8h1v1H5z"/><path fill="#8ccae6" d="M12 4h1v1H12zM11 5h2v1H11zM10 6h2v1H10zM7 7h1v1H7zM9 7h2v1H9zM12 7h1v1H12zM6 8h1v1H6zM8 8h2v1H8zM4 9h2v1H4zM7 9h2v1H7zM3 10h2v1H3zM6 10h2v1H6zM3 11h1v1H3zM5 11h1v1H5z"/><path fill="#5ea8cc" d="M11 8h2v1H11zM10 9h2v1H10zM9 10h2v1H9zM6 11h1v1H6zM8 11h2v1H8zM4 12h1v1H4z"/></svg>`,
  frost_dragon_bones: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0e2230" d="M10 0h1v1H10zM9 1h1v1H9zM11 1h2v1H11zM8 2h1v1H8zM13 2h1v1H13zM5 3h1v1H5zM8 3h1v1H8zM14 3h1v1H14zM4 4h1v1H4zM6 4h1v1H6zM8 4h1v1H8zM14 4h1v1H14zM5 5h1v1H5zM7 5h1v1H7zM14 5h1v1H14zM5 6h1v1H5zM14 6h1v1H14zM5 7h1v1H5zM11 7h3v1H11zM2 8h3v1H2zM10 8h1v1H10zM1 9h1v1H1zM10 9h1v1H10zM0 10h1v1H0zM8 10h2v1H8zM1 11h1v1H1zM7 11h1v1H7zM1 12h1v1H1zM7 12h1v1H7zM2 13h1v1H2zM7 13h1v1H7zM3 14h4v1H3z"/><path fill="#ffffff" d="M10 1h1v1H10zM9 2h1v1H9zM12 3h1v1H12zM11 4h1v1H11zM2 9h1v1H2zM1 10h1v1H1zM4 11h1v1H4zM3 12h1v1H3z"/><path fill="#e2f4fc" d="M10 2h3v1H10zM9 3h2v1H9zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM11 5h2v1H11zM7 6h2v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h3v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM2 12h1v1H2zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#b6dcee" d="M11 3h1v1H11zM10 4h1v1H10zM10 5h1v1H10zM13 5h1v1H13zM9 6h1v1H9zM12 6h1v1H12zM7 8h1v1H7zM6 9h1v1H6zM4 10h2v1H4zM3 11h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#82bcd8" d="M13 3h1v1H13zM13 6h1v1H13zM9 7h2v1H9zM8 8h1v1H8zM8 9h1v1H8zM6 10h2v1H6zM3 13h1v1H3zM6 13h1v1H6z"/><path fill="#3a86b0" d="M5 4h1v1H5zM6 5h1v1H6zM6 6h1v1H6zM8 7h1v1H8zM9 8h1v1H9zM9 9h1v1H9z"/><path fill="#a5f3fc" d="M10 6h1v1H10zM7 9h1v1H7z"/></svg>`,
  abyssal_bone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0c0618" d="M10 0h1v1H10zM9 1h1v1H9zM11 1h2v1H11zM8 2h1v1H8zM13 2h1v1H13zM8 3h1v1H8zM14 3h1v1H14zM8 4h1v1H8zM14 4h1v1H14zM7 5h1v1H7zM14 5h1v1H14zM6 6h1v1H6zM14 6h1v1H14zM5 7h1v1H5zM11 7h3v1H11zM2 8h3v1H2zM10 8h1v1H10zM1 9h1v1H1zM9 9h1v1H9zM0 10h1v1H0zM8 10h1v1H8zM1 11h1v1H1zM7 11h1v1H7zM1 12h1v1H1zM7 12h1v1H7zM2 13h1v1H2zM7 13h1v1H7zM3 14h4v1H3z"/><path fill="#8a7ab0" d="M10 1h1v1H10zM9 2h1v1H9zM12 3h1v1H12zM11 4h1v1H11zM2 9h1v1H2zM1 10h1v1H1zM4 11h1v1H4zM3 12h1v1H3z"/><path fill="#6a5a92" d="M10 2h3v1H10zM9 3h2v1H9zM9 4h1v1H9zM12 4h2v1H12zM8 5h2v1H8zM11 5h2v1H11zM7 6h2v1H7zM11 6h1v1H11zM6 7h2v1H6zM5 8h2v1H5zM3 9h3v1H3zM2 10h2v1H2zM2 11h1v1H2zM5 11h2v1H5zM2 12h1v1H2zM4 12h2v1H4zM4 13h1v1H4z"/><path fill="#4e4074" d="M11 3h1v1H11zM10 4h1v1H10zM13 5h1v1H13zM12 6h1v1H12zM4 10h1v1H4zM3 11h1v1H3zM6 12h1v1H6zM5 13h1v1H5z"/><path fill="#342a52" d="M13 3h1v1H13zM10 6h1v1H10zM13 6h1v1H13zM9 7h2v1H9zM8 8h2v1H8zM7 9h2v1H7zM6 10h2v1H6zM3 13h1v1H3zM6 13h1v1H6z"/><path fill="#b48cff" d="M10 5h1v1H10zM9 6h1v1H9zM7 8h1v1H7zM6 9h1v1H6zM5 10h1v1H5z"/><path fill="#e6d8ff" d="M8 7h1v1H8z"/></svg>`,
  colossus_bone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#16161a" d="M9 0h4v1H9zM8 1h1v1H8zM13 1h1v1H13zM7 2h1v1H7zM14 2h1v1H14zM8 3h1v1H8zM14 3h1v1H14zM8 4h1v1H8zM15 4h1v1H15zM7 5h1v1H7zM15 5h1v1H15zM6 6h1v1H6zM15 6h1v1H15zM2 7h2v1H2zM5 7h1v1H5zM11 7h4v1H11zM1 8h1v1H1zM4 8h1v1H4zM10 8h1v1H10zM0 9h1v1H0zM9 9h1v1H9zM0 10h1v1H0zM8 10h1v1H8zM0 11h1v1H0zM7 11h1v1H7zM0 12h1v1H0zM7 12h1v1H7zM1 13h1v1H1zM7 13h1v1H7zM2 14h2v1H2zM7 14h1v1H7zM4 15h3v1H4z"/><path fill="#c4c4c8" d="M9 1h2v1H9zM8 2h2v1H8zM12 3h1v1H12zM11 4h1v1H11zM2 8h2v1H2zM1 9h2v1H1zM1 10h1v1H1zM3 11h2v1H3zM3 12h1v1H3z"/><path fill="#a2a2a8" d="M11 1h2v1H11zM10 2h2v1H10zM9 3h2v1H9zM13 3h1v1H13zM9 4h1v1H9zM12 4h3v1H12zM8 5h1v1H8zM11 5h3v1H11zM7 6h1v1H7zM11 6h2v1H11zM6 7h1v1H6zM5 8h1v1H5zM3 9h2v1H3zM2 10h2v1H2zM1 11h2v1H1zM5 11h2v1H5zM1 12h1v1H1zM4 12h2v1H4zM3 13h2v1H3z"/><path fill="#808088" d="M12 2h2v1H12zM11 3h1v1H11zM10 4h1v1H10zM9 5h2v1H9zM14 5h1v1H14zM8 6h2v1H8zM13 6h1v1H13zM7 7h1v1H7zM6 8h2v1H6zM5 9h1v1H5zM4 10h2v1H4zM2 12h1v1H2zM6 12h1v1H6zM2 13h1v1H2zM5 13h2v1H5zM4 14h2v1H4z"/><path fill="#44444c" d="M10 6h1v1H10zM8 7h1v1H8zM8 8h1v1H8zM6 9h1v1H6zM7 10h1v1H7z"/><path fill="#5e5e66" d="M14 6h1v1H14zM9 7h2v1H9zM9 8h1v1H9zM7 9h2v1H7zM6 10h1v1H6zM6 14h1v1H6z"/></svg>`,
  raw_scorpion_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#240e08" d="M11 1h3v1H11zM9 2h2v1H9zM14 2h1v1H14zM8 3h1v1H8zM13 3h1v1H13zM8 4h1v1H8zM12 4h1v1H12zM7 5h2v1H7zM12 5h1v1H12zM5 6h2v1H5zM11 6h1v1H11zM4 7h1v1H4zM11 7h3v1H11zM3 8h1v1H3zM10 8h1v1H10zM14 8h1v1H14zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM7 10h6v1H7zM1 11h1v1H1zM6 11h1v1H6zM1 12h1v1H1zM5 12h1v1H5zM1 13h1v1H1zM5 13h1v1H5zM2 14h3v1H2z"/><path fill="#c4683a" d="M11 2h3v1H11zM9 3h4v1H9zM7 6h1v1H7zM5 7h2v1H5zM4 8h2v1H4zM3 9h2v1H3zM3 10h1v1H3zM2 11h1v1H2z"/><path fill="#8a3c1a" d="M9 4h3v1H9zM9 5h3v1H9zM8 6h3v1H8zM7 7h1v1H7zM9 7h2v1H9zM7 8h3v1H7zM11 8h3v1H11zM5 9h8v1H5zM4 10h1v1H4zM6 10h1v1H6zM4 11h2v1H4zM4 12h1v1H4z"/><path fill="#5a2410" d="M8 7h1v1H8zM6 8h1v1H6zM5 10h1v1H5z"/><path fill="#f0b0a0" d="M3 11h1v1H3zM4 13h1v1H4z"/><path fill="#ffe2d8" d="M2 12h2v1H2zM2 13h2v1H2z"/></svg>`,
  cooked_scorpion_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#200a02" d="M11 1h3v1H11zM9 2h2v1H9zM14 2h1v1H14zM8 3h1v1H8zM13 3h1v1H13zM8 4h1v1H8zM12 4h1v1H12zM7 5h2v1H7zM12 5h1v1H12zM5 6h2v1H5zM11 6h1v1H11zM4 7h1v1H4zM11 7h3v1H11zM3 8h1v1H3zM10 8h1v1H10zM14 8h1v1H14zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM7 10h6v1H7zM1 11h1v1H1zM6 11h1v1H6zM1 12h1v1H1zM5 12h1v1H5zM1 13h1v1H1zM5 13h1v1H5zM2 14h3v1H2z"/><path fill="#c0501e" d="M11 2h3v1H11zM9 3h4v1H9zM7 6h1v1H7zM5 7h2v1H5zM4 8h2v1H4zM3 9h2v1H3zM3 10h1v1H3zM2 11h1v1H2z"/><path fill="#8a2e0c" d="M9 4h3v1H9zM9 5h3v1H9zM8 6h3v1H8zM7 7h1v1H7zM9 7h2v1H9zM7 8h3v1H7zM11 8h3v1H11zM5 9h8v1H5zM4 10h1v1H4zM6 10h1v1H6zM4 11h2v1H4zM4 12h1v1H4z"/><path fill="#4a1606" d="M8 7h1v1H8zM6 8h1v1H6zM5 10h1v1H5z"/><path fill="#e0a868" d="M3 11h1v1H3zM4 13h1v1H4z"/><path fill="#f6d4a0" d="M2 12h2v1H2zM2 13h2v1H2z"/></svg>`,
  raw_young_dragon_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0e10" d="M4 3h8v1H4zM3 4h1v1H3zM12 4h2v1H12zM2 5h1v1H2zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM11 12h2v1H11zM4 13h7v1H4z"/><path fill="#e07a72" d="M4 4h2v1H4zM3 5h1v1H3zM2 6h1v1H2z"/><path fill="#fff0ea" d="M6 4h6v1H6zM4 5h2v1H4zM12 5h1v1H12zM3 6h1v1H3zM13 6h1v1H13z"/><path fill="#c25850" d="M6 5h6v1H6zM13 5h1v1H13zM4 6h6v1H4zM12 6h1v1H12zM2 7h6v1H2zM9 7h1v1H9zM1 8h3v1H1zM5 8h4v1H5zM1 9h4v1H1zM6 9h2v1H6zM3 10h2v1H3z"/><path fill="#fff8ee" d="M10 6h2v1H10zM10 7h1v1H10z"/><path fill="#f8c4bc" d="M8 7h1v1H8zM4 8h1v1H4zM9 8h1v1H9zM5 9h1v1H5zM11 9h1v1H11zM12 10h1v1H12zM7 11h2v1H7z"/><path fill="#c08080" d="M11 7h1v1H11z"/><path fill="#9a3c36" d="M12 7h2v1H12zM10 8h4v1H10zM8 9h3v1H8zM12 9h2v1H12zM5 10h7v1H5zM4 11h3v1H4zM9 11h4v1H9zM6 12h5v1H6z"/><path fill="#7aa04a" d="M2 10h1v1H2zM3 11h1v1H3zM4 12h2v1H4z"/></svg>`,
  cooked_young_dragon_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1404" d="M4 3h8v1H4zM3 4h1v1H3zM12 4h2v1H12zM2 5h1v1H2zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM11 12h2v1H11zM4 13h7v1H4z"/><path fill="#c88440" d="M4 4h2v1H4zM3 5h1v1H3zM2 6h1v1H2z"/><path fill="#f6dcae" d="M6 4h6v1H6zM4 5h2v1H4zM12 5h1v1H12zM3 6h1v1H3zM13 6h1v1H13z"/><path fill="#a05c22" d="M6 5h6v1H6zM13 5h1v1H13zM5 6h2v1H5zM8 6h2v1H8zM12 6h1v1H12zM2 7h3v1H2zM6 7h2v1H6zM9 7h1v1H9zM1 8h3v1H1zM5 8h1v1H5zM7 8h2v1H7zM1 9h4v1H1zM6 9h1v1H6zM3 10h2v1H3z"/><path fill="#4a2008" d="M4 6h1v1H4zM7 6h1v1H7zM5 7h1v1H5zM6 8h1v1H6zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#fff0dc" d="M10 6h2v1H10zM10 7h1v1H10z"/><path fill="#f0c890" d="M8 7h1v1H8zM4 8h1v1H4zM9 8h1v1H9zM5 9h1v1H5zM11 9h1v1H11zM12 10h1v1H12zM7 11h2v1H7z"/><path fill="#8a5a30" d="M11 7h1v1H11z"/><path fill="#7a3e12" d="M12 7h2v1H12zM10 8h4v1H10zM8 9h2v1H8zM12 9h2v1H12zM5 10h7v1H5zM4 11h3v1H4zM9 11h4v1H9zM6 12h5v1H6z"/><path fill="#5a7a2a" d="M2 10h1v1H2zM3 11h1v1H3zM4 12h2v1H4z"/></svg>`,
  raw_small_dragon_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a0e10" d="M4 3h8v1H4zM3 4h1v1H3zM12 4h2v1H12zM2 5h1v1H2zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM11 12h2v1H11zM4 13h7v1H4z"/><path fill="#e07a72" d="M4 4h2v1H4zM3 5h1v1H3zM2 6h1v1H2z"/><path fill="#fff0ea" d="M6 4h6v1H6zM4 5h2v1H4zM12 5h1v1H12zM3 6h1v1H3zM13 6h1v1H13z"/><path fill="#c25850" d="M6 5h6v1H6zM13 5h1v1H13zM4 6h6v1H4zM12 6h1v1H12zM2 7h6v1H2zM9 7h1v1H9zM1 8h3v1H1zM5 8h4v1H5zM1 9h4v1H1zM6 9h2v1H6zM3 10h2v1H3z"/><path fill="#fff8ee" d="M10 6h2v1H10zM10 7h1v1H10z"/><path fill="#f8c4bc" d="M8 7h1v1H8zM4 8h1v1H4zM9 8h1v1H9zM5 9h1v1H5zM11 9h1v1H11zM12 10h1v1H12zM7 11h2v1H7z"/><path fill="#c08080" d="M11 7h1v1H11z"/><path fill="#9a3c36" d="M12 7h2v1H12zM10 8h4v1H10zM8 9h3v1H8zM12 9h2v1H12zM5 10h7v1H5zM4 11h3v1H4zM9 11h4v1H9zM6 12h5v1H6z"/><path fill="#d4782a" d="M2 10h1v1H2zM3 11h1v1H3zM4 12h2v1H4z"/></svg>`,
  cooked_small_dragon_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a1404" d="M4 3h8v1H4zM3 4h1v1H3zM12 4h2v1H12zM2 5h1v1H2zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM11 12h2v1H11zM4 13h7v1H4z"/><path fill="#c88440" d="M4 4h2v1H4zM3 5h1v1H3zM2 6h1v1H2z"/><path fill="#f6dcae" d="M6 4h6v1H6zM4 5h2v1H4zM12 5h1v1H12zM3 6h1v1H3zM13 6h1v1H13z"/><path fill="#a05c22" d="M6 5h6v1H6zM13 5h1v1H13zM5 6h2v1H5zM8 6h2v1H8zM12 6h1v1H12zM2 7h3v1H2zM6 7h2v1H6zM9 7h1v1H9zM1 8h3v1H1zM5 8h1v1H5zM7 8h2v1H7zM1 9h4v1H1zM6 9h1v1H6zM3 10h2v1H3z"/><path fill="#4a2008" d="M4 6h1v1H4zM7 6h1v1H7zM5 7h1v1H5zM6 8h1v1H6zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#fff0dc" d="M10 6h2v1H10zM10 7h1v1H10z"/><path fill="#f0c890" d="M8 7h1v1H8zM4 8h1v1H4zM9 8h1v1H9zM5 9h1v1H5zM11 9h1v1H11zM12 10h1v1H12zM7 11h2v1H7z"/><path fill="#8a5a30" d="M11 7h1v1H11z"/><path fill="#7a3e12" d="M12 7h2v1H12zM10 8h4v1H10zM8 9h2v1H8zM12 9h2v1H12zM5 10h7v1H5zM4 11h3v1H4zM9 11h4v1H9zM6 12h5v1H6z"/><path fill="#a6561a" d="M2 10h1v1H2zM3 11h1v1H3zM4 12h2v1H4z"/></svg>`,
  raw_dragon_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#2a080a" d="M4 3h8v1H4zM3 4h1v1H3zM12 4h2v1H12zM2 5h1v1H2zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM11 12h2v1H11zM4 13h7v1H4z"/><path fill="#d8584e" d="M4 4h2v1H4zM3 5h1v1H3zM2 6h1v1H2z"/><path fill="#ffe8e0" d="M6 4h6v1H6zM4 5h2v1H4zM12 5h1v1H12zM3 6h1v1H3zM13 6h1v1H13z"/><path fill="#b43a32" d="M6 5h6v1H6zM13 5h1v1H13zM4 6h6v1H4zM12 6h1v1H12zM2 7h6v1H2zM9 7h1v1H9zM1 8h3v1H1zM5 8h4v1H5zM1 9h4v1H1zM6 9h2v1H6zM3 10h2v1H3z"/><path fill="#fff8ee" d="M10 6h2v1H10zM10 7h1v1H10z"/><path fill="#f4aaa0" d="M8 7h1v1H8zM4 8h1v1H4zM9 8h1v1H9zM5 9h1v1H5zM11 9h1v1H11zM12 10h1v1H12zM7 11h2v1H7z"/><path fill="#b06060" d="M11 7h1v1H11z"/><path fill="#8a2420" d="M12 7h2v1H12zM10 8h4v1H10zM8 9h3v1H8zM12 9h2v1H12zM5 10h7v1H5zM4 11h3v1H4zM9 11h4v1H9zM6 12h5v1H6z"/><path fill="#5a1418" d="M2 10h1v1H2zM3 11h1v1H3zM4 12h2v1H4z"/></svg>`,
  cooked_dragon_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#200a02" d="M4 3h8v1H4zM3 4h1v1H3zM12 4h2v1H12zM2 5h1v1H2zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM11 12h2v1H11zM4 13h7v1H4z"/><path fill="#b06a30" d="M4 4h2v1H4zM3 5h1v1H3zM2 6h1v1H2z"/><path fill="#f0d0a0" d="M6 4h6v1H6zM4 5h2v1H4zM12 5h1v1H12zM3 6h1v1H3zM13 6h1v1H13z"/><path fill="#884818" d="M6 5h6v1H6zM13 5h1v1H13zM5 6h2v1H5zM8 6h2v1H8zM12 6h1v1H12zM2 7h3v1H2zM6 7h2v1H6zM9 7h1v1H9zM1 8h3v1H1zM5 8h1v1H5zM7 8h2v1H7zM1 9h4v1H1zM6 9h1v1H6zM3 10h2v1H3z"/><path fill="#3a1404" d="M4 6h1v1H4zM7 6h1v1H7zM5 7h1v1H5zM6 8h1v1H6zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#fff0dc" d="M10 6h2v1H10zM10 7h1v1H10z"/><path fill="#e0aa70" d="M8 7h1v1H8zM4 8h1v1H4zM9 8h1v1H9zM5 9h1v1H5zM11 9h1v1H11zM12 10h1v1H12zM7 11h2v1H7z"/><path fill="#7a4a28" d="M11 7h1v1H11z"/><path fill="#5e2e0c" d="M12 7h2v1H12zM10 8h4v1H10zM8 9h2v1H8zM12 9h2v1H12zM5 10h7v1H5zM4 11h3v1H4zM9 11h4v1H9zM6 12h5v1H6z"/><path fill="#3a1206" d="M2 10h1v1H2zM3 11h1v1H3zM4 12h2v1H4z"/></svg>`,
  raw_frost_dragon_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#121e2a" d="M4 3h8v1H4zM3 4h1v1H3zM12 4h2v1H12zM2 5h1v1H2zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM11 12h2v1H11zM4 13h7v1H4z"/><path fill="#e2b6c4" d="M4 4h2v1H4zM3 5h1v1H3zM2 6h1v1H2z"/><path fill="#ffffff" d="M6 4h6v1H6zM4 5h2v1H4zM12 5h1v1H12zM3 6h1v1H3zM13 6h1v1H13z"/><path fill="#c890a4" d="M6 5h6v1H6zM13 5h1v1H13zM4 6h6v1H4zM12 6h1v1H12zM2 7h6v1H2zM9 7h1v1H9zM1 8h3v1H1zM5 8h4v1H5zM1 9h4v1H1zM6 9h2v1H6zM3 10h2v1H3z"/><path fill="#ffffff" d="M10 6h2v1H10zM10 7h1v1H10z"/><path fill="#fbeef2" d="M8 7h1v1H8zM4 8h1v1H4zM9 8h1v1H9zM5 9h1v1H5zM11 9h1v1H11zM12 10h1v1H12zM7 11h2v1H7z"/><path fill="#a888a0" d="M11 7h1v1H11z"/><path fill="#9e6a80" d="M12 7h2v1H12zM10 8h4v1H10zM8 9h3v1H8zM12 9h2v1H12zM5 10h7v1H5zM4 11h3v1H4zM9 11h4v1H9zM6 12h5v1H6z"/><path fill="#7ab8d8" d="M2 10h1v1H2zM3 11h1v1H3zM4 12h2v1H4z"/></svg>`,
  cooked_frost_dragon_meat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a1208" d="M4 3h8v1H4zM3 4h1v1H3zM12 4h2v1H12zM2 5h1v1H2zM14 5h1v1H14zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM0 8h1v1H0zM14 8h1v1H14zM0 9h1v1H0zM14 9h1v1H14zM1 10h1v1H1zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM11 12h2v1H11zM4 13h7v1H4z"/><path fill="#c89a5a" d="M4 4h2v1H4zM3 5h1v1H3zM2 6h1v1H2z"/><path fill="#f6e2c0" d="M6 4h6v1H6zM4 5h2v1H4zM12 5h1v1H12zM3 6h1v1H3zM13 6h1v1H13z"/><path fill="#a07034" d="M6 5h6v1H6zM13 5h1v1H13zM5 6h2v1H5zM8 6h2v1H8zM12 6h1v1H12zM2 7h3v1H2zM6 7h2v1H6zM9 7h1v1H9zM1 8h3v1H1zM5 8h1v1H5zM7 8h2v1H7zM1 9h4v1H1zM6 9h1v1H6zM3 10h2v1H3z"/><path fill="#4a2008" d="M4 6h1v1H4zM7 6h1v1H7zM5 7h1v1H5zM6 8h1v1H6zM7 9h1v1H7zM10 9h1v1H10z"/><path fill="#fff4e0" d="M10 6h2v1H10zM10 7h1v1H10z"/><path fill="#f2d8a8" d="M8 7h1v1H8zM4 8h1v1H4zM9 8h1v1H9zM5 9h1v1H5zM11 9h1v1H11zM12 10h1v1H12zM7 11h2v1H7z"/><path fill="#8a6a40" d="M11 7h1v1H11z"/><path fill="#7a4c1c" d="M12 7h2v1H12zM10 8h4v1H10zM8 9h2v1H8zM12 9h2v1H12zM5 10h7v1H5zM4 11h3v1H4zM9 11h4v1H9zM6 12h5v1H6z"/><path fill="#5a8aa8" d="M2 10h1v1H2zM3 11h1v1H3zM4 12h2v1H4z"/></svg>`,

  glyphstone: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1b1824" d="M6 1h4v1H6zM5 2h1v1H5zM10 2h1v1H10zM3 3h2v1H3zM11 3h2v1H11zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h2v1H3zM11 12h2v1H11zM5 13h1v1H5zM10 13h1v1H10zM6 14h4v1H6z"/><path fill="#b0aac4" d="M6 2h4v1H6zM5 3h4v1H5zM3 4h4v1H3zM3 5h2v1H3zM3 6h1v1H3z"/><path fill="#8f89a3" d="M9 3h2v1H9zM7 4h1v1H7zM9 4h3v1H9zM5 5h2v1H5zM9 5h2v1H9zM4 6h4v1H4zM3 7h4v1H3zM3 8h3v1H3zM3 9h1v1H3z"/><path fill="#b79cff" d="M8 4h1v1H8zM7 5h2v1H7zM8 6h2v1H8zM6 8h1v1H6zM8 8h1v1H8zM10 8h1v1H10zM8 9h1v1H8zM8 10h1v1H8zM7 11h1v1H7zM9 11h1v1H9z"/><path fill="#6d677f" d="M12 4h1v1H12zM11 5h2v1H11zM10 6h3v1H10zM7 7h1v1H7zM9 7h4v1H9zM7 8h1v1H7zM9 8h1v1H9zM4 9h4v1H4zM3 10h5v1H3zM3 11h3v1H3z"/><path fill="#f3efff" d="M8 7h1v1H8z"/><path fill="#4f4961" d="M11 8h2v1H11zM9 9h4v1H9zM9 10h3v1H9zM6 11h1v1H6zM8 11h1v1H8zM10 11h1v1H10zM5 12h4v1H5zM6 13h1v1H6z"/><path fill="#373245" d="M12 10h1v1H12zM11 11h2v1H11zM9 12h2v1H9zM7 13h3v1H7z"/></svg>`,
  minor_imbued_glyph: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#121018" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h8v1H4z"/><path fill="#8a8496" d="M4 3h6v1H4zM3 4h1v1H3zM3 5h1v1H3zM3 6h1v1H3zM3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3zM3 10h1v1H3z"/><path fill="#6a6476" d="M10 3h2v1H10zM4 4h8v1H4zM4 5h3v1H4zM8 5h3v1H8zM4 6h3v1H4zM8 6h3v1H8zM4 7h2v1H4zM9 7h2v1H9zM4 8h3v1H4zM8 8h3v1H8zM4 9h3v1H4zM8 9h3v1H8zM4 10h7v1H4zM3 11h1v1H3z"/><path fill="#55505e" d="M12 4h1v1H12zM11 5h2v1H11zM11 6h2v1H11zM11 7h2v1H11zM11 8h2v1H11zM11 9h2v1H11zM11 10h2v1H11zM4 11h7v1H4z"/><path fill="#a8b4d0" d="M7 5h1v1H7zM7 6h1v1H7zM6 7h3v1H6zM7 8h1v1H7zM7 9h1v1H7z"/><path fill="#423e4a" d="M11 11h2v1H11zM4 12h8v1H4z"/></svg>`,
  lesser_imbued_glyph: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#121018" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h8v1H4z"/><path fill="#8a8496" d="M4 3h6v1H4zM3 4h1v1H3zM3 5h1v1H3zM3 6h1v1H3zM3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3zM3 10h1v1H3z"/><path fill="#6a6476" d="M10 3h2v1H10zM5 4h2v1H5zM8 4h2v1H8zM11 4h1v1H11zM4 5h1v1H4zM6 5h1v1H6zM8 5h1v1H8zM10 5h1v1H10zM4 6h2v1H4zM9 6h2v1H9zM4 7h3v1H4zM8 7h3v1H8zM4 8h3v1H4zM8 8h3v1H8zM4 9h3v1H4zM8 9h3v1H8zM4 10h2v1H4zM9 10h2v1H9zM3 11h1v1H3z"/><path fill="#6aa0ff" d="M4 4h1v1H4zM7 4h1v1H7zM10 4h1v1H10zM5 5h1v1H5zM7 5h1v1H7zM9 5h1v1H9zM6 6h3v1H6zM7 7h1v1H7zM7 8h1v1H7zM7 9h1v1H7zM6 10h3v1H6z"/><path fill="#55505e" d="M12 4h1v1H12zM11 5h2v1H11zM11 6h2v1H11zM11 7h2v1H11zM11 8h2v1H11zM11 9h2v1H11zM11 10h2v1H11zM4 11h7v1H4z"/><path fill="#423e4a" d="M11 11h2v1H11zM4 12h8v1H4z"/></svg>`,
  imbued_glyph: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#101420" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h8v1H4z"/><path fill="#7e8aa4" d="M4 3h6v1H4zM3 4h1v1H3zM3 5h1v1H3zM3 6h1v1H3zM3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3zM3 10h1v1H3z"/><path fill="#5e6a84" d="M10 3h2v1H10zM4 4h3v1H4zM8 4h4v1H8zM4 5h2v1H4zM9 5h2v1H9zM4 6h1v1H4zM6 6h1v1H6zM8 6h1v1H8zM10 6h1v1H10zM4 7h3v1H4zM8 7h3v1H8zM4 8h3v1H4zM8 8h3v1H8zM4 9h2v1H4zM7 9h1v1H7zM9 9h2v1H9zM4 10h7v1H4zM3 11h1v1H3z"/><path fill="#38d4ff" d="M7 4h1v1H7zM6 5h3v1H6zM5 6h1v1H5zM7 6h1v1H7zM9 6h1v1H9zM7 7h1v1H7zM7 8h1v1H7zM6 9h1v1H6zM8 9h1v1H8z"/><path fill="#4a566e" d="M12 4h1v1H12zM11 5h2v1H11zM11 6h2v1H11zM11 7h2v1H11zM11 8h2v1H11zM11 9h2v1H11zM11 10h2v1H11zM4 11h7v1H4z"/><path fill="#384258" d="M11 11h2v1H11zM4 12h8v1H4z"/></svg>`,
  greater_imbued_glyph: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0e1810" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h8v1H4z"/><path fill="#7a9480" d="M4 3h6v1H4zM3 4h1v1H3zM3 5h1v1H3zM3 6h1v1H3zM3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3zM3 10h1v1H3z"/><path fill="#5a7462" d="M10 3h2v1H10zM4 4h1v1H4zM6 4h3v1H6zM10 4h2v1H10zM4 5h2v1H4zM7 5h1v1H7zM9 5h2v1H9zM4 6h3v1H4zM8 6h3v1H8zM4 7h2v1H4zM9 7h2v1H9zM4 8h3v1H4zM8 8h3v1H8zM4 9h2v1H4zM7 9h1v1H7zM9 9h2v1H9zM4 10h1v1H4zM6 10h3v1H6zM10 10h1v1H10zM3 11h1v1H3z"/><path fill="#5af08a" d="M5 4h1v1H5zM9 4h1v1H9zM6 5h1v1H6zM8 5h1v1H8zM7 6h1v1H7zM6 7h3v1H6zM7 8h1v1H7zM6 9h1v1H6zM8 9h1v1H8zM5 10h1v1H5zM9 10h1v1H9z"/><path fill="#465e4e" d="M12 4h1v1H12zM11 5h2v1H11zM11 6h2v1H11zM11 7h2v1H11zM11 8h2v1H11zM11 9h2v1H11zM11 10h2v1H11zM4 11h7v1H4z"/><path fill="#344a3a" d="M11 11h2v1H11zM4 12h8v1H4z"/></svg>`,
  major_imbued_glyph: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1a1408" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h8v1H4z"/><path fill="#a0906a" d="M4 3h6v1H4zM3 4h1v1H3zM3 5h1v1H3zM3 6h1v1H3zM3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3zM3 10h1v1H3z"/><path fill="#7e7050" d="M10 3h2v1H10zM4 4h3v1H4zM8 4h4v1H8zM4 5h1v1H4zM10 5h1v1H10zM4 6h3v1H4zM8 6h3v1H8zM4 7h1v1H4zM6 7h1v1H6zM8 7h1v1H8zM10 7h1v1H10zM4 8h2v1H4zM9 8h2v1H9zM4 9h3v1H4zM8 9h3v1H8zM4 10h2v1H4zM7 10h1v1H7zM9 10h2v1H9zM3 11h1v1H3z"/><path fill="#ffd040" d="M7 4h1v1H7zM5 5h5v1H5zM7 6h1v1H7zM5 7h1v1H5zM7 7h1v1H7zM9 7h1v1H9zM6 8h3v1H6zM7 9h1v1H7zM6 10h1v1H6zM8 10h1v1H8z"/><path fill="#665a40" d="M12 4h1v1H12zM11 5h2v1H11zM11 6h2v1H11zM11 7h2v1H11zM11 8h2v1H11zM11 9h2v1H11zM11 10h2v1H11zM4 11h7v1H4z"/><path fill="#4e4430" d="M11 11h2v1H11zM4 12h8v1H4z"/></svg>`,
  superior_imbued_glyph: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#1e0c0c" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h8v1H4z"/><path fill="#a07a7a" d="M4 3h6v1H4zM3 4h1v1H3zM3 5h1v1H3zM3 6h1v1H3zM3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3zM3 10h1v1H3z"/><path fill="#7e5a5a" d="M10 3h2v1H10zM5 4h5v1H5zM11 4h1v1H11zM4 5h1v1H4zM6 5h1v1H6zM8 5h1v1H8zM10 5h1v1H10zM4 6h2v1H4zM9 6h2v1H9zM4 8h2v1H4zM9 8h2v1H9zM4 9h1v1H4zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM5 10h5v1H5zM3 11h1v1H3z"/><path fill="#ff7a6a" d="M4 4h1v1H4zM10 4h1v1H10zM5 5h1v1H5zM7 5h1v1H7zM9 5h1v1H9zM6 6h3v1H6zM4 7h7v1H4zM6 8h3v1H6zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM4 10h1v1H4zM10 10h1v1H10z"/><path fill="#664646" d="M12 4h1v1H12zM11 5h2v1H11zM11 6h2v1H11zM11 7h2v1H11zM11 8h2v1H11zM11 9h2v1H11zM11 10h2v1H11zM4 11h7v1H4z"/><path fill="#4e3434" d="M11 11h2v1H11zM4 12h8v1H4z"/></svg>`,
  abyssal_imbued_glyph: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0c0618" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h8v1H4z"/><path fill="#5a4e80" d="M4 3h6v1H4zM3 4h1v1H3zM3 5h1v1H3zM3 6h1v1H3zM3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3zM3 10h1v1H3z"/><path fill="#423866" d="M10 3h2v1H10zM4 4h2v1H4zM9 4h3v1H9zM4 5h1v1H4zM6 5h3v1H6zM10 5h1v1H10zM5 6h2v1H5zM8 6h2v1H8zM5 7h1v1H5zM9 7h1v1H9zM5 8h2v1H5zM8 8h2v1H8zM4 9h1v1H4zM6 9h3v1H6zM10 9h1v1H10zM4 10h2v1H4zM9 10h2v1H9zM3 11h1v1H3z"/><path fill="#b48cff" d="M6 4h3v1H6zM5 5h1v1H5zM9 5h1v1H9zM4 6h1v1H4zM7 6h1v1H7zM10 6h1v1H10zM4 7h1v1H4zM6 7h3v1H6zM10 7h1v1H10zM4 8h1v1H4zM7 8h1v1H7zM10 8h1v1H10zM5 9h1v1H5zM9 9h1v1H9zM6 10h3v1H6z"/><path fill="#332a52" d="M12 4h1v1H12zM11 5h2v1H11zM11 6h2v1H11zM11 7h2v1H11zM11 8h2v1H11zM11 9h2v1H11zM11 10h2v1H11zM4 11h7v1H4z"/><path fill="#241e3e" d="M11 11h2v1H11zM4 12h8v1H4z"/></svg>`,
  tidal_imbued_glyph: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#041420" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h8v1H4z"/><path fill="#4a7a92" d="M4 3h6v1H4zM3 4h1v1H3zM3 5h1v1H3zM3 6h1v1H3zM3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3zM3 10h1v1H3z"/><path fill="#346074" d="M10 3h2v1H10zM5 4h1v1H5zM7 4h1v1H7zM9 4h1v1H9zM11 4h1v1H11zM4 5h1v1H4zM10 5h1v1H10zM6 6h1v1H6zM8 6h1v1H8zM4 7h1v1H4zM10 7h1v1H10zM6 8h1v1H6zM8 8h1v1H8zM4 9h1v1H4zM10 9h1v1H10zM5 10h1v1H5zM7 10h1v1H7zM9 10h1v1H9zM3 11h1v1H3z"/><path fill="#40e8ff" d="M4 4h1v1H4zM6 4h1v1H6zM8 4h1v1H8zM10 4h1v1H10zM5 5h5v1H5zM4 6h2v1H4zM7 6h1v1H7zM9 6h2v1H9zM5 7h5v1H5zM4 8h2v1H4zM7 8h1v1H7zM9 8h2v1H9zM5 9h5v1H5zM4 10h1v1H4zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10z"/><path fill="#264c5e" d="M12 4h1v1H12zM11 5h2v1H11zM11 6h2v1H11zM11 7h2v1H11zM11 8h2v1H11zM11 9h2v1H11zM11 10h2v1H11zM4 11h7v1H4z"/><path fill="#1a3a4a" d="M11 11h2v1H11zM4 12h8v1H4z"/></svg>`,
  aeon_imbued_glyph: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#021612" d="M4 2h8v1H4zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM2 6h1v1H2zM13 6h1v1H13zM2 7h1v1H2zM13 7h1v1H13zM2 8h1v1H2zM13 8h1v1H13zM2 9h1v1H2zM13 9h1v1H13zM2 10h1v1H2zM13 10h1v1H13zM2 11h1v1H2zM13 11h1v1H13zM3 12h1v1H3zM12 12h1v1H12zM4 13h8v1H4z"/><path fill="#3e7a74" d="M4 3h6v1H4zM3 4h1v1H3zM3 5h1v1H3zM3 6h1v1H3zM3 7h1v1H3zM3 8h1v1H3zM3 9h1v1H3zM3 10h1v1H3z"/><path fill="#2a5e58" d="M10 3h2v1H10zM4 4h3v1H4zM8 4h4v1H8zM4 5h1v1H4zM6 5h1v1H6zM8 5h1v1H8zM10 5h1v1H10zM4 6h2v1H4zM9 6h2v1H9zM4 8h2v1H4zM9 8h2v1H9zM4 9h1v1H4zM6 9h1v1H6zM8 9h1v1H8zM10 9h1v1H10zM4 10h3v1H4zM8 10h3v1H8zM3 11h1v1H3z"/><path fill="#6af0dc" d="M7 4h1v1H7zM5 5h1v1H5zM7 5h1v1H7zM9 5h1v1H9zM6 6h3v1H6zM4 7h3v1H4zM8 7h3v1H8zM6 8h3v1H6zM5 9h1v1H5zM7 9h1v1H7zM9 9h1v1H9zM7 10h1v1H7z"/><path fill="#1e4a46" d="M12 4h1v1H12zM11 5h2v1H11zM11 6h2v1H11zM11 7h2v1H11zM11 8h2v1H11zM11 9h2v1H11zM11 10h2v1H11zM4 11h7v1H4z"/><path fill="#ffd860" d="M7 7h1v1H7z"/><path fill="#143834" d="M11 11h2v1H11zM4 12h8v1H4z"/></svg>`,

  spark: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="3" fill="#FFD700"/><path d="M8,4 L9,7 L8,8 L7,7 Z" fill="#FFA500"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,
  fire_bolt: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4" fill="#FF4500"/><circle cx="8" cy="8" r="2.5" fill="#FF6347"/><polygon points="8,2 9,6 8,8 7,6" fill="#FFD700"/><circle cx="8" cy="8" r="1" fill="#FFF"/></svg>`,
  flame_wave: `<svg viewBox="0 0 16 16"><path d="M2,10 Q4,6 6,10 Q8,6 10,10 Q12,6 14,10" stroke="#FF4500" stroke-width="2" fill="none"/><path d="M3,12 Q5,8 7,12 Q9,8 11,12 Q13,8 15,12" stroke="#FFA500" stroke-width="1.5" fill="none"/><circle cx="8" cy="8" r="2" fill="#FFD700"/></svg>`,
  inferno: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#8B0000"/><circle cx="8" cy="8" r="4" fill="#FF4500"/><polygon points="8,2 10,6 8,8 6,6" fill="#FFD700"/><polygon points="5,8 7,10 5,12" fill="#FFA500"/><polygon points="11,8 9,10 11,12" fill="#FFA500"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,
  meteor: `<svg viewBox="0 0 16 16"><circle cx="10" cy="6" r="4" fill="#DC143C"/><circle cx="10" cy="6" r="2.5" fill="#FF6347"/><path d="M2,14 L8,8" stroke="#FFA500" stroke-width="2"/><path d="M1,13 L7,7" stroke="#FFD700" stroke-width="1"/><circle cx="10" cy="6" r="1" fill="#FFF"/></svg>`,
  pyroclasm: `<svg viewBox="0 0 16 16"><circle cx="8" cy="9" r="5" fill="#8B0000"/><polygon points="8,2 10,7 8,9 6,7" fill="#FF4500"/><polygon points="5,9 7,11 5,13" fill="#DC143C"/><polygon points="11,9 9,11 11,13" fill="#DC143C"/><circle cx="8" cy="9" r="2" fill="#FFD700"/><circle cx="8" cy="9" r="1" fill="#FFF"/></svg>`,
  flame_tempest: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#8B0000"/><path d="M8,2 L10,6 L8,8 L6,6 Z" fill="#FF4500"/><path d="M12,8 L10,10 L12,12" fill="#DC143C"/><path d="M4,8 L6,10 L4,12" fill="#DC143C"/><circle cx="8" cy="8" r="3" fill="#FFD700"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,
  dragon_fire: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#B22222"/><polygon points="8,1 11,5 8,7 5,5" fill="#FF4500"/><polygon points="4,8 6,10 4,12" fill="#DC143C"/><polygon points="12,8 10,10 12,12" fill="#DC143C"/><polygon points="8,9 10,11 8,13 6,11" fill="#FFA500"/><circle cx="8" cy="8" r="2" fill="#FFD700"/></svg>`,

  ice_shard: `<svg viewBox="0 0 16 16"><polygon points="8,2 10,8 8,14 6,8" fill="#87CEEB"/><polygon points="2,8 8,10 14,8 8,6" fill="#B0E0E6"/><polygon points="8,4 10,8 8,12 6,8" fill="#E0FFFF"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,
  frost_nova: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#4682B4"/><polygon points="8,2 10,6 8,8 6,6" fill="#87CEEB"/><polygon points="12,8 10,10 12,12" fill="#87CEEB"/><polygon points="4,8 6,10 4,12" fill="#87CEEB"/><polygon points="8,14 10,10 8,8 6,10" fill="#87CEEB"/><circle cx="8" cy="8" r="2" fill="#E0FFFF"/></svg>`,
  blizzard: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#4682B4"/><polygon points="8,1 9,7 8,8 7,7" fill="#B0E0E6"/><polygon points="13,5 9,8 10,9" fill="#B0E0E6"/><polygon points="13,11 9,8 10,7" fill="#B0E0E6"/><polygon points="8,15 9,9 8,8 7,9" fill="#B0E0E6"/><polygon points="3,11 7,8 6,7" fill="#B0E0E6"/><polygon points="3,5 7,8 6,9" fill="#B0E0E6"/><circle cx="8" cy="8" r="2" fill="#E0FFFF"/></svg>`,
  glacial_spike: `<svg viewBox="0 0 16 16"><polygon points="8,1 11,7 8,14 5,7" fill="#4682B4"/><polygon points="8,3 10,7 8,12 6,7" fill="#87CEEB"/><polygon points="8,5 9,7 8,10 7,7" fill="#B0E0E6"/><circle cx="8" cy="7" r="1.5" fill="#FFF"/></svg>`,
  frozen_orb: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#4682B4"/><circle cx="8" cy="8" r="4" fill="#87CEEB"/><polygon points="8,4 9,7 8,8 7,7" fill="#E0FFFF"/><polygon points="11,8 8,9 8,7" fill="#E0FFFF"/><polygon points="8,12 9,9 8,8 7,9" fill="#E0FFFF"/><polygon points="5,8 8,9 8,7" fill="#E0FFFF"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,
  absolute_zero: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#191970"/><circle cx="8" cy="8" r="5" fill="#4682B4"/><polygon points="8,1 9,7 8,8 7,7" fill="#87CEEB"/><polygon points="15,8 9,9 8,8 9,7" fill="#87CEEB"/><polygon points="8,15 9,9 8,8 7,9" fill="#87CEEB"/><polygon points="1,8 7,9 8,8 7,7" fill="#87CEEB"/><circle cx="8" cy="8" r="2.5" fill="#E0FFFF"/><circle cx="8" cy="8" r="1" fill="#FFF"/></svg>`,
  glacial_fury: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#191970"/><polygon points="8,1 11,6 8,8 5,6" fill="#4682B4"/><polygon points="14,8 10,10 8,8 10,6" fill="#4682B4"/><polygon points="8,15 11,10 8,8 5,10" fill="#4682B4"/><polygon points="2,8 6,10 8,8 6,6" fill="#4682B4"/><circle cx="8" cy="8" r="3" fill="#87CEEB"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,

  lightning_strike: `<svg viewBox="0 0 16 16"><polygon points="8,1 7,7 9,7 6,15 9,9 7,9" fill="#FFD700"/><polygon points="8,2 7.5,7 8.5,7 7,13 8.5,9 7.5,9" fill="#FFF"/></svg>`,
  chain_lightning: `<svg viewBox="0 0 16 16"><polygon points="6,1 5,5 7,5 4,9" fill="#FFD700"/><polygon points="8,6 7,9 9,9 6,13" fill="#FFA500"/><polygon points="10,8 9,11 11,11 8,15" fill="#FF8C00"/><path d="M6,1 L8,6 L10,8" stroke="#FFF" stroke-width="1" fill="none"/></svg>`,
  thunder_storm: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="4" rx="6" ry="3" fill="#4B0082"/><polygon points="6,6 5,10 7,10 4,14" fill="#FFD700"/><polygon points="10,6 9,10 11,10 8,14" fill="#FFA500"/><circle cx="5" cy="3" r="1" fill="#E6E6FA"/><circle cx="11" cy="3" r="1" fill="#E6E6FA"/></svg>`,
  arc_surge: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#4B0082"/><polygon points="8,2 7,7 9,7 6,12" fill="#FFD700"/><polygon points="10,5 9,8 11,8 8,11" fill="#FFA500"/><polygon points="6,5 5,8 7,8 4,11" fill="#FFA500"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,
  plasma_bolt: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="#8A2BE2"/><circle cx="8" cy="8" r="3" fill="#9370DB"/><polygon points="8,3 7,7 9,7 7,11" fill="#FFD700"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,
  voltaic_barrage: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#4B0082"/><polygon points="5,3 4,6 6,6 3,9" fill="#FFD700"/><polygon points="8,2 7,6 9,6 6,10" fill="#FFA500"/><polygon points="11,3 10,6 12,6 9,9" fill="#FFD700"/><polygon points="8,9 7,12 9,12 6,15" fill="#FF8C00"/><circle cx="8" cy="8" r="1" fill="#FFF"/></svg>`,

  void_bolt: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#1a0033"/><circle cx="8" cy="8" r="4" fill="#4B0082"/><polygon points="8,3 9,7 8,8 7,7" fill="#8A2BE2"/><polygon points="12,8 8,9 8,7" fill="#8A2BE2"/><polygon points="8,13 9,9 8,8 7,9" fill="#8A2BE2"/><polygon points="4,8 8,9 8,7" fill="#8A2BE2"/><circle cx="8" cy="8" r="1.5" fill="#9370DB"/></svg>`,
  cataclysm: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#1a0033"/><circle cx="8" cy="8" r="5" fill="#4B0082"/><polygon points="8,1 10,5 8,8 6,5" fill="#8A2BE2"/><polygon points="15,8 11,10 8,8 11,6" fill="#8A2BE2"/><polygon points="8,15 10,11 8,8 6,11" fill="#8A2BE2"/><polygon points="1,8 5,10 8,8 5,6" fill="#8A2BE2"/><circle cx="8" cy="8" r="2" fill="#9370DB"/></svg>`,
  celestial_storm: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#191970"/><circle cx="8" cy="8" r="5" fill="#4169E1"/><polygon points="8,2 9,6 8,8 7,6" fill="#FFD700"/><polygon points="13,6 10,8 11,9" fill="#87CEEB"/><polygon points="13,10 10,8 11,7" fill="#87CEEB"/><polygon points="8,14 9,10 8,8 7,10" fill="#FFD700"/><polygon points="3,10 6,8 5,7" fill="#87CEEB"/><polygon points="3,6 6,8 5,9" fill="#87CEEB"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,
  armageddon: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#8B0000"/><circle cx="8" cy="8" r="5" fill="#DC143C"/><polygon points="8,1 10,5 8,7 6,5" fill="#FF4500"/><polygon points="14,8 10,10 8,8 10,6" fill="#FF6347"/><polygon points="8,15 10,11 8,9 6,11" fill="#FF4500"/><polygon points="2,8 6,10 8,8 6,6" fill="#FF6347"/><circle cx="8" cy="8" r="2.5" fill="#FFD700"/><circle cx="8" cy="8" r="1" fill="#FFF"/></svg>`,
  oblivion: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#000"/><circle cx="8" cy="8" r="5" fill="#1a0033"/><circle cx="8" cy="8" r="3" fill="#4B0082"/><polygon points="8,1 9,7 8,8 7,7" fill="#8A2BE2"/><polygon points="15,8 9,9 8,8 9,7" fill="#8A2BE2"/><polygon points="8,15 9,9 8,8 7,9" fill="#8A2BE2"/><polygon points="1,8 7,9 8,8 7,7" fill="#8A2BE2"/><polygon points="11,5 9,7 11,9" fill="#9370DB"/><polygon points="5,5 7,7 5,9" fill="#9370DB"/><circle cx="8" cy="8" r="1.5" fill="#FFF"/></svg>`,
  ashlyn_cache: `<svg viewBox="0 0 16 16"><path d="M3,2 L13,2 L14,6 L14,13 L2,13 L2,6 Z" fill="#1c1917"/><path d="M3,2 L13,2 L14,6 L2,6 Z" fill="#292524"/><rect x="2" y="6" width="12" height="1" fill="#7f1d1d"/><path d="M8,8 L9.5,10 L8,12 L6.5,10 Z" fill="#dc2626"/><circle cx="4" cy="4" r="0.6" fill="#991b1b"/><circle cx="12" cy="4" r="0.6" fill="#991b1b"/><rect x="2" y="12" width="12" height="1" fill="#7f1d1d"/></svg>`
};
const MONSTER_TINTS = {
  green:  'hue-rotate(95deg) saturate(0.6) brightness(1.1) contrast(1.1) drop-shadow(0 0 5px rgba(168,85,247,0.85))',
  purple: 'sepia(1) hue-rotate(225deg) saturate(2.6) brightness(0.8) contrast(1.1) drop-shadow(0 0 5px rgba(74,222,128,0.8))',
  boss:   'hue-rotate(95deg) saturate(0.6) brightness(1.1) contrast(1.1) drop-shadow(0 0 4px rgba(239,68,68,0.95)) drop-shadow(0 0 10px rgba(168,85,247,0.7))',
  
  xred:   'drop-shadow(0 0 5px rgba(239,68,68,0.85))',
  xgreen: 'drop-shadow(0 0 5px rgba(74,222,128,0.8))',
  xboss:  'drop-shadow(0 0 4px rgba(250,204,21,0.95)) drop-shadow(0 0 10px rgba(239,68,68,0.6))'
};
const CANDY_KINDS = {
  gather:  {label:'Gathering',  what:'Gathering Speed',  color:'#4ade80', rim:'#14532d'},
  process: {label:'Processing', what:'Production Speed', color:'#fbbf24', rim:'#78350f'},
  dmg:     {label:'Combat',     what:'Damage',           color:'#f87171', rim:'#7f1d1d'},
  xp:      {label:'XP',         what:'All XP',           color:'#a78bfa', rim:'#3b0764'},
  
  thieve:  {label:'Thieving',   what:'Thieving Speed',   color:'#9ca3af', rim:'#374151'}
};
const CANDY_TIERS = {
  Small: {order:1, gather:0.10, process:0.10, dmg:0.05, xp:0.10, thieve:0.10, mins:30},
  Large: {order:2, gather:0.15, process:0.15, dmg:0.08, xp:0.15, thieve:0.15, mins:60},
  Grand: {order:3, gather:0.20, process:0.20, dmg:0.12, xp:0.20, thieve:0.20, mins:120}
};
const CANDY_TIER_AURA = {Small:'rgba(74,222,128,0.9)', Large:'rgba(249,115,22,0.9)', Grand:'rgba(168,85,247,0.95)'};
const WEATHERS = {

  sunny:{name:'Sunny', icon:'Assets/Weather/sunny.png', color:'#fbbf24', desc:'+8% Melee Damage, +6% Gold', bonus:{melee_dmg:0.08, gold:0.06}},
  galewinds:{name:'Gale Winds', icon:'Assets/Weather/galewinds.png', color:'#34d399', desc:'+8% Melee Damage, +6% Gathering Speed', bonus:{melee_dmg:0.08, gather_speed:0.06}},
  cloudy:{name:'Cloudy', icon:'Assets/Weather/cloudy.png', color:'#94a3b8', desc:'+8% Ranged Damage, +6% Production Speed', bonus:{ranged_dmg:0.08, process_speed:0.06}},
  foggy:{name:'Fog', icon:'Assets/Weather/foggy.png', color:'#9ca3af', desc:'+8% Ranged Damage, +6% Thieving Success', bonus:{ranged_dmg:0.08, thieving:0.06}},
  thunder:{name:'Thunderstorm', icon:'Assets/Weather/thunder.png', color:'#a78bfa', desc:'+8% Magic Damage, +6% Divinity XP', bonus:{magic_dmg:0.08, divinity_xp:0.06}},
  rain:{name:'Rain', icon:'Assets/Weather/rain.png', color:'#60a5fa', desc:'+8% Magic Damage, +6% Gathering Speed', bonus:{magic_dmg:0.08, gather_speed:0.06}},
  snow:{name:'Snow', icon:'Assets/Weather/snow.png', color:'#93c5fd', desc:'+8% All Combat Damage, +6% Production Speed', bonus:{melee_dmg:0.08, ranged_dmg:0.08, magic_dmg:0.08, process_speed:0.06}},
  heatwave:{name:'Heatwave', icon:'Assets/Weather/heatwave.png', color:'#f87171', desc:'+8% All Combat Damage, +5% Double Monster Drops', bonus:{melee_dmg:0.08, ranged_dmg:0.08, magic_dmg:0.08, double_drop:0.05}}
};
const SEASONS = {
  winter:{name:'Winter', icon:'Assets/Weather/winter.png', color:'#60a5fa', tint:'rgba(96,165,250,0.12)', desc:'+5% Production Speed', bonus:{process_speed:0.05}},
  spring:{name:'Spring', icon:'Assets/Weather/spring.png', color:'#4ade80', tint:'rgba(74,222,128,0.12)', desc:'+5% Gathering Speed', bonus:{gather_speed:0.05}},
  summer:{name:'Summer', icon:'Assets/Weather/summer.png', color:'#fbbf24', tint:'rgba(251,191,36,0.12)', desc:'+5% Double Monster Drops', bonus:{double_drop:0.05}},
  fall:{name:'Fall', icon:'Assets/Weather/fall.png', color:'#fb923c', tint:'rgba(249,115,22,0.12)', desc:'+5% All XP', bonus:{xp:0.05}}
};
const XMAS_TIER_AURA = {Small:'#ef4444', Large:'var(--tx-e0f2fe,#e0f2fe)', Grand:'var(--tx-22c55e,#22c55e)'};
const XMAS_TREATS = {gather:{name:'Candy Cane', icon:'candy_cane'}, process:{name:'Gingerbread', icon:'gingerbread'}, dmg:{name:'Hot Cocoa', icon:'hot_cocoa'}, xp:{name:'Christmas Chocolate', icon:'xmas_chocolate'}, thieve:{name:'Coal', icon:'xmas_coal'}};

// The game registers these potion sprites by recoloring existing artwork.
{
  const recolor = (svg, colors) => colors.reduce((art, [from, to]) => art.replaceAll(from, to), svg);
  const divinityColors = [['#cbd5e1', '#c084fc'], ['#64748b', '#7e22ce'], ['#1e3a8a', '#2e1065']];
  const hunterColors = [['#fb923c', '#a3e635'], ['#c2410c', '#4d7c0f'], ['#fff1e0', '#f7fee7']];
  for (const tier of ['', 'greater_', 'supreme_', 'aeon_']) {
    SVG[tier + 'divinity_xp_potion'] = recolor(SVG[tier + 'combat_xp_potion'], divinityColors);
    SVG[tier + 'hunters_potion'] = recolor(SVG[tier + 'attack_potion'], hunterColors);
  }
  SVG.drop_rate_potion = recolor(SVG.fortune_potion, [['#fbbf24', '#f472b6'], ['#a16207', '#be185d'], ['#5a3a04', '#831843']]);
}
for(const [_pn, _pd] of Object.entries(POTIONS)){
  const _min = POTION_MINUTES[_pn.split(' ')[0]] || 5;
  _pd.duration = _min * 60000;
  _pd.desc = _pd.desc.replace(/ for \d+ (attacks|actions)$/, ` for ${_min}m`);
}
const XMAS_POTION_TIERS = [['Tinsel', 'Greater', 150], ['Holly', 'Supreme', 300], ['Starlight', 'Abyssal', 600]];
const HALLOWEEN_POTION_TIERS = [['Haunted', null, 0], ['Cursed', 'Greater', 150], ['Phantom', 'Supreme', 300], ['Wraith', 'Abyssal', 600]];
const EVENT_POTION_KINDS = ['Attack','Strength','Defense','Ranging','Magic','Gathering','Gathering XP','Fortune'];
for (const [tier, sourceTier] of [...HALLOWEEN_POTION_TIERS, ...XMAS_POTION_TIERS]) {
  if (!sourceTier) continue;
  for (const kind of EVENT_POTION_KINDS) {
    const base = POTIONS[sourceTier + ' ' + kind + ' Potion'];
    if (base) POTIONS[tier + ' ' + kind + ' Potion'] = {...base, level:1};
  }
}
const XMAS_SLOTS = ['weapon', 'hat', 'coat', 'mittens', 'boots'];
const XMAS_SETS = ['Tinsel', 'Holly', 'Starlight'];
const XMAS_PIECE = {weapon:'Blade', hat:'Hat', coat:'Coat', mittens:'Mittens', boots:'Boots'};
const XMAS_LOOKS = ['blade', 'bow', 'staff'];
const XMAS_LOOK_WORD = {blade:'Blade', bow:'Bow', staff:'Staff'}, XMAS_LOOK_CLS = {blade:'melee', bow:'ranged', staff:'magic'}, XMAS_LOOK_PNG = {blade:'weapon', bow:'bow', staff:'staff'};
const XMAS_BY_NAME = {};
const XMAS_SET_COL = [['#dc2626', '#fbbf24'], ['#15803d', '#f8fafc'], ['#3b82f6', '#e0f2fe']];
const XMAS_SVG = {
  weapon: '<path d="M11,2h3v3l-7,7-3-3z" fill="MAIN"/><path d="M3,9l4,4-1,1-4-4z" fill="TRIM"/><path d="M2,12l2,2-2,1-1-1z" fill="#78350f"/>',
  hat: '<path d="M3,12L8,3L13,9L12,12Z" fill="MAIN"/><rect x="2" y="11" width="12" height="3" fill="TRIM"/><rect x="12" y="8" width="3" height="3" fill="TRIM"/>',
  coat: '<path d="M4,3h8l2,3-2,1v7h-8v-7l-2-1z" fill="MAIN"/><rect x="7" y="3" width="2" height="11" fill="TRIM"/><rect x="4" y="12" width="8" height="2" fill="TRIM"/>',
  mittens: '<path d="M5,3h5v8h-6v-5h1z" fill="MAIN"/><path d="M3,6h2v3h-2z" fill="MAIN"/><rect x="4" y="11" width="7" height="3" fill="TRIM"/>',
  boots: '<path d="M5,2h5v8h3v4h-8z" fill="MAIN"/><rect x="5" y="2" width="5" height="2" fill="TRIM"/><rect x="5" y="13" width="8" height="1" fill="#374151"/>'
};
function xmasPieceName(slot, s, look){ return XMAS_SETS[s - 1] + ' ' + (slot === 'weapon' ? XMAS_LOOK_WORD[look || xmasLook()] : XMAS_PIECE[slot]); }
function xmasIcon(slot, s, size, dim, look){
  size = size || 20;
  const key = 'xmas' + s + '_' + (slot === 'weapon' ? XMAS_LOOK_PNG[look || xmasLook()] : slot);
  if(getPngPath(key)) return dim ? `<span style="display:inline-flex;opacity:0.35;filter:grayscale(1)">${icon(key, size)}</span>` : icon(key, size);
  const c = XMAS_SET_COL[(s || 1) - 1];
  return `<span style="display:inline-flex;width:${size}px;height:${size}px;${dim ? 'opacity:0.35;filter:grayscale(1)' : ''}"><svg viewBox="0 0 16 16" width="${size}" height="${size}" shape-rendering="crispEdges">${XMAS_SVG[slot].replace(/MAIN/g, c[0]).replace(/TRIM/g, c[1])}</svg></span>`;
}
for(const sl of XMAS_SLOTS) for(let i = 0; i < 3; i++) XMAS_BY_NAME[XMAS_SETS[i] + ' ' + XMAS_PIECE[sl]] = {slot:sl, s:i + 1};
for(const l of XMAS_LOOKS) for(let i = 0; i < 3; i++) XMAS_BY_NAME[XMAS_SETS[i] + ' ' + XMAS_LOOK_WORD[l]] = {slot:'weapon', s:i + 1, look:l};
function xmasLook(){return "blade";}

ASHLYN_CHEST_SIZES.forEach(s => { s.name = s.suffix ? "Ashlyn's Chest".replace(' Chest', ' ' + s.suffix + ' Chest') : "Ashlyn's Chest"; });
WORLD_BOSS.gearArmor = ["Ashlyn's Crown", ...WORLD_BOSS.gearMelee, ...WORLD_BOSS.gearRanged, ...WORLD_BOSS.gearMagic];
const CANDY_DEFS = {};
for(const [tier,t] of Object.entries(CANDY_TIERS)) for(const [kind,k] of Object.entries(CANDY_KINDS)) { const name=tier+' '+k.label+' Candy'; CANDY_DEFS[name]={name,tier,kind,value:t[kind],duration:t.mins*60000,icon:'candy_'+kind}; }
for (const [tier, stats] of Object.entries(CANDY_TIERS)) for (const [kind, treat] of Object.entries(XMAS_TREATS)) {
  const name = tier + ' ' + treat.name;
  CANDY_DEFS[name] = {name,tier,kind,event:'christmas',value:stats[kind],duration:stats.mins*60000,icon:treat.icon};
}
const _matTierCache = new Map();
const getLevel=xp=>{if(!xp||xp<=0)return 1;let l=1,t=0;while(l<130){const base=Math.floor(l+300*Math.pow(2,l/7));let mult=1;if(l<10)mult=0.3;else if(l<20)mult=0.65;else if(l<30)mult=0.85;else if(l<40)mult=0.93;else mult=1;const n=Math.floor(base*mult);if(t+n>xp)break;t+=n;l++}return l};
const getXPFor=l=>{if(l>130)l=130;let t=0;for(let i=1;i<l;i++){const base=Math.floor(i+300*Math.pow(2,i/7));let mult=1;if(i<10)mult=0.3;else if(i<20)mult=0.65;else if(i<30)mult=0.85;else if(i<40)mult=0.93;else mult=1;t+=Math.floor(base*mult)}return Math.floor(t)};
const hpPerDefLvl = l => l <= 50 ? 5 : 5 + Math.ceil((l - 50) / 8);
function getMaxHpFor(defLvl){ let hp = 100; for(let l = 1; l <= defLvl; l++) hp += hpPerDefLvl(l); return hp; }
function getRarityByTier(tier){
  return RARITIES.find(r => r.tier === tier) || RARITIES[0];
}
function getItemMaterialTier(name) {
  if(_matTierCache.has(name)) return _matTierCache.get(name);
  
  let t = FORGE_MATERIAL_TIER[name];
  if(t === undefined){
    t = null;
    
    for(const [prefix, tier] of Object.entries(FORGE_MATERIAL_TIER)){
      if(name.startsWith(prefix + ' ') || name.startsWith(prefix + '\t')){ t = tier; break; }
    }
  }
  _matTierCache.set(name, t);
  return t;
}
function museumRarityFactor(r){ const x = Math.max(0, getRarityByTier(r).mult - 1); return Math.max(0.01, (x*x)/6.2); }
function museumFamilies(name){
  const eq = EQUIPMENT[name];
  if(!eq || !eq.slot) return [];
  if(name.includes('Arrow') || (eq.slot === 'ammo' && !eq.sigil && !eq.rune)) return []; 
  if(MUSEUM_EXCLUDED.has(name)) return [];
  if(eq.hunterLvl) return [];   
  if(getItemMaterialTier(name) === null) return [];           
  
  if(name === 'Frozen Heart Pendant') return ['melee','ranged','magic'];
  const fams = [];
  if(eq.atk || eq.str || eq.meleeMult) fams.push('melee');
  if(eq.rng || eq.rangedMult || eq.quiver) fams.push('ranged');
  if(eq.magic || eq.rune) fams.push('magic');
  
  return fams.length ? fams : ['melee'];
}
function museumWeaponMult(name, style){
  return EQUIPMENT[name]?.slot === 'weapon' ? 3 : 1;
}
function getPngPath(name) {
  const icon = PNG_ICONS[name];
  if (!icon) return null;
  return ASSET_PATHS[icon.path] + icon.file;
}
function icon(name, size=20) {
  const pngPath = getPngPath(name);
  if (pngPath) {
    return `<img src="${pngPath}" loading="lazy" decoding="async" style="width:${size}px;height:${size}px;object-fit:contain;image-rendering:pixelated;vertical-align:middle" alt="${name}" onerror="this.style.display='none'">`;
  }
  const svg = SVG[name] || SVG.skull;
  return `<div style="width:${size}px;height:${size}px;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle">${svg}</div>`;
}
function itemIcon(itemName, size=20) {
  if (!itemName) return icon('potion', size);


  if (isAshlynChest(itemName)) return icon('ashlyn_cache', size);   
  if (itemName === 'Castle Key') return icon('castle_key', size);
  
  if (itemName === 'Halloween Candy') return icon('halloween_candy', size);
  if (itemName === 'Haunted Portal') return icon('haunted_portal', size);
  if (CANDY_DEFS[itemName]) return candyIcon(itemName, size);
  if (itemName === 'Candy Apple') return icon('candy_apple', size);
  if (itemName === 'Pumpkin Pie') return icon('pumpkin_pie', size);
  if (itemName === 'Ghost Cake') return icon('ghost_cake', size);
  
  if (itemName === 'Christmas Gift') return icon('christmas_gift', size);
  if (itemName === 'Sugar Cookies') return icon('sugar_cookies', size);
  if (itemName === 'Yule Log') return icon('yule_log', size);
  if (itemName === 'Roast Turkey') return icon('roast_turkey', size);
  if (itemName === 'Snowflake') return icon('snowflake', size);
  if (itemName === 'Snow Globe') return icon('snow_globe', size);
  if (XMAS_BY_NAME[itemName]) return xmasIcon(XMAS_BY_NAME[itemName].slot, XMAS_BY_NAME[itemName].s, size, false, XMAS_BY_NAME[itemName].look);
  if (itemName === "Ashlyn's Greatsword") return icon('ashlyn_greatsword', size);
  if (itemName === "Ashlyn's Longbow") return icon('ashlyn_longbow', size);
  if (itemName === "Ashlyn's Staff") return icon('ashlyn_staff', size);
  if (itemName === "Ashlyn's Crown") return icon('ashlyn_crown', size);
  if (itemName === "Ashlyn's Cuirass") return icon('ashlyn_cuirass', size);
  if (itemName === "Ashlyn's Greaves") return icon('ashlyn_greaves', size);
  if (itemName === "Ashlyn's Gauntlets") return icon('ashlyn_gauntlets', size);
  if (itemName === "Ashlyn's Boots") return icon('ashlyn_boots', size);
  if (itemName === "Ashlyn's Jerkin") return icon('ashlyn_jerkin', size);
  if (itemName === "Ashlyn's Chaps") return icon('ashlyn_chaps', size);
  if (itemName === "Ashlyn's Bracers") return icon('ashlyn_bracers', size);
  if (itemName === "Ashlyn's Hunting Boots") return icon('ashlyn_hunting_boots', size);
  if (itemName === "Ashlyn's Robe") return icon('ashlyn_robe', size);
  if (itemName === "Ashlyn's Silk Pants") return icon('ashlyn_silk_pants', size);
  if (itemName === "Ashlyn's Silk Gloves") return icon('ashlyn_silk_gloves', size);
  if (itemName === "Ashlyn's Silk Boots") return icon('ashlyn_silk_boots', size);
  if (itemName === "Ashlyn's Ring") return icon('ashlyn_ring', size);
  if (itemName === "Ashlyn's Amulet") return icon('ashlyn_amulet', size);
  if (itemName === "Treant's Chest" || itemName === "Treant's Minor Chest" || itemName === "Treant's Grand Chest") return icon('treants_chest', size);
  if (itemName === "Kraken's Chest" || itemName === "Kraken's Minor Chest" || itemName === "Kraken's Grand Chest") return icon('krakens_chest', size);
  if (itemName === "Golem's Chest" || itemName === "Golem's Minor Chest" || itemName === "Golem's Grand Chest") return icon('golems_chest', size);
  if (itemName === 'Treant Axe') return icon('treant_axe', size);
  if (itemName === 'Greater Treant Axe') return icon('greater_treant_axe', size);
  if (itemName === 'Ancient Treant Axe') return icon('ancient_treant_axe', size);
  if (itemName === 'Kraken Rod') return icon('kraken_rod', size);
  if (itemName === 'Greater Kraken Rod') return icon('greater_kraken_rod', size);
  if (itemName === 'Ancient Kraken Rod') return icon('ancient_kraken_rod', size);
  if (itemName === 'Golem Pick') return icon('golem_pick', size);
  if (itemName === 'Greater Golem Pick') return icon('greater_golem_pick', size);
  if (itemName === 'Ancient Golem Pick') return icon('ancient_golem_pick', size);
  if (itemName === 'Sapling Helm') return icon('sapling_helm', size);
  if (itemName === 'Sapling Chestplate') return icon('sapling_chestplate', size);
  if (itemName === 'Sapling Leggings') return icon('sapling_leggings', size);
  if (itemName === 'Sapling Boots') return icon('sapling_boots', size);
  if (itemName === 'Sapling Gloves') return icon('sapling_gloves', size);
  if (itemName === 'Heartwood Helm') return icon('heartwood_helm', size);
  if (itemName === 'Heartwood Chestplate') return icon('heartwood_chestplate', size);
  if (itemName === 'Heartwood Leggings') return icon('heartwood_leggings', size);
  if (itemName === 'Heartwood Boots') return icon('heartwood_boots', size);
  if (itemName === 'Heartwood Gloves') return icon('heartwood_gloves', size);
  if (itemName === 'Elderwood Helm') return icon('elderwood_helm', size);
  if (itemName === 'Elderwood Chestplate') return icon('elderwood_chestplate', size);
  if (itemName === 'Elderwood Leggings') return icon('elderwood_leggings', size);
  if (itemName === 'Elderwood Boots') return icon('elderwood_boots', size);
  if (itemName === 'Elderwood Gloves') return icon('elderwood_gloves', size);
  if (itemName === 'Reef Helm') return icon('reef_helm', size);
  if (itemName === 'Reef Chestplate') return icon('reef_chestplate', size);
  if (itemName === 'Reef Leggings') return icon('reef_leggings', size);
  if (itemName === 'Reef Boots') return icon('reef_boots', size);
  if (itemName === 'Reef Gloves') return icon('reef_gloves', size);
  if (itemName === 'Deepsea Helm') return icon('deepsea_helm', size);
  if (itemName === 'Deepsea Chestplate') return icon('deepsea_chestplate', size);
  if (itemName === 'Deepsea Leggings') return icon('deepsea_leggings', size);
  if (itemName === 'Deepsea Boots') return icon('deepsea_boots', size);
  if (itemName === 'Deepsea Gloves') return icon('deepsea_gloves', size);
  if (itemName === 'Leviathan Helm') return icon('leviathan_helm', size);
  if (itemName === 'Leviathan Chestplate') return icon('leviathan_chestplate', size);
  if (itemName === 'Leviathan Leggings') return icon('leviathan_leggings', size);
  if (itemName === 'Leviathan Boots') return icon('leviathan_boots', size);
  if (itemName === 'Leviathan Gloves') return icon('leviathan_gloves', size);
  if (itemName === 'Slate Helm') return icon('slate_helm', size);
  if (itemName === 'Slate Chestplate') return icon('slate_chestplate', size);
  if (itemName === 'Slate Leggings') return icon('slate_leggings', size);
  if (itemName === 'Slate Boots') return icon('slate_boots', size);
  if (itemName === 'Slate Gloves') return icon('slate_gloves', size);
  if (itemName === 'Jade Helm') return icon('jade_helm', size);
  if (itemName === 'Jade Chestplate') return icon('jade_chestplate', size);
  if (itemName === 'Jade Leggings') return icon('jade_leggings', size);
  if (itemName === 'Jade Boots') return icon('jade_boots', size);
  if (itemName === 'Jade Gloves') return icon('jade_gloves', size);
  if (itemName === 'Obsidian Helm') return icon('obsidian_helm', size);
  if (itemName === 'Obsidian Chestplate') return icon('obsidian_chestplate', size);
  if (itemName === 'Obsidian Leggings') return icon('obsidian_leggings', size);
  if (itemName === 'Obsidian Boots') return icon('obsidian_boots', size);
  if (itemName === 'Obsidian Gloves') return icon('obsidian_gloves', size);

  
  if (itemName === 'Pet Whistle (1 day)' || itemName === 'Pet Whistle (7 days)' || itemName === 'Pet Whistle') return icon('pet_whistle', size);
  if (itemName === 'Skilling Pet Whistle (1 day)' || itemName === 'Skilling Pet Whistle (7 days)' || itemName === 'Skilling Pet Whistle') return icon('skill_whistle', size);

  
  if (itemName === 'Fireworks') return icon('fireworks', size);
  if (itemName === 'Fries') return icon('fries', size);
  if (itemName === 'Hotdog') return icon('hotdog', size);
  if (itemName === 'Hamburger') return icon('hamburger', size);
  if (itemName === 'Maple Syrup') return icon('maple_syrup', size);
  
  if (itemName === 'Firework Burst') return icon('fireworks', size);
  if (itemName === 'Maple Leaves') return icon('maple_leaf', size);
  if (itemName === 'Gold Firework') return icon('gold_firework', size);
  if (itemName === 'Rainbow Firework') return icon('rainbow_firework', size);
  if (itemName === 'Gold Leaves') return icon('gold_leaves', size);
  if (itemName === 'Rainbow Leaves') return icon('rainbow_leaves', size);
  if (itemName === 'Gold Candy') return icon('fx_gold_candy', size);
  if (itemName === 'Frost Candy') return icon('fx_frost_candy', size);
  if (itemName === 'Gold Spirits') return icon('fx_gold_ghost', size);
  if (itemName === 'Emerald Spirits') return icon('fx_emerald_ghost', size);
  if (itemName === 'Gold Brew') return icon('fx_gold_cauldron', size);
  if (itemName === 'Void Brew') return icon('fx_void_cauldron', size);
  if (itemName === 'Nanaimo Bar') return icon('nanaimo_bar', size);
  if (itemName === 'Poutine') return icon('poutine', size);

  
  const key = itemName.toLowerCase().replace(/ /g,'_').replace(/'/g,'');
  if (PNG_ICONS[key]) return icon(key, size);

  if (itemName.includes('Production Potion')) return icon(key, size);

  
  const lowerName = itemName.toLowerCase();
  
  if (itemName === 'Aeon Axe') return icon('tidal_axe', size);
  if (itemName === 'Aeon Pick') return icon('tidal_pick', size);
  if (itemName === 'Aeon Rod') return icon('tidal_rod', size);
  if (lowerName.includes('axe')) return icon('axe', size);
  if (lowerName.includes('pick')) return icon('pick', size);
  if (lowerName.includes('rod')) return icon('fish', size);
  

  if (itemName.includes('Arrow Shafts')) return icon('arrow_shafts', size);
  if (itemName.includes('Demon Ash')) return icon('demon_ash', size);
  if (itemName.includes('Ancient Seed')) return icon('ancient_seed', size);
  if (itemName.includes('Empty Vial')) return icon('empty_vial', size);

  if (itemName.includes('Heart Slime Jelly')) return icon('heart_slime_jelly', size);
  if (itemName.includes('Chocolate Bar')) return icon('chocolate_bar', size);
  if (itemName.includes('Chocolate Chunks')) return icon('chocolate_chunks', size);

  if (itemName === 'Raw Minnow') return icon('raw_minnow', size);
  if (itemName === 'Raw Perch') return icon('raw_perch', size);
  if (itemName === 'Raw Salmon') return icon('raw_salmon', size);
  if (itemName === 'Raw Carp') return icon('raw_carp', size);
  if (itemName === 'Raw Pike') return icon('raw_pike', size);
  if (itemName === 'Raw Eel') return icon('raw_eel', size);
  if (itemName === 'Raw Barracuda') return icon('raw_barracuda', size);
  if (itemName === 'Raw Sea Snake') return icon('raw_leviathan', size);
  if (itemName === 'Raw Anglerfish') return icon('raw_anglerfish', size);
  if (itemName === 'Raw Octopus') return icon('raw_kraken', size);

  if (itemName === 'Cooked Minnow') return icon('cooked_minnow', size);
  if (itemName === 'Cooked Perch') return icon('cooked_perch', size);
  if (itemName === 'Cooked Salmon') return icon('cooked_salmon', size);
  if (itemName === 'Cooked Carp') return icon('cooked_carp', size);
  if (itemName === 'Cooked Pike') return icon('cooked_pike', size);
  if (itemName === 'Cooked Eel') return icon('cooked_eel', size);
  if (itemName === 'Cooked Barracuda') return icon('cooked_barracuda', size);
  if (itemName === 'Cooked Sea Snake') return icon('cooked_leviathan', size);
  if (itemName === 'Cooked Anglerfish') return icon('cooked_anglerfish', size);
  if (itemName === 'Cooked Octopus') return icon('cooked_kraken', size);
  if (itemName === 'Raw Deepfin Meat') return icon('raw_deepfin', size);
  if (itemName === 'Cooked Deepfin') return icon('cooked_deepfin', size);
  if (itemName === 'Raw Razorjaw Meat') return icon('raw_razorjaw', size);
  if (itemName === 'Cooked Razorjaw') return icon('cooked_razorjaw', size);
  if (itemName === 'Raw Abyssal Angler') return icon('raw_abyssal_angler', size);
  if (itemName === 'Cooked Abyssal Angler') return icon('cooked_abyssal_angler', size);

  
  const materials = ['frost', 'mythril', 'titanium', 'rose','chocolate','cobalt', 'steel', 'iron', 'copper'];
  const equipTypes = ['helmet', 'platebody', 'platelegs', 'shield', 'boots', 'gloves', 'sword', 'blade', 'greataxe'];
  
  for (const mat of materials) {
    if (lowerName.includes(mat)) {
      for (const equip of equipTypes) {
        if (lowerName.includes(equip.replace('plate', 'plate')) || 
            (equip === 'helmet' && lowerName.includes('helm')) ||
            (equip === 'platebody' && lowerName.includes('plate') && !lowerName.includes('legs')) ||
            (equip === 'platelegs' && lowerName.includes('legs')) ||
            (equip === 'sword' && lowerName.includes('sword'))) {
          const eqKey = `${equip}_${mat}`;
          if (PNG_ICONS[eqKey]) return icon(eqKey, size);
        }
      }
    }
  }

  if (lowerName.includes('leather boot')) return icon('leather_boots', size);
  if (lowerName.includes('leather glove')) return icon('na_gloves', size);
  
  if (SVG[key]) return icon(key, size);

  
  if (itemName.includes('Drowned Cataclysm')) return icon('abyssal_annihilation', size);
  if (itemName.includes('Wraith Torrent')) return icon('abyssal_wave', size);
  if (itemName.includes('Tome of the Ancients')) return icon('tome_of_abyssal_knowledge', size);
  if (itemName.includes('Tidegrave')) return icon('abyssal_greatsword', size);
  if (itemName.includes('Wraithpiercer')) return icon('tidalscale_crossbow', size);
  if (itemName.includes('Relicbrand Staff')) return icon('abyssweave_staff', size);
  if (itemName.includes('Relic Crown')) return icon('abyssal_crown', size);
  if (itemName.includes('Aeonsteel Sword')) return icon('aeonsteel_sword', size);
  if (itemName.includes('Aeonsteel Blade')) return icon('abyssal_blade', size);
  if (itemName.includes('Aeonsteel Greatsword')) return icon('abyssal_greatsword', size);
  if (itemName.includes('Aeonsteel Helm')) return icon('abyssal_helm', size);
  if (itemName.includes('Aeonsteel Plate')) return icon('abyssal_plate', size);
  if (itemName.includes('Aeonsteel Legs')) return icon('abyssal_legs', size);
  if (itemName.includes('Aeonsteel Shield')) return icon('abyssal_shield', size);
  if (itemName.includes('Aeonsteel Boots')) return icon('abyssal_boots', size);
  if (itemName.includes('Aeonsteel Gloves')) return icon('abyssal_gloves', size);
  if (itemName.includes('Aeonsteel Ring')) return icon('abyssal_ring', size);
  if (itemName.includes('Aeonsteel Amulet')) return icon('abyssal_amulet', size);
  if (itemName.includes('Aeonsteel Cape')) return icon('abyssal_cape', size);
  if (itemName.includes('Aeonscale Bow')) return icon('tidalscale_crossbow', size);
  if (itemName.includes('Aeon Arrows')) return icon('abyssal_arrows', size);
  if (itemName.includes('Aeonscale Hat')) return icon('tidalscale_hat', size);
  if (itemName.includes('Aeonscale Tunic')) return icon('tidalscale_tunic', size);
  if (itemName.includes('Aeonscale Pants')) return icon('tidalscale_pants', size);
  if (itemName.includes('Aeonscale Boots')) return icon('tidalscale_boots', size);
  if (itemName.includes('Aeonscale Gloves')) return icon('tidalscale_gloves', size);
  if (itemName.includes('Aeonscale Ring')) return icon('tidalscale_ring', size);
  if (itemName.includes('Aeonscale Amulet')) return icon('tidalscale_amulet', size);
  if (itemName.includes('Aeonscale Cape')) return icon('tidalscale_cape', size);
  if (itemName.includes('Aeonweave Staff')) return icon('abyssweave_staff', size);
  if (itemName.includes('Aeonweave Wand')) return icon('abyssweave_wand', size);
  if (itemName.includes('Aeonweave Tome')) return icon('abyssweave_tome', size);
  if (itemName.includes('Aeonweave Hood')) return icon('abyssweave_hood', size);
  if (itemName.includes('Aeonweave Robe')) return icon('abyssweave_robe', size);
  if (itemName.includes('Aeonweave Pants')) return icon('abyssweave_pants', size);
  if (itemName.includes('Aeonweave Boots')) return icon('abyssweave_boots', size);
  if (itemName.includes('Aeonweave Gloves')) return icon('abyssweave_gloves', size);
  if (itemName.includes('Aeonweave Ring')) return icon('abyssweave_ring', size);
  if (itemName.includes('Aeonweave Amulet')) return icon('abyssweave_amulet', size);
  if (itemName.includes('Aeonweave Cape')) return icon('abyssweave_cape', size);
  
  if (itemName.includes('Aeonwood')) return icon('aeonwood', size);
  if (itemName.includes('Aeonite Ore')) return icon('aeonite_ore', size);
  if (itemName.includes('Aeonite Bar')) return icon('aeonite_bar', size);
  if (itemName.includes('Aeon Scale')) return icon('aeon_scale', size);
  if (itemName.includes('Aeon Crystal')) return icon('aeon_crystal', size);
  if (itemName.includes('Relic Shard')) return icon('relic_shard', size);
  if (itemName.includes('Wraith Bone')) return icon('wraith_bone', size);
  if (itemName.includes('Ruin Bone')) return icon('ruin_bone', size);
  if (itemName === 'Raw Relicfin') return icon('raw_relicfin', size);
  if (itemName === 'Cooked Relicfin') return icon('cooked_relicfin', size);
  if (itemName === 'Raw Gravemaw') return icon('raw_gravemaw', size);
  if (itemName === 'Cooked Gravemaw') return icon('cooked_gravemaw', size);

  
  if (itemName.includes('Tail')) return icon('rat_tail', size);
  if (itemName.includes('Cloth')) return icon('cloth', size);
  if (itemName.includes('Pelt')) return icon('wolf_pelt', size);
  if (itemName.includes('Sword')) return icon('sword_copper', size);
  if (itemName.includes('Helm')) return icon('helmet_copper', size);
  if (itemName.includes('Plate') && !itemName.includes('Legs')) return icon('platebody_copper', size);
  if (itemName.includes('Legs')) return icon('platelegs_copper', size);
  if (itemName.includes('Shield')) return icon('shield_copper', size);
  if (itemName.includes('Deep Shard')) return icon('deep_shard', size);
  if (itemName.includes('Deep Crystal')) return icon('deep_crystal', size);
  if (itemName.includes('Abyssal Scale')) return icon('abyssal_scale', size);
  if (itemName.includes('Tidalscale Crossbow')) return icon('tidalscale_crossbow', size);
  if (itemName.includes('Bow')) return icon('bow', size);
  if (itemName.includes('Abyssal Greatsword')) return icon('abyssal_greatsword', size);
  if (itemName.includes('Abyssal Blade')) return icon('abyssal_blade', size);
  if (itemName.includes('Abyssal Sword')) return icon('abyssal_sword', size);
  if (itemName.includes('Arrow')) return icon('arrow', size);
  if (itemName.endsWith('Bar')) return icon('bar', size);
  if (itemName.includes('Nugget')) return icon('gold_nugget', size);
  if (itemName.includes('Ore')) return icon('ore', size);
  if (itemName.includes('Log')) return icon('log', size);
  if (itemName.includes('Axe')) return icon('axe', size);
  if (itemName.includes('Pick')) return icon('pick', size);
  if (itemName.includes('Rod')) return icon('fish', size);
  if (itemName.includes('Feather')) return icon('feathers', size);
  if (itemName === 'Frost Dragon Bones') return icon('frost_dragon_bones', size);
  if (itemName === 'Dragon Bones') return icon('dragon_bones', size);
  if (itemName === 'Hellfire Bone') return icon('hellfire_bone', size);
  if (itemName === 'Ancient Bone') return icon('ancient_bone', size);
  if (itemName === 'Giant Bone') return icon('giant_bone', size);
  if (itemName === 'Small Dragon Bones') return icon('small_dragon_bones', size);
  if (itemName === 'Young Dragon Bones') return icon('young_dragon_bones', size);
  if (itemName === 'Mossy Bones') return icon('mossy_bones', size);
  if (itemName === 'Big Bones') return icon('big_bones', size);
  if (itemName.includes('Bone')) return icon('bones', size);
  if (itemName.includes('Green Dragonhide')) return icon('green_dragonhide', size);
  if (itemName.includes('Blue Dragonhide')) return icon('blue_dragonhide', size);
  if (itemName.includes('Red Dragonhide')) return icon('red_dragonhide', size);
  if (itemName.includes('Black Dragonhide')) return icon('black_dragonhide', size);
  if (itemName.includes('Hide')) return icon('hide', size);
  
  if (itemName.includes('Copper Gloves')) return icon('copper_gloves', size);
  if (itemName.includes('Iron Gloves')) return icon('iron_gloves', size);
  if (itemName.includes('Steel Gloves')) return icon('steel_gloves', size);
  if (itemName.includes('Cobalt Gloves')) return icon('cobalt_gloves', size);
  if (itemName.includes('Titanium Gloves')) return icon('titanium_gloves', size);
  if (itemName.includes('Mythril Gloves')) return icon('mythril_gloves', size);
  if (itemName.includes('Gloves')) return icon('copper_gloves', size);
  
  if (itemName.includes('Copper Ring')) return icon('copper_ring', size);
  if (itemName.includes('Iron Ring')) return icon('iron_ring', size);
  if (itemName.includes('Gold Ring')) return icon('gold_ring', size);
  if (itemName.includes('Ruby')) return icon('gem_ruby', size);
  if (itemName.includes('Sapphire')) return icon('gem_sapphire', size);
  if (itemName.includes('Emerald')) return icon('gem_emerald', size);
  
  if (itemName === 'Topaz Amulet') return icon('topaz_amulet', size);
  if (itemName === 'Amethyst Amulet') return icon('amethyst_amulet', size);
  if (itemName === 'Pearl Ring') return icon('pearl_ring', size);
  if (itemName === 'Pearl') return icon('pearl', size);
  if (itemName === 'Gem Bag') return icon('gem_bag', size);
  if (itemName === 'Underwater Chest') return icon('underwater_chest', size);
  if (itemName === 'Bird Nest' || itemName === 'Empty Bird Nest') return icon('bird_nest', size);
  if (itemName === 'Rubber Ducky') return icon('rubber_ducky', size);
  if (itemName === 'Old Boot') return icon('old_boot', size);
  
  if (itemName === 'Topaz') return icon('gem_topaz', size);
  if (itemName === 'Amethyst') return icon('gem_amethyst', size);
  if (itemName.includes('Diamond')) return icon('gem_diamond', size);
  if (itemName.includes('Ruby Ring')) return icon('ruby_ring', size);
  if (itemName.includes('Sapphire Ring')) return icon('sapphire_ring', size);
  if (itemName.includes('Emerald Ring')) return icon('emerald_ring', size);
  if (itemName.includes('Diamond Ring')) return icon('diamond_ring', size);
  if (itemName.includes('Void Ring')) return icon('void_ring', size);
  if (itemName.includes('Infernal Ring')) return icon('infernal_ring', size);
  if (itemName.includes('Ring')) return icon('copper_ring', size);
  
  if (itemName.includes('Copper Amulet')) return icon('copper_amulet', size);
  if (itemName.includes('Iron Amulet')) return icon('iron_amulet', size);
  if (itemName.includes('Gold Amulet')) return icon('gold_amulet', size);
  if (itemName.includes('Ruby Amulet')) return icon('ruby_amulet', size);
  if (itemName.includes('Sapphire Amulet')) return icon('sapphire_amulet', size);
  if (itemName.includes('Emerald Amulet')) return icon('emerald_amulet', size);
  if (itemName.includes('Diamond Amulet')) return icon('diamond_amulet', size);
  if (itemName.includes('Ancient Amulet')) return icon('ancient_amulet', size);
  if (itemName.includes('Void Heart')) return icon('void_heart', size);
  if (itemName.includes('Infernal Pendant')) return icon('infernal_pendant', size);
  if (itemName.includes('Glacial Amulet')) return icon('glacial_amulet', size);
  if (itemName.includes('Tome of Abyssal Knowledge')) return icon('tome_of_abyssal_knowledge', size);
  if (itemName.includes("Knight's Tome")) return icon('tome_knightstome', size);
  if (itemName.includes("Tome of Winter's Grace")) return icon('tome_wintersgrace', size);
  if (itemName.includes('Wraith Rune')) return icon('wraith_rune', size);
  if (itemName.includes('Frost Covenant Rune')) return icon('rune_frost_covenant', size);
  if (itemName.includes('Abyssal Lifesteal Elixir')) return icon('abyssal_lifesteal_elixir', size);
  if (itemName.includes('Abyssal Gathering XP Potion')) return icon('abyssal_gathering_xp_potion', size);
  if (itemName.includes('Abyssal Gathering Potion')) return icon('abyssal_gathering_potion', size);
  if (itemName.includes('Abyssal Combat XP Potion')) return icon('abyssal_combat_xp_potion', size);
  if (itemName.includes('Abyssal Fortune Potion')) return icon('abyssal_fortune_potion', size);
  if (itemName.includes('Easter') && itemName.includes('Potion')) return icon(key, size);
  if (itemName.includes('Firework') && itemName.includes('Potion')) return icon(key, size);
  if (itemName.startsWith('Rose ') && itemName.endsWith('Potion')) return icon(key, size);
  if (itemName.includes('Haunted') && itemName.includes('Potion')) return icon(key, size);
  if ((itemName.startsWith('Cursed ') || itemName.startsWith('Phantom ') || itemName.startsWith('Wraith ')) && itemName.endsWith('Potion')) return icon(key, size);
  if ((itemName.startsWith('Tinsel ') || itemName.startsWith('Holly ') || itemName.startsWith('Starlight ')) && itemName.endsWith('Potion')) return icon(key, size);   
  if (itemName.includes('Tidalscale Ring')) return icon('tidalscale_ring', size);
  if (itemName.includes('Tidalscale Amulet')) return icon('tidalscale_amulet', size);
  if (itemName.includes('Tidalscale Cape')) return icon('tidalscale_cape', size);
  if (itemName.includes('Abyssweave Ring')) return icon('abyssweave_ring', size);
  if (itemName.includes('Abyssweave Amulet')) return icon('abyssweave_amulet', size);
  if (itemName.includes('Abyssweave Cape')) return icon('abyssweave_cape', size);
  
  if (itemName.includes('Leather Cape')) return icon('leather_cape', size);
  if (itemName.includes('Wool Cape')) return icon('wool_cape', size);
  if (itemName.includes('Silk Cape')) return icon('silk_cape', size);
  if (itemName.includes('Shadow Cape')) return icon('shadow_cape', size);
  if (itemName.includes('Infernal Cape')) return icon('infernal_cape', size);
  if (itemName.includes('Cape')) return icon('leather_cape', size);
  
  if (itemName.includes('Attack Potion')) return icon('attack_potion', size);
  if (itemName.includes('Strength Potion')) return icon('strength_potion', size);
  if (itemName.includes('Defense Potion')) return icon('defense_potion', size);
  if (itemName.includes('Ranging Potion')) return icon('ranging_potion', size);
  if (itemName.includes('Magic Potion')) return icon('magic_potion', size);
  if (itemName.includes('Lifesteal')) return icon('lifesteal_potion', size);
  
  if (itemName.includes('Ectoplasm')) return icon('ectoplasm', size);
  if (itemName.includes('Vital Essence')) return icon('vital_essence', size);
  if (itemName.includes('Rotten Flesh')) return icon('rotten_flesh', size);
  if (itemName.includes('Void Crystal')) return icon('void_crystal', size);
  if (itemName.includes('Shadow Essence')) return icon('shadow_essence', size);
  if (itemName.includes('Eternal Ember')) return icon('eternal_ember', size);
  if (itemName.includes('Molten Core')) return icon('molten_core', size);
  if (itemName.includes('Ember Core')) return icon('ember_core', size);
  if (itemName.includes('Phoenix Feather')) return icon('phoenix_feather', size);
  if (itemName.includes('Hellfire Bone')) return icon('hellfire_bone', size);
  if (itemName.includes('Venom') || itemName.includes('Potion')) return icon('venom', size);
  if (itemName.includes('Raw Scorpion')) return icon('raw_scorpion_meat', size);
  if (itemName.includes('Cooked Scorpion')) return icon('cooked_scorpion_meat', size);
  if (itemName.includes('Raw Young Dragon')) return icon('raw_young_dragon_meat', size);
  if (itemName.includes('Cooked Young Dragon')) return icon('cooked_young_dragon_meat', size);
  if (itemName.includes('Raw Small Dragon')) return icon('raw_small_dragon_meat', size);
  if (itemName.includes('Cooked Small Dragon')) return icon('cooked_small_dragon_meat', size);
  if (itemName.includes('Raw Dragon')) return icon('raw_dragon_meat', size);
  if (itemName.includes('Cooked Dragon')) return icon('cooked_dragon_meat', size);
  if (itemName.includes('Raw Frost Dragon')) return icon('raw_frost_dragon_meat', size);
  if (itemName.includes('Cooked Frost Dragon')) return icon('cooked_frost_dragon_meat', size);
  if (itemName.includes('Raw Frozen Tuna')) return icon('raw_frozen_tuna', size);
  if (itemName.includes('Cooked Frozen Tuna')) return icon('cooked_frozen_tuna', size);
  if (itemName.includes('Wraith Essence')) return icon('wraith_essence', size);
  if (itemName.includes('Runic Quiver')) return icon('runic_quiver', size);
  if (itemName.includes('Wraith Quiver')) return icon('wraith_quiver', size);
  if (itemName.includes("Berserker's Sigil")) return icon('berserker_sigil', size);
  if (itemName.includes('Wraith Sigil')) return icon('wraith_sigil', size);
  if (itemName.includes('Raw')) return icon('raw_chicken', size);
  if (itemName.includes('Cooked')) return icon('cooked_chicken', size);
  if (itemName.includes('String')) return icon('bowstring', size);
  
  const petDef = typeof getPetDef === 'function' && getPetDef(itemName);
  if(petDef) return icon(petDef.icon, size);
  return icon('potion', size);
}
function monsterIcon(m, size=20) {
  let h = icon(m.icon || m.id, size);

  if(typeof RWS_MON !== 'undefined' && typeof game !== 'undefined' && game && game.combatAnim !== false){
    const k = /src="(Assets\/Monsters\/([a-z0-9]+)\/([a-z0-9_]+)\.png)"/.exec(h);
    if(k && RWS_MON[k[2] + '/' + k[3]]) h = h.replace(k[0], `src="Assets/MonstersPx/${k[2]}/${k[3]}.png"`).replace(`onerror="this.style.display='none'"`, `onerror="this.onerror=null;this.src='${k[1]}'"`);
  }
  return m.tint && MONSTER_TINTS[m.tint] ? `<span style="display:inline-flex;filter:${MONSTER_TINTS[m.tint]}">${h}</span>` : h;
}
function candyIcon(name, size){ const c = CANDY_DEFS[name]; const px = Math.max(2, Math.round((size||20)/8)); return `<span style="display:inline-flex;filter:drop-shadow(0 0 ${px}px ${(c.event === 'christmas' ? XMAS_TIER_AURA : CANDY_TIER_AURA)[c.tier]})">${icon(c.icon, size)}</span>`; }
function wbChestFor(dmg){
  const S = ASHLYN_CHEST_SIZES, d = Math.max(0, dmg || 0);
  let i = 0; while(i < S.length - 1 && d >= S[i].upTo) i++;
  return {size: i, name: S[i].name, minRarity: S[i].minRarity};
}
function wbCacheChance(dmg){
  const W = WORLD_BOSS, S = ASHLYN_CHEST_SIZES, d = Math.max(0, dmg || 0);
  if(d <= 0) return 0;
  const i = wbChestFor(d).size, lo = i > 0 ? S[i - 1].upTo : 0, hi = S[i].upTo;
  if(!(hi > lo)) return W.cacheMaxChance;
  return W.cacheMinChance + (W.cacheMaxChance - W.cacheMinChance) * Math.min(1, (d - lo) / (hi - lo));
}
function ashlynChestSize(name){ return ASHLYN_CHEST_SIZES.find(s => s.name === name) || null; }
function isAshlynChest(name){ return !!ashlynChestSize(name); }
// Presentation-only corrections for stale PNG aliases in the original bundle.
Object.assign(PNG_ICONS,{helmet_abyssal:{path:'armor',file:'helm_abyssal.png'},platebody_abyssal:{path:'armor',file:'plate_abyssal.png'},platelegs_abyssal:{path:'armor',file:'legs_abyssal.png'},na_boots:{path:'armor',file:'leather_boots.png'},na_gloves:{path:'armor',file:'leather_gloves.png'}});
delete PNG_ICONS.pawnshop;
const EVENTS = {
  valentines: {
    id: 'valentines',
    name: "Valentine's Day",
    startMonth: 2, startDay: 1,
    endMonth: 3, endDay: 8,
    earnEndMonth: 3, earnEndDay: 1,
    dropItem: 'Chocolate Bar',
    dropPlural: 'Chocolate Bars',
    dropChance: 0.03,
    iconKey: 'chocolate_bar',
    color: '#f472b6',
    grad: '#f43f5e,#fbcfe8,#f472b6',
    logLabel: "Valentine's Day",
    blurb: 'Chocolate Bars build up from all activities, combat, gathering, crafting, and more!',
    closeBlurb: 'Chocolate Bars can no longer be earned. Spend what you have before the shop closes!',
    shopItems: [
      {name:'Chocolate Bear', cost:75000, desc:'+5% STR, RNG, MAG (min +100)', type:'pet', sep:'Pets'},
      {name:'Chocolate Turtle', cost:75000, desc:'+15% DEF (min +300)', type:'pet', sep:'Pets'},
      {name:'Chocolate Rabbit', cost:75000, desc:'+10% Drop Rate', type:'pet', sep:'Pets'},
      {name:'Chocolate Horse', cost:75000, desc:'+10% All XP', type:'pet', sep:'Pets'},
      {name:'Chocolate Greataxe', cost:25000, type:'gear', sep:'Gear'},
      {name:'Rose Crown', cost:25000, type:'gear', sep:'Gear'},
      {name:'Heart Slime Jelly', cost:1, desc:'Heals 20 HP', type:'food', sep:'Food'},
      {name:'Chocolate Chunks', cost:3, desc:'Heals 40 HP', type:'food', sep:'Food'},
      {name:'Rose Attack Potion', cost:50, desc:'+1% ATK for 250 attacks', type:'potion'},
      {name:'Rose Strength Potion', cost:50, desc:'+1% STR for 250 attacks', type:'potion'},
      {name:'Rose Ranging Potion', cost:100, desc:'+1% RNG for 250 attacks', type:'potion'},
      {name:'Rose Magic Potion', cost:100, desc:'+1% MAG for 250 attacks', type:'potion'},
      {name:'Rose Gathering Potion', cost:100, desc:'+10% Gathering Speed for 140 actions', type:'potion'},
      {name:'Rose Gathering XP Potion', cost:100, desc:'+10% Gathering XP for 140 actions', type:'potion'},
      {name:'Rose Fortune Potion', cost:100, desc:'+20% Gold Drops for 250 attacks', type:'potion'}
    ]
  },
  easter: {
    id: 'easter',
    name: 'Easter Event',
    startMonth: 3, startDay: 22,
    endMonth: 5, endDay: 10,
    earnEndMonth: 5, earnEndDay: 3,
    dropItem: 'Easter Egg',
    dropChance: 0.03,
    closeBlurb: 'Easter Eggs can no longer be earned. Spend what you have before the shop closes!',
    dropPlural: 'Easter Eggs',
    iconKey: 'easter_egg',
    color: '#f472b6',
    grad: '#60a5fa,#4ade80,#f472b6',
    logLabel: 'Easter Event',
    blurb: 'Eggs drop from all activities, combat, gathering, crafting, and more!',
    shopItems: [
      {name:'Easter Bunny', cost:30000, desc:'+10% Gathering Speed', type:'pet'},
      {name:'Easter Chick', cost:30000, desc:'+25 HP per combat tick', type:'pet'},
      {name:'Easter Lamb', cost:50000, desc:'+20% Divinity XP', type:'pet'},
      {name:'Easter Duckling', cost:50000, desc:'+10% Production Speed', type:'pet'},
      {name:'Easter Chocolate Egg', cost:5, desc:'Heals 100 HP', type:'food'},
      {name:'Easter Attack Potion', cost:100, desc:'+85 ATK for 250 attacks', type:'potion'},
      {name:'Easter Strength Potion', cost:100, desc:'+85 STR for 250 attacks', type:'potion'},
      {name:'Easter Defense Potion', cost:100, desc:'+125 DEF for 250 attacks', type:'potion'},
      {name:'Easter Ranging Potion', cost:100, desc:'+85 RNG for 250 attacks', type:'potion'},
      {name:'Easter Magic Potion', cost:100, desc:'+85 MAG for 250 attacks', type:'potion'},
      {name:'Easter Gathering Potion', cost:100, desc:'+25% Gathering Speed for 220 actions', type:'potion'},
      {name:'Easter Gathering XP Potion', cost:100, desc:'+25% Gathering XP for 220 actions', type:'potion'}
    ]
  },
  july4: {
    id: 'july4',
    name: '4th of July & Canada Day',
    startMonth: 6, startDay: 27,
    endMonth: 8, endDay: 4,
    earnEndMonth: 7, earnEndDay: 28,
    dropItem: 'Fireworks',
    dropChance: 0.03,
    iconKey: 'fireworks',
    color: '#60a5fa',
    grad: '#f87171,#f8fafc,#60a5fa',
    logLabel: '4th of July & Canada Day',
    blurb: 'Fireworks build up from all activities, combat, gathering, crafting, and more!',
    closeBlurb: 'Fireworks can no longer be earned. Spend what you have before the shop closes!',
    shopItems: [
      {name:'American Eagle', cost:50000, desc:'-25% Walk Time in all zones', type:'pet', sep:'Pets'},
      {name:'Canadian Moose', cost:50000, desc:'+10% DEF, +10 HP per tick, +1% LS, -20% Gold', type:'pet', sep:'Pets', grad:'#ef4444,#f8fafc,#ef4444'},
      {name:'Fries', cost:2, desc:'Heals 30 HP', type:'food', sep:'Food'},
      {name:'Maple Syrup', cost:3, desc:'Heals 45 HP', type:'food', sep:'Food', grad:'#ef4444,#f8fafc,#ef4444'},
      {name:'Hotdog', cost:5, desc:'Heals 60 HP', type:'food', sep:'Food'},
      {name:'Nanaimo Bar', cost:7, desc:'Heals 80 HP', type:'food', sep:'Food', grad:'#ef4444,#f8fafc,#ef4444'},
      {name:'Hamburger', cost:10, desc:'Heals 100 HP', type:'food', sep:'Food'},
      {name:'Poutine', cost:15, desc:'Heals 140 HP', type:'food', sep:'Food', grad:'#ef4444,#f8fafc,#ef4444'},
      {name:'Firework Attack Potion', cost:50, desc:'+1% ATK for 250 attacks', type:'potion'},
      {name:'Firework Strength Potion', cost:50, desc:'+1% STR for 250 attacks', type:'potion'},
      {name:'Firework Ranging Potion', cost:100, desc:'+1% RNG for 250 attacks', type:'potion'},
      {name:'Firework Magic Potion', cost:100, desc:'+1% MAG for 250 attacks', type:'potion'},
      {name:'Firework Gathering Potion', cost:100, desc:'+10% Gathering Speed for 140 actions', type:'potion'},
      {name:'Firework Gathering XP Potion', cost:100, desc:'+10% Gathering XP for 140 actions', type:'potion'},
      {name:'Firework Fortune Potion', cost:100, desc:'+20% Gold Drops for 250 attacks', type:'potion'},
      {name:'Firework Burst', cost:100000, desc:'Red, white and blue fireworks', type:'effect', fx:'fireworks', icon:'fireworks', sep:'Attack Effects'},
      {name:'Maple Leaves', cost:100000, desc:'Falling maple leaves', type:'effect', fx:'maple', icon:'maple_leaf', sep:'Attack Effects', grad:'#ef4444,#f8fafc,#ef4444'}
    ]
  },
  halloween: {
    id: 'halloween',
    name: 'Halloween',
    startMonth: 9, startDay: 27,
    endMonth: 11, endDay: 8,
    earnEndMonth: 11, earnEndDay: 1,
    offStrength: 0.5,
    dropItem: 'Halloween Candy',
    dropPlural: 'Halloween Candies',
    dropChance: 0.03,
    iconKey: 'halloween_candy',
    color: '#f97316',
    grad: '#f97316,#a855f7,#4ade80',
    logLabel: 'Halloween',
    blurb: 'Halloween Candy builds up from all activities, online or offline. The Haunted Portal opens the Haunted Hollow on the map',
    closeBlurb: 'Halloween Candy can no longer be earned and the Hollow is closed. Spend what you have before the shop closes!',
    shopItems: [
      {name:'Haunted Portal', cost:15000, desc:'Opens the Haunted Hollow on the map: ten haunted monsters that drop candies, up to the Haunted Relic Wraith', type:'portal', icon:'haunted_portal', sep:'Portal'},
      {name:'Black Cat', cost:100000, desc:'+10% Gathering Speed, +10% Production Speed', type:'pet', sep:'Pets'},
      {name:'Pumpkin Slime', cost:150000, desc:'+6% STR, RNG, MAG (min +120), +15 HP per tick', type:'pet', sep:'Pets'},
      {name:'Candy Apple', cost:3, desc:'Heals 40 HP', type:'food', sep:'Food'},
      {name:'Pumpkin Pie', cost:8, desc:'Heals 90 HP', type:'food', sep:'Food'},
      {name:'Ghost Cake', cost:15, desc:'Heals 140 HP', type:'food', sep:'Food'},
      {name:'Small Gathering Candy', cost:150, desc:'+10% Gathering Speed for 30 min', type:'candy', icon:'candy_gather', sep:'Candies'},
      {name:'Small Processing Candy', cost:150, desc:'+10% Production Speed for 30 min', type:'candy', icon:'candy_process', sep:'Candies'},
      {name:'Small Combat Candy', cost:150, desc:'+5% Damage for 30 min', type:'candy', icon:'candy_dmg', sep:'Candies'},
      {name:'Small XP Candy', cost:150, desc:'+10% All XP for 30 min', type:'candy', icon:'candy_xp', sep:'Candies'},
      {name:'Haunted Attack Potion', cost:50, desc:'+1% ATK for 250 attacks', type:'potion'},
      {name:'Haunted Strength Potion', cost:50, desc:'+1% STR for 250 attacks', type:'potion'},
      {name:'Haunted Ranging Potion', cost:100, desc:'+1% RNG for 250 attacks', type:'potion'},
      {name:'Haunted Magic Potion', cost:100, desc:'+1% MAG for 250 attacks', type:'potion'},
      {name:'Haunted Gathering Potion', cost:100, desc:'+10% Gathering Speed for 140 actions', type:'potion'},
      {name:'Haunted Gathering XP Potion', cost:100, desc:'+10% Gathering XP for 140 actions', type:'potion'},
      {name:'Haunted Fortune Potion', cost:100, desc:'+20% Gold Drops for 250 attacks', type:'potion'},
      {name:'Candy Burst', cost:100000, desc:'Candies bursting out of a monster', type:'effect', fx:'candy', icon:'fx_candy', sep:'Attack Effects'},
      {name:'Haunting', cost:100000, desc:'Ghosts drifting out of a monster', type:'effect', fx:'ghosts', icon:'fx_ghost', sep:'Attack Effects'},
      {name:'Cauldron Splash', cost:100000, desc:'Brew splashing up from a monster', type:'effect', fx:'cauldron', icon:'fx_cauldron', sep:'Attack Effects'}
    ]
  },

  christmas: {
    id: 'christmas',
    name: 'Christmas',
    startMonth: 11, startDay: 29,
    startHour: 17,
    endMonth: 1, endDay: 17,
    earnEndMonth: 1, earnEndDay: 10,
    offStrength: 0.5,
    dropItem: 'Christmas Gift',
    dropPlural: 'Christmas Gifts',
    dropChance: 0.03,
    iconKey: 'christmas_gift',
    color: '#ef4444',
    grad: '#ef4444,var(--tx-e0f2fe,#e0f2fe),var(--tx-22c55e,#22c55e)',
    logLabel: 'Christmas',
    blurb: 'Earn Gifts from any activity, even offline.',
    closeBlurb: 'Gifts no longer drop. Spend them before the shop closes!',
    shopItems: [
      {name:'Snow Globe', cost:15000, desc:'Opens Winter Wonderland', type:'portal', icon:'snow_globe', sep:'Portal'},
      {name:'Penguin', cost:100000, desc:'+10% All XP, +10% Drop Rate', type:'pet', sep:'Pets'},
      {name:'Snowman', cost:150000, desc:'+12% DEF (min +240), +15 HP per tick, +10% Warmth', type:'pet', sep:'Pets'},
      {name:'Elf', cost:200000, desc:'+20% Snowflakes, food heals 25% more, +10% Cheer', type:'pet', sep:'Pets'},
      {name:'Sugar Cookies', cost:3, desc:'Heals 40 HP', type:'food', sep:'Food'},
      {name:'Yule Log', cost:8, desc:'Heals 80 HP', type:'food', sep:'Food'},
      {name:'Roast Turkey', cost:15, desc:'Heals 140 HP', type:'food', sep:'Food'},
      {name:'Small Candy Cane', cost:150, desc:'+10% Gathering Speed for 30 min', type:'candy', icon:'candy_cane', sep:'Treats'},
      {name:'Small Gingerbread', cost:150, desc:'+10% Production Speed for 30 min', type:'candy', icon:'gingerbread', sep:'Treats'},
      {name:'Small Hot Cocoa', cost:150, desc:'+5% Damage for 30 min', type:'candy', icon:'hot_cocoa', sep:'Treats'},
      {name:'Small Christmas Chocolate', cost:150, desc:'+10% All XP for 30 min', type:'candy', icon:'xmas_chocolate', sep:'Treats'},
      {name:'Small Coal', cost:150, desc:'+10% Thieving Speed, +6% Thieving Success for 30 min', type:'candy', icon:'xmas_coal', sep:'Treats'},
      {name:'Snowburst', cost:100000, desc:'Snowflakes bursting out of a monster', type:'effect', fx:'snowburst', icon:'fx_snowburst', sep:'Attack Effects'},
      {name:'Ornaments', cost:100000, desc:'Ornaments bouncing out of a monster', type:'effect', fx:'ornaments', icon:'fx_ornaments', sep:'Attack Effects'},
      {name:'Gift Pop', cost:100000, desc:'A gift popping open on a monster', type:'effect', fx:'giftpop', icon:'fx_giftpop', sep:'Attack Effects'},
      {name:'Coal Burst', cost:150000, desc:'Lumps of coal tumbling out of a monster', type:'effect', fx:'coal', icon:'fx_coal', sep:'Attack Effects'}
    ]
  }
};
const CHRISTMAS_PETS = new Set([
  ...EVENTS.christmas.shopItems.filter(it => it.type === 'pet').map(it => it.name),
  ...BOSS_PETS.filter(bp => (MONSTERS.winter || []).some(m => m.id === bp.bossId)).flatMap(bp => bp.recolor ? [bp.name, bp.recolor.name] : [bp.name])
]);
const XMAS_WINTER_PETS = new Set([...CHRISTMAS_PETS, ...EVENT_PETS.filter(p => p.after && p.after.ev === 'christmas').map(p => p.name)]);
function create(game, env={}) {
const serverNow=()=>env.now || 1;
// Winter Wonderland uses a separate progression model in the Event Planner.
const _xmFight=()=>false,_xmCls=()=>null,eventZoneOpen=id=>id==='winter'&&!!env.winterOpen;
const XMAS_WARMTH_DEF=5;
const _XM_NAMES = new Set((MONSTERS.winter || []).map(m => m.name));
let _xmForce = 0, _xmFor = null;

const getWeatherBonuses=()=>env.weather || {};
const getWeatherDmgMult=()=>1+(getWeatherBonuses()[getCombatStyle()+'_dmg'] || 0);
const getCandyBonuses=()=>({xp:env.candyXP||0});
const getCommunityBonuses=()=>({xp:env.communityXP||0});
const getCandyDmgMult=()=>1+(env.candy || 0);
const isVipValid=()=>({vip:!!env.vip,vip2:!!env.vip2});
const console={log(){}};
const _ejectSigilForWeapon=()=>{ if(EQUIPMENT[game.equip.ammo]?.sigil) game.equip.ammo=null; };
const _ammoOffKept=()=>{game.equip.ammo=null; _ammoSwitch(isUsingRanged(),isUsingMagic());};
function getXPMultiplier(skillType = 'gathering', skillName = null){
  const vipStatus = isVipValid();
  let mult=1;
  if(vipStatus.vip && vipStatus.vip2)mult*=1.75; 
  else if(vipStatus.vip2)mult*=1.5; 
  else if(vipStatus.vip)mult*=1.25; 
  const pb=getPrayerBonuses();
  if(pb.xp_boost)mult*=(1+pb.xp_boost);
  
  if(game && game.equip && game.equip.pet){
    const pet = getPetDef(game.equip.pet);
    if(pet && pet.bonus){
      if(pet.bonus.xp_boost) mult *= (1 + pet.bonus.xp_boost);
      if(pet.bonus.divinity_xp_boost && skillName === 'divinity') mult *= (1 + pet.bonus.divinity_xp_boost);
    }
  }
  if(skillName === 'divinity'){ const _dxp = potionValue('divinity_xp'); if(_dxp) mult *= (1 + _dxp); }   

  if(skillType === 'combat'){
    const combatXpBonus = potionValue('combat_xp_boost');
    mult *= (1 + combatXpBonus);
  } else if(skillType === 'gathering'){
    
    const isRealGathering = skillName === 'woodcutting' || skillName === 'mining' || skillName === 'fishing';
    if(isRealGathering){
      const gatheringXpBonus = potionValue('gathering_xp_boost');
      mult *= (1 + gatheringXpBonus);
    }
  }

  const _gearXp = getGearSkillingBonus().xp;
  if(_gearXp && skillType !== 'combat') mult *= (1 + _gearXp);
  const _wb = getWeatherBonuses();
  if(_wb.xp) mult *= (1 + _wb.xp);
  if(_wb.divinity_xp && skillName === 'divinity') mult *= (1 + _wb.divinity_xp); 
  const _ccXp = getCommunityBonuses().xp; 
  if(_ccXp) mult *= (1 + _ccXp);
  const _cdXp = getCandyBonuses().xp; 
  if(_cdXp) mult *= (1 + _cdXp);
  
  if(skillType !== 'combat'){ const _tx = getHallBonus('sxp'); if(_tx) mult *= (1 + _tx); }
  if(skillName === 'divinity'){ const _td = getHallBonus('div'); if(_td) mult *= (1 + _td); }
  
  if(skillType === 'combat' && window.GUILD){ const _cx = GUILD.blessing('cxp'); if(_cx) mult *= (1 + _cx); }
  if(window.GUILD){ const _gw = GUILD.weekXp(); if(_gw) mult *= (1 + _gw); }
  return mult;
}
function getGearSkillingBonus(skill){
  const out = {prod:0, gath:0, xp:0};
  if(!game || !game.equip) return out;
  for(const [slot, name] of Object.entries(game.equip)){
    if(!name) continue;
    const eq = EQUIPMENT[name];
    if(!eq || (!eq.prodSpeed && !eq.gathSpeed && !eq.skillXp && !eq.skillSpeed)) continue;
    const m = getRarityByTier(game.equippedRarity?.[slot] || 1).mult;
    if(eq.prodSpeed) out.prod += eq.prodSpeed + (m-1)*(eq.prodScale||0);
    if(eq.gathSpeed) out.gath += eq.gathSpeed + (m-1)*(eq.gathScale||0);
    if(eq.skillXp) out.xp += eq.skillXp + (m-1)*(eq.skillXpScale||0);
    if(eq.skillSpeed && skill && eq.skillOf === skill) out.gath += eq.skillSpeed + (m-1)*(eq.skillScale||0);
  }
  if(skill) out.gath += swbSetBonus(skill).speed;
  return out;
}
function talentLevel(id){
  const t = TALENT_BY_ID[id], v = game && game.talents ? +game.talents[id] : 0;
  return t && v > 0 ? Math.min(t.max, Math.floor(v)) : 0;
}
function getTalentBonus(id){ const t = TALENT_BY_ID[id]; return t ? talentLevel(id) * t.per : 0; }
function getHallBonus(id){ return getTalentBonus(id) + (window.GUILD ? GUILD.blessing(id) : 0); }
function getHallDmgMult(){ return _xmFight() ? 1 : 1 + getHallBonus('dmg'); }
function potionKind(stat){ return POTION_KIND[stat] || 'combat'; }
function potionOn(e){
  if(!e || e.candy || !e.stat) return false;
  return e.msLeft > 0 || e.attacksLeft > 0;
}
function getPotion(stat){
  if(!game || !game.activeEffects) return null;
  if(potionKind(stat) === 'combat' && _xmFight()) return null;   
  return game.activeEffects.find(e => e.stat === stat && potionOn(e)) || null;
}
function potionValue(stat){ return getPotion(stat)?.value || 0; }
function potionMsLeft(e){ return e && e.msLeft > 0 ? e.msLeft : 0; }
function _potionFromCharges(e){
  const d = POTIONS[e.name];
  if(!d || !(e.attacksLeft > 0)) return 0;
  return Math.min(Math.round(e.attacksLeft / (d.attacks || 250) * d.duration), d.duration * 1000);
}
function _potionUse(kind, ms, silent){
  if(!game || !game.activeEffects || !(ms > 0)) return false;
  let ended = false;
  for(let i = game.activeEffects.length - 1; i >= 0; i--){
    const e = game.activeEffects[i];
    if(!POTIONS[e.name] || !potionOn(e) || potionKind(e.stat) !== kind) continue;
    if(!(e.msLeft > 0)) e.msLeft = _potionFromCharges(e);
    delete e.attacksLeft;
    e.msLeft -= ms;
    if(e.msLeft <= 0){
      game.activeEffects.splice(i, 1);
      ended = true;
      if(!silent){
        notify(tN('{0} wore off', _nh(getItemDisplay(e.name))), 'info');
        if(e.stat === 'production_speed') recalcProductionSpeed();   
      }
    }
  }
  return ended;
}
function getPetDef(name){
  const base = EVENT_PETS.find(p=>p.name===name) || BOSS_PETS.find(p=>p.name===name) || SKILL_PETS.find(p=>p.name===name) || MONSTER_PETS.find(p=>p.name===name);
  if(base) return base;
  
  for(const p of [...BOSS_PETS, ...SKILL_PETS]){
    if(p.recolor && p.recolor.name===name) return {...p, name:p.recolor.name, icon:p.recolor.icon, isRecolor:true, desc:p.desc+`<br><span style="color:${p.recolor.color||'#a855f7'};font-style:italic">${_recolorLine(p.recolor)}</span>`};
  }
  return null;
}
function equippedSkillPetBonus(skill){
  if(!game || !game.equip || !game.equip.pet) return null;
  const pet = getPetDef(game.equip.pet);
  return (pet && pet.skill === skill && pet.bonus) ? pet.bonus : null;
}
function getPrayerBonuses(){
  const pb = _prayerBonusesRaw(), bd = _petWorksVs() ? _petB('boss_dmg') : 0;
  return bd ? Object.assign({}, pb, {boss_dmg: (pb.boss_dmg || 0) + bd}) : pb;
}
function isUsingMagic(){
  if(_xmFight()) return false;
  const weapon=game.equip.weapon;
  return weapon && EQUIPMENT[weapon]?.magic;
}
function isUsingRanged(){
  if(_xmFight()) return false;   
  const weapon=game.equip.weapon;
  return weapon && EQUIPMENT[weapon]?.ranged;
}
function getCombatStyle(){ return isUsingMagic() ? 'magic' : (isUsingRanged() ? 'ranged' : 'melee'); }
function getPlayerStats(){
  if(_xmFight()) return _xmStats();   
  const base={atk:getLevel(game.skills.attack),str:getLevel(game.skills.strength),def:getLevel(game.skills.defense),rng:getLevel(game.skills.ranged),mag:getLevel(game.skills.magic),lifesteal:0};
  for(const[slot,itemName]of Object.entries(game.equip)){
    if(!itemName)continue;
    const item=EQUIPMENT[itemName];
    if(!item)continue;

    const rarityTier = game.equippedRarity[slot] || 1;
    const rarityMult = getRarityByTier(rarityTier).mult;
    
    if(item.atk)base.atk+=Math.floor(item.atk * rarityMult);
    if(item.str)base.str+=Math.floor(item.str * rarityMult);
    if(item.def)base.def+=Math.floor(item.def * rarityMult);
    if(item.rng)base.rng+=Math.floor(item.rng * rarityMult);
    if(item.rngBonus)base.rng+=Math.floor(item.rngBonus * rarityMult);
    if(item.magic)base.mag+=Math.floor(item.magic * rarityMult);
    if(item.lifesteal)base.lifesteal+=item.lifesteal;
  }
  
  const pb=getPrayerBonuses();
  if(pb.atk)base.atk=base.atk*(1+pb.atk);
  if(pb.str)base.str=base.str*(1+pb.str);
  if(pb.def)base.def=base.def*(1+pb.def);
  if(pb.rng)base.rng=base.rng*(1+pb.rng);
  if(pb.mag)base.mag=base.mag*(1+pb.mag);
  if(pb.rngBonus)base.rng+=pb.rngBonus;

  for(const[slot,itemName]of Object.entries(game.equip)){
    if(!itemName)continue;
    const item=EQUIPMENT[itemName];
    if(!item)continue;
    if(item.magicMult){
      const _rrMult = getRarityByTier(game.equippedRarity[slot] || 1).mult;
      base.mag = base.mag * (item.magicMult + (_rrMult - 1) * (item.magicScale || 0));
    }
    if(item.rangedMult && isUsingRanged()){
      const _qrMult = getRarityByTier(game.equippedRarity[slot] || 1).mult;
      base.rng = base.rng * (item.rangedMult + (_qrMult - 1) * (item.rangedScale || 0));
    }
    if(item.meleeMult && !isUsingRanged() && !isUsingMagic()){
      const _srMult = getRarityByTier(game.equippedRarity[slot] || 1).mult;
      const _mm = item.meleeMult + (_srMult - 1) * (item.meleeScale || 0);
      base.atk = base.atk * _mm;
      base.str = base.str * _mm;
    }
    
    if(item.drPenalty && !isUsingRanged() && !isUsingMagic()) base.drPenalty = (base.drPenalty||0) + item.drPenalty;
  }
  if(pb.lifesteal)base.lifesteal+=pb.lifesteal;

  if(game.equip.pet){
    const pet = getPetDef(game.equip.pet);
    if(pet && pet.bonus){
      if(pet.bonus.atk) base.atk += pet.bonus.atk;
      if(pet.bonus.str) base.str += pet.bonus.str;
      if(pet.bonus.def) base.def += pet.bonus.def;
      if(pet.bonus.rng) base.rng += pet.bonus.rng;
      if(pet.bonus.mag) base.mag += pet.bonus.mag;
      if(pet.bonus.lifesteal) base.lifesteal += pet.bonus.lifesteal;

      const _pm = pet.bonus.min || {};
      if(pet.bonus.atk_pct) base.atk += Math.max(base.atk * pet.bonus.atk_pct, _pm.atk || 0);
      if(pet.bonus.str_pct) base.str += Math.max(base.str * pet.bonus.str_pct, _pm.str || 0);
      if(pet.bonus.def_pct) base.def += Math.max(base.def * pet.bonus.def_pct, _pm.def || 0);
      if(pet.bonus.rng_pct) base.rng += Math.max(base.rng * pet.bonus.rng_pct, _pm.rng || 0);
      if(pet.bonus.mag_pct) base.mag += Math.max(base.mag * pet.bonus.mag_pct, _pm.mag || 0);
    }
  }


  const _mb = getMuseumBonus();
  if(_mb.atk) base.atk = base.atk * (1 + _mb.atk);
  if(_mb.str) base.str = base.str * (1 + _mb.str);
  if(_mb.def) base.def = base.def * (1 + _mb.def);
  if(_mb.rng) base.rng = base.rng * (1 + _mb.rng);
  if(_mb.rngBonus) base.rng += _mb.rngBonus;
  if(_mb.mag) base.mag = base.mag * (1 + _mb.mag);
  if(_mb.lifesteal) base.lifesteal += _mb.lifesteal;
  base.museumDR = (_mb.dr || 0) + getTalentBonus('dr');   

  
  if(game.activeEffects && game.activeEffects.length > 0){
    for(const effect of game.activeEffects){
      if(potionOn(effect)){
        
        if(effect.stat === 'atk') base.atk += effect.value;
        if(effect.stat === 'str') base.str += effect.value;
        if(effect.stat === 'def') base.def += effect.value;
        if(effect.stat === 'rng') base.rng += effect.value;
        if(effect.stat === 'mag' || effect.stat === 'magic') base.mag += effect.value;

        const _potBoost = (stat, pct, flat) => Math.max(stat * pct, flat || 0);
        if(effect.stat === 'atk_pct') base.atk += _potBoost(base.atk, effect.value, effect.flat);
        if(effect.stat === 'str_pct') base.str += _potBoost(base.str, effect.value, effect.flat);
        if(effect.stat === 'def_pct') base.def += _potBoost(base.def, effect.value, effect.flat);
        if(effect.stat === 'rng_pct') base.rng += _potBoost(base.rng, effect.value, effect.flat);
        if(effect.stat === 'mag_pct') base.mag += _potBoost(base.mag, effect.value, effect.flat);
        if(effect.stat === 'lifesteal') base.lifesteal += effect.value;
      }
    }
  }


  const _vs = vampireSetBonus();
  if(_vs.statMult > 1){
    if(isUsingMagic()) base.mag = base.mag * _vs.statMult;
    else if(isUsingRanged()) base.rng = base.rng * _vs.statMult;
    else { base.atk = base.atk * _vs.statMult; base.str = base.str * _vs.statMult; }
    base.lifesteal += _vs.lifesteal;
  }

  return base;
}
function getMaxHit(stats){
  if(stats && stats._xm) return stats._xm;   
  if(isUsingMagic()){
    return Math.floor(stats.mag * 0.70);   
  }
  if(isUsingRanged()){
    return Math.floor(stats.rng * 0.85);
  }
  return Math.floor((stats.atk+stats.str)*0.85);   
}
function getMinHitFrac(){
  if(_xmFight()) return 0.3 + (_xmPet() ? _petB('min_hit') : 0);   
  let lvl;
  if(isUsingMagic()) lvl = getLevel(game.skills.magic);
  else if(isUsingRanged()) lvl = getLevel(game.skills.ranged);
  else lvl = (getLevel(game.skills.attack) + getLevel(game.skills.strength)) / 2;
  let frac = Math.min(0.15, lvl * 0.001);

  if(!isUsingMagic()){
    const w = EQUIPMENT[game.equip && game.equip.weapon];
    if(w && w.minHit) frac += w.minHit;
  }
  frac += _petB('min_hit');   
  return frac;
}
function getMinHit(cap){ return Math.max(1, Math.min(cap, Math.floor(cap * getMinHitFrac()))); }
function getHitRangeVs(m){
  if(_xmMon(m) && !_xmForce){ _xmForce++; _xmFor = m; try { return getHitRangeVs(m); } finally { _xmForce--; _xmFor = null; } }
  if(!m) return null;
  const stats = getPlayerStats();
  const pb = getPrayerBonuses();
  const cap = Math.max(1, getMaxHit(stats) - Math.floor((m.def||0)*0.3));
  const roll = (base) => {
    let d = base;
    if(m.boss && pb.boss_dmg) d = Math.floor(d*(1+pb.boss_dmg));
    d = Math.floor(d*getBestiaryDmgMult(m.name));
    d = Math.floor(d*getWeatherDmgMult()*getCandyDmgMult()*getHallDmgMult());
    d += getPetFlatDmg();
    const hm = window.HUNT && HUNT.dmgMultVs ? HUNT.dmgMultVs(m) : 1;   
    if(hm !== 1) d = Math.floor(d * hm);
    return d;
  };
  return {min: roll(getMinHit(cap)), max: roll(cap)};
}
function _maxIncomingHit(m, stats, pb, netDR, noHunt){
  if(!m || !stats) return 0;
  const defEff = _swingCut(m, stats.def);
  let d = Math.max(Math.max(1, Math.floor(m.str * 0.04)), Math.floor(Math.floor(m.str * 0.58) * (1 - defEff)));
  if(netDR === undefined){
    const pot = getPotion('damage_reduction');
    netDR = ((pb && pb.dmg_reduction)||0) + (pot?.value||0) + (stats.museumDR||0) - ((pb && pb.dmg_increase)||0) - (stats.drPenalty||0);
  }
  if(netDR !== 0) d = Math.max(0, Math.floor(d * (1 - netDR)));
  if(window.HUNT && m === currentFight && m._hon && !noHunt) d = Math.floor(d * HUNT.swingMult());   
  const bd = getBestiaryDefMult(m.name);
  if(bd > 1) d = Math.max(0, Math.floor(d / bd));
  return d;
}
function getPetFlatDmg(){
  if(!game || !game.equip || !game.equip.pet || _xmFight()) return 0;
  const pet = getPetDef(game.equip.pet);
  return (pet && pet.bonus && pet.bonus.flat_dmg) ? pet.bonus.flat_dmg : 0;
}
function getPetWalkSpeed(){
  if(!game || !game.equip || !game.equip.pet) return 0;
  const pet = getPetDef(game.equip.pet);
  return (pet && pet.bonus && pet.bonus.walk_speed) ? pet.bonus.walk_speed : 0;
}
function getPetGoldBoost(){
  if(!game || !game.equip || !game.equip.pet) return 0;
  const pet = getPetDef(game.equip.pet);
  return (pet && pet.bonus && pet.bonus.gold_boost) ? pet.bonus.gold_boost : 0;
}
function getPetBoneDouble(){
  if(!game || !game.equip || !game.equip.pet || !_petWorksVs()) return 0;   
  const pet = getPetDef(game.equip.pet);
  return (pet && pet.bonus && pet.bonus.bone_double) ? pet.bonus.bone_double : 0;
}
function getLuckMultiplier(m){
  const vipStatus = isVipValid();
  let mult=1;
  if(vipStatus.vip && vipStatus.vip2)mult*=1.75; 
  else if(vipStatus.vip2)mult*=1.50; 
  else if(vipStatus.vip)mult*=1.25; 
  const pb=getPrayerBonuses();
  if(pb.luck)mult*=(1+pb.luck);
  
  if(game && game.equip && game.equip.pet && _petWorksVs(m)){
    const pet = getPetDef(game.equip.pet);
    if(pet && pet.bonus && pet.bonus.luck) mult *= (1 + pet.bonus.luck);
  }
  const _tl = getHallBonus('drop'); if(_tl) mult *= (1 + _tl);   
  const _dp = potionValue('drop_rate'); if(_dp) mult *= (1 + _dp);   
  return mult;
}
function vampireSetCount(){
  if(!game || !game.equip) return 0;
  const worn = Object.values(game.equip);
  let n = WORLD_BOSS.gearArmor.filter(g => worn.includes(g)).length;
  if(WORLD_BOSS.gearWeapons.some(w => worn.includes(w))) n++;
  return n;
}
function vampireSetBonus(){
  const n = vampireSetCount();
  if(n >= 6) return {statMult:1.25, lifesteal:0.03, pieces:n};
  if(n >= 3) return {statMult:1.10, lifesteal:0.01, pieces:n};
  return {statMult:1, lifesteal:0, pieces:n};
}
function museumUnlocked(){ return (game.bossesKilled||[]).includes('dungeon_boss'); }
function lodgeUnlocked(){ return (game.bossesKilled||[]).includes('meadow_boss'); }
function getBestiaryBonus(monsterName){
  const kills = (game.killLog||{})[monsterName] || 0;
  const out = {drop:0, dmg:0, def:0, cheer:0, warmth:0, walk:0, label:'', tier:null};

  const xm = _XM_NAMES.has(monsterName);
  if(!lodgeUnlocked()) return out;
  for(const t of BESTIARY_TIERS){
    if(kills >= t.kills){
      out.drop = t.drop || 0;
      out.dmg = xm ? 0 : (t.dmg || 0);
      out.def = xm ? 0 : (t.def || 0);
      out.cheer = xm ? (t.dmg || 0) : 0;
      out.warmth = xm ? (t.def || 0) : 0;
      out.walk = t.walk || 0;
      out.label = t.label;
      out.tier = t;
    }
  }
  return out;
}
function getBestiaryDropMult(monsterName){ return 1 + getBestiaryBonus(monsterName).drop; }
function getBestiaryDmgMult(monsterName){ return 1 + getBestiaryBonus(monsterName).dmg; }
function getBestiaryDefMult(monsterName){ return 1 + getBestiaryBonus(monsterName).def; }
function getZoneWalkReduction(zoneId){
  const mobs = MONSTERS[zoneId] || [];
  let r = 0;
  for(const m of mobs) r += getBestiaryBonus(m.name).walk;
  return Math.min(0.5, r);
}
function getZoneBossWalkReduction(zoneId){
  if(ZONES[zoneId]?.event){
    const boss = (MONSTERS[zoneId] || []).find(m => m.boss);
    return boss && (game.bossesKilled||[]).includes(boss.id) ? 0.10 : 0;
  }
  const zoneList = Object.values(ZONES);
  const i = zoneList.findIndex(z => z.id === zoneId);
  if(i < 0) return 0;
  let cleared = 0;
  for(let j = i; j < zoneList.length; j++){
    if((game.bossesKilled||[]).includes(zoneList[j].bossId)) cleared++;
  }
  return Math.min(0.5, cleared * 0.10);
}
function getZoneWalkReductionTotal(zoneId){ return Math.min(1, getZoneWalkReduction(zoneId) + getZoneBossWalkReduction(zoneId) + ((zoneId === 'winter' && !_xmPet()) ? 0 : getPetWalkSpeed()) + (getPrayerBonuses().walk || 0)); }
function getZoneWalkMult(zoneId){ return 1 - getZoneWalkReductionTotal(zoneId); }
function _fightZoneOf(m){ const id = m && m.id; return (id && Object.entries(MONSTERS).find(([z, mobs]) => Array.isArray(mobs) && mobs.some(x => x.id === id))?.[0]) || game.zone; }
function getMuseumRarity(name){
  let r = (game.bestRarities||{})[name] || 0;
  if((game.inv||{})[name] > 0) r = Math.max(r, 1);
  const tiers = (game.itemRarities||{})[name];
  if(tiers) for(const t in tiers){ if(tiers[t] > 0) r = Math.max(r, +t); }
  const eq = game.equip || {};
  for(const slot in eq){ if(eq[slot] === name) r = Math.max(r, (game.equippedRarity||{})[slot] || 1); }
  return r;
}
function getMuseumBonus(style){
  style = style || getCombatStyle();
  const totals = {atk:0, str:0, def:0, rng:0, mag:0, dr:0, rngBonus:0, lifesteal:0};
  if(!museumUnlocked()) return totals;
  const base = MUSEUM_BASE[style];
  if(base){
    for(const name in EQUIPMENT){
      if(!museumFamilies(name).includes(style)) continue;
      const rarity = getMuseumRarity(name);
      if(rarity <= 0) continue;
      const tierMult = MUSEUM_TIER_MULT[getItemMaterialTier(name)] || 0;
      const rMult = museumRarityFactor(rarity);
      const wMult = museumWeaponMult(name, style);
      for(const stat in base) totals[stat] += base[stat] * tierMult * rMult * wMult;
    }
  }
  for(const stat in totals){
    const cap = stat==='def' ? MUSEUM_DEF_CAP[style] : stat==='dr' ? MUSEUM_DR_CAP[style] : MUSEUM_CAP[stat];
    if(cap != null) totals[stat] = Math.min(cap, totals[stat]);
  }
  return totals;
}
function _isKeptFood(name){ return !!(game && Array.isArray(game.keptFoods) && game.keptFoods.includes(name)); }
function _autoEatFoods(){
  return Object.entries(game.inv)
    .filter(([name, qty]) => qty > 0 && FOOD_HEALS[name] && !_isKeptFood(name) && _foodOk(name))
    .map(([name, qty]) => ({name, qty, heal: FOOD_HEALS[name]}))
    .sort((a, b) => game.foodWorstFirst ? a.heal - b.heal : b.heal - a.heal);
}
function getBestFood(){ return _autoEatFoods()[0] || null; }
function _isKeptAmmo(name){ return !!(game && Array.isArray(game.keptAmmo) && game.keptAmmo.includes(name)); }
function _isKeptAmmoTier(name, tier){ return _isKeptAmmo(name) || !!(game && game.keptAmmoTiers && (game.keptAmmoTiers[name] || []).includes(tier)); }
function _ammoTiers(name){
  const tiers = game.itemRarities && game.itemRarities[name];
  if(!tiers || _isKeptAmmo(name)) return [];
  return Object.keys(tiers).map(Number).filter(t => tiers[t] > 0 && !_isKeptAmmoTier(name, t)).sort((a, b) => game.ammoWorstFirst ? a - b : b - a);
}
function _ammoPickTier(name, worst){
  const ts = _ammoTiers(name);
  return ts.length ? (worst ? Math.min(...ts) : Math.max(...ts)) : undefined;
}
function _dropKeptAmmo(list){
  for(let i = list.length - 1; i >= 0; i--) if(_isKeptAmmo(list[i].name)) list.splice(i, 1);
  return list;
}
function _offlineConsumeAmmo(usingRanged, usingMagic){
  
  if((usingRanged || usingMagic) && EQUIPMENT[game.equip.ammo]?.sigil) _ejectSigilForWeapon({ranged:true});
  
  if(game.equip.ammo && _isKeptAmmoTier(game.equip.ammo, game.equippedRarity?.ammo || 1)){ _ammoOffKept(); if(!game.equip.ammo) return false; }
  const ammo = game.equip.ammo;

  
  if(EQUIPMENT[ammo]?.infinite) return true;

  
  let consumed = false;
  if(game.itemRarities && game.itemRarities[ammo]){
    const availableTiers = _ammoTiers(ammo);

    if(availableTiers.length > 0){
      const tier = availableTiers[0];
      
      if(!game.equippedRarity) game.equippedRarity = {};
      game.equippedRarity.ammo = tier;
      game.itemRarities[ammo][tier]--;
      if(game.itemRarities[ammo][tier] <= 0){
        delete game.itemRarities[ammo][tier];
        if(Object.keys(game.itemRarities[ammo]).length === 0){
          delete game.itemRarities[ammo];
        }
      }
      consumed = true;
    }
  }

  
  if(!consumed && !_isKeptAmmoTier(ammo, 1) && game.inv[ammo] && game.inv[ammo] > 0){
    game.inv[ammo]--;
    if(game.inv[ammo] <= 0) delete game.inv[ammo];
    consumed = true;
  }

  if(consumed) return true;
  return _ammoSwitch(usingRanged, usingMagic);
}
function _slotRune(name){
  game.equip.ammo = name;
  if(!game.equippedRarity) game.equippedRarity = {};
  game.equippedRarity.ammo = 1;
  if(game.inv[name] > 0){ game.inv[name]--; if(game.inv[name] <= 0) delete game.inv[name]; }
}
function _ammoSwitch(usingRanged, usingMagic){
  
  let foundReplacement = false;

  if(usingRanged){
    
    const availableArrows = [];
    const dir = game.ammoWorstFirst ? 1 : -1;

    
    if(game.itemRarities){
      for(const [arrowName, tiers] of Object.entries(game.itemRarities)){
        const eq = EQUIPMENT[arrowName];
        if(eq && eq.slot === 'ammo' && eq.rngBonus){
          const tierNums = _ammoTiers(arrowName);
          if(tierNums.length > 0){
            const pickedTier = game.ammoWorstFirst ? Math.min(...tierNums) : Math.max(...tierNums);
            availableArrows.push({name: arrowName, bonus: eq.rngBonus, tier: pickedTier});
          }
        }
      }
    }

    
    for(const [arrowName, qty] of Object.entries(game.inv)){
      if(qty > 0 && !_isKeptAmmoTier(arrowName, 1)){
        const eq = EQUIPMENT[arrowName];
        if(eq && eq.slot === 'ammo' && eq.rngBonus){
          availableArrows.push({name: arrowName, bonus: eq.rngBonus, tier: 1});
        }
      }
    }

    _dropKeptAmmo(availableArrows);
    availableArrows.sort((a, b) => {
      if(a.bonus !== b.bonus) return (a.bonus - b.bonus) * dir;
      return (a.tier - b.tier) * dir;
    });

    if(availableArrows.length > 0){
      game.equip.ammo = availableArrows[0].name;
      game.equippedRarity.ammo = availableArrows[0].tier;
      foundReplacement = true;
      console.log(`Switched to ${availableArrows[0].name} (tier ${availableArrows[0].tier})`);
    }
  } else if(usingMagic){
    
    const availableSpells = [];
    const dir = game.ammoWorstFirst ? 1 : -1;

    
    if(game.itemRarities){
      for(const [spellName, tiers] of Object.entries(game.itemRarities)){
        const eq = EQUIPMENT[spellName];
        if(eq && eq.slot === 'ammo' && eq.magicMult && !eq.infinite){
          const tierNums = _ammoTiers(spellName);
          if(tierNums.length > 0){
            const pickedTier = game.ammoWorstFirst ? Math.min(...tierNums) : Math.max(...tierNums);
            availableSpells.push({name: spellName, bonus: eq.magicMult, tier: pickedTier});
          }
        }
      }
    }

    
    for(const [spellName, qty] of Object.entries(game.inv)){
      if(qty > 0 && !_isKeptAmmoTier(spellName, 1)){
        const eq = EQUIPMENT[spellName];
        if(eq && eq.slot === 'ammo' && eq.magicMult && !eq.infinite){
          availableSpells.push({name: spellName, bonus: eq.magicMult, tier: 1});
        }
      }
    }

    _dropKeptAmmo(availableSpells);
    
    const simAvailRunes = (game.unlockedRunes || [])
      .map(rn => ({name: rn, mult: EQUIPMENT[rn]?.magicMult || 0}))
      .filter(r => r.mult > 0)
      .sort((a, b) => b.mult - a.mult);
    const simBestRune = simAvailRunes[0] || null;
    const simBestRuneMult = simBestRune ? simBestRune.mult : 0;

    
    const simCandidates = simBestRune
      ? availableSpells.filter(s => s.bonus > simBestRuneMult)
      : availableSpells;
    simCandidates.sort((a, b) => {
      if(a.bonus !== b.bonus) return (a.bonus - b.bonus) * dir;
      return (a.tier - b.tier) * dir;
    });

    if(simCandidates.length > 0){
      game.equip.ammo = simCandidates[0].name;
      game.equippedRarity.ammo = simCandidates[0].tier;
      foundReplacement = true;
    } else if(simBestRune){
      _slotRune(simBestRune.name);
      foundReplacement = true;
    }
  }

  if(!foundReplacement && EQUIPMENT[game.equip.ammo]?.infinite){
    foundReplacement = true;
  }
  if(!foundReplacement){
    
    game.equip.ammo = null;
    delete game.equippedRarity.ammo;
    return false;
  }
  return true;
}
function _ammoStep(quiet){
  const usingRanged = isUsingRanged();
  const usingMagic = isUsingMagic();
  
  if((usingRanged || usingMagic) && EQUIPMENT[game.equip.ammo]?.sigil) _ejectSigilForWeapon({ranged:true});
  
  if((usingRanged || usingMagic) && game.equip.ammo && _isKeptAmmoTier(game.equip.ammo, game.equippedRarity.ammo || 1)) _ammoOffKept();
  if(usingRanged){
    const ammo = game.equip.ammo;
    if(!ammo){
      return tN('No arrows equipped!');
    }

    const currentTier = game.equippedRarity.ammo || 1;

    game.equip.ammo = null;
    delete game.equippedRarity.ammo;

    let foundReplacement = false;

    if(game.itemRarities && game.itemRarities[ammo]){
      const availableTiers = _ammoTiers(ammo);

      if(availableTiers.length > 0){
        const nextTier = availableTiers[0];

        game.itemRarities[ammo][nextTier]--;
        if(game.itemRarities[ammo][nextTier] <= 0){
          delete game.itemRarities[ammo][nextTier];
          if(Object.keys(game.itemRarities[ammo]).length === 0){
            delete game.itemRarities[ammo];
          }
        }

        game.equip.ammo = ammo;
        game.equippedRarity.ammo = nextTier;
        foundReplacement = true;

        if(!quiet) updateEquippedAmmoSlot(ammo, nextTier);
      }
    }

    if(!foundReplacement && !_isKeptAmmoTier(ammo, 1) && game.inv[ammo] && game.inv[ammo] > 0){
      game.inv[ammo]--;
      if(game.inv[ammo] <= 0) delete game.inv[ammo];

      game.equip.ammo = ammo;
      game.equippedRarity.ammo = 1;
      foundReplacement = true;

      if(!quiet) updateEquippedAmmoSlot(ammo, 1);
    }
    
    if(!foundReplacement){
      
      const availableArrows = [];

      if(game.itemRarities){
        for(const [arrowName, tiers] of Object.entries(game.itemRarities)){
          const eq = EQUIPMENT[arrowName];
          if(eq && eq.slot === 'ammo' && eq.rngBonus){
            const usable = _ammoTiers(arrowName);
            if(usable.length){
              availableArrows.push({name: arrowName, bonus: eq.rngBonus, tier: Math.max(...usable), hasRarity: true});
            }
          }
        }
      }

      
      for(const [arrowName, qty] of Object.entries(game.inv)){
        if(qty > 0 && !_isKeptAmmoTier(arrowName, 1)){
          const eq = EQUIPMENT[arrowName];
          if(eq && eq.slot === 'ammo' && eq.rngBonus){
            availableArrows.push({name: arrowName, bonus: eq.rngBonus, tier: 1, hasRarity: false});
          }
        }
      }
      
      _dropKeptAmmo(availableArrows);
      
      availableArrows.sort((a, b) => {
        const dir = game.ammoWorstFirst ? 1 : -1;
        if(a.bonus !== b.bonus) return (a.bonus - b.bonus) * dir;
        return (a.tier - b.tier) * dir;
      });
      
      if(availableArrows.length > 0){
        const nextArrow = availableArrows[0];
        
        if(nextArrow.hasRarity){
          
          game.itemRarities[nextArrow.name][nextArrow.tier]--;
          if(game.itemRarities[nextArrow.name][nextArrow.tier] <= 0){
            delete game.itemRarities[nextArrow.name][nextArrow.tier];
            if(Object.keys(game.itemRarities[nextArrow.name]).length === 0){
              delete game.itemRarities[nextArrow.name];
            }
          }
        } else {
          
          game.inv[nextArrow.name]--;
          if(game.inv[nextArrow.name] <= 0) delete game.inv[nextArrow.name];
        }
        
        game.equip.ammo = nextArrow.name;
        game.equippedRarity.ammo = nextArrow.tier;
        foundReplacement = true;

        if(!quiet) updateEquippedAmmoSlot(nextArrow.name, nextArrow.tier);
      }
    }
    
    if(!foundReplacement){
      return tN('Out of arrows!');
    }
  }

  if(usingMagic){
    const spell = game.equip.ammo;
    if(!spell){
      return tN('No spell equipped!');
    }

    const spellDef = EQUIPMENT[spell];
    if(!spellDef || !spellDef.infinite){
      const currentSpellTier = game.equippedRarity?.ammo || 1;
      let consumed = false;
      
      if(game.itemRarities && game.itemRarities[spell] && game.itemRarities[spell][currentSpellTier] > 0){
        game.itemRarities[spell][currentSpellTier]--;
        if(game.itemRarities[spell][currentSpellTier] <= 0){
          delete game.itemRarities[spell][currentSpellTier];
          if(Object.keys(game.itemRarities[spell]).length === 0) delete game.itemRarities[spell];
        }
        consumed = true;
      }
      
      if(!consumed && game.inv[spell] && game.inv[spell] > 0){
        game.inv[spell]--;
        if(game.inv[spell] <= 0) delete game.inv[spell];
        consumed = true;
      }
      
      if(game.inv[spell] !== undefined && isNaN(game.inv[spell])) delete game.inv[spell];
    }

    if(!quiet && currentTab === 'items'){
      render();
    }

    if(spellDef && spellDef.infinite){
      
    } else if(_ammoTiers(spell).length || (!_isKeptAmmoTier(spell, 1) && game.inv[spell] > 0)){

      const _t = _ammoTiers(spell);
      if(_t.length) game.equippedRarity.ammo = _t[0];
    } else {
    
    game.equip.ammo = null;

    let foundReplacement = false;
    const availableSpells = [];
    
    if(game.itemRarities){
      for(const [spellName, tiers] of Object.entries(game.itemRarities)){
        const eq = EQUIPMENT[spellName];
        if(eq && eq.slot === 'ammo' && eq.magicMult && !eq.infinite){
          const tierNums = _ammoTiers(spellName);
          if(tierNums.length > 0){
            const pickedTier = game.ammoWorstFirst ? Math.min(...tierNums) : Math.max(...tierNums);
            availableSpells.push({name: spellName, bonus: eq.magicMult, tier: pickedTier, hasRarity: true});
          }
        }
      }
    }
    
    for(const [name, qty] of Object.entries(game.inv)){
      if(qty > 0 && !_isKeptAmmoTier(name, 1)){
        const eq = EQUIPMENT[name];
        if(eq && eq.slot === 'ammo' && eq.magicMult && !eq.infinite){
          availableSpells.push({name, bonus: eq.magicMult, tier: 1, hasRarity: false});
        }
      }
    }
    _dropKeptAmmo(availableSpells);
    
    const availableRunes = (game.unlockedRunes || [])
      .map(rn => ({name: rn, mult: EQUIPMENT[rn]?.magicMult || 0}))
      .filter(r => r.mult > 0)
      .sort((a, b) => b.mult - a.mult);
    const bestRune = availableRunes[0] || null;
    const bestRuneMult = bestRune ? bestRune.mult : 0;

    
    const candidateSpells = bestRune
      ? availableSpells.filter(s => s.bonus > bestRuneMult)
      : availableSpells;
    candidateSpells.sort((a, b) => game.ammoWorstFirst ? a.bonus - b.bonus : b.bonus - a.bonus);

    if(candidateSpells.length > 0){
      const next = candidateSpells[0];
      game.equip.ammo = next.name;
      game.equippedRarity.ammo = next.tier;
      foundReplacement = true;
    } else if(bestRune){
      
      _slotRune(bestRune.name);
      foundReplacement = true;
      if(!quiet) updateEquippedAmmoSlot(bestRune.name, 1);
    }

    if(!foundReplacement){
      return tN('Out of spells!');
    }
    } 
  }
  return null;
}
function _petWorksVs(m){ return !(m ? _xmMon(m) : _xmFight()) || _xmPet(); }
function _xmPet(){ return !!(game && game.equip && game.equip.pet && XMAS_WINTER_PETS.has(game.equip.pet)); }
function _petRegen(){ return _xmFight() ? _xmPetRegen() : _petB('hp_per_tick'); }
function _xmPetRegen(){ const r = _xmPet() ? _petB('hp_per_tick') : 0; return r ? Math.max(1, Math.round(r * ((game && game.maxHp) || 100) / 1000)) : 0; }
function _recolorLine(r){ const d = r.desc || 'Something altered it along the way...'; return (r.chance != null && typeof tMisc === 'function') ? tMisc(d) : d; }
function _prayerBonusesRaw(){
  if(!game.activePrayer)return {};
  const prayer=[...PRAYERS,...TOME_UNLOCKED_PRAYERS].find(p=>p.id===game.activePrayer);
  if(!prayer)return {};

  if(_xmFight() && !prayer.winter)return {};
  const divinityLv=getLevel(game.skills.divinity);
  if(divinityLv<prayer.level)return {};

  const bp = _xmFight() ? 0 : (equippedSkillPetBonus('divinity')?.blessing_power || 0);
  if(!bp) return prayer.effect;
  const boosted = {};
  for(const k in prayer.effect){ boosted[k] = (k === 'dmg_increase') ? prayer.effect[k] : prayer.effect[k] * (1 + bp); }
  return boosted;
}
function _petB(key){ if(!game || !game.equip || !game.equip.pet) return 0; const p = getPetDef(game.equip.pet); return (p && p.bonus && p.bonus[key]) || 0; }
function _swingPen(m, def){ return m.atk / (m.atk + def * 0.43); }
function _swingCut(m, def){ return (m.cutK && _xmMon(m)) ? 1 - m.cutK / (m.cutK + def / XMAS_WARMTH_DEF) : (def * 0.25) / (def * 0.25 + 100 + m.str * 0.20); }
function _xmMon(m){ return !!(m && m.id && (m.id === 'winter_boss' || m.id.startsWith('x_'))); }
function _isXmasFood(name){ return name === 'Sugar Cookies' || name === 'Yule Log' || name === 'Roast Turkey'; }
function _foodOk(name){ return !_xmFight() || _isXmasFood(name); }
function _foodHeal(heal){ const k = 1 + _petB('food_heal'); return _xmFight() ? Math.max(1, Math.round(heal * k * ((game && game.maxHp) || 100) / 400)) : Math.round(heal * k); }
// The manual museum input is the already computed bonus shown in the game.
const collectionMuseumBonus=getMuseumBonus;
getMuseumBonus=()=>env.museum || collectionMuseumBonus();
// Headless adapter: original active combat tick, original math and ammo order.
// Only presentation, timers, persistence and reward delivery are replaced.
let currentFight=null, currentTab='combat', isProcessingDeath=false, fightInterval=1, pending=null;
let _fightSerial=0, _pendingKill=null;
const performance={now:()=>env.now||1};
const swbSetBonus=()=>({speed:0});
const monsterElement={classList:{contains:()=>false,add(){}},style:{}};
const window={GUILD:{blessing:id=>env.guild?.[id]||0,weekXp:()=>env.guildXP||0}};
const TALENT_BY_ID=Object.fromEntries(TALENTS.map(t=>[t.id,t]));
window.HUNT={onTickStart(){},hitMult:()=>({m:(env.hunt?.().damage||1)*(env.heart&&Math.random()<.15?1.1:1),heart:false}),dmgMultVs:()=>env.hunt?.().damage||1,swingMult:()=>env.hunt?.().incoming||1,onFall:()=>env.onHuntFall?.(currentFight)};
const HUNT=window.HUNT,GUILD=window.GUILD;
// Headless world-boss state is per attempt and never touches game persistence.
const wbState=()=>env.worldBossState||(env.worldBossState={dmg:0,week:0});
const _wbUpdateArenaDom=()=>{};
const endWorldBossAttempt=reason=>{env.stop=reason==='died'?'death':'complete';currentFight=null;};
const document={querySelector:s=>s==='.monster-display-icon'?monsterElement:null,querySelectorAll:()=>[],activeElement:null};
const Math=Object.create(globalThis.Math); Math.random=()=>env.random ? env.random() : globalThis.Math.random();
const rand=(a,b)=>globalThis.Math.floor(Math.random()*(b-a+1))+a;
const noop=()=>{};
const _fightFoodRefresh=noop, _noFoodHtml=()=>'';
const sfxCombat=noop;
const updateCombatSessionDisplay=noop,renderTab=noop,updateEquippedAmmoSlot=noop,updateFoodCountInDOM=noop,triggerCombatEffect=noop,triggerEnemyAttackFX=noop,updateHeader=noop,updateStatusBanner=noop,render=noop,saveGame=noop,autoEatWithDelay=noop,recalcProductionSpeed=noop;
const getItemDisplay=x=>x,tN=x=>x,_nh=x=>x;
const showDamage=(n,kind)=>env.onDamage?.(n,kind);
const notify=(message)=>{if(message==='Out of arrows!' || message==='Out of spells!' || message==='No arrows equipped!' || message==='No spell equipped!') env.stop='ammo';};
const showOfflineModal=()=>{env.stop='death';};
const endFight=()=>{env.stop=env.stop || (game.hp<=0?'death':'stopped');currentFight=null;};
const onMonsterKill=m=>env.onKill?.(m);
const _payPendingKill=()=>{const monster=_pendingKill;_pendingKill=null;if(monster)onMonsterKill(monster);};
const clearInterval=noop;
const setInterval=()=>1;
const setTimeout=(fn,delay)=>{pending={fn,delay};return 1;};
const tickPotionEffects=()=>{const count=game.activeEffects.length; game.activeEffects=game.activeEffects.filter(e=>potionOn(e)||(e.expiresAt>serverNow()));return count!==game.activeEffects.length;};
function fightTick(){
  if(!currentFight)return;

  if(isProcessingDeath){
    return;
  }
  if(window.HUNT) HUNT.onTickStart();

  
  if(game.sessionLoot && game.sessionLoot.startTime){
    game.sessionLoot.activeTicks = (game.sessionLoot.activeTicks || 0) + 1;
  }

  updateCombatSessionDisplay();

  if(currentFight.currentHp <= 0){
    if(fightInterval){
      clearInterval(fightInterval);
      fightInterval = null;
    }
    return;
  }

  const monsterIcon = document.querySelector('.monster-display-icon');
  if(monsterIcon && monsterIcon.classList.contains('monster-death')){
    if(fightInterval){
      clearInterval(fightInterval);
      fightInterval = null;
    }
    return; 
  }

  if(game.activeEffects && game.activeEffects.length > 0){
    const _expired = tickPotionEffects();
    
    if(_expired && currentTab === 'combat') renderTab('combat');
    else if(_expired) window._fxEnded = true;
  }
  
  const pb=getPrayerBonuses();

  const _ammoErr = _ammoStep(false);
  if(_ammoErr){ notify(_ammoErr,'error'); endFight(); return; }

  const bestFood = getBestFood();
  if(game.autoEat && bestFood){
    const thresholdHp = Math.floor(game.maxHp * (game.autoEatThreshold / 100));
    if(game.hp <= thresholdHp || game.hp <= _maxIncomingHit(currentFight, getPlayerStats(), pb)){
      game.inv[bestFood.name]--;
      if(game.inv[bestFood.name]<=0) delete game.inv[bestFood.name];
      const _heal = _foodHeal(bestFood.heal);   
      const healed = Math.min(_heal, game.maxHp - game.hp);
      game.hp = Math.min(game.maxHp, game.hp + _heal);
      if(healed > 0) showDamage(healed, 'heal');
      if(game.sessionLoot && game.sessionLoot.startTime) game.sessionLoot.foodEaten = (game.sessionLoot.foodEaten||0) + 1;

      if(currentTab === 'items'){
        updateFoodCountInDOM(bestFood.name, game.inv[bestFood.name]);
      }
      
      _fightFoodRefresh();
      
      const foodDisplay = document.querySelector('[data-food-display]');
      if(foodDisplay){
        const foodList = _autoEatFoods();

        const currentFood = foodList[0];
        const nextFood = foodList[1];

        if(!currentFood){
          foodDisplay.innerHTML = _noFoodHtml();
        } else {
          const currentIcon = foodDisplay.querySelector('[data-current-food-icon]');
          const currentName = foodDisplay.querySelector('[data-current-food-name]');
          const currentQty = foodDisplay.querySelector('[data-current-food-qty]');
          
          if(currentIcon) currentIcon.innerHTML = itemIcon(currentFood.name, 16);
          if(currentName) currentName.textContent = getItemDisplay(currentFood.name);
          if(currentQty) currentQty.textContent = `${currentFood.qty}x · +${_foodHeal(currentFood.heal)} HP`;
          
          const nextFoodRow = foodDisplay.querySelector('[data-next-food-row]');
          if(nextFood){
            if(nextFoodRow){
              const nextIcon = nextFoodRow.querySelector('[data-next-food-icon]');
              const nextName = nextFoodRow.querySelector('[data-next-food-name]');
              const nextQty = nextFoodRow.querySelector('[data-next-food-qty]');
              
              if(nextIcon) nextIcon.innerHTML = itemIcon(nextFood.name, 16);
              if(nextName) nextName.textContent = getItemDisplay(nextFood.name);
              if(nextQty) nextQty.textContent = `${nextFood.qty}x · +${_foodHeal(nextFood.heal)} HP`;
            } else {
              const newRow = document.createElement('div');
              newRow.setAttribute('data-next-food-row', '');
              newRow.style.cssText = 'display:flex;align-items:center;gap:6px';
              newRow.innerHTML = `
                <span style="font-size:9px;color:var(--dim);min-width:40px">${tMisc('Next:')}</span>
                <span data-next-food-icon>${itemIcon(nextFood.name, 16)}</span>
                <span style="font-size:10px;color:var(--muted);font-weight:600;flex:1" data-next-food-name>${getItemDisplay(nextFood.name)}</span>
                <span style="font-size:9px;color:var(--dim)" data-next-food-qty>${nextFood.qty}x · +${_foodHeal(nextFood.heal)} HP</span>
              `;
              foodDisplay.appendChild(newRow);
            }
          } else if(nextFoodRow){
            nextFoodRow.remove();
          }
        }
      }
    }
  }

  let totalRegen = 0;
  if(game.equip.pet && game.hp < game.maxHp) totalRegen += _petRegen();
  if(pb.hp_regen && game.hp < game.maxHp) totalRegen += Math.floor(pb.hp_regen);
  if(totalRegen > 0 && game.hp < game.maxHp){
    game.hp = Math.min(game.maxHp, game.hp + totalRegen);
    showDamage(totalRegen, 'heal');
  }
  
  const stats=getPlayerStats();
  const maxHit=getMaxHit(stats);

  let lifestealPct=stats.lifesteal;

  if(currentFight.currentHp <= 0 || isProcessingDeath){
    if(fightInterval){
      clearInterval(fightInterval);
      fightInterval = null;
    }
    return;
  }

  
  if(currentFight.currentHp <= 0 || isProcessingDeath){
    if(fightInterval){
      clearInterval(fightInterval);
      fightInterval = null;
    }
    return;
  }

  const _hitCap=Math.max(1,maxHit-Math.floor(currentFight.def*0.3));
  let baseDmg=rand(getMinHit(_hitCap),_hitCap);
  if(currentFight.boss&&pb.boss_dmg){
    baseDmg=Math.floor(baseDmg*(1+pb.boss_dmg));
  }
  baseDmg=Math.floor(baseDmg*getBestiaryDmgMult(currentFight.name));
  baseDmg=Math.floor(baseDmg*getWeatherDmgMult()*getCandyDmgMult()*getHallDmgMult()); 
  baseDmg+=getPetFlatDmg(); 
  const _hunt = window.HUNT ? HUNT.hitMult() : null;   
  if(_hunt && _hunt.m !== 1) baseDmg = Math.floor(baseDmg * _hunt.m);
  currentFight.currentHp-=baseDmg;
  showDamage(baseDmg,'dealt',_hunt && _hunt.heart ? '#a3e635' : null);
  const _fxStyle = _xmCls() || game.combatStyle || 'melee';   
  if(game.combatEffects!==false) triggerCombatEffect(_fxStyle, baseDmg);
  if(currentTab==='combat') sfxCombat(_fxStyle);   

  
  if(lifestealPct>0&&game.hp<game.maxHp){
    const lifestealAmt=Math.max(1,Math.ceil(baseDmg*lifestealPct));
    game.hp=Math.min(game.maxHp,game.hp+lifestealAmt);
    showDamage(lifestealAmt,'lifesteal');
  }


  if(currentFight._worldBoss){
    const _wb = wbState();
    if(window._wbAttemptWeek && _wb.week !== window._wbAttemptWeek){ endWorldBossAttempt('done'); return; }
    _wb.dmg += baseDmg;
    window._wbAttemptDmg = (window._wbAttemptDmg||0) + baseDmg;
    currentFight.currentHp = Math.max(1, currentFight.currentHp);
    window._wbTicksLeft = (window._wbTicksLeft || 0) - 1;
    _wbUpdateArenaDom();
    if(window._wbTicksLeft <= 0){ endWorldBossAttempt('done'); return; }
  }

  
  if(currentFight.currentHp<=0 && !currentFight._worldBoss){
    
    isProcessingDeath = true;

    const _killAt = performance.now();

    currentFight.currentHp = 0;

    if(fightInterval){
      clearInterval(fightInterval);
      fightInterval = null;
    }

    const monsterHpBar = document.querySelector('.monster-hp-fill');
    if(monsterHpBar){
      monsterHpBar.style.width = '0%';
    }
    const monsterHpText = document.querySelector('.monster-hp-text');
    if(monsterHpText){
      monsterHpText.textContent = '0 / ' + currentFight.hp;
    }

    const monsterIcon = document.querySelector('.monster-display-icon');
    if(monsterIcon && currentTab === 'combat'){
      monsterIcon.classList.add('monster-death');
      sfxCombat('kill');
      
      if(game.combatEffects !== false){
        const fxArena = document.getElementById('combat-fx-arena');
        if(fxArena){
          const cx = fxArena.offsetWidth/2;
          const cy = monsterIcon.offsetTop + monsterIcon.offsetHeight/2;
          _spawnKillFX(fxArena, cx, cy);
        }
      }
      const _ser = _fightSerial;
      _pendingKill = currentFight;
      setTimeout(() => {
        
        _payPendingKill();
        if(_fightSerial !== _ser) return;   
        
        if(game.autoFight){
          
          const delay = (1000 + Math.random() * 1000) * getZoneWalkMult(_fightZoneOf(currentFight));

          if(delay >= 250){
            const monsterName = document.querySelector('.monster-display-name');
            const monsterIcon = document.querySelector('.monster-display-icon');
            if(monsterName){
              monsterName.textContent = tHud('Walking to next monster...');
              monsterName.style.color = 'var(--dim)';
            }
            if(monsterIcon){
              monsterIcon.style.opacity = '0.3'; 
            }
          }
          setTimeout(() => {
            if(_fightSerial !== _ser) return;   
            isProcessingDeath = false;
            if(!currentFight) return; 
            if(fightInterval){ clearInterval(fightInterval); fightInterval = null; }   
            currentFight={...currentFight,currentHp:currentFight.hp};
            fightInterval=setInterval(fightTick,600);
            
            const monsterIcon = document.querySelector('.monster-display-icon');
            if(monsterIcon) monsterIcon.style.opacity = '1';
            updateHeader();
            updateStatusBanner();
            if(currentTab==='combat')renderTab('combat');
          }, Math.max(0, _killAt + 800 + delay - performance.now()));
        }else{
          isProcessingDeath = false;
          endFight();
          updateHeader();
          updateStatusBanner();
          if(currentTab==='combat')renderTab('combat');
        }
      }, 800); 
      return;
    } else {
      
      onMonsterKill(currentFight);
      if(game.autoFight){
        
        const delay = 800 + (1000 + Math.random() * 1000) * getZoneWalkMult(_fightZoneOf(currentFight)), _ser = _fightSerial;
        setTimeout(() => {
          if(_fightSerial !== _ser) return;   
          isProcessingDeath = false;
          if(!currentFight) return; 
          if(fightInterval){ clearInterval(fightInterval); fightInterval = null; }
          currentFight={...currentFight,currentHp:currentFight.hp};
          fightInterval=setInterval(fightTick,600);

          if(currentTab==='combat') renderTab('combat');
        }, Math.max(0, _killAt + delay - performance.now()));
      }else{
        isProcessingDeath = false;
        endFight();
      }
      updateHeader();
      updateStatusBanner();
      if(currentTab==='combat')renderTab('combat');
      return;
    }
  }

  let penetrationChance = _swingPen(currentFight, stats.def);
  let attackPenetrates = Math.random() < penetrationChance;
  
  let eDmg = 0;
  let _rawEDmg = 0;
  if (attackPenetrates) {
    
    const rollMin = Math.floor(currentFight.str * 0.42);
    const rollMax = Math.floor(currentFight.str * 0.58);
    let defEffectiveness = _swingCut(currentFight, stats.def);
    const floorDmg = Math.max(1, Math.floor(currentFight.str * 0.04));
    const roll = rand(rollMin, rollMax);
    eDmg = Math.max(floorDmg, Math.floor(roll * (1 - defEffectiveness)));
    if(window.HUNT && currentFight._hon) eDmg = Math.max(1, Math.floor(eDmg * HUNT.swingMult()));   
    _rawEDmg = eDmg; 

    const _potionDR = getPotion('damage_reduction');
    const _netDR = (pb.dmg_reduction||0) + (_potionDR?.value||0) + (stats.museumDR||0) - (pb.dmg_increase||0) - (stats.drPenalty||0);
    if(_netDR !== 0){
      eDmg = Math.max(0, Math.floor(eDmg * (1 - _netDR)));
    }
  }
  
  const _bestDef = getBestiaryDefMult(currentFight.name);
  if(_bestDef > 1) eDmg = Math.max(0, Math.floor(eDmg / _bestDef));
  game.hp-=eDmg;
  const _shieldedAmt = Math.max(0, _rawEDmg - eDmg);
  if(eDmg>0) showDamage(eDmg,'taken');
  if(_shieldedAmt>0) showDamage(_shieldedAmt,'shield');
  else if(eDmg===0) showDamage(0,'shield');
  if(game.combatEffects!==false) triggerEnemyAttackFX();
  if(currentTab==='combat' && (_xmCls() || game.combatStyle)!=='magic') sfxCombat(eDmg===0 ? 'block' : _shieldedAmt>0 ? 'shield' : 'hurt', null, eDmg/game.maxHp);   


  if(game.hp<=0 && currentFight._worldBoss){
    game.hp=0;
    endWorldBossAttempt('died'); 
    render();
    return;
  }

  
  if(game.hp<=0 && window.HUNT && HUNT.onFall()) return;

  
  if(game.hp<=0){
    game.hp=0;
    isProcessingDeath = true;

    if(game.sessionLoot.startTime){
      const elapsed = Date.now() - game.sessionLoot.startTime;
      const deathResults = {
        died: true,
        activeDeath: true,
        diedAfter: elapsed,
        time: elapsed,
        kills: game.sessionLoot.kills || 0,
        gold: game.sessionLoot.gold || 0,
        xp: {},
        items: game.sessionLoot.items || {},
        itemRarities: game.sessionLoot.itemRarities || {}
      };

      if(game.sessionLoot.xp > 0){
        if(isUsingMagic()){
          deathResults.xp.magic = Math.floor(game.sessionLoot.xp);
          deathResults.xp.defense = Math.floor(game.sessionLoot.xp * 0.7);
        } else if(isUsingRanged()){
          deathResults.xp.ranged = Math.floor(game.sessionLoot.xp);
          deathResults.xp.defense = Math.floor(game.sessionLoot.xp * 0.7);
        } else {
          deathResults.xp.attack = Math.floor(game.sessionLoot.xp);
          deathResults.xp.strength = Math.floor(game.sessionLoot.xp);
          deathResults.xp.defense = Math.floor(game.sessionLoot.xp * 0.7);
        }
      }
      
      showOfflineModal(deathResults);

      game.sessionLoot = {gold:0,kills:0,items:{},itemRarities:{},xp:0,activeTicks:0,foodEaten:0,startTime:null};
    } else {
      notify(tN('You died!'),'error');
    }
    
    endFight();
    
    game.hp=Math.max(1, Math.floor(game.maxHp * 0.1));

    
    setTimeout(autoEatWithDelay, 500);

    const _deathActiveEl = document.activeElement;
    if(_deathActiveEl && (_deathActiveEl.tagName === 'INPUT' || _deathActiveEl.tagName === 'TEXTAREA')){
      updateHeader();
      updateStatusBanner();
    } else {
      render();
    }
    return;
  }
  
  updateHeader();
  updateStatusBanner();
  
  if(currentTab==='combat'){
    const potionContainer = document.querySelector('#combat-potion-tracker');
    if(potionContainer){
      potionContainer.innerHTML = renderPotionTracker();
    }
    
    const monsterHpBar = document.querySelector('.monster-hp-fill');
    if(monsterHpBar && currentFight && !currentFight._worldBoss){
      const hpPct = Math.max(0, (currentFight.currentHp / currentFight.hp) * 100);
      monsterHpBar.style.width = hpPct + '%';
    }
    
    const monsterHpText = document.querySelector('.monster-hp-text');
    if(monsterHpText && currentFight && !currentFight._worldBoss){
      monsterHpText.textContent = `${Math.max(0, Math.floor(currentFight.currentHp))} / ${currentFight.hp}`;
    }
  }

  if(currentTab==='items' && game.equip.ammo){
    const ammoName = game.equip.ammo;
    const tiers = game.itemRarities?.[ammoName];
    const total = (tiers ? Object.values(tiers).reduce((a,b)=>a+b,0) : 0) + (game.inv[ammoName]||0);
    document.querySelectorAll('.inv-item .item-name, .inv-item-group .item-name').forEach(nameEl => {
      const t = nameEl.textContent.trim();
      if(t === ammoName || t === getItemDisplay(ammoName) || t.endsWith(' ' + ammoName)){
        const qtyEl = nameEl.parentElement.querySelector('.item-qty');
        if(qtyEl) qtyEl.textContent = total > 0 ? 'x' + total : '';
      }
    });
  }
  saveGame();
}
function beginFight(m){_fightSerial++;_pendingKill=null;currentFight={...m,currentHp:m.hp};if(env.hunt?.().enabled)currentFight._hon=true;isProcessingDeath=false;pending=null;if(m._worldBoss)window._wbTicksLeft=m.attemptTicks;}
function activeStep(){pending=null;fightTick();return {delay:pending?.delay||0,dead:env.stop==='death',monsterHp:currentFight?.currentHp||0};}
function resumeFight(){const p=pending;pending=null;if(p) p.fn();return {delay:pending?.delay||0,pending:!!pending};}
function autoEquip(style){
  const window={},tMisc=x=>x,tSkill=x=>x,notify=noop;
function equipBestGear(style){
  game.combatStyle = style;
  if(style==='melee') window._tutMeleePressed = true;


  const savedPet = game.equip.pet;


  for(const slot of Object.keys(game.equip)){
    if(slot === 'pet') continue;
    if(game.equip[slot]){
      const item = game.equip[slot];
      const tier = game.equippedRarity[slot] || 1;

      if(itemHasRarity(item)){
        if(!game.itemRarities[item]) game.itemRarities[item] = {};
        game.itemRarities[item][tier] = (game.itemRarities[item][tier]||0)+1;
      } else {
        game.inv[item]=(game.inv[item]||0)+1;
      }

      game.equip[slot]=null;
      delete game.equippedRarity[slot];
    }
  }

  const available = [];

  if(game.itemRarities){
    for(const[name, tiers] of Object.entries(game.itemRarities)){
      if(EQUIPMENT[name] && !_hunterLocked(name)){
        const totalQty = Object.values(tiers).reduce((sum, tierQty) => sum + tierQty, 0);
        if(totalQty > 0){
          available.push({name, ...EQUIPMENT[name]});
        }
      }
    }
  }

  for(const[name,qty]of Object.entries(game.inv)){
    if(EQUIPMENT[name] && qty > 0 && !itemHasRarity(name)){
      available.push({name, ...EQUIPMENT[name]});
    }
  }

  const _ammoUsable = (n) => itemHasRarity(n) ? _ammoTiers(n).length > 0 : !_isKeptAmmoTier(n, 1);
  for(let i = available.length - 1; i >= 0; i--) if(_isLockableAmmo(available[i].name) && !_ammoUsable(available[i].name)) available.splice(i, 1);

  if(style === 'melee'){

    const findBest = (slot, scoreFn) => {
      const items = available.filter(i => i.slot === slot && !i.ranged);
      if(items.length === 0) return null;

      items.sort((a,b) => {
        const aTier = getBestRarityTier(a.name);
        const bTier = getBestRarityTier(b.name);
        const aMult = getRarityByTier(aTier).mult;
        const bMult = getRarityByTier(bTier).mult;
        return ((scoreFn(b) * bMult) - (scoreFn(a) * aMult)) || (bMult - aMult)
          || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
      });
      return items[0];
    };

    const weapons = available.filter(i => i.slot === 'weapon' && !i.ranged);
    const shields = available.filter(i => i.slot === 'shield');

    let best1h = null, best1hTier = 1, best1hMult = 1;
    let bestShield = null, bestShieldTier = 1, bestShieldMult = 1;
    let best2h = null, best2hTier = 1, best2hMult = 1;

    const oneHanders = weapons.filter(w => !w.twoHand);
    if(oneHanders.length > 0){
      oneHanders.forEach(w => {
        const tier = getBestRarityTier(w.name);
        const mult = getRarityByTier(tier).mult;
        const score = ((w.atk||0) + (w.str||0) + (w.lifesteal||0)*1000) * mult;
        const bestScore = best1h ? ((best1h.atk||0) + (best1h.str||0) + (best1h.lifesteal||0)*1000) * best1hMult : 0;
        if(score > bestScore){
          best1h = w;
          best1hTier = tier;
          best1hMult = mult;
        }
      });
    }

    if(shields.length > 0){
      shields.forEach(s => {
        const tier = getBestRarityTier(s.name);
        const mult = getRarityByTier(tier).mult;
        const score = ((s.def||0) + (s.str||0) + (s.atk||0)) * mult;
        const bestScore = bestShield ? ((bestShield.def||0) + (bestShield.str||0) + (bestShield.atk||0)) * bestShieldMult : 0;
        if(score > bestScore){
          bestShield = s;
          bestShieldTier = tier;
          bestShieldMult = mult;
        }
      });
    }

    const twoHanders = weapons.filter(w => w.twoHand);
    if(twoHanders.length > 0){
      twoHanders.forEach(w => {
        const tier = getBestRarityTier(w.name);
        const mult = getRarityByTier(tier).mult;
        const score = ((w.atk||0) + (w.str||0) + (w.lifesteal||0)*1000) * mult;
        const bestScore = best2h ? ((best2h.atk||0) + (best2h.str||0) + (best2h.lifesteal||0)*1000) * best2hMult : 0;
        if(score > bestScore){
          best2h = w;
          best2hTier = tier;
          best2hMult = mult;
        }
      });
    }

    const _aewWpn = _getAutoEquipWeights();
    const _wScore = (it, mult) => it ? (((it.atk||0)+(it.str||0))*_aewWpn.O + (it.def||0)*_aewWpn.D + (it.lifesteal||0)*1000*_aewWpn.L) * mult : 0;
    const combo1hScore = _wScore(best1h, best1hMult) + _wScore(bestShield, bestShieldMult);
    const combo2hScore = _wScore(best2h, best2hMult);


    if(best2h && (!best1h || combo2hScore > combo1hScore)){
      equipItemSilent(best2h.name);
    } else if(best1h){
      equipItemSilent(best1h.name);
      if(bestShield) equipItemSilent(bestShield.name);
    }

    const _aewMelee = _getAutoEquipWeights();
    for(const slot of ['helm','body','legs','boots','gloves','cape','amulet']){
      const best = findBest(slot, i => ((i.atk||0)+(i.str||0))*_aewMelee.O + (i.def||0)*_aewMelee.D + (i.lifesteal||0)*1000*_aewMelee.L);
      if(best) equipItemSilent(best.name);
    }

    const _sigils = available.filter(i => i.sigil);
    if(_sigils.length){
      _sigils.sort((a,b) => ((b.meleeMult||0) + (getRarityByTier(getBestRarityTier(b.name)).mult-1)*(b.meleeScale||0)) - ((a.meleeMult||0) + (getRarityByTier(getBestRarityTier(a.name)).mult-1)*(a.meleeScale||0)));
      equipItemSilent(_sigils[0].name);
    }


    equipBestRings('melee');
  } else if(style === 'ranged'){

    const findBest = (slot, scoreFn) => {
      const items = available.filter(i => i.slot === slot);
      if(items.length === 0) return null;

      items.sort((a,b) => {
        const aTier = getBestRarityTier(a.name);
        const bTier = getBestRarityTier(b.name);
        const aMult = getRarityByTier(aTier).mult;
        const bMult = getRarityByTier(bTier).mult;
        return ((scoreFn(b) * bMult) - (scoreFn(a) * aMult)) || (bMult - aMult)
          || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
      });
      return items[0].name;
    };

    const rangedWeapons = available.filter(i => i.slot === 'weapon' && i.ranged);
    if(rangedWeapons.length > 0){
      rangedWeapons.sort((a,b) => {
        const aTier = getBestRarityTier(a.name);
        const bTier = getBestRarityTier(b.name);
        const aMult = getRarityByTier(aTier).mult;
        const bMult = getRarityByTier(bTier).mult;
        return ((b.rng||0) * bMult) - ((a.rng||0) * aMult);
      });
      equipItemSilent(rangedWeapons[0].name);
    }

    if(game.ammoWorstFirst){
      const arrows = available.filter(i => i.slot === 'ammo' && i.rngBonus);
      if(arrows.length > 0){
        arrows.sort((a, b) => {
          if(a.rngBonus !== b.rngBonus) return a.rngBonus - b.rngBonus;
          return (_ammoPickTier(a.name, true) || 1) - (_ammoPickTier(b.name, true) || 1);
        });
        const worstArrow = arrows[0];
        equipItemSilent(worstArrow.name, _ammoPickTier(worstArrow.name, true));
      }
    } else {

      const arrows = available.filter(i => i.slot === 'ammo' && i.rngBonus);
      const tierOf = n => (_isLockableAmmo(n) ? _ammoPickTier(n, false) : getBestRarityTier(n)) || 1;
      const val = i => i.rngBonus * getRarityByTier(tierOf(i.name)).mult;
      arrows.sort((a, b) => (val(b) - val(a)) || (tierOf(b.name) - tierOf(a.name)) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
      if(arrows.length) equipItemSilent(arrows[0].name, _ammoPickTier(arrows[0].name, false));
    }

    const _aewRanged = _getAutoEquipWeights();
    for(const slot of ['helm','body','legs','boots','gloves','cape','amulet']){
      const best = findBest(slot, i => (i.rng||0)*_aewRanged.O + (i.def||0)*_aewRanged.D + (i.lifesteal||0)*1000*_aewRanged.L);
      if(best) equipItemSilent(best);
    }

    const _quivers = available.filter(i => i.quiver);
    if(_quivers.length){
      _quivers.sort((a,b) => ((b.rangedMult||0) + (getRarityByTier(getBestRarityTier(b.name)).mult-1)*(b.rangedScale||0)) - ((a.rangedMult||0) + (getRarityByTier(getBestRarityTier(a.name)).mult-1)*(a.rangedScale||0)));
      equipItemSilent(_quivers[0].name);
    }


    equipBestRings('ranged');
  } else if(style === 'magic'){

    const findBest = (slot, scoreFn) => {
      const items = available.filter(i => i.slot === slot);
      if(items.length === 0) return null;

      items.sort((a,b) => {
        const aTier = getBestRarityTier(a.name);
        const bTier = getBestRarityTier(b.name);
        const aMult = getRarityByTier(aTier).mult;
        const bMult = getRarityByTier(bTier).mult;
        return ((scoreFn(b) * bMult) - (scoreFn(a) * aMult)) || (bMult - aMult)
          || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
      });
      return items[0].name;
    };

    const magicWeapons = available.filter(i => i.slot === 'weapon' && i.magic);
    const magicShields = available.filter(i => i.slot === 'shield');

    let best1hWand = null, best1hTier = 1, best1hMult = 1;
    let bestTome = null, bestTomeTier = 1, bestTomeMult = 1;
    let best2hStaff = null, best2hTier = 1, best2hMult = 1;

    const oneHandMagic = magicWeapons.filter(w => !w.twoHand);
    if(oneHandMagic.length > 0){
      oneHandMagic.forEach(w => {
        const tier = getBestRarityTier(w.name);
        const mult = getRarityByTier(tier).mult;
        const score = (w.magic||0) * mult;
        const bestScore = best1hWand ? (best1hWand.magic||0) * best1hMult : 0;
        if(score > bestScore){
          best1hWand = w;
          best1hTier = tier;
          best1hMult = mult;
        }
      });
    }

    if(magicShields.length > 0){
      magicShields.forEach(s => {
        const tier = getBestRarityTier(s.name);
        const mult = getRarityByTier(tier).mult;
        const score = ((s.magic||0)*2 + (s.def||0)) * mult;
        const bestScore = bestTome ? ((bestTome.magic||0)*2 + (bestTome.def||0)) * bestTomeMult : 0;
        if(score > bestScore){
          bestTome = s;
          bestTomeTier = tier;
          bestTomeMult = mult;
        }
      });
    }

    const twoHandMagic = magicWeapons.filter(w => w.twoHand);
    if(twoHandMagic.length > 0){
      twoHandMagic.forEach(w => {
        const tier = getBestRarityTier(w.name);
        const mult = getRarityByTier(tier).mult;
        const score = (w.magic||0) * mult;
        const bestScore = best2hStaff ? (best2hStaff.magic||0) * best2hMult : 0;
        if(score > bestScore){
          best2hStaff = w;
          best2hTier = tier;
          best2hMult = mult;
        }
      });
    }

    const _aewMag = _getAutoEquipWeights();
    const _wScoreM = (it, mult) => it ? ((it.magic||0)*_aewMag.O + (it.def||0)*_aewMag.D + (it.lifesteal||0)*1000*_aewMag.L) * mult : 0;
    const combo1hScore = _wScoreM(best1hWand, best1hMult) + _wScoreM(bestTome, bestTomeMult);
    const combo2hScore = _wScoreM(best2hStaff, best2hMult);


    if(best2hStaff && ((!best1hWand && !bestTome) || combo2hScore > combo1hScore)){
      equipItemSilent(best2hStaff.name);
    } else {
      if(best1hWand) equipItemSilent(best1hWand.name);
      if(bestTome) equipItemSilent(bestTome.name);
    }

    const magicAmmo = available.filter(i => i.slot === 'ammo' && i.magicMult);

    const _runeEff = (i) => (i.magicMult||0) + (getRarityByTier(getBestRarityTier(i.name)).mult - 1) * (EQUIPMENT[i.name]?.magicScale || 0);
    if(magicAmmo.length > 0){
      if(game.alwaysBestRune){
        const runes = magicAmmo.filter(i => EQUIPMENT[i.name]?.infinite);
        if(runes.length > 0){
          runes.sort((a,b) => _runeEff(b) - _runeEff(a));
          equipItemSilent(runes[0].name);
        } else {

          magicAmmo.sort((a,b) => game.ammoWorstFirst
            ? (a.magicMult||0) - (b.magicMult||0)
            : (b.magicMult||0) - (a.magicMult||0)
          );
          equipItemSilent(magicAmmo[0].name, _ammoPickTier(magicAmmo[0].name, false));
        }
      } else {
        const runesOnly = magicAmmo.filter(i => EQUIPMENT[i.name]?.infinite);
        const spellsOnly = magicAmmo.filter(i => !EQUIPMENT[i.name]?.infinite);
        runesOnly.sort((a,b) => _runeEff(b) - _runeEff(a));
        const bestRune = runesOnly[0] || null;
        const bestRuneMult = bestRune ? _runeEff(bestRune) : 0;

        if(game.ammoWorstFirst && bestRune){

          equipItemSilent(bestRune.name);
        } else {

          const candidateSpells = bestRune ? spellsOnly.filter(s => (s.magicMult||0) > bestRuneMult) : spellsOnly;
          if(candidateSpells.length > 0){
            candidateSpells.sort((a,b) => (b.magicMult||0) - (a.magicMult||0));
            equipItemSilent(candidateSpells[0].name, _ammoPickTier(candidateSpells[0].name, false));
          } else if(bestRune){
            equipItemSilent(bestRune.name);
          } else if(spellsOnly.length > 0){
            spellsOnly.sort((a,b) => (b.magicMult||0) - (a.magicMult||0));
            equipItemSilent(spellsOnly[0].name, _ammoPickTier(spellsOnly[0].name, false));
          }
        }
      }
    }

    const _aewMagic = _getAutoEquipWeights();
    for(const slot of ['helm','body','legs','boots','gloves','cape','amulet']){
      const best = findBest(slot, i => (i.magic||0)*_aewMagic.O + (i.def||0)*_aewMagic.D + (i.lifesteal||0)*1000*_aewMagic.L);
      if(best) equipItemSilent(best);
    }

    equipBestRings('magic');
  }

  _autoEquipAshlynSet(style);
  recalcProductionSpeed();
  saveGame();
  render();
  notify(tN('Equipped best {0} gear!', _nh(style==='melee' ? tMisc('Melee') : tSkill(style))), 'success');
}
function equipBestRings(style){

  const buildAvailable = () => {
    const available = [];

    if(game.itemRarities){
      for(const[name, tiers] of Object.entries(game.itemRarities)){
        if(EQUIPMENT[name] && EQUIPMENT[name].slot === 'ring1' && !_hunterLocked(name)){
          const eq = EQUIPMENT[name];
          for(const[tier, count] of Object.entries(tiers)){
            if(count > 0){

              available.push({name, ...eq, tier: parseInt(tier), qty: count});
            }
          }
        }
      }
    }

    for(const[name,qty]of Object.entries(game.inv)){
      if(EQUIPMENT[name] && EQUIPMENT[name].slot === 'ring1' && qty > 0){

        if(!itemHasRarity(name)){
          const eq = EQUIPMENT[name];
          available.push({name, ...eq, tier: 1, qty: qty});
        }
      }
    }

    return available;
  };

  const _aewRing = _getAutoEquipWeights();
  const scoreRing = (ring) => {
    let baseStat;
    if(style === 'magic'){
      baseStat = (ring.magic||0)*_aewRing.O + (ring.def||0)*_aewRing.D + (ring.lifesteal||0)*1000*_aewRing.L;
    } else if(style === 'ranged'){
      baseStat = (ring.rng||0)*_aewRing.O + (ring.def||0)*_aewRing.D + (ring.lifesteal||0)*1000*_aewRing.L;
    } else {
      baseStat = ((ring.atk||0)+(ring.str||0))*_aewRing.O + (ring.def||0)*_aewRing.D + (ring.lifesteal||0)*1000*_aewRing.L;
    }
    const rarityMult = getRarityByTier(ring.tier).mult;
    return baseStat * rarityMult;
  };

  const equipRingToSlot = (slot) => {
    const available = buildAvailable();
    if(available.length === 0) return;

    const scored = available.map(r => ({...r, score: scoreRing(r)}));

    scored.sort((a, b) => (b.score - a.score) || (b.tier - a.tier));

    const ring = scored[0];

    if(ring.qty <= 0) return;

    game.equip[slot] = ring.name;
    game.equippedRarity[slot] = ring.tier;

    if(itemHasRarity(ring.name) && game.itemRarities[ring.name]){
      game.itemRarities[ring.name][ring.tier]--;
      if(game.itemRarities[ring.name][ring.tier] <= 0) delete game.itemRarities[ring.name][ring.tier];
      if(Object.keys(game.itemRarities[ring.name]).length === 0) delete game.itemRarities[ring.name];

      if(game.inv[ring.name]) delete game.inv[ring.name];
    } else {
      game.inv[ring.name]--;
      if(game.inv[ring.name] <= 0) delete game.inv[ring.name];
    }
  };

  equipRingToSlot('ring1');
  equipRingToSlot('ring2');
}
function _autoEquipAshlynSet(style){
  const worn = Object.values(game.equip);
  const own = n => EQUIPMENT[n] && (worn.includes(n) || Object.values((game.itemRarities || {})[n] || {}).some(q => q > 0));
  const bySlot = {};
  for(const n of [...WORLD_BOSS.gearWeapons.filter(g => _gearStyle(g) === style), ...WORLD_BOSS.gearArmor]){
    const s = EQUIPMENT[n] && EQUIPMENT[n].slot;
    if(own(n) && game.equip[s] !== n) (bySlot[s] = bySlot[s] || []).push(n);
  }
  const slots = Object.keys(bySlot);
  if(!slots.length) return;
  const opts = slots.map(s => [null, ...bySlot[s]]);
  const w = _getAutoEquipWeights();
  const score = st => (style === 'melee' ? st.atk + st.str : style === 'ranged' ? st.rng : st.mag) * w.O + st.def * w.D + (st.lifesteal || 0) * 1000 * w.L;
  const statsOf = (eq, rr) => { const e0 = game.equip, r0 = game.equippedRarity; game.equip = eq; game.equippedRarity = rr; try { return getPlayerStats(); } finally { game.equip = e0; game.equippedRarity = r0; } };
  let best = score(getPlayerStats()), pick = null;
  const at = slots.map(() => 0);
  for(;;){
    let k = 0;
    while(k < at.length && ++at[k] === opts[k].length) at[k++] = 0;
    if(k === at.length) break;
    const eq = {...game.equip}, rr = {...game.equippedRarity};
    for(let i = 0; i < slots.length; i++){
      const n = opts[i][at[i]];
      if(!n) continue;
      const e = EQUIPMENT[n];
      eq[e.slot] = n; rr[e.slot] = getBestRarityTier(n);
      if(e.twoHand && e.slot === 'weapon' && eq.shield && !(EQUIPMENT[eq.shield]?.quiver && e.ranged)){ eq.shield = null; delete rr.shield; }
    }
    const sc = score(statsOf(eq, rr));
    if(sc > best + 1e-9){ best = sc; pick = at.slice(); }
  }
  if(pick) pick.forEach((j, i) => { if(opts[i][j]) equipItemSilent(opts[i][j]); });
}
function equipItemSilent(name, forceTier, slotOverride){
  const eq=EQUIPMENT[name];
  if(!eq)return;

  const slot = slotOverride || eq.slot;


  const hasInInv = (game.inv[name] || 0) > 0;
  const hasInRarities = game.itemRarities && game.itemRarities[name] && Object.keys(game.itemRarities[name]).length > 0;

  if(!hasInInv && !hasInRarities) return;


  if(itemHasRarity(name) && game.inv[name] && game.inv[name] > 0 && (!game.itemRarities[name] || Object.keys(game.itemRarities[name]).length === 0)){
    console.log('LEGACY MIGRATION:', name, 'from game.inv qty:', game.inv[name]);
    if(!game.itemRarities[name]) game.itemRarities[name] = {};
    game.itemRarities[name][1] = game.inv[name];
    delete game.inv[name];
  }

  const bestTier = forceTier || getBestRarityTier(name);
  console.log('equipItemSilent:', name, 'bestTier:', bestTier, 'available tiers:', game.itemRarities[name] ? Object.keys(game.itemRarities[name]) : 'none');
  if(itemHasRarity(name) && (!game.itemRarities[name] || !game.itemRarities[name][bestTier])) return;

  if(eq.slot === 'weapon') _ejectSigilForWeapon(eq);

  if(eq.twoHand && eq.slot==='weapon' && game.equip.shield && !(EQUIPMENT[game.equip.shield]?.quiver && eq.ranged)){
    const oldShield = game.equip.shield;
    const oldTier = game.equippedRarity.shield || 1;

    if(itemHasRarity(oldShield)){
      if(!game.itemRarities[oldShield]) game.itemRarities[oldShield] = {};
      game.itemRarities[oldShield][oldTier] = (game.itemRarities[oldShield][oldTier]||0)+1;
    } else {
      game.inv[oldShield]=(game.inv[oldShield]||0)+1;
    }

    game.equip.shield=null;
    delete game.equippedRarity.shield;
  }

  if(eq.slot==='shield' && game.equip.weapon){
    const currentWeapon = EQUIPMENT[game.equip.weapon];
    if(currentWeapon && currentWeapon.twoHand && !(eq.quiver && currentWeapon.ranged)){
      const oldWeapon = game.equip.weapon;
      const oldTier = game.equippedRarity.weapon || 1;

      if(itemHasRarity(oldWeapon)){
        if(!game.itemRarities[oldWeapon]) game.itemRarities[oldWeapon] = {};
        game.itemRarities[oldWeapon][oldTier] = (game.itemRarities[oldWeapon][oldTier]||0)+1;
      } else {
        game.inv[oldWeapon]=(game.inv[oldWeapon]||0)+1;
      }

      game.equip.weapon=null;
      delete game.equippedRarity.weapon;
    }
  }

  if(game.equip[slot]){
    const oldItem = game.equip[slot];
    const oldTier = game.equippedRarity[slot] || 1;


    if(itemHasRarity(oldItem)){
      if(!game.itemRarities[oldItem]) game.itemRarities[oldItem] = {};
      game.itemRarities[oldItem][oldTier] = (game.itemRarities[oldItem][oldTier]||0)+1;
    } else {
      game.inv[oldItem]=(game.inv[oldItem]||0)+1;
    }
  }

  game.equip[slot]=name;
  game.equippedRarity[slot]=bestTier;

  if(itemHasRarity(name)){
    if(game.itemRarities[name] && game.itemRarities[name][bestTier]){
      game.itemRarities[name][bestTier]--;
      if(game.itemRarities[name][bestTier]<=0) delete game.itemRarities[name][bestTier];
      if(Object.keys(game.itemRarities[name]).length===0) delete game.itemRarities[name];
    }
  } else {
    if(game.inv[name] && game.inv[name] > 0){
      game.inv[name]--;
      if(game.inv[name]<=0)delete game.inv[name];
    }
  }
}
function _ejectSigilForWeapon(weaponDef){
  if(!weaponDef || (!weaponDef.ranged && !weaponDef.magic)) return;
  const ammoName = game.equip.ammo;
  if(!ammoName || !EQUIPMENT[ammoName]?.sigil) return;
  const t = game.equippedRarity?.ammo || 1;
  if(itemHasRarity(ammoName)){
    if(!game.itemRarities[ammoName]) game.itemRarities[ammoName] = {};
    game.itemRarities[ammoName][t] = (game.itemRarities[ammoName][t]||0)+1;
  } else {
    game.inv[ammoName] = (game.inv[ammoName]||0)+1;
  }
  game.equip.ammo = null;
  delete game.equippedRarity.ammo;
}
function _getAutoEquipWeights(){
  const w = game.autoEquipWeights || {offense:2,defense:1,lifesteal:0};
  return {O: w.offense||0, D: w.defense||0, L: w.lifesteal||0};
}
function _hunterLocked(name){ const e = EQUIPMENT[name]; return !!(e && e.hunterLvl && getLevel((game.skills && game.skills.hunter) || 0) < e.hunterLvl); }
function _gearStyle(name){
  const eq = EQUIPMENT[name];
  if(!eq) return 'melee';

  if(eq.magic || eq.magicMult) return 'magic';
  if(eq.ranged || eq.rng || eq.rngBonus || eq.rangedMult || eq.quiver) return 'ranged';
  return 'melee';
}
function itemHasRarity(itemName){

  if(itemName === 'Arrow Shafts') return false;
  if(itemName === 'Bowstring') return false;

  const eq = EQUIPMENT[itemName];
  if(eq && eq.slot === 'ammo' && eq.magicMult && !eq.rune) return false;

  return EQUIPMENT[itemName] ||
         itemName.includes('Axe') || itemName.includes('Pick') || itemName.includes('Rod') ||
         itemName.includes('Bow') || itemName.includes('Arrows');
}
function getBestRarityTier(itemName){
  if(!game.itemRarities[itemName]) return 1;
  const tiers = Object.keys(game.itemRarities[itemName]).map(Number).filter(t => game.itemRarities[itemName][t] > 0);
  return tiers.length > 0 ? Math.max(...tiers) : 1;
}
function _isLockableAmmo(name){ const eq = EQUIPMENT[name]; return !!(eq && eq.slot === 'ammo' && !eq.infinite && !eq.sigil && (eq.rngBonus || eq.magicMult)); }
  equipBestGear(style);
}
return {getXPMultiplier,getGearSkillingBonus,talentLevel,getTalentBonus,getHallBonus,getHallDmgMult,potionKind,potionOn,getPotion,potionValue,potionMsLeft,_potionFromCharges,_potionUse,getPetDef,equippedSkillPetBonus,getPrayerBonuses,isUsingMagic,isUsingRanged,getCombatStyle,getPlayerStats,getMaxHit,getMinHitFrac,getMinHit,getHitRangeVs,_maxIncomingHit,getPetFlatDmg,getPetWalkSpeed,getPetGoldBoost,getPetBoneDouble,getLuckMultiplier,vampireSetCount,vampireSetBonus,museumUnlocked,lodgeUnlocked,getBestiaryBonus,getBestiaryDropMult,getBestiaryDmgMult,getBestiaryDefMult,getZoneWalkReduction,getZoneBossWalkReduction,getZoneWalkReductionTotal,getZoneWalkMult,_fightZoneOf,getMuseumRarity,getMuseumBonus,_isKeptFood,_autoEatFoods,getBestFood,_isKeptAmmo,_isKeptAmmoTier,_ammoTiers,_ammoPickTier,_dropKeptAmmo,_offlineConsumeAmmo,_slotRune,_ammoSwitch,_ammoStep,_petWorksVs,_xmPet,_petRegen,_xmPetRegen,_recolorLine,_prayerBonusesRaw,_petB,_swingPen,_swingCut,_xmMon,_isXmasFood,_foodOk,_foodHeal,autoEquip,collectionMuseumBonus,beginFight,activeStep,resumeFight,env,game};
}
const API={version:'4.1.6.2',TALENTS,CC_TIERS,RARITIES,EQUIPMENT,MONSTERS,ZONES,POTIONS,POTION_MINUTES,POTION_KIND,FOOD_HEALS,BONE_TYPES,EVENT_PETS,BOSS_PETS,SKILL_PETS,MONSTER_PETS,PRAYERS,TOME_UNLOCKED_PRAYERS,BESTIARY_TIERS,WORLD_BOSS,ASHLYN_CHEST_SIZES,MUSEUM_TIER_MULT,MUSEUM_BASE,MUSEUM_CAP,MUSEUM_DEF_CAP,MUSEUM_DR_CAP,FORGE_MATERIAL_TIER,ASSET_PATHS,PNG_ICONS,SVG,MONSTER_TINTS,CANDY_KINDS,CANDY_TIERS,CANDY_TIER_AURA,WEATHERS,SEASONS,XMAS_TIER_AURA,XMAS_TREATS,CANDY_DEFS,getLevel,getXPFor,hpPerDefLvl,getMaxHpFor,getRarityByTier,getItemMaterialTier,museumRarityFactor,museumFamilies,museumWeaponMult,getPngPath,icon,itemIcon,monsterIcon,candyIcon,wbChestFor,wbCacheChance,ashlynChestSize,isAshlynChest,create};
if(typeof module!=='undefined') module.exports=API;
root.RealmRules=API;
})(globalThis);
