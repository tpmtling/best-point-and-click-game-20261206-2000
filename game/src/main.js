// main.js — bootstrap: input, render loop, and the ?shot= presets the
// maker uses to take the entry's screenshots from the game's own code.
(function () {
  'use strict';

  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var state = window.MothlightGame.freshState();
  var hoveredHotspot = null;
  var hoveredSlot = -1;
  var mouse = { x: 0, y: 0 };

  // ?shot=cover|talk|chest|lit renders one fixed moment of the game for a
  // screenshot. The same code path renders the game while it is played.
  var params = new URLSearchParams(window.location.search);
  var shot = params.get('shot');
  var fixedTime = shot ? 1200 : null;

  function applyShot(name) {
    var D = window.MothlightDialogue.LINES;
    if (name === 'talk') {
      state.talkedToMaren = true;
      state.speaker = 'Maren';
      state.line = D.marenFirst;
      state.selectedHotspot = 'maren';
    } else if (name === 'chest') {
      state.chestOpen = true;
      state.speaker = 'Wren';
      state.line = D.chestOpened;
      state.selectedHotspot = 'chest';
    } else if (name === 'lit') {
      state.lampLocked = false;
      state.lampUnlocked = true;
      state.lampOiled = true;
      state.lampLit = true;
      state.speaker = 'Narrator';
      state.line = D.win;
      state.selectedHotspot = 'lamp';
    }
    // 'cover' keeps the fresh state: dark lamp, intro line.
  }

  function render(timeMs) {
    var t = fixedTime !== null ? fixedTime : timeMs;
    ctx.clearRect(0, 0, 1280, 720);
    window.MothlightScene.drawScene(ctx, state, t);
    var H = window.MothlightHotspots;
    H.HOTSPOTS.forEach(function (h) {
      H.drawGlow(ctx, h, t, state.lampLit);
    });
    if (hoveredHotspot) H.drawHoverLabel(ctx, hoveredHotspot);
    window.MothlightScene.drawDialogueBar(ctx, state.speaker, state.line);
    window.MothlightInventory.drawStrip(ctx, state.selectedItem, hoveredSlot);
  }

  function loop(timeMs) {
    render(timeMs);
    requestAnimationFrame(loop);
  }

  function canvasPos(ev) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * (canvas.width / r.width),
      y: (ev.clientY - r.top) * (canvas.height / r.height)
    };
  }

  canvas.addEventListener('mousemove', function (ev) {
    var p = canvasPos(ev);
    mouse = p;
    hoveredHotspot = window.MothlightHotspots.hotspotAt(p.x, p.y);
    hoveredSlot = window.MothlightInventory.hitSlot(p.x, p.y);
    canvas.style.cursor = (hoveredHotspot || hoveredSlot >= 0) ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', function (ev) {
    var p = canvasPos(ev);
    var slot = window.MothlightInventory.hitSlot(p.x, p.y);
    if (slot >= 0) {
      window.MothlightGame.selectItem(state, window.MothlightInventory.ITEMS[slot].id);
      return;
    }
    var h = window.MothlightHotspots.hotspotAt(p.x, p.y);
    if (h) window.MothlightGame.useHotspot(state, h.id);
  });

  window.addEventListener('keydown', function (ev) {
    if (ev.key === '1') window.MothlightGame.useHotspot(state, 'lamp');
    else if (ev.key === '2') window.MothlightGame.useHotspot(state, 'chest');
    else if (ev.key === '3') window.MothlightGame.useHotspot(state, 'maren');
    else if (ev.key === 'Enter' || ev.key === ' ') {
      if (state.selectedHotspot) window.MothlightGame.useHotspot(state, state.selectedHotspot);
      else window.MothlightGame.cycleHotspot(state);
      ev.preventDefault();
    } else if (ev.key === 'Tab') {
      window.MothlightGame.cycleItem(state);
      ev.preventDefault();
    } else if (ev.key === 'r' || ev.key === 'R') {
      state = window.MothlightGame.freshState();
    }
  });

  // A read-only handle for headless play-testing: the state the game is in.
  window.MOTHLIGHT = {
    get state() {
      return {
        lampLocked: state.lampLocked,
        lampOiled: state.lampOiled,
        lampLit: state.lampLit,
        chestOpen: state.chestOpen,
        talkedToMaren: state.talkedToMaren,
        speaker: state.speaker,
        line: state.line
      };
    }
  };

  if (shot) applyShot(shot);
  requestAnimationFrame(loop);
})();
