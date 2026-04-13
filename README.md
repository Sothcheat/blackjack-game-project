# Blackjack

A browser-based Blackjack game built with TypeScript, HTML, and CSS.

I had never played Blackjack before starting this project. I used Scrimba's Blackjack tutorial as a starting point, then extended it significantly — adding a dealer, betting system, hit and stand logic, chip buttons, win/loss resolution, and a full game loop.

> The game logic is written entirely by me. I used Claude to help design the frontend (HTML & CSS).

---

## How to Play

You start with **$500** in chips.

1. **Place a bet** — type an amount in the field or click one of the chip buttons ($5, $10, $25, $50, $100)
2. **Click Deal** — you get two cards, the dealer gets two cards with one hidden
3. **Hit or Stand**
   - **Hit** — draw another card. Keep going as long as you want, but if your sum goes over 21 you bust and lose the round
   - **Stand** — stop drawing. The dealer then reveals their hidden card and keeps drawing until their sum reaches 17 or above
4. **Win conditions**
   - Your sum is higher than the dealer → you win
   - Your sum hits exactly 21 on the first two cards → Blackjack, pays 1.5×
   - Dealer goes over 21 → dealer busts, you win
   - Dealer sum is higher than yours → dealer wins
   - Equal sum → tie, you get your bet back
5. **Next round** — place a new bet and hit Deal again

---

## Built With

- TypeScript
- HTML & CSS (no frameworks)
