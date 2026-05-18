// basic control panel
let bg = 255;
let sizeBox = 100;

function setup() {
  createCanvas(600, 400);
  rectMode(CENTER);
  textAlign(CENTER);
}

function draw() {
  background(bg);

  // main square
  stroke(0);
  noFill();
  rect(width/2, height/2, sizeBox, sizeBox);

  // buttons
  noStroke();
  fill(0);
  text("invert", 100, 350);
  text("bigger", 200, 350);
}

function mousePressed() {
  // invert button
  if (mouseX > 60 && mouseX < 140 && mouseY > 330 && mouseY < 370) {
    bg = bg == 255 ? 0 : 255;
  }

  // bigger button
  if (mouseX > 160 && mouseX < 240 && mouseY > 330 && mouseY < 370) {
    sizeBox += 10;
  }
}
