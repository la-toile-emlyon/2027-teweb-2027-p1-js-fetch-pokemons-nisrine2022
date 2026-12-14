// =====================================================
//  CODE FOURNI : tu n'as pas besoin de le modifier
// =====================================================

// Le tableau qui contiendra les 151 premiers Pokémon.
// Chaque Pokémon est un objet :
// { id: 1, name: 'bulbasaur', image: 'https://…', types: 'grass, poison', attack: 49, ability: 'overgrow', height: 0.7, weight: 6.9 }
let pokemons;

const requetes = [];
for (let i = 1; i <= 151; i++) {
  requetes.push(
    fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => res.json()),
  );
}

Promise.all(requetes).then((resultats) => {
  pokemons = resultats.map((data) => ({
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name).join(", "),
    attack: data.stats[1].base_stat, // puissance d'attaque
    ability: data.abilities[0].ability.name, // nom de la capacité
    height: data.height / 10, // en mètres
    weight: data.weight / 10, // en kilogrammes
  }));

  afficherPokemons(pokemons);
});

// =====================================================
//  À TOI DE JOUER (suis les étapes du README)
// =====================================================


function activerFavoris() {
    const boutons = document.querySelectorAll(".favorite-btn");
    
        boutons.forEach((bouton) => {
        bouton.addEventListener("click", () => {
            bouton.classList.toggle("is-favorite");
        });
    });
}

// const btnTriId = document.getElementById("tri-id");
// const btnTriNom = document.getElementById("tri-nom");
// const btnTriAttaque = document.getElementById("tri-attaque");

// btnTriId.addEventListener("click", () => {
//     pokemons.sort((a, b) => a.id - b.id);
//     afficherPokemons(pokemons);
// });

// btnTriNom.addEventListener("click", () => {
//     pokemons.sort((a, b) => a.name.localeCompare(b.name));
//     afficherPokemons(pokemons);
// });

// btnTriAttaque.addEventListener("click", () => {
//     pokemons.sort((a, b) => b.attack - a.attack);
//     afficherPokemons(pokemons);
// });

// Sélectionner le conteneur qui va accueillir la liste des pokémons
// (stocke-le dans une variable nommée pokedex : c'est le nom utilisé dans le README)

const pokedex = document.getElementById("pokedex");

// Cette fonction est appelée automatiquement quand les Pokémon sont chargés.
function afficherPokemons(pokemons) {
  // ÉTAPE 5 (tri) : on vide le conteneur pour éviter les doublons quand on trie
  pokedex.innerHTML = "";
  // ÉTAPE 1 : regarde dans la console (F12) ce que contient "pokemons"
  console.log(pokemons);

  // ÉTAPE 2 : affiche UNE carte, celle du premier Pokémon (pokemons[0])
  // On veut afficher son id - nom - image - type - attaque : - capacité :
  // Il faut également qu'elle ait un bouton de mise en favoris : <button class="favorite-btn">★</button>
  // -> Regarde bien style.css pour ajouter les classes adéquates

  // ÉTAPE 3 : remplace cette carte unique par une boucle forEach
  // pour afficher une carte par Pokémon

    
    pokemons.forEach((pokemon) => {
        const carte = `
            <li class="card">
                <button class="favorite-btn">★</button>
                <a href="pokemon.html?id=${pokemon.id}">
                    <p>${pokemon.id}</p>
                    <img class="card-image" src="${pokemon.image}" alt="${pokemon.name}">
                    <h2 class="card-title">${pokemon.name}</h2>
                    <p>Type : ${pokemon.types}</p>
                    <p>Attaque : ${pokemon.attack}</p>
                    <p>Capacité : ${pokemon.ability}</p>
                </a>
            </li>
        `;
        pokedex.insertAdjacentHTML("beforeend", carte);
    });

    activerFavoris();

  // ÉTAPE 6 : dans la carte, ajoute un lien <a href="pokemon.html?id=${pokemon.id}">
  // vers la page du Pokémon (voir le README), puis écris pokemon.js


  // ÉTAPE 4 (favoris) : une fois les cartes affichées, appelle activerFavoris() ici

}

// ÉTAPE 4 : clic sur l'étoile
function activerFavoris() {
  // 1. Récupère tous les boutons avec la classe "favorite-btn" en utilisant querySelectorAll pour que le résultat soit un tableau
  // ( -> si getElementByClassname il faut convertir en tableau avec Array.from())
  // 2. Pour chaque bouton, ajoute un addEventListener('click', ...)
  // 3. Dans la fonction, bascule la classe "is-favorite" avec classList.toggle(...)
const boutons = document.querySelectorAll(".favorite-btn");

boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => {
        bouton.classList.toggle("is-favorite");
    });
});


}

// ÉTAPE 5 : tri
// Les 3 boutons existent déjà dans index.html (ids : tri-id, tri-nom, tri-attaque).
// Pour chacun : getElementById + addEventListener('click', ...)
// puis pokemons.sort(...) et afficherPokemons(pokemons)
//   - nom     : (a, b) => a.name.localeCompare(b.name)
//   - attaque : (a, b) => b.attack - a.attack   (les plus forts en premier)
//   - id      : à toi de trouver ! (c'est un nombre, comme l'attaque, mais dans l'ordre croissant)
const btnTriId = document.getElementById("tri-id");
const btnTriNom = document.getElementById("tri-nom");
const btnTriAttaque = document.getElementById("tri-attaque");

btnTriId.addEventListener("click", () => {
    pokemons.sort((a, b) => a.id - b.id);
    afficherPokemons(pokemons);
});
 
btnTriNom.addEventListener("click", () => {
    pokemons.sort((a, b) => a.name.localeCompare(b.name));
    afficherPokemons(pokemons);
});

btnTriAttaque.addEventListener("click", () => {
    pokemons.sort((a, b) => b.attack - a.attack);
    afficherPokemons(pokemons);
});







 
// BONUS
// Voir les favoris 
