//the grid
let columnSize, rowSize, column1, column2, column3, column4, column5, column6, column7, column8, row1, row2, row3, row4, row5, row6, row7, row8;

//design1
let x1 = 100;
let y1 = 100;
let x1Dir = 1;
let y1Dir = 1;

//design2
let x2 = 300;
let y2 = 200;
let x2Dir = 1;
let y2Dir = -1;

//design3
let x3 = 500;
let y3 = 300;
let x3Dir = -1;
let y3Dir = 1;

//angles
let angle1 = 0;
let angle2 = 0;
let angle3 = 0;

//invert colors
let isInverted = false;


function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

angleMode(DEGREES);


columnSize = width/9;
rowSize = height/8;

//column coordinates
column1 = columnSize;
column2 = columnSize*2;
column3 = columnSize*3;
column4 = columnSize*4;
column5 = columnSize*5;
column6 = columnSize*6;
column7 = columnSize*7;
column8 = columnSize*8;

//row coordinates
row1 = rowSize;
row2 = rowSize*2;
row3 = rowSize*3;
row4 = rowSize*4;
row5 = rowSize*5;
row6 = rowSize*6;
row7 = rowSize*7;
row8 = rowSize*8;


}

function draw() {
  
background(45,48,71,10);



//bg
noStroke();
fill(88, 139, 139, 200);
rect(column4,row3,column8,row7);
fill(200,85,61,200);
triangle(0,0,0,height,width,height);

grid();


//move design 1
x1 = x1 + x1Dir;
y1 = y1 + y1Dir;

if (x1 < 0 || x1> width){
  x1Dir = x1Dir * -1;
}
if(y1 < 0 || y1 > height){
  y1Dir = y1Dir * -1;
}

angle1 += 1;
push();
translate(x1,y1);
rotate(angle1);
scale(0.5);
design();
pop();

// Move design 2
  x2 = x2 + x2Dir;
  y2 = y2 + y2Dir;

  if (x2 < 0 || x2 > width) {
    x2Dir = x2Dir * -1;
  }
  if (y2 < 0 || y2 > height) {
    y2Dir = y2Dir * -1;
  }

angle2 +=2;
push();
translate(x2,y2);
rotate(angle2);
scale(0.5);
design();
pop();

  // Move design 3
  x3 = x3 + x3Dir;
  y3 = y3 + y3Dir;

  if (x3 < 0 || x3 > width) {
    x3Dir = x3Dir * -1;
  }
  if (y3 < 0 || y3 > height) {
    y3Dir = y3Dir * -1;
  }

angle3 += 0.5;
push();
translate(x3,y3);
rotate(angle3);
scale(0.3);
design();
pop();

if (isInverted) {
  filter(INVERT); 
}

}





function grid(){
  stroke(255,213,194,15);
  //columns
  line(column1,0,column1,height);
  line(column2,0,column2,height);
  line(column3,0,column3,height);
  line(column4,0,column4,height);
  line(column5,0,column5,height);
  line(column6,0,column6,height);
  line(column7,0,column7,height);
  line(column8,0,column8,height);
  //rows
  line(0,row1,width,row1);
  line(0,row2,width,row2);
  line(0,row3,width,row3);
  line(0,row4,width,row4);
  line(0,row5,width,row5);
  line(0,row6,width,row6);
  line(0,row7,width,row7);
  line(0,row8,width,row8);
}

function design(){
  noStroke();
fill(255,255,255,300);
circle(0,0,300);
fill(242,143,59,200);
circle(50,50,200);
fill(255,213,194);
circle(100,-80,50);
fill(147,183,190,200);
rect(-40,60,10,200);
rect(-60,120,10,200);
rect(-50,-60,10,200);
}

function keyPressed(){
  if (key === ' '){
    isInverted = !isInverted;
  }
}


  