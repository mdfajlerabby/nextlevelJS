// let movies = [
//     { title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi" },
//     { title: "Titanic", year: 1997, rating: 7.9, genre: "Romance" },
//     { title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi" },
//     { title: "Avatar", year: 2009, rating: 7.8, genre: "Sci-Fi" },
//     { title: "Notebook", year: 2004, rating: 7.8, genre: "Romance" }
// ];

// let topSciFi = movies?.filter((m) => m.genre === "Sci-Fi")?.sort((a, b) => b.rating - a.rating);

// console.log(topSciFi);

// let topSciFi = movies.filter((m) => m.genre === "Sci-Fi").sort((a, b) => b.rating - a.rating);

// console.log(topSciFi);

// The Challenge
// Using the same movies array, write a single line of JavaScript code using method chaining that does the following:

//     Filters for movies in the "Sci-Fi" genre that were released after the year 2000(year > 2000).

// Sorts them by release year from newest to oldest(descending order).

// Maps the result so that the final output is an array containing only the titles of those movies(instead of the full objects).

// let result = movies?.filter((m) => m.genre === "Sci-Fi" && m.year > 2000)?.sort((a, b) => b.year - a.year)?.map((m) => m.title);
// console.log(result);

// The Challenge
// Using the same movies array, write a piece of code that uses .reduce() (and optionally other methods) to calculate the average rating of all the movies combined.

// let totalRating = movies.reduce((sum, movie) => sum + movie.rating, 0) / movies.length;
// let averageRating = totalRating / movies.length;

// console.log(totalRating);


// let movies = [
//     { title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi" },
//     { title: "Titanic", year: 1997, rating: 7.9, genre: "Romance" },
//     { title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi" },
//     { title: "Avatar", year: 2009, rating: 7.8, genre: "Sci-Fi" },
//     { title: "Notebook", year: 2004, rating: 7.8, genre: "Romance" }
// ];

// The Challenge
// Using the movies array, write a piece of code using .reduce() that groups the movies by their genre.

// The final output should be an object where the keys are the genres, and the values are arrays of the movie objects belonging to that genre.

// let groupedMovies = movies.reduce((acc, movie) => {
//     if (!acc[movie.genre]) {
//         acc[movie.genre] = [];
//     }
//     acc[movie.genre].push(movie);
//     return acc;
// }, {});

// console.log(groupedMovies);



let movies1 = [
    { title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi" },
    { title: "Titanic", year: 1997, rating: 7.9, genre: "Romance" },
    { title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi" },
    { title: "Avatar", year: 2009, rating: 7.8, genre: "Sci-Fi" },
    { title: "Notebook", year: 2004, rating: 7.8, genre: "Romance" },
    { title: "Gladiator", year: 2000, rating: 8.5, genre: "Action" }, // নতুন জেনার
    { title: "Die Hard", year: 1988, rating: 8.2, genre: "Action" }    // নতুন জেনার
];

// let groupdMovies = movies1.reduce((acc, movie) => {
//     if (!acc[movie.genre]) {
//         acc[movie.genre] = [];
//     }
//     acc[movie.genre].push(movie);
//     return acc;
// }, {});

// console.log(groupdMovies);

let groupedMovies = movies1.reduce((acc, movie) => {
    if (!acc[movie.genre]) {
        acc[movie.genre] = [];
    }
    acc[movie.genre].push(movie);
    return acc;
}, {});

console.log(groupedMovies);
