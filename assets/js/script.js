const listPokemon = document.querySelector('#listaPokemon');
const btnHeader = document.querySelectorAll('.btn-header');
let URL = 'https://pokeapi.co/api/v2/pokemon/';

for (let i = 1; i <= 151; i++) {
    fetch(URL + i)
        .then(response => response.json())
        .then(data => mostrarPokemon(data))
}

function mostrarPokemon(poke) {

    let tipos = poke.types.map((type) =>
        `<p class="${type.type.name} tipo">${type.type.name}</p>`
    );
    tipos = tipos.join('');

    let id = poke.id < 10 ? '0' + poke.id : poke.id;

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

btnHeader.forEach(btn => btn.addEventListener('click', (event) =>{
    const btnId = event.currentTarget.id;

    listPokemon.innerHTML = '';

    for (let i = 1; i <= 151; i++) {
    fetch(URL + i)
        .then(response => response.json())
        .then(data => {
            if (btnId === 'ver-todos'){
                mostrarPokemon(data);
            } else {
                const tipos = data.types.map(type => type.type.name);
                if (tipos.some(tipo => tipo.includes(btnId))) {
                    mostrarPokemon(data);
                }
            }
    });
}
}));