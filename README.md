# Express Sequelize App

## Project Description

This is a simple backend application built using **Node.js**, **Express**, and **Sequelize**.
The project demonstrates basic backend concepts such as:

* Creating models using Sequelize
* Defining relationships between models
* Implementing CRUD operations (Create, Read, Update, Delete)
* Building RESTful APIs

In this project, I used two models:

* **Author**
* **Book**

Each author can have multiple books (One-to-Many relationship).

---

## Technologies Used

* Node.js
* Express
* Sequelize ORM
* SQLite (database)

---

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/your-username/express-sequelize-app.git
```

2. Open the project folder:

```bash
cd express-sequelize-app
```

3. Install dependencies:

```bash
npm install
```

4. Run migrations:

```bash
npx sequelize-cli db:migrate
```

5. Start the server:

```bash
npm run dev
```

Server will run on:

```
http://localhost:3000
```

---

## 📚 API Endpoints

### 🔹 Authors

#### Create Author

* **POST** `/authors`

```json
{
  "name": "Omar",
  "email": "omar@test.com"
}
```

---

#### Get All Authors

* **GET** `/authors`

---

#### Get Author by ID

* **GET** `/authors/:id`

---

#### Update Author

* **PUT** `/authors/:id`

```json
{
  "name": "Updated Name",
  "email": "updated@test.com"
}
```

---

#### Delete Author

* **DELETE** `/authors/:id`

---

### 🔹 Books

#### Create Book

* **POST** `/books`

```json
{
  "title": "Node Course",
  "description": "Backend basics",
  "authorId": 1
}
```

---

#### Get All Books

* **GET** `/books`

---

#### Get Book by ID

* **GET** `/books/:id`

---

#### Update Book

* **PUT** `/books/:id`

```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "authorId": 1
}
```

---

#### Delete Book

* **DELETE** `/books/:id`

---

## 🔗 Relationship

* One Author can have many Books
* Each Book belongs to one Author

---

## ✅ Notes

* The project uses SQLite, so no external database setup is required
* Data is stored locally in `database.sqlite`
* APIs were tested using Postman

---
