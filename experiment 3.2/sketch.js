let Engine = Matter.Engine;
let World = Matter.World;
let Bodies = Matter.Bodies;
let Body = Matter.Body;
let Constraint = Matter.Constraint;

let engine, world;
let ground, ramp, carBody, wheelL, wheelR, axleL, axleR;

let speed = 0;
let W = 700;
let H = 400;

function setup() {
  let cnv = createCanvas(W, H);
  cnv.parent("sketch-holder");

  engine = Engine.create({ gravity: { y: 1.5 } });
  world = engine.world;

  makeScene();
}

function makeScene() {
  World.clear(world);
  Engine.clear(engine);

  ground = Bodies.rectangle(W/2, H - 20, W * 2, 40, { isStatic: true });
  World.add(world, ground);

  ramp = Bodies.rectangle(450, 300, 200, 20, {
    isStatic: true,
    angle: -0.3
  });
  World.add(world, ramp);

  carBody = Bodies.rectangle(200, H - 100, 120, 40);
  wheelL = Bodies.circle(155, H - 80, 22);
  wheelR = Bodies.circle(245, H - 80, 22);

  World.add(world, [carBody, wheelL, wheelR]);

  axleL = Constraint.create({
    bodyA: carBody,
    pointA: { x: -45, y: 15 },
    bodyB: wheelL,
    stiffness: 1,
    length: 0
  });

  axleR = Constraint.create({
    bodyA: carBody,
    pointA: { x: 45, y: 15 },
    bodyB: wheelR,
    stiffness: 1,
    length: 0
  });

  World.add(world, [axleL, axleR]);

  speed = 0;
}

function draw() {
  background(240);

  if (keyIsDown(RIGHT_ARROW)) speed = constrain(speed + 0.003, -0.4, 0.4);
  if (keyIsDown(LEFT_ARROW))  speed = constrain(speed - 0.003, -0.4, 0.4);

  if (keyIsDown(32)) speed = 0.5;

  Body.setAngularVelocity(wheelL, speed);
  Body.setAngularVelocity(wheelR, speed);

  Engine.update(engine);

  let cx = carBody.position.x;
  let offsetX = constrain(W/2 - cx, -400, 200);

  push();
  translate(offsetX, 0);

  rect(ground.position.x, ground.position.y, W * 2, 40);

  push();
  translate(ramp.position.x, ramp.position.y);
  rotate(ramp.angle);
  rect(0, 0, 200, 20);
  pop();

  drawWheel(wheelL);
  drawWheel(wheelR);
  drawCar();

  pop();
}

function drawCar() {
  push();
  translate(carBody.position.x, carBody.position.y);
  rotate(carBody.angle);
  rect(0, 0, 120, 40);
  pop();
}

function drawWheel(w) {
  push();
  translate(w.position.x, w.position.y);
  rotate(w.angle);
  circle(0, 0, 44);
  pop();
}

function keyPressed() {
  if (key === 'r' || key === 'R') makeScene();
}
