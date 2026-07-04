function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read; 
}

Book.prototype.info = function() { 
    return (`${title} by ${author}, ${pages} pages, 
      ${this.read == true ? "is read" : "not finished yet"} `)
}