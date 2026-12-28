
// ========================================
// CINEMATE - COMPLETE JAVASCRIPT
// ========================================


// 1. SELECT HTML ELEMENTS

const movieContainer = document.querySelector("#movie-container");

const searchInput = document.querySelector("#movie-search");

const searchMessage = document.querySelector("#search-message");

const moodButtons = document.querySelectorAll(".mood-card");

const moodMessage = document.querySelector("#mood-message");

const watchlistContainer = document.querySelector("#watchlist-items");


// 2. MOOD GENRE DATA

const moodGenres = {
    "Thriller": ["Thriller", "Mystery"],
    "Sci-Fi": ["Sci-Fi"],
    "Comedy": ["Comedy"],
    "Action": ["Action", "Adventure"]
};


// 3. LOAD WATCHLIST FROM LOCAL STORAGE

let watchlist = JSON.parse(
    localStorage.getItem("cinemate-watchlist") || "[]"
);


// 4. SELECTED MOOD

let selectedMood = "";


// 5. DISPLAY MOVIES

function displayMovies(movieList) {

    movieContainer.innerHTML = "";

    if (movieList.length === 0) {

        movieContainer.innerHTML =
            "<p>No movies found!</p>";

        return;
    }

    movieList.forEach(function(movie) {

        const movieCard = document.createElement("div");

        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
            <div class="movie-poster">
                <span>${movie.title}</span>
            </div>

            <div class="movie-info">

                <h3>${movie.title}</h3>

                <p>${movie.year} • ${movie.genre.join(", ")}</p>

                <p>⭐ ${movie.rating}/10</p>

                <p>${movie.description}</p>

                <button class="save-btn" data-movie="${movie.title}">
                    <span class="btn-icon">+</span>
                    <span class="btn-text">Add to Watchlist</span>
                </button>

            </div>
        `;

        movieContainer.appendChild(movieCard);


        // Watchlist button ko connect karna

        const saveButton = movieCard.querySelector(".save-btn");

        updateButton(saveButton, movie.title);


        saveButton.addEventListener("click", function() {

            toggleWatchlist(movie.title);

            updateButton(saveButton, movie.title);

            displayWatchlist();

        });

    });

}


// 6. UPDATE WATCHLIST BUTTON

function updateButton(button, movieName) {

    if (watchlist.includes(movieName)) {

        button.classList.add("added");

        button.innerHTML = `
            <span class="btn-icon">✓</span>
            <span class="btn-text">Added</span>
        `;

    } else {

        button.classList.remove("added");

        button.innerHTML = `
            <span class="btn-icon">+</span>
            <span class="btn-text">Add to Watchlist</span>
        `;

    }

}


// 7. ADD OR REMOVE MOVIE FROM WATCHLIST

function toggleWatchlist(movieName) {

    if (watchlist.includes(movieName)) {

        watchlist = watchlist.filter(function(movie) {
            return movie !== movieName;
        });

    } else {

        watchlist.push(movieName);

    }

    localStorage.setItem(
        "cinemate-watchlist",
        JSON.stringify(watchlist)
    );

}


// 8. DISPLAY WATCHLIST

function displayWatchlist() {

    watchlistContainer.innerHTML = "";

    if (watchlist.length === 0) {

        watchlistContainer.innerHTML =
            '<p class="empty-message">Your watchlist is empty. Save a movie to see it here.</p>';

        return;
    }

    watchlist.forEach(function(movie) {

        const item = document.createElement("div");

        item.className = "watchlist-item";

        const name = document.createElement("span");

        name.textContent = movie;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {

            toggleWatchlist(movie);

            displayWatchlist();

            displayFilteredMovies();

        });

        item.appendChild(name);

        item.appendChild(removeButton);

        watchlistContainer.appendChild(item);

    });

}


// 9. SEARCH + MOOD FILTERING

function displayFilteredMovies() {

    const searchText = searchInput.value.toLowerCase().trim();

    let filteredMovies = movies.filter(function(movie) {

        const matchesSearch = movie.title
            .toLowerCase()
            .includes(searchText);

        let matchesMood = true;

        if (selectedMood !== "") {

            const genres = moodGenres[selectedMood];

            matchesMood = genres.some(function(genre) {
                return movie.genre.includes(genre);
            });

        }

        return matchesSearch && matchesMood;

    });


    // Search message

    if (filteredMovies.length === 0) {

        searchMessage.textContent = "No movies found!";

    } else {

        searchMessage.textContent =
            filteredMovies.length + " movies found";

    }


    // Mood message

    if (selectedMood !== "") {

        moodMessage.textContent =
            filteredMovies.length +
            " movies found for your " +
            selectedMood +
            " mood.";

    } else {

        moodMessage.textContent = "";

    }


    // Display filtered movies

    displayMovies(filteredMovies);

}


// 10. SEARCH EVENT

searchInput.addEventListener("input", function() {

    displayFilteredMovies();

});


// 11. MOOD BUTTON EVENTS

moodButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedMood = button.dataset.mood;

        moodButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        displayFilteredMovies();

    });

});


// 12. INITIAL WEBSITE DISPLAY

displayFilteredMovies();

displayWatchlist();
