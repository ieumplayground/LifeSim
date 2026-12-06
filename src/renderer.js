export class Renderer {
    constructor(canvas, grid) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.grid = grid;

        this.resize();
        window.addEventListener("resize", () => this.resize());
    }

    resize() {
        const rect = this.canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        this.canvas.width = Math.round(rect.width * dpr);
        this.canvas.height = Math.round(rect.height * dpr);

        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        this.width = rect.width;
        this.height = rect.height;

        this.cellWidth = this.width / this.grid.columns;
        this.cellHeight = this.height / this.grid.rows;

        this.draw();
    }

    draw() {
        const ctx = this.ctx;

        ctx.clearRect(0, 0, this.width, this.height);

        ctx.fillStyle = "#080e12";
        ctx.fillRect(0, 0, this.width, this.height);

        for (let y = 0; y < this.grid.rows; y++) {
            for (let x = 0; x < this.grid.columns; x++) {
                if (this.grid.get(x, y)) {
                    ctx.fillStyle = "#7cffa0";

                    ctx.fillRect(
                        x * this.cellWidth + 1,
                        y * this.cellHeight + 1,
                        this.cellWidth - 2,
                        this.cellHeight - 2
                    );
                }
            }
        }

        ctx.strokeStyle = "#17242b";
        ctx.lineWidth = 0.5;

        for (let x = 0; x <= this.grid.columns; x++) {
            const px = x * this.cellWidth;

            ctx.beginPath();
            ctx.moveTo(px, 0);
            ctx.lineTo(px, this.height);
            ctx.stroke();
        }

        for (let y = 0; y <= this.grid.rows; y++) {
            const py = y * this.cellHeight;

            ctx.beginPath();
            ctx.moveTo(0, py);
            ctx.lineTo(this.width, py);
            ctx.stroke();
        }
    }

    getCellFromPosition(clientX, clientY) {
        const rect = this.canvas.getBoundingClientRect();

        return {
            x: Math.floor(
                (clientX - rect.left) / this.cellWidth
            ),
            y: Math.floor(
                (clientY - rect.top) / this.cellHeight
            )
        };
    }
}
