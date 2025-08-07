# Book Manager REST API

This is a simple REST API built using Node.js and Express.js to manage a list of books stored in memory (no database required).

---

## Tech Stack

- Node.js
- Express.js
- Postman (for testing)

---

## How to Run the Project

1. Clone or download this repository.
2. Open terminal inside the project folder.
3. Install dependencies:
   ```bash
   npm install

# Start the server:
node server.js

# Open your browser or Postman and go to:

http://localhost:3000

API Endpoints
1. GET / – Welcome Message
Returns a welcome message in plain text.

![GET /](./screenshots/get-root.png)

2. GET /books – Retrieve All Books
Returns all books in JSON format.

![GET /books](./screenshots/get-books.png)

3. POST /books – Add a New Book
Adds a new book using a JSON request body.

![POST /books](./screenshots/post-books.png)

4. PUT /books/:id – Update a Book
Updates an existing book's title and/or author using ID.

![PUT /books/:id](./screenshots/put-books.png)

5. DELETE /books/:id – Delete a Book
Deletes a book by its ID.

![DELETE /books/:id](./screenshots/delete-books.png)

# Project Structure
book-manager-api/
├── server.js
├── package.json
├── README.md
└── screenshots/
    ├── get-root.png
    ├── get-books.png
    ├── post-books.png
    ├── put-books.png
    └── delete-books.png


## Author

Lavanya Jain  
Web Development Intern – Internship Task 3