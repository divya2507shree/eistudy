var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var BasicBook = /** @class */ (function () {
    function BasicBook(title, author, price, rating) {
        this.title = title;
        this.author = author;
        this.price = price;
        this.rating = rating;
    }
    BasicBook.prototype.getDetails = function () {
        return "Book: ".concat(this.title, ", Author: ").concat(this.author, ", Rating: ").concat(this.rating, "/5");
    };
    BasicBook.prototype.getPrice = function () {
        return this.price;
    };
    return BasicBook;
}());
var BookDecorator = /** @class */ (function () {
    function BookDecorator(book) {
        this.book = book;
    }
    BookDecorator.prototype.getDetails = function () {
        return this.book.getDetails();
    };
    BookDecorator.prototype.getPrice = function () {
        return this.book.getPrice();
    };
    return BookDecorator;
}());
var GiftDecorator = /** @class */ (function (_super) {
    __extends(GiftDecorator, _super);
    function GiftDecorator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    GiftDecorator.prototype.getDetails = function () {
        return this.book.getDetails() + " + Gift Wrap";
    };
    GiftDecorator.prototype.getPrice = function () {
        return this.book.getPrice() + 50;
    };
    return GiftDecorator;
}(BookDecorator));
var AutographDecorator = /** @class */ (function (_super) {
    __extends(AutographDecorator, _super);
    function AutographDecorator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    AutographDecorator.prototype.getDetails = function () {
        return this.book.getDetails() + " + Author Autograph";
    };
    AutographDecorator.prototype.getPrice = function () {
        return this.book.getPrice() + 100;
    };
    return AutographDecorator;
}(BookDecorator));
var book1 = new BasicBook("The Alchemist", "Paulo Coelho", 300, 4.5);
var book2 = new BasicBook("A Murder on the Orient Express", "Agatha Christie", 250, 5);
book2 = new GiftDecorator(new AutographDecorator(book2));
console.log(book1.getDetails());
console.log("Final Price:", book1.getPrice());
console.log(book2.getDetails());
console.log("\nFinal Price:", book2.getPrice());
