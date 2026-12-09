import { rechercherFilm } from "./api.js";

const emplacementFilms = document.getElementById("emplacementFilms")
const barreRecherche = document.getElementById("recherche")
const monBouton = document.getElementById("chargerPlus")
let page = 1

barreRecherche.addEventListener("input", async function (){
    page = 1
    const rechercheText = barreRecherche.value
    if (rechercheText === ""){
        emplacementFilms.innerHTML=""
    }else {
        const resultat = await rechercherFilm(rechercheText);
        emplacementFilms.innerHTML = "";
        const filmsTrouves = resultat.Search
        if (filmsTrouves === undefined) {
            return
        }
        console.log(resultat);
        for (let i = 0; i < filmsTrouves.length; i++){
            const carteFilm = document.createElement("div");
            const imageFilms = document.createElement("img");
            const titreFilm = document.createElement("h3");

            imageFilms.src = filmsTrouves[i].Poster;
            titreFilm.textContent = filmsTrouves[i].Title;

            carteFilm.appendChild(imageFilms);
            carteFilm.appendChild(titreFilm);
            emplacementFilms.appendChild(carteFilm);

            const lienFilm = document.createElement("a")
            lienFilm.href = `movie.html?id=${filmsTrouves[i].imdbID}`
            lienFilm.textContent= "Cliquer pour plus d'information"
            carteFilm.appendChild(lienFilm)
        }
        }



})

monBouton.addEventListener("click", async function (){
    page = page + 1
    const rechercheText = barreRecherche.value
    const resultat = await rechercherFilm(rechercheText, undefined, page)
    const filmsTrouves = resultat.Search
    if (filmsTrouves === undefined) {
        return
    }

    for (let i = 0; i < filmsTrouves.length; i++){
        const carteFilm = document.createElement("div");
        const imageFilms = document.createElement("img");
        const titreFilm = document.createElement("h3");

        imageFilms.src = filmsTrouves[i].Poster;
        titreFilm.textContent = filmsTrouves[i].Title;

        carteFilm.appendChild(imageFilms);
        carteFilm.appendChild(titreFilm);
        emplacementFilms.appendChild(carteFilm);

        const lienFilm = document.createElement("a")
        lienFilm.href = `movie.html?id=${filmsTrouves[i].imdbID}`
        lienFilm.textContent= "Cliquer pour plus d'information"
        carteFilm.appendChild(lienFilm)

}

})