const API_BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';

const bt_pesquisa = document.getElementById("bt-pesquisa");
const name_pokemon = document.getElementById("input-pokemon");
const box_info = document.getElementById("info-box");

bt_pesquisa.onclick = async function(){
    box_info.style.visibility = "visible";

    const pokemonName = name_pokemon.value.trim().toLowerCase();

    if (pokemonName) {
        await pesquisarPokemon(pokemonName);
    } else {
        mensagemErro("Por favor, digite o nome de um Pokémon");
    }
}

async function pesquisarPokemon(namePokemon) {
    mostrarMensagem("Buscando...");

    try {
        const response = await fetch(`${API_BASE_URL}${namePokemon}`);

        if (!response.ok) {
            mensagemErro("Pokémon não encontrado!");
            return;
        }

        const data = await response.json();

        let pokemonTypes = [];
        for (const typeInfo of data.types) {
            pokemonTypes.push(typeInfo.type.name);
        }
        const typesAsString = pokemonTypes.join(', ');

        mostrarMensagem(`
            <h2>${data.name.charAt(0).toUpperCase() + data.name.slice(1)}</h2>
            <img src="${data.sprites.front_default}" alt="Imagem de ${data.name}">
            <p><strong>Tipo:</strong> ${typesAsString}</p>
            <p><strong>Altura:</strong> ${data.height / 10} m</p>
            <p><strong>Peso:</strong> ${data.weight / 10} kg</p>
        `);

    } catch (error) {
        mensagemErro(error.message);
    }
}

function mostrarMensagem(men) {
    box_info.style.backgroundColor = "#45556C";
    box_info.innerHTML = "<p>" + men + "</p>"
}

function mensagemErro(erro) {
    box_info.style.backgroundColor = "#F54927";
    box_info.innerHTML = "<p>" + erro +"</p>"
}