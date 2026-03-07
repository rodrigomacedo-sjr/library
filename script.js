const myLibrary = [];

function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor.");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = Boolean(read);
}

function toggleReadStatus(id) {
  for (const book of myLibrary) {
    if (book.id === id) {
      book.read = !book.read;
      return true;
    }
  }
  return false;
}

function addBook(data) {
  const book = new Book(data.title, data.author, data.pages, data.read);
  myLibrary.push(book);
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

var bookList = document.getElementById("book-list");

function displayBooks() {
  for (const book of myLibrary) {
    var div = document.createElement("div");
    div.innerHTML = `
      <div class="book-card" id=${book.id} data-id=${book.id}>
        <h2>Title: ${book.title}</h2>
        <h3>Author: ${book.author}</h2>
        <h4>${book.pages} pages</h4>
        <h5>Read: ${book.read ? "Yes" : "No"}</h5>
          <button class="toggle-read-button">Read?</button>
          <button class="delete-button">Delete</button>
      </div>
    `;
    bookList.appendChild(div);
  }
}

document.addEventListener("DOMContentLoaded", displayBooks);

function visualUpdateList() {
  bookList.replaceChildren();
  displayBooks();
}

var addBookForm = document.getElementById("new-book-form");
addBookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(event.target);

  const formObj = Object.fromEntries(formData.entries());

  addBook(formObj);

  var popup = document.getElementById("new-book-popup");
  popup.togglePopover();

  event.target.reset();

  visualUpdateList();
});

bookList.addEventListener("click", (event) => {
  if (!event.target.matches(".delete-button")) {
    return;
  }

  const card = event.target.closest(".book-card");

  removeBook(card.dataset.id);

  visualUpdateList();
});

bookList.addEventListener("click", (event) => {
  if (!event.target.matches(".toggle-read-button")) {
    return;
  }

  const card = event.target.closest(".book-card");

  toggleReadStatus(card.dataset.id);

  visualUpdateList();
});
