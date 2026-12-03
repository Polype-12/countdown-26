import { createEngine } from "countdown-engine"
import { createSpringSettings, Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer

const amande1 = new Image()
amande1.src = new URL("./SVG/Amande_1.svg", import.meta.url).href

const amande2 = new Image()
amande2.src = new URL("./SVG/Amande_2.svg", import.meta.url).href

const amande3 = new Image()
amande3.src = new URL("./SVG/Amande_3.svg", import.meta.url).href

const amande4 = new Image()
amande4.src = new URL("./SVG/Amande_4.svg", import.meta.url).href

const carre1 = new Image()
carre1.src = new URL("./SVG/Carre_1.svg", import.meta.url).href

const carre2 = new Image()
carre2.src = new URL("./SVG/Carre_2.svg", import.meta.url).href

const carre3 = new Image()
carre3.src = new URL("./SVG/Carre_3.svg", import.meta.url).href

const carre4 = new Image()
carre4.src = new URL("./SVG/Carre_4.svg", import.meta.url).href

const plate = new Image()
plate.src = new URL("./SVG/Plate.svg", import.meta.url).href

//setup grille 
const afficherGrille = true
const lignes = 6
const colonnes = 10
const tailleCase = 150

// bicuits activables
const biscuits = [
  { ligne: 1, colonne: 2, image: amande1, imageActive: amande2 },
  { ligne: 1, colonne: 3, image: carre1 },
]

run(update)

function update() {
  const x = canvas.width / 2
  const y = canvas.height / 2
  placerSVG(plate, x, y, 1.5)
  //////
  const grilleX = x - 780
  const grilleY = y - 450

  if (afficherGrille) {
    ctx.strokeStyle = "#777"
    ctx.lineWidth = 1

    for (let ligne = 0; ligne < lignes; ligne++) {
      for (let colonne = 0; colonne < colonnes; colonne++) {
        ctx.strokeRect(
          grilleX + colonne * tailleCase,
          grilleY + ligne * tailleCase,
          tailleCase,
          tailleCase
        )
      }
    }
  }
  ///////
}

// foncion pur placer les svg avec paramêttres
function placerSVG(image, x, y, scale) {
  const largeur = image.naturalWidth * scale
  const hauteur = image.naturalHeight * scale
  ctx.drawImage(image, x - largeur / 2, y - hauteur / 2, largeur, hauteur)
}
