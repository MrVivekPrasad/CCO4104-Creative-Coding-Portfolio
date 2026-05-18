let p1x = 50;
let p2x = 50;
let started = false;
let gameOver = false;
let msg = "Press SPACE to start";

let obstacles = [];

function setup() {
  createCanvas(600, 200);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);

  // make 3 obstacles
  for (let i = 0; i < 3; i++) {
    obstacles.push(random(180, 480));
  }
}

function draw() {
  background(255);

  // finish line
  stroke(0);
  line(550, 0, 550, height);

  // draw obstacles
  for (let x of obstacles) {
    rect(x, 100, 15, 120);
  }

  // players
  fill(0);
  rect(p1x, 60, 20, 20);
  rect(p2x, 140, 20, 20);

  // messages
  if (!started && !gameOver) {
    textSize(18);
    text(msg, width/2, height/2);
  }

  if (gameOver) {
    textSize(20);
    text(msg, width/2, height/2);
  }
}

function keyPressed() {
  // start game
  if (!started && key === ' ') {
    started = true;
    msg = "";
    return;
  }

  if (!started || gameOver) return;

  // movement
  if (key === 'A' || key === 'a') {
    p1x += 10;
  }
  if (key === 'L' || key === 'l') {
    p2x += 10;
  }

  // SOFT collision (only push back a little)
  for (let x of obstacles) {
    if (p1x + 10 > x - 7 && p1x - 10 < x + 7) {
      p1x -= 5; // small pushback
    }
    if (p2x + 10 > x - 7 && p2x - 10 < x + 7) {
      p2x -= 5; // small pushback
    }
  }

  // win check
  if (p1x >= 540) {
    gameOver = true;
    msg = "Player 1 wins! (refresh to play again)";
  }
  if (p2x >= 540) {
    gameOver = true;
    msg = "Player 2 wins! (refresh to play again)";
  }
}
