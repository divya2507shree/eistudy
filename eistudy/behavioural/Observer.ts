interface DogBreed {
  update(breed: string): void;
}
class DogBreedRegistry {
  private dogLovers: DogBreed[] = [];
  subscribe(d: DogBreed) {
    this.dogLovers.push(d);
  }
  unsubscribe(d: DogBreed) {
    this.dogLovers = this.dogLovers.filter(l => l !== d);
  }
  addBreed(breed: string) {
    console.log(`New dog breed registered: ${breed}`);
    this.notify(breed);
  }
  private notify(breed: string) {
    for (const d of this.dogLovers) {
      d.update(breed);
    }
  }
}
class Dog implements DogBreed {
  constructor(private name: string) {}
  update(breed: string) {
    console.log(`${this.name} got notified: New dog breed - ${breed}`);
  }
}
const registry = new DogBreedRegistry();
const lover1 = new Dog("Harsha");
const lover2 = new Dog("Abu");
const lover3 = new Dog("Divya");
registry.subscribe(lover1);
registry.subscribe(lover2);
registry.subscribe(lover3);
registry.addBreed("Golden Retriever");
registry.addBreed("German Shepherd");
registry.addBreed("Beagle");
