-- Active: 1797792653985@@127.0.0.1@3306@univ
CREATE DATABASE compX;

USE compX;

CREATE TABLE employee (
    employeeId INTEGER PRIMARY KEY,
    firstName VARCHAR(50),
    lastName VARCHAR(50),
    age INTEGER,
    salary DECIMAL
);

DESC employee;

INSERT INTO employee VALUES (1, "john", "doe", 30, 6000);


INSERT INTO employee(employeeId, firstName, lastName, age, salary) VALUES (2, "smith", "henry", 35, 3000);



SELECT * FROM employee;