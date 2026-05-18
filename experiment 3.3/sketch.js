let Engine = Matter.Engine;
let World = Matter.World;
let Bodies = Matter.Bodies;
let Body = Matter.Body;
let Constraint = Matter.Constraint;

let engine, world;
let ground, carBody, wheelL, wheelR, axleL, axleR;
let bumps = [];

let speed = 0;
let gravityOn = true;

let W = 700;
let H = 400;

function setup() {
  let cnv = createCanvas(W, H);
  cnv.parent("sketch-holder");

  engine = Engine.create();
  world = engine.world;

  makeWorld();
}

function makeWorld() {
  World.clear(world);
  bumps = [];

  world.gravity.y = 1.5;

  ground = Bodies.rectangle(W/2, H - 20, W * 3, 40, { isStatic: true });
  World.add(world, ground);

  for (let i = 0; i < 6; i++) {
    let b = Bodies.rectangle(200 + i * 150, H - 40, 60, 20, {
      isStatic: true,
      angle: random(-0.3, 0.3)
    });
    bumps.push(b);
    World.add(world, b);
  }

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
  background(255);

  world.gravity.y = gravityOn ? 1.5 : 0;

  if (keyIsDown(RIGHT_ARROW)) speed = constrain(speed + 0.003, -0.4, 0.4);
  if (keyIsDown(LEFT_ARROW))  speed = constrain(speed - 0.003, -0.4, 0.4);

  Body.setAngularVelocity(wheelL, speed);
  Body.setAngularVelocity(wheelR, speed);

  Engine.update(engine);

  let cx = carBody.position.x;
  let offsetX = constrain(W/2 - cx, -500, 200);

  push();
  translate(offsetX, 0);

  rect(ground.position.x, ground.position.y, W * 3, 40);

  for (let b of bumps) {
    push();
    translate(b.position.x, b.position.y);
    rotate(b.angle);
    rect(0, 0, 60, 20);
    pop();
  }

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
  if (key === 'G') gravityOn = !gravityOn;

  if (key === 'F') {
    Body.setAngle(carBody, 0);
    Body.setAngularVelocity(carBody, 0);
  }

  if (key === 'R') makeWorld();
}
