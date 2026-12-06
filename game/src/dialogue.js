// dialogue.js — every spoken line in the game, and Old Maren's memory.
// Maren answers differently depending on what Wren has already done, so
// she remembers the player's progress instead of repeating one line.
(function () {
  'use strict';

  var LINES = {
    intro: 'Wren: The lamp is dark, and the Gullwing is due before dawn.',
    marenFirst: 'Maren: Aye. The lamp drinks oil before it gives light, and the housing is padlocked. You have the key, child — use it.',
    marenUnlocked: 'Maren: Housing open. Now the oil can. Pour slow, or you will flood the wick.',
    marenOiled: 'Maren: She is oiled and ready. Strike the flint, Wren — quick now, the Gullwing is close to the rocks.',
    marenLit: 'Maren: There she burns! Look at her go. You are a keeper now, Wren. A true keeper.',
    marenRepeat: 'Maren: Go on, child. The lamp will not light itself.',
    lampLocked: 'Wren: Padlocked tight. The brass key should fit this lock.',
    lampUnlocked: 'Wren: The padlock clicks open. The lamp housing swings free.',
    lampOiled: 'Wren: The lamp drinks the oil. Now it needs a spark.',
    lampNeedsOil: 'Wren: The housing is open, but the wick is dry as bone. It needs oil first.',
    lampLit: 'Wren: The flint catches — the lamp roars alive! The beam sweeps out over the black water.',
    lampWrongItem: 'Wren: That will not work on the lamp. The key opens it; the oil feeds it.',
    chestLocked: 'Wren: Maren\u2019s sea-chest. Locked, and heavier than it looks.',
    chestOpened: 'Wren: The logbook, last page: \u201cA lamp drinks oil before it gives light. Never the other way round.\u201d',
    chestEmpty: 'Wren: The chest is open. Only the logbook and the smell of salt and tar.',
    chestWrongItem: 'Wren: The oil can will not open a chest. The brass key might.',
    keyOnChest: 'Wren: The key turns. The sea-chest sighs open.',
    win: 'The light is back. Out on the water, the Gullwing turns toward the beam — safe.',
    hint: 'Wren: Three things matter tonight: the lamp, the chest, and Maren. Start with Maren.'
  };

  // Maren's reply, chosen from what the player has already done.
  function marenLine(flags) {
    if (flags.lampLit) return LINES.marenLit;
    if (flags.lampOiled) return LINES.marenOiled;
    if (flags.lampUnlocked) return LINES.marenUnlocked;
    if (flags.talkedToMaren) return LINES.marenRepeat;
    return LINES.marenFirst;
  }

  window.MothlightDialogue = {
    LINES: LINES,
    marenLine: marenLine
  };
})();
