


/* sql command */

CREATE DATABASE univ;

USE univ;

CREATE TABLE student(
rollno INT PRIMARY KEY,
name VARCHAR(50),
marks INT NOT NULL,
grade VARCHAR(1),
city VARCHAR(20)
);

DESC student;

INSERT INTO student (rollno, name, marks, grade, city) VALUES
(1, 'Aman Sharma', 85, 'A', 'Delhi'),
(2, 'Priya Verma', 92, 'A', 'Mumbai'),
(3, 'Rahul Mehta', 76, 'B', 'Chennai'),
(4, 'Anjali Gupta', 88, 'A', 'Kolkata'),
(5, 'Rohit Singh', 63, 'C', 'Jaipur'),
(6, 'Neha Kapoor', 95, 'A', 'Pune'),
(7, 'Arjun Reddy', 70, 'B', 'Hyderabad'),
(8, 'Kriti Jain', 81, 'A', 'Ahmedabad'),
(9, 'Vikram Malhotra', 55, 'D', 'Bangalore'),
(10, 'Sneha Roy', 89, 'A', 'Lucknow');



/* SELECT DISTINCT - removes the duplicated value or unwanted columns  */
SELECT DISTINCT city FROM student; 



SELECT name 
FROM student 
WHERE marks > 80
ORDER BY name DESC 
LIMIT 5;



SELECT * FROM student WHERE MARKS > 80 AND CITY = "Delhi"; 


SELECT * FROM student WHERE MARKS IN (81, 92, 33);


SELECT * FROM student WHERE MARKS IN (81, 92, 70);