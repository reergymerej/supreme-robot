import { Board, BoardConfig, InsaneBoardValueError } from './Board'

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
    })
})