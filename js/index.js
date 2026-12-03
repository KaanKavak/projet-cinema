import { rechercherFilm } from "./api.js";

const emplacementFilms = document.getElementById("emplacementFilms");
const films = ["Inception", "Interstellar", "Avatar"];

async function afficherFilm() {

    for (let i = 0; i < films.length; i++) {

        const resultat = await rechercherFilm(films[i]); // Récupère les résultats de l'API pour ce film.
        const film = resultat.Search[0]; // Récupère le premier film trouvé.

        const carteFilm = document.createElement("div");
        const imageFilms = document.createElement("img");
        const titreFilm = document.createElement("h3");

        imageFilms.src = film.Poster;
        titreFilm.textContent = film.Title;

        carteFilm.appendChild(imageFilms);
        carteFilm.appendChild(titreFilm);
        emplacementFilms.appendChild(carteFilm);

        const lienFilm = document.createElement("a")
        lienFilm.href = `movie.html?id=${film.imdbID}`
        lienFilm.textContent= "Cliquer pour plus d'information"
        carteFilm.appendChild(lienFilm)
    }

}

    const monBouton = document.getElementById("chargerPlus")

async function chargerFilms2024(){
        const films2024 = ["Deadpool & Wolverine", "The Count of Monte Cristo", "Dune: Part Two"]
    for (let i = 0; i <films2024.length; i++){
        console.log(films2024[i]);
        const resultat = await rechercherFilm(films2024[i], 2024)
        const film = resultat.Search[0]

        const carteFilm = document.createElement("div");
        const imageFilms = document.createElement("img");
        const titreFilm = document.createElement("h3");

        imageFilms.src = film.Poster;
        titreFilm.textContent = film.Title;

        carteFilm.appendChild(imageFilms);
        carteFilm.appendChild(titreFilm);
        emplacementFilms.appendChild(carteFilm);

        const lienFilm = document.createElement("a")
        lienFilm.href = `movie.html?id=${film.imdbID}`
        lienFilm.textContent= "Cliquer pour plus d'information"
        carteFilm.appendChild(lienFilm)
    }




}
monBouton.addEventListener("click", function (){
    chargerFilms2024();

})

afficherFilm();



