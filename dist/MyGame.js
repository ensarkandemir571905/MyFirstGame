// MyGame - Example implementation of Game interface
import { Game, GameFramework } from "./index.js";
// start using objects
class MyGame extends Game {
    constructor() {
        super(...arguments);
        this.x = 0;
        this.y = 0;
        this.x2 = 200;
    this.y2 = 100;
    }
    init() {
    }
    update(deltaTime) {
        console.log("Delta Time" + deltaTime);
         this.x += deltaTime * 100;
    this.y += deltaTime * 100;
        this.x2 += deltaTime * 50;
    this.y2 += deltaTime * 50;
 
    }
    render(ctx) {
        ctx.clearRect(0, 0, 800, 600); // Clear the canvas
        ctx.fillStyle = "red";
        ctx.fillRect(this.x, this.y, 80, 80); // Draw a rectangle at the current position
     
 
    ctx.fillStyle = "orange";
ctx.fillRect(this.x2, this.y2, 30, 30);
    }
}
const game = new MyGame();
const framework = new GameFramework(game, 800, 600, "canvas");
framework.start();
console.log("test");