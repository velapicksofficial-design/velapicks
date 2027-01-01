/* ==========================================================================
   VelaPicks — European Level-Progression Mini-Games & Coin Ledger (games.js)
   ========================================================================== */
(function () {
  'use strict';

  // 1. Storage Keys
  const COIN_KEY = 'vp_coins_v1';
  const CHECKIN_KEY = 'vp_last_checkin_v1';
  const STREAK_KEY = 'vp_checkin_streak_v1';
  const SPIN_KEY = 'vp_last_spin_v1';
  const UNLOCK_KEY = 'vp_unlocked_deals_v1';
  const LEVEL_KEY = 'vp_game_level_v1';

  // 2. European High-Milestone Level Tiers (Pure Entertainment & VIP Deal Unlocks)
  const LEVEL_TIERS = [
    { level: 1, name: 'Bronze Explorer', cost: 0, mult: 1 },
    { level: 2, name: 'Emerald Strategist', cost: 1200, mult: 2 },
    { level: 3, name: 'Champagne Tactician', cost: 3500, mult: 3 },
    { level: 4, name: 'Royal Vault Master', cost: 8000, mult: 5 },
    { level: 5, name: 'Grand Obsidian Legend', cost: 20000, mult: 8 }
  ];

  // Runtime Game Variables
  let wheelAngle = 0;
  let wheelSpinning = false;
  let activeInterval = null;
  let activeRaf = null;

  function clearActiveTimers() {
    if (activeInterval) {
      clearInterval(activeInterval);
      activeInterval = null;
    }
    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
  }

  // 3. Central Coin & Level Ledger
  window.getVelaCoins = function () {
    const val = parseInt(localStorage.getItem(COIN_KEY) || '100', 10);
    return Number.isNaN(val) ? 100 : val;
  };

  window.setVelaCoins = function (amount) {
    const safe = Math.max(0, Math.floor(Number(amount) || 0));
    localStorage.setItem(COIN_KEY, String(safe));
    window.updateCoinUI();
    return safe;
  };

  window.addVelaCoins = function (delta, reason) {
    const next = window.setVelaCoins(window.getVelaCoins() + delta);
    if (reason && typeof window.showActionToast === 'function') {
      window.showActionToast((delta >= 0 ? '+' : '') + delta + ' 🪙 • ' + reason);
    }
    return next;
  };

  window.updateCoinUI = function () {
    const coins = window.getVelaCoins();
    const hEl = document.getElementById('headerCoinCount');
    const mEl = document.getElementById('modalCoinCount');
    if (hEl) hEl.textContent = coins.toLocaleString('en-US');
    if (mEl) mEl.textContent = coins.toLocaleString('en-US');
  };

  window.getUnlockedGameLevel = function () {
    const lv = parseInt(localStorage.getItem(LEVEL_KEY) || '1', 10);
    return Math.min(LEVEL_TIERS.length, Math.max(1, Number.isNaN(lv) ? 1 : lv));
  };

  function getCurrentTier() {
    return LEVEL_TIERS[window.getUnlockedGameLevel() - 1] || LEVEL_TIERS[0];
  }

  window.unlockNextGameLevel = function () {
    const curLv = window.getUnlockedGameLevel();
    if (curLv >= LEVEL_TIERS.length) {
      if (typeof window.showActionToast === 'function') {
        window.showActionToast('👑 Maximum Level 5 already unlocked!');
      }
      return false;
    }
    const nextTier = LEVEL_TIERS[curLv];
    const coins = window.getVelaCoins();
    if (coins < nextTier.cost) {
      if (typeof window.showActionToast === 'function') {
        window.showActionToast('🔒 Need ' + nextTier.cost.toLocaleString('en-US') + ' 🪙 to unlock Level ' + nextTier.level + '!');
      }
      return false;
    }
    window.setVelaCoins(coins - nextTier.cost);
    localStorage.setItem(LEVEL_KEY, String(nextTier.level));
    if (typeof window.showActionToast === 'function') {
      window.showActionToast('🎉 Level ' + nextTier.level + ' (' + nextTier.name + ') Unlocked! Rewards x' + nextTier.mult);
    }
    return true;
  };
  // 4. VIP Deal Unlock Bridge (Used by app.js)
  window.isDealUnlocked = function (dealId) {
    try {
      const list = JSON.parse(localStorage.getItem(UNLOCK_KEY) || '[]');
      return Array.isArray(list) && list.includes(dealId);
    } catch (e) {
      return false;
    }
  };

  window.unlockVipDeal = function (dealId, cost) {
    const current = window.getVelaCoins();
    if (current < cost) {
      if (typeof window.showActionToast === 'function') {
        window.showActionToast('Need ' + cost + ' 🪙! Play European Level Games to earn more.');
      }
      if (typeof window.openModal === 'function') {
        window.openModal('gamesModal');
      }
      return false;
    }
    window.setVelaCoins(current - cost);
    try {
      const list = JSON.parse(localStorage.getItem(UNLOCK_KEY) || '[]');
      if (!list.includes(dealId)) list.push(dealId);
      localStorage.setItem(UNLOCK_KEY, JSON.stringify(list));
    } catch (e) {
      localStorage.setItem(UNLOCK_KEY, JSON.stringify([dealId]));
    }
    if (typeof window.showActionToast === 'function') {
      window.showActionToast('VIP Deal Unlocked (-' + cost + ' 🪙)!');
    }
    if (typeof window.renderDeals === 'function') {
      window.renderDeals();
    }
    return true;
  };

  // 5. Daily Check-In + 7-Day Streak Bonus
  function getTodayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function getYesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().slice(0, 10);
  }

  window.claimDailyCheckIn = function () {
    const today = getTodayStr();
    const last = localStorage.getItem(CHECKIN_KEY) || '';
    if (last === today) {
      if (typeof window.showActionToast === 'function') {
        window.showActionToast('Already claimed today! Return tomorrow to continue your streak.');
      }
      return false;
    }

    let streak = parseInt(localStorage.getItem(STREAK_KEY) || '0', 10) || 0;
    streak = (last === getYesterdayStr()) ? Math.min(7, streak + 1) : 1;
    const bonus = streak * 50; // Day 1: +50, Day 2: +100 ... Day 7: +350

    localStorage.setItem(CHECKIN_KEY, today);
    localStorage.setItem(STREAK_KEY, String(streak));
    window.addVelaCoins(bonus, 'Day ' + streak + ' Check-In Streak!');
    return true;
  };

  // 6. Game Stage Router & Level Header Bar
  function buildLevelBannerHTML(tabKey) {
    const tier = getCurrentTier();
    const nextTier = LEVEL_TIERS[tier.level] || null;
    const nextBtn = nextTier
      ? '<button type="button" class="btn-outline-gold btn-xs" onclick="unlockNextGameLevel(); switchGameTab(\'' + tabKey + '\', document.querySelector(\'.game-tab.active\'))">🔓 Unlock Lv.' + nextTier.level + ' (' + nextTier.cost.toLocaleString('en-US') + ' 🪙)</button>'
      : '<span class="mint-text" style="font-size:11.5px;font-weight:700;">👑 MAX LEVEL</span>';

    return [
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;margin-bottom:10px;border-radius:10px;background:rgba(10,54,42,0.65);border:1px solid rgba(229,193,88,0.3);font-size:12px;">',
      '  <div><strong>Lv.' + tier.level + ' • ' + tier.name + '</strong> <span style="color:#34D399;">(x' + tier.mult + ' Coins)</span></div>',
      '  <div>' + nextBtn + '</div>',
      '</div>'
    ].join('\n');
  }

  window.switchGameTab = function (tabName, btnEl) {
    clearActiveTimers();
    document.querySelectorAll('.game-tab').forEach(function (b) {
      b.classList.remove('active');
    });
    if (btnEl) btnEl.classList.add('active');

    const stage = document.getElementById('gameStage');
    if (!stage) return;

    if (tabName === 'checkin') renderCheckInGame(stage);
    else if (tabName === 'wheel') renderWheelGame(stage);
    else if (tabName === 'vault') renderJewelMatchGame(stage);
    else if (tabName === 'mystery') renderSafeCrackerGame(stage);
  };
  // 7. Game 1: Daily Check-In + 7-Day Streak UI
  function renderCheckInGame(stage) {
    const today = getTodayStr();
    const last = localStorage.getItem(CHECKIN_KEY) || '';
    const claimed = last === today;
    let streak = parseInt(localStorage.getItem(STREAK_KEY) || '0', 10) || 0;
    if (!claimed && last !== getYesterdayStr()) streak = 0;
    const nextDay = claimed ? streak : Math.min(7, streak + 1);
    const nextReward = nextDay * 50;

    let daysHtml = '';
    for (let d = 1; d <= 7; d++) {
      const done = d <= streak;
      daysHtml += '<div style="padding:6px 4px;border-radius:8px;text-align:center;font-size:11px;border:1px solid ' +
        (done ? '#34D399' : 'rgba(229,193,88,0.28)') + ';background:' +
        (done ? 'rgba(52,211,153,0.18)' : 'rgba(3,23,18,0.55)') + ';">' +
        '<div>Day ' + d + '</div><strong>+' + (d * 50) + '</strong></div>';
    }

    stage.innerHTML = buildLevelBannerHTML('checkin') +
      '<h4>📅 Daily Emerald Check-In &amp; 7-Day Streak</h4>' +
      '<p class="muted-sm">Check in every day without missing a beat to multiply your daily coin reward up to +350 🪙!</p>' +
      '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:12px 0;">' + daysHtml + '</div>' +
      '<button type="button" class="btn-gold" ' + (claimed ? 'disabled' : '') + ' onclick="claimDailyCheckIn(); switchGameTab(\'checkin\', document.querySelector(\'.game-tab.active\'))">' +
      (claimed ? '✅ Claimed Today (Day ' + streak + ' Streak)' : '🎁 Claim Day ' + nextDay + ' (+' + nextReward + ' 🪙)') +
      '</button>';
  }

  // 8. Game 2: Level-Progressive Lucky Spin Wheel
  function renderWheelGame(stage) {
    const tier = getCurrentTier();
    stage.innerHTML = buildLevelBannerHTML('wheel') +
      '<h4>🎡 Champagne Gold Lucky Spin (x' + tier.mult + ' Multiplier)</h4>' +
      '<p class="muted-sm">Higher unlocked levels multiply every wheel prize automatically!</p>' +
      '<div class="wheel-box" id="luckyWheelEl" style="transform:rotate(' + wheelAngle + 'deg);">' +
      '  <div class="wheel-center">SPIN</div>' +
      '</div>' +
      '<button type="button" class="btn-gold" id="spinWheelBtn" onclick="spinLuckyWheel()">🎯 Spin Wheel (3 Free Daily)</button>';
  }

  window.spinLuckyWheel = function () {
    if (wheelSpinning) return;
    const today = getTodayStr();
    const key = SPIN_KEY + '_' + today;
    const spinsToday = parseInt(localStorage.getItem(key) || '0', 10) || 0;
    if (spinsToday >= 3) {
      if (typeof window.showActionToast === 'function') {
        window.showActionToast('Daily limit (3 spins) reached! Play Royal Jewel Match or Safe-Cracker.');
      }
      return;
    }

    wheelSpinning = true;
    localStorage.setItem(key, String(spinsToday + 1));
    const basePrizes = [40, 60, 100, 50, 150, 80];
    const idx = Math.floor(Math.random() * basePrizes.length);
    const tier = getCurrentTier();
    const reward = basePrizes[idx] * tier.mult;

    wheelAngle += 1440 + idx * 60 + 25;
    const wheel = document.getElementById('luckyWheelEl');
    if (wheel) wheel.style.transform = 'rotate(' + wheelAngle + 'deg)';

    setTimeout(function () {
      wheelSpinning = false;
      const left = 3 - (spinsToday + 1);
      window.addVelaCoins(reward, 'Lv.' + tier.level + ' Lucky Wheel (' + left + ' spins left)');
    }, 3250);
  };

  // 9. Game 3: European Royal Jewel 3-Match Puzzle (Offline + Online)
  const JEWELS = ['💎', '👑', '🪙', '🍀', '🔮'];
  let jewelBoard = [];
  let jewelSelected = -1;
  let jewelMoves = 12;
  let jewelScore = 0;

  function renderJewelMatchGame(stage) {
    const tier = getCurrentTier();
    jewelMoves = 12;
    jewelScore = 0;
    jewelSelected = -1;
    jewelBoard = [];
    for (let i = 0; i < 25; i++) {
      jewelBoard.push(JEWELS[Math.floor(Math.random() * JEWELS.length)]);
    }
    resolveBoardMatches(false);
    drawJewelBoard(stage, tier);
  }
  function drawJewelBoard(stage, tier) {
    let cells = '';
    for (let i = 0; i < 25; i++) {
      const isSel = i === jewelSelected;
      cells += '<button type="button" onclick="tapJewelCell(' + i + ')" style="height:44px;font-size:1.35rem;border-radius:8px;cursor:pointer;border:2px solid ' +
        (isSel ? '#E5C158' : 'rgba(255,255,255,0.12)') + ';background:' +
        (isSel ? 'rgba(229,193,88,0.25)' : 'rgba(3,23,18,0.72)') + ';">' + jewelBoard[i] + '</button>';
    }

    stage.innerHTML = buildLevelBannerHTML('vault') +
      '<h4>💎 Royal Jewel 3-Match (Lv.' + tier.level + ')</h4>' +
      '<p class="muted-sm">Swap adjacent jewels to match 3 in a row/column! Moves left: <strong>' + jewelMoves + '</strong> • Score: <strong style="color:#34D399;">' + jewelScore + '</strong></p>' +
      '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-width:265px;margin:10px auto;">' + cells + '</div>';
  }

  window.tapJewelCell = function (idx) {
    const stage = document.getElementById('gameStage');
    if (!stage || jewelMoves <= 0) return;
    const tier = getCurrentTier();

    if (jewelSelected === -1) {
      jewelSelected = idx;
      drawJewelBoard(stage, tier);
      return;
    }

    const r1 = Math.floor(jewelSelected / 5), c1 = jewelSelected % 5;
    const r2 = Math.floor(idx / 5), c2 = idx % 5;
    const isAdj = Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;

    if (!isAdj) {
      jewelSelected = idx;
      drawJewelBoard(stage, tier);
      return;
    }

    const tmp = jewelBoard[jewelSelected];
    jewelBoard[jewelSelected] = jewelBoard[idx];
    jewelBoard[idx] = tmp;
    jewelSelected = -1;
    jewelMoves -= 1;

    const matched = resolveBoardMatches(true);
    if (matched > 0) {
      jewelScore += matched * 15 * tier.mult;
    }

    if (jewelMoves <= 0) {
      const reward = Math.max(40 * tier.mult, jewelScore);
      stage.innerHTML = buildLevelBannerHTML('vault') +
        '<div style="padding:20px 10px;text-align:center;">' +
        '<h4>🏆 Stage Complete!</h4>' +
        '<p class="muted-sm">You earned <strong>' + reward + ' 🪙</strong> in Royal Jewel Match!</p>' +
        '<button type="button" class="btn-gold" onclick="switchGameTab(\'vault\', document.querySelector(\'.game-tab.active\'))">🔄 Play Again</button>' +
        '</div>';
      window.addVelaCoins(reward, 'Royal Jewel Match Victory!');
    } else {
      drawJewelBoard(stage, tier);
    }
  };

  function resolveBoardMatches(awardPoints) {
    let totalMatched = 0;
    let found = true;
    while (found) {
      found = false;
      const toClear = new Set();
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 3; c++) {
          const i = r * 5 + c;
          if (jewelBoard[i] === jewelBoard[i + 1] && jewelBoard[i] === jewelBoard[i + 2]) {
            toClear.add(i); toClear.add(i + 1); toClear.add(i + 2);
          }
        }
      }
      for (let c = 0; c < 5; c++) {
        for (let r = 0; r < 3; r++) {
          const i = r * 5 + c;
          if (jewelBoard[i] === jewelBoard[i + 5] && jewelBoard[i] === jewelBoard[i + 10]) {
            toClear.add(i); toClear.add(i + 5); toClear.add(i + 10);
          }
        }
      }
      if (toClear.size > 0) {
        found = true;
        if (awardPoints) totalMatched += toClear.size;
        toClear.forEach(function (idx) {
          jewelBoard[idx] = JEWELS[Math.floor(Math.random() * JEWELS.length)];
        });
      }
    }
    return totalMatched;
  }

  // 10. Game 4: European Safe-Cracker Lock Timing Game
  let dialPos = 0;
  let dialDir = 1;
  let dialRunning = false;

  function renderSafeCrackerGame(stage) {
    const tier = getCurrentTier();
    dialPos = 10;
    dialDir = 1;
    dialRunning = true;

    stage.innerHTML = buildLevelBannerHTML('mystery') +
      '<h4>🔐 Safe-Cracker Vault (Lv.' + tier.level + ' Timing Challenge)</h4>' +
      '<p class="muted-sm">Tap <strong>CRACK LOCK</strong> when the golden marker enters the green zone (42%–58%)!</p>' +
      '<div style="position:relative;height:36px;border-radius:999px;background:rgba(3,23,18,0.85);border:1px solid rgba(229,193,88,0.35);margin:14px 0;overflow:hidden;">' +
      '  <div style="position:absolute;left:42%;width:16%;top:0;bottom:0;background:rgba(52,211,153,0.38);border-left:2px solid #34D399;border-right:2px solid #34D399;"></div>' +
      '  <div id="safeDialPin" style="position:absolute;left:10%;top:3px;bottom:3px;width:8px;border-radius:4px;background:#E5C158;box-shadow:0 0 10px #E5C158;"></div>' +
      '</div>' +
      '<button type="button" class="btn-gold full-w" onclick="attemptSafeCrack()">🔓 CRACK LOCK NOW</button>';

    const speed = 1.35 + tier.level * 0.35;
    function stepDial() {
      if (!dialRunning) return;
      dialPos += dialDir * speed;
      if (dialPos >= 94) { dialPos = 94; dialDir = -1; }
      if (dialPos <= 2) { dialPos = 2; dialDir = 1; }
      const pin = document.getElementById('safeDialPin');
      if (pin) pin.style.left = dialPos + '%';
      activeRaf = requestAnimationFrame(stepDial);
    }
    activeRaf = requestAnimationFrame(stepDial);
  }

  window.attemptSafeCrack = function () {
    if (!dialRunning) return;
    dialRunning = false;
    clearActiveTimers();
    const tier = getCurrentTier();
    const hit = dialPos >= 41 && dialPos <= 59;
    const reward = (hit ? 120 : 20) * tier.mult;

    if (hit) {
      window.addVelaCoins(reward, 'Vault Cracked! Perfect Timing!');
    } else {
      window.addVelaCoins(reward, 'Near Miss Consolation Bonus');
    }
    setTimeout(function () {
      const stage = document.getElementById('gameStage');
      if (stage && document.querySelector('#gamesModal:not(.hidden)')) {
        renderSafeCrackerGame(stage);
      }
    }, 900);
  };
    // 11. Game 5: Hero Banner Sliding Tile Puzzle (Uses hero1.jpg / hero2.jpg / hero3.jpg)
  const HERO_PUZZLE_IMGS = ['hero1.jpg', 'hero2.jpg', 'hero3.jpg'];
  const HERO_PUZZLE_FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 300 300'%3E%3Cdefs%3E%3ClinearGradient id='hp' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%2305281E'/%3E%3Cstop offset='100%25' stop-color='%23031712'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='300' height='300' fill='url(%23hp)'/%3E%3Ccircle cx='150' cy='150' r='110' fill='none' stroke='%23E5C158' stroke-width='8'/%3E%3Cpath d='M95 100L150 215L205 100H178L150 160L122 100H95Z' fill='%23E5C158'/%3E%3C/svg%3E";

  let puzzleTiles = [];
  let puzzleMoves = 0;
  let puzzleImgUrl = 'hero1.jpg';

  function ensureHeroPuzzleTab() {
    const tabsBar = document.querySelector('#gamesModal .game-tabs');
    if (tabsBar && !document.getElementById('tabHeroPuzzleBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'tabHeroPuzzleBtn';
      btn.className = 'game-tab';
      btn.textContent = '🧩 Hero Puzzle';
      btn.onclick = function () {
        window.switchGameTab('heropuzzle', btn);
      };
      tabsBar.appendChild(btn);
    }
  }

  const origSwitchGameTab = window.switchGameTab;
  window.switchGameTab = function (tabName, btnEl) {
    ensureHeroPuzzleTab();
    if (tabName === 'heropuzzle') {
      clearActiveTimers();
      document.querySelectorAll('.game-tab').forEach(function (b) {
        b.classList.remove('active');
      });
      if (btnEl) btnEl.classList.add('active');
      const stage = document.getElementById('gameStage');
      if (stage) startHeroPuzzleGame(stage);
      return;
    }
    if (typeof origSwitchGameTab === 'function') {
      origSwitchGameTab(tabName, btnEl);
    }
  };

  function startHeroPuzzleGame(stage) {
    puzzleMoves = 0;
    const rawChoice = HERO_PUZZLE_IMGS[Math.floor(Math.random() * HERO_PUZZLE_IMGS.length)];
    puzzleImgUrl = rawChoice;

    const probe = new Image();
    probe.onerror = function () {
      puzzleImgUrl = HERO_PUZZLE_FALLBACK;
      drawHeroPuzzleBoard(stage);
    };
    probe.onload = function () {
      drawHeroPuzzleBoard(stage);
    };
    probe.src = rawChoice;

    // 3x3 Solvable Shuffled Tile Indices (8 is the empty slot)
    puzzleTiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    let emptyIdx = 8;
    for (let s = 0; s < 35; s++) {
      const r = Math.floor(emptyIdx / 3), c = emptyIdx % 3;
      const neighbors = [];
      if (r > 0) neighbors.push(emptyIdx - 3);
      if (r < 2) neighbors.push(emptyIdx + 3);
      if (c > 0) neighbors.push(emptyIdx - 1);
      if (c < 2) neighbors.push(emptyIdx + 1);
      const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      puzzleTiles[emptyIdx] = puzzleTiles[pick];
      puzzleTiles[pick] = 8;
      emptyIdx = pick;
    }
    drawHeroPuzzleBoard(stage);
  }

  function drawHeroPuzzleBoard(stage) {
    const tier = getCurrentTier();
    let gridHtml = '';
    for (let pos = 0; pos < 9; pos++) {
      const tileId = puzzleTiles[pos];
      if (tileId === 8) {
        gridHtml += '<div style="height:82px;border-radius:8px;background:rgba(3,23,18,0.85);border:1px dashed rgba(229,193,88,0.35);"></div>';
      } else {
        const bgX = (tileId % 3) * 50;
        const bgY = Math.floor(tileId / 3) * 50;
        gridHtml += '<button type="button" onclick="moveHeroPuzzleTile(' + pos + ')" style="height:82px;border-radius:8px;border:1px solid #E5C158;cursor:pointer;background-image:url(\'' + puzzleImgUrl + '\');background-size:300% 300%;background-position:' + bgX + '% ' + bgY + '%;color:#F8FAFC;font-weight:800;text-shadow:0 1px 4px #000;display:flex;align-items:flex-end;justify-content:flex-end;padding:4px;font-size:11px;">' + (tileId + 1) + '</button>';
      }
    }

    stage.innerHTML = buildLevelBannerHTML('heropuzzle') +
      '<h4>🧩 Hero Banner Sliding Puzzle (Lv.' + tier.level + ')</h4>' +
      '<p class="muted-sm">Tap tiles next to the empty slot to restore the Hero image (1–8 in order)! Moves: <strong>' + puzzleMoves + '</strong></p>' +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:260px;margin:10px auto;">' + gridHtml + '</div>' +
      '<button type="button" class="btn-glass btn-xs" onclick="switchGameTab(\'heropuzzle\', document.getElementById(\'tabHeroPuzzleBtn\'))">🔀 Shuffle New Hero</button>';
  }

  window.moveHeroPuzzleTile = function (pos) {
    const stage = document.getElementById('gameStage');
    if (!stage) return;
    const emptyIdx = puzzleTiles.indexOf(8);
    const r1 = Math.floor(pos / 3), c1 = pos % 3;
    const r2 = Math.floor(emptyIdx / 3), c2 = emptyIdx % 3;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    puzzleTiles[emptyIdx] = puzzleTiles[pos];
    puzzleTiles[pos] = 8;
    puzzleMoves += 1;

    const isSolved = puzzleTiles.every(function (val, idx) { return val === idx; });
    if (isSolved) {
      const tier = getCurrentTier();
      const prize = 250 * tier.mult;
      stage.innerHTML = buildLevelBannerHTML('heropuzzle') +
        '<div style="padding:18px 10px;text-align:center;">' +
        '<h4>🎉 Hero Banner Restored!</h4>' +
        '<p class="muted-sm">Solved in ' + puzzleMoves + ' moves! Reward: <strong>+' + prize + ' 🪙</strong></p>' +
        '<button type="button" class="btn-gold" onclick="switchGameTab(\'heropuzzle\', document.getElementById(\'tabHeroPuzzleBtn\'))">▶ Play Next Banner</button>' +
        '</div>';
      window.addVelaCoins(prize, 'Hero Puzzle Mastered!');
    } else {
      drawHeroPuzzleBoard(stage);
    }
  };
})();
