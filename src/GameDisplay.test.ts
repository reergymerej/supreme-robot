import { GameDisplay } from './GameDisplay';

describe('GameDisplay', () => {
  let display: GameDisplay;

  beforeEach(() => {
    display = new GameDisplay();
  });

  describe('displayBoard', () => {
    test('should display initial board correctly', () => {
      const board = Array.from({ length: 8 }, () => Array(8).fill(0));
      board[3][3] = 2; // White
      board[3][4] = 1; // Black
      board[4][3] = 1; // Black
      board[4][4] = 2; // White

      const result = display.displayBoard(board);

      expect(result).toContain(' A  B  C  D  E  F  G  H');
      expect(result).toContain('○'); // White piece
      expect(result).toContain('●'); // Black piece
      expect(result).toContain('·'); // Empty square
    });

    test('should include row and column labels', () => {
      const board = Array.from({ length: 8 }, () => Array(8).fill(0));
      const result = display.displayBoard(board);

      expect(result).toContain('1 ');
      expect(result).toContain('8 ');
      expect(result).toContain(' A ');
      expect(result).toContain(' H ');
    });
  });

  describe('displayScore', () => {
    test('should display score correctly', () => {
      const score = { player1: 15, player2: 20 };
      const result = display.displayScore(score);

      expect(result).toBe('Score - Black (●): 15, White (○): 20');
    });
  });

  describe('displayGameOver', () => {
    test('should display tie message', () => {
      const result = display.displayGameOver(0);
      expect(result).toBe('Game Over! It\'s a tie!');
    });

    test('should display player 1 win', () => {
      const result = display.displayGameOver(1);
      expect(result).toBe('Game Over! Black (●) wins!');
    });

    test('should display player 2 win', () => {
      const result = display.displayGameOver(2);
      expect(result).toBe('Game Over! White (○) wins!');
    });

    test('should display game in progress', () => {
      const result = display.displayGameOver(null);
      expect(result).toBe('Game is still in progress.');
    });
  });

  describe('displayValidMoves', () => {
    test('should display valid moves in chess notation', () => {
      const moves = [
        { row: 0, col: 0 },
        { row: 7, col: 7 },
        { row: 3, col: 4 }
      ];

      const result = display.displayValidMoves(moves);
      expect(result).toBe('Valid moves: A1, H8, E4');
    });

    test('should display no moves message when empty', () => {
      const moves: Array<{row: number, col: number}> = [];
      const result = display.displayValidMoves(moves);
      expect(result).toBe('No valid moves available.');
    });
  });

  describe('displayCurrentPlayer', () => {
    test('should display player 1 correctly', () => {
      const result = display.displayCurrentPlayer(1);
      expect(result).toBe('Current player: Black (●)');
    });

    test('should display player 2 correctly', () => {
      const result = display.displayCurrentPlayer(2);
      expect(result).toBe('Current player: White (○)');
    });
  });
});