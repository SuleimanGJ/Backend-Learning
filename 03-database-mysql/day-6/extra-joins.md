### One important GROUP BY rule
When using GROUP BY, every selected column must either:
- Appear in the GROUP BY clause.
- Be inside an aggregate function such as COUNT(), SUM(), or AVG().


Correct the grouping
Since we want one result per customer, group by the customer's identity.
GROUP BY customers.id, customers.full_name


Why both?
- customers.id uniquely identifies the customer.
- customers.full_name is the name we want to display.


An important engineering principle
Before writing GROUP BY, ask yourself:

What is one row in my expected result supposed to represent?

Business requirement	    GROUP BY
Total quantity per order	Order ID
Total quantity per customer	Customer ID
Total revenue per product	Product ID
Total revenue per category	Category ID
Total orders per city	    City

This is called choosing the correct aggregation grain.

It is one of the most important skills in SQL analytics.


### WHERE vs HAVING
Let's deepen your understanding.

The company now wants:
Find customers who purchased at least three product units, but only consider completed orders.

There are two separate conditions:
1. Only include completed orders.
2. Only return customers whose total purchased quantity is at least three.
Your task: Modify your corrected query.

Think carefully:
- Which condition belongs in WHERE?
- Which condition belongs in HAVING?
- Why?

Try writing the query yourself. I'll review your reasoning, including whether your filtering happens at the correct stage.


```sql
SELECT 
    customers.full_name,
    SUM(order_items.quantity) AS total_products
FROM customers
INNER JOIN orders
    ON customers.id = orders.customer_id
INNER JOIN order_items
    ON orders.id = order_items.order_id
WHERE orders.status = "completed"
GROUP BY customers.id, customers.full_name
HAVING SUM(order_items.quantity) >= 3
ORDER BY total_products DESC;
```



You can now combine five important SQL operations:

Operation	Purpose
JOIN	    Combine related tables
WHERE	    Filter individual rows
GROUP BY	Organize rows into groups
HAVING	    Filter aggregated groups
ORDER BY	Sort the final result


Understand their logical processing order:
1 FROM
Choose the starting table

2 JOIN / ON
Combine related tables

3 WHERE
Filter individual rows

4 GROUP BY
Create groups

5 HAVING
Filter groups

6 SELECT
Produce the requested columns

7 ORDER BY
Sort results
















Business rule: Only orders with status = 'completed' count toward completed sales.
The historical purchase price is order_items.unit_price, not the current product price.

SQL challenge

Level	Concepts	        Business problems
1	    JOIN + GROUP BY	    Customer and product analytics
2	    HAVING	            Top customers and profitable categories
3	    Subqueries	        Above-average customers and products
4	    CTEs	            Multi-step business reporting
5	    Combined SQL	    Complex business intelligence
6	    Advanced SQL	    Window functions, ranking, trends






### level 1 and 2 - Customer purchase analysis


Business request
The marketing department wants to identify valuable customers for its loyalty program.

They want a report containing customers who:

1. Have placed at least two completed orders.
2. Have generated at least $500 in total completed-order revenue.

The report should contain:
Column	        Description
customer_id	    Customer ID
customer_name	Customer name
total_orders	Number of completed orders
total_spent	    Total completed-order value
