export class Simulation {
    constructor(grid) {
        this.grid = grid;
        this.generation = 0;
    }

    step() {
        const next = [];

        for (let y = 0; y < this.grid.rows; y++) {
            next[y] = [];

            for (let x = 0; x < this.grid.columns; x++) {
                const alive = this.grid.get(x, y);
                const neighbors = this.grid.getNeighbors(x, y);

                let nextState = false;

                if (alive) {
                    nextState = neighbors === 2 || neighbors === 3;
                } else {
                    nextState = neighbors === 3;
                }

                next[y][x] = nextState;
            }
        }

        this.grid.cells = next;
        this.generation++;
    }

    reset() {
        this.grid.clear();
        this.generation = 0;
    }
}
