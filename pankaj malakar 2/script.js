const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");

const scale = 20;
const rows = canvas.height / scale;
const columns = canvas.width / scale;

let snake;
let fruit;
let score = 0;

(function setup() {
    snake = new Snake();
    fruit = new Fruit();
    window.setInterval(gameLoop, 100);
})();

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    snake.move();
    snake.draw();
    fruit.draw();

    if (snake.eat(fruit)) {
        score += 10;
        scoreElement.innerText = score;
        fruit.randomize();
    }

    if (snake.checkCollision()) {
        resetGame();
    }
}

function resetGame() {
    score = 0;
    scoreElement.innerText = score;
    snake = new Snake();
    fruit.randomize();
}

document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp") {
        snake.changeDirection("Up");
    } else if (e.key === "ArrowDown") {
        snake.changeDirection("Down");
    } else if (e.key === "ArrowLeft") {
        snake.changeDirection("Left");
    } else if (e.key === "ArrowRight") {
        snake.changeDirection("Right");
    }
});

function Snake() {
    this.snakeArray = [{ x: 5, y: 5 }];
    this.direction = "Right";
    
    this.changeDirection = function(newDirection) {
        if (this.direction === "Up" && newDirection !== "Down") {
            this.direction = newDirection;
        } else if (this.direction === "Down" && newDirection !== "Up") {
            this.direction = newDirection;
        } else if (this.direction === "Left" && newDirection !== "Right") {
            this.direction = newDirection;
        } else if (this.direction === "Right" && newDirection !== "Left") {
            this.direction = newDirection;
        }
    };

    this.move = function() {
        let head = { ...this.snakeArray[0] };

        if (this.direction === "Up") {
            head.y -= 1;
        } else if (this.direction === "Down") {
            head.y += 1;
        } else if (this.direction === "Left") {
            head.x -= 1;
        } else if (this.direction === "Right") {
            head.x += 1;
        }

        this.snakeArray.unshift(head);

        if (!this.eat(fruit)) {
            this.snakeArray.pop();
        }
    };

    this.eat = function(fruit) {
        if (this.snakeArray[0].x === fruit.x && this.snakeArray[0].y === fruit.y) {
            return true;
        }
        return false;
    };

    this.checkCollision = function() {
        const head = this.snakeArray[0];

        if (head.x < 0 || head.x >= columns || head.y < 0 || head.y >= rows) {
            return true;
        }

        for (let i = 1; i < this.snakeArray.length; i++) {
            if (head.x === this.snakeArray[i].x && head.y === this.snakeArray[i].y) {
                return true;
            }
        }

        return false;
    };

    this.draw = function() {
        this.snakeArray.forEach((segment, index) => {
            ctx.fillStyle = index === 0 ? "green" : "white";
            ctx.fillRect(segment.x * scale, segment.y * scale, scale, scale);
        });
    };
}

function Fruit() {
    this.x = 0;
    this.y = 0;
    
    this.randomize = function() {
        this.x = Math.floor(Math.random() * columns);
        this.y = Math.floor(Math.random() * rows);
    };

    this.draw = function() {
        ctx.fillStyle = "red";
        ctx.fillRect(this.x * scale, this.y * scale, scale, scale);
    };
}
