let p1x = 50;
let p2x = 50;
let gameOver = false;
let winnerText = "";

function setup() {
  createCanvas(600, 200);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(255);

  // finish line
  stroke(0);
  line(550, 0, 550, height);

  // players
  fill(0);
  rect(p1x, 60, 20, 20);
  rect(p2x, 140, 20, 20);

  // labels
  textSize(12);
  text("P1: A key", 80, 30);
  text("P2: L key", 80, 170);

  if (gameOver) {
    textSize(20);
    text(winnerText, width/2, height/2);
  }
}

function keyPressed() {
  if (gameOver) return;

  if (key === 'A' || key === 'a') {
    p1x += 10;
  }
  if (key === 'L' || key === 'l') {
    p2x += 10;
  }

  if (p1x >= 540) {
    gameOver = true;
    winnerText = "Player 1 wins!";
  }
  if (p2x >= 540) {
    gameOver = true;
    winnerText = "Player 2 wins!";
  }
}
