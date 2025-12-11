export class GameDisplay {
  public displayBoard(board: number[][]): string {
    let display = '\n  ';

    // Column headers
    for (let col = 0; col < 8; col++) {
      display += ` ${String.fromCharCode(65 + col)} `;
    }
    display += '\n';

    // Rows with row numbers and pieces
    for (let row = 0; row < 8; row++) {
      display += `${row + 1} `;
      for (let col = 0; col < 8; col++) {
        const piece = this.getPieceSymbol(board[row][col]);
        display += ` ${piece} `;
      }
      display += `${row + 1}\n`;
    }

    // Bottom column headers
    display += '  ';
    for (let col = 0; col < 8; col++) {
      display += ` ${String.fromCharCode(65 + col)} `;
    }
    display += '\n';

    return display;
  }

  private getPieceSymbol(piece: number): string {
    switch (piece) {
      case 0: return '·';
      case 1: return '●'; // Black
      case 2: return '○'; // White
      default: return '?';
    }
  }

  public displayScore(score: {player1: number, player2: number}): string {
    return `Score - Black (●): ${score.player1}, White (○): ${score.player2}`;
  }

  public displayGameOver(winner: number | null): string {
    if (winner === null) {
      return 'Game is still in progress.';
    } else if (winner === 0) {
      return 'Game Over! It\'s a tie!';
    } else if (winner === 1) {
      return 'Game Over! Black (●) wins!';
    } else {
      return 'Game Over! White (○) wins!';
    }
  }

  public displayValidMoves(moves: Array<{row: number, col: number}>): string {
    if (moves.length === 0) {
      return 'No valid moves available.';
    }

    const moveStrings = moves.map(move =>
      `${String.fromCharCode(65 + move.col)}${move.row + 1}`
    );

    return `Valid moves: ${moveStrings.join(', ')}`;
  }

  public displayCurrentPlayer(player: number): string {
    const symbol = player === 1 ? '●' : '○';
    const color = player === 1 ? 'Black' : 'White';
    return `Current player: ${color} (${symbol})`;
  }
}