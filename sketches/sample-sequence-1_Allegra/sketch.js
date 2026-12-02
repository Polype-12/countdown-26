import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer
///importe svg
const tete = new Image()
tete.src = new URL("./SVG_hotdog/tete.svg", import.meta.url).href

const queue = new Image()
queue.src = new URL("./SVG_hotdog/queue.svg", import.meta.url).href

const oignonClair = new Image()
oignonClair.src = new URL("./SVG_hotdog/oigon clair.svg", import.meta.url).href

// setup grille
const oignons = []
const lignes = 10
const colonnes = 10
const tailleCase = 50
const decalageMax = 10
const echelleOignon = 1

for (let ligne = 0; ligne < lignes; ligne++) {
	for (let colonne = 0; colonne < colonnes; colonne++) {
		const decalageX = (Math.random() * 2 - 1) * decalageMax
		const decalageY = (Math.random() * 2 - 1) * decalageMax

		oignons.push({
			ligne,
			colonne,
			x: (colonne + 0.5) * tailleCase + decalageX,
			y: (ligne + 0.5) * tailleCase + decalageY
		})
	}
}

run(update)

//dessin pain et saucisse
function update() {
	const x = canvas.width / 2 - 100
	const y = canvas.height / 2 - 40
	//pain
	ctx.fillStyle = "#e9bb4f"
	ctx.beginPath()
	ctx.roundRect(x - 200, y - 300, 700, 800, 200)
	ctx.fill()

	placerSVG(queue, x + 75, y + 580, 1.8)

	///saucisse
	ctx.fillStyle = "#c03547"
	ctx.beginPath()
	ctx.roundRect(x, y - 400, 300, 1000, 300)
	ctx.fill()

	/// ??
	const grilleX = x - 100
	const grilleY = y - 25
	const demiLargeur = oignonClair.naturalWidth * echelleOignon / 2
	const demiHauteur = oignonClair.naturalHeight * echelleOignon / 2

	for (const oignon of oignons) {
		placerSVG(
			oignonClair,
			grilleX + oignon.x - demiLargeur,
			grilleY + oignon.y - demiHauteur,
			echelleOignon
		)
	}
	////

	placerSVG(tete, x - 125, y - 450, 1.7)

}
// foncion pur placer les svg avec paramêttres
function placerSVG(image, x, y, scale) {
	ctx.drawImage(image, x, y, image.naturalWidth * scale, image.naturalHeight * scale)
}
