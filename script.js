
async function searchMovie() {
  const query = document.getElementById("movie-input").value.trim();
  const moviesContainer = document.getElementById("movies");
  const errorEl = document.getElementById("error");

  moviesContainer.innerHTML = "";
  errorEl.textContent = "";

  if (!query) {
    errorEl.textContent = "Please enter a movie name.";
    return;
  }

  try {
    const apiKey = "466fe4dd"; // Get free key from http://www.omdbapi.com/apikey.aspx
    const url = `https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.Response === "False") {
      errorEl.textContent = data.Error;
      return;
    }

    data.Search.forEach(movie => {
      const card = document.createElement("div");
      card.className = "movie-card";

      card.innerHTML = `
        <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}" />
        <h3>${movie.Title}</h3>
        <p>Year: ${movie.Year}</p>
        <p>Type: ${movie.Type}</p>
      `;

      moviesContainer.appendChild(card);
    });

  } catch (err) {
    errorEl.textContent = "Error fetching movies.";
  }
}
