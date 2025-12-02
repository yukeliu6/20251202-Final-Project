let angle = 0;
let bladeCount = 6;

// Colors: red, yellow, blue, green, purple, black
let baseColors = [
  [255, 60, 60],
  [255, 220, 70],
  [70, 130, 255],
  [70, 220, 140],
  [180, 70, 255],
  [40, 40, 40]
];

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
  rectMode(CENTER);
  noStroke();
}

function draw() {
  background(10, 10, 30, 40);
  translate(width / 2, height * 0.55);

  drawPole();
  drawBlades();
  drawHub();

  angle += 1;
}

function drawPole() {
  push();
  fill(90, 90, 110);
  rect(0, 120, 26, 260);
  pop();
}

function drawBlades() {
  let bladeAngle = 0;
  let baseLength = 170;
  let bladeWidth = 50;

  for (let i = 0; i < bladeCount; i++) {
    push();
    rotate(bladeAngle + angle * 0.5);

    let bladeLength = baseLength + sin(angle * 0.8 + i * 30) * 18;

    // small color movement
    let c = baseColors[i];
    let r = constrain(c[0] + map(sin(angle * 0.04 + i * 10), -1, 1, -40, 40), 0, 255);
    let g = constrain(c[1] + map(sin(angle * 0.05 + i * 8), -1, 1, -40, 40), 0, 255);
    let b = constrain(c[2] + map(sin(angle * 0.03 + i * 6), -1, 1, -40, 40), 0, 255);

    fill(r, g, b, 230);
    rect(bladeLength / 2, 0, bladeLength, bladeWidth, 10);

    pop();
    bladeAngle += 360 / bladeCount;
  }
}

function drawHub() {
  fill(255, 240);
  ellipse(0, 0, 40, 40);
}
