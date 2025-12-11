# Othello TypeScript Project - AI Coding Instructions

## Project Overview
A terminal-based Othello (Reversi) game implemented in TypeScript using Test-Driven Development. This project demonstrates clean architecture, comprehensive testing, and modern TypeScript development practices.

## Architecture & Patterns

### Core Game Architecture
- **OthelloGame**: Immutable game state management with strict rule validation
- **GameDisplay**: Terminal UI formatting using Unicode characters (● ○ ·)
- **GameController**: Game flow coordination (currently mock implementation)
- **index.ts**: Demo entry point with sample gameplay

### Key Implementation Patterns
```typescript
// Immutable board updates - always create new state
board[row][col] = this.currentPlayer;
this.captureDiscs(row, col);

// Direction vectors for 8-way board scanning
const directions = [[-1,-1], [-1,0], [-1,1], [0,-1], [0,1], [1,-1], [1,0], [1,1]];

// Chess notation coordinate conversion
const col = input.toUpperCase().charCodeAt(0) - 65; // A=0, B=1...
const row = parseInt(input[1]) - 1; // 1=0, 2=1...
```

### Testing Strategy (TDD Approach)
- **Unit tests first**: Write failing tests before implementation
- **Full coverage**: Game logic, display formatting, move validation
- **Edge cases**: Corner moves, full board, invalid inputs, game end conditions
- Run `npm run test:watch` for continuous TDD workflow

## Development Workflow

### Essential Commands
```bash
npm run dev          # Run with ts-node (development)
npm run build        # TypeScript compilation
npm start           # Run compiled demo
npm test            # Run test suite
npm run test:watch  # TDD mode
npm run lint        # Code quality check
```

### VS Code Tasks
- **"Build and Run Othello"**: Compiles and executes demo in terminal

### Code Quality Standards
- **TypeScript strict mode**: No implicit any, unused variables flagged
- **ESLint rules**: Consistent code style, prefer const over let
- **Jest testing**: Describe/test blocks with meaningful names
- **Immutable patterns**: Never mutate existing game state

## Game Logic Implementation Notes

### Othello Rules Enforcement
- Pieces must capture opponent pieces in straight lines
- All captured pieces between new piece and existing piece flip
- Turn passes if no valid moves available
- Game ends when board full or no moves possible

### Critical Algorithms
- **Move validation**: `wouldCapture()` checks all 8 directions
- **Piece capturing**: `flipDiscsInDirection()` performs the flips
- **Player switching**: Handles pass scenarios when no moves available

## Future Development Areas
- Interactive readline input for real CLI gameplay
- AI opponent with minimax algorithm
- Multiplayer networking capability
- Advanced board evaluation strategies

## Quick Start for Contributors
1. `npm install` - Install dependencies
2. `npm run test:watch` - Start TDD workflow
3. `npm run dev` - See current demo
4. Follow existing patterns in `*.test.ts` files for new features