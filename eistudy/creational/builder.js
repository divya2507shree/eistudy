var Book = /** @class */ (function () {
    function Book(builder) {
        this.title = builder.title;
        this.author = builder.author;
        this.price = builder.price;
        this.rating = builder.rating;
    }
    Book.prototype.showDetails = function () {
        console.log("Book: ".concat(this.title));
        console.log("Author: ".concat(this.author));
        console.log("Price: $".concat(this.price));
        console.log("Rating: ".concat(this.rating, "/5"));
    };
    return Book;
}());
var BookBuilder = /** @class */ (function () {
    function BookBuilder() {
        this.title = "";
        this.author = "";
        this.price = 0;
        this.rating = 0;
    }
    BookBuilder.prototype.setTitle = function (title) {
        this.title = title;
        return this;
    };
    BookBuilder.prototype.setAuthor = function (author) {
        this.author = author;
        return this;
    };
    BookBuilder.prototype.setPrice = function (price) {
        this.price = price;
        return this;
    };
    BookBuilder.prototype.setRating = function (rating) {
        this.rating = rating;
        return this;
    };
    BookBuilder.prototype.build = function () {
        return new Book(this);
    };
    return BookBuilder;
}());
var book1 = new BookBuilder()
    .setTitle("A Murder on the Orient Express")
    .setAuthor("Agatha Christie")
    .setPrice(120)
    .setRating(4.3)
    .build();
var book2 = new BookBuilder()
    .setTitle("It start wiht us")
    .setAuthor("Cooleen Hoover")
    .setPrice(156)
    .setRating(5)
    .build();
book1.showDetails();
book2.showDetails();
