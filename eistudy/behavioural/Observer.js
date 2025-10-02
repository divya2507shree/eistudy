var DogBreedRegistry = /** @class */ (function () {
    function DogBreedRegistry() {
        this.dogLovers = [];
    }
    DogBreedRegistry.prototype.subscribe = function (d) {
        this.dogLovers.push(d);
    };
    DogBreedRegistry.prototype.unsubscribe = function (d) {
        this.dogLovers = this.dogLovers.filter(function (l) { return l !== d; });
    };
    DogBreedRegistry.prototype.addBreed = function (breed) {
        console.log("New dog breed registered: ".concat(breed));
        this.notify(breed);
    };
    DogBreedRegistry.prototype.notify = function (breed) {
        for (var _i = 0, _a = this.dogLovers; _i < _a.length; _i++) {
            var d = _a[_i];
            d.update(breed);
        }
    };
    return DogBreedRegistry;
}());
var Dog = /** @class */ (function () {
    function Dog(name) {
        this.name = name;
    }
    Dog.prototype.update = function (breed) {
        console.log("".concat(this.name, " got notified: New dog breed - ").concat(breed));
    };
    return Dog;
}());
var registry = new DogBreedRegistry();
var lover1 = new Dog("Harsha");
var lover2 = new Dog("Abu");
var lover3 = new Dog("Divya");
registry.subscribe(lover1);
registry.subscribe(lover2);
registry.subscribe(lover3);
registry.addBreed("Golden Retriever");
registry.addBreed("German Shepherd");
registry.addBreed("Beagle");
