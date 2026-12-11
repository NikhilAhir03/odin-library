const myLibrary = [];

// ===== Book constructor =====
function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

Book.prototype.info = function () {
  return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not read yet"}`;
};

// ===== Library data =====
function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  return book;
}

function removeBookFromLibrary(id) {
  const index = myLibrary.findIndex((book) => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
  }
}

function findBook(id) {
  return myLibrary.find((book) => book.id === id);
}

// ===== Display =====
const libraryContainer = document.querySelector("#library");
const summary = document.querySelector("#library-summary");

function createBookCard(book) {
  const card = document.createElement("article");
  card.classList.add("book-card");
  card.classList.toggle("is-read", book.read);
  card.dataset.id = book.id;

  const title = document.createElement("h3");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = `by ${book.author}`;

  const pages = document.createElement("p");
  pages.textContent = `${book.pages} pages`;

  const status = document.createElement("p");
  status.classList.add("status");
  status.textContent = book.read ? "Read" : "Not read yet";

  const buttons = document.createElement("div");
  buttons.classList.add("card-buttons");

  const toggleButton = document.createElement("button");
  toggleButton.classList.add("btn");
  toggleButton.dataset.action = "toggle";
  toggleButton.textContent = book.read ? "Mark as unread" : "Mark as read";

  const removeButton = document.createElement("button");
  removeButton.classList.add("btn", "btn-danger");
  removeButton.dataset.action = "remove";
  removeButton.textContent = "Remove";

  buttons.append(toggleButton, removeButton);
  card.append(title, author, pages, status, buttons);
  return card;
}

function displayBooks() {
  libraryContainer.textContent = "";

  if (myLibrary.length === 0) {
    const empty = document.createElement("p");
    empty.classList.add("empty-message");
    empty.textContent = "Your library is empty. Add a book to get started!";
    libraryContainer.appendChild(empty);
  }

  myLibrary.forEach((book) => {
    libraryContainer.appendChild(createBookCard(book));
  });

  const readCount = myLibrary.filter((book) => book.read).length;
  summary.textContent = `${myLibrary.length} books, ${readCount} read`;
}

// One listener handles the buttons on every card
libraryContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const id = button.closest(".book-card").dataset.id;

  if (button.dataset.action === "remove") {
    removeBookFromLibrary(id);
  } else if (button.dataset.action === "toggle") {
    findBook(id).toggleRead();
  }

  displayBooks();
});

// ===== New book dialog =====
const dialog = document.querySelector("#book-dialog");
const form = document.querySelector("#book-form");
const newBookButton = document.querySelector("#new-book-btn");
const cancelButton = document.querySelector("#cancel-btn");

newBookButton.addEventListener("click", () => {
  form.reset();
  dialog.showModal();
});

cancelButton.addEventListener("click", () => {
  dialog.close();
});

form.addEventListener("submit", (event) => {
  // Stop the form from trying to send data to a server
  event.preventDefault();

  // form.elements is used because form.title would give the form's own title attribute
  const fields = form.elements;
  addBookToLibrary(
    fields.title.value.trim(),
    fields.author.value.trim(),
    Number(fields.pages.value),
    fields.read.checked
  );

  displayBooks();
  dialog.close();
});

// ===== A few books to start with =====
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);
addBookToLibrary("Eloquent JavaScript", "Marijn Haverbeke", 472, false);
addBookToLibrary("The Pragmatic Programmer", "Andrew Hunt and David Thomas", 352, true);

displayBooks();
