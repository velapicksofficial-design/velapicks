/* VelaPicks Play & Earn Mini-Games & Central Coin Ledger */
(function () {
  const COIN_KEY = "vp_coins_v1";
  const CHECKIN_KEY = "vp_last_checkin_v1";
  const SPIN_KEY = "vp_last_spin_v1";
  const UNLOCK_KEY = "vp_unlocked_deals_v1";

  let wheelAngle = 0;
  let wheelSpinning = false;
  let vaultScore = 0;
  let vaultTimer = null;
  let vaultTimeLeft = 15;

  window.getVelaCoins = function () {
    const val = parseInt(localStorage.getItem(COIN_KEY) || "100", 10);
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
    if (reason && typeof window.showActionToast === "function") {
      window.showActionToast(`${delta >= 0 ? "+" : ""}${delta} 🪙 • ${reason}`);
    }
    return next;
  };

  window.updateCoinUI = function () {
    const coins = window.getVelaCoins();
    const hEl = document.getElementById("headerCoinCount");
    const mEl = document.getElementById("modalCoinCount");
    if (hEl) hEl.textContent = String(coins);
    if (mEl) mEl.textContent = String(coins);
  };

  window.isDealUnlocked = function (dealId) {
    try {
      const list = JSON.parse(localStorage.getItem(UNLOCK_KEY) || "[]");
      return Array.isArray(list) && list.includes(dealId);
    } catch (e) {
      return false;
    }
  };

  window.unlockVipDeal = function (dealId, cost) {
    const current = window.getVelaCoins();
    if (current < cost) {
      window.showActionToast(`Need ${cost} 🪙! Play Mini-Games to earn more.`);
      window.openModal("gamesModal");
      return false;
    }
    window.setVelaCoins(current - cost);
    try {
      const list = JSON.parse(localStorage.getItem(UNLOCK_KEY) || "[]");
      if (!list.includes(dealId)) list.push(dealId);
      localStorage.setItem(UNLOCK_KEY, JSON.stringify(list));
    } catch (e) {
      localStorage.setItem(UNLOCK_KEY, JSON.stringify([dealId]));
    }
    window.showActionToast(`VIP Deal Unlocked (-${cost} 🪙)!`);
    if (typeof window.renderDeals === "function") window.renderDeals();
    return true;
  };

  window.claimDailyCheckIn = function () {
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem(CHECKIN_KEY) === today) {
      window.showActionToast("Already claimed today's +50 🪙! Come back tomorrow.");
      return false;
    }
    localStorage.setItem(CHECKIN_KEY, today);
    window.addVelaCoins(50, "Daily Check-In Reward!");
    return true;
  };

  window.switchGameTab = function (tabName, btnEl) {
    if (vaultTimer) {
      clearInterval(vaultTimer);
      vaultTimer = null;
    }
    document.querySelectorAll(".game-tab").forEach((b) => b.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    const stage = document.getElementById("gameStage");
    if (!stage) return;

    if (tabName === "checkin") renderCheckInGame(stage);
    else if (tabName === "wheel") renderWheelGame(stage);
    else if (tabName === "vault") renderVaultGame(stage);
    else if (tabName === "mystery") renderMysteryGame(stage);
  };
  function renderCheckInGame(stage) {
    const today = new Date().toISOString().slice(0, 10);
    const claimed = localStorage.getItem(CHECKIN_KEY) === today;
    stage.innerHTML = `
      <h4>📅 Daily Emerald Check-In</h4>
      <p class="muted-sm">Visit VelaPicks daily to claim +50 free VelaCoins for VIP Deal unlocks.</p>
      <div style="font-size:2.4rem;margin:10px 0;">${claimed ? "✅" : "🎁"}</div>
      <button type="button" class="btn-gold" ${claimed ? "disabled" : ""} onclick="claimDailyCheckIn(); switchGameTab('checkin', document.querySelector('.game-tab.active'))">
        ${claimed ? "Claimed Today (+50 🪙)" : "Claim +50 🪙 Now"}
      </button>
    `;
  }

  function renderWheelGame(stage) {
    stage.innerHTML = `
      <h4>🎡 Champagne Gold Lucky Spin</h4>
      <p class="muted-sm">Spin the wheel to win 10, 25, 50, or 100 VelaCoins!</p>
      <div class="wheel-box" id="luckyWheelEl" style="transform:rotate(${wheelAngle}deg);">
        <div class="wheel-center">SPIN</div>
      </div>
      <button type="button" class="btn-gold" id="spinWheelBtn" onclick="spinLuckyWheel()">🎯 Spin Wheel (Free)</button>
    `;
  }

  window.spinLuckyWheel = function () {
    if (wheelSpinning) return;
    const today = new Date().toISOString().slice(0, 10);
    const spinsToday = parseInt(localStorage.getItem(SPIN_KEY + "_" + today) || "0", 10);
    if (spinsToday >= 3) {
      window.showActionToast("Daily limit (3 spins) reached! Try Gold Vault or Mystery Box.");
      return;
    }
    wheelSpinning = true;
    localStorage.setItem(SPIN_KEY + "_" + today, String(spinsToday + 1));
    const prizes = [10, 25, 50, 15, 100, 30];
    const idx = Math.floor(Math.random() * prizes.length);
    const reward = prizes[idx];
    wheelAngle += 1440 + idx * 60 + 25;
    const wheel = document.getElementById("luckyWheelEl");
    if (wheel) wheel.style.transform = `rotate(${wheelAngle}deg)`;
    setTimeout(() => {
      wheelSpinning = false;
      window.addVelaCoins(reward, `Lucky Wheel Winner (${3 - (spinsToday + 1)} spins left today)`);
    }, 3250);
  };

  function renderVaultGame(stage) {
    vaultScore = 0;
    vaultTimeLeft = 15;
    stage.innerHTML = `
      <h4>💰 Gold Vault Catcher (15s Blitz)</h4>
      <p class="muted-sm">Tap the falling gold gems before time runs out! Each catch = +5 🪙.</p>
      <div style="display:flex;justify-content:space-around;font-weight:700;margin-bottom:8px;">
        <span>Time: <strong id="vaultTimeEl">15</strong>s</span>
        <span>Caught: <strong id="vaultScoreEl">0</strong> 🪙</span>
      </div>
      <div id="vaultArena" style="position:relative;height:160px;border-radius:10px;border:1px solid var(--border-strong);background:var(--bg-primary);overflow:hidden;">
        <button type="button" class="btn-gold" style="margin-top:56px;" onclick="startVaultGame()">▶ Start 15s Blitz</button>
      </div>
    `;
  }

  window.startVaultGame = function () {
    const arena = document.getElementById("vaultArena");
    if (!arena) return;
    vaultScore = 0;
    vaultTimeLeft = 15;
    spawnVaultCoin(arena);
    vaultTimer = setInterval(() => {
      vaultTimeLeft -= 1;
      const tEl = document.getElementById("vaultTimeEl");
      if (tEl) tEl.textContent = String(vaultTimeLeft);
      if (vaultTimeLeft <= 0) {
        clearInterval(vaultTimer);
        vaultTimer = null;
        arena.innerHTML = `<div style="padding-top:52px;"><strong>Time Up!</strong><p class="muted-sm">You caught ${vaultScore} 🪙</p></div>`;
        if (vaultScore > 0) window.addVelaCoins(vaultScore, "Gold Vault Blitz!");
      } else {
        spawnVaultCoin(arena);
      }
    }, 1000);
  };

  function spawnVaultCoin(arena) {
    const left = 10 + Math.floor(Math.random() * 75);
    const top = 10 + Math.floor(Math.random() * 65);
    arena.innerHTML = `<button type="button" style="position:absolute;left:${left}%;top:${top}%;font-size:1.7rem;background:none;border:none;cursor:pointer;" onclick="catchVaultGem()">🪙</button>`;
  }

  window.catchVaultGem = function () {
    vaultScore += 5;
    const sEl = document.getElementById("vaultScoreEl");
    if (sEl) sEl.textContent = String(vaultScore);
    const arena = document.getElementById("vaultArena");
    if (arena) spawnVaultCoin(arena);
  };

  function renderMysteryGame(stage) {
    stage.innerHTML = `
      <h4>🎁 Royal Mystery Gift Box</h4>
      <p class="muted-sm">Pick 1 of the 3 Emerald Vault Boxes to reveal an instant coin bonus!</p>
      <div class="mystery-grid">
        <button type="button" class="mystery-box-btn" onclick="openMysteryBox(this)">🎁</button>
        <button type="button" class="mystery-box-btn" onclick="openMysteryBox(this)">🎁</button>
        <button type="button" class="mystery-box-btn" onclick="openMysteryBox(this)">🎁</button>
      </div>
    `;
  }

  window.openMysteryBox = function (btn) {
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem("vp_mystery_" + today) === "1") {
      window.showActionToast("Mystery Box already opened today! Return tomorrow.");
      return;
    }
    localStorage.setItem("vp_mystery_" + today, "1");
    const rewards = [20, 35, 60];
    const win = rewards[Math.floor(Math.random() * rewards.length)];
    btn.textContent = `+${win}🪙`;
    window.addVelaCoins(win, "Mystery Box Reward!");
  };
})();
