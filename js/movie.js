import {rechercherFilmID} from "./api.js";

const titreFilm = document.getElementById("titreFilm")
const imageFilm = document.getElementById("imageFilm")
const resumeFilm = document.getElementById("resumeFilm")
const genreFilm = document.getElementById("genreFilm")
const acteursFilm = document.getElementById("acteursFilm")

const rechercheURL = window.location.search;
const parametresURL = new URLSearchParams(rechercheURL);
const idFilm = parametresURL.get("id");
const resultat = await rechercherFilmID(idFilm)

titreFilm.textContent = resultat.Title
imageFilm.src = resultat.Poster
resumeFilm.textContent = resultat.Plot
genreFilm.textContent = resultat.Genre
acteursFilm.textContent = resultat.Actors

