import { Space } from './types'

export type Direction = 'RIGHT' | 'LEFT'

export interface BoardInterface {
    readonly length: number
    readonly columns: number
    readonly rows: number
    isFirstColumn(space: Space): boolean
}

export type BoardConfig = {
    columns: number
    rows: number
}

export class InsaneBoardValueError extends Error {
    constructor(message: string) {
        super(message)
        this.name = 'InsaneBoardValueError'
    }
}

export class Board implements BoardInterface {
    private spaces: Space[]
    private _columns: number = 0
    private _rows: number = 0

    constructor({ columns, rows }: BoardConfig) {
        if (columns <= 0) {
            throw new InsaneBoardValueError(`invalid columns value: ${columns}`)
        }
        if (rows <= 0) {
            throw new InsaneBoardValueError(`invalid rows value: ${rows}`)
        }
        this.spaces = new Array(columns * rows).fill(null)
        this._columns = columns
        this._rows = rows
    }

    get length(): number {
        return this.spaces.length
    }

    get columns(): number {
        return this._columns
    }

    get rows(): number {
        return this._rows
    }

    isFirstColumn(space: Space): boolean {
        return space % this._columns === 0
    }

    isLastColumn(space: Space): boolean {
        return (space + 1) % this._columns === 0
    }

    getAdjacentSpace(origin: Space, direction: Direction): Space | undefined {
        switch (direction) {
            case 'RIGHT': {
                if (this.isLastColumn(origin)) {
                    return undefined
                }
                return origin + 1
            }
            case 'LEFT': {
                if (this.isFirstColumn(origin)) {
                    return undefined
                }
                return origin - 1
            }
        }
    }
}