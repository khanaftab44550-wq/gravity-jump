const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game variables
let isJumping = false;
let gravity = 0.6;
let jumpPower = 10;
let playerY = canvas.height - 50;
let playerHeight = 50;
let playerWidth = 30;
let playerX = 50;
let velocity = 0;
let gameRunning = true;

// Player properties
const player = {
    x: playerX,
    y: playerY,
    width: playerWidth,
    height: playerHeight,
    color: 'skyblue'
};

// Function to handle jumping
function jump() {
    if (!isJumping) {
        isJumping = true;
        velocity = -jumpPower;
    }
}

// Game update function
function updateGame() {
    if (gameRunning) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Gravity
        if (player.y < canvas.height - playerHeight) {
            velocity += gravity;
        } else {
            isJumping = false;
            velocity = 0;
            player.y = canvas.height - playerHeight;
        }

        player.y += velocity;

        // Draw player
        ctx.fillStyle = player.color;
        ctx.fillRect(player.x, player.y, player.width, player.height);

        requestAnimationFrame(updateGame);
    }
}

// Event listener for touch/click to jump
canvas.addEventListener("click", jump);
canvas.addEventListener("touchstart", jump);

// Start the game
updateGame();
