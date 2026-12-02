import { rechercherFilm } from "./api.js";

const emplacementFilms = document.getElementById("emplacementFilms");
const films = ["Inception", "Interstellar", "Avatar"];

async function afficherFilm() {

    for (let i = 0; i < films.length; i++) {

        const resultat = await rechercherFilm(films[i]);
        const film = resultat.Search[0];

        const carteFilm = document.createElement("div");
        const imageFilms = document.createElement("img");
        const titreFilm = document.createElement("h3");

        imageFilms.src = film.Poster;
        titreFilm.textContent = film.Title;

        carteFilm.appendChild(imageFilms);
        carteFilm.appendChild(titreFilm);
        emplacementFilms.appendChild(carteFilm);
    }
}

afficherFilm();


//imageFilms.src=

