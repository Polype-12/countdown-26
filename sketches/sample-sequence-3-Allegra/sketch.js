import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer
// run(draw)


const corn = [];

function numero(corn, cherche) {
  const n = corn.indexOf(cherche);
  return n;
}


let couleur = ["#dba40e", "#F4B60B", "#fbca43"];
let couleur_3 = ["#960969", "#8b0857", "#430d81"];


const casesDuDessin = [
  //[2, 1],
  [2, 2],
  [2, 3],
  [2, 3],
  //[2, 4],
  [3, 1],
  [3, 4],
  [4, 3],
  [5, 4],
  [6, 4],
  //[7, 4],
  [7, 3],
  [7, 2],
  //[7, 1],
  [6, 1],

];

// grid setup
const rows = 20;
const cols = 6;
const cellWidth = 50;
const cellHeight = 50;
const angle = 10;

const offsetX = (- cols * cellWidth) / 2;
const offsetY = (- rows * cellHeight) / 2;

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const x = col * cellWidth + offsetX;
    const y = row * cellHeight + offsetY;
    const index = row * cols + col;

    corn[index] = {
      x: x,
      y: y,
      couleur: tirerCouleur(couleur),
      peutChanger: casesDuDessin.some(
        ([ligne, colonne]) => ligne === row && colonne === col
      ),
      activee: false,
    };
  }
}

function tirerCouleur(liste) {
  const index = Math.floor(Math.random() * liste.length);
  return liste[index];
}

// draws every frame
function draw() {

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  for (const caseActuelle of corn) {

    // input
    const objectCenterX = centerX + caseActuelle.x + cellWidth / 2;
    const objectCenterY = centerY + caseActuelle.y + cellHeight / 2;

    const distanceToMouse = math.dist(input.getX(), input.getY(), objectCenterX, objectCenterY);
    const sourisDessus = input.hasStarted() && distanceToMouse < 50

    if (sourisDessus && caseActuelle.peutChanger && !caseActuelle.activee) {
      caseActuelle.couleur = tirerCouleur(couleur_3);
      caseActuelle.activee = true;
    }

    // drawing
    ctx.beginPath();
    ctx.roundRect(centerX + caseActuelle.x, centerY + caseActuelle.y, cellWidth, cellHeight, angle);
    ctx.fillStyle = caseActuelle.couleur;
    ctx.fill();
    // const randomColor = Math.floor(Math.random() * couleur.length);

  }

}

run(draw);