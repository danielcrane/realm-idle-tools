'use strict';

(() => {
  const {tiers, pet, pageSize, opening} = AshlynChests;
  const byId = id => document.getElementById(id);
  const uidInput = byId('uid');
  const openedInput = byId('opened');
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
  const pageCount = 5;
  const maxOpened = Number.MAX_SAFE_INTEGER - pageSize * pageCount;
  openedInput.max = maxOpened;

  function startingPositions() {
    return Object.fromEntries(Object.keys(tiers).map(tier => [tier, {opened: 0, page: 0, petOpening: null}]));
  }

  let uid = '';
  let tier = 'full';
  let positions = startingPositions();

  function dropRow(number, item, rarity) {
    const row = document.createElement('tr');
    const numberCell = document.createElement('th');
    numberCell.scope = 'row';
    numberCell.textContent = '#' + format(number);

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

  function render() {
    const ready = Boolean(uid) && uidInput.value.trim() === uid;
    prompt.hidden = ready;
    prediction.hidden = !ready;
    if (!ready) return;

    const position = positions[tier];
    const start = position.opened + position.page * pageSize;
    const result = document.createDocumentFragment();
    for (let i = 1; i <= pageSize; i++) {
      const {number, gear, petRoll} = opening(uid, tier, start + i);
      if (gear) result.append(dropRow(number, gear.item, gear.rarity));
      // Pages are visited in order. Remember the first pet drop even when hidden.
      if (petRoll && position.petOpening === null) position.petOpening = number;
      if (position.petOpening === number && !petOwned.checked) result.append(dropRow(number, pet));
    }
    const count = result.childElementCount;
    rows.replaceChildren(result);
    table.hidden = count === 0;
    byId('no-drops').hidden = count > 0;
    byId('chest-name').textContent = tiers[tier].name;
    byId('range').textContent = 'Openings #' + format(start + 1) + '–' + format(start + pageSize) +
      ' · ' + format(count) + (count === 1 ? ' drop' : ' drops');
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
    openedInput.value = positions[tier].opened;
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
    if (uidInput.value.trim() !== uid) {
      rows.replaceChildren();
      prediction.hidden = true;
      prompt.hidden = false;
    } else {
      render();
    }
  });
  byId('uid-form').addEventListener('submit', event => {
    event.preventDefault();
    const submitted = uidInput.value.trim();
    if (!/^[A-Za-z0-9]{28}$/.test(submitted)) {
      uidInput.setCustomValidity('Enter the 28-character UID from your Diagnostic log.');
      uidInput.reportValidity();
      return;
    }
    uidInput.value = submitted;
    if (uid !== submitted) {
      uid = submitted;
      positions = startingPositions();
      openedInput.value = positions[tier].opened;
      petOwned.checked = false;
    }
    render();
  });

  byId('opened-form').addEventListener('submit', event => {
    event.preventDefault();
    const opened = openedInput.valueAsNumber;
    if (!Number.isSafeInteger(opened) || opened < 0 || opened > maxOpened) return;
    positions[tier] = {opened, page: 0, petOpening: null};
    render();
  });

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
