// client.js
const Library = require("./library.js");

async function run() {
  const library = new Library("mongodb://127.0.0.1:27017", "library", "books");

  let allBooks = [];
  try {
    // Read all books
    allBooks = await library.allBooks();
    console.log("\nAll Books in Library:");
    allBooks.forEach(book => console.log(`ID: ${book._id} | Title: ${book.title} | Copies: ${book.copies}`));
  } catch (error) {
    console.error("Error fetching all books:", error);
  }

  try {
    // create a new book
    const newBookInfo = {
      title: "New Book Title",
      author: "Author Name",
      copies: 1
    };
    const addedBook = await library.addBook(newBookInfo);
    console.log("\nBook successfully added:", addedBook.insertedId);

    // this adds the new book to the library
    allBooks.push({ ...newBookInfo, _id: addedBook.insertedId });
  } catch (error) {
    console.error("Error adding a new book:", error);
  }

  try {

    if (allBooks.length > 0) {
      const bookIdToUpdate = allBooks[0]._id.toString();
      const updatedInfo = { copies: 5 };
      await library.changeBook(bookIdToUpdate, updatedInfo);
      console.log(`\nBook with ID ${bookIdToUpdate} successfully updated.`);
    }
  } catch (error) {
    console.error("Error updating a book:", error);
  }

  try {
    // Remove or destroy the book by ID
    if (allBooks.length > 0) {
      const bookIdToRemove = allBooks[allBooks.length - 1]._id.toString();
      await library.removeBook(bookIdToRemove);
      console.log(`\nBook with ID ${bookIdToRemove} successfully removed.`);
    }
  } catch (error) {
    console.error("Error removing a book:", error);
  }

  try {
    // Close the database connection
    const client = await library.client();
    await client.close();
    console.log("\nDatabase connection closed.");
  } catch (error) {
    console.error("Error closing the database connection:", error);
  }
}

run().catch(err => console.error("Unexpected error:", err));
