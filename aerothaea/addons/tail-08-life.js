
/* LIFE add-on: the naturalist's needs, mood and moodlets, skills, traits, satchel, foraging, camping, the people you meet,
   naturalist ranks, and a character panel with tabs. Everything here is a game proposal. */
(() => {
  'use strict';
  const kit = window.__fcKit, { $, esc, clamp } = kit;
  const S = kit.store('aerothaea-slice-one-life-v1', {
    name: '', needs: { energy: 85, hunger: 80, fun: 75, social: 70, comfort: 80, wonder: 70 }, moodlets: [], skills: {},
    traits: [], traitDay: -1, satchel: { berries: 2 }, picked: {}, people: {}, camp: null, rankSeen: 0, tab: 'needs',
    stats: { paces: 0, swum: 0, sketches: 0, meals: 0, nights: 0 }, daily: {},
  });
  const st = S.st;
  if (kit.grew !== 1) { st.picked = {}; if (st.camp && st.camp.world === 'region') { st.camp.x *= kit.grew; st.camp.z *= kit.grew; st.camp.fixY = true; } S.save(); }
  const life = (window.__life = { st, save: S.save, saveSoon: S.saveSoon });
  const absNow = () => { const a = kit.A(); return a ? a.day * 24 + a.hour : 0; };

  // ------------------------------------------------------------------ data
  const NEEDS = [
    { id: 'energy', name: 'Energy', icon: 'energy', hint: 'Rest or sleep at a camp, or at the Stacked Isle.' },
    { id: 'hunger', name: 'Hunger', icon: 'hunger', hint: 'Eat from your satchel. Cooked food goes further.' },
    { id: 'fun', name: 'Fun', icon: 'fun', hint: 'Find new things, play with your team, finish field studies.' },
    { id: 'social', name: 'Social', icon: 'social', hint: 'Talk to the people you meet. Your team keeps you company.' },
    { id: 'comfort', name: 'Comfort', icon: 'comfort', hint: 'Sit by a campfire. Long swims and dark nights wear it down.' },
    { id: 'wonder', name: 'Wonder', icon: 'wonder', hint: 'New entries, new places, a view from the Isle lookout.' },
  ];
  const SKILLS = [
    { id: 'sketch', name: 'Sketching', icon: 'sketch', how: 'Sketch things for your notebook.', perks: { 2: 'Sketch a little faster with every level', 5: 'Inspired sketches teach you twice as much', 10: 'Sketching takes a fifth less time' } },
    { id: 'naturalist', name: 'Naturalist', icon: 'naturalist', how: 'Add entries and stamp them.', perks: { 3: 'See a creature’s temperament when you meet it', 5: 'See its favourite food', 8: 'The rumour board tells you one more rumour' } },
    { id: 'wayfinding', name: 'Wayfinding', icon: 'wayfinding', how: 'Walk, and arrive somewhere new.', perks: { 2: 'Walk a little faster with every level', 5: 'Forage shows on your map', 10: 'Walking hardly tires you' } },
    { id: 'swimming', name: 'Swimming', icon: 'swimming', how: 'Swim open water.', perks: { 2: 'Swim a little faster with every level', 4: 'Swimming wears comfort down less', 8: 'No more “Soaked”' } },
    { id: 'befriending', name: 'Befriending', icon: 'befriending', how: 'Spend time with creatures; befriend them.', perks: { 2: 'Hum a tune', 3: 'Toss a pine cone to play', 4: 'Introduce a companion', 6: 'One more leaf of patience' } },
    { id: 'foraging', name: 'Foraging', icon: 'foraging', how: 'Gather wild food.', perks: { 3: 'Sometimes gather two', 6: 'Rare finds turn up', 9: 'Always gather two' } },
    { id: 'cooking', name: 'Cooking', icon: 'cooking', how: 'Cook at a camp or the Isle kitchen.', perks: { 2: 'Trail stew and roast roots', 3: 'Honey cakes', 6: 'Meals fill you up more' } },
  ];
  const SK = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
  const TRAITS = [
    { id: 'owl', name: 'Night owl', desc: 'Inspired after dark. Energy lasts longer at night.' },
    { id: 'lark', name: 'Early riser', desc: 'Energized in the early morning. Sleep restores more.' },
    { id: 'animals', name: 'Animal lover', desc: 'Creatures trust you faster. Your team’s bond grows quicker.' },
    { id: 'wanderer', name: 'Wanderer', desc: 'Walk a little faster. New places are twice as fun.' },
    { id: 'bookish', name: 'Bookish', desc: 'Naturalist skill grows faster. Stamping entries is fun.' },
    { id: 'water', name: 'Water baby', desc: 'Swim faster. Swimming never costs comfort.' },
    { id: 'hearty', name: 'Hearty eater', desc: 'Hungry sooner, but food does more for you.' },
    { id: 'loner', name: 'Loner', desc: 'Social need drops slowly. Chats do a little less.' },
    { id: 'chatty', name: 'Chatterbox', desc: 'Chats do twice as much. Social need drops faster.' },
    { id: 'brave', name: 'Brave', desc: 'Dark nights never make you uncomfortable.' },
    { id: 'gentle', name: 'Gentle', desc: 'One more leaf of patience when befriending.' },
    { id: 'collector', name: 'Collector', desc: 'New notebook entries bring half again as much wonder.' },
  ];
  const TR = Object.fromEntries(TRAITS.map((t) => [t.id, t]));
  const ITEMS = {
    berries: { name: 'Wild berries', food: { hunger: 12, fun: 2 }, col: '#e8384f', desc: 'Small and sharp. Bushes in the forests and river country.' },
    root: { name: 'Sweet root', food: { hunger: 15 }, col: '#f08a3c', desc: 'Dug from open ground.' },
    capmush: { name: 'Cap mushroom', food: { hunger: 9, wonder: 3 }, col: '#c94f7c', desc: 'Grows under forest trees. The caps glow a little at night.' },
    kelp: { name: 'Shore kelp', food: { hunger: 8, comfort: 2 }, col: '#2f9d6f', desc: 'Washed up along the shore.' },
    honey: { name: 'Honeycomb', food: { hunger: 16, fun: 8 }, col: '#f2a93b', desc: 'Rare. Hangs from old stumps.' },
    mint: { name: 'Frost mint', food: { comfort: 10, energy: 4 }, col: '#9fe3dc', desc: 'Pale leaves from the frozen crest.' },
    mash: { name: 'Berry mash', meal: true, food: { hunger: 30, fun: 6 }, col: '#c22a4f', desc: 'Two handfuls of berries, crushed and warmed.' },
    stew: { name: 'Trail stew', meal: true, food: { hunger: 55, comfort: 15 }, moodlet: 'wellfed', col: '#9a6a3a', desc: 'Root, mushroom and kelp. Sticks to your ribs.' },
    tea: { name: 'Mint tea', meal: true, food: { energy: 15, comfort: 20 }, col: '#5fc7b8', desc: 'Frost mint steeped by the fire.' },
    roast: { name: 'Roast roots', meal: true, food: { hunger: 40, comfort: 8 }, col: '#d96a2b', desc: 'Two sweet roots, charred at the edges.' },
    cakes: { name: 'Honey cakes', meal: true, food: { hunger: 35, fun: 15 }, moodlet: 'sweet', col: '#e8a23a', desc: 'Honey and berries. Almost every creature loves these too.' },
  };
  const RECIPES = [
    { id: 'mash', need: { berries: 2 }, lvl: 1 }, { id: 'tea', need: { mint: 1 }, lvl: 1 },
    { id: 'stew', need: { root: 1, capmush: 1, kelp: 1 }, lvl: 2 }, { id: 'roast', need: { root: 2 }, lvl: 2 },
    { id: 'cakes', need: { honey: 1, berries: 1 }, lvl: 3 },
  ];
  const MOODLETS = {
    rested: { name: 'Well rested', emo: 'energized', w: 2, h: 8, desc: 'A full night’s sleep.' },
    stars: { name: 'Slept under the stars', emo: 'happy', w: 1, h: 6, desc: 'Woke by the embers of your own fire.' },
    wellfed: { name: 'Well fed', emo: 'happy', w: 1, h: 4, desc: 'A proper hot meal.' },
    sweet: { name: 'Something sweet', emo: 'happy', w: 1, h: 3, desc: 'Honey cakes.' },
    discovery: { name: 'A new discovery', emo: 'inspired', w: 1, h: 2, desc: 'Something new in your notebook.' },
    view: { name: 'Breathtaking view', emo: 'inspired', w: 2, h: 3, desc: 'The whole region from the Isle lookout.' },
    friend: { name: 'Made a friend', emo: 'happy', w: 2, h: 4, desc: 'A creature chose to come with you.' },
    company: { name: 'Good company', emo: 'happy', w: 1, h: 3, desc: 'Sat by the fire with your team.' },
    chat: { name: 'A nice chat', emo: 'happy', w: 1, h: 2, desc: 'Talked with someone you met.' },
    soaked: { name: 'Soaked', emo: 'uncomfortable', w: 1, h: 1.5, desc: 'Wet through from swimming.' },
    home: { name: 'Home comforts', emo: 'happy', w: 1, h: 3, desc: 'A visit to the Stacked Isle.' },
  };
  const EMOTIONS = {
    fine: { name: 'Fine', col: '#9aa3ad', desc: 'Nothing in particular.', fx: '' },
    happy: { name: 'Happy', col: '#ffb347', desc: 'Things are going well.', fx: 'Every skill grows a fifth faster. Creatures trust you a little faster.' },
    inspired: { name: 'Inspired', col: '#8a6cf0', desc: 'Full of wonder.', fx: 'Sketching and Naturalist grow half again as fast. You sketch a little faster.' },
    energized: { name: 'Energized', col: '#f5c518', desc: 'Ready for anything.', fx: 'You walk faster. Wayfinding grows faster.' },
    tired: { name: 'Tired', col: '#7d8fb3', desc: 'You need some rest.', fx: 'You walk slower and learn slower.' },
    uncomfortable: { name: 'Uncomfortable', col: '#e8743b', desc: 'Something is bothering you.', fx: 'Creatures find you harder to trust.' },
    lonely: { name: 'Lonely', col: '#4a90d9', desc: 'You could use some company.', fx: 'You try harder with creatures: a little more trust per try.' },
    restless: { name: 'Restless', col: '#c05fb0', desc: 'Bored, or short on wonder.', fx: 'You walk a little faster but learn slower.' },
  };
  const RANKS = [
    { at: 0, name: 'Wanderer' }, { at: 20, name: 'Note-taker' }, { at: 45, name: 'Tracker' },
    { at: 80, name: 'Field naturalist' }, { at: 130, name: 'Pathfinder' }, { at: 200, name: 'Keeper of the notebook' },
  ];
  life.data = { NEEDS, SKILLS, TRAITS, ITEMS, RECIPES, MOODLETS, EMOTIONS, RANKS };

  // ------------------------------------------------------------------ traits, skills, needs
  const has = (life.hasTrait = (id) => st.traits.includes(id));
  for (const s of SKILLS) st.skills[s.id] ||= { l: 1, xp: 0 };
  const xpNeed = (l) => Math.round(60 * Math.pow(l, 1.35));
  life.level = (id) => st.skills[id]?.l || 1;
  life.xp = (id, amount) => {
    const s = st.skills[id]; if (!s || s.l >= 10 || amount <= 0) return;
    let m = emoFx().xp;
    if (id === 'sketch' || id === 'naturalist') m *= emotion() === 'inspired' ? 1.5 / emoFx().xp : 1;
    if (id === 'naturalist' && has('bookish')) m *= 1.25;
    if (id === 'wayfinding' && emotion() === 'energized') m *= 1.3;
    s.xp += amount * m;
    while (s.l < 10 && s.xp >= xpNeed(s.l)) {
      s.xp -= xpNeed(s.l); s.l++;
      const perk = SK[id].perks[s.l];
      kit.toast(`<b>${esc(SK[id].name)} → level ${s.l}</b><span>${perk ? esc(perk) + '.' : 'Your skill grows.'}</span>`);
      skillPop(id, s.l);
      kit.emit('skillup', { id, l: s.l });
    }
    S.saveSoon(); refreshPanelSoon();
  };
  life.need = (id, delta) => { st.needs[id] = clamp((st.needs[id] ?? 50) + delta, 0, 100); refreshPanelSoon(); };
  life.addMoodlet = (id, hours) => {
    const m = MOODLETS[id]; if (!m) return;
    st.moodlets = st.moodlets.filter((x) => x.id !== id);
    st.moodlets.push({ id, until: absNow() + (hours || m.h) });
    S.saveSoon(); refreshPanelSoon();
  };
  life.item = (id, n = 1) => { st.satchel[id] = Math.max(0, (st.satchel[id] || 0) + n); if (!st.satchel[id]) delete st.satchel[id]; S.saveSoon(); refreshPanelSoon(); kit.emit('satchel'); };
  life.count = (id) => st.satchel[id] || 0;
  life.eat = (id) => {
    const it = ITEMS[id]; if (!it || !life.count(id) || !it.food) return false;
    life.item(id, -1);
    const boost = (has('hearty') ? 1.25 : 1) * (it.meal && life.level('cooking') >= 6 ? 1.2 : 1);
    for (const [k, v] of Object.entries(it.food)) life.need(k, v * (k === 'hunger' ? boost : 1));
    if (it.moodlet) life.addMoodlet(it.moodlet);
    if (it.meal) st.stats.meals++;
    kit.toast(`<b>${esc(it.name)}</b><span>${Object.entries(it.food).map(([k, v]) => `${NEEDS.find((n) => n.id === k).name} +${Math.round(v * (k === 'hunger' ? boost : 1))}`).join(' · ')}</span>`);
    return true;
  };

  // ------------------------------------------------------------------ mood
  function dynamicMoodlets() {
    const a = kit.A(), n = st.needs, out = [], h = a ? a.hour : 12;
    if (n.energy < 8) out.push({ name: 'Exhausted', emo: 'tired', w: 4, desc: 'You can barely keep your eyes open.' });
    else if (n.energy < 25) out.push({ name: 'Tired', emo: 'tired', w: 2, desc: 'Energy is low.' });
    if (n.hunger < 8) out.push({ name: 'Starving', emo: 'uncomfortable', w: 3, desc: 'Eat something soon.' });
    else if (n.hunger < 25) out.push({ name: 'Hungry', emo: 'uncomfortable', w: 1, desc: 'Your stomach is growling.' });
    if (n.social < 20) out.push({ name: 'Lonely', emo: 'lonely', w: 2, desc: 'Nobody to talk to for a while.' });
    if (n.fun < 20) out.push({ name: 'Bored', emo: 'restless', w: 2, desc: 'Nothing new for a while.' });
    if (n.wonder < 15) out.push({ name: 'Same old paths', emo: 'restless', w: 1, desc: 'Wonder is low.' });
    if (n.comfort > 85) out.push({ name: 'Cosy', emo: 'happy', w: 1, desc: 'Warm and comfortable.' });
    if (n.wonder > 80 && n.fun > 50) out.push({ name: 'Full of wonder', emo: 'inspired', w: 1, desc: 'The world feels big and new.' });
    if (n.energy > 90) out.push({ name: 'Lively', emo: 'energized', w: 1, desc: 'Plenty of energy.' });
    if (has('owl') && kit.night(h)) out.push({ name: 'Night air', emo: 'inspired', w: 1, desc: 'Night owl: the dark suits you.' });
    if (has('lark') && h >= 5 && h < 9) out.push({ name: 'Fresh morning', emo: 'energized', w: 1, desc: 'Early riser: your favourite hour.' });
    if (kit.night(h) && !has('brave') && !nearCamp() && !life.lantern?.() && !atIsle()) out.push({ name: 'Dark out here', emo: 'uncomfortable', w: 1, desc: 'Night, with no fire or light nearby.' });
    return out;
  }
  function allMoodlets() {
    const now = absNow();
    st.moodlets = st.moodlets.filter((m) => m.until > now && MOODLETS[m.id]);
    return [...st.moodlets.map((m) => ({ ...MOODLETS[m.id], left: m.until - now })), ...dynamicMoodlets()];
  }
  let emoCache = 'fine';
  function emotion() { return emoCache; }
  life.emotion = emotion;
  function computeEmotion() {
    const w = {};
    for (const m of allMoodlets()) w[m.emo] = (w[m.emo] || 0) + m.w;
    let best = 'fine', bw = 0.99;
    for (const [k, v] of Object.entries(w)) if (v > bw) { bw = v; best = k; }
    return best;
  }
  function emoFx(e = emotion()) {
    return {
      happy: { xp: 1.2, trust: 1.1, walk: 1 }, inspired: { xp: 1, trust: 1, walk: 1, sketch: 0.9 }, energized: { xp: 1, trust: 1, walk: 1.08 },
      tired: { xp: 0.8, trust: 0.95, walk: 0.88 }, uncomfortable: { xp: 1, trust: 0.85, walk: 1 }, lonely: { xp: 1, trust: 1.15, walk: 1 },
      restless: { xp: 0.9, trust: 1, walk: 1.05 }, fine: { xp: 1, trust: 1, walk: 1 },
    }[e];
  }
  life.trustMult = () => emoFx().trust * (has('animals') ? 1.2 : 1) * (1 + (life.level('befriending') - 1) * 0.04);
  life.patienceBonus = () => (has('gentle') ? 1 : 0) + (life.level('befriending') >= 6 ? 1 : 0);

  // speed and sketch time
  kit.mod((k, v) => {
    if (k === 'walk') return v * emoFx().walk * (st.needs.energy < 15 ? 0.85 : 1) * (has('wanderer') ? 1.05 : 1) * (1 + (life.level('wayfinding') - 1) * 0.01);
    if (k === 'swim') return v * (1 + (life.level('swimming') - 1) * 0.02) * (has('water') ? 1.1 : 1);
    if (k === 'sketch') return v * (1 - (life.level('sketch') - 1) * 0.022) * (emoFx().sketch || 1);
    if (k === 'rumours') return v + (life.level('naturalist') >= 8 ? 1 : 0);
    return v;
  });

  // ------------------------------------------------------------------ ranks
  life.renown = () => {
    const a = kit.A(); if (!a) return 0;
    const finds = Object.keys(a.xA.found).filter((k) => a.Wt[k]).length;
    const skills = SKILLS.reduce((t, s) => t + life.level(s.id) - 1, 0) * 2;
    const friends = Object.values(st.people).filter((p) => p.friend >= 40).length * 3;
    return finds + skills + friends + (window.__team ? window.__team.befriendedCount() * 4 : 0);
  };
  life.rank = () => { const r = life.renown(); let i = 0; RANKS.forEach((x, j) => { if (r >= x.at) i = j; }); return i; };
  life.teamSlots = () => 3 + Math.min(3, life.rank());

  // ------------------------------------------------------------------ the tick: needs drain, skills from walking, mood
  let lastEmo = null, soakedT = 0;
  kit.on('tick', ({ dh, moved, swim, hour }) => {
    const n = st.needs, run = moved > 3.0;
    const night = kit.night(hour), steady = window.__team ? window.__team.mult('energy') : 1;
    const teamN = window.__team ? window.__team.size() : 0;
    let eDrain = dh * 1.2 + moved * 0.008 * (run ? 1.6 : 1) * (swim ? 2 : 1);
    if (has('owl') && night) eDrain *= 0.75;
    if (life.level('wayfinding') >= 10) eDrain *= 0.8;
    life.need('energy', -eDrain * steady);
    life.need('hunger', -dh * 3.2 * (has('hearty') ? 1.3 : 1));
    life.need('fun', -dh * 2.4);
    life.need('social', -dh * 2.0 * Math.max(0.4, 1 - teamN * 0.1) * (has('loner') ? 0.6 : has('chatty') ? 1.3 : 1));
    let cDrain = dh * 1.0;
    if (swim && !has('water')) cDrain += dh * (life.level('swimming') >= 4 ? 3 : 6);
    if (night && !has('brave') && !life.lantern?.()) cDrain += dh * 1.5;
    if (nearCamp()) cDrain -= dh * 30;
    life.need('comfort', -cDrain);
    life.need('wonder', -dh * 2.2);
    if (moved) {
      if (swim) { st.stats.swum += moved; life.xp('swimming', moved * 0.5); soakedT = 1; }
      else { st.stats.paces += moved; life.xp('wayfinding', moved * 0.1); }
    }
    if (swim && life.level('swimming') < 8 && !has('water')) life.addMoodlet('soaked');
    const e = (emoCache = computeEmotion());
    if (e !== lastEmo) { if (lastEmo) moodPop(e); lastEmo = e; }
    updateHud(); updateContext();
    if (st.camp && st.camp.world === kit.A().W.id && distTo(st.camp) > 70) putOutCamp(true);
  });

  // notebook events
  kit.on('found', (id) => {
    const a = kit.A(), e = a.Wt[id]; if (!e) return;
    if (e.cat === 'Places') { life.need('wonder', 18); life.need('fun', has('wanderer') ? 12 : 6); life.xp('wayfinding', 60); }
    else if (id !== 'LEX-0034') {
      life.need('wonder', 12 * (has('collector') ? 1.5 : 1)); life.need('fun', 6);
      life.xp('sketch', 40 * (emotion() === 'inspired' && life.level('sketch') >= 5 ? 2 : 1)); life.xp('naturalist', 30);
      life.addMoodlet('discovery'); st.stats.sketches++;
    }
    checkRank();
  });
  let lastStamps = null;
  kit.on('tick', ({ a }) => {
    const n = Object.values(a.xA.stamps || {}).filter(Boolean).length;
    if (lastStamps !== null && n > lastStamps) { life.xp('naturalist', 15 * (n - lastStamps)); if (has('bookish')) life.need('fun', 5); }
    lastStamps = n;
  });

  // people: the speech sheet opening with someone's name
  const speechSeen = new MutationObserver(() => {
    const sp = $('#speech'); if (sp.hidden) return;
    const title = $('#speechBody h2')?.textContent || ''; if (!title) return;
    if (title === 'The rumour board') { kit.emit('board'); return; }
    const word = $('#speechBody .open')?.dataset.word || '';
    const p = (st.people[title] ||= { talks: 0, friend: 0, last: -99, word, world: kit.A().W.id });
    const now = absNow();
    if (now - p.last >= 1) {
      p.talks++; p.friend = Math.min(100, p.friend + 12); p.last = now; p.word = word || p.word;
      life.need('social', 18 * (has('chatty') ? 2 : has('loner') ? 0.6 : 1)); life.need('fun', 3); life.addMoodlet('chat');
      kit.emit('talk', { name: title, word });
      S.saveSoon(); checkRank();
    }
  });
  speechSeen.observe($('#speech'), { attributes: true, attributeFilter: ['hidden'] });
  speechSeen.observe($('#speechBody'), { childList: true });

  function checkRank() {
    const r = life.rank();
    if (r > st.rankSeen) {
      st.rankSeen = r; S.save();
      const slots = life.teamSlots();
      kit.toast(`<b>New rank: ${esc(RANKS[r].name)}</b><span>${r <= 3 ? `Your team can now hold ${slots}.` : 'Your name is getting around.'}</span>`);
      const a = kit.A(); kit.burst({ x: a.P.x, y: (a.P.y || 0) + 2.6, z: a.P.z }, 'gold', 14);
    }
  }
  life.checkRank = checkRank;

  // ------------------------------------------------------------------ 3D: forage
  const SPOTS = [
    { item: 'berries', zones: [8, 10], n: 16, seed: 901 }, { item: 'root', zones: [10, 9, 4], n: 12, seed: 902 },
    { item: 'capmush', zones: [8, 3], n: 12, seed: 903 }, { item: 'kelp', zones: 'shore', n: 10, seed: 904 },
    { item: 'honey', zones: [8, 10], n: 5, seed: 905 }, { item: 'mint', zones: [2], n: 8, seed: 906 },
  ];
  const spots = [];
  function forageModel(T, item, R) {
    const g = T.geo, b = new T.P();
    if (item === 'berries') {
      b.s(g.GA(0.55, 0), '#3f8f4a', { p: [0, 0.42, 0], s: [1.3, 0.85, 1.1], j: 0.12 }).s(g.GA(0.38, 0), '#4fa457', { p: [0.42, 0.32, 0.2], j: 0.1 });
      for (let i = 0; i < 7; i++) { const an = R() * 6.28, y = 0.3 + R() * 0.5; b.s(g.GA(0.085, 0), '#e8384f', { p: [Math.cos(an) * 0.62, y, Math.sin(an) * 0.5] }); }
    } else if (item === 'root') {
      for (let i = 0; i < 4; i++) { const an = i * 1.6; b.s(g.NA(0.09, 0.6, 4), '#6fbf4a', { p: [Math.cos(an) * 0.08, 0.38, Math.sin(an) * 0.08], r: [Math.cos(an) * 0.45, 0, Math.sin(an) * 0.45] }); }
      b.s(g.NA(0.16, 0.42, 5), '#f08a3c', { p: [0, 0.08, 0], r: [Math.PI, 0, 0] });
    } else if (item === 'capmush') {
      for (let i = 0; i < 3; i++) { const x = (i - 1) * 0.28, sc = 1 - Math.abs(i - 1) * 0.3; b.s(g.J(0.05 * sc, 0.08 * sc, 0.4 * sc, 5), '#f3ead7', { p: [x, 0.2 * sc, (i % 2) * 0.15] }).s(g.AA(0.24 * sc, 7, 4), '#c94f7c', { p: [x, 0.42 * sc, (i % 2) * 0.15], s: [1, 0.55, 1] }).g(g.GA(0.04, 0), '#ffd6f0', { p: [x + 0.08 * sc, 0.5 * sc, (i % 2) * 0.15 + 0.06] }); }
    } else if (item === 'kelp') {
      b.s(g.ce(0.3), '#7a7290', { p: [0, 0.08, 0], s: [1.2, 0.5, 1] });
      for (let i = 0; i < 4; i++) { const an = i * 1.7; b.s(g.NA(0.07, 1.1 + R() * 0.4, 4), '#2f9d6f', { p: [Math.cos(an) * 0.18, 0.55, Math.sin(an) * 0.18], r: [Math.cos(an) * 0.25, 0, Math.sin(an) * 0.25] }); }
    } else if (item === 'honey') {
      b.s(g.J(0.28, 0.34, 0.7, 7), '#6b4a35', { p: [0, 0.35, 0] }).s(g.J(0.2, 0.2, 0.32, 6), '#f2a93b', { p: [0.32, 0.5, 0], r: [0, 0, Math.PI / 2] }).g(g.GA(0.05, 0), '#ffd27a', { p: [0.46, 0.38, 0] });
    } else {
      for (let i = 0; i < 6; i++) { const an = i * 1.05; b.s(g.GA(0.13, 0), i % 2 ? '#bfe9e4' : '#9fe3dc', { p: [Math.cos(an) * 0.2, 0.16 + (i % 3) * 0.06, Math.sin(an) * 0.2], s: [1, 0.5, 1.4], r: [0, an, 0.4] }); }
      b.g(g.GA(0.05, 0), '#ffffff', { p: [0, 0.32, 0] });
    }
    const grp = new T.Group(); T.Pe(b.done(), grp);
    const mote = new T.Group(); T.Pe(new T.P().g(g.te(0.11), '#7dfff0', {}).done(), mote); mote.position.y = 1.3; grp.add(mote);
    grp.userData.mote = mote;
    return grp;
  }
  function buildForage(a) {
    const T = kit.T(), sc = a.WORLDS.region.scene;
    for (const def of SPOTS) {
      const pts = T.scatter(def.zones, Math.round(def.n * kit.mob), def.seed, 22);
      pts.forEach((p, i) => {
        const key = def.item + i, y = a.h(p[0], p[1]);
        if (def.item !== 'kelp' && y < 0.3) return;
        const m = forageModel(T, def.item, kit.rnd(kit.hash(key)));
        m.position.set(p[0], Math.max(y, -0.2), p[1]); m.rotation.y = kit.rnd(kit.hash(key + 'r'))() * 6.28; sc.add(m);
        spots.push({ key, item: def.item, x: p[0], z: p[1], y, m });
      });
    }
    refreshSpots();
  }
  const spotReady = (s) => !(st.picked[s.key] && absNow() - st.picked[s.key] < 20);
  // a spot shows when it has regrown and is near enough to see (far ones cost a draw for nothing)
  const spotNear = (s) => { const a = kit.A(); return !a || !a.P || Math.hypot(s.x - a.P.x, s.z - a.P.z) < 190; };
  function refreshSpots() { for (const s of spots) s.m.visible = spotReady(s) && spotNear(s); }
  life.spots = () => spots;
  kit.frame((dt, t) => { for (const s of spots) if (s.m.visible) { s.m.userData.mote.position.y = 1.3 + Math.sin(t * 2 + s.x) * 0.12; s.m.userData.mote.rotation.y = t; } });
  function gather(s) {
    const lvl = life.level('foraging');
    let n = lvl >= 9 ? 2 : lvl >= 3 && Math.random() < 0.35 ? 2 : 1;
    life.item(s.item, n); st.picked[s.key] = absNow(); s.m.visible = false;
    life.xp('foraging', 15); life.need('fun', 2);
    let extra = '';
    if (lvl >= 6 && Math.random() < 0.15) { life.item('honey', 1); extra = ' And a piece of honeycomb.'; }
    kit.burst({ x: s.x, y: s.y + 0.8, z: s.z }, 'teal', 6);
    kit.toast(`<b>${esc(ITEMS[s.item].name)}${n > 1 ? ' ×' + n : ''}</b><span>Into your satchel.${extra}</span>`);
    S.saveSoon();
  }

  // ------------------------------------------------------------------ 3D: camp
  let campObj = null;
  const distTo = (o) => { const P = kit.A().P; return Math.hypot(P.x - o.x, P.z - o.z); };
  function nearCamp() { return !!(st.camp && campObj && st.camp.world === kit.A()?.W.id && distTo(st.camp) < 7); }
  life.nearCamp = nearCamp;
  function atIsle() { return !!window.__isle?.near?.(); }
  function buildCamp(a) {
    if (campObj) { campObj.sc.remove(campObj.g); campObj = null; }
    if (!st.camp || !a.WORLDS[st.camp.world]) return;
    const T = kit.T(), g = T.geo, R = kit.rnd(kit.hash('camp' + st.camp.x));
    const b = new T.P();
    for (let i = 0; i < 9; i++) { const an = (i / 9) * 6.28; b.s(g.ce(0.2 + R() * 0.06), i % 2 ? '#8d8696' : '#a49dab', { p: [Math.cos(an) * 0.75, 0.1, Math.sin(an) * 0.75], s: [1, 0.7, 1], j: 0.05 }); }
    for (let i = 0; i < 3; i++) b.s(g.J(0.08, 0.09, 1.1, 6), '#6b4a35', { p: [0, 0.18, 0], r: [Math.PI / 2, (i / 3) * 3.14, 0.3] });
    b.s(g.W(0.9, 0.12, 1.8), '#c94f5c', { p: [2.1, 0.07, 0.6], r: [0, 0.4, 0] }).s(g.W(0.6, 0.16, 0.35), '#f3ead7', { p: [1.85, 0.16, -0.05], r: [0, 0.4, 0] });
    b.s(g.J(0.05, 0.05, 1.3, 5), '#6b4a35', { p: [-1.6, 0.65, -0.4] }).s(g.W(0.5, 0.4, 0.06), '#f2c84b', { p: [-1.6, 1.15, -0.37] });
    const grp = new T.Group(); T.Pe(b.done(), grp);
    const flames = [];
    [['#ffb02e', 0.32, 0.9], ['#ff6a2a', 0.22, 0.65], ['#fff2a8', 0.12, 0.42]].forEach(([c, r, h], i) => {
      const f = new T.Group(); T.Pe(new T.P().g(g.NA(r, h, 5), c, { p: [0, h / 2, 0] }).done(), f); f.position.y = 0.15 + i * 0.02; grp.add(f); flames.push(f);
    });
    const light = new T.PointLight('#ffb36b', 2.4, 16, 1.4); light.position.y = 1.2; grp.add(light);
    if (st.camp.fixY && st.camp.world === a.W.id) { st.camp.y = Math.max(0, a.h(st.camp.x, st.camp.z)); delete st.camp.fixY; S.save(); }
    grp.position.set(st.camp.x, st.camp.y, st.camp.z);
    const sc = a.WORLDS[st.camp.world].scene; sc.add(grp);
    campObj = { g: grp, sc, flames, light };
  }
  kit.frame((dt, t) => {
    if (!campObj) return;
    campObj.flames.forEach((f, i) => { f.scale.set(1 + Math.sin(t * 9 + i) * 0.12, 1 + Math.sin(t * 13 + i * 2) * 0.22, 1 + Math.cos(t * 8 + i) * 0.12); f.rotation.y = t * (1 + i * 0.6); });
    campObj.light.intensity = 2.2 + Math.sin(t * 11) * 0.3 + Math.sin(t * 23) * 0.2;
    if (Math.random() < dt * 1.5) { const p = campObj.g.position; kit.burst({ x: p.x, y: p.y + 0.9, z: p.z }, 'gold', 1, campObj.sc); }
  });
  life.makeCamp = () => {
    const a = kit.A();
    if (a.P.swim) { kit.toast('<b>No camp here</b><span>Find dry land first.</span>'); return; }
    if (atIsle()) { window.__isle.open(); return; }
    if (!nearCamp()) {
      const y = a.h(a.P.x, a.P.z), yaw = a.P.yaw || 0;
      st.camp = { x: a.P.x + Math.sin(yaw) * 1.8, z: a.P.z + Math.cos(yaw) * 1.8, y, world: a.W.id, sat: false };
      st.camp.y = a.h(st.camp.x, st.camp.z);
      buildCamp(a); S.save();
      kit.toast('<b>You make camp</b><span>A small fire, a bedroll. Rest, cook and sleep here.</span>');
    }
    openCamp();
  };
  function putOutCamp(quiet) {
    if (campObj) { campObj.sc.remove(campObj.g); campObj = null; }
    st.camp = null; S.save(); closeCamp();
    if (!quiet) kit.toast('<b>Fire out</b><span>You scatter the embers and pack the bedroll.</span>');
  }

  // time passing at camp or at home
  life.passTime = (hours, msg) => {
    const a = kit.A(), fade = $('#fade'), m = $('#fadeMsg');
    m.textContent = msg || ''; fade.classList.add('on');
    setTimeout(() => { a.setHour(a.hour + hours); setTimeout(() => fade.classList.remove('on'), 500); }, 450);
    life.need('hunger', -hours * 1.6); life.need('social', -hours * 0.6); life.need('fun', -hours * 0.8); life.need('wonder', -hours * 0.8);
  };
  life.rest = (hours = 1, home = false) => {
    life.need('energy', 16 * hours * (home ? 1.3 : 1)); life.need('comfort', 14 * hours);
    life.passTime(hours, home ? 'A quiet hour indoors…' : 'An hour by the fire…');
  };
  life.canSleep = () => { const h = kit.A().hour; return h >= 18 || h < 5; };
  life.sleep = (home = false) => {
    const a = kit.A(), h = a.hour, add = ((24 - h + 6.5) % 24) || 24;
    life.passTime(add, home ? 'You sleep in the bunk room…' : 'The night passes by the fire…');
    st.needs.energy = has('lark') ? 100 : 96; life.need('comfort', 35);
    life.addMoodlet('rested'); if (!home) life.addMoodlet('stars');
    st.stats.nights++;
    window.__team?.onSleep();
    S.save();
  };
  life.cook = (rid) => {
    const r = RECIPES.find((x) => x.id === rid); if (!r || life.level('cooking') < r.lvl) return false;
    if (!Object.entries(r.need).every(([k, v]) => life.count(k) >= v)) return false;
    for (const [k, v] of Object.entries(r.need)) life.item(k, -v);
    life.item(rid, 1); life.xp('cooking', 30); life.need('fun', 4);
    kit.toast(`<b>${esc(ITEMS[rid].name)}</b><span>Cooked and wrapped. It’s in your satchel.</span>`);
    return true;
  };

  // ------------------------------------------------------------------ the camp sheet
  const campEl = document.createElement('aside');
  campEl.id = 'camp'; campEl.className = 'sheet fc-sheet'; campEl.hidden = true; campEl.dataset.fcModal = '';
  campEl.innerHTML = '<div class="paper"><div id="campBody"></div><div class="row"><button class="fc-close">Leave the fire</button></div></div>';
  document.body.appendChild(campEl);
  let campView = 'main';
  function openCamp() { campView = 'main'; kit.openModal('#camp'); renderCamp(); }
  function closeCamp() { campEl.hidden = true; }
  life.openCamp = openCamp;
  campEl.querySelector('.fc-close').onclick = closeCamp;
  function recipeHtml(home) {
    return `<h3>Cook</h3><ul class="fc-list">${RECIPES.map((r) => {
      const it = ITEMS[r.id], ok = Object.entries(r.need).every(([k, v]) => life.count(k) >= v), lock = life.level('cooking') < r.lvl;
      return `<li class="${lock ? 'lock' : ''}"><span class="fc-dot" style="background:${it.col}"></span><span><b>${esc(it.name)}</b><small>${lock ? `Cooking level ${r.lvl}` : Object.entries(r.need).map(([k, v]) => `${v} ${esc(ITEMS[k].name.toLowerCase())} (${life.count(k)})`).join(', ')}</small></span><button data-cook="${r.id}" ${ok && !lock ? '' : 'disabled'}>Cook</button></li>`;
    }).join('')}</ul>`;
  }
  life.recipeHtml = recipeHtml;
  function foodHtml() {
    const foods = Object.entries(st.satchel).filter(([k]) => ITEMS[k]?.food);
    return `<h3>Eat</h3>${foods.length ? `<ul class="fc-list">${foods.map(([k, n]) => `<li><span class="fc-dot" style="background:${ITEMS[k].col}"></span><span><b>${esc(ITEMS[k].name)} ×${n}</b><small>${Object.entries(ITEMS[k].food).map(([nk, v]) => `${nk} +${v}`).join(', ')}</small></span><button data-eat="${k}">Eat</button></li>`).join('')}</ul>` : '<p class="note">Your satchel has no food. Look for the teal motes in the wild.</p>'}`;
  }
  life.foodHtml = foodHtml;
  function renderCamp() {
    const a = kit.A(), team = window.__team, sat = st.camp?.sat;
    let html = `<h2>${kit.icon('camp')} Your camp</h2><p class="fc-when">${kit.fmtHour(a.hour)}, day ${a.day}</p>`;
    if (campView === 'cook') html += recipeHtml() + '<button class="fc-back" data-view="main">← Back</button>';
    else if (campView === 'eat') html += foodHtml() + '<button class="fc-back" data-view="main">← Back</button>';
    else {
      html += `<div class="fc-actions">
        <button data-act="rest">${kit.icon('energy')}<b>Rest an hour</b><small>Energy and comfort</small></button>
        <button data-act="sleep" ${life.canSleep() ? '' : 'disabled'}>${kit.icon('mood')}<b>Sleep until morning</b><small>${life.canSleep() ? 'Wake rested at dawn' : 'After 18:00'}</small></button>
        <button data-view="cook">${kit.icon('cooking')}<b>Cook</b><small>Level ${life.level('cooking')}</small></button>
        <button data-view="eat">${kit.icon('hunger')}<b>Eat</b><small>${Object.keys(st.satchel).filter((k) => ITEMS[k]?.food).length} kinds of food</small></button>
        <button data-act="sit" ${team && team.size() && !sat ? '' : 'disabled'}>${kit.icon('team')}<b>Sit with your team</b><small>${team && team.size() ? (sat ? 'Done for this camp' : 'Social, fun and bond') : 'Befriend a creature first'}</small></button>
        <button data-act="out">${kit.icon('camp')}<b>Put out the fire</b><small>Pack up</small></button></div>`;
    }
    $('#campBody').innerHTML = html;
  }
  campEl.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.view) { campView = b.dataset.view; renderCamp(); return; }
    if (b.dataset.cook) { life.cook(b.dataset.cook); renderCamp(); return; }
    if (b.dataset.eat) { life.eat(b.dataset.eat); renderCamp(); return; }
    const act = b.dataset.act;
    if (act === 'rest') { life.rest(1); setTimeout(renderCamp, 1000); }
    if (act === 'sleep') { life.sleep(false); closeCamp(); }
    if (act === 'sit') { st.camp.sat = true; life.need('social', 12); life.need('fun', 10); life.addMoodlet('company'); window.__team?.campSit(); renderCamp(); }
    if (act === 'out') putOutCamp(false);
  });

  // ------------------------------------------------------------------ context action (F): gather, befriend, the lift, make camp
  const providers = [];
  life.context = (fn) => providers.push(fn);
  life.context(() => {
    const a = kit.A(); if (a.W.id !== 'region' || a.P.swim) return null;
    let best = null, bd = 2.8;
    for (const s of spots) { if (!s.m.visible) continue; const d = Math.hypot(s.x - a.P.x, s.z - a.P.z); if (d < bd) { bd = d; best = s; } }
    return best ? { label: `Gather ${ITEMS[best.item].name.toLowerCase()}`, icon: 'foraging', pri: 3, act: () => gather(best) } : null;
  });
  life.context(() => (nearCamp() ? { label: 'Sit by your fire', icon: 'camp', pri: 1, act: openCamp } : null));
  const actBtn = document.createElement('button');
  actBtn.id = 'lifeAct'; actBtn.hidden = true;
  $('#hud').appendChild(actBtn);
  let current = null;
  function updateContext() {
    if (kit.modalOpen()) { actBtn.hidden = true; current = null; return; }
    let best = null;
    for (const fn of providers) { const c = fn(); if (c && (!best || c.pri > best.pri)) best = c; }
    current = best;
    actBtn.hidden = !best;
    if (best) { const html = `${kit.icon(best.icon)}<span>${esc(best.label)}</span><kbd>F</kbd>`; if (actBtn.dataset.h !== html) { actBtn.innerHTML = html; actBtn.dataset.h = html; } }
  }
  life.updateContext = updateContext;
  actBtn.onclick = () => current?.act();
  kit.key('KeyF', () => { if (kit.modalOpen()) return; updateContext(); if (current) current.act(); else life.makeCamp(); return true; });

  // ------------------------------------------------------------------ HUD: portrait, mood, needs at a glance
  function portraitSvg(size = 64) {
    const look = kit.A()?.xA.look || {}, cloak = look.cloak || '#ff5d8f', accent = look.accent || '#7dfff0';
    return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><defs><radialGradient id="pg${size}" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#efe6d6"/></radialGradient></defs>
      <circle cx="32" cy="32" r="31" fill="url(#pg${size})"/>
      <path d="M8 64c2-14 10-21 24-21s22 7 24 21z" fill="${cloak}" stroke="#17141f" stroke-width="2"/>
      <path d="M32 6c-11 0-18 10-18 22 0 6 2 12 5 16h26c3-4 5-10 5-16C50 16 43 6 32 6z" fill="${cloak}" stroke="#17141f" stroke-width="2" stroke-linejoin="round"/>
      <path d="M32 2c3 2 4 5 3 8" fill="none" stroke="#17141f" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="32" cy="29" rx="11" ry="12" fill="#1a1424"/>
      <circle cx="27.5" cy="28" r="2.4" fill="${accent}"/><circle cx="36.5" cy="28" r="2.4" fill="${accent}"/>
      <path d="M46 40l9-30" stroke="#6b4a35" stroke-width="2.5" stroke-linecap="round"/><path d="M55 6l3 4-3 4-3-4z" fill="#ffe27a" stroke="#17141f" stroke-width="1.4"/></svg>`;
  }
  life.portraitSvg = portraitSvg;
  function moodFace(e, size = 22) {
    const c = EMOTIONS[e].col;
    const mouth = { happy: 'M7 13c1.5 2.5 8.5 2.5 10 0', inspired: 'M8 13.5c1 1.6 7 1.6 8 0', energized: 'M7 12.5h10c0 3-2 4.5-5 4.5s-5-1.5-5-4.5z', fine: 'M8 14h8', tired: 'M8 15c2-1 6-1 8 0', uncomfortable: 'M7 15c2-2 3 1 5-1s3 1 5-1', lonely: 'M8 16c2-2.4 6-2.4 8 0', restless: 'M7 14c2-1.2 3 1.2 5 0s3-1.2 5 0' }[e];
    const eyes = e === 'tired' ? '<path d="M7 9.5h3M14 9.5h3"/>' : e === 'inspired' ? '<path d="M8.5 8l.8 1.6 1.7.2-1.3 1.1.4 1.7-1.6-.9-1.5.9.4-1.7L6.1 9.8l1.7-.2zM15.5 8l.8 1.6 1.7.2-1.3 1.1.4 1.7-1.6-.9-1.5.9.4-1.7-1.3-1.1 1.7-.2z" fill="#17141f"/>' : '<circle cx="8.6" cy="9.5" r="1.1" fill="#17141f"/><circle cx="15.4" cy="9.5" r="1.1" fill="#17141f"/>';
    return `<svg class="face" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="#17141f" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="10.2" fill="${c}"/>${eyes}<path d="${mouth}" ${e === 'energized' ? 'fill="#fff"' : ''}/></svg>`;
  }
  life.moodFace = moodFace;
  const hud = document.createElement('div');
  hud.id = 'lifeHud';
  hud.innerHTML = `<button id="lifePortrait" title="Your naturalist (P)" aria-label="Open your character panel"></button>
    <div class="lifeSlip"><b id="lifeName"></b><span id="lifeMood"></span><div id="lifeBars">${NEEDS.map((n) => `<i data-n="${n.id}" title="${n.name}"><u></u></i>`).join('')}</div></div>`;
  $('#hud').appendChild(hud);
  function displayName() { return st.name || 'The naturalist'; }
  let hudKey = '';
  function updateHud() {
    const e = emotion(), key = e + displayName() + NEEDS.map((n) => Math.round(st.needs[n.id] / 4)).join() + (kit.A()?.xA.look?.cloak || '');
    if (key === hudKey) return; hudKey = key;
    $('#lifePortrait').innerHTML = portraitSvg(58) + moodFace(e, 22);
    $('#lifePortrait').style.setProperty('--mood', EMOTIONS[e].col);
    $('#lifeName').textContent = displayName();
    $('#lifeMood').innerHTML = esc(EMOTIONS[e].name);
    for (const n of NEEDS) { const v = st.needs[n.id], el = hud.querySelector(`[data-n="${n.id}"] u`); el.style.height = v + '%'; el.style.background = needCol(v); el.parentElement.classList.toggle('low', v < 25); }
  }
  const needCol = (v) => (v > 60 ? '#5fbf6a' : v > 30 ? '#f5b82e' : '#e8504f');
  life.needCol = needCol;

  // a mood bubble over the naturalist's head when the mood changes
  let bubble = null;
  function moodPop(e) {
    const a = kit.A(), c = EMOTIONS[e].col;
    const tex = kit.canvasTex(256, 128, (g) => {
      g.fillStyle = '#fffdf7'; g.strokeStyle = '#17141f'; g.lineWidth = 6;
      g.beginPath(); g.roundRect(8, 8, 240, 92, 30); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(112, 98); g.lineTo(128, 122); g.lineTo(140, 98); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#fffdf7'; g.fillRect(114, 92, 24, 9);
      g.fillStyle = c; g.beginPath(); g.arc(56, 54, 30, 0, 7); g.fill(); g.stroke();
      g.fillStyle = '#17141f'; g.font = '600 40px Caveat, cursive'; g.textBaseline = 'middle'; g.fillText(EMOTIONS[e].name, 98, 56);
    });
    if (bubble) { bubble.m.parent?.remove(bubble.m); }
    const m = kit.billboard(tex, 1); m.scale.set(2.2, 1.1, 1); a.W.scene.add(m);
    bubble = { m, t: 0 };
  }
  kit.frame((dt) => {
    if (!bubble) return;
    const a = kit.A(); bubble.t += dt;
    bubble.m.position.set(a.P.x, (a.P.y || a.h(a.P.x, a.P.z)) + 3.4 + Math.min(bubble.t, 0.4) * 0.6, a.P.z);
    bubble.m.quaternion.copy(a.cam.quaternion);
    bubble.m.material.opacity = bubble.t > 2.6 ? Math.max(0, 1 - (bubble.t - 2.6) / 0.5) : 1;
    if (bubble.t > 3.1) { bubble.m.parent?.remove(bubble.m); bubble.m.material.map.dispose(); bubble = null; }
  });
  function skillPop(id) { const a = kit.A(); kit.burst({ x: a.P.x, y: (a.P.y || 0) + 2.4, z: a.P.z }, 'gold', 9); }

  // ------------------------------------------------------------------ the character panel
  const TABS = [
    { id: 'needs', name: 'Needs', icon: 'needs' }, { id: 'mood', name: 'Mood', icon: 'mood' }, { id: 'skills', name: 'Skills', icon: 'skills' },
    { id: 'traits', name: 'Traits', icon: 'traits' }, { id: 'team', name: 'Team', icon: 'team' }, { id: 'people', name: 'People', icon: 'people' },
    { id: 'satchel', name: 'Satchel', icon: 'satchel' },
  ];
  const extTabs = {};
  life.registerTab = (id, render, onClick) => { extTabs[id] = { render, onClick }; };
  const panel = document.createElement('section');
  panel.id = 'life'; panel.hidden = true; panel.setAttribute('aria-label', 'Your naturalist');
  panel.innerHTML = `<header class="life-head"><div class="life-port"></div><div class="life-id"><input id="lifeNameIn" maxlength="28" placeholder="The naturalist" aria-label="Your name"><div id="lifeRank"></div></div><button class="fc-close" aria-label="Close">×</button></header>
    <nav class="life-tabs" role="tablist">${TABS.map((t) => `<button role="tab" data-tab="${t.id}" title="${t.name}">${kit.icon(t.icon)}<span>${t.name}</span></button>`).join('')}</nav>
    <div class="life-body" id="lifeBody"></div><p class="life-foot">A game proposal: needs, skills, traits and companions are not in your register.</p>`;
  document.body.appendChild(panel);
  life.openPanel = (tab) => { if (tab) st.tab = tab; panel.hidden = false; renderPanel(); };
  life.closePanel = () => { panel.hidden = true; };
  panel.querySelector('.fc-close').onclick = life.closePanel;
  $('#lifePortrait').onclick = () => (panel.hidden ? life.openPanel() : life.closePanel());
  kit.key('KeyP', () => { panel.hidden ? life.openPanel() : life.closePanel(); return true; });
  kit.key('Escape', () => { if (!panel.hidden) life.closePanel(); });
  $('#lifeNameIn').addEventListener('input', (e) => { st.name = e.target.value.trim(); S.saveSoon(); updateHud(); });
  panel.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]'); if (t) { st.tab = t.dataset.tab; renderPanel(); return; }
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.eat) { life.eat(b.dataset.eat); return; }
    if (b.dataset.trait) {
      const id = b.dataset.trait;
      if (st.traits.includes(id)) st.traits = st.traits.filter((x) => x !== id);
      else if (st.traits.length < 3) st.traits.push(id);
      S.save(); renderPanel(); return;
    }
    if (b.dataset.act === 'camp') { life.closePanel(); life.makeCamp(); return; }
    extTabs[st.tab]?.onClick?.(e, b);
  });
  let rp = 0;
  function refreshPanelSoon() { if (panel.hidden || rp) return; rp = setTimeout(() => { rp = 0; renderPanel(true); }, 300); }
  life.refresh = refreshPanelSoon;
  function bar(v, col) { v = Math.round(clamp(v, 0, 100)); return `<span class="lbar"><u style="width:${v}%;background:${col || needCol(v)}"></u></span>`; }
  const setHtml = (el, html) => { if (el._h !== html) { el._h = html; el.innerHTML = html; } };
  life.setHtml = setHtml;
  life.bar = bar;
  function renderPanel(soft) {
    if (panel.hidden) return;
    setHtml(panel.querySelector('.life-port'), portraitSvg(68) + moodFace(emotion(), 24));
    panel.querySelector('.life-port').style.setProperty('--mood', EMOTIONS[emotion()].col);
    const ni = $('#lifeNameIn'); if (document.activeElement !== ni) ni.value = st.name;
    const r = life.rank(), ren = life.renown(), next = RANKS[r + 1];
    setHtml($('#lifeRank'), `<b>${esc(RANKS[r].name)}</b> ${next ? `${bar(((ren - RANKS[r].at) / (next.at - RANKS[r].at)) * 100, '#13a89c')}<small>${ren} of ${next.at} renown to ${esc(next.name)}</small>` : '<small>The highest rank</small>'}`);
    panel.querySelectorAll('.life-tabs button').forEach((b) => { b.setAttribute('aria-selected', b.dataset.tab === st.tab); b.classList.toggle('dot', b.dataset.tab === 'traits' && st.traits.length < 3); });
    const body = $('#lifeBody'), top = body.scrollTop;
    setHtml(body, renderTab(st.tab));
    if (soft) body.scrollTop = top;
  }
  function renderTab(tab) {
    const a = kit.A();
    if (tab === 'needs') {
      return `<ul class="needs">${NEEDS.map((n) => { const v = st.needs[n.id]; return `<li class="${v < 25 ? 'low' : ''}">${kit.icon(n.icon)}<span><b>${n.name}</b>${bar(v)}<small>${esc(n.hint)}</small></span></li>`; }).join('')}</ul>
        <button class="fc-btn" data-act="camp">${kit.icon('camp')} ${nearCamp() ? 'Sit by your fire' : 'Make camp here'} <kbd>F</kbd></button>`;
    }
    if (tab === 'mood') {
      const e = emotion(), E = EMOTIONS[e], ms = allMoodlets();
      return `<div class="moodcard" style="--mood:${E.col}">${moodFace(e, 54)}<div><h2>${E.name}</h2><p>${esc(E.desc)}</p>${E.fx ? `<p class="fx">${esc(E.fx)}</p>` : ''}</div></div>
        <h3>Moodlets</h3>${ms.length ? `<ul class="moodlets">${ms.map((m) => `<li style="--mood:${EMOTIONS[m.emo].col}">${moodFace(m.emo, 26)}<span><b>${esc(m.name)}</b><small>${esc(m.desc)}${m.left ? ` · about ${Math.max(1, Math.round(m.left))} h left` : ''}</small></span><i>${'+'.repeat(m.w)}</i></li>`).join('')}</ul>` : '<p class="note">Nothing in particular right now.</p>'}`;
    }
    if (tab === 'skills') {
      return `<ul class="skills">${SKILLS.map((s) => { const k = st.skills[s.id], nextPerk = Object.entries(s.perks).find(([l]) => +l > k.l); return `<li>${kit.icon(s.icon)}<span><b>${s.name} <em>level ${k.l}</em></b><span class="pips">${Array.from({ length: 10 }, (_, i) => `<i class="${i < k.l ? 'on' : ''}"></i>`).join('')}</span>${k.l < 10 ? bar((k.xp / xpNeed(k.l)) * 100, '#8a6cf0') : ''}<small>${esc(s.how)}${nextPerk ? ` Level ${nextPerk[0]}: ${esc(nextPerk[1].toLowerCase())}.` : ' Mastered.'}</small></span></li>`; }).join('')}</ul>
        <p class="note">Ink perks live on the <button class="linkish" onclick="document.querySelector('#bCraft').click()">Field craft</button> page.</p>`;
    }
    if (tab === 'traits') {
      const pick = st.traits.length < 3;
      return `${pick ? `<p class="lead">Who is your naturalist? Pick three traits (${st.traits.length} of 3). You can change them later at the Stacked Isle.</p>` : '<p class="lead">Your traits. Change them at the mirror in the Stacked Isle.</p>'}
        <div class="traits">${TRAITS.filter((t) => pick || st.traits.includes(t.id)).map((t) => `<button class="trait ${st.traits.includes(t.id) ? 'on' : ''}" ${pick ? `data-trait="${t.id}"` : 'disabled'}><b>${esc(t.name)}</b><small>${esc(t.desc)}</small></button>`).join('')}</div>`;
    }
    if (tab === 'people') {
      const ps = Object.entries(st.people).sort((x, y) => y[1].friend - x[1].friend);
      const lvl = (f) => (f >= 90 ? 'Close friend' : f >= 70 ? 'Good friend' : f >= 40 ? 'Friend' : f >= 15 ? 'Acquaintance' : 'Stranger');
      return ps.length ? `<ul class="people">${ps.map(([n, p]) => `<li><span class="pav">${esc(n[0] || '?')}</span><span><b>${esc(n)}</b>${bar(p.friend, '#ff8fb1')}<small>${lvl(p.friend)} · talked ${p.talks} time${p.talks === 1 ? '' : 's'}${p.word && a.Wt[p.word] ? ` · uses the word ${esc(a.Wt[p.word].word || a.Wt[p.word].name)}` : ''}</small></span></li>`).join('')}</ul><p class="note">Talk to someone again after an hour to grow your friendship.</p>`
        : '<p class="note">You haven’t met anyone yet. Look for people near the waystation and walk up to them.</p>';
    }
    if (tab === 'satchel') {
      const items = Object.entries(st.satchel);
      return `${items.length ? `<div class="satchel">${items.map(([k, n]) => `<div class="itm"><span class="blob" style="--c:${ITEMS[k].col}"></span><b>${esc(ITEMS[k].name)}</b><em>×${n}</em><small>${esc(ITEMS[k].desc)}</small>${ITEMS[k].food ? `<button data-eat="${k}">Eat</button>` : ''}</div>`).join('')}</div>` : '<p class="note">Empty. Teal motes in the wild mark food you can gather (F).</p>'}
        <h3>Recipes</h3><ul class="fc-list">${RECIPES.map((r) => `<li class="${life.level('cooking') < r.lvl ? 'lock' : ''}"><span class="fc-dot" style="background:${ITEMS[r.id].col}"></span><span><b>${esc(ITEMS[r.id].name)}</b><small>${life.level('cooking') < r.lvl ? `Cooking level ${r.lvl}` : Object.entries(r.need).map(([k, v]) => `${v} ${esc(ITEMS[k].name.toLowerCase())}`).join(', ')} · cook at a camp or the Isle</small></span></li>`).join('')}</ul>`;
    }
    if (extTabs[tab]) return extTabs[tab].render();
    return '';
  }
  life.renderPanel = renderPanel;

  // ------------------------------------------------------------------ boot
  kit.ready((a) => {
    if (a.W.id === 'region') buildForage(a);
    else { const wait = setInterval(() => { if (kit.A().W.id === 'region') { clearInterval(wait); buildForage(kit.A()); } }, 1000); }
    buildCamp(a);
    lastEmo = emoCache = computeEmotion();
    updateHud();
    st.rankSeen = Math.max(st.rankSeen, life.rank());
    setInterval(refreshSpots, 1500);
    setInterval(S.save, 15000);
    addEventListener('pagehide', S.save);
  });
  // a camp in a realm the game builds later
  kit.on('world', () => { if (st.camp && !campObj) buildCamp(kit.A()); });
})();
