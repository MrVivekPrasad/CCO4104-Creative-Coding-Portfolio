let bg = 255;
let rot = 0;
let slider;

function setup() {
  createCanvas(600, 400);
  rectMode(CENTER);
  slider = createSlider(50, 200, 100);
  slider.position(20, 20);
}

function draw() {
  background(bg);

  let s = slider.value();

  push();
  translate(width/2, height/2);
  rotate(rot);
  stroke(0);
  noFill();
  rect(0, 0, s, s);
  pop();

  fill(0);
  noStroke();
  text("rotate", 300, 350);
  text("invert", 100, 350);
}

function mousePressed() {
  if (mouseY > 330 && mouseY < 370) {
    if (mouseX > 260 && mouseX < 340) rot += 0.2;
    if (mouseX > 60 && mouseX < 140) bg = bg == 255 ? 0 : 255;
  }
}
