export async function rechercherFilm(nomFilm,dateFilm){
    try {
        const reponse = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(nomFilm)}&y=${dateFilm}&apikey=7c51cdfc`)
        const data = await reponse.json()
        console.log(data);
        return data

    }catch (error){
        console.log("Erreur :", error)
    }


}

