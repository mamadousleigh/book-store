// book constructor
class Book {
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
  }
}

// ui constructor
class UI {
  // constructor() { }
  // showalert()
  showAlert(message, className) {
    //create a div
    const div = document.createElement('div');
    // add a class
    div.className = `alert ${className}`;
    div.appendChild(document.createTextNode(message));
    // get the parent
    const container = document.querySelector('.container');
    const form = document.querySelector('#book-form');
    // insert divand form before container
    container.insertBefore(div, form);
    // settimeout
    setTimeout(function () {
      document.querySelector('.alert').remove();
    }, 2000);
  }
  // clear fields
  clearFields() {
    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
    document.getElementById('isbn').value = '';
  }
  // addbooktolist
  addBookToList(book) {
    const list = document.getElementById('book-list');
    const row = document.createElement('tr');
    row.innerHTML = `
 <td>${book.title}</td>
 <td>${book.author}</td>
 <td>${book.isbn}</td>
 <td><a href="#" class="delete">X<a></td>
 `;
    list.appendChild(row);
  }
  // delete items
  delete(target) {
    if (target.className === 'delete') {
      target.parentElement.parentElement.remove();
    }
  }
}
// local storage class
class store{
  static getBooks(){
    
  }
  static displayBook(){
    
  }
  static addBook(){

  }
  static removeBook(){

  }
}


// add event listiners
document.getElementById('book-form').addEventListener('submit',function(e){
  const title=document.getElementById('title').value;
  const author=document.getElementById('author').value;
  const isbn=document.getElementById('isbn').value;

  // intantaite book
  const book=new Book(title,author,isbn);

  // intantaite ui
  const ui=new UI();
  // validate book
  if(title===''||author===''||isbn===''){
    ui.showAlert('please add a book','error');
    // ui.setTimeOut();
  }else{
    // adddbooktolist
  ui.addBookToList(book);
  // Store book
  store.addBook(book);
  // show success
  ui.showAlert('Book Added','success');
  // clear filed
  ui.clearFields();
  }

  e.preventDefault();
});

// event listeners for delete
document.getElementById('book-list').addEventListener('click',function(e){
 // intantaite ui
 const ui=new UI();
 ui.delete(e.target);
// show alert
ui.showAlert('Book Removed','success')
  e.preventDefault();
})