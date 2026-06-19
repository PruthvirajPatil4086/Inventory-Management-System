# Inventory Management System

A full-stack Inventory Management System built with **Java Spring Boot**, **React**, and **MySQL**.

---

## Project Structure

```
inventory-management-system/
├── backend/                          # Spring Boot REST API
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/inventory/
│       │   ├── InventoryManagementApplication.java
│       │   ├── controller/           # REST Controllers
│       │   │   ├── ProductController.java
│       │   │   ├── SupplierController.java
│       │   │   ├── PurchaseOrderController.java
│       │   │   └── SaleController.java
│       │   ├── service/              # Business Logic
│       │   │   ├── ProductService.java
│       │   │   ├── SupplierService.java
│       │   │   ├── PurchaseOrderService.java
│       │   │   └── SaleService.java
│       │   ├── repository/           # JPA Repositories
│       │   │   ├── ProductRepository.java
│       │   │   ├── SupplierRepository.java
│       │   │   ├── PurchaseOrderRepository.java
│       │   │   └── SaleRepository.java
│       │   ├── entity/               # JPA Entities
│       │   │   ├── Product.java
│       │   │   ├── Supplier.java
│       │   │   ├── PurchaseOrder.java
│       │   │   └── Sale.java
│       │   ├── dto/                  # Data Transfer Objects
│       │   ├── exception/            # Exception Handling
│       │   └── config/               # CORS Configuration
│       └── resources/
│           └── application.properties
├── frontend/                         # React Application
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── components/               # Reusable UI Components
│       │   ├── Navbar.jsx
│       │   └── AlertMessage.jsx
│       ├── pages/                    # Page Components
│       │   ├── Dashboard.jsx
│       │   ├── ProductManagement.jsx
│       │   ├── SupplierManagement.jsx
│       │   ├── PurchaseOrders.jsx
│       │   └── SalesReport.jsx
│       ├── services/                 # API Service Layer
│       │   └── api.js
│       └── charts/                   # Chart Components
│           ├── MonthlySalesChart.jsx
│           └── CategoryPieChart.jsx
├── database/
│   └── schema.sql                    # MySQL Schema + Sample Data
└── README.md
```

---

## Prerequisites

| Tool       | Version   |
|------------|-----------|
| Java JDK   | 17+       |
| Maven      | 3.8+      |
| Node.js    | 18+       |
| MySQL      | 8.0+      |

---

## Step 1: Database Setup

1. Start MySQL server.
2. Run the schema script:

```bash
mysql -u root -p < database/schema.sql
```

Or manually in MySQL Workbench / CLI:

```sql
CREATE DATABASE inventory_management;
USE inventory_management;
-- Then run the rest of database/schema.sql
```

3. Update database credentials in `backend/src/main/resources/application.properties` if needed:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

> **Note:** Spring Boot can auto-create tables via JPA (`ddl-auto=update`), but running `schema.sql` gives you sample data for testing.

---

## Step 2: Run the Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs at: **http://localhost:8080**

Verify it's working:

```bash
curl http://localhost:8080/api/products
```

---

## Step 3: Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:3000**

---

## API Endpoint Documentation

Base URL: `http://localhost:8080/api`

### Products

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| GET    | `/products`        | View all products        |
| GET    | `/products?search=`| Search products by name  |
| POST   | `/products`        | Add a new product        |
| PUT    | `/products/{id}`   | Update a product         |
| DELETE | `/products/{id}`   | Delete a product         |

**Add/Update Product Body:**
```json
{
  "productName": "Laptop",
  "category": "Electronics",
  "quantity": 50,
  "price": 999.99
}
```

---

### Suppliers

| Method | Endpoint     | Description           |
|--------|--------------|-----------------------|
| GET    | `/suppliers` | View all suppliers    |
| POST   | `/suppliers` | Add a new supplier    |

**Add Supplier Body:**
```json
{
  "supplierName": "Tech Supplies Inc",
  "email": "contact@techsupplies.com",
  "phone": "555-0101"
}
```

---

### Purchase Orders

| Method | Endpoint           | Description                |
|--------|--------------------|----------------------------|
| GET    | `/purchase-orders` | View purchase history      |
| POST   | `/purchase-orders` | Create a purchase order    |

**Create Purchase Order Body:**
```json
{
  "productId": 1,
  "supplierId": 1,
  "quantity": 20,
  "orderDate": "2025-06-19"
}
```

> Creating a purchase order automatically increases the product stock quantity.

---

### Sales & Reports

| Method | Endpoint                        | Description                    |
|--------|---------------------------------|--------------------------------|
| POST   | `/sales`                        | Record a sale                  |
| GET    | `/dashboard/stats`              | Dashboard statistics           |
| GET    | `/reports/sales/monthly`        | Monthly sales summary          |
| GET    | `/reports/sales/top-products`   | Top selling products           |
| GET    | `/reports/category-distribution`| Product category distribution  |

**Record Sale Body:**
```json
{
  "productId": 1,
  "quantitySold": 5,
  "saleDate": "2025-06-19"
}
```

> Recording a sale automatically decreases product stock and calculates total amount.

**Dashboard Stats Response:**
```json
{
  "totalProducts": 5,
  "totalStockQuantity": 425,
  "totalSuppliers": 3,
  "totalSales": 8149.30
}
```

---

### Error Response Format

```json
{
  "status": 404,
  "message": "Product not found with id: 99",
  "timestamp": "2025-06-19T10:30:00"
}
```

---

## Frontend Pages

| Page               | Route               | Features                                      |
|--------------------|---------------------|-----------------------------------------------|
| Dashboard          | `/`                 | Stats cards, bar chart, pie chart             |
| Product Management | `/products`         | Add, edit, delete, search products            |
| Supplier Management| `/suppliers`        | Add and view suppliers                        |
| Purchase Orders    | `/purchase-orders`  | Create orders, view purchase history          |
| Sales Report       | `/sales-report`     | Record sales, monthly summary, top products   |

---

## Architecture Overview

```
React Frontend (port 3000)
        │
        │  Axios HTTP Requests
        ▼
Spring Boot REST API (port 8080)
        │
        │  Spring Data JPA
        ▼
MySQL Database (inventory_management)
```

**Backend Layers:**
- **Controller** → Handles HTTP requests/responses
- **Service** → Business logic (stock updates, validations)
- **Repository** → Database access via JPA
- **Entity** → Database table mappings
- **DTO** → Request/response data objects
- **Exception** → Global error handling

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Backend won't start | Check MySQL is running and credentials in `application.properties` are correct |
| CORS errors | Ensure backend is running on port 8080 and frontend on port 3000 |
| Empty charts | Add products and record some sales first |
| Port already in use | Change `server.port` in backend or `server.port` in `vite.config.js` |

---

## Tech Stack

- **Backend:** Java 17, Spring Boot 3.2, Spring Data JPA, MySQL
- **Frontend:** React 18, React Router, Axios, Bootstrap 5, Recharts
- **Database:** MySQL 8

No authentication, Docker, or microservices — kept beginner-friendly.
