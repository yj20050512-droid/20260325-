const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 400;

let score = 0;
let gameOver = false;

// 玩家設定
const player = {
    x: 50,
    y: 200,
    width: 40,
    height: 30,
    speed: 5,
    color: "#ffeb3b"
};

// 物品設定
let items = [];
const itemTypes = [
    { type: 'treasure', color: '#ffd700', points: 10 }, // 寶藏
    { type: 'trash', color: '#333333', points: -20 }   // 垃圾
];

// 監聽鍵盤
const keys = {};
window.addEventListener("keydown", (e) => keys[e.code] = true);
window.addEventListener("keyup", (e) => keys[e.code] = false);

function spawnItem() {
    const type = Math.random() > 0.3 ? itemTypes[0] : itemTypes[1];
    items.push({
        x: canvas.width,
        y: Math.random() * (canvas.height - 20),
        width: 20,
        height: 20,
        ...type
    });
}

function update() {
    if (gameOver) return;

    // 移動玩家
    if (keys["ArrowUp"] && player.y > 0) player.y -= player.speed;
    if (keys["ArrowDown"] && player.y < canvas.height - player.height) player.y += player.speed;

    // 移動物品
    items.forEach((item, index) => {
        item.x -= 3;

        // 碰撞偵測
        if (
            player.x < item.x + item.width &&
            player.x + player.width > item.x &&
            player.y < item.y + item.height &&
            player.y + player.height > item.y
        ) {
            score += item.points;
            items.splice(index, 1);
            document.getElementById("score").innerText = `分數: ${score}`;
        }

        // 移除畫面外的物品
        if (item.x + item.width < 0) items.splice(index, 1);
    });

    if (score < 0) {
        gameOver = true;
        alert("海洋被污染了！遊戲結束。最終分數: " + score);
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 畫玩家 (簡單的魚形狀)
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // 畫物品
    items.forEach(item => {
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(item.x + 10, item.y + 10, 10, 0, Math.PI * 2);
        ctx.fill();
    });
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

function resetGame() {
    score = 0;
    gameOver = false;
    items = [];
    player.y = 200;
    document.getElementById("score").innerText = `分數: ${score}`;
}

// 每 1.5 秒產生一個物品
setInterval(spawnItem, 1500);
gameLoop();