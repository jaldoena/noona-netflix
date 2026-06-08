const API_KEY = "8a03f19e6aade8cd0744a6a580e2f080";
const API_URL = "https://api.themoviedb.org/3/movie/now_playing";
const POSTER_BASE = "https://image.tmdb.org/t/p/w500";
const LANGUAGE = "ko-KR";

const movieGrid = document.getElementById("movieGrid");
const statusMessage = document.getElementById("statusMessage");
const movieCount = document.getElementById("movieCount");
const header = document.querySelector(".header");

async function fetchNowPlaying() {
  const url = `${API_URL}?api_key=${API_KEY}&language=${LANGUAGE}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API 요청 실패 (${response.status})`);
  }

  const data = await response.json();
  return data.results;
}

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const posterWrap = document.createElement("div");
  posterWrap.className = "movie-card__poster-wrap";

  if (movie.poster_path) {
    const img = document.createElement("img");
    img.className = "movie-card__poster";
    img.src = `${POSTER_BASE}${movie.poster_path}`;
    img.alt = movie.title;
    img.loading = "lazy";
    img.onerror = () => {
      img.replaceWith(createPlaceholder(movie.title));
    };
    posterWrap.appendChild(img);
  } else {
    posterWrap.appendChild(createPlaceholder(movie.title));
  }

  const info = document.createElement("div");
  info.className = "movie-card__info";

  const title = document.createElement("h4");
  title.className = "movie-card__title";
  title.textContent = movie.title;

  const rating = document.createElement("div");
  rating.className = "movie-card__rating";
  rating.innerHTML = `
    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
    <span>${movie.vote_average.toFixed(1)}</span>
  `;

  info.appendChild(title);
  info.appendChild(rating);
  card.appendChild(posterWrap);
  card.appendChild(info);

  return card;
}

function createPlaceholder(title) {
  const div = document.createElement("div");
  div.className = "movie-card__poster movie-card__poster--placeholder";
  div.textContent = title;
  return div;
}

function showStatus(message, isError = false) {
  statusMessage.innerHTML = isError
    ? message
    : `<div class="spinner"></div><p>${message}</p>`;
  statusMessage.classList.toggle("movies__status--error", isError);
  statusMessage.classList.remove("movies__status--hidden");
}

function hideStatus() {
  statusMessage.classList.add("movies__status--hidden");
}

function renderMovies(movies) {
  movieGrid.innerHTML = "";
  movieCount.textContent = `${movies.length}편`;

  movies.forEach((movie) => {
    movieGrid.appendChild(createMovieCard(movie));
  });

  hideStatus();
}

async function init() {
  try {
    showStatus("영화를 불러오는 중...");
    const movies = await fetchNowPlaying();
    renderMovies(movies);
  } catch (error) {
    showStatus(
      `영화를 불러오지 못했습니다.<br><small>${error.message}</small>`,
      true
    );
  }
}

window.addEventListener("scroll", () => {
  header.classList.toggle("header--scrolled", window.scrollY > 50);
});

init();
