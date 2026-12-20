/* Show databases */
-- SHOW DATABASES;


/* Create Database */
-- CREATE DATABASE college;
-- CREATE DATABASE IF NOT EXISTS college;



/* Drop Database */
-- DROP DATABASE college;
-- DROP DATABASE IF NOT EXISTS college;




/* Example */
CREATE DATABASE testdb;
-- DROP DATABASE testdb;


USE testdb;

/* Create Tables */
CREATE TABLE customers (
    name VARCHAR(255),
    address VARCHAR(255)
);


CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    address VARCHAR(255)
);


/*  Drop Table*/
-- DROP TABLE table_name;
-- DROP TABLE IF EXISTS table_name;


-- DROP TABLE customers;




/* delete the rows inside the table while keeping the table structure intact, use  */
-- TRUNCATE TABLE table_name;


/* TRUNCATE TABLE customers; */





/* Show tables */
-- SHOW TABLES;



/* Display the structure */
-- DESC table_name;
-- Or the full keyword:
-- DESCRIBE table_name;



/* DESC customers; */







/* Alter table */
/* ALTER TABLE customers ADD COLUMN id INT AUTO_INCREMENT PRIMARY KEY; */
/* DESC customers; */



