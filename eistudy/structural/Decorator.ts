interface Book {
  getDetails(): string;
  getPrice(): number;
}
class BasicBook implements Book {
  constructor(
    private title: string,
    private author: string,
    private price: number,
    private rating: number
  ) {}
   getDetails(): string {
    return `Book: ${this.title}, Author: ${this.author}, Rating: ${this.rating}/5`;
  }
  getPrice(): number {
    return this.price;
  }
}
class BookDecorator implements Book {
  constructor(protected book: Book) {}
  getDetails(): string {
    return this.book.getDetails();
  }
  getPrice(): number {
    return this.book.getPrice();
  }
}
class GiftDecorator extends BookDecorator {
  getDetails() {
    return this.book.getDetails() + " + Gift Wrap";
  }
  getPrice() {
    return this.book.getPrice() + 50;
  }
}
class AutographDecorator extends BookDecorator {
  getDetails() {
    return this.book.getDetails() + " + Author Autograph";
  }
  getPrice() {
    return this.book.getPrice() + 100;
  }
}
let book1: Book = new BasicBook("The Alchemist", "Paulo Coelho", 300, 4.5);
let book2: Book = new BasicBook("A Murder on the Orient Express", "Agatha Christie", 250, 5);
book2 = new GiftDecorator(new AutographDecorator(book2));


console.log(book1.getDetails());
console.log("Final Price:", book1.getPrice());
console.log(book2.getDetails());
console.log("\nFinal Price:", book2.getPrice());
