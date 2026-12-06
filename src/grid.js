export class Grid {
    constructor(columns, rows) {
        this.columns = columns;
        this.rows = rows;

        this.cells = Array.from(
            { length: rows },
            () => Array(columns).fill(false)
        );
    }

    toggle(x, y) {
        if (!this.isValid(x, y)) return;

        this.cells[y][x] = !this.cells[y][x];
    }

    set(x, y, value) {
        if (!this.isValid(x, y)) return;

        this.cells[y][x] = value;
    }

    get(x, y) {
        if (!this.isValid(x, y)) return false;

        return this.cells[y][x];
    }

    isValid(x, y) {
        return (
            x >= 0 &&
            x < this.columns &&
            y >= 0 &&
            y < this.rows
        );
    }

    clear() {
        this.cells.forEach(row => row.fill(false));
    }

    randomize(probability = 0.25) {
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.columns; x++) {
                this.cells[y][x] = Math.random() < probability;
            }
        }
    }

    countAlive() {
        return this.cells.reduce(
            (total, row) =>
                total + row.filter(Boolean).length,
            0
        );
    }

    getNeighbors(x, y) {
        let count = 0;

        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;

                if (this.get(x + dx, y + dy)) {
                    count++;
                }
            }
        }

        return count;
    }
}
