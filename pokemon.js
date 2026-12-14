// =====================================================
//  CODE FOURNI : tu n'as pas besoin de le modifier
// =====================================================

// On lit l'id dans l'adresse de la page (ex : pokemon.html?id=25)
const params = new URLSearchParams(document.location.search);
const id = params.get('id');

// L'objet qui décrira le Pokémon :
// { id: 25, name: 'pikachu', image: 'https://…', types: 'electric', attack: 55, ability: 'static', height: 0.4, weight: 6 }



function afficherPokemon(pokemon) {
    // 1. Regarde dans la console (F12) ce que contient "pokemon"
    console.log(pokemon);

    // 2. Récupère le conteneur
    const container = document.getElementById("pokemon-detail");

    // 3. Écris le HTML du Pokémon dans une variable (interpolation avec ${...}) :
    //    - un <h1> avec le nom
    //    - une <img> avec la classe "detail-image"
    //    - son numéro, ses types, son attaque, sa capacité, sa taille (m) et son poids (kg) dans des <p>
    //    Astuce : mets l'image et les <p> dans <div class="detail"> et <div class="detail-info">
    //    (voir le README pour le schéma)
const html = `
        <h1>${pokemon.name}</h1>  
        <div class="detail">
            <img class="detail-image" src="${pokemon.image}" alt="${pokemon.name}">
            <div class="detail-info">
                <p><strong>Numéro :</strong> #${pokemon.id}</p>
                <p><strong>Types :</strong> ${pokemon.types}</p>
                <p><strong>Attaque :</strong> ${pokemon.attack}</p>
                <p><strong>Capacité :</strong> ${pokemon.ability}</p>
                <p><strong>Taille :</strong> ${pokemon.height} m</p>
                <p><strong>Poids :</strong> ${pokemon.weight} kg</p>
            </div>
        </div>
    `;
    // 4. Ajoute ce HTML dans le conteneur avec insertAdjacentHTML

    container.insertAdjacentHTML("beforeend", html);
}
