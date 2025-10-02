interface Flower {
  getName(): string;
  getPrice(): number;
}
class Rose implements Flower {
  constructor(private price: number) {}
  getName() {
    return "Rose";
  }
  getPrice() {
    return this.price;
  }
}
class camellia{
  constructor(public costInDollars: number) {}
}
class camelliaAdapter implements Flower {
  constructor(private Camellia: camellia) {}
  getName() {
    return "Orchid (Imported)";
  }
  getPrice() {
    return this.Camellia.costInDollars * 88.78;
  }
}
class FlowerShop {
  sell(flower: Flower) {
    console.log(`Selling ${flower.getName()} at price ${flower.getPrice()}`);
  }
}
const shop = new FlowerShop();
shop.sell(new Rose(200)); // Local flower
shop.sell(new camelliaAdapter(new camellia(5)));
