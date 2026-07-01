/* ==========================================================================
   ICONIC ASHAD — SCRIPT.JS
   Sommaire :
   1. État global & LocalStorage
   2. Utilitaires génériques
   3. Navigation & scroll reveal
   4. Système d'XP & niveaux
   5. Gestion des défis
   6. Gestion des objectifs
   7. Gestion des récompenses
   8. Calendrier
   9. Journal
   10. Statistiques
   11. Badges
   12. Citations
   13. Paramètres
   14. Contact
   15. Modales génériques
   16. Initialisation
   ========================================================================== */

(function(){
  "use strict";

  /* ==========================================================================
     1. ÉTAT GLOBAL & LOCALSTORAGE
     ========================================================================== */
  const STORAGE_KEY = "iconicAshad_state_v1";

  const DEFAULT_QUOTES = [
    { text: "La discipline est le pont entre les objectifs et les résultats.", author: "Jim Rohn" },
    { text: "Chaque jour est un vote pour la personne que tu veux devenir.", author: "James Clear" },
    { text: "Ce n'est pas ce que nous faisons de temps en temps qui façonne notre vie, mais ce que nous faisons constamment.", author: "Anthony Robbins" },
    { text: "La motivation te fait démarrer. L'habitude te fait continuer.", author: "Jim Ryun" },
    { text: "Le confort aujourd'hui est le prix de la médiocrité demain.", author: "Ashad" }
  ];

  const LEVELS = [
    { level:1, name:"Débutant", xpRequired:0 },
    { level:2, name:"Motivé", xpRequired:100 },
    { level:3, name:"Constant", xpRequired:250 },
    { level:4, name:"Rigoureux", xpRequired:450 },
    { level:5, name:"Discipliné", xpRequired:700 },
    { level:6, name:"Résilient", xpRequired:1000 },
    { level:7, name:"Concentré", xpRequired:1350 },
    { level:8, name:"Endurant", xpRequired:1750 },
    { level:9, name:"Redoutable", xpRequired:2200 },
    { level:10, name:"Mental d'acier", xpRequired:2700 },
    { level:15, name:"Maître de soi", xpRequired:5500 },
    { level:20, name:"Iconic", xpRequired:9500 },
    { level:30, name:"Légendaire", xpRequired:20000 },
    { level:50, name:"Ashad Legend", xpRequired:55000 }
  ];

  const XP_TABLE = { facile:10, moyen:25, difficile:50, tresdifficile:100 };

  const BADGES_DEF = [
    { id:"first-challenge", icon:"🔥", name:"Premier défi", desc:"Termine ton tout premier défi.", check: s => s.stats.challengesCompleted >= 1 },
    { id:"streak-7", icon:"📅", name:"7 jours de suite", desc:"Maintiens un streak de 7 jours.", check: s => s.stats.bestStreak >= 7 },
    { id:"streak-30", icon:"🗓️", name:"30 jours", desc:"Maintiens un streak de 30 jours.", check: s => s.stats.bestStreak >= 30 },
    { id:"100-challenges", icon:"💯", name:"100 défis", desc:"Termine 100 défis au total.", check: s => s.stats.challengesCompleted >= 100 },
    { id:"discipline-machine", icon:"⚙️", name:"Machine de discipline", desc:"Atteins le niveau 10.", check: s => getLevelInfo(s.xp).level >= 10 },
    { id:"iron-mind", icon:"🧠", name:"Mental d'acier", desc:"Termine 10 défis difficiles ou plus.", check: s => s.stats.hardChallengesCompleted >= 10 },
    { id:"iconic", icon:"👑", name:"Iconic", desc:"Atteins le niveau 20.", check: s => getLevelInfo(s.xp).level >= 20 }
  ];

  function defaultState(){
    return {
      xp: 0,
      xpHistory: [],
      challenges: [
        { id: uid(), title:"30 min de lecture", icon:"📖", difficulty:"facile", deadline:"", color:"#C9A24B", done:false, createdAt: todayISO() },
        { id: uid(), title:"Séance de sport", icon:"💪", difficulty:"moyen", deadline:"", color:"#4ADE80", done:false, createdAt: todayISO() },
        { id: uid(), title:"Zéro réseaux sociaux avant midi", icon:"📵", difficulty:"difficile", deadline:"", color:"#E5675B", done:false, createdAt: todayISO() }
      ],
      goals: [
        { id: uid(), title:"Terminer mon projet académique", priority:"haute", date:"", progress:40 },
        { id: uid(), title:"Lire 12 livres cette année", priority:"moyenne", date:"", progress:20 }
      ],
      rewards: [
        { id: uid(), title:"Regarder un film", cost:50, claimed:false },
        { id: uid(), title:"Commander une pizza", cost:150, claimed:false },
        { id: uid(), title:"Acheter un vêtement", cost:400, claimed:false }
      ],
      calendarDays: {},      // { "2026-07-01": "success" | "partial" | "fail" }
      journalEntries: [],
      quotes: DEFAULT_QUOTES.slice(),
      badgesUnlocked: [],
      stats: {
        challengesCompleted: 0,
        hardChallengesCompleted: 0,
        goalsCompleted: 0,
        currentStreak: 0,
        bestStreak: 0,
        lastActiveDay: null
      },
      settings: {
        name: "Ashad",
        avatar: "",
        color: "#c9a24b",
        darkMode: true
      }
    };
  }

  let state = loadState();

  function loadState(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      if(!raw) return defaultState();
      const parsed = JSON.parse(raw);
      // Fusion défensive pour garantir toutes les clés si le schéma évolue
      return Object.assign(defaultState(), parsed);
    }catch(e){
      console.warn("Impossible de lire le LocalStorage, réinitialisation.", e);
      return defaultState();
    }
  }

  function saveState(){
    try{
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }catch(e){
      console.warn("Impossible d'écrire dans le LocalStorage.", e);
      showToast("Erreur de sauvegarde locale.");
    }
  }

  /* ==========================================================================
     2. UTILITAIRES GÉNÉRIQUES
     ========================================================================== */
  function uid(){ return Math.random().toString(36).slice(2,10) + Date.now().toString(36); }
  function todayISO(){ return new Date().toISOString().slice(0,10); }
  function $(sel, ctx){ return (ctx||document).querySelector(sel); }
  function $all(sel, ctx){ return Array.from((ctx||document).querySelectorAll(sel)); }
  function escapeHTML(str){
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }
  function formatDate(iso){
    if(!iso) return "Sans échéance";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("fr-FR", { day:"numeric", month:"short", year:"numeric" });
  }

  let toastTimer = null;
  function showToast(msg){
    const toast = $("#toast");
    if(!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
  }

  function animateCounter(el, target, suffix){
    suffix = suffix || "";
    const start = 0;
    const duration = 900;
    const startTime = performance.now();
    function step(now){
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(start + (target - start) * eased);
      el.textContent = value + suffix;
      if(progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ==========================================================================
     3. NAVIGATION & SCROLL REVEAL
     ========================================================================== */
  function initNav(){
    const toggle = $("#nav-toggle");
    const links = $("#nav-links");
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $all("#nav-links a").forEach(a => a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
    window.addEventListener("resize", () => {
      if(window.innerWidth > 720){
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initReveal(){
    const items = $all(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(el => observer.observe(el));
  }

  /* ==========================================================================
     4. SYSTÈME D'XP & NIVEAUX
     ========================================================================== */
  function getLevelInfo(xp){
    let current = LEVELS[0];
    let next = LEVELS[1] || null;
    for(let i = 0; i < LEVELS.length; i++){
      if(xp >= LEVELS[i].xpRequired){
        current = LEVELS[i];
        next = LEVELS[i+1] || null;
      }
    }
    return { level: current.level, name: current.name, currentThreshold: current.xpRequired, nextThreshold: next ? next.xpRequired : null };
  }

  function addXP(amount, reason){
    state.xp += amount;
    state.xpHistory.unshift({ amount, reason, date: new Date().toISOString() });
    state.xpHistory = state.xpHistory.slice(0, 20);
    saveState();
    renderXP();
    renderBadges();
    showToast(`+${amount} XP — ${reason}`);
  }

  function renderXP(){
    const info = getLevelInfo(state.xp);
    const circumference = 603; // 2 * PI * 96

    // Cercle Hero
    let ratioHero = info.nextThreshold
      ? (state.xp - info.currentThreshold) / (info.nextThreshold - info.currentThreshold)
      : 1;
    ratioHero = Math.max(0, Math.min(1, ratioHero));
    const heroProgress = $("#hero-xp-progress");
    if(heroProgress) heroProgress.style.strokeDashoffset = String(circumference * (1 - ratioHero));
    const heroLevel = $("#hero-ring-level");
    if(heroLevel) heroLevel.textContent = info.level;

    // Cercle Dashboard
    const dashProgress = $("#dash-xp-progress");
    if(dashProgress) dashProgress.style.strokeDashoffset = String(circumference * (1 - ratioHero));
    const dashLevel = $("#dash-ring-level");
    if(dashLevel) dashLevel.textContent = info.level;
    const dashTitle = $("#dash-ring-title");
    if(dashTitle) dashTitle.textContent = info.name;

    // Nav
    const navLevel = $("#nav-level");
    const navXp = $("#nav-xp");
    if(navLevel) navLevel.textContent = `Nv. ${info.level}`;
    if(navXp) navXp.textContent = `${state.xp} XP`;

    // Total XP compteur
    const totalXpEl = $("#total-xp-display");
    if(totalXpEl) animateCounter(totalXpEl, state.xp);

    // Barre de progression
    const fill = $("#xp-progress-fill");
    if(fill) fill.style.width = (ratioHero * 100) + "%";
    const caption = $("#xp-progress-caption");
    if(caption){
      caption.textContent = info.nextThreshold
        ? `${state.xp} / ${info.nextThreshold} XP jusqu'au niveau ${info.level + 1}`
        : `${state.xp} XP — niveau maximum atteint !`;
    }

    // Historique
    const historyList = $("#xp-history-list");
    if(historyList){
      historyList.innerHTML = state.xpHistory.slice(0,6).map(h => `
        <li><span>${escapeHTML(h.reason)}</span><span>+${h.amount} XP</span></li>
      `).join("") || `<li><span>Aucune activité récente</span><span>—</span></li>`;
    }

    renderLevelsTrack(info.level);
  }

  function renderLevelsTrack(currentLevel){
    const track = $("#levels-track");
    if(!track) return;
    track.innerHTML = LEVELS.map(l => `
      <div class="level-node ${l.level <= currentLevel ? "is-reached" : ""}">
        <div class="lvl-num">${l.level}</div>
        <div class="lvl-name">${escapeHTML(l.name)}</div>
      </div>
    `).join("");
  }

  /* ==========================================================================
     5. GESTION DES DÉFIS
     ========================================================================== */
  const DIFF_LABELS = { facile:"Facile", moyen:"Moyen", difficile:"Difficile", tresdifficile:"Très difficile" };
  let challengeFilter = "all";

  function renderChallenges(){
    const list = $("#challenges-list");
    const empty = $("#challenges-empty");
    let items = state.challenges;
    if(challengeFilter === "pending") items = items.filter(c => !c.done);
    if(challengeFilter === "done") items = items.filter(c => c.done);

    empty.hidden = items.length > 0;
    list.innerHTML = items.map(c => `
      <div class="challenge-card ${c.done ? "is-done" : ""}" style="--card-color:${c.color}" data-id="${c.id}">
        <div class="challenge-top">
          <span class="challenge-icon">${escapeHTML(c.icon || "🎯")}</span>
          <span class="challenge-title">${escapeHTML(c.title)}</span>
        </div>
        <div class="challenge-meta">
          <span class="diff-badge diff-${c.difficulty}">${DIFF_LABELS[c.difficulty]} · ${XP_TABLE[c.difficulty]} XP</span>
          <span class="challenge-date">${formatDate(c.deadline)}</span>
        </div>
        <div class="challenge-actions">
          <button class="icon-btn complete-btn" data-action="complete" title="${c.done ? "Marquer comme non terminé" : "Marquer comme terminé"}">${c.done ? "↺" : "✓"}</button>
          <button class="icon-btn" data-action="edit" title="Modifier">✎</button>
          <button class="icon-btn delete-btn" data-action="delete" title="Supprimer">✕</button>
        </div>
      </div>
    `).join("");
  }

  function openChallengeModal(existing){
    const isEdit = !!existing;
    const c = existing || { title:"", icon:"🎯", difficulty:"facile", deadline:"", color:"#C9A24B" };
    const colors = ["#C9A24B","#4ADE80","#E5675B","#F5C453","#16294A","#8B8D98"];
    openModal(`
      <h3>${isEdit ? "Modifier le défi" : "Ajouter un défi"}</h3>
      <form id="challenge-form">
        <div class="modal-field">
          <label for="cf-title">Titre du défi</label>
          <input type="text" id="cf-title" required value="${escapeHTML(c.title)}" placeholder="Ex : 30 min de sport">
        </div>
        <div class="modal-field">
          <label for="cf-icon">Icône (emoji)</label>
          <input type="text" id="cf-icon" maxlength="4" value="${escapeHTML(c.icon)}" placeholder="🎯">
        </div>
        <div class="modal-field">
          <label for="cf-difficulty">Difficulté</label>
          <select id="cf-difficulty">
            <option value="facile" ${c.difficulty==="facile"?"selected":""}>Facile — 10 XP</option>
            <option value="moyen" ${c.difficulty==="moyen"?"selected":""}>Moyen — 25 XP</option>
            <option value="difficile" ${c.difficulty==="difficile"?"selected":""}>Difficile — 50 XP</option>
            <option value="tresdifficile" ${c.difficulty==="tresdifficile"?"selected":""}>Très difficile — 100 XP</option>
          </select>
        </div>
        <div class="modal-field">
          <label for="cf-deadline">Date limite</label>
          <input type="date" id="cf-deadline" value="${c.deadline||""}">
        </div>
        <div class="modal-field">
          <label>Couleur</label>
          <div class="color-swatches" id="cf-colors">
            ${colors.map(col => `<span class="color-swatch ${col.toLowerCase()===c.color.toLowerCase()?"selected":""}" style="background:${col}" data-color="${col}"></span>`).join("")}
          </div>
        </div>
        <div class="modal-actions">
          <button type="submit" class="btn btn-gold">${isEdit ? "Enregistrer" : "Ajouter"}</button>
          <button type="button" class="btn btn-outline" data-close>Annuler</button>
        </div>
      </form>
    `);

    let selectedColor = c.color;
    $all("#cf-colors .color-swatch").forEach(sw => {
      sw.addEventListener("click", () => {
        $all("#cf-colors .color-swatch").forEach(s => s.classList.remove("selected"));
        sw.classList.add("selected");
        selectedColor = sw.dataset.color;
      });
    });

    $("#challenge-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const data = {
        title: $("#cf-title").value.trim(),
        icon: $("#cf-icon").value.trim() || "🎯",
        difficulty: $("#cf-difficulty").value,
        deadline: $("#cf-deadline").value,
        color: selectedColor
      };
      if(!data.title) return;
      if(isEdit){
        Object.assign(existing, data);
      }else{
        state.challenges.unshift(Object.assign({ id: uid(), done:false, createdAt: todayISO() }, data));
      }
      saveState();
      renderChallenges();
      closeModal();
      showToast(isEdit ? "Défi modifié." : "Défi ajouté.");
    });
  }

  function initChallenges(){
    $("#add-challenge-btn").addEventListener("click", () => openChallengeModal(null));

    $all(".filter-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        $all(".filter-chip").forEach(c => {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
        challengeFilter = chip.dataset.filter;
        renderChallenges();
      });
    });

    $("#challenges-list").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if(!btn) return;
      const card = e.target.closest(".challenge-card");
      const id = card.dataset.id;
      const challenge = state.challenges.find(c => c.id === id);
      if(!challenge) return;

      if(btn.dataset.action === "delete"){
        state.challenges = state.challenges.filter(c => c.id !== id);
        saveState(); renderChallenges();
        showToast("Défi supprimé.");
      }
      if(btn.dataset.action === "edit"){
        openChallengeModal(challenge);
      }
      if(btn.dataset.action === "complete"){
        challenge.done = !challenge.done;
        if(challenge.done){
          addXP(XP_TABLE[challenge.difficulty], `Défi : ${challenge.title}`);
          state.stats.challengesCompleted += 1;
          if(challenge.difficulty === "difficile" || challenge.difficulty === "tresdifficile"){
            state.stats.hardChallengesCompleted += 1;
          }
          registerDailyActivity();
        }else{
          state.stats.challengesCompleted = Math.max(0, state.stats.challengesCompleted - 1);
        }
        saveState();
        renderChallenges();
        renderStats();
        renderBadges();
      }
    });
  }

  /* Marque le jour courant comme "réussi" dans le calendrier + gère les streaks */
  function registerDailyActivity(){
    const today = todayISO();
    state.calendarDays[today] = "success";

    const last = state.stats.lastActiveDay;
    if(last !== today){
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
      if(last === yesterday){
        state.stats.currentStreak += 1;
      }else{
        state.stats.currentStreak = 1;
      }
      state.stats.lastActiveDay = today;
      state.stats.bestStreak = Math.max(state.stats.bestStreak, state.stats.currentStreak);
    }
    saveState();
    renderCalendar();
  }

  /* ==========================================================================
     6. GESTION DES OBJECTIFS
     ========================================================================== */
  function renderGoals(){
    const list = $("#goals-list");
    const empty = $("#goals-empty");
    empty.hidden = state.goals.length > 0;
    list.innerHTML = state.goals.map(g => `
      <div class="goal-card" data-id="${g.id}">
        <div class="goal-top">
          <span class="goal-title">${escapeHTML(g.title)}</span>
          <div class="goal-meta">
            <span class="priority-badge priority-${g.priority}">${g.priority}</span>
            <span>${formatDate(g.date)}</span>
          </div>
        </div>
        <div class="goal-progress-bar"><div class="goal-progress-fill" style="width:${g.progress}%"></div></div>
        <div class="goal-progress-caption">${g.progress}% complété</div>
        <input type="range" class="goal-slider" min="0" max="100" value="${g.progress}" data-action="progress">
        <div class="goal-actions">
          <button class="icon-btn" data-action="edit" title="Modifier">✎</button>
          <button class="icon-btn delete-btn" data-action="delete" title="Supprimer">✕</button>
        </div>
      </div>
    `).join("");
  }

  function openGoalModal(existing){
    const isEdit = !!existing;
    const g = existing || { title:"", priority:"moyenne", date:"", progress:0 };
    openModal(`
      <h3>${isEdit ? "Modifier l'objectif" : "Ajouter un objectif"}</h3>
      <form id="goal-form">
        <div class="modal-field">
          <label for="gf-title">Titre de l'objectif</label>
          <input type="text" id="gf-title" required value="${escapeHTML(g.title)}">
        </div>
        <div class="modal-field">
          <label for="gf-priority">Priorité</label>
          <select id="gf-priority">
            <option value="haute" ${g.priority==="haute"?"selected":""}>Haute</option>
            <option value="moyenne" ${g.priority==="moyenne"?"selected":""}>Moyenne</option>
            <option value="basse" ${g.priority==="basse"?"selected":""}>Basse</option>
          </select>
        </div>
        <div class="modal-field">
          <label for="gf-date">Date cible</label>
          <input type="date" id="gf-date" value="${g.date||""}">
        </div>
        <div class="modal-actions">
          <button type="submit" class="btn btn-gold">${isEdit ? "Enregistrer" : "Ajouter"}</button>
          <button type="button" class="btn btn-outline" data-close>Annuler</button>
        </div>
      </form>
    `);

    $("#goal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const data = {
        title: $("#gf-title").value.trim(),
        priority: $("#gf-priority").value,
        date: $("#gf-date").value
      };
      if(!data.title) return;
      if(isEdit){
        Object.assign(existing, data);
      }else{
        state.goals.unshift(Object.assign({ id: uid(), progress:0 }, data));
      }
      saveState(); renderGoals(); closeModal();
      showToast(isEdit ? "Objectif modifié." : "Objectif ajouté.");
    });
  }

  function initGoals(){
    $("#add-goal-btn").addEventListener("click", () => openGoalModal(null));

    $("#goals-list").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if(!btn) return;
      const card = e.target.closest(".goal-card");
      const id = card.dataset.id;
      const goal = state.goals.find(g => g.id === id);
      if(!goal) return;

      if(btn.dataset.action === "delete"){
        state.goals = state.goals.filter(g => g.id !== id);
        saveState(); renderGoals();
        showToast("Objectif supprimé.");
      }
      if(btn.dataset.action === "edit") openGoalModal(goal);
    });

    $("#goals-list").addEventListener("input", (e) => {
      if(e.target.dataset.action !== "progress") return;
      const card = e.target.closest(".goal-card");
      const id = card.dataset.id;
      const goal = state.goals.find(g => g.id === id);
      if(!goal) return;
      const wasComplete = goal.progress >= 100;
      goal.progress = Number(e.target.value);
      card.querySelector(".goal-progress-fill").style.width = goal.progress + "%";
      card.querySelector(".goal-progress-caption").textContent = goal.progress + "% complété";
      if(goal.progress >= 100 && !wasComplete){
        state.stats.goalsCompleted += 1;
        showToast("Objectif atteint ! 🎉");
      }
      saveState();
      renderStats();
    });
  }

  /* ==========================================================================
     7. GESTION DES RÉCOMPENSES
     ========================================================================== */
  function renderRewards(){
    const list = $("#rewards-list");
    const empty = $("#rewards-empty");
    empty.hidden = state.rewards.length > 0;
    list.innerHTML = state.rewards.map(r => {
      const canClaim = state.xp >= r.cost && !r.claimed;
      return `
      <div class="reward-card ${r.claimed ? "unlocked" : ""}" data-id="${r.id}">
        <div class="reward-title">${escapeHTML(r.title)}</div>
        <div class="reward-cost">${r.cost} XP</div>
        <button class="reward-claim ${canClaim ? "can-claim" : ""}" data-action="claim" ${r.claimed ? "disabled" : ""}>
          ${r.claimed ? "Débloquée ✓" : (canClaim ? "Débloquer" : "XP insuffisant")}
        </button>
        <div class="reward-actions">
          <button class="icon-btn" data-action="edit" title="Modifier">✎</button>
          <button class="icon-btn delete-btn" data-action="delete" title="Supprimer">✕</button>
        </div>
      </div>
    `;}).join("");
  }

  function openRewardModal(existing){
    const isEdit = !!existing;
    const r = existing || { title:"", cost:50 };
    openModal(`
      <h3>${isEdit ? "Modifier la récompense" : "Créer une récompense"}</h3>
      <form id="reward-form">
        <div class="modal-field">
          <label for="rf-title">Nom de la récompense</label>
          <input type="text" id="rf-title" required value="${escapeHTML(r.title)}" placeholder="Ex : Regarder un film">
        </div>
        <div class="modal-field">
          <label for="rf-cost">Coût en XP</label>
          <input type="number" id="rf-cost" min="1" required value="${r.cost}">
        </div>
        <div class="modal-actions">
          <button type="submit" class="btn btn-gold">${isEdit ? "Enregistrer" : "Créer"}</button>
          <button type="button" class="btn btn-outline" data-close>Annuler</button>
        </div>
      </form>
    `);

    $("#reward-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const data = { title: $("#rf-title").value.trim(), cost: Number($("#rf-cost").value) || 1 };
      if(!data.title) return;
      if(isEdit){
        Object.assign(existing, data);
      }else{
        state.rewards.unshift(Object.assign({ id: uid(), claimed:false }, data));
      }
      saveState(); renderRewards(); closeModal();
      showToast(isEdit ? "Récompense modifiée." : "Récompense créée.");
    });
  }

  function initRewards(){
    $("#add-reward-btn").addEventListener("click", () => openRewardModal(null));

    $("#rewards-list").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if(!btn) return;
      const card = e.target.closest(".reward-card");
      const id = card.dataset.id;
      const reward = state.rewards.find(r => r.id === id);
      if(!reward) return;

      if(btn.dataset.action === "delete"){
        state.rewards = state.rewards.filter(r => r.id !== id);
        saveState(); renderRewards();
        showToast("Récompense supprimée.");
      }
      if(btn.dataset.action === "edit") openRewardModal(reward);
      if(btn.dataset.action === "claim"){
        if(state.xp >= reward.cost && !reward.claimed){
          reward.claimed = true;
          saveState(); renderRewards();
          showToast(`Récompense débloquée : ${reward.title} 🎁`);
        }
      }
    });
  }

  /* ==========================================================================
     8. CALENDRIER
     ========================================================================== */
  let calDate = new Date();

  function renderCalendar(){
    const label = $("#cal-month-label");
    const grid = $("#calendar-grid");
    const monthNames = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
    label.textContent = `${monthNames[calDate.getMonth()]} ${calDate.getFullYear()}`;

    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    const firstDay = new Date(year, month, 1);
    // Lundi = 0
    let startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayStr = todayISO();

    let html = "";
    for(let i = 0; i < startOffset; i++){
      html += `<div class="cal-day empty"></div>`;
    }
    for(let d = 1; d <= daysInMonth; d++){
      const iso = `${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
      const status = state.calendarDays[iso];
      const statusClass = status ? `status-${status}` : "";
      const isToday = iso === todayStr ? "is-today" : "";
      html += `<div class="cal-day ${statusClass} ${isToday}" data-date="${iso}" tabindex="0" role="button" aria-label="${d} — cliquer pour changer le statut">${d}</div>`;
    }
    grid.innerHTML = html;
  }

  function initCalendar(){
    $("#cal-prev").addEventListener("click", () => { calDate.setMonth(calDate.getMonth() - 1); renderCalendar(); });
    $("#cal-next").addEventListener("click", () => { calDate.setMonth(calDate.getMonth() + 1); renderCalendar(); });

    const cycle = ["success","partial","fail", null];
    function toggleDay(dayEl){
      const iso = dayEl.dataset.date;
      if(!iso) return;
      const current = state.calendarDays[iso] || null;
      const nextIdx = (cycle.indexOf(current) + 1) % cycle.length;
      const next = cycle[nextIdx];
      if(next) state.calendarDays[iso] = next; else delete state.calendarDays[iso];
      saveState();
      renderCalendar();
      renderStats();
    }
    $("#calendar-grid").addEventListener("click", (e) => {
      const dayEl = e.target.closest(".cal-day:not(.empty)");
      if(dayEl) toggleDay(dayEl);
    });
    $("#calendar-grid").addEventListener("keydown", (e) => {
      if(e.key !== "Enter" && e.key !== " ") return;
      const dayEl = e.target.closest(".cal-day:not(.empty)");
      if(dayEl){ e.preventDefault(); toggleDay(dayEl); }
    });
  }

  /* ==========================================================================
     9. JOURNAL
     ========================================================================== */
  let selectedMood = "🙂";

  function renderJournal(){
    const list = $("#journal-entries-list");
    const empty = $("#journal-empty");
    empty.hidden = state.journalEntries.length > 0;
    list.innerHTML = state.journalEntries.slice(0,10).map(entry => `
      <li class="journal-entry">
        <div class="journal-entry-head">
          <span class="journal-entry-mood">${entry.mood}</span>
          <span>${formatDate(entry.date)}</span>
        </div>
        ${entry.learned ? `<p><strong>Appris :</strong> ${escapeHTML(entry.learned)}</p>` : ""}
        ${entry.improve ? `<p><strong>À améliorer :</strong> ${escapeHTML(entry.improve)}</p>` : ""}
      </li>
    `).join("");
  }

  function initJournal(){
    $all(".mood-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        $all(".mood-btn").forEach(b => {
          b.classList.remove("selected");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("selected");
        btn.setAttribute("aria-pressed", "true");
        selectedMood = btn.dataset.mood;
      });
    });
    const defaultMoodButton = $(".mood-btn[data-mood='" + selectedMood + "']");
    if(defaultMoodButton){
      defaultMoodButton.classList.add("selected");
      defaultMoodButton.setAttribute("aria-pressed", "true");
    }

    $("#journal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const learned = $("#journal-learned").value.trim();
      const improve = $("#journal-improve").value.trim();
      if(!learned && !improve){
        showToast("Ajoute au moins une note avant d'enregistrer.");
        return;
      }
      state.journalEntries.unshift({ id: uid(), mood: selectedMood, learned, improve, date: todayISO() });
      saveState();
      $("#journal-learned").value = "";
      $("#journal-improve").value = "";
      renderJournal();
      showToast("Entrée de journal enregistrée.");
    });
  }

  /* ==========================================================================
     10. STATISTIQUES
     ========================================================================== */
  function renderStats(){
    const s = state.stats;
    const totalChallenges = state.challenges.length || 1;
    const doneChallenges = state.challenges.filter(c => c.done).length;
    const successRate = Math.round((doneChallenges / totalChallenges) * 100);
    const estimatedHours = Math.round(s.challengesCompleted * 0.4);

    const statChallenges = $("#stat-challenges");
    const statGoals = $("#stat-goals");
    const statXp = $("#stat-xp");
    const statStreak = $("#stat-streak");
    const statBestStreak = $("#stat-best-streak");
    const statSuccessRate = $("#stat-success-rate");
    const statTime = $("#stat-time");

    if(statChallenges) animateCounter(statChallenges, s.challengesCompleted);
    if(statGoals) animateCounter(statGoals, s.goalsCompleted);
    if(statXp) animateCounter(statXp, state.xp);
    if(statStreak) animateCounter(statStreak, s.currentStreak);
    if(statBestStreak) animateCounter(statBestStreak, s.bestStreak);
    if(statSuccessRate) statSuccessRate.textContent = successRate + "%";
    if(statTime) statTime.textContent = estimatedHours + "h";

    renderDifficultyChart();
    renderWeekChart();
  }

  function renderDifficultyChart(){
    const counts = { facile:0, moyen:0, difficile:0, tresdifficile:0 };
    state.challenges.forEach(c => { if(c.done) counts[c.difficulty] = (counts[c.difficulty]||0) + 1; });
    const max = Math.max(1, ...Object.values(counts));
    const container = $("#difficulty-chart");
    container.innerHTML = Object.entries(DIFF_LABELS).map(([key,label]) => `
      <div class="bar-chart-col">
        <div class="bar-chart-bar" style="height:${(counts[key]/max)*100}%"></div>
        <span class="bar-chart-label">${label}</span>
      </div>
    `).join("");
  }

  function renderWeekChart(){
    const container = $("#week-chart");
    const days = [];
    for(let i = 6; i >= 0; i--){
      const d = new Date(Date.now() - i * 86400000);
      const iso = d.toISOString().slice(0,10);
      const status = state.calendarDays[iso];
      const value = status === "success" ? 100 : status === "partial" ? 55 : status === "fail" ? 15 : 4;
      days.push({ label: d.toLocaleDateString("fr-FR", { weekday:"short" }).slice(0,3), value });
    }
    container.innerHTML = days.map(d => `
      <div class="bar-chart-col">
        <div class="bar-chart-bar" style="height:${d.value}%"></div>
        <span class="bar-chart-label">${d.label}</span>
      </div>
    `).join("");
  }

  /* ==========================================================================
     11. BADGES
     ========================================================================== */
  function renderBadges(){
    const grid = $("#badges-grid");
    BADGES_DEF.forEach(b => {
      if(!state.badgesUnlocked.includes(b.id) && b.check(state)){
        state.badgesUnlocked.push(b.id);
        showToast(`Badge débloqué : ${b.name} 🏅`);
      }
    });
    saveState();

    grid.innerHTML = BADGES_DEF.map(b => `
      <div class="badge-card ${state.badgesUnlocked.includes(b.id) ? "unlocked" : ""}">
        <div class="badge-icon">${b.icon}</div>
        <div class="badge-name">${escapeHTML(b.name)}</div>
        <div class="badge-desc">${escapeHTML(b.desc)}</div>
      </div>
    `).join("");
  }

  /* ==========================================================================
     12. CITATIONS
     ========================================================================== */
  let currentQuoteIndex = 0;

  function renderQuoteOfDay(){
    if(state.quotes.length === 0){
      $("#quote-text").textContent = "Ajoute ta première citation pour commencer.";
      $("#quote-author").textContent = "";
      return;
    }
    const q = state.quotes[currentQuoteIndex % state.quotes.length];
    $("#quote-text").textContent = `« ${q.text} »`;
    $("#quote-author").textContent = q.author ? `— ${q.author}` : "";
  }

  function renderQuoteManager(){
    const list = $("#quote-list");
    list.innerHTML = state.quotes.map((q, i) => `
      <li data-index="${i}">
        <span>${escapeHTML(q.text.slice(0,50))}${q.text.length > 50 ? "…" : ""}</span>
        <button class="icon-btn delete-btn" data-action="delete-quote" title="Supprimer">✕</button>
      </li>
    `).join("");
  }

  function initQuotes(){
    // Citation du jour déterministe basée sur la date, mais modifiable via "Nouvelle citation"
    const dayIndex = Math.floor(Date.now() / 86400000);
    currentQuoteIndex = state.quotes.length ? dayIndex % state.quotes.length : 0;
    renderQuoteOfDay();

    $("#quote-shuffle").addEventListener("click", () => {
      if(state.quotes.length < 2){ renderQuoteOfDay(); return; }
      let next;
      do { next = Math.floor(Math.random() * state.quotes.length); } while(next === currentQuoteIndex);
      currentQuoteIndex = next;
      renderQuoteOfDay();
    });

    $("#quote-manage-toggle").addEventListener("click", () => {
      const manager = $("#quote-manager");
      manager.hidden = !manager.hidden;
      if(!manager.hidden) renderQuoteManager();
    });

    $("#quote-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const text = $("#quote-input-text").value.trim();
      const author = $("#quote-input-author").value.trim();
      if(!text) return;
      state.quotes.push({ text, author });
      saveState();
      $("#quote-input-text").value = "";
      $("#quote-input-author").value = "";
      renderQuoteManager();
      showToast("Citation ajoutée.");
    });

    $("#quote-list").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action='delete-quote']");
      if(!btn) return;
      const idx = Number(btn.closest("li").dataset.index);
      state.quotes.splice(idx, 1);
      saveState();
      renderQuoteManager();
      renderQuoteOfDay();
      showToast("Citation supprimée.");
    });
  }

  /* ==========================================================================
     13. PARAMÈTRES
     ========================================================================== */
  function applySettings(){
    document.documentElement.style.setProperty("--color-gold", state.settings.color);
    document.documentElement.style.setProperty("--color-gold-bright", state.settings.color);
    document.body.classList.toggle("light-mode", !state.settings.darkMode);
    if(state.settings.avatar){
      $("#settings-avatar-preview").src = state.settings.avatar;
    }
    $("#settings-name").value = state.settings.name;
    $("#settings-color").value = state.settings.color;
    $("#settings-dark-mode").checked = state.settings.darkMode;
  }

  function initSettings(){
    applySettings();

    $("#settings-avatar-input").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.settings.avatar = reader.result;
        $("#settings-avatar-preview").src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    $("#settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.settings.name = $("#settings-name").value.trim() || "Ashad";
      state.settings.color = $("#settings-color").value;
      state.settings.darkMode = $("#settings-dark-mode").checked;
      saveState();
      applySettings();
      showToast("Paramètres enregistrés.");
    });

    $("#reset-data-btn").addEventListener("click", () => {
      if(confirm("Réinitialiser toutes les données ? Cette action est irréversible.")){
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        saveState();
        location.reload();
      }
    });
  }

  /* ==========================================================================
     14. CONTACT
     ========================================================================== */
  function initContact(){
    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      // Pas de backend connecté : confirmation visuelle uniquement.
      $("#contact-success").hidden = false;
      e.target.reset();
      setTimeout(() => { $("#contact-success").hidden = true; }, 5000);
    });
  }

  /* ==========================================================================
     15. MODALES GÉNÉRIQUES
     ========================================================================== */
  function openModal(html){
    const overlay = $("#modal-overlay");
    const content = $("#modal-content");
    content.innerHTML = html;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = content.querySelector("input, select, textarea");
    if(firstInput) firstInput.focus();
  }
  function closeModal(){
    $("#modal-overlay").hidden = true;
    $("#modal-content").innerHTML = "";
    document.body.style.overflow = "";
  }
  function initModal(){
    $("#modal-overlay").addEventListener("click", (e) => {
      if(e.target === $("#modal-overlay")) closeModal();
      if(e.target.closest("[data-close]")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if(e.key === "Escape") closeModal();
    });
  }

  /* ==========================================================================
     16. INITIALISATION
     ========================================================================== */
  function init(){
    $("#footer-year").textContent = new Date().getFullYear();

    initNav();
    initModal();
    initChallenges();
    initGoals();
    initRewards();
    initCalendar();
    initJournal();
    initQuotes();
    initSettings();
    initContact();

    renderChallenges();
    renderGoals();
    renderRewards();
    renderCalendar();
    renderJournal();
    renderStats();
    renderBadges();
    renderXP();

    initReveal();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
