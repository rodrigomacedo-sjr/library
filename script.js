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

function displayBooks() {
  var bookList = document.getElementById("bookList");
  for (const book of myLibrary) {
    var div = document.createElement("div");
    div.innerHTML = `
      <div id=${book.id}>
        <h2>Title: ${book.title}</h2>
        <h3>Author: ${book.author}</h2>
        <h4>${book.pages} pages</h4>
        <h5>Read: ${book.read ? "Yes" : "No"}</h5>
      </div>
    `;
    bookList.appendChild(div);
  }
}

document.addEventListener("DOMContentLoaded", displayBooks)


// -------------------- TEMPORARY TEST ONLY BEGIN ---------------------
addBook({
  "title": "test1",
  "author": "test guy1",
  "pages": 235,
  "read": true
});

addBook({
  "title": "test2",
  "author": "test guy2",
  "pages": 325,
  "read": false
});

addBook({
  "title": "test3",
  "author": "test guy3",
  "pages": 523,
  "read": true
});

// -------------------- TEMPORARY TEST ONLY END ---------------------
