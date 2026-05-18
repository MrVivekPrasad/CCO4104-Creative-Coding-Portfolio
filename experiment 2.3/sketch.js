let p1 = 50;
let p2 = 50;
let boosts = [];
let finished = false;
let msg = "";

function setup() {
  createCanvas(600, 200);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);

  // two boost zones
  for (let i = 0; i < 2; i++) {
    boosts.push(random(180, 480));
  }
}

function draw() {
  background(255);

  // finish line
  stroke(0);
  line(550, 0, 550, height);

  // trails
  stroke(0, 60);
  line(50, 60, p1, 60);
  line(50, 140, p2, 140);

  // boosts
  stroke(0);
  noFill();
  for (let x of boosts) {
    rect(x, 100, 12, 120);
  }

  // players
  fill(0);
  rect(p1, 60, 20, 20);
  rect(p2, 140, 20, 20);

  // UI text
  fill(0);
  noStroke();
  textSize(12);
  text("A = Player 1   |   L = Player 2", width/2, 20);

  if (finished) {
    textSize(20);
    text(msg, width/2, height/2);
  }
}

function keyPressed() {
  if (finished) return;

  // movement
  if (key === 'A' || key === 'a') {
    p1 += 10;
    checkBoost(1);
    checkPushback(1);
  }
  if (key === 'L' || key === 'l') {
    p2 += 10;
    checkBoost(2);
    checkPushback(2);
  }

  // win check
  if (p1 >= 540) {
    finished = true;
    msg = "Player 1 wins!";
  }
  if (p2 >= 540) {
    finished = true;
    msg = "Player 2 wins!";
  }
}

function checkBoost(player) {
  for (let x of boosts) {
    if (player === 1) {
      if (p1 > x - 10 && p1 < x + 10) {
        p1 += 10; // little speed boost
      }
    } else {
      if (p2 > x - 10 && p2 < x + 10) {
        p2 += 10;
      }
    }
  }
}

function checkPushback(player) {
  // soft pushback (just slows you down a bit)
  for (let x of boosts) {
    // boosts double as obstacles visually
    if (player === 1) {
      if (p1 > x - 6 && p1 < x + 6) {
        p1 -= 3; // tiny pushback
      }
    } else {
      if (p2 > x - 6 && p2 < x + 6) {
        p2 -= 3;
      }
    }
  }
}
