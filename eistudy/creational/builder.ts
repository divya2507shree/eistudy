class Book {
  title: string;
  author: string;
  price: number;
  rating: number;
constructor(builder: BookBuilder) {
    this.title = builder.title;
    this.author = builder.author;
    this.price = builder.price;
    this.rating = builder.rating;
  }

  showDetails() {
    console.log(`Book: ${this.title}`);
    console.log(`Author: ${this.author}`);
    console.log(`Price: $${this.price}`);
    console.log(`Rating: ${this.rating}/5`);
  }
}
class BookBuilder {
  title: string = "";
  author: string = "";
  price: number = 0;
  rating: number = 0;

  setTitle(title: string): BookBuilder{
    this.title = title;
    return this; 
  }

  setAuthor(author: string): BookBuilder {
    this.author = author;
    return this;
  }

  setPrice(price: number): BookBuilder {
    this.price = price;
    return this;
  }

  setRating(rating: number): BookBuilder {
    this.rating = rating;
    return this;
  }

  build(): Book {
    return new Book(this);
  }
}
let book1 = new BookBuilder()
  .setTitle("A Murder on the Orient Express")
  .setAuthor("Agatha Christie")
  .setPrice(120)
  .setRating(4.3)
  .build();

let book2 = new BookBuilder()
  .setTitle("It start wiht us")
  .setAuthor("Cooleen Hoover")
  .setPrice(156)
  .setRating(5)
  .build();
book1.showDetails();
book2.showDetails();
