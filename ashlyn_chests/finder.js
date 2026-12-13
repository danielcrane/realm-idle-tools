'use strict';

(() => {
  const {tiers, pet, pageSize, maxChests, opening, after, parseGold, findPositions} = AshlynComparison;
  const byId = id => document.getElementById(id);
  const versions = byId('uid-form').elements.namedItem('version');
  const uidInput = byId('uid');
  const petOwned = byId('pet-owned');
  const tierContent = byId('tier-content');
  const prediction = byId('prediction');
  const prompt = byId('prompt');
  const table = byId('drops');
  const rows = table.tBodies[0];
  const previous = byId('previous');
  const next = byId('next');
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const format = new Intl.NumberFormat().format;
  const goldFields = ['gold-first', 'gold-second', 'gold-third'].map(byId);
  const upcoming = byId('upcoming');

  function startingPosition() {
    return {page: 0, gold: ['', '', ''], matches: null, third: false, upcoming: false};
  }

  function startingPositions() {
    return Object.fromEntries(Object.keys(tiers).map(tier => [tier, startingPosition()]));
  }

  let uid = '';
  let tier = 'full';
  let positions = startingPositions();

  function dropRow(number, item, rarity, isNew = false) {
    const row = document.createElement('tr');
    const numberCell = document.createElement('th');
    numberCell.scope = 'row';
    numberCell.textContent = '#' + format(number);
    if (isNew) {
      row.className = 'accessory-drop';
      const marker = document.createElement('span');
      marker.className = 'new-marker';
      marker.textContent = 'New';
      numberCell.append(marker);
    }

    const itemCell = document.createElement('td');
    const itemLabel = document.createElement('span');
    itemLabel.className = 'drop-item';
    const icon = document.createElement('img');
    icon.src = item.image;
    icon.width = 36;
    icon.height = 36;
    icon.alt = '';
    const name = document.createElement('span');
    name.textContent = item.name;
    itemLabel.append(icon, name);
    itemCell.append(itemLabel);

    const rarityCell = document.createElement('td');
    const rarityLabel = document.createElement('span');
    if (rarity) {
      rarityLabel.className = 'rarity';
      rarityLabel.style.setProperty('--rarity-light', rarity.light);
      rarityLabel.style.setProperty('--rarity-dark', rarity.dark);
    } else {
      rarityLabel.className = 'pet-label';
    }
    rarityLabel.textContent = rarity?.name || 'Pet';
    rarityCell.append(rarityLabel);
    row.append(numberCell, itemCell, rarityCell);
    return row;
  }

  function renderFinder(position, last) {
    const {gold, matches, third} = position;
    byId('gold-tier').textContent = tier[0].toUpperCase() + tier.slice(1);
    goldFields.forEach((field, i) => {
      if (field.value !== gold[i]) field.value = gold[i];
      field.setCustomValidity('');
    });
    byId('third-field').hidden = goldFields[2].disabled = !third;
    byId('upcoming-option').hidden = !last || last === maxChests;
    upcoming.checked = position.upcoming;
    byId('upcoming-label').textContent = 'Start at #' + format(last + 1);
    byId('finder-hint').textContent = last ? 'Next #' + format(last + 1) : 'Use two gold rewards';
    const result = byId('gold-result');
    result.hidden = !matches;
    if (!matches) return;
    result.classList.toggle('found', Boolean(last));
    const title = byId('gold-title');
    const detail = byId('gold-detail');
    if (last) {
      title.textContent = 'Your next chest is #' + format(last + 1);
      detail.textContent = 'Matched chests #' + format(last - (third ? 2 : 1)) + '–' + format(last) +
        (last === maxChests ? '. The list ends at #1,000.' : ' in the first 1,000 openings.');
    } else if (matches.length === 0) {
      title.textContent = 'No match in the first 1,000 chests';
      detail.textContent = 'Check your UID, tier and reward order. Use the gold from each individual chest.';
    } else {
      title.textContent = 'More than one match (' + matches.map(n => '#' + format(n)).join(', ') + ')';
      detail.textContent = gold[2] ? 'Try a new pair of consecutive chests.' :
        'Enter the gold from the next chest of this tier to narrow it down.';
    }
  }

  function render() {
    const position = positions[tier];
    const last = position.matches?.length === 1 ? position.matches[0] : 0;
    renderFinder(position, last);
    const ready = Boolean(uid) && uidInput.value.trim() === uid;
    prompt.hidden = ready;
    prediction.hidden = !ready;
    if (!ready) return;

    const offset = position.upcoming ? last : 0;
    const pageCount = Math.ceil((maxChests - offset) / pageSize);
    const start = offset + position.page * pageSize;
    const end = Math.min(start + pageSize, maxChests);
    const version = versions.value;
    const result = document.createDocumentFragment();
    let added = 0;
    // A search can skip pages. Account for a pet already rolled on an earlier page.
    let ownsPet = petOwned.checked;
    for (let i = 1; i <= end; i++) {
      const {number, gear, petRoll, accessory} = opening(uid, tier, i, version);
      const petDrop = petRoll && !ownsPet;
      ownsPet ||= petRoll;
      if (number <= start) continue;
      if (gear) result.append(dropRow(number, gear.item, gear.rarity));
      if (petDrop) result.append(dropRow(number, pet));
      if (accessory) {
        result.append(dropRow(number, accessory.item, accessory.rarity, true));
        added++;
      }
    }
    const count = result.childElementCount;
    rows.replaceChildren(result);
    table.hidden = count === 0;
    byId('no-drops').hidden = count > 0;
    byId('chest-name').textContent = tiers[tier].name;
    byId('result-version').textContent = (version === after ? 'After · ' : 'Before · ') + version;
    byId('range').textContent = 'Openings #' + format(start + 1) + '–' + format(end) +
      ' · ' + format(count) + (count === 1 ? ' drop' : ' drops') +
      (version === after ? ' · ' + format(added) + (added === 1 ? ' new accessory' : ' new accessories') : '');
    byId('page-number').textContent = 'Page ' + format(position.page + 1) + ' of ' + pageCount;
    previous.disabled = position.page === 0;
    next.disabled = position.page === pageCount - 1;
  }

  function selectTier(selected) {
    tier = selected.dataset.tier;
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = byId(tab.getAttribute('aria-controls'));
      panel.hidden = !active;
      if (active) panel.append(tierContent);
    }
    render();
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTier(tab));
    tab.addEventListener('keydown', event => {
      const index = tabs.indexOf(tab);
      const target = {
        ArrowLeft: tabs[(index + tabs.length - 1) % tabs.length],
        ArrowRight: tabs[(index + 1) % tabs.length],
        Home: tabs[0],
        End: tabs.at(-1),
      }[event.key];
      if (!target) return;
      event.preventDefault();
      target.focus();
      selectTier(target);
    });
  }

  uidInput.addEventListener('input', () => {
    uidInput.setCustomValidity('');
    if (uid && uidInput.value.trim() !== uid) {
      uid = '';
      positions = startingPositions();
      rows.replaceChildren();
      petOwned.checked = false;
    }
    render();
  });
  function acceptUid() {
    const submitted = uidInput.value.trim();
    if (!/^[A-Za-z0-9]{28}$/.test(submitted)) {
      uidInput.setCustomValidity('Enter the 28-character UID from your Diagnostic log.');
      uidInput.reportValidity();
      return false;
    }
    uidInput.value = submitted;
    if (uid && uid !== submitted) {
      positions = startingPositions();
      petOwned.checked = false;
    }
    uid = submitted;
    return true;
  }
  byId('uid-form').addEventListener('submit', event => {
    event.preventDefault();
    if (acceptUid()) render();
  });

  goldFields.forEach((field, i) => field.addEventListener('input', () => {
    const position = positions[tier];
    const wasThird = position.third;
    field.setCustomValidity('');
    position.gold[i] = field.value;
    if (i < 2) {
      position.gold[2] = '';
      position.third = false;
    }
    if (position.matches || wasThird !== position.third) {
      if (position.upcoming) position.page = 0;
      position.upcoming = false;
      position.matches = null;
      render();
    }
  }));
  byId('gold-form').addEventListener('submit', event => {
    event.preventDefault();
    if (!acceptUid()) return;
    const position = positions[tier];
    const rewards = position.gold.slice(0, position.third ? 3 : 2).map(parseGold);
    const invalid = rewards.indexOf(null);
    if (invalid >= 0) {
      const field = goldFields[invalid];
      field.setCustomValidity('Enter gold from 250K to 750K, for example 412.5K.');
      field.reportValidity();
      return;
    }
    const matches = findPositions(uid, tier, rewards);
    position.matches = matches;
    if (matches.length === 1) {
      position.upcoming = matches[0] < maxChests;
      position.page = position.upcoming ? 0 : Math.ceil(maxChests / pageSize) - 1;
    }
    const askThird = matches.length > 1 && !position.third;
    if (askThird) position.third = true;
    render();
    if (askThird) goldFields[2].focus();
  });
  byId('clear-gold').addEventListener('click', () => {
    positions[tier] = startingPosition();
    render();
    goldFields[0].focus();
  });
  upcoming.addEventListener('change', () => {
    positions[tier].upcoming = upcoming.checked;
    positions[tier].page = 0;
    render();
  });

  for (const choice of versions) choice.addEventListener('change', render);
  petOwned.addEventListener('change', render);
  previous.addEventListener('click', () => {
    positions[tier].page--;
    render();
  });
  next.addEventListener('click', () => {
    positions[tier].page++;
    render();
  });
})();
