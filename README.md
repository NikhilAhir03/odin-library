# Library

A small library app built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-library) JavaScript course.

## Features

- Books are stored as objects in an array, separate from how they're displayed
- Each book is created with a `Book` constructor and gets a unique id from `crypto.randomUUID()`
- Books are shown as cards
- **New Book** opens a form in a `<dialog>` to add a book (title, author, pages, read or not)
- Each card has a button to remove the book and a button to change its read status
- The read status is changed with a `Book.prototype.toggleRead` function

## Skills demonstrated

- Object constructors and prototypes
- Keeping data (the `myLibrary` array) separate from the display
- DOM manipulation and event delegation
- Data attributes to connect cards to book objects
- The `<dialog>` element and `event.preventDefault()`
