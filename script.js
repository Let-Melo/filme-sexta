// Variáveis globais
const apiKey = '3a91b392'; // Substitua pela sua chave!
const baseUrl = 'https://www.omdbapi.com/';
let favorites = []; // array para favoritos

/*const para valores que não mudam, let para os que mudam.
Tipos: string, number, boolean, array.
Operadores: =, +, ===.*/

async function fetchMovies(query) {
  const url = `${baseUrl}?s=${encodeURIComponent(query)}&apikey=${apiKey}`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);
    const data = await response.json();
    if (data.Response === 'False') {
      throw new Error(data.Error || 'Nenhum filme encontrado.');
    }
    return data.Search; // array de resultados
  } catch (error) {
    console.error('Falha na busca:', error);
    alert(error.message);
    return [];
  }
}

/*async/await para lidar com operações assíncronas,
try/catch para tratamento de erros.

Aqui aparecerão if/else, throw, try/catch. Depois, funções
para exibir e favoritar.*/

function displayMovies(movies) {
  const movieList = document.getElementById('movie-list');
  movieList.innerHTML = ''; // limpa resultados anteriores

  if (!movies || movies.length === 0) {
    movieList.innerHTML = '<li>Nenhum filme encontrado.</li>';
    return;
  }

  movies.forEach(movie => {
    // criando elementos com createElement
    const li = document.createElement('li');
    const article = document.createElement('article');

    const img = document.createElement('img');
    img.src = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=Sem+Poster';
    img.alt = `Pôster do filme ${movie.Title}`;

    const title = document.createElement('h3');
    title.textContent = movie.Title;

    const year = document.createElement('p');
    year.textContent = `Ano: ${movie.Year}`;

    const favBtn = document.createElement('button');
    favBtn.textContent = 'Favoritar';
    favBtn.dataset.imdbID = movie.imdbID; // guardando o ID no dataset

    // verifica se já é favorito e muda o estilo
    if (favorites.some(fav => fav.imdbID === movie.imdbID)) {
      favBtn.textContent = 'Remover';
      favBtn.classList.add('favorited');
    }

    // evento de clique (próximo tópico)
    favBtn.addEventListener('click', toggleFavorite);

    // montar hierarquia
    article.appendChild(img);
    article.appendChild(title);
    article.appendChild(year);
    article.appendChild(favBtn);
    li.appendChild(article);
    movieList.appendChild(li);
  });
}

/*displayMovies recebe um array de filmes e cria os
elementos HTML dinamicamente.
Usa createElement para criar elementos, textContent para
definir texto, dataset para armazenar dados personalizados,
e appendChild para montar a hierarquia.*/  

// Evento de submit do formulário
document.getElementById('search-form').addEventListener('submit', async (event) => {
  event.preventDefault(); // evita recarregar a página
  const input = document.getElementById('search-input');
  const query = input.value.trim();
  if (query) {
    const movies = await fetchMovies(query);
    displayMovies(movies);
  }
});

// Função chamada pelo clique no botão favoritar
function toggleFavorite(event) {
  const button = event.target;
  const imdbID = button.dataset.imdbID;
  const movieCard = button.closest('article');
  const title = movieCard.querySelector('h3').textContent;
  const poster = movieCard.querySelector('img').src;
  const year = movieCard.querySelector('p').textContent.replace('Ano: ', '');

  const movieObj = { imdbID, title, poster, year };

  // Lógica de favorito usando findIndex e condicional
  const index = favorites.findIndex(fav => fav.imdbID === imdbID);
  if (index === -1) {
    favorites.push(movieObj);
    button.textContent = 'Remover';
    button.classList.add('favorited');
  } else {
    favorites.splice(index, 1);
    button.textContent = 'Favoritar';
    button.classList.remove('favorited');
  }

  saveFavorites(); // persistência (próximo tópico)
}

/*toggleFavorite é chamada quando o usuário clica no botão de favoritar.
Usa dataset para obter o imdbID, closest para encontrar o card do filme,
querySelector para pegar título, poster e ano, e findIndex para verificar
se já é favorito. Dependendo disso, adiciona ou remove dos favoritos e
atualiza o botão.*/

//Armazenamento local com localStorage
function saveFavorites() {
  localStorage.setItem('movieFavorites', JSON.stringify(favorites));
}

function loadFavorites() {
  const stored = localStorage.getItem('movieFavorites');
  if (stored) {
    favorites = JSON.parse(stored);
  }
}

/*saveFavorites converte o array de favoritos em
string JSON e salva no localStorage.
loadFavorites recupera a string, converte de volta
para array e armazena na variável global.*/  

document.addEventListener('DOMContentLoaded', () => {
  loadFavorites();
  // Pode-se já carregar uma busca inicial?
});

/*Modo Escuro*/

const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});