import { OthelloGame } from './OthelloGame';
import { GameDisplay } from './GameDisplay';

function main(): void {
  const game = new OthelloGame();
  const display = new GameDisplay();

  console.log('=== Othello Game Demo ===');
  console.log(display.displayBoard(game.getBoard()));
  console.log(display.displayScore(game.getScore()));
  console.log(display.displayCurrentPlayer(game.getCurrentPlayer()));
  console.log(display.displayValidMoves(game.getValidMoves()));

  // Make a few demo moves
  console.log('\nMaking demo moves...\n');

  // Player 1 move
  const firstMove = game.getValidMoves()[0];
  console.log(`Player 1 plays: ${String.fromCharCode(65 + firstMove.col)}${firstMove.row + 1}`);
  game.makeMove(firstMove.row, firstMove.col);
  console.log(display.displayBoard(game.getBoard()));
  console.log(display.displayScore(game.getScore()));

  // Player 2 move
  const secondMove = game.getValidMoves()[0];
  console.log(`Player 2 plays: ${String.fromCharCode(65 + secondMove.col)}${secondMove.row + 1}`);
  game.makeMove(secondMove.row, secondMove.col);
  console.log(display.displayBoard(game.getBoard()));
  console.log(display.displayScore(game.getScore()));

  console.log('Demo complete! Run tests with: npm test');
}

if (require.main === module) {
  main();
}