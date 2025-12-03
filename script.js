// Mapeamento de Elementos HTML para interação
const searchButton = document.getElementById('search-button');
const pokemonInput = document.getElementById('pokemon-input');
const pokemonInfoDiv = document.getElementById('pokemon-info');
const postButton = document.getElementById('post-button');
const postStatusDiv = document.getElementById('post-status');

const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';
const JSONPLACEHOLDER_URL = 'https://jsonplaceholder.typicode.com/posts';

/**
 * Função Assíncrona para requisição GET na PokéAPI
 * Demonstra o uso de async/await, Promise e tratamento de erro (try, catch, response.ok).
 * @param {string} pokemonIdentifier - Nome ou ID do Pokémon a ser buscado.
 */
async function fetchPokemonData(pokemonIdentifier) {
    // Limpa e informa o estado de busca no DOM
    pokemonInfoDiv.innerHTML = '<p>Buscando...</p>'; 

    const url = `${POKEAPI_BASE_URL}${pokemonIdentifier.toLowerCase()}`;
    
    try {
        // P1: A Chamada Fetch. Usa 'await' para esperar a resposta HTTP
        const response = await fetch(url); 

        // Erro HTTP: Verifica o status da resposta
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`[404] Pokémon "${pokemonIdentifier}" não encontrado.`);
            }
            // declara o erro para o tipo da falha (500, etc)
            throw new Error(`Erro na API: Status ${response.status}`);
        }

        // P2: Processar a Resposta. Usa await para ler o corpo e converter para objeto JSON
        const data = await response.json();
        
        // Exibir os dados no DOM
        displayPokemonInfo(data);

    } catch (error) {
        // Captura erros de rede ou erros lançados pelo 'throw new Error'
        console.error("Erro ao buscar Pokémon:", error);
        pokemonInfoDiv.innerHTML = `<p class="error">Falha na busca: ${error.message}</p>`;
    }
}

/**
 * Função para exibir os dados do Pokémon no DOM
 * @param {object} pokemonData - Objeto de dados retornado pela PokéAPI.
 */
function displayPokemonInfo(pokemonData) {
    const name = pokemonData.name.toUpperCase();
    const id = pokemonData.id;
    // Mapeia e junta os tipos
    const type = pokemonData.types.map(t => t.type.name.toUpperCase()).join(' / ');
    const imageUrl = pokemonData.sprites.front_default;

    pokemonInfoDiv.innerHTML = `
        <div class="pokemon-card">
            <h3>${name} (ID: ${id})</h3>
            ${imageUrl ? `<img src="${imageUrl}" alt="${name}" style="width: 120px;">` : '<p>Imagem não disponível</p>'}
            <p><strong>Tipo(s):</strong> ${type}</p>
            <p><strong>Altura:</strong> ${pokemonData.height / 10} m</p>
            <p><strong>Peso:</strong> ${pokemonData.weight / 10} kg</p>
        </div>
    `;
}

/**
 * Função de Exemplo para requisição POST
 * Demonstra como enviar dados para um servidor usando JSONPlaceholder.
 */
async function postExample() {
    postStatusDiv.innerHTML = '<p>Enviando dados (POST)...</p>';
    
    const newPostData = {
        title: 'Título de Teste do Fetch',
        body: 'Este é o corpo do post enviado via fetch API com método POST.',
        userId: 99,
    };
    
    try {
        const response = await fetch(JSONPLACEHOLDER_URL, {
            method: 'POST', // Define o método HTTP como POST
            headers: {
                'Content-Type': 'application/json', // Indica ao servidor o formato do corpo
            },
            body: JSON.stringify(newPostData), // Converte o objeto JavaScript para string JSON
        });

        if (!response.ok) {
            throw new Error(`Erro no POST: Status ${response.status}`);
        }
        
        const result = await response.json();
        
        // Em requisições POST bem-sucedidas, o servidor retorna o objeto criado (geralmente com um novo ID)
        postStatusDiv.innerHTML = `<p style="color: green; font-weight: bold;">Sucesso! Novo recurso criado com ID: ${result.id}</p>`;
        console.log("Resultado Completo do POST:", result);
        
    } catch (error) {
        console.error("Erro ao realizar POST:", error);
        postStatusDiv.innerHTML = `<p class="error">Falha no POST: ${error.message}</p>`;
    }
}


// Event Listeners para Conectar HTML e JS
searchButton.addEventListener('click', () => {
    const identifier = pokemonInput.value.trim();
    if (identifier) {
        fetchPokemonData(identifier);
    } else {
        pokemonInfoDiv.innerHTML = '<p class="error">Por favor, digite o nome ou ID.</p>';
    }
});

postButton.addEventListener('click', postExample);


// Inicialização: Busca um Pokémon padrão ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    fetchPokemonData(pokemonInput.value.trim()); 
});






