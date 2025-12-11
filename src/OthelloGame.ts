export class OthelloGame {
  private board: number[][];
  private currentPlayer: number;
  private gameOver: boolean;

  constructor() {
    this.board = this.initializeBoard();
    this.currentPlayer = 1; // Player 1 starts
    this.gameOver = false;
  }

  private initializeBoard(): number[][] {
    const board = Array.from({ length: 8 }, () => Array(8).fill(0));

    // Initial setup: center four squares
    board[3][3] = 2; // White
    board[3][4] = 1; // Black
    board[4][3] = 1; // Black
    board[4][4] = 2; // White

    return board;
  }

  public getBoard(): number[][] {
    return this.board.map(row => [...row]);
  }

  public getCurrentPlayer(): number {
    return this.currentPlayer;
  }

  public isGameOver(): boolean {
    return this.gameOver;
  }

  public getValidMoves(): Array<{row: number, col: number}> {
    const moves: Array<{row: number, col: number}> = [];

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (this.isValidMove(row, col, this.currentPlayer)) {
          moves.push({ row, col });
        }
      }
    }

    return moves;
  }

  public isValidMove(row: number, col: number, player: number): boolean {
    if (row < 0 || row >= 8 || col < 0 || col >= 8) return false;
    if (this.board[row][col] !== 0) return false;

    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1]
    ];

    for (const [dr, dc] of directions) {
      if (this.wouldCapture(row, col, dr, dc, player)) {
        return true;
      }
    }

    return false;
  }

  private wouldCapture(row: number, col: number, dr: number, dc: number, player: number): boolean {
    const opponent = player === 1 ? 2 : 1;
    let r = row + dr;
    let c = col + dc;
    let foundOpponent = false;

    while (r >= 0 && r < 8 && c >= 0 && c < 8) {
      if (this.board[r][c] === 0) return false;
      if (this.board[r][c] === opponent) {
        foundOpponent = true;
      } else if (this.board[r][c] === player) {
        return foundOpponent;
      }
      r += dr;
      c += dc;
    }

    return false;
  }

  public makeMove(row: number, col: number): boolean {
    if (!this.isValidMove(row, col, this.currentPlayer)) {
      return false;
    }

    this.board[row][col] = this.currentPlayer;
    this.captureDiscs(row, col);
    this.switchPlayer();
    this.checkGameEnd();

    return true;
  }

  private captureDiscs(row: number, col: number): void {
    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1]
    ];

    for (const [dr, dc] of directions) {
      if (this.wouldCapture(row, col, dr, dc, this.currentPlayer)) {
        this.flipDiscsInDirection(row, col, dr, dc);
      }
    }
  }

  private flipDiscsInDirection(row: number, col: number, dr: number, dc: number): void {
    const opponent = this.currentPlayer === 1 ? 2 : 1;
    let r = row + dr;
    let c = col + dc;

    while (r >= 0 && r < 8 && c >= 0 && c < 8 && this.board[r][c] === opponent) {
      this.board[r][c] = this.currentPlayer;
      r += dr;
      c += dc;
    }
  }

  private switchPlayer(): void {
    const nextPlayer = this.currentPlayer === 1 ? 2 : 1;

    // Check if next player has valid moves
    this.currentPlayer = nextPlayer;
    if (this.getValidMoves().length === 0) {
      // Switch back to original player
      this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;

      // If original player also has no moves, game is over
      if (this.getValidMoves().length === 0) {
        this.gameOver = true;
      }
    }
  }

  private checkGameEnd(): void {
    // Check if board is full
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (this.board[row][col] === 0) {
          return; // Board not full
        }
      }
    }
    this.gameOver = true;
  }

  public getScore(): {player1: number, player2: number} {
    let player1 = 0;
    let player2 = 0;

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (this.board[row][col] === 1) player1++;
        if (this.board[row][col] === 2) player2++;
      }
    }

    return { player1, player2 };
  }

  public getWinner(): number | null {
    if (!this.gameOver) return null;

    const score = this.getScore();
    if (score.player1 > score.player2) return 1;
    if (score.player2 > score.player1) return 2;
    return 0; // Tie
  }
}