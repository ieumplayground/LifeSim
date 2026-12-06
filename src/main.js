import { Grid } from "./grid.js";
import { Simulation } from "./simulation.js";
import { Renderer } from "./renderer.js";

const canvas = document.getElementById("grid");

const grid = new Grid(80, 50);
const simulation = new Simulation(grid);
const renderer = new Renderer(canvas, grid);

const startBtn = document.getElementById("startBtn");
const stepBtn = document.getElementById("stepBtn");
const clearBtn = document.getElementById("clearBtn");
const randomBtn = document.getElementById("randomBtn");

const generationDisplay = document.getElementById("generation");
const aliveDisplay = document.getElementById("alive");
const statusDisplay = document.getElementById("status");

const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");

let running = false;
let interval = null;

function updateUI() {
    generationDisplay.textContent = simulation.generation;
    aliveDisplay.textContent = grid.countAlive();
    statusDisplay.textContent = running ? "RUNNING" : "PAUSED";
}

function draw() {
    renderer.draw();
    updateUI();
}

function pause() {
    running = false;

    if (interval) {
        clearInterval(interval);
        interval = null;
    }

    startBtn.textContent = "▶ Start";
    updateUI();
}

function start() {
    if (running) {
        pause();
        return;
    }

    running = true;
    startBtn.textContent = "Ⅱ Pause";

    const fps = Number(speedInput.value);

    interval = setInterval(() => {
        simulation.step();
        draw();
    }, 1000 / fps);

    updateUI();
}

function updateSpeed() {
    speedValue.textContent = `${speedInput.value} FPS`;

    if (running) {
        pause();
        start();
    }
}

startBtn.addEventListener("click", start);

stepBtn.addEventListener("click", () => {
    if (running) return;

    simulation.step();
    draw();
});

clearBtn.addEventListener("click", () => {
    pause();
    simulation.reset();
    draw();
});

randomBtn.addEventListener("click", () => {
    pause();
    simulation.reset();
    grid.randomize();
    draw();
});

speedInput.addEventListener("input", updateSpeed);

canvas.addEventListener("click", event => {
    if (running) return;

    const { x, y } = renderer.getCellFromPosition(
        event.clientX,
        event.clientY
    );

    grid.toggle(x, y);
    draw();
});

draw();
updateSpeed();
