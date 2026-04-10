const listPokemon = document.querySelector('#listaPokemon');
const btnHeader = document.querySelectorAll('.btn-header');
let URL = 'https://pokeapi.co/api/v2/pokemon/';

async function carregarPokemons() {
    listPokemon.innerHTML = '';

    const pokemons = await Promise.all(
        Array.from({ length: 151 }, (_, i) =>
            fetch(URL + (i + 1)).then(res => res.json())
        )
    );

    pokemons.forEach(mostrarPokemon);
}

carregarPokemons();

function mostrarPokemon(poke) {

    let tipos = poke.types.map(type =>
        `<p class="${type.type.name} tipo">${type.type.name}</p>`
    ).join('');

    let id = poke.id.toString().padStart(3, '0');

    const div = document.createElement('div');
    div.classList.add('pokemon');

    div.innerHTML = `
        <p class="pokemon-id-back">#${id}</p>
        <div class="pokemon-img">
            <img src="${poke.sprites.other['official-artwork'].front_default}" alt="${poke.name}">
        </div>
        <div class="pokemon-info">
            <div class="nome-container">
                <p class="pokemon-id">#${id}</p>
                <h2 class="pokemon-nome">${poke.name}</h2>
            </div>
            <div class="pokemon-tipos">
                ${tipos}
            </div>
            <div class="pokemon-stats">
                <p class="stat">${poke.height}m</p>
                <p class="stat">${poke.weight}kg</p>
            </div>
        </div>
    `;

    listPokemon.append(div);
}

btnHeader.forEach(btn => {
    btn.addEventListener('click', async (event) => {

        const btnId = event.currentTarget.id;
        listPokemon.innerHTML = '';

        for (let i = 1; i <= 151; i++) {
            const response = await fetch(URL + i);
            const data = await response.json();

            if (btnId === 'ver-todos') {
                mostrarPokemon(data);
            } else {
                const tipos = data.types.map(type => type.type.name);
                if (tipos.some(tipo => tipo === btnId)) {
                    mostrarPokemon(data);
                }
            }
        }
    });
});
