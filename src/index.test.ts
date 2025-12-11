import { Board } from './Board'
import { Space } from './types'

describe('sanity', () => {
    it('should exist', () => {
        expect(1).toBe(1)
    })
});

type Direction = 'RIGHT' | 'LEFT'

const getAdjacentSpace = (
    board: Board,
    origin: Space,
    direction: Direction,
): Space | undefined => {
    switch (direction) {
        case 'RIGHT': {
            if (board.isLastColumn(origin)) {
                return undefined
            }
            return origin + 1
        }
        case 'LEFT': {
            if (board.isFirstColumn(origin)) {
                return undefined
            }
            return origin - 1
        }
    }
}

describe('referencing relative spaces', () => {
    const columns = 5
    const rows = 6
    const board: Board = new Board({ columns, rows })

    it('should return the adjecent space RIGHT', () => {
        const origin = 0
        const direction = 'RIGHT'
        const actual = getAdjacentSpace(board, origin, direction)
        const expected: Space = 1
        expect(actual).toBe(expected)
    })

    it('should return the adjecent space LEFT', () => {
        const origin = 1
        const direction = 'LEFT'
        const actual = getAdjacentSpace(board, origin, direction)
        const expected: Space = 0
        expect(actual).toBe(expected)
    })

    describe('edge cases', () => {
        describe('origin in first column', () => {
            it('should return undefined from first row', () => {
                const origin = 0
                const direction = 'LEFT'
                const actual = getAdjacentSpace(board, origin, direction)
                const expected = undefined
                expect(actual).toBe(expected)
            })

            it('should return undefined from any row', () => {
                const origin = columns * 3  // First space in fourth row
                const direction = 'LEFT'
                const actual = getAdjacentSpace(board, origin, direction)
                const expected = undefined
                expect(actual).toBe(expected)
            })
        })

        describe('origin in last column', () => {
            it('should return undefined when last', () => {
                const origin = board.length - 1  // Last space on board
                const direction = 'RIGHT'
                const actual = getAdjacentSpace(board, origin, direction)
                const expected = undefined
                expect(actual).toBe(expected)
            })

            it('should return undefined for any last column space', () => {
                const origin = columns * 2 - 1  // Last space in third row
                const direction = 'RIGHT'
                const actual = getAdjacentSpace(board, origin, direction)
                const expected = undefined
                expect(actual).toBe(expected)
            })
        })
    })

})