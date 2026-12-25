-- Active: 1797792653985@@127.0.0.1@3306@ecomm


/*
CREATE TABLE customers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    order_date DATE,
    status ENUM('pending', 'shipped', 'delivered') NOT NULL DEFAULT 'pending',
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    category_id INT,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

*/




CREATE TABLE customers (
    id INT PRIMARY KEY,
    full_name VARCHAR(100),
    email VARCHAR(150),
    city VARCHAR(100),
    created_at DATE
);

CREATE TABLE categories (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE products (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    category_id INT REFERENCES categories(id),
    price DECIMAL(10,2)
);

CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT REFERENCES customers(id),
    order_date DATE,
    status VARCHAR(30)
);

CREATE TABLE order_items (
    id INT PRIMARY KEY,
    order_id INT REFERENCES orders(id),
    product_id INT REFERENCES products(id),
    quantity INT,
    unit_price DECIMAL(10,2)
);

INSERT INTO customers VALUES
(1, 'Ahmed', 'ahmed@mail.com', 'Jijiga', '2026-01-01'),
(2, 'Fatima', 'fatima@mail.com', 'Addis Ababa', '2026-01-05'),
(3, 'Mohamed', 'mohamed@mail.com', 'Jijiga', '2026-02-01'),
(4, 'Aisha', 'aisha@mail.com', 'Dire Dawa', '2026-02-10'),
(5, 'Hassan', 'hassan@mail.com', 'Addis Ababa', '2026-03-01');

INSERT INTO categories VALUES
(1, 'Electronics'),
(2, 'Clothing'),
(3, 'Books');

INSERT INTO products VALUES
(1, 'Laptop', 1, 800.00),
(2, 'Mouse', 1, 25.00),
(3, 'Keyboard', 1, 50.00),
(4, 'T-Shirt', 2, 20.00),
(5, 'Jeans', 2, 45.00),
(6, 'SQL Book', 3, 35.00);

INSERT INTO orders VALUES
(101, 1, '2026-03-01', 'completed'),
(102, 1, '2026-03-05', 'completed'),
(103, 2, '2026-03-06', 'completed'),
(104, 2, '2026-03-10', 'cancelled'),
(105, 3, '2026-03-12', 'completed'),
(106, 3, '2026-03-15', 'pending'),
(107, 4, '2026-03-20', 'completed');

INSERT INTO order_items VALUES
(1, 101, 1, 1, 800.00),
(2, 101, 2, 2, 25.00),
(3, 102, 3, 1, 50.00),
(4, 102, 4, 3, 20.00),
(5, 103, 5, 2, 45.00),
(6, 104, 1, 1, 800.00),
(7, 105, 6, 2, 35.00),
(8, 105, 2, 1, 25.00),
(9, 106, 1, 1, 800.00),
(10, 107, 4, 2, 20.00);





-- Practce Joins and group by and having

/*
Types of JOINs - There are four important JOIN types you should understand.

- INNER JOIN - Returns only rows that match in both tables.
- LEFT JOIN - Returns all records from the left table, including unmatched records from the right table.
- RIGHT JOIN - It returns all records from the right table, even when there is no matching record in the left table.
- FULL OUTER JOIN - returns everything from both tables:
    - Matching records.
    - Unmatched records from the left table.
    - Unmatched records from the right table.
*/


-- INNER JOIN


SELECT 
    customers.full_name,
    orders.id AS order_id
FROM customers
INNER JOIN orders
    ON customers.id = orders.customer_id




-- LEFT JOIN


SELECT 
    customers.full_name,
    orders.id AS order_id
FROM customers
LEFT JOIN orders
    ON customers.id = orders.customer_id




-- RIGHT JOIN is the opposite of LEFT JOIN.


SELECT 
    customers.full_name,
    orders.id AS order_id
FROM customers
RIGHT JOIN orders
    ON customers.id = orders.customer_id






SELECT 
    customers.full_name,
    orders.id AS order_id
FROM customers
FULL OUTER JOIN orders
    ON customers.id = orders.customer_id;


-- FULL OUTER JOIN -> doesn't works in mysql
-- I use by combining -> LEFT JOIN + UNION + RIGHT JOIN  

SELECT 
    customers.full_name,
    orders.id AS order_id
FROM customers
LEFT JOIN orders
    ON customers.id = orders.customer_id

UNION ALL -- or use UNION

SELECT 
    customers.full_name,
    orders.id AS order_id
FROM customers
RIGHT JOIN orders
    ON customers.id = orders.customer_id;




/*

Compare the four JOINs
JOIN	What it returns
INNER	Matching records only
LEFT	Everything from left + matches
RIGHT	Everything from right + matches
FULL	Everything from both tables


You can replicate the exact same behavior by combining a LEFT JOIN and a RIGHT JOIN with UNION:

Note: Use UNION ALL instead of UNION if you want to keep duplicate rows and improve query performance, 
provided you filter out the overlap in the second query using WHERE customers.id IS NULL.


Engineering tip: LEFT JOIN is particularly useful in backend development and 
reporting because you frequently need to retrieve entities even when they don't have related records.

RIGHT JOIN can usually be rewritten as LEFT JOIN by reversing the table order.
*/







/*
JOINing multiple tables.

Our next lesson will cover how to retrieve information across customers, orders, and order_items in a single SQL query.
*/

SELECT 
    customers.full_name,
    orders.id AS order_id,
    order_items.quantity
FROM customers
LEFT JOIN orders
    ON customers.id = orders.customer_id
LEFT JOIN order_items
    ON orders.id = order_items.order_id;



/*



Basic 4-Table Chain (INNER JOIN)
Use INNER JOIN when you only want rows that have matches across every table in the chain:

SELECT
  c.name AS customer,
  o.order_id,
  o.order_date,
  p.name AS product,
  oi.quantity
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
INNER JOIN order_items oi ON o.order_id = oi.order_id
INNER JOIN products p ON oi.product_id = p.product_id
ORDER BY o.order_date DESC;

*/




/*

Business problem: Order quantity analysis
The company wants to know how many product units are included in each order.
Use the orders and order_items tables.

Notice that total_products means the total number of units, not the number of distinct products.

SQL generally follows this order:
SELECT
FROM
JOIN ... ON
WHERE
GROUP BY
HAVING
ORDER BY
LIMIT




Task - Write a query that:
1. Retrieves the order ID.
2. Calculates the total number of product units in each order.
3. Groups records by order ID.

Hints
Hint 1: You need orders and order_items.
Hint 2: Join using the order's primary key and the order item's foreign key.
Hint 3: Which aggregate function adds values together? Think about SUM(quantity).
*/



SELECT 
    orders.id AS order_id,
    SUM(order_items.quantity) AS total_product
FROM orders
INNER JOIN order_items
    ON orders.id = order_items.order_id
GROUP BY orders.id;


/*

One more important concept: WHERE vs HAVING

Before moving on, understand this distinction:
- WHERE filters individual rows before grouping.
- HAVING filters groups after grouping.
For example, suppose the company wants orders containing at least three product units.
*/


SELECT 
    orders.id AS order_id,
    SUM(order_items.quantity) AS total_product
FROM orders
INNER JOIN order_items
    ON orders.id = order_items.order_id
GROUP BY orders.id
HAVING SUM(order_items.quantity) >= 3;


-- This returns only orders whose total product quantity is at least three.



/*
Business requirement:
The company wants to identify customers who have purchased more than three product units in total.

Your report should contain:
- Customer name.
- Total product units purchased.
You'll need:
- customers
- orders
- order_items
- JOIN
- SUM
- GROUP BY
- HAVING
Your task: Write the SQL query independently.

*/


-- But you're grouping by orders.id, meaning you're calculating the total quantity per order, not per customer.
SELECT 
    customers.full_name,
    SUM(order_items.quantity) AS total_product
FROM customers
INNER JOIN orders
    ON customers.id = orders.customer_id
INNER JOIN order_items
    ON orders.id = order_items.order_id
GROUP BY orders.id
HAVING SUM(order_items.quantity) >= 3;



-- per customer.
SELECT 
    customers.full_name,
    SUM(order_items.quantity) AS total_products
FROM customers
INNER JOIN orders
    ON customers.id = orders.customer_id
INNER JOIN order_items
    ON orders.id = order_items.order_id
GROUP BY customers.id, customers.full_name
HAVING SUM(order_items.quantity) >= 3;



