let Engine = Matter.Engine;
let World = Matter.World;
let Bodies = Matter.Bodies;
let Body = Matter.Body;
let Constraint = Matter.Constraint;

let engine, world;
let ground, carBody, wheelL, wheelR, axleL, axleR;

let speed = 0;
let W = 700;
let H = 400;

function setup() {
  let cnv = createCanvas(W, H);
  cnv.parent("sketch-holder");

  engine = Engine.create({ gravity: { y: 1.5 } });
  world = engine.world;

  buildScene();
}

function buildScene() {
  World.clear(world);
  Engine.clear(engine);

  ground = Bodies.rectangle(W/2, H - 20, W * 2, 40, { isStatic: true });
  World.add(world, ground);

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
  if (keyIsDown(RIGHT_ARROW)) speed = constrain(speed + 0.003, -0.4, 0.4);
  if (keyIsDown(LEFT_ARROW))  speed = constrain(speed - 0.003, -0.4, 0.4);
  if (!keyIsDown(RIGHT_ARROW) && !keyIsDown(LEFT_ARROW)) speed *= 0.95;

  Body.setAngularVelocity(wheelL, speed);
  Body.setAngularVelocity(wheelR, speed);

  Engine.update(engine);

  let cx = carBody.position.x;
  let offsetX = constrain(W/2 - cx, -400, 200);

  background(20, 20, 40);

  push();
  translate(offsetX, 0);

  fill(40, 80, 40);
  rect(ground.position.x, ground.position.y, W * 2, 40);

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
  if (key === 'r' || key === 'R') buildScene();
}
