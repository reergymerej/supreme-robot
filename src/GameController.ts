import { OthelloGame } from './OthelloGame';
import { GameDisplay } from './GameDisplay';

export class GameController {
  private game: OthelloGame;
  private display: GameDisplay;

  constructor() {
    this.game = new OthelloGame();
    this.display = new GameDisplay();
  }

  public startGame(): void {
    console.log('Welcome to Othello!');
    console.log('Enter moves in chess notation (e.g., E4, D3)');
    console.log('Type "quit" to exit, "help" for instructions');

    while (!this.game.isGameOver()) {
      this.displayGameState();

      const validMoves = this.game.getValidMoves();
      if (validMoves.length === 0) {
        console.log(`No valid moves for current player. Passing turn.`);
        continue;
      }

      const move = this.getPlayerMove();
      if (move === null) {
        console.log('Goodbye!');
        return;
      }

      if (this.game.makeMove(move.row, move.col)) {
        console.log('Move made successfully!');
      } else {
        console.log('Invalid move. Please try again.');
      }
    }

    this.displayGameState();
    console.log(this.display.displayGameOver(this.game.getWinner()));
  }

  private displayGameState(): void {
    console.clear();
    console.log(this.display.displayBoard(this.game.getBoard()));
    console.log(this.display.displayScore(this.game.getScore()));
    console.log(this.display.displayCurrentPlayer(this.game.getCurrentPlayer()));
    console.log(this.display.displayValidMoves(this.game.getValidMoves()));
  }

  private getPlayerMove(): {row: number, col: number} | null {
    // This is a simplified version - in a real implementation,
    // you would use readline-sync or another input method
    const input = this.mockGetInput();

    if (input.toLowerCase() === 'quit') {
      return null;
    }

    if (input.toLowerCase() === 'help') {
      this.showHelp();
      return this.getPlayerMove();
    }

    const move = this.parseMove(input);
    if (move === null) {
      console.log('Invalid move format. Use chess notation like E4, D3, etc.');
      return this.getPlayerMove();
    }

    return move;
  }

  private mockGetInput(): string {
    // This is a mock implementation for testing
    // In a real CLI app, you would use readline-sync
    return 'C4';
  }

  private parseMove(input: string): {row: number, col: number} | null {
    if (input.length !== 2) return null;

    const col = input.toUpperCase().charCodeAt(0) - 65; // A=0, B=1, etc.
    const row = parseInt(input[1]) - 1; // 1=0, 2=1, etc.

    if (col < 0 || col > 7 || row < 0 || row > 7) {
      return null;
    }

    return { row, col };
  }

  private showHelp(): void {
    console.log(`
Othello Rules:
- Place your piece to capture opponent pieces between your new piece and existing pieces
- Pieces must be captured in straight lines (horizontal, vertical, or diagonal)
- If you can't make a valid move, your turn is skipped
- Game ends when the board is full or no player can move
- Player with the most pieces wins

Commands:
- Enter moves in chess notation: A1-H8 (e.g., E4, D3)
- Type "quit" to exit
- Type "help" to see this message
    `);
  }

  public getGame(): OthelloGame {
    return this.game;
  }
}