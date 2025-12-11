# Othello TypeScript Game

A terminal-based implementation of Othello (Reversi) built with TypeScript using Test-Driven Development.

## Features

- Full Othello game logic with proper rule validation
- Terminal-based display with Unicode characters
- Comprehensive test suite using Jest
- TypeScript for type safety
- ESLint for code quality
- TDD approach with high test coverage

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
npm install
```

### Running the Game

```bash
# Build and run
npm run build
npm start

# Or run directly with ts-node
npm run dev
```

### Development

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix
```

## Game Rules

Othello is played on an 8×8 board with pieces that are black on one side and white on the other.

- Players take turns placing pieces on the board
- A piece must be placed adjacent to an opponent's piece
- All opponent pieces between the new piece and another piece of the current player's color are flipped
- If a player cannot make a valid move, their turn is skipped
- The game ends when the board is full or neither player can move
- The player with the most pieces wins

## Project Structure

```
src/
├── OthelloGame.ts      # Core game logic
├── GameDisplay.ts      # Terminal display formatting
├── GameController.ts   # Game flow control
├── index.ts           # Main entry point
└── *.test.ts          # Test files
```

## Development Philosophy

This project follows Test-Driven Development (TDD):
1. Write failing tests first
2. Implement minimal code to pass tests
3. Refactor while keeping tests green

The codebase emphasizes:
- Type safety with strict TypeScript settings
- Immutable game state updates
- Separation of concerns (game logic, display, control)
- Comprehensive test coverage
- Clean, readable code with proper linting

## Contributing

1. Write tests for new features
2. Ensure all tests pass: `npm test`
3. Check code quality: `npm run lint`
4. Build successfully: `npm run build`