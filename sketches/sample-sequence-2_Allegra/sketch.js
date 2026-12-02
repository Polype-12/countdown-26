import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer

//dessin du buisson
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const radius_1 = 500;
const radius_2 = 400;
const radius_3 = 40;

function dessinerBuisson() {
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius_1, 0, 2 * Math.PI, false);
  ctx.arc(centerX - 300, centerY, radius_2, 0, 2 * Math.PI, false);
  ctx.arc(centerX + 400, centerY, radius_2, 0, 2 * Math.PI, false);
  ctx.arc(centerX + 200, centerY + 200, radius_1, 0, 2 * Math.PI, false);
  ctx.arc(centerX - 250, centerY + 300, radius_2, 0, 2 * Math.PI, false);
  ctx.arc(centerX - 500, centerY + 150, radius_2, 0, 2 * Math.PI, false);

  ctx.fillStyle = 'green';
  ctx.fill();
}
const couleur_fruit = ['#d52222', '#efc82d', '#3acd26']

//class fruits
class fruit {
  constructor(color, x, y) {
    this.color = color;
    this.x = x;
    this.y = y;
    this.activator = false;
  }
  draw() {
    ctx.beginPath()
    ctx.arc(this.x, this.y, radius_3, 0, 2 * Math.PI, false);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.beginPath()
    ctx.strokeStyle = '#543905'
    ctx.lineWidth = 10
    ctx.moveTo(this.x, this.y - 10)
    ctx.lineTo(this.x - 20, this.y - 20)
    ctx.moveTo(this.x - 5, this.y - 10)
    ctx.lineTo(this.x + 20, this.y - 20)
    ctx.stroke()
  }
}
// coordonée x et y pour les 2
const positionsFixes = [
  [-210, -192],
  [-161, -259],
  [24, -327],
  [113, -312],
  [225, -194],
  [207, -114],
  [73, 47],
  [12, 106],
  [-181, 248],
  [-91, 285],
  [98, 227],
  [184, 267],
];

const couleursFixes = positionsFixes.map(() => {
  const index = Math.floor(Math.random() * couleur_fruit.length);
  return couleur_fruit[index];
});

// affichage des fruits fixes
function dessinerFruitsFixes() {
  for (const [i, [x, y]] of positionsFixes.entries()) {
    ctx.beginPath();
    ctx.arc(centerX + x, centerY + y, radius_3, 0, 2 * Math.PI);
    ctx.fillStyle = couleursFixes[i];
    ctx.fill();
    ctx.beginPath();
    ctx.strokeStyle = '#543905';
    ctx.lineWidth = 10;
    ctx.moveTo(centerX + x, centerY + y - 10);
    ctx.lineTo(centerX + x - 20, centerY + y - 20);
    ctx.moveTo(centerX + x - 5, centerY + y - 10);
    ctx.lineTo(centerX + x + 20, centerY + y - 20);
    ctx.stroke();
  }
}
const fruits_liste = [];

// position qui forment buisson
const buisson = [
  [centerX, centerY, radius_1],
  [centerX - 300, centerY, radius_2],
  [centerX + 400, centerY, radius_2],
  [centerX + 200, centerY + 200, radius_1],
  [centerX - 250, centerY + 300, radius_2],
  [centerX - 500, centerY + 150, radius_2],
];

while (fruits_liste.length < 50) {
  //tire des coordonnée au hasar avec une marge 
  const x = radius_3 + Math.random() * (canvas.width - 2 * radius_3);
  const y = radius_3 + Math.random() * (canvas.height - 2 * radius_3);

  /////////?? détermine si les fruit rentrent dans les buissons 
  const surLeBuisson = buisson.some(([cx, cy, rayon]) => {
    const distance = Math.hypot(x - cx, y - cy);
    return distance <= rayon - radius_3;
  });
  /////////??

  if (surLeBuisson) {
    // choisi couleur 
    const index = Math.floor(Math.random() * couleur_fruit.length);
    const couleur = couleur_fruit[index];
    // appel le constuctor
    const nouveauFruit = new fruit(couleur, x, y);
    // ajoute dans la liste 
    fruits_liste.push(nouveauFruit);
  }
}
////////////////
run((dt) => {
  if (input.isDown()) {
    // crée liste temporaire ou mettre fruit dispo
    const disponibles = fruits_liste.filter((fruit) => !fruit.activator);
    // nombre de fruit qui tombent
    const nombre = 5 + Math.floor(Math.random() * 6);

    for (let i = 0; i < nombre && disponibles.length > 0; i++) {
      const index = Math.floor(Math.random() * disponibles.length);
      disponibles[index].activator = true;
      disponibles.splice(index, 1);
    }
  }
  //////////////
  // redsessinent a chaque frame sinon disparait 
  dessinerBuisson();
  dessinerFruitsFixes();

  for (const unFruit of fruits_liste) {
    if (unFruit.activator) {
      unFruit.y += 1000 * dt;
    }

    if (unFruit.y - radius_3 < canvas.height) {
      unFruit.draw();
    }
  }
});

