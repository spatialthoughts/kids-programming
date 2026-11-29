// ============================================================
// GUESS THE FRUIT - game.js
//
// This file makes the game work. Here is the plan:
//   1. Player 1 secretly picks a fruit for Player 2.
//   2. Player 2 secretly picks a fruit for Player 1.
//   3. Players take turns. On your turn you tap ONE square
//      to peek at your mystery fruit.
//   4. Press Guess any time on your turn. Guess right and you
//      win! Guess wrong and it is the other player's turn.
// ============================================================


// ------------------------------------------------------------
// SETTINGS YOU CAN CHANGE
// ------------------------------------------------------------
const GRID_SIZE = 5;                            // 5 x 5 = 25 squares
const PLAYER_COLORS = ['#1e88e5', '#8e24aa'];   // blue and purple
const WAIT_AFTER_WRONG = 2000;                  // 1000 = 1 second


// ------------------------------------------------------------
// GAME STATE: everything the game needs to remember
// ------------------------------------------------------------
let players = [];          // the two players (filled in later)
let currentPlayer = 0;     // 0 = Player 1, 1 = Player 2
let choosingPlayer = 0;    // who is picking a fruit right now
let peekedThisTurn = false; // did the player tap a square yet?
let waiting = false;       // true while we pause after a wrong guess


// ------------------------------------------------------------
// A small helper so we can write $('name') instead of
// document.getElementById('name') every time
// ------------------------------------------------------------
function $(id) {
  return document.getElementById(id);
}


// ------------------------------------------------------------
// SHOW ONE SCREEN and hide all the others
// ------------------------------------------------------------
function showScreen(screenId) {
  const allScreens = document.querySelectorAll('.screen');
  for (const screen of allScreens) {
    screen.classList.add('hidden');
  }
  $(screenId).classList.remove('hidden');
  window.scrollTo(0, 0);
}


// ------------------------------------------------------------
// MAKE A FRUIT BUTTON (a picture with the name underneath)
// When it is clicked, it calls the "whenClicked" function.
// ------------------------------------------------------------
function makeFruitButton(fruit, whenClicked) {
  const button = document.createElement('button');
  button.className = 'fruit-button';
  button.innerHTML = fruitPicture(fruit) + fruit.name;
  button.onclick = function () {
    whenClicked(fruit);
  };
  return button;
}


// ============================================================
// STEP 1: START A NEW GAME
// ============================================================
function startGame() {
  // Read the names from the boxes (use "Player 1" if empty)
  const name1 = $('name-1').value.trim() || 'Player 1';
  const name2 = $('name-2').value.trim() || 'Player 2';

  // Each player remembers:
  //   fruitToGuess - the secret fruit the OTHER player picked
  //   opened       - which squares they have tapped
  //   wrongGuesses - fruits they guessed that were wrong
  players = [
    { name: name1, fruitToGuess: null, opened: [], wrongGuesses: [] },
    { name: name2, fruitToGuess: null, opened: [], wrongGuesses: [] }
  ];

  choosingPlayer = 0;
  showChooseScreen();
}


// ============================================================
// STEP 2: CHOOSE THE SECRET FRUITS
// ============================================================
function showChooseScreen() {
  const chooser = players[choosingPlayer];
  const guesser = players[1 - choosingPlayer];

  $('choose-title').textContent = chooser.name + ', can you choose the fruit?';
  $('choose-hint').textContent =
    guesser.name + ' will have to guess it. ' + guesser.name + ', no peeking!';

  // Fill the screen with one button for every fruit
  const list = $('fruit-choices');
  list.innerHTML = '';
  for (const fruit of FRUITS) {
    list.appendChild(makeFruitButton(fruit, chooseFruit));
  }

  showScreen('screen-choose');
}

// Called when a fruit is picked on the choose screen
function chooseFruit(fruit) {
  const guesser = players[1 - choosingPlayer];
  guesser.fruitToGuess = fruit;

  if (choosingPlayer === 0) {
    // Player 1 is done. Now it is Player 2's turn to choose.
    $('pass-title').textContent = 'Shh! Keep it a secret.';
    $('pass-text').textContent =
      'Now give the device to ' + players[1].name + ' to choose a fruit. ' +
      players[0].name + ', no peeking!';
    $('pass-button').onclick = function () {
      choosingPlayer = 1;
      showChooseScreen();
    };
  } else {
    // Both fruits are chosen. Time to play!
    $('pass-title').textContent = 'All set!';
    $('pass-text').textContent =
      'Both fruits are hidden. Everyone can look now. ' +
      players[0].name + ' goes first!';
    $('pass-button').onclick = function () {
      currentPlayer = 0;
      startTurn();
      showScreen('screen-game');
    };
  }

  showScreen('screen-pass');
}

// The "Surprise me" button picks any fruit at random
function chooseRandomFruit() {
  const randomIndex = Math.floor(Math.random() * FRUITS.length);
  chooseFruit(FRUITS[randomIndex]);
}


// ============================================================
// STEP 3: TAKE TURNS
// ============================================================
function startTurn() {
  const player = players[currentPlayer];
  peekedThisTurn = false;
  waiting = false;

  // Paint the board and title in this player's color
  document.documentElement.style.setProperty('--player-color', PLAYER_COLORS[currentPlayer]);

  $('turn-title').textContent = player.name + "'s turn";
  $('message').textContent = 'Tap one square to peek at your fruit!';
  $('guess-button').disabled = false;
  $('end-turn-button').disabled = true;

  drawBoard();
  updateScoreboard();
}

// Draw the mystery fruit and the squares on top of it
function drawBoard() {
  const player = players[currentPlayer];

  // The fruit picture goes at the back
  $('board-fruit').innerHTML = fruitPicture(player.fruitToGuess);

  // Now make the 25 squares
  const tiles = $('tiles');
  tiles.innerHTML = '';

  for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
    const tile = document.createElement('button');
    tile.className = 'tile';
    tile.textContent = '?';

    // Make a checkerboard pattern
    const row = Math.floor(i / GRID_SIZE);
    const column = i % GRID_SIZE;
    if ((row + column) % 2 === 1) {
      tile.classList.add('dark');
    }

    // Squares this player already opened stay gone
    if (player.opened.includes(i)) {
      tile.classList.add('gone');
    }

    tile.onclick = function () {
      tapSquare(i, tile);
    };
    tiles.appendChild(tile);
  }
}

// Called when a square is tapped
function tapSquare(squareNumber, tile) {
  if (waiting) return;

  // Only one peek per turn!
  if (peekedThisTurn) {
    $('message').textContent = 'You already peeked this turn. Press Guess or End Turn.';
    return;
  }

  const player = players[currentPlayer];
  player.opened.push(squareNumber);
  peekedThisTurn = true;

  // Make the square spin away, then hide it for good
  tile.classList.add('popping');
  tile.addEventListener('animationend', function () {
    tile.classList.add('gone');
  });

  $('message').textContent = 'Do you know what it is? Press Guess! Not sure? Press End Turn.';
  $('end-turn-button').disabled = false;
  updateScoreboard();
}

// Switch to the other player
function endTurn() {
  if (waiting) return;
  currentPlayer = 1 - currentPlayer;
  startTurn();
}

// Show how many squares each player has opened
function updateScoreboard() {
  for (let i = 0; i < 2; i++) {
    const player = players[i];
    const card = $('card-' + i);
    card.innerHTML =
      '<b>' + player.name + '</b><br>' +
      'Squares opened: ' + player.opened.length + '<br>' +
      'Wrong guesses: ' + player.wrongGuesses.length;

    if (i === currentPlayer) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  }
}


// ============================================================
// STEP 4: GUESSING
// ============================================================
function openGuessPopup() {
  if (waiting) return;
  const player = players[currentPlayer];

  // One button for every fruit
  const list = $('guess-options');
  list.innerHTML = '';
  for (const fruit of FRUITS) {
    const button = makeFruitButton(fruit, makeGuess);

    // Cross out fruits this player already guessed wrong
    if (player.wrongGuesses.includes(fruit.name)) {
      button.classList.add('wrong');
      button.disabled = true;
    }
    list.appendChild(button);
  }

  $('guess-popup').classList.remove('hidden');
}

function closeGuessPopup() {
  $('guess-popup').classList.add('hidden');
}

// Called when a fruit is picked in the guess popup
function makeGuess(fruit) {
  closeGuessPopup();
  const player = players[currentPlayer];

  if (fruit.name === player.fruitToGuess.name) {
    // RIGHT! This player wins.
    showWinner();
  } else {
    // WRONG! Remember it, then pass to the other player.
    player.wrongGuesses.push(fruit.name);
    updateScoreboard();

    const otherPlayer = players[1 - currentPlayer];
    $('message').textContent =
      'Oops! It is not ' + fruit.name + '. Now it is ' + otherPlayer.name + "'s turn.";

    // Wait a moment so everyone can read the message
    waiting = true;
    $('guess-button').disabled = true;
    $('end-turn-button').disabled = true;
    setTimeout(function () {
      waiting = false;
      endTurn();
    }, WAIT_AFTER_WRONG);
  }
}


// ============================================================
// STEP 5: WE HAVE A WINNER!
// ============================================================
function showWinner() {
  const winner = players[currentPlayer];
  const tries = winner.opened.length;

  $('win-title').textContent = winner.name + ' wins!';
  $('win-text').textContent =
    'It was the ' + winner.fruitToGuess.name + '! ' +
    winner.name + ' only needed ' + tries + (tries === 1 ? ' square.' : ' squares.');

  // Show both secret fruits
  const box = $('win-fruits');
  box.innerHTML = '';
  for (let i = 0; i < 2; i++) {
    const player = players[i];
    const card = document.createElement('div');
    card.className = 'win-card';
    if (i === currentPlayer) {
      card.classList.add('winner');
    }
    card.innerHTML =
      fruitPicture(player.fruitToGuess) +
      player.name + ' was guessing the ' + player.fruitToGuess.name;
    box.appendChild(card);
  }

  showScreen('screen-win');
}


// ============================================================
// CONNECT THE BUTTONS to the functions above
// ============================================================
$('start-button').onclick = startGame;
$('random-button').onclick = chooseRandomFruit;
$('guess-button').onclick = openGuessPopup;
$('end-turn-button').onclick = endTurn;
$('cancel-button').onclick = closeGuessPopup;
$('again-button').onclick = function () {
  showScreen('screen-start');
};
