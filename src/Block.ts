export const WIDTH = 800;
export const HEIGHT = 600;
export const BLOCK_SIZE = 50;

export class Block {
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

export class Circle extends Block {
    render(ctx: CanvasRenderingContext2D): void {
        const radius = BLOCK_SIZE / 2;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x + radius, this.y + radius, radius, 0, Math.PI * 2);
        ctx.fill();
    }
}