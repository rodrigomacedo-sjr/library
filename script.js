const myLibrary = [];

function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor.");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

function addBook(book) {
  myLibrary.push(book);
}

function updateBook(id, updated) {
  for (const book of myLibrary) {
    if (book.id === id) {
      book.title = updated.title;
      book.author = updated.author;
      book.pages = updated.pages;
      book.read = updated.read;
      return true;
    }
  }
  return false;
}

function removeBook(id) {
  idx = -1;
  for (let i = 0; i < myLibrary.length; ++i) {
    if (myLibrary[i].id === id) {
      idx = i;
      break;
    }
  }

  if (idx === -1) {
    return false;
  }

  myLibrary.splice(idx, 1);

  return true;
}
