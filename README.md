

# Library Management System API

## Project Description

This project is a Library Management System REST API built using Node.js, Express.js, and MongoDB. It allows users to manage books and library members through CRUD operations (Create, Read, Update, and Delete).

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Project Structure

```text
library-management-api/
├── config/
│   └── db.js
├── models/
│   ├── Book.js
│   └── Member.js
├── routes/
│   ├── bookRoutes.js
│   └── memberRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder:

```bash
cd library-management-api
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure your MongoDB connection:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

5. Start the server:

```bash
node server.js
```

The server runs at:

`http://localhost:5000`

## API Endpoints

### Books

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Create a new book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get a book by ID |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

**Book fields:**
- title
- author
- ISBN
- publishedYear
- availability

### Members

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/members` | Register a new member |
| GET | `/api/members` | Get all members |
| GET | `/api/members/:id` | Get a member by ID |
| PUT | `/api/members/:id` | Update a member |
| DELETE | `/api/members/:id` | Delete a member |

**Member fields:**
- name
- email
- phone

## Testing

All CRUD operations for Books and Members were tested using Postman.

The tests included:
- Creating books and members.
- Retrieving all records.
- Retrieving individual records by ID.
- Updating existing records.
- Deleting records.

## Knowledge Check

### 1. What is the difference between a collection and a document?

A **collection** is a group of related documents in MongoDB. A **document** is one individual record stored in a collection.

### 2. What is the difference between a schema and a model?

A **schema** defines the structure of a document, including its fields, data types, and validation rules.

A **model** is created from a schema and provides methods to create, read, update, and delete documents in the database.

### 3. Is `unique` a validator? What does it do?

No. `unique` is not a Mongoose validator. It creates a unique database index that prevents duplicate values in a field. If a duplicate value is inserted, MongoDB returns a duplicate-key error (E11000).

### 4. What does `findById()` return when nothing matches?

It returns `null` when no document matches the given ID.

### 5. Which options return the updated document and check the rules?

For `findByIdAndUpdate()`:

- `returnDocument: "after"` returns the updated document.
- `runValidators: true` applies schema validation rules during the update.

## Author

samrawit Alemshet
