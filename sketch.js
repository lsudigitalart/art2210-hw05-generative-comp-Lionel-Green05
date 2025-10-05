 let translateX = 35;
let translateY = 10;
let scaleFactorX = 1.5;
let scaleFactorY = 1.5; 
let blockScaleX = 2;
let blockScaleY = 5;


 function setup() {
 createCanvas(600, 600);
 background(255);
 }



 function draw() {

  let blockColorR = random(255);
  let blockColorG = random(255);
  let blockColorB = random(255);

 translate(translateX, translateY);
 rotate (random(0.1, 0.2));
 fill(blockColorR, blockColorG, blockColorB, 50);
 stroke(random(255), random(255), random(255));
 circle(50, 50, blockScaleX*scaleFactorX);

 if (frameCount % 1 == 0) {
    translateX += 20;
    if (translateX > width-55) {
      translateX = 35;
      translateY += 15;
    }

  if (frameCount % 1 == 0) {
    scaleFactorX += random(0.3, 1);
    scaleFactorY += random(0.3, 1);}
    
    
    if (scaleFactorX >= 6) {
      scaleFactorX = 1.5;
      scaleFactorY = 1.5;
      blockScaleX = 2;
      blockScaleY = 5;
  }
 }

  if (translateY > height-55) {
    noLoop();
}

 }