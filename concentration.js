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

  /* ---- card art: redrawn from the original Java cards, same 76 x 110 size and colors ---- */
  var SUITS = {
    hearts:   { color: 'red',   d: 'M37.5 76.8L26.6 63.4C24 60 22.8 57 22.8 53.2C22.8 48.2 26 44.8 30.3 44.8C33.8 44.8 36.5 47 37.5 50.2C38.5 47 41.2 44.8 44.7 44.8C49 44.8 52.2 48.2 52.2 53.2C52.2 57 51 60 48.4 63.4z' },
    diamonds: { color: 'red',   d: 'M39.5 43.2L52.6 60L39.5 77.2L26.4 60z' },
    clubs:    { color: 'black', d: 'M31.2 52.3a7.3 7.3 0 1 1 14.6 0a7.3 7.3 0 1 1-14.6 0z M23 64a7.3 7.3 0 1 1 14.6 0a7.3 7.3 0 1 1-14.6 0z M39.4 64a7.3 7.3 0 1 1 14.6 0a7.3 7.3 0 1 1-14.6 0z M35.5 57h6v8h-6z M37.4 63h2.2C39.7 69 41 73 43.4 76.2H33.6C36 73 37.3 69 37.4 63z' },
    spades:   { color: 'black', d: 'M39.5 44.3L49.4 57C51.4 59.8 52.4 62.4 52.4 65.4C52.4 69 49.8 71.5 46.6 71.5C43.8 71.5 41.6 70 40.4 67.6C40.8 71.5 42.2 74 44.2 76.2H34.8C36.8 74 38.2 71.5 38.6 67.6C37.4 70 35.2 71.5 32.4 71.5C29.2 71.5 26.6 69 26.6 65.4C26.6 62.4 27.6 59.8 29.6 57z' }
  };
  var BACK =
    '<g shape-rendering="crispEdges"><rect width="76" height="110" fill="#c8ccff"/><path fill="#e37da1" d="M0 0h38v55h-38z M38 55h38v55h-38z"/></g>' +
    '<g fill="#f7aa45"><circle cx="37.8" cy="39.6" r="8.5"/><circle cx="23.9" cy="49.6" r="8.5"/><circle cx="51.7" cy="49.6" r="8.5"/><circle cx="29.2" cy="65.8" r="8.5"/><circle cx="46.4" cy="65.8" r="8.5"/></g>' +
    '<circle cx="38" cy="54" r="12" fill="#f7aa45"/><circle cx="38" cy="54" r="7" fill="#c8ccff"/>' +
    '<path fill="#e37da1" d="M38 47A7 7 0 0 0 31.07 55H38z M38 61A7 7 0 0 0 44.93 55H38z"/>';

  function face(card) {
    return '<rect width="76" height="110" fill="#facadd"/>' +
      '<g fill="' + (card.color === 'red' ? '#ff0000' : '#000000') + '"><text x="14.5" y="27.5" text-anchor="middle">' + rankText(card.rank) + '</text>' +
      '<path d="' + SUITS[card.suit].d + '"/></g>';
  }
  function svg(inner) {
    return '<svg aria-hidden="true" viewBox="0 0 76 110">' + inner + '</svg>';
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
      var b = btns[i], side = c.isMatched ? 'matched' : (c.isFlipped ? 'front ' + c.color : 'back');
      var key = side + c.rank + c.suit;
      if (b.getAttribute('data-key') === key) return;
      b.setAttribute('data-key', key);
      b.className = 'cc-card ' + side;
      b.setAttribute('aria-disabled', c.isMatched ? 'true' : 'false');
      if (c.isMatched) {
        b.innerHTML = 'yay!';
        b.setAttribute('aria-label', 'Card ' + (i + 1) + ', matched');
      } else if (c.isFlipped) {
        b.innerHTML = svg(face(c));
        b.setAttribute('aria-label', 'Card ' + (i + 1) + ', ' + rankName(c.rank) + ' of ' + c.suit);
      } else {
        b.innerHTML = svg(BACK);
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
