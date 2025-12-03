# Fetch API PoC: Consumo de APIs Assíncronas
## Projeto Final: JavaScript na Prática Avançada

Este projeto demonstra a utilização da Fetch API do JavaScript para a comunicação assíncrona com APIs REST, focando nos métodos GET e POST, e implementando as boas práticas modernas (async/await e tratamento de erros).

### Tecnologias
* HTML5
* CSS3
* JavaScript (ES6+)
* **API Consumida:** PokéAPI (método GET)
* **API de Simulação:** JSONPlaceholder (método POST)

### Como Iniciar

Este é um projeto de frontend puro (não requer Node.js no backend), mas exige um servidor local para evitar erros de CORS (Cross-Origin Resource Sharing).

1.  **Pré-requisito:** Instale a extensão **Live Server** no VS Code.
2.  **Estrutura:** Certifique-se de que os arquivos `index.html`, `style.css`, e `script.js` estejam na mesma pasta, junto com a imagem de fundo (`background.jpg`).
3.  **Execução:** Clique com o botão direito no `index.html` e selecione **"Open with Live Server"**.

### Análise e Implementação Técnica

#### 1. Assincronismo com Async/Await
A requisição foi construída usando `async/await` para garantir que o fluxo de código fosse claro e síncrono, mesmo executando operações assíncronas de rede.

#### 2. Tratamento de Erros e Response.ok
Diferente da sintaxe tradicional, a Fetch API só rejeita a Promise em caso de falha de rede. Para capturar erros HTTP (como 404 ou 500), implementamos:
* Um bloco `try...catch` para falhas de rede.
* A verificação `if (!response.ok)` para forçar um erro em status HTTP problemáticos, garantindo uma mensagem clara ao usuário.

#### 3. GET vs POST
* **GET (PokéAPI):** Usado para buscar dados do Pokémon. Requer apenas a URL.
* **POST (JSONPlaceholder):** Usado para **simular a criação** de um novo recurso. Requer a configuração do `method: 'POST'`, o `headers` para indicar o tipo de dado, e o `body: JSON.stringify(dados)` para enviar o objeto JSON.