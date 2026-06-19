-- Inventory Management System Database Schema
-- Database: inventory_management

CREATE DATABASE IF NOT EXISTS inventory_management;
USE inventory_management;

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    price DOUBLE NOT NULL
);

-- Suppliers Table
CREATE TABLE IF NOT EXISTS suppliers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    supplier_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL
);

-- Purchase Orders Table
CREATE TABLE IF NOT EXISTS purchase_orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    supplier_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    order_date DATE NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

-- Sales Table
CREATE TABLE IF NOT EXISTS sales (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    quantity_sold INT NOT NULL,
    total_amount DOUBLE NOT NULL,
    sale_date DATE NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Sample Data (optional - for testing)
INSERT INTO products (product_name, category, quantity, price) VALUES
('Laptop', 'Electronics', 50, 999.99),
('Office Chair', 'Furniture', 30, 199.99),
('Notebook', 'Stationery', 200, 4.99),
('Wireless Mouse', 'Electronics', 100, 29.99),
('Desk Lamp', 'Furniture', 45, 39.99);

INSERT INTO suppliers (supplier_name, email, phone) VALUES
('Tech Supplies Inc', 'contact@techsupplies.com', '555-0101'),
('Office World', 'sales@officeworld.com', '555-0102'),
('Global Electronics', 'info@globalelec.com', '555-0103');

INSERT INTO purchase_orders (product_id, supplier_id, quantity, order_date) VALUES
(1, 1, 20, '2025-01-15'),
(3, 2, 100, '2025-02-10'),
(4, 3, 50, '2025-03-05');

INSERT INTO sales (product_id, quantity_sold, total_amount, sale_date) VALUES
(1, 5, 4999.95, '2025-01-20'),
(2, 3, 599.97, '2025-02-15'),
(3, 50, 249.50, '2025-03-01'),
(4, 10, 299.90, '2025-03-10'),
(1, 2, 1999.98, '2025-04-05');
