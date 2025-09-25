async function getBook(){
    let lib = await fetch("books.json");
    let books = await response.json();
    console.log("Retrieved: ", books);
}
getBook();

books.forEach(book=>{
    let title = book.title;
    let author = book.authors.name;
    let pname = book.publisher.name;
    let plocation = book.publisher.location;
    let year = book.year;
    let pages = book.details.pages;
    let isbn = book.details.isbn;
    let categories = book.categories;
    let online = book.availability.online;
    let library = book.availability.library;
})