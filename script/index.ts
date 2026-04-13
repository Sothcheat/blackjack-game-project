interface Player {
  playerName: string;
  playerChips: number;
}

interface Dealer {
  dealerName: string;
  cards: number[];
  sum: number;
  hasHiddenCard: boolean;
}

interface GameState {
  cards: number[];
  sum: number;
  hasBlackJack: boolean;
  isAlive: boolean;
  currentBet: number;
  betPlaced: boolean;
}

const messageEl = document.querySelector("#message-el") as Element;
const sumEl = document.querySelector("#sum-el") as Element;
const dealerSumEl = document.querySelector("#dealer-sum-el") as Element;
const cardEl = document.querySelector("#card-el") as Element;
const dealerCardEl = document.querySelector("#dealer-card-el") as Element;
const playerEl = document.querySelector("#player-el") as Element;
const dealerEl = document.querySelector("#dealer-el") as Element;
const betInput = document.querySelector("#bet-input") as HTMLInputElement;

let game: GameState = {
  cards: [],
  sum: 0,
  hasBlackJack: false,
  isAlive: false,
  currentBet: 0,
  betPlaced: false,
};

let player: Player = {
  playerName: "Sothcheat",
  playerChips: 500,
};

let dealer: Dealer = {
  dealerName: "Dealer John",
  cards: [],
  sum: 0,
  hasHiddenCard: true,
};

if (
  !sumEl ||
  !cardEl ||
  !messageEl ||
  !playerEl ||
  !betInput ||
  !dealerEl ||
  !dealerCardEl ||
  !dealerSumEl
) {
  throw Error("Missing DOM Elements.");
}

renderPlayer();

function getRandomCard(): number {
  let randomCard: number = Math.floor(Math.random() * 13 + 1);
  if (randomCard > 10) {
    return 10;
  } else if (randomCard === 1) {
    if (game.sum === 20) return 1;
    return 11;
  } else {
    return randomCard;
  }
}

function startGame() {
  const gameInProgress = game.isAlive && !game.hasBlackJack;
  if (gameInProgress) {
    alert("The game is already started.");
    return;
  }
  if (!game.betPlaced) {
    alert("Please place your bet before starting the game.");
    return;
  }
  game.isAlive = true;
  game.hasBlackJack = false;
  game.betPlaced = false;
  game.sum = 0;
  game.cards = [];
  dealer.cards = [];
  dealer.sum = 0;
  dealer.hasHiddenCard = true;
  dealerDraw();
  dealerDraw();
  const firstCard: number = getRandomCard();
  const secondCard: number = getRandomCard();
  game.cards = [firstCard, secondCard];
  game.sum = firstCard + secondCard;
  renderDealer();
  renderGame();
}

function endGame(): void {
  let message: string = "";

  if (game.sum > 21) {
    message = "You busted! You lost.";
  } else if (dealer.sum > 21) {
    player.playerChips += game.currentBet * 2;
    message = "Dealer busted! You won!";
  } else if (game.hasBlackJack) {
    player.playerChips += Math.floor(game.currentBet * 2.5);
    message = "Blackjack! You won!";
  } else if (game.sum > dealer.sum) {
    player.playerChips += game.currentBet * 2;
    message = "You won!";
  } else if (game.sum === dealer.sum) {
    player.playerChips += game.currentBet;
    message = "It's a tie!";
  } else {
    message = "Dealer wins. You lost.";
  }

  game.cards = [];
  game.sum = 0;
  game.hasBlackJack = false;
  game.isAlive = false;
  game.currentBet = 0;
  game.betPlaced = false;

  dealer.cards = [];
  dealer.sum = 0;
  dealer.hasHiddenCard = true;

  messageEl.textContent = message;
  renderPlayer();
}

function renderPlayer(): void {
  playerEl.textContent = `\$${player.playerChips}`;
  dealerEl.textContent = `${dealer.dealerName}`;
}

function renderDealer(): void {
  if (dealer.hasHiddenCard) {
    dealerCardEl.innerHTML = `
        <div class="card-chip">${dealer.cards[0]}</div>
        <div class="card-chip hidden"></div>
      `;
    dealerSumEl.textContent = "Dealer's Sum: ?";
  } else {
    dealerCardEl.innerHTML = dealer.cards
      .map((c) => `<div class="card-chip">${c}</div>`)
      .join("");
    dealerSumEl.textContent = `Sum: ${dealer.sum}`;
  }
  // dealerSumEl.textContent = dealer.hasHiddenCard
  //   ? `Dealer's Sum: ?`
  //   : `Sum: ${dealer.sum}`;
}

function dealerDraw(): void {
  const card = getRandomCard();
  dealer.cards.push(card);
  dealer.sum += card;
}

function renderGame(): void {
  cardEl.innerHTML = game.cards
    .map((c) => `<div class="card-chip">${c}</div>`)
    .join("");

  sumEl.textContent = `Sum: ${game.sum}`;
  if (game.sum <= 20) {
    messageEl.textContent = "Do you want to draw a new card?";
  } else if (game.sum === 21) {
    game.hasBlackJack = true;
    endGame();
  } else {
    game.isAlive = false;
    endGame();
  }
}

function newCard(): void {
  if (!game.isAlive || game.hasBlackJack) {
    alert("Please click on Start Game.");
    return;
  }
  const card: number = getRandomCard();
  game.sum += card;
  game.cards.push(card);
  renderGame();
}

function stand(): void {
  if (!game.isAlive || game.hasBlackJack) {
    alert("Please click on Start Game.");
    return;
  }
  dealer.hasHiddenCard = false;
  renderDealer();

  while (dealer.sum < 17) {
    dealerDraw();
    renderDealer();
  }

  endGame();
}

function placeBet(): void {
  const amount = Number(betInput.value);

  if (!amount || amount <= 0) {
    alert("Please enter a valid bet.");
    return;
  }

  if (amount > player.playerChips) {
    alert("You don't have enough chips.");
    return;
  }

  player.playerChips -= amount;
  game.currentBet = amount;
  game.betPlaced = true;
  betInput.value = "";
  renderPlayer();
}
