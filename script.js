"use strict";
let score0 = document.querySelector("#score--0");
let score1 = document.querySelector("#score--1");
let dice = document.querySelector(".dice");
let rollDice = document.querySelector(".btn--roll");
let newGame = document.querySelector(".btn--new");
let hold = document.querySelector(".btn--hold");
let curren0El = document.querySelector("#current--0");
let curren1El = document.querySelector("#current--1");
let Player0El = document.querySelector(".player--0");
let Player1El = document.querySelector(".player--1");

score0.textContent = 0;
score1.textContent = 0;
dice.classList.add("hidden");

let arrScore = [0, 0];
let CurrentScore = 0;
let currentPlayer = 0;
let playing = true;

function swithPlayer() {
  document.querySelector(`#current--${currentPlayer}`).textContent = 0;
  currentPlayer = currentPlayer == 0 ? 1 : 0;
  CurrentScore = 0;
  Player0El.classList.toggle("player--active");
  Player1El.classList.toggle("player--active");
}

rollDice.addEventListener("click", () => {
  if (playing) {
    let rand = Math.floor(Math.random() * 6 + 1);

    dice.src = `dice-${rand}.png`;
    dice.classList.remove("hidden");
    if (rand != 1) {
      CurrentScore += rand;
      document.querySelector(`#current--${currentPlayer}`).textContent =
        CurrentScore;
    } else {
      swithPlayer();
    }
  }
});

hold.addEventListener("click", function () {
  if (playing) {
    arrScore[currentPlayer] += CurrentScore;

    document.querySelector(`#score--${currentPlayer}`).textContent =
      arrScore[currentPlayer];
    if (arrScore[currentPlayer] >= 20) {
      playing = false;
      dice.classList.add("hidden");
      document
        .querySelector(`.player--${currentPlayer}`)
        .classList.add("player--winner");
      document
        .querySelector(`.player--${currentPlayer}`)
        .classList.remove("player--active");
    } else {
      swithPlayer();
    }
  }
});
newGame.addEventListener("click", () => {
  document
    .querySelector(`.player--${currentPlayer}`)
    .classList.remove("player--winner");
  curren0El.textContent = 0;
  curren1El.textContent = 0;

  score0.textContent = 0;
  score1.textContent = 0;
  arrScore = [0, 0];
  CurrentScore = 0;
  currentPlayer = 0;
  playing = true;
  document
    .querySelector(`.player--${currentPlayer}`)
    .classList.add("player--active");
});
