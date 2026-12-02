// MyGame - zwei Blöcke, die voneinander und vom Rand abprallen

import { Game, GameFramework } from "./index.js";

const WIDTH = 800;
const HEIGHT = 600;
const BLOCK_SIZE = 50;

class Block {
    constructor(
        public x: number,
        public y: number,
        public vx: number, // Geschwindigkeit nach rechts (Pixel pro Sekunde)
        public vy: number, // Geschwindigkeit nach unten (Pixel pro Sekunde)
        public color: string,
    ) {}

    move(deltaTime: number): void {
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;
    }

    bounceOffWalls(): void {
        if (this.x < 0) {
            this.x = 0;
            this.vx = Math.abs(this.vx);
        } else if (this.x + BLOCK_SIZE > WIDTH) {
            this.x = WIDTH - BLOCK_SIZE;
            this.vx = -Math.abs(this.vx);
        }

        if (this.y < 0) {
            this.y = 0;
            this.vy = Math.abs(this.vy);
        } else if (this.y + BLOCK_SIZE > HEIGHT) {
            this.y = HEIGHT - BLOCK_SIZE;
            this.vy = -Math.abs(this.vy);
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, BLOCK_SIZE, BLOCK_SIZE);
    }
}

class MyGame extends Game {
    private blocks: Block[] = [];

    init(): void {
        this.blocks = [
            new Block(100, 100, 200, 150, "black"),
            new Block(600, 400, -180, -120, "red"),
        ];
    }

    update(deltaTime: number): void {
        for (const block of this.blocks) {
            block.move(deltaTime);
        }

        this.bounceBlocks(this.blocks[0], this.blocks[1]);

        for (const block of this.blocks) {
            block.bounceOffWalls();
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        for (const block of this.blocks) {
            block.render(ctx);
        }
    }

    private bounceBlocks(a: Block, b: Block): void {
        // Wie tief überlappen sich die Blöcke in X- und Y-Richtung?
        const overlapX = BLOCK_SIZE - Math.abs(a.x - b.x);
        const overlapY = BLOCK_SIZE - Math.abs(a.y - b.y);

        // Kein Überlapp in einer Richtung = keine Berührung
        if (overlapX <= 0 || overlapY <= 0) return;

        if (overlapX < overlapY) {
            // Aufprall von der Seite: auseinanderschieben, Geschwindigkeiten tauschen
            const push = (overlapX / 2) * (a.x < b.x ? -1 : 1);
            a.x += push;
            b.x -= push;
            [a.vx, b.vx] = [b.vx, a.vx];
        } else {
            // Aufprall von oben/unten
            const push = (overlapY / 2) * (a.y < b.y ? -1 : 1);
            a.y += push;
            b.y -= push;
            [a.vy, b.vy] = [b.vy, a.vy];
        }
    }
}

const game = new MyGame();
const framework = new GameFramework(game, WIDTH, HEIGHT, "canvas");
framework.start();