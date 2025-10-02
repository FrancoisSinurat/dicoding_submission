// Do your work here...
let books = [];
let isEditing = false;
let editingBookId = null;


document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('bookForm');
  const searchForm = document.getElementById('searchBook');

  form.addEventListener('submit', AddBook);
  searchForm.addEventListener('submit', SearchBook);

  loadBooksFromStorage();  
  renderBooks();
});


function saveBooksToStorage() {
  localStorage.setItem('BOOKS_DATA', JSON.stringify(books));
}

function loadBooksFromStorage() {
  const storedBooks = localStorage.getItem('BOOKS_DATA');
  if (storedBooks) {
    books = JSON.parse(storedBooks);
  }
}


function AddBook(event) {
  event.preventDefault();

  const title = document.getElementById('bookFormTitle').value;
  const author = document.getElementById('bookFormAuthor').value;
  const year = parseInt(document.getElementById('bookFormYear').value);
  const isComplete = document.getElementById('bookFormIsComplete').checked;

  if (isEditing) {
    // Edit buku
    const bookIndex = books.findIndex(b => b.id === editingBookId);
    if (bookIndex !== -1) {
      books[bookIndex] = { id: editingBookId, title, author, year, isComplete };
    }

    isEditing = false;
    editingBookId = null;
    document.getElementById('bookFormSubmit').textContent = 'Masukkan Buku ke rak Belum selesai dibaca';
  } else {
    // Tambah buku baru
    const newBook = {
      id: +new Date(),
      title,
      author,
      year,
      isComplete
    };
    books.push(newBook);
  }

  saveBooksToStorage();
  renderBooks();
  event.target.reset();
}


function renderBooks() {
  const incompleteContainer = document.getElementById('incompleteBookList');
  const completeContainer = document.getElementById('completeBookList');

  incompleteContainer.innerHTML = '';
  completeContainer.innerHTML = '';

  books.forEach(book => {
    const bookElement = createBookData(book);
    if (book.isComplete) {
      completeContainer.appendChild(bookElement);
    } else {
      incompleteContainer.appendChild(bookElement);
    }
  });
}

function createBookData(book) {
  const bookContainer = document.createElement('div');
  bookContainer.setAttribute('data-bookid', book.id);
  bookContainer.setAttribute('data-testid', 'bookItem');

  const title = document.createElement('h3');
  title.setAttribute('data-testid', 'bookItemTitle');
  title.textContent = book.title;

  const author = document.createElement('p');
  author.setAttribute('data-testid', 'bookItemAuthor');
  author.textContent = `Penulis: ${book.author}`;

  const year = document.createElement('p');
  year.setAttribute('data-testid', 'bookItemYear');
  year.textContent = `Tahun: ${book.year}`;

  const completeBtn = document.createElement('button');
  completeBtn.setAttribute('data-testid', 'bookItemIsCompleteButton');
  completeBtn.textContent = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';
  completeBtn.addEventListener('click', () => toggleBookComplete(book.id));

  const deleteBtn = document.createElement('button');
  deleteBtn.setAttribute('data-testid', 'bookItemDeleteButton');
  deleteBtn.textContent = 'Hapus Buku';
  deleteBtn.addEventListener('click', () => deleteBook(book.id));

    const editBtn = document.createElement('button');
    editBtn.setAttribute('data-testid', 'bookItemEditButton');
    editBtn.textContent = 'Edit Buku';
    editBtn.addEventListener('click', () => editBook(book.id));

  const actionDiv = document.createElement('div');
  actionDiv.append(completeBtn, deleteBtn, editBtn);


  bookContainer.append(title, author, year, actionDiv);
  return bookContainer;
}

function toggleBookComplete(bookId) {
  const book = books.find(b => b.id === bookId);
  if (book) {
    book.isComplete = !book.isComplete;
    saveBooksToStorage(); 
    renderBooks();
  }
}

function editBook(bookId) {
  const book = books.find(b => b.id === bookId);
  if (!book) return;

  document.getElementById('bookFormTitle').value = book.title;
  document.getElementById('bookFormAuthor').value = book.author;
  document.getElementById('bookFormYear').value = book.year;
  document.getElementById('bookFormIsComplete').checked = book.isComplete;

  document.getElementById('bookFormSubmit').textContent = 'Update Buku';
  isEditing = true;
  editingBookId = book.id;

  // Scroll ke atas 
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


function deleteBook(bookId) {
  books = books.filter(b => b.id !== bookId);
  saveBooksToStorage(); 
  renderBooks();
}


function SearchBook(event) {
  event.preventDefault();
  const query = document.getElementById('searchBookTitle').value.toLowerCase();

  const filteredBooks = books.filter(book => book.title.toLowerCase().includes(query));

  const incompleteContainer = document.getElementById('incompleteBookList');
  const completeContainer = document.getElementById('completeBookList');

  incompleteContainer.innerHTML = '';
  completeContainer.innerHTML = '';

  filteredBooks.forEach(book => {
    const bookElement = createBookData(book);
    if (book.isComplete) {
      completeContainer.appendChild(bookElement);
    } else {
      incompleteContainer.appendChild(bookElement);
    }
  });
}
