export async function rechercherFilm(nomFilm,dateFilm,page = 1){
    try {
        const reponse = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(nomFilm)}&y=${dateFilm}&page=${page}&apikey=7c51cdfc`)
        const data = await reponse.json()
        console.log(data);
        return data

    }catch (error){
        console.log("Erreur :", error)
    }


}

export async function rechercherFilmID(idFilm) {
    try {
        const reponse = await fetch(`https://www.omdbapi.com/?i=${idFilm}&apikey=7c51cdfc`)
        const data = await reponse.json()
        return data
    }catch (error){
        console.log("Erreur :", error)
    }
}

