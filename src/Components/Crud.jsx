export function getPokes(setData) {
  fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
    .then((response) => response.json())
    .then((pokemonData) => setData(pokemonData.results));
}

export function getPokemon(id, setData) {
  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then((res) => res.json())
    .then((pokemonData) => setData(pokemonData));
}
