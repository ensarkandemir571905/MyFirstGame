// MyGame - zwei Blöcke und zwei Kreise, die vom Rand abprallen (Blöcke auch voneinander)
import { Game, GameFramework } from "./index.js";
import { Block, Circle, WIDTH, HEIGHT, BLOCK_SIZE } from "./Block.js";
class MyGame extends Game {
    constructor() {
        super(...arguments);
        this.blocks = [];
    }
    init() {
        this.blocks = [
            new Block(100, 100, 200, 150, "black"),
            new Block(600, 400, -180, -120, "red"),
            new Circle(300, 50, 160, 220, "gold"),
            new Circle(500, 300, -240, 130, "gold"),
        ];
    }
    update(deltaTime) {
        for (const block of this.blocks) {
            block.move(deltaTime);
        }
        this.bounceBlocks(this.blocks[0], this.blocks[1]);
        for (const block of this.blocks) {
            block.bounceOffWalls();
        }
    }
    render(ctx) {
        for (const block of this.blocks) {
            block.render(ctx);
        }
    }
    bounceBlocks(a, b) {
        // Wie tief überlappen sich die Blöcke in X- und Y-Richtung?
        const overlapX = BLOCK_SIZE - Math.abs(a.x - b.x);
        const overlapY = BLOCK_SIZE - Math.abs(a.y - b.y);
        // Kein Überlapp in einer Richtung = keine Berührung
        if (overlapX <= 0 || overlapY <= 0)
            return;
        if (overlapX < overlapY) {
            // Aufprall von der Seite: auseinanderschieben, Geschwindigkeiten tauschen
            const push = (overlapX / 2) * (a.x < b.x ? -1 : 1);
            a.x += push;
            b.x -= push;
            [a.vx, b.vx] = [b.vx, a.vx];
        }
        else {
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
