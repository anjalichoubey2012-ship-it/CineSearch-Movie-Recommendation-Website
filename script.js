const movies = [
    {
        title: "Avatar",
        genre: "Sci-Fi",
        rating: 8.5,
        image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
    },


    {
        title: "Frozen",
        genre: "Animation",
        rating: 7.4,
        image: "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg"
    },


    {
        title: "The Batman",
        genre: "Action",
        rating: 8.2,
        image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
    },


    {
        title: "Interstellar",
        genre: "Sci-Fi",
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },


    {
        title: "Toy Story",
        genre: "Animation",
        rating: 8.3,
        image: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg"
    },


    {
        title: "Avengers: Endgame",
        genre: "Action",
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },


    {
        title: "The Lion King",
        genre: "Animation",
        rating: 8.5,
        image: "https://i.pinimg.com/736x/b4/ee/0d/b4ee0df65ef70865780921ede06a4c9a.jpg"
    },


    {
        title: "The Dark Knight",
        genre: "Action",
        rating: 9.0,
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },


    {
        title: "Jumanji",
        genre: "Adventure",
        rating: 7.0,
        image: "https://i.etsystatic.com/27073341/r/il/6781a4/6975395357/il_570xN.6975395357_3k9c.jpg"
    },


    {
        title: "The Pursuit of Happyness",
        genre: "Drama",
        rating: 8.0,
        image: "https://cdng.europosters.eu/pod_public/1300/263601.jpg"
    },


    {
        title: "Home Alone",
        genre: "Comedy",
        rating: 7.7,
        image: "https://image.tmdb.org/t/p/w500/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg"
    },


    {
        title: "Finding Nemo",
        genre: "Animation",
        rating: 8.2,
        image: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg"
    }
];




const movieContainer = document.querySelector("#movie-container");


const searchInput = document.querySelector("#search-input");


const genreFilter = document.querySelector("#genre-filter");


const resetButton = document.querySelector("#reset-button");


const noResults = document.querySelector("#no-results");


const movieCount = document.querySelector("#movie-count");




const displayMovies = (movieList) => {


    movieContainer.innerHTML = "";


    movieCount.textContent =
        `${movieList.length} movie${movieList.length !== 1 ? "s" : ""} found`;




    if (movieList.length === 0) {


        noResults.classList.remove("hidden");


        return;
    }




    noResults.classList.add("hidden");




    movieList.map((movie) => {


        const { title, genre, rating, image } = movie;




        const movieCard = `
            <article class="movie-card">


                <img
                    src="${image}"
                    alt="${title} poster"
                    class="movie-poster"
                >


                <div class="movie-info">


                    <h3 class="movie-title">
                        ${title}
                    </h3>


                    <div class="movie-details">


                        <span class="genre">
                            ${genre}
                        </span>


                        <span class="rating">
                            ⭐ ${rating}
                        </span>


                    </div>


                    <button class="watch-button">
                        View Movie
                    </button>


                </div>


            </article>
        `;




        movieContainer.innerHTML += movieCard;


    });


};




const searchMovies = () => {


    const searchText =
        searchInput.value.toLowerCase().trim();


    const selectedGenre =
        genreFilter.value;




    const filteredMovies = movies.filter((movie) => {


        const matchesSearch =
            movie.title.toLowerCase().includes(searchText);




        const matchesGenre =
            selectedGenre === "All" ||
            movie.genre === selectedGenre;




        return matchesSearch && matchesGenre;


    });




    displayMovies(filteredMovies);


};




searchInput.addEventListener("input", searchMovies);


genreFilter.addEventListener("change", searchMovies);




resetButton.addEventListener("click", () => {


    searchInput.value = "";


    genreFilter.value = "All";


    displayMovies(movies);


});




displayMovies(movies);

