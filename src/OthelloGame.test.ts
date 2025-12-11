import { OthelloGame } from './OthelloGame';

describe('OthelloGame', () => {
  let game: OthelloGame;

  beforeEach(() => {
    game = new OthelloGame();
  });

  describe('initialization', () => {
    test('should initialize with correct starting position', () => {
      const board = game.getBoard();

      expect(board[3][3]).toBe(2); // White
      expect(board[3][4]).toBe(1); // Black
      expect(board[4][3]).toBe(1); // Black
      expect(board[4][4]).toBe(2); // White

      // All other squares should be empty
      let emptySquares = 0;
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          if (board[row][col] === 0) emptySquares++;
        }
      }
      expect(emptySquares).toBe(60);
    });

    test('should start with player 1', () => {
      expect(game.getCurrentPlayer()).toBe(1);
    });

    test('should not be game over at start', () => {
      expect(game.isGameOver()).toBe(false);
    });
  });

  describe('valid moves', () => {
    test('should have 4 valid moves at start', () => {
      const validMoves = game.getValidMoves();
      expect(validMoves).toHaveLength(4);

      const expectedMoves = [
        { row: 2, col: 3 },
        { row: 3, col: 2 },
        { row: 4, col: 5 },
        { row: 5, col: 4 }
      ];

      expectedMoves.forEach(move => {
        expect(validMoves).toContainEqual(move);
      });
    });

    test('should reject moves on occupied squares', () => {
      expect(game.isValidMove(3, 3, 1)).toBe(false);
      expect(game.isValidMove(3, 4, 1)).toBe(false);
      expect(game.isValidMove(4, 3, 1)).toBe(false);
      expect(game.isValidMove(4, 4, 1)).toBe(false);
    });

    test('should reject moves outside board', () => {
      expect(game.isValidMove(-1, 0, 1)).toBe(false);
      expect(game.isValidMove(0, -1, 1)).toBe(false);
      expect(game.isValidMove(8, 0, 1)).toBe(false);
      expect(game.isValidMove(0, 8, 1)).toBe(false);
    });

    test('should reject moves that do not capture', () => {
      expect(game.isValidMove(0, 0, 1)).toBe(false);
      expect(game.isValidMove(7, 7, 1)).toBe(false);
    });
  });

  describe('making moves', () => {
    test('should successfully make a valid move', () => {
      const success = game.makeMove(2, 3);
      expect(success).toBe(true);

      const board = game.getBoard();
      expect(board[2][3]).toBe(1);
      expect(board[3][3]).toBe(1); // Should be flipped
    });

    test('should reject invalid moves', () => {
      const success = game.makeMove(0, 0);
      expect(success).toBe(false);
      expect(game.getCurrentPlayer()).toBe(1); // Should not switch players
    });

    test('should switch players after valid move', () => {
      game.makeMove(2, 3);
      expect(game.getCurrentPlayer()).toBe(2);
    });

    test('should capture opponent discs', () => {
      game.makeMove(2, 3); // Player 1 moves
      const board = game.getBoard();

      expect(board[2][3]).toBe(1);
      expect(board[3][3]).toBe(1); // Should be captured
    });
  });

  describe('scoring', () => {
    test('should return correct initial score', () => {
      const score = game.getScore();
      expect(score.player1).toBe(2);
      expect(score.player2).toBe(2);
    });

    test('should update score after moves', () => {
      game.makeMove(2, 3); // Player 1 captures one disc
      const score = game.getScore();
      expect(score.player1).toBe(4);
      expect(score.player2).toBe(1);
    });
  });

  describe('game ending', () => {
    test('should not be over at start', () => {
      expect(game.isGameOver()).toBe(false);
      expect(game.getWinner()).toBe(null);
    });
  });
});