Exercise 1 — Tasks
Find the title of each film
Find the director of each film
Find the title and director of each film
Find the title and year of each film
Find all the information about each film

syntax

Select query for a specific columns
SELECT column, another_column, …
FROM mytable;


Select query for all columns
SELECT * 
FROM mytable;


solution

-- SELECT title FROM movies;
-- SELECT director FROM movies;
-- SELECT title, director FROM movies;
-- SELECT title, year FROM movies;
-- SELECT * FROM movies;








Exercise 2 — Tasks
Find the movie with a row id of 6 ✓
Find the movies released in the years between 2000 and 2010 ✓
Find the movies not released in the years between 2000 and 2010 ✓
Find the first 5 Pixar movies and their release year ✓



syntax

Select query with constraints
SELECT column, another_column, …
FROM mytable
WHERE condition
    AND/OR another_condition
    AND/OR …;





solution

-- SELECT * FROM movies WHERE id = 6;
-- SELECT * FROM movies WHERE year BETWEEN 2000 AND 2010;
-- SELECT * FROM movies WHERE year NOT BETWEEN 2000 AND 2010;
-- SELECT * FROM movies LIMIT 5;













Exercise 3 — Tasks
Find all the Toy Story movies ✓
Find all the movies directed by John Lasseter
Find all the movies (and director) not directed by John Lasseter
Find all the WALL-* movies



syntax

Select query with constraints
SELECT column, another_column, …
FROM mytable
WHERE condition
    AND/OR another_condition
    AND/OR …;


Syntax of like

SELECT column1, column2, ...
FROM table_name
WHERE columnN LIKE pattern; -- "a%", "%b", "%or%"





solution


-- SELECT * FROM movies WHERE title LIKE "Toy Story%";
-- SELECT * FROM movies WHERE director LIKE "John Lasseter%";
-- SELECT * FROM movies WHERE director NOT LIKE "John Lasseter%";
-- SELECT * FROM movies WHERE title LIKE "WALL-%";
















Exercise 4 — Tasks
List all directors of Pixar movies (alphabetically), without duplicates
List the last four Pixar movies released (ordered from most recent to least)
List the first five Pixar movies sorted alphabetically
List the next five Pixar movies sorted alphabetically


syntax

Select query with unique results
SELECT DISTINCT column, another_column, …
FROM mytable
WHERE condition(s);


Select query with ordered results
SELECT column, another_column, …
FROM mytable
WHERE condition(s)
ORDER BY column ASC/DESC;


Select query with limited rows
SELECT column, another_column, …
FROM mytable
WHERE condition(s)
ORDER BY column ASC/DESC
LIMIT num_limit OFFSET num_offset;


solution

-- SELECT * FROM movies;
-- SELECT DISTINCT director FROM movies ORDER BY director ASC;
-- SELECT title FROM movies ORDER BY year DESC LIMIT 4;
-- SELECT title FROM movies ORDER BY title ASC LIMIT 5;
-- SELECT title FROM movies ORDER BY title ASC LIMIT 5 OFFSET 5;

















SQL Review: Simple SELECT Queries

Review 1 — Tasks
List all the Canadian cities and their populations
Order all the cities in the United States by their latitude from north to south
List all the cities west of Chicago, ordered from west to east
List the two largest cities in Mexico (by population)
List the third and fourth largest cities (by population) in the United States and their population

syntax

SELECT query
SELECT column, another_column, …
FROM mytable
WHERE condition(s)
ORDER BY column ASC/DESC
LIMIT num_limit OFFSET num_offset;



solution

-- SELECT * FROM north_american_cities;
-- SELECT city, population FROM north_american_cities  WHERE country = "Canada";
-- SELECT city, latitude FROM north_american_cities WHERE country = "United States" ORDER BY latitude DESC;
-- SELECT city, longitude FROM north_american_cities WHERE longitude < -87.629798  ORDER BY longitude ASC;
-- SELECT * FROM north_american_cities WHERE country = "Mexico" ORDER BY population DESC LIMIT 2;
-- SELECT * FROM north_american_cities WHERE country = "United States" ORDER BY population DESC LIMIT 2 OFFSET 2;