const API_KEY = "b9bf467bb475af415277ec39b27b5b1a";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

let currentPage = 1;
let currentQuery = "";

// Cargar películas
async function getMovies(page = 1, query = "") {
  let url = "";

  if (query) {
    url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`;
  } else {
    url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;
  }

  const res = await fetch(url);
  const data = await res.json();

  displayMovies(data.results.slice(0, 12));
}

// Mostrar películas
function displayMovies(movies) {
  const container = document.getElementById("movies");
  container.innerHTML = "";

  movies.forEach(movie => {
    const col = document.createElement("div");
    col.classList.add("col-md-3");

    col.innerHTML = `
      <div class="card h-100 shadow">
        <img src="${IMG_URL + movie.poster_path}" class="card-img-top">
        <div class="card-body">
          <h5 class="card-title">${movie.title}</h5>
          <p class="rating">⭐ ${movie.vote_average}</p>
          <p class="card-text">${movie.overview.substring(0, 100)}...</p>
        </div>
      </div>
    `;

    container.appendChild(col);
  });
}

// Eventos paginación
document.getElementById("next").addEventListener("click", () => {
  currentPage++;
  getMovies(currentPage, currentQuery);
});

document.getElementById("prev").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    getMovies(currentPage, currentQuery);
  }
});

// Buscador dinámico
document.getElementById("search").addEventListener("input", (e) => {
  currentQuery = e.target.value;
  currentPage = 1;
  getMovies(currentPage, currentQuery);
});

// Inicial
getMovies();