# Library System Design Solutions

### 📚 1. Three pieces of data to store for each book:
- ISBN (unique identifier for each book)
- Title and Author
- Current status (available/borrowed)

### 🚫 2. How to prevent the same book from being borrowed twice:
To prevent the same book from being borrowed twice, I would need to implement checks at both the frontend and backend. On the frontend, when a user searches for or selects a book, I would check the book’s availability status (fetched from the backend) and disable or hide the “Borrow” button if the book is already checked out. 

On the backend, I would implement a stricter rule in the borrow-book API: before creating a borrowing record, I would query the database to confirm that the book is currently marked as available (e.g, status = 'Available'). If it’s already checked out, I would return an error response to the frontend showing that the book is already borrowed.

### 📈 3. Scaling to 10,000 books and 1,000 users — what needs to change:
If the library system scaled to 10,000 books and 1,000 users, I would focus on optimizing both the data design and system infrastructure to handle the increased load efficiently. On the database, I would ensure proper indexing on frequently queried fields to speed up searches and borrowing checks. 

I would also implement pagination and filtering in API endpoints so that large lists (like all books) are not sent to the client at once. 

For the frontend, I would implement caching to improve performance and reduce unnecessary API calls when dealing with a large dataset of 10,000 books. This means storing frequently accessed data, such as the full book catalog, in the browser. I would also use client-side data fetching libraries like React Query.

In terms of infrastructure, I would deploy the backend on a server or platform that supports horizontal scaling to handle concurrent requests. 

### 🔄 4. Store book info and borrowing record together or separately — why?
I would store book information and borrowing records separately, but link them through a relationship such as a book ID. This is because book details (title, author, ISBN, category) don't change oftenly therefore should exist in a dedicated Books table, while borrowing records (who borrowed the book, when it was borrowed, due date, return date) are dynamic and change every time someone borrows a book. 

Keeping them separate improves data integrity, because the book info is not duplicated every time it’s borrowed. Also, storing the books separarely improves storage efficiency since there is only one copy of the book info. 

Linking the two with a unique identifier makes querying either books or borrowing records easily. Storing them together would lead to redundancy, making updates harder (e.g, correcting a book title would require changing it in every borrowing record).