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
        <div class="split">
          <h2>${book.title}</h2>

          <button class="card-button delete-button">♻</button>
        </div>
        <h3>by ${book.author}</h2>
        <h4>${book.pages} pages</h4>
        <div class="check">
            <h3>${book.read ? "Read" : "Not Read"}</h5>
          <button class="${book.read ? "read" : "not-read"} card-button toggle-read-button">
                ${book.read ? "✓" : "✘"}
          </button>
        </div>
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

const samples = [
  { title: "The Hobbit", author: "J.R.R. Tolkien", pages: 310, read: true },
  { title: "1984", author: "George Orwell", pages: 328, read: true },
  { title: "The Alchemist", author: "Paulo Coelho", pages: 208, read: true },
  { title: "Dune", author: "Frank Herbert", pages: 412, read: false },
  { title: "Meditations", author: "Marcus Aurelius", pages: 254, read: true },
  { title: "The Shining", author: "Stephen King", pages: 447, read: false },
  { title: "Neuromancer", author: "William Gibson", pages: 271, read: true },
  { title: "Sapiens", author: "Yuval Noah Harari", pages: 443, read: true },
  { title: "Foundation", author: "Isaac Asimov", pages: 255, read: false },
  { title: "Steve Jobs", author: "Walter Isaacson", pages: 656, read: false },
];

samples.forEach((data) => addBook(data));
