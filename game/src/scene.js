// scene.js — the painted lamp room: dusk sea, the great lamp, the chest,
// Old Maren, and the dialogue bar. Everything is drawn with canvas shapes
// and gradients, so the game ships no image files at all.
(function () {
  'use strict';

  var W = 1280;
  var H = 720;
  var SCENE_H = 560;

  function skyGradient(ctx) {
    var g = ctx.createLinearGradient(0, 30, 0, 380);
    g.addColorStop(0, '#1b2350');
    g.addColorStop(0.55, '#4a3a6e');
    g.addColorStop(0.8, '#b45a3c');
    g.addColorStop(1, '#e08a4a');
    return g;
  }

  function drawWall(ctx) {
    var g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
    g.addColorStop(0, '#2a2118');
    g.addColorStop(1, '#171208');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, SCENE_H);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 2;
    for (var x = 0; x <= W; x += 92) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, SCENE_H);
      ctx.stroke();
    }
  }

  function drawWindow(ctx, timeMs) {
    ctx.save();
    // Arched window frame.
    ctx.beginPath();
    ctx.moveTo(430, 400);
    ctx.lineTo(430, 180);
    ctx.quadraticCurveTo(430, 40, 640, 40);
    ctx.quadraticCurveTo(850, 40, 850, 180);
    ctx.lineTo(850, 400);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = skyGradient(ctx);
    ctx.fillRect(420, 30, 440, 380);
    // Stars, appearing as dusk deepens.
    ctx.fillStyle = '#ffffff';
    var stars = [[470, 80], [520, 120], [600, 70], [690, 110], [760, 80], [810, 140], [560, 160], [730, 170]];
    stars.forEach(function (s, i) {
      var tw = 0.5 + 0.5 * Math.sin(timeMs / 700 + i * 1.7);
      ctx.globalAlpha = 0.35 + 0.6 * tw;
      ctx.fillRect(s[0], s[1], 2.5, 2.5);
    });
    ctx.globalAlpha = 1;
    // Moon.
    ctx.fillStyle = '#f4ead0';
    ctx.beginPath();
    ctx.arc(770, 95, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(180, 160, 120, 0.6)';
    ctx.beginPath();
    ctx.arc(762, 90, 5, 0, Math.PI * 2);
    ctx.arc(778, 102, 4, 0, Math.PI * 2);
    ctx.fill();
    // Sea.
    var sea = ctx.createLinearGradient(0, 300, 0, 400);
    sea.addColorStop(0, '#c96a3e');
    sea.addColorStop(0.4, '#5a3a5e');
    sea.addColorStop(1, '#141c38');
    ctx.fillStyle = sea;
    ctx.fillRect(420, 300, 440, 100);
    ctx.strokeStyle = 'rgba(240, 180, 120, 0.5)';
    ctx.lineWidth = 2;
    [322, 348, 374].forEach(function (y, i) {
      ctx.beginPath();
      for (var x = 430; x <= 850; x += 20) {
        var yy = y + Math.sin((x + timeMs / 300) / 40 + i) * 3;
        if (x === 430) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    });
    drawShip(ctx, timeMs);
    // Window mullions and sill.
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = '#0e0a05';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(640, 40);
    ctx.lineTo(640, 400);
    ctx.moveTo(430, 210);
    ctx.lineTo(850, 210);
    ctx.stroke();
    ctx.strokeStyle = '#3a2c18';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(430, 400);
    ctx.lineTo(430, 180);
    ctx.quadraticCurveTo(430, 40, 640, 40);
    ctx.quadraticCurveTo(850, 40, 850, 180);
    ctx.lineTo(850, 400);
    ctx.stroke();
    ctx.fillStyle = '#3a2c18';
    ctx.fillRect(410, 398, 460, 16);
    ctx.restore();
  }

  function drawShip(ctx, timeMs) {
    // The Gullwing, still out on the water, waiting for the light.
    var bx = 560 + Math.sin(timeMs / 2600) * 8;
    var by = 330 + Math.sin(timeMs / 900) * 1.5;
    ctx.save();
    ctx.translate(bx, by);
    ctx.fillStyle = '#0d0d18';
    ctx.beginPath();
    ctx.moveTo(-34, 0);
    ctx.lineTo(34, 0);
    ctx.lineTo(24, 10);
    ctx.lineTo(-24, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-4, -26, 3, 26);
    ctx.beginPath();
    ctx.moveTo(-4, -26);
    ctx.lineTo(16, -8);
    ctx.lineTo(-4, -8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(0, -2, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawFloor(ctx) {
    var g = ctx.createLinearGradient(0, 400, 0, SCENE_H);
    g.addColorStop(0, '#4a3419');
    g.addColorStop(1, '#241708');
    ctx.fillStyle = g;
    ctx.fillRect(0, 400, W, SCENE_H - 400);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.lineWidth = 2;
    for (var y = 420; y < SCENE_H; y += 34) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    // Warm rug under the lamp.
    ctx.fillStyle = '#5e2f26';
    ctx.beginPath();
    ctx.ellipse(640, 520, 210, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(640, 520, 190, 27, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  function drawLamp(ctx, flags, timeMs) {
    var cx = 640;
    var cy = 300;
    if (flags.lampLit) {
      var glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 260);
      glow.addColorStop(0, 'rgba(255, 220, 130, 0.85)');
      glow.addColorStop(0.5, 'rgba(255, 190, 90, 0.25)');
      glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(cx - 260, cy - 260, 520, 520);
      drawBeam(ctx, cx, cy, timeMs);
    }
    // Pedestal.
    ctx.fillStyle = '#3a2c18';
    ctx.fillRect(cx - 70, 380, 140, 34);
    ctx.fillStyle = '#54401f';
    ctx.fillRect(cx - 56, 330, 112, 52);
    ctx.fillStyle = '#6b5326';
    ctx.fillRect(cx - 46, 322, 92, 12);
    // Brass housing.
    ctx.fillStyle = '#8a6a2c';
    ctx.beginPath();
    ctx.arc(cx, cy, 96, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, 96, 0, Math.PI * 2);
    ctx.stroke();
    // Fresnel lens rings.
    var lensLit = flags.lampLit;
    ctx.fillStyle = lensLit ? '#ffe9a8' : '#2e3448';
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = lensLit ? '#fff3c4' : '#4a5570';
    ctx.lineWidth = 3;
    [58, 42, 26].forEach(function (r) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.fillStyle = lensLit ? '#fff8dd' : '#5a6480';
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();
    // Cap and padlock.
    ctx.fillStyle = '#8a6a2c';
    ctx.beginPath();
    ctx.moveTo(cx - 40, cy - 92);
    ctx.lineTo(cx + 40, cy - 92);
    ctx.lineTo(cx + 26, cy - 118);
    ctx.lineTo(cx - 26, cy - 118);
    ctx.closePath();
    ctx.fill();
    if (flags.lampLocked) {
      ctx.fillStyle = '#c8c8d0';
      ctx.fillRect(cx - 12, cy + 78, 24, 22);
      ctx.strokeStyle = '#8a8a96';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy + 78, 10, Math.PI, 0);
      ctx.stroke();
    }
    if (flags.lampOiled && !flags.lampLit) {
      ctx.fillStyle = 'rgba(242, 193, 78, 0.9)';
      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('oiled — ready for a spark', cx, cy + 128);
    }
  }

  function drawBeam(ctx, cx, cy, timeMs) {
    // A slow sweeping beam across the dusk sea.
    var angle = -0.5 + 0.9 * (0.5 + 0.5 * Math.sin(timeMs / 2400));
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    var g = ctx.createLinearGradient(0, 0, 700, 0);
    g.addColorStop(0, 'rgba(255, 230, 150, 0.55)');
    g.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(700, -90);
    ctx.lineTo(700, 90);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawChest(ctx, flags) {
    var x = 218;
    var y = 452;
    ctx.save();
    ctx.translate(x, y);
    // Body.
    ctx.fillStyle = '#5a3a1c';
    ctx.fillRect(-78, -18, 156, 58);
    ctx.fillStyle = '#6e4a24';
    ctx.fillRect(-78, -18, 156, 14);
    ctx.strokeStyle = '#2c1c0a';
    ctx.lineWidth = 3;
    ctx.strokeRect(-78, -18, 156, 58);
    // Brass bands.
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(-58, -18, 12, 58);
    ctx.fillRect(46, -18, 12, 58);
    // Lid: closed dome, or open when the key turned.
    if (flags.chestOpen) {
      ctx.save();
      ctx.translate(-78, -18);
      ctx.rotate(-0.9);
      ctx.fillStyle = '#6e4a24';
      ctx.fillRect(0, -46, 156, 46);
      ctx.strokeStyle = '#2c1c0a';
      ctx.strokeRect(0, -46, 156, 46);
      ctx.restore();
      ctx.fillStyle = '#f4ead0';
      ctx.fillRect(-30, -14, 60, 10);
      ctx.strokeStyle = '#8a7a5a';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-30, -14, 60, 10);
      ctx.fillStyle = '#3a2c18';
      ctx.font = '9px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('logbook', 0, -6);
    } else {
      ctx.fillStyle = '#6e4a24';
      ctx.beginPath();
      ctx.moveTo(-78, -18);
      ctx.lineTo(-78, -38);
      ctx.quadraticCurveTo(0, -66, 78, -38);
      ctx.lineTo(78, -18);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#2c1c0a';
      ctx.stroke();
      ctx.fillStyle = '#c8c8d0';
      ctx.fillRect(-10, -26, 20, 18);
      ctx.strokeStyle = '#8a8a96';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -26, 8, Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawMaren(ctx, timeMs) {
    var x = 1052;
    var y = 372;
    ctx.save();
    ctx.translate(x, y);
    // Shawl and dress: a silhouette that reads at a glance.
    ctx.fillStyle = '#7a2430';
    ctx.beginPath();
    ctx.moveTo(-46, 96);
    ctx.quadraticCurveTo(-58, 10, -30, -18);
    ctx.lineTo(30, -18);
    ctx.quadraticCurveTo(58, 10, 46, 96);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a2c38';
    ctx.beginPath();
    ctx.moveTo(-30, -18);
    ctx.lineTo(30, -18);
    ctx.lineTo(40, 20);
    ctx.lineTo(-40, 20);
    ctx.closePath();
    ctx.fill();
    // Head and grey bun.
    ctx.fillStyle = '#e8c39a';
    ctx.beginPath();
    ctx.arc(0, -52, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cfcfd8';
    ctx.beginPath();
    ctx.arc(0, -70, 24, Math.PI, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -76, 9, 0, Math.PI * 2);
    ctx.fill();
    // Eyes and a warm smile.
    ctx.fillStyle = '#1c1c28';
    ctx.beginPath();
    ctx.arc(-9, -54, 2.5, 0, Math.PI * 2);
    ctx.arc(9, -54, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7a4a3a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -44, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    // Mug in hand, steam curling.
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(28, 30, 22, 26);
    ctx.strokeStyle = '#8a6a2c';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(28, 30, 22, 26);
    ctx.beginPath();
    ctx.arc(50, 43, 8, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 2;
    var sway = Math.sin(timeMs / 500) * 2;
    ctx.beginPath();
    ctx.moveTo(39 + sway, 28);
    ctx.quadraticCurveTo(34 + sway, 16, 40 + sway, 6);
    ctx.stroke();
    ctx.restore();
  }

  function drawTitlePlate(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(8, 12, 26, 0.8)';
    ctx.strokeStyle = '#2c3a58';
    ctx.lineWidth = 1.5;
    window.MothlightInventory.roundRect(ctx, 16, 14, 300, 52, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f2c14e';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Mothlight', 30, 32);
    ctx.fillStyle = '#8fa3c8';
    ctx.font = '13px system-ui, sans-serif';
    ctx.fillText('the keeper\u2019s last lamp', 30, 54);
    ctx.restore();
  }

  function drawDialogueBar(ctx, speaker, line) {
    ctx.save();
    ctx.fillStyle = '#0d1224';
    ctx.fillRect(0, SCENE_H, W, 80);
    ctx.strokeStyle = '#2c3a58';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, SCENE_H);
    ctx.lineTo(W, SCENE_H);
    ctx.stroke();
    ctx.fillStyle = speaker === 'Maren' ? '#f2c14e' : '#9fc3ff';
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(speaker, 24, SCENE_H + 12);
    ctx.fillStyle = '#e8ecf4';
    ctx.font = '17px Georgia, serif';
    wrapText(ctx, line, 24, SCENE_H + 36, W - 48, 22);
    ctx.restore();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    var words = text.split(' ');
    var line = '';
    var yy = y;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, yy);
        line = words[i];
        yy += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, yy);
  }

  function drawWinBanner(ctx) {
    // A panel low in the room, so the lit lamp and its beam stay visible.
    ctx.save();
    ctx.fillStyle = 'rgba(20, 16, 6, 0.95)';
    ctx.strokeStyle = '#f2c14e';
    ctx.lineWidth = 3;
    window.MothlightInventory.roundRect(ctx, 340, 425, 600, 120, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f2c14e';
    ctx.font = 'bold 32px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE LIGHT IS BACK', 640, 462);
    ctx.fillStyle = '#e8ecf4';
    ctx.font = '16px Georgia, serif';
    ctx.fillText('The Gullwing turns toward the beam — safe.', 640, 496);
    ctx.fillStyle = '#8fa3c8';
    ctx.font = '13px system-ui, sans-serif';
    ctx.fillText('Press R to keep the lamp burning another night.', 640, 524);
    ctx.restore();
  }

  function drawScene(ctx, flags, timeMs) {
    drawWall(ctx);
    drawWindow(ctx, timeMs);
    drawFloor(ctx);
    drawChest(ctx, flags);
    drawMaren(ctx, timeMs);
    drawLamp(ctx, flags, timeMs);
    drawTitlePlate(ctx);
    if (flags.lampLit) drawWinBanner(ctx);
  }

  window.MothlightScene = {
    drawScene: drawScene,
    drawDialogueBar: drawDialogueBar,
    SCENE_H: SCENE_H
  };
})();
