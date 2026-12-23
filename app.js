(() => {
  const { resolveObjectVisual, INITIAL_OBJECTS, QUICK_SUGGESTIONS } = window.ShapeShifterObjects;

  const stage = document.getElementById("stage");
  const objectsLayer = document.getElementById("objectsLayer");
  const torchAssembly = document.getElementById("torchAssembly");
  const torchPowerBtn = document.getElementById("torchPowerBtn");
  const sidebarPowerBtn = document.getElementById("sidebarPowerBtn");
  const torchLens = document.getElementById("torchLens");
  const torchBeamPoly = document.getElementById("torchBeamPoly");
  const morphCoreLine = document.getElementById("morphCoreLine");
  const torchStatusDot = document.getElementById("torchStatusDot");
  const torchStatusText = document.getElementById("torchStatusText");

  const promptPanel = document.getElementById("promptPanel");
  const selectedObjectName = document.getElementById("selectedObjectName");
  const morphForm = document.getElementById("morphForm");
  const targetInput = document.getElementById("targetInput");
  const clearSelectionBtn = document.getElementById("clearSelectionBtn");
  const suggestionsRow = document.getElementById("suggestionsRow");

  const stageCatalog = document.getElementById("stageCatalog");
  const morphLog = document.getElementById("morphLog");
  const clearLogBtn = document.getElementById("clearLogBtn");
  const resetStageBtn = document.getElementById("resetStageBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");

  const step1El = document.getElementById("step1");
  const step2El = document.getElementById("step2");
  const step3El = document.getElementById("step3");

  const fxCanvas = document.getElementById("fxCanvas");
  const fxCtx = fxCanvas.getContext("2d");

  const state = {
    torchOn: false,
    soundOn: true,
    aimAngleDeg: -22,
    pointerX: 520,
    pointerY: 220,
    objects: [],
    hoveredId: null,
    selectedId: null,
    isMorphing: false,
    dwellTimer: null,
    particles: [],
    rings: [],
    audioCtx: null
  };

  function ensureAudioContext() {
    if (!state.soundOn) return null;
    if (!state.audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        state.audioCtx = new Ctx();
      }
    }
    if (state.audioCtx && state.audioCtx.state === "suspended") {
      state.audioCtx.resume().catch(() => {});
    }
    return state.audioCtx;
  }

  function playTone(type) {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "power-on") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    } else if (type === "power-off") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.12);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.14);
    } else if (type === "lock") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.setValueAtTime(920, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    } else if (type === "morph") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(1120, now + 0.25);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.5);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.55);
    }
  }

  function resizeFxCanvas() {
    const rect = stage.getBoundingClientRect();
    fxCanvas.width = Math.max(1, Math.round(rect.width));
    fxCanvas.height = Math.max(1, Math.round(rect.height));
  }

  function getTorchPivot() {
    const rect = stage.getBoundingClientRect();
    return {
      x: 92 + 22,
      y: rect.height - 42 - 26
    };
  }

  function getTorchTipPosition() {
    const pivot = getTorchPivot();
    const rad = (state.aimAngleDeg * Math.PI) / 180;
    const tipDist = 114;
    return {
      x: pivot.x + Math.cos(rad) * tipDist,
      y: pivot.y + Math.sin(rad) * tipDist
    };
  }

  function updateTorchTransform() {
    torchAssembly.style.transform = `rotate(${state.aimAngleDeg.toFixed(2)}deg)`;
    updateBeamGeometry();
  }

  function aimAtPoint(stageX, stageY) {
    state.pointerX = stageX;
    state.pointerY = stageY;
    const pivot = getTorchPivot();
    const dx = stageX - pivot.x;
    const dy = stageY - pivot.y;
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    deg = Math.max(-72, Math.min(18, deg));
    state.aimAngleDeg = deg;
    updateTorchTransform();
  }

  function aimAtObject(obj) {
    const rect = stage.getBoundingClientRect();
    const ox = (obj.xPct / 100) * rect.width;
    const oy = (obj.yPct / 100) * rect.height;
    aimAtPoint(ox, oy);
  }

  function updateBeamGeometry() {
    if (!state.torchOn) {
      torchBeamPoly.classList.add("hidden");
      return;
    }

    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const tip = getTorchTipPosition();
    const rad = (state.aimAngleDeg * Math.PI) / 180;
    const spreadRad = (13 * Math.PI) / 180;
    const beamLen = Math.max(rect.width, rect.height) * 1.15;

    const p1x = tip.x + Math.cos(rad - spreadRad) * beamLen;
    const p1y = tip.y + Math.sin(rad - spreadRad) * beamLen;
    const p2x = tip.x + Math.cos(rad + spreadRad) * beamLen;
    const p2y = tip.y + Math.sin(rad + spreadRad) * beamLen;

    const scaleX = 1000 / rect.width;
    const scaleY = 560 / rect.height;

    const points = [
      `${(tip.x * scaleX).toFixed(1)},${(tip.y * scaleY).toFixed(1)}`,
      `${(p1x * scaleX).toFixed(1)},${(p1y * scaleY).toFixed(1)}`,
      `${(p2x * scaleX).toFixed(1)},${(p2y * scaleY).toFixed(1)}`
    ].join(" ");

    torchBeamPoly.setAttribute("points", points);
    torchBeamPoly.classList.remove("hidden");
  }

  function isPointInBeam(px, py) {
    if (!state.torchOn) return false;
    const tip = getTorchTipPosition();
    const dx = px - tip.x;
    const dy = py - tip.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 25) return false;

    const objAngle = Math.atan2(dy, dx);
    const beamAngle = (state.aimAngleDeg * Math.PI) / 180;
    let diff = Math.abs(objAngle - beamAngle);
    if (diff > Math.PI) diff = 2 * Math.PI - diff;
    return diff <= (15.5 * Math.PI) / 180;
  }

  function findObjectInBeam() {
    if (!state.torchOn) return null;
    const rect = stage.getBoundingClientRect();
    let best = null;
    let bestScore = Infinity;

    for (const obj of state.objects) {
      const ox = (obj.xPct / 100) * rect.width;
      const oy = (obj.yPct / 100) * rect.height;

      const distToPointer = Math.hypot(state.pointerX - ox, state.pointerY - oy);
      if (distToPointer <= 58) {
        return obj;
      }

      if (isPointInBeam(ox, oy)) {
        const tip = getTorchTipPosition();
        const beamAngle = (state.aimAngleDeg * Math.PI) / 180;
        const objAngle = Math.atan2(oy - tip.y, ox - tip.x);
        const angleDiff = Math.abs(objAngle - beamAngle);
        if (angleDiff < bestScore) {
          bestScore = angleDiff;
          best = obj;
        }
      }
    }
    return best;
  }

  function updateUIStatus() {
    const selectedObj = state.objects.find((o) => o.id === state.selectedId);

    torchPowerBtn.classList.toggle("on", state.torchOn);
    torchPowerBtn.setAttribute("aria-pressed", String(state.torchOn));
    torchPowerBtn.querySelector(".power-label").textContent = state.torchOn ? "ON" : "OFF";

    sidebarPowerBtn.classList.toggle("on", state.torchOn);
    sidebarPowerBtn.setAttribute("aria-pressed", String(state.torchOn));
    sidebarPowerBtn.querySelector(".switch-text").textContent = state.torchOn
      ? "Turn Torch OFF"
      : "Turn Torch ON";

    torchLens.classList.toggle("on", state.torchOn);

    torchStatusDot.className = "status-dot";
    if (!state.torchOn) {
      torchStatusDot.classList.add("off");
      torchStatusText.textContent = "Torch is OFF — Press Power or Spacebar";
    } else if (selectedObj) {
      torchStatusDot.classList.add("locked");
      torchStatusText.textContent = `Target Locked: ${selectedObj.label} — Ready to Shape Shift!`;
    } else {
      torchStatusDot.classList.add("on");
      torchStatusText.textContent = "Torch is ON — Point the beam at an object";
    }

    step1El.className = state.torchOn ? "done" : "active";
    step2El.className = state.torchOn && !selectedObj ? "active" : selectedObj ? "done" : "";
    step3El.className = selectedObj ? "active" : "";

    renderCatalog();
    updateBeamGeometry();
  }

  function setTorchPower(nextOn) {
    if (state.torchOn === nextOn) return;
    state.torchOn = nextOn;
    playTone(nextOn ? "power-on" : "power-off");

    if (!nextOn) {
      clearTimeout(state.dwellTimer);
      state.hoveredId = null;
      deselectObject();
    } else {
      const hit = findObjectInBeam();
      if (hit) {
        selectObject(hit.id, true);
      }
    }
    updateUIStatus();
  }

  function selectObject(id, focusInput = true) {
    if (!state.torchOn || state.isMorphing) return;
    const obj = state.objects.find((o) => o.id === id);
    if (!obj) return;

    const changed = state.selectedId !== id;
    state.selectedId = id;
    aimAtObject(obj);

    selectedObjectName.textContent = obj.label;
    promptPanel.classList.remove("hidden");

    for (const el of objectsLayer.querySelectorAll(".stage-object")) {
      el.classList.toggle("selected", el.dataset.id === id);
    }

    if (changed) {
      playTone("lock");
      targetInput.value = "";
    }

    if (focusInput) {
      setTimeout(() => {
        targetInput.focus({ preventScroll: true });
      }, 20);
    }

    updateUIStatus();
  }

  function deselectObject() {
    state.selectedId = null;
    promptPanel.classList.add("hidden");
    for (const el of objectsLayer.querySelectorAll(".stage-object")) {
      el.classList.remove("selected");
    }
    updateUIStatus();
  }

  function spawnParticles(x, y, count, palette) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 4.8;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        radius: 3 + Math.random() * 5,
        life: 1,
        decay: 0.018 + Math.random() * 0.02,
        color: palette[i % palette.length]
      });
    }
    state.rings.push({ x, y, radius: 10, maxRadius: 96, life: 1 });
  }

  function tickFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

    for (let i = state.rings.length - 1; i >= 0; i -= 1) {
      const r = state.rings[i];
      r.radius += 3.6;
      r.life -= 0.035;
      if (r.life <= 0) {
        state.rings.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.beginPath();
      fxCtx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      fxCtx.strokeStyle = `rgba(92, 225, 255, ${r.life * 0.85})`;
      fxCtx.lineWidth = 4;
      fxCtx.stroke();
      fxCtx.restore();
    }

    for (let i = state.particles.length - 1; i >= 0; i -= 1) {
      const p = state.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.life -= p.decay;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = p.life;
      fxCtx.fillStyle = p.color;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();
    }

    requestAnimationFrame(tickFx);
  }

  function showMorphCoreBeam(targetObj) {
    const rect = stage.getBoundingClientRect();
    const tip = getTorchTipPosition();
    const ox = (targetObj.xPct / 100) * rect.width;
    const oy = (targetObj.yPct / 100) * rect.height;

    const scaleX = 1000 / rect.width;
    const scaleY = 560 / rect.height;

    morphCoreLine.setAttribute("x1", (tip.x * scaleX).toFixed(1));
    morphCoreLine.setAttribute("y1", (tip.y * scaleY).toFixed(1));
    morphCoreLine.setAttribute("x2", (ox * scaleX).toFixed(1));
    morphCoreLine.setAttribute("y2", (oy * scaleY).toFixed(1));
    morphCoreLine.classList.remove("hidden");

    setTimeout(() => {
      morphCoreLine.classList.add("hidden");
    }, 480);
  }

  function addLogEntry(fromLabel, toLabel) {
    const empty = morphLog.querySelector(".empty-log");
    if (empty) empty.remove();

    const li = document.createElement("li");
    li.innerHTML = `✨ <strong>${escapeHtml(fromLabel)}</strong> → <strong>${escapeHtml(toLabel)}</strong>`;
    morphLog.prepend(li);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function triggerShapeShift(targetText) {
    const trimmed = targetText.trim();
    if (!trimmed || !state.selectedId || state.isMorphing) return;

    const obj = state.objects.find((o) => o.id === state.selectedId);
    const el = objectsLayer.querySelector(`.stage-object[data-id="${state.selectedId}"]`);
    if (!obj || !el) return;

    const oldLabel = obj.label;
    const resolved = resolveObjectVisual(trimmed);

    state.isMorphing = true;
    playTone("morph");
    aimAtObject(obj);
    showMorphCoreBeam(obj);

    const rect = stage.getBoundingClientRect();
    const ox = (obj.xPct / 100) * rect.width;
    const oy = (obj.yPct / 100) * rect.height;
    spawnParticles(ox, oy, 26, ["#ff6b9d", "#ffd166", "#5ce1ff", "#ffffff"]);

    el.classList.add("morphing-out");

    setTimeout(() => {
      obj.type = resolved.key;
      obj.label = resolved.label;
      obj.svg = resolved.svg;

      el.querySelector(".object-visual").innerHTML = obj.svg;
      el.querySelector(".object-label").textContent = obj.label;
      el.classList.remove("morphing-out");
      el.classList.add("morphing-in");

      spawnParticles(ox, oy, 32, ["#5ce1ff", "#ffd166", "#2ec4b6", "#ff6b9d"]);
      addLogEntry(oldLabel, obj.label);
      selectedObjectName.textContent = obj.label;

      setTimeout(() => {
        el.classList.remove("morphing-in");
        state.isMorphing = false;
        deselectObject();
      }, 540);
    }, 270);
  }

  function renderStageObjects() {
    objectsLayer.innerHTML = "";

    for (const obj of state.objects) {
      const card = document.createElement("div");
      card.className = "stage-object";
      card.dataset.id = obj.id;
      card.style.left = `${obj.xPct}%`;
      card.style.top = `${obj.yPct}%`;
      card.innerHTML = `
        <div class="object-visual">${obj.svg}</div>
        <div class="object-label">${escapeHtml(obj.label)}</div>
      `;

      card.addEventListener("click", (e) => {
        e.stopPropagation();
        aimAtObject(obj);
        if (!state.torchOn) {
          torchStatusText.textContent = `Aimed at ${obj.label} — Turn Torch ON to select it!`;
          torchPowerBtn.focus({ preventScroll: true });
          return;
        }
        selectObject(obj.id, true);
      });

      objectsLayer.appendChild(card);
    }
  }

  function renderCatalog() {
    stageCatalog.innerHTML = "";
    for (const obj of state.objects) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "catalog-btn";
      if (obj.id === state.selectedId) btn.classList.add("active");
      btn.innerHTML = `
        <span class="catalog-mini">${obj.svg}</span>
        <span>${escapeHtml(obj.label)}</span>
      `;
      btn.addEventListener("click", () => {
        aimAtObject(obj);
        if (!state.torchOn) {
          setTorchPower(true);
        }
        selectObject(obj.id, true);
      });
      stageCatalog.appendChild(btn);
    }
  }

  function renderSuggestions() {
    suggestionsRow.innerHTML = "";
    for (const word of QUICK_SUGGESTIONS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.textContent = word;
      btn.addEventListener("click", () => {
        targetInput.value = word;
        triggerShapeShift(word);
      });
      suggestionsRow.appendChild(btn);
    }
  }

  function resetStage() {
    clearTimeout(state.dwellTimer);
    state.isMorphing = false;
    state.objects = INITIAL_OBJECTS.map((item) => {
      const art = resolveObjectVisual(item.type);
      return {
        id: item.id,
        type: item.type,
        label: art.label,
        svg: art.svg,
        xPct: item.xPct,
        yPct: item.yPct
      };
    });
    deselectObject();
    renderStageObjects();
    renderCatalog();
  }

  function handleStagePointerMove(clientX, clientY, targetEl) {
    if (state.isMorphing) return;

    // Keep the beam steady on the locked object while typing in the prompt box
    if (promptPanel.contains(targetEl)) return;

    const rect = stage.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    aimAtPoint(x, y);

    if (!state.torchOn) return;

    const hit = findObjectInBeam();
    const hitId = hit ? hit.id : null;

    for (const el of objectsLayer.querySelectorAll(".stage-object")) {
      el.classList.toggle("targeted", el.dataset.id === hitId);
    }

    if (hitId && hitId !== state.hoveredId) {
      state.hoveredId = hitId;
      clearTimeout(state.dwellTimer);

      // Avoid hijacking lock if the user is actively typing in the prompt input
      if (document.activeElement !== targetInput) {
        state.dwellTimer = setTimeout(() => {
          if (state.torchOn && state.hoveredId === hitId && !state.isMorphing) {
            selectObject(hitId, true);
          }
        }, 140);
      }
    } else if (!hitId) {
      state.hoveredId = null;
      clearTimeout(state.dwellTimer);
    }
  }

  stage.addEventListener("mousemove", (e) => {
    handleStagePointerMove(e.clientX, e.clientY, e.target);
  });

  stage.addEventListener("touchmove", (e) => {
    if (!e.touches.length) return;
    const touch = e.touches[0];
    handleStagePointerMove(touch.clientX, touch.clientY, e.target);
  }, { passive: true });

  torchPowerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setTorchPower(!state.torchOn);
  });

  sidebarPowerBtn.addEventListener("click", () => {
    setTorchPower(!state.torchOn);
  });

  clearSelectionBtn.addEventListener("click", () => {
    deselectObject();
  });

  morphForm.addEventListener("submit", (e) => {
    e.preventDefault();
    triggerShapeShift(targetInput.value);
  });

  clearLogBtn.addEventListener("click", () => {
    morphLog.innerHTML = '<li class="empty-log">No transformations yet. Turn on the torch and aim at an object!</li>';
  });

  resetStageBtn.addEventListener("click", () => {
    resetStage();
  });

  soundToggleBtn.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    soundToggleBtn.textContent = state.soundOn ? "🔊 Sound: ON" : "🔇 Sound: OFF";
    soundToggleBtn.setAttribute("aria-pressed", String(state.soundOn));
  });

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space" && document.activeElement !== targetInput) {
      e.preventDefault();
      setTorchPower(!state.torchOn);
    } else if (e.code === "Escape" && state.selectedId) {
      deselectObject();
    }
  });

  window.addEventListener("resize", () => {
    resizeFxCanvas();
    updateBeamGeometry();
  });

  // Boot
  resizeFxCanvas();
  renderSuggestions();
  resetStage();
  updateTorchTransform();
  updateUIStatus();
  tickFx();
})();
