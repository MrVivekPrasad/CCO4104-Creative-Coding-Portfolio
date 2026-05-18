let bg = 255;
let rot = 0;
let autoMode = false;
let boxSize = 120;

function setup() {
  createCanvas(600, 400);
  rectMode(CENTER);
  textAlign(CENTER);
}

function draw() {
  background(bg);

  // auto mode animation
  if (autoMode) {
    rot += 0.01;
    boxSize = 100 + sin(frameCount * 0.03) * 40;
  }

  // main square
  push();
  translate(width/2, height/2);
  rotate(rot);
  stroke(0);
  noFill();
  rect(0, 0, boxSize, boxSize);
  pop();

  // instructions
  noStroke();
  fill(0);
  text("I = invert  |  R = rotate  |  G = auto", width/2, 350);
}

function keyPressed() {
  let k = key.toUpperCase();

  if (k === 'I') {
    bg = (bg === 255) ? 0 : 255;
  }

  if (k === 'R') {
    rot += 0.2;
  }

  if (k === 'G') {
    autoMode = !autoMode;
  }
}