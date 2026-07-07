# 🛒 E-Commerce REST API

A complete E-Commerce REST API built with **Node.js**, **Express.js**, and **MongoDB** following the MVC architecture.

## 📌 Features

- Categories CRUD
- Products CRUD
- Product Search
- Product Filtering
- Shopping Cart
- Orders Management
- MongoDB Relationships
- Global Error Handling
- Database Seeding
- RESTful API Design

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- slugify
- nodemon

---

## 📁 Project Structure

```
ecommerce-api/
│
├── controllers/
├── models/
├── routes/
├── db/
├── utils/
├── seed.js
├── app.js
├── package.json
├── .env.example
└── README.md
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/malekashraf12/ecommerce-api.git
```

Go to project folder

```bash
cd ecommerce-api
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
```

Run the server

```bash
npm run dev
```

Seed the database

```bash
npm run seed
```

---

# API Endpoints

## Categories

| Method | Endpoint |
|---------|----------|
| GET | /api/categories |
| GET | /api/categories/:id |
| POST | /api/categories |
| PATCH | /api/categories/:id |
| DELETE | /api/categories/:id |

---

## Products

| Method | Endpoint |
|---------|----------|
| GET | /api/products |
| GET | /api/products/:id |
| POST | /api/products |
| PATCH | /api/products/:id |
| DELETE | /api/products/:id |

### Search

```
GET /api/products?search=iphone
```

### Filter

```
GET /api/products?minPrice=100
```

```
GET /api/products?maxPrice=1000
```

```
GET /api/products?category=<categoryId>
```

```
GET /api/products?inStock=true
```

---

## Cart

| Method | Endpoint |
|---------|----------|
| GET | /api/cart |
| POST | /api/cart |
| PATCH | /api/cart/items/:productId |
| DELETE | /api/cart/:productId |
| DELETE | /api/cart |

---

## Orders

| Method | Endpoint |
|---------|----------|
| POST | /api/orders |
| GET | /api/orders |
| GET | /api/orders/:id |
| PATCH | /api/orders/:id/status |

---

## Sample Order Request

```json
{
  "shippingAddress": "Sohag, Egypt"
}
```

---

## Error Handling

The API uses a centralized error handler.

Example:

```json
{
    "status": "fail",
    "message": "Product not found"
}
```

---

## Author

Malek Ashraf
