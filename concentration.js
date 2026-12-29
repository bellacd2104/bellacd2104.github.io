/* Concentration: a JavaScript port of my Java card game.
   https://github.com/bellacd2104/Concentration-Card-Game
   Function names match the Java version where they do the same job. */
(function () {
  'use strict';

  var START_SCORE = 26;
  var START_MOVES = 150;
  var FLIP_BACK_MS = 750; /* 15 ticks at .05s in the Java version */

  var openBtn = document.getElementById('concentration-play');
  if (!openBtn) return;

  /* ---- pixel art ---- */
  var SUITS = {
    hearts:   { color: 'red',   d: 'M1 0h2v1h-2z M4 0h2v1h-2z M0 1h7v2h-7z M1 3h5v1h-5z M2 4h3v1h-3z M3 5h1v1h-1z' },
    diamonds: { color: 'red',   d: 'M3 0h1v1h-1z M2 1h3v1h-3z M1 2h5v1h-5z M0 3h7v1h-7z M1 4h5v1h-5z M2 5h3v1h-3z M3 6h1v1h-1z' },
    clubs:    { color: 'black', d: 'M2 0h3v2h-3z M0 2h7v2h-7z M0 4h2v1h-2z M3 4h1v1h-1z M5 4h2v1h-2z M2 5h3v1h-3z' },
    spades:   { color: 'black', d: 'M3 0h1v1h-1z M2 1h3v1h-3z M1 2h5v1h-5z M0 3h7v1h-7z M0 4h2v1h-2z M3 4h1v1h-1z M5 4h2v1h-2z M2 5h3v1h-3z' }
  };
  var FLOWER = '<path fill="#f7aa45" d="M3 0h3v3h-3z M0 3h3v3h-3z M6 3h3v3h-3z M3 6h3v3h-3z M1 1h2v2h-2z M6 1h2v2h-2z M1 6h2v2h-2z M6 6h2v2h-2z"/><path fill="#fff4fb" d="M3 3h3v3h-3z"/>';

  function svg(box, inner, cls) {
    return '<svg class="' + cls + '" aria-hidden="true" viewBox="0 0 ' + box + ' ' + box + '" shape-rendering="crispEdges">' + inner + '</svg>';
  }
  function rankText(rank) {
    return { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' }[rank] || String(rank);
  }
  function rankName(rank) {
    return { 1: 'ace', 11: 'jack', 12: 'queen', 13: 'king' }[rank] || String(rank);
  }

  /* ---- game state ---- */
  var deck = [];
  var score, moves, flipCount, freeze, timer = 0;

  Object.keys(SUITS).forEach(function (suit) {
    for (var rank = 1; rank <= 13; rank++) {
      deck.push({ rank: rank, suit: suit, color: SUITS[suit].color, isFlipped: false, isMatched: false });
    }
  });

  function shuffle() {
    for (var i = deck.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = deck[i]; deck[i] = deck[j]; deck[j] = t;
    }
  }

  function reset() {
    clearTimeout(timer);
    score = START_SCORE;
    moves = START_MOVES;
    flipCount = 0;
    freeze = false;
    deck.forEach(function (c) { c.isFlipped = false; c.isMatched = false; });
    shuffle();
    render();
  }

  /* find the 2 flipped cards: same rank and same color is a match */
  function isAMatch() {
    var up = deck.filter(function (c) { return c.isFlipped; });
    if (up.length < 2 || up[0].rank !== up[1].rank || up[0].color !== up[1].color) return false;
    up.forEach(function (c) { c.isMatched = true; c.isFlipped = false; });
    return true;
  }

  function backflip() {
    deck.forEach(function (c) { c.isFlipped = false; });
    flipCount = 0;
    freeze = false;
    render();
  }

  function onCardClick(i) {
    var card = deck[i];
    if (freeze || card.isFlipped || card.isMatched || moves === 0 || score === 0) return;
    card.isFlipped = true;
    flipCount += 1;
    if (flipCount === 2) {
      moves -= 1;
      freeze = true;
      if (isAMatch()) score -= 1;
      timer = setTimeout(backflip, FLIP_BACK_MS);
    }
    render();
  }

  /* ---- page elements ---- */
  var win = document.createElement('div');
  win.id = 'concentration';
  win.hidden = true;
  win.setAttribute('role', 'group');
  win.setAttribute('aria-label', 'Concentration card game');
  win.innerHTML =
    '<div class="cc-bar"><span>concentration.exe</span><button type="button" class="cc-close" aria-label="Close the game">x</button></div>' +
    '<div class="cc-body">' +
      '<div class="cc-top">' +
        '<p>Match the cards by rank and color to decrease the score!</p>' +
        '<div class="cc-stats"><span>moves left: <b class="cc-moves"></b></span><span>score: <b class="cc-score"></b></span>' +
        '<button type="button" class="cc-restart" title="or press R">restart</button></div>' +
      '</div>' +
      '<div class="cc-board"></div>' +
      '<div class="cc-end" hidden><p class="cc-msg" role="status"></p><button type="button" class="cc-restart"></button></div>' +
      '<p class="cc-note">JavaScript port of my Java original.</p>' +
    '</div>';
  var item = openBtn.closest('li');
  item.style.flexWrap = 'wrap';
  item.appendChild(win);

  function q(s) { return win.querySelector(s); }
  var board = q('.cc-board');
  var btns = deck.map(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.addEventListener('click', function () { onCardClick(i); });
    board.appendChild(b);
    return b;
  });

  function render() {
    deck.forEach(function (c, i) {
      var b = btns[i], face = c.isMatched ? 'matched' : (c.isFlipped ? 'front ' + c.color : 'back');
      var key = face + c.rank + c.suit;
      if (b.getAttribute('data-key') === key) return;
      b.setAttribute('data-key', key);
      b.className = 'cc-card ' + face;
      b.setAttribute('aria-disabled', c.isMatched ? 'true' : 'false');
      if (c.isMatched) {
        b.innerHTML = 'yay!';
        b.setAttribute('aria-label', 'Card ' + (i + 1) + ', matched');
      } else if (c.isFlipped) {
        b.innerHTML = '<span class="cc-rank">' + rankText(c.rank) + '</span>' + svg(7, '<path fill="currentColor" d="' + SUITS[c.suit].d + '"/>', 'cc-suit');
        b.setAttribute('aria-label', 'Card ' + (i + 1) + ', ' + rankName(c.rank) + ' of ' + c.suit);
      } else {
        b.innerHTML = svg(9, FLOWER, 'cc-flower');
        b.setAttribute('aria-label', 'Card ' + (i + 1) + ', face down');
      }
    });
    q('.cc-moves').textContent = moves;
    q('.cc-score').textContent = score;
    var won = score === 0, over = won || moves === 0;
    board.hidden = over;
    q('.cc-end').hidden = !over;
    if (over) {
      q('.cc-msg').textContent = won ? 'YOU WON! (✪‿✪)' : 'OUT OF MOVES! ◉︵◉';
      q('.cc-end .cc-restart').textContent = won ? 'play again' : 'restart';
    }
  }

  function toggle(open) {
    win.hidden = !open;
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    openBtn.textContent = open ? 'close game' : 'play now';
  }
  openBtn.addEventListener('click', function () { toggle(win.hidden); });
  q('.cc-close').addEventListener('click', function () { toggle(false); openBtn.focus(); });
  win.querySelectorAll('.cc-restart').forEach(function (b) { b.addEventListener('click', reset); });
  /* R restarts, but only while the game is open and never for Ctrl+R / Cmd+R */
  document.addEventListener('keydown', function (e) {
    if (win.hidden || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (e.key === 'r' || e.key === 'R') reset();
  });

  toggle(false);
  reset();
})();
