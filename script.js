class Book {
  constructor(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = Boolean(read);
  }

  toggleReadStatus() {
    this.read = !this.read;
  }
}

class Library {
  static #books = [];

  static getBooks() {
    return Library.#books;
  }

  static getSize() {
    return Library.#books.length;
  }

  static addBook(data) {
    const book = new Book(data.title, data.author, data.pages, data.read);
    Library.#books.push(book);
  }

  static removeBook(id) {
    let idx = Library.#books.findIndex((element) => element.id === id);

    if (idx === -1) {
      return false;
    }

    Library.#books.splice(idx, 1);

    return true;
  }

  static toggleReadStatus(id) {
    for (const book of Library.#books) {
      if (book.id === id) {
        book.toggleReadStatus();
        return true;
      }
    }
    return false;
  }
}

class Render {
  static bookList = document.getElementById("book-list");

  static displayBooks() {
    for (const book of Library.getBooks()) {
      var div = document.createElement("div");
      div.innerHTML = `
      <div class="book-card" id=${book.id} data-id=${book.id}>
        <div class="split">
          <h2>${book.title}</h2>

          <button class="card-button delete-button">♻</button>
        </div>
        <h3>by ${book.author}</h3>
        <h4>${book.pages} pages</h4>
        <div class="check">
            <h3>${book.read ? "Read" : "Not Read"}</h3>
          <button class="${book.read ? "read" : "not-read"} card-button toggle-read-button">
                ${book.read ? "✓" : "✘"}
          </button>
        </div>
      </div>
    `;
      Render.bookList.appendChild(div);
    }
  }

  static visualUpdateList() {
    Render.bookList.replaceChildren();
    Render.displayBooks();
  }

  static setup() {
    document.addEventListener("DOMContentLoaded", Render.displayBooks);

    var addBookForm = document.getElementById("new-book-form");
    addBookForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const form = event.target;
      const inputs = {};
      inputs["title"] = form.querySelector("#title");
      inputs["author"] = form.querySelector("#author");
      inputs["pages"] = form.querySelector("#pages");
      inputs["read"] = form.querySelector("#read");

      for (const input in inputs) {
        inputs[input].setCustomValidity("");
      }

      if (inputs["pages"].value < 0) {
        inputs["pages"].setCustomValidity(
          "book needs to have at least 1 page!!",
        );
      }

      if (inputs["author"].value.toLowerCase() == "JK Rowling".toLowerCase()) {
        inputs["author"].setCustomValidity(
          "tell me an author that doesn't suck!!",
        );
      }

      if (!form.checkValidity()) {
        let errormsg = "this s*** is NOT valid!\n";
        for (const input in inputs) {
          if (!inputs[input].validity.valid) {
            errormsg += inputs[input].validationMessage + "\n";
          }
        }
        alert(errormsg);
        return;
      }

      const formData = new FormData(event.target);

      const formObj = Object.fromEntries(formData.entries());

      Library.addBook(formObj);

      var popup = document.getElementById("new-book-popup");
      popup.togglePopover();

      event.target.reset();

      Render.visualUpdateList();
    });

    Render.bookList.addEventListener("click", (event) => {
      if (!event.target.matches(".delete-button")) {
        return;
      }

      const card = event.target.closest(".book-card");

      Library.removeBook(card.dataset.id);

      Render.visualUpdateList();
    });

    Render.bookList.addEventListener("click", (event) => {
      if (!event.target.matches(".toggle-read-button")) {
        return;
      }

      const card = event.target.closest(".book-card");

      Library.toggleReadStatus(card.dataset.id);

      Render.visualUpdateList();
    });

    const samples = [
      { title: "The Hobbit", author: "J.R.R. Tolkien", pages: 310, read: true },
      { title: "1984", author: "George Orwell", pages: 328, read: true },
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        pages: 208,
        read: true,
      },
      { title: "Dune", author: "Frank Herbert", pages: 412, read: false },
      {
        title: "Meditations",
        author: "Marcus Aurelius",
        pages: 254,
        read: true,
      },
      { title: "The Shining", author: "Stephen King", pages: 447, read: false },
      {
        title: "Neuromancer",
        author: "William Gibson",
        pages: 271,
        read: true,
      },
      { title: "Sapiens", author: "Yuval Noah Harari", pages: 443, read: true },
      { title: "Foundation", author: "Isaac Asimov", pages: 255, read: false },
      {
        title: "Steve Jobs",
        author: "Walter Isaacson",
        pages: 656,
        read: false,
      },
    ];

    samples.forEach((data) => Library.addBook(data));
  }
}

Render.setup();
