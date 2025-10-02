var Perfume = /** @class */ (function () {
    function Perfume(name, price) {
        this.name = name;
        this.price = price;
    }
    return Perfume;
}());
var CollectionIterator = /** @class */ (function () {
    function CollectionIterator(perfumes) {
        this.perfumes = perfumes;
        this.index = 0;
    }
    CollectionIterator.prototype.hasNext = function () {
        return this.index < this.perfumes.length ? 1 : 0;
    };
    CollectionIterator.prototype.next = function () {
        return this.perfumes[this.index++];
    };
    return CollectionIterator;
}());
var collection = /** @class */ (function () {
    function collection() {
        this.perfumes = [];
    }
    collection.prototype.addPerfume = function (p) {
        this.perfumes.push(p);
    };
    collection.prototype.createIterator = function () {
        return new CollectionIterator(this.perfumes);
    };
    return collection;
}());
var perfumes = new collection();
perfumes.addPerfume(new Perfume("Chanel No.5", 5000));
perfumes.addPerfume(new Perfume("Dior Sauvage", 6000));
perfumes.addPerfume(new Perfume("Gucci Bloom", 4500));
var iterator = perfumes.createIterator();
while (iterator.hasNext() === 1) {
    var p = iterator.next();
    console.log("Perfume: ".concat(p.name, ", Price: ").concat(p.price));
}
