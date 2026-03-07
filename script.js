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

var bookList = document.getElementById("book-list");

function displayBooks() {
  for (const book of myLibrary) {
    var div = document.createElement("div");
    div.innerHTML = `
      <div class="book-card" id=${book.id}>
        <h2>Title: ${book.title}</h2>
        <h3>Author: ${book.author}</h2>
        <h4>${book.pages} pages</h4>
        <h5>Read: ${book.read ? "Yes" : "No"}</h5>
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
})

function removeBook(id) {
  var thisDiv = document.getElementById(id);
  thisDiv.remove();
}

bookList.addEventListener("click", (event) => {
  console.log(event.target);
  console.log(event.target.matches(".delete-button"));
  if (!event.target.matches(".delete-button")) {
    return;
  }

  const card = event.target.closest(".book-card");
  console.log(card);

  card.remove();
})
