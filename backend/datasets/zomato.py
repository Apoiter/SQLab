"""Zomato-style orders seed data — Indian food delivery platform."""

ZOMATO_SCHEMA = {
    "customers": ["customer_id", "name", "city", "join_date"],
    "restaurants": ["restaurant_id", "name", "city", "cuisine", "rating", "avg_cost_for_two"],
    "items": ["item_id", "restaurant_id", "item_name", "category", "price"],
    "orders": ["order_id", "customer_id", "restaurant_id", "item_id", "order_date", "quantity", "total_amount", "status", "rating"],
}

SEED_SQL = """
CREATE TABLE customers (
    customer_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    join_date TEXT
);

CREATE TABLE restaurants (
    restaurant_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    cuisine TEXT,
    rating REAL DEFAULT 0.0,
    avg_cost_for_two INTEGER DEFAULT 0
);

CREATE TABLE items (
    item_id INTEGER PRIMARY KEY,
    restaurant_id INTEGER,
    item_name TEXT NOT NULL,
    category TEXT,
    price REAL,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id)
);

CREATE TABLE orders (
    order_id INTEGER PRIMARY KEY,
    customer_id INTEGER,
    restaurant_id INTEGER,
    item_id INTEGER,
    order_date TEXT,
    quantity INTEGER DEFAULT 1,
    total_amount REAL,
    status TEXT DEFAULT 'Delivered',
    rating INTEGER,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id),
    FOREIGN KEY (item_id) REFERENCES items(item_id)
);

INSERT INTO customers VALUES
(1, 'Aarav Sharma', 'Delhi', '2022-01-15'),
(2, 'Priya Patel', 'Mumbai', '2022-03-22'),
(3, 'Rohan Gupta', 'Delhi', '2021-11-10'),
(4, 'Sneha Mehta', 'Mumbai', '2023-02-05'),
(5, 'Arjun Singh', 'Bengaluru', '2022-07-19'),
(6, 'Kavya Nair', 'Bengaluru', '2021-09-30'),
(7, 'Vikram Joshi', 'Delhi', '2023-04-12'),
(8, 'Pooja Reddy', 'Hyderabad', '2022-06-08'),
(9, 'Nikhil Kumar', 'Mumbai', '2021-12-25'),
(10, 'Ananya Das', 'Delhi', '2023-01-18');

INSERT INTO restaurants VALUES
(1, 'Barbeque Nation', 'Delhi', 'North Indian BBQ', 4.1, 1200),
(2, 'Haldiram''s', 'Delhi', 'Indian Snacks', 4.3, 300),
(3, 'McDonald''s Connaught Place', 'Delhi', 'Fast Food', 3.9, 400),
(4, 'Bombay Canteen', 'Mumbai', 'Modern Indian', 4.5, 1500),
(5, 'Vada Pav Corner', 'Mumbai', 'Street Food', 4.4, 100),
(6, 'Leopold Cafe', 'Mumbai', 'Continental', 4.2, 1200),
(7, 'Truffles', 'Bengaluru', 'American', 4.3, 600),
(8, 'MTR (Mavalli Tiffin Room)', 'Bengaluru', 'South Indian', 4.6, 400),
(9, 'Paradise Biryani', 'Hyderabad', 'Biryani', 4.5, 600),
(10, 'Chole Bhature Wale', 'Delhi', 'North Indian', 4.7, 150);

INSERT INTO items VALUES
(1, 1, 'Chicken BBQ Platter', 'Main Course', 599.0),
(2, 1, 'Paneer Tikka', 'Starter', 349.0),
(3, 2, 'Raj Kachori', 'Snack', 89.0),
(4, 2, 'Aloo Tikki Chaat', 'Snack', 79.0),
(5, 2, 'Mango Lassi', 'Beverage', 59.0),
(6, 3, 'McAloo Tikki Burger', 'Burger', 89.0),
(7, 3, 'McSpicy Paneer', 'Burger', 139.0),
(8, 4, 'Bheja Fry', 'Main Course', 480.0),
(9, 4, 'Keema Pav', 'Starter', 320.0),
(10, 5, 'Vada Pav', 'Snack', 20.0),
(11, 6, 'Chicken Schnitzel', 'Main Course', 450.0),
(12, 7, 'The Big Truffle Burger', 'Burger', 289.0),
(13, 8, 'Masala Dosa', 'Breakfast', 120.0),
(14, 8, 'Filter Coffee', 'Beverage', 50.0),
(15, 9, 'Chicken Dum Biryani', 'Main Course', 299.0),
(16, 9, 'Mutton Biryani', 'Main Course', 349.0),
(17, 10, 'Chole Bhature (2 pcs)', 'Main Course', 80.0),
(18, 10, 'Lassi', 'Beverage', 40.0),
(19, 1, 'Fish Tikka', 'Starter', 449.0),
(20, 4, 'Chicken Xacuti', 'Main Course', 520.0);

INSERT INTO orders VALUES
(1, 1, 2, 3, '2023-11-01', 2, 178.0, 'Delivered', 5),
(2, 2, 4, 9, '2023-11-02', 1, 320.0, 'Delivered', 4),
(3, 3, 9, 15, '2023-11-02', 2, 598.0, 'Delivered', 5),
(4, 4, 5, 10, '2023-11-03', 4, 80.0, 'Delivered', 5),
(5, 5, 8, 13, '2023-11-03', 1, 120.0, 'Delivered', 4),
(6, 6, 7, 12, '2023-11-04', 1, 289.0, 'Delivered', 3),
(7, 7, 10, 17, '2023-11-04', 2, 160.0, 'Delivered', 5),
(8, 8, 9, 16, '2023-11-05', 1, 349.0, 'Delivered', 5),
(9, 9, 6, 11, '2023-11-05', 1, 450.0, 'Delivered', 4),
(10, 10, 3, 6, '2023-11-06', 3, 267.0, 'Delivered', 4),
(11, 1, 1, 1, '2023-11-07', 1, 599.0, 'Delivered', 4),
(12, 2, 5, 10, '2023-11-08', 6, 120.0, 'Delivered', 5),
(13, 3, 2, 4, '2023-11-09', 3, 237.0, 'Delivered', 4),
(14, 4, 4, 8, '2023-11-10', 1, 480.0, 'Cancelled', NULL),
(15, 5, 8, 14, '2023-11-10', 2, 100.0, 'Delivered', 5),
(16, 6, 9, 15, '2023-11-11', 2, 598.0, 'Delivered', 4),
(17, 7, 2, 3, '2023-11-12', 1, 89.0, 'Delivered', 5),
(18, 8, 1, 19, '2023-11-13', 1, 449.0, 'Delivered', 3),
(19, 9, 10, 17, '2023-11-14', 3, 240.0, 'Delivered', 5),
(20, 10, 4, 20, '2023-11-15', 1, 520.0, 'Delivered', 4);
"""
