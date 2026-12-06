// game.js — the state machine: what happens when Wren clicks a hotspot,
// with an inventory item in hand or empty-handed. The puzzle is small and
// story-led: unlock the lamp, feed it oil, strike the spark.
(function () {
  'use strict';

  var D = window.MothlightDialogue.LINES;

  function freshState() {
    return {
      lampLocked: true,
      lampUnlocked: false,
      lampOiled: false,
      lampLit: false,
      chestOpen: false,
      talkedToMaren: false,
      selectedItem: null, // 'key' | 'oil' | null
      selectedHotspot: null, // 'lamp' | 'chest' | 'maren' | null
      speaker: 'Wren',
      line: D.intro
    };
  }

  function say(state, speaker, line) {
    state.speaker = speaker;
    state.line = line;
  }

  function useLamp(state) {
    var audio = window.MothlightAudio;
    if (state.lampLit) {
      say(state, 'Wren', D.lampLit);
      return;
    }
    if (state.selectedItem === 'key') {
      if (state.lampLocked) {
        state.lampLocked = false;
        state.lampUnlocked = true;
        audio.unlock();
        say(state, 'Wren', D.lampUnlocked);
      } else {
        say(state, 'Wren', D.lampUnlocked);
      }
      return;
    }
    if (state.selectedItem === 'oil') {
      if (state.lampLocked) {
        say(state, 'Wren', D.lampLocked);
        return;
      }
      if (!state.lampOiled) {
        state.lampOiled = true;
        audio.pour();
        say(state, 'Wren', D.lampOiled);
      } else {
        say(state, 'Wren', D.lampOiled);
      }
      return;
    }
    if (state.lampLocked) {
      say(state, 'Wren', D.lampLocked);
      return;
    }
    if (!state.lampOiled) {
      say(state, 'Wren', D.lampNeedsOil);
      return;
    }
    state.lampLit = true;
    audio.light();
    audio.win();
    say(state, 'Wren', D.lampLit);
    window.setTimeout(function () { say(state, 'Narrator', D.win); }, 1600);
  }

  function useChest(state) {
    var audio = window.MothlightAudio;
    if (state.selectedItem === 'oil') {
      say(state, 'Wren', D.chestWrongItem);
      return;
    }
    if (state.selectedItem === 'key') {
      if (!state.chestOpen) {
        state.chestOpen = true;
        audio.chest();
        say(state, 'Wren', D.keyOnChest);
        window.setTimeout(function () { say(state, 'Wren', D.chestOpened); }, 1400);
      } else {
        say(state, 'Wren', D.chestEmpty);
      }
      return;
    }
    if (state.chestOpen) say(state, 'Wren', D.chestEmpty);
    else say(state, 'Wren', D.chestLocked);
  }

  function useMaren(state) {
    var audio = window.MothlightAudio;
    audio.talk();
    var first = !state.talkedToMaren;
    state.talkedToMaren = true;
    say(state, 'Maren', first ? D.marenFirst : window.MothlightDialogue.marenLine(state));
    if (first) {
      window.setTimeout(function () { say(state, 'Wren', D.hint); }, 2600);
    }
  }

  function useHotspot(state, id) {
    state.selectedHotspot = id;
    if (id === 'lamp') useLamp(state);
    else if (id === 'chest') useChest(state);
    else if (id === 'maren') useMaren(state);
    state.selectedItem = null;
  }

  function selectItem(state, itemId) {
    state.selectedItem = state.selectedItem === itemId ? null : itemId;
    window.MothlightAudio.click();
  }

  function cycleItem(state) {
    var items = window.MothlightInventory.ITEMS;
    var idx = items.findIndex(function (it) { return it.id === state.selectedItem; });
    var next = idx < 0 ? 0 : (idx + 1) % items.length;
    state.selectedItem = items[next].id;
    window.MothlightAudio.click();
  }

  function cycleHotspot(state) {
    var spots = window.MothlightHotspots.HOTSPOTS;
    var idx = spots.findIndex(function (h) { return h.id === state.selectedHotspot; });
    var next = idx < 0 ? 0 : (idx + 1) % spots.length;
    state.selectedHotspot = spots[next].id;
    window.MothlightAudio.click();
  }

  window.MothlightGame = {
    freshState: freshState,
    useHotspot: useHotspot,
    selectItem: selectItem,
    cycleItem: cycleItem,
    cycleHotspot: cycleHotspot
  };
})();
