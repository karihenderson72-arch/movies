const movies = [
  {title: "Inception", director: "Christopher Nolan", yearReleased: 2010},
  {title: "Interstellar", director: "Christopher Nolan", yearReleased: 2014},
  {title: "The Matrix", director: "Lana Wachowski, Lilly Wachowski", yearReleased: 1999},
  {title: "Blade Runner 2049", director: "Denis Villeneuve", yearReleased: 2017},
  {title: "The Martian", director: "Ridley Scott", yearReleased: 2015},
  {title: "Ex Machina", director: "Alex Garland", yearReleased: 2014},
  {title: "Arrival", director: "Denis Villeneuve", yearReleased: 2016},
  {title: "Eternal Sunshine of the Spotless Mind", director: "Michel Gondry", yearReleased: 2004},
  {title: "Minority Report", director: "Steven Spielberg", yearReleased: 2002},
  {title: "Ex Machina", director: "Alex Garland", yearReleased: 2014}
];

// -------------------------------------------------------------------------
// SOLUTION START: Filtering movies released BEFORE 2010 (i.e., less than 2010)
// -------------------------------------------------------------------------

// 1. Initialize a new, empty array to hold the filtered results
const filteredMovies = [];
const minimumYear = 2010;

// 2. Use forEach to iterate over every movie object
movies.forEach(movie => {
  // 3. Check the condition: keep the movie if it was released in 2010 or later
  if (movie.yearReleased >= minimumYear) {
    // 4. If the condition is true, push the movie object into the new array
    filteredMovies.push(movie);
  }
});

// 5. Print the new array to the console to complete the task
console.log(filteredMovies);

// -------------------------------------------------------------------------
// SOLUTION END
// -------------------------------------------------------------------------
