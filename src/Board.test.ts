import { Board, BoardConfig, InsaneBoardValueError } from './Board'
import { Space } from './types'

describe('Board', () => {

    it('should not allow insane board values', () => {
        expect(() => {
            new Board({ columns: -1, rows: 0 })
        }).toThrow(new InsaneBoardValueError('invalid columns value: -1'))
    })

    it('should not allow invalid rows', () => {
        expect(() => {
            new Board({ columns: 5, rows: -1 })
        }).toThrow(new InsaneBoardValueError('invalid rows value: -1'))
    })

    describe('valid board', () => {
        const columns = 5
        const rows = 6
        const boardConfig: BoardConfig = { columns, rows }
        let board: Board

        beforeEach(() => {
            board = new Board(boardConfig)
        })

        it('should have correct length based on columns and rows', () => {
            expect(board.length).toBe(columns * rows)
        })

        it('should return the correct number of columns', () => {
            expect(board.columns).toBe(columns)
        })

        it('should return the correct number of rows', () => {
            expect(board.rows).toBe(rows)
        })

        it('should not allow mutation of columns property', () => {
            expect(() => {
                // @ts-expect-error
                board.columns = columns + 1
            }).toThrow('set property')
        })

        describe('referencing relative spaces', () => {
            it('should return the adjecent space RIGHT', () => {
                const origin = 0
                const direction = 'RIGHT'
                const actual = board.getAdjacentSpace(origin, direction)
                const expected: Space = 1
                expect(actual).toBe(expected)
            })

            it('should return the adjecent space LEFT', () => {
                const origin = 1
                const direction = 'LEFT'
                const actual = board.getAdjacentSpace(origin, direction)
                const expected: Space = 0
                expect(actual).toBe(expected)
            })

            describe('edge cases', () => {
                describe('origin in first column', () => {
                    it('should return undefined from first row', () => {
                        const origin = 0
                        const direction = 'LEFT'
                        const actual = board.getAdjacentSpace(origin, direction)
                        const expected = undefined
                        expect(actual).toBe(expected)
                    })

                    it('should return undefined from any row', () => {
                        const origin = columns * 3  // First space in fourth row
                        const direction = 'LEFT'
                        const actual = board.getAdjacentSpace(origin, direction)
                        const expected = undefined
                        expect(actual).toBe(expected)
                    })
                })

                describe('origin in last column', () => {
                    it('should return undefined when last', () => {
                        const origin = board.length - 1  // Last space on board
                        const direction = 'RIGHT'
                        const actual = board.getAdjacentSpace(origin, direction)
                        const expected = undefined
                        expect(actual).toBe(expected)
                    })

                    it('should return undefined for any last column space', () => {
                        const origin = columns * 2 - 1  // Last space in third row
                        const direction = 'RIGHT'
                        const actual = board.getAdjacentSpace(origin, direction)
                        const expected = undefined
                        expect(actual).toBe(expected)
                    })
                })
            })
        })
    })
})