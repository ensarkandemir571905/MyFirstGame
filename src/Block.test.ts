import { describe, it, expect } from "vitest";
import { Block, WIDTH, BLOCK_SIZE } from "./Block.js";

describe("Block", () => {
    it("bewegt sich pro Sekunde um seine Geschwindigkeit", () => {
        const block = new Block(100, 100, 200, 150, "black");

        block.move(1);

        expect(block.x).toBe(300);
        expect(block.y).toBe(250);
    });

    it("prallt am linken Rand ab", () => {
        const block = new Block(-5, 100, -200, 0, "black");

        block.bounceOffWalls();

        expect(block.x).toBe(0);
        expect(block.vx).toBe(200);
    });

    it("prallt am rechten Rand ab", () => {
        const block = new Block(WIDTH - BLOCK_SIZE + 10, 100, 200, 0, "black");

        block.bounceOffWalls();

        expect(block.x).toBe(WIDTH - BLOCK_SIZE);
        expect(block.vx).toBe(-200);
    });
});