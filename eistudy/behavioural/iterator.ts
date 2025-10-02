interface PerfumeIterator {
  hasNext(): number;
  next(): Perfume;
}
class Perfume {
  constructor(public name: string, public price: number) {}
}
class CollectionIterator implements PerfumeIterator {
  private index: number = 0;
  constructor(private perfumes: Perfume[]) {}
  hasNext(): number {
    return this.index < this.perfumes.length ? 1 : 0;
  }
  next(): Perfume {
    return this.perfumes[this.index++];
  }
}
class collection {
  private perfumes: Perfume[] = [];
  addPerfume(p: Perfume) {
    this.perfumes.push(p);
  }
  createIterator(): PerfumeIterator {
    return new CollectionIterator(this.perfumes);
  }
}
const perfumes = new collection();
perfumes.addPerfume(new Perfume("Chanel No.5", 5000));
perfumes.addPerfume(new Perfume("Dior Sauvage", 6000));
perfumes.addPerfume(new Perfume("Gucci Bloom", 4500));
const iterator = perfumes.createIterator();
while (iterator.hasNext() === 1) {
  const p = iterator.next();
  console.log(`Perfume: ${p.name}, Price: ${p.price}`);
}
