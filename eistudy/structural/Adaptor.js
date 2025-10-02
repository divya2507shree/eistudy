var Rose = /** @class */ (function () {
    function Rose(price) {
        this.price = price;
    }
    Rose.prototype.getName = function () {
        return "Rose";
    };
    Rose.prototype.getPrice = function () {
        return this.price;
    };
    return Rose;
}());
var camellia = /** @class */ (function () {
    function camellia(costInDollars) {
        this.costInDollars = costInDollars;
    }
    return camellia;
}());
var camelliaAdapter = /** @class */ (function () {
    function camelliaAdapter(orchid) {
        this.orchid = orchid;
    }
    camelliaAdapter.prototype.getName = function () {
        return "Orchid (Imported)";
    };
    camelliaAdapter.prototype.getPrice = function () {
        return this.orchid.costInDollars * 88.78;
    };
    return camelliaAdapter;
}());
var FlowerShop = /** @class */ (function () {
    function FlowerShop() {
    }
    FlowerShop.prototype.sell = function (flower) {
        console.log("Selling ".concat(flower.getName(), " at price ").concat(flower.getPrice()));
    };
    return FlowerShop;
}());
var shop = new FlowerShop();
shop.sell(new Rose(200)); // Local flower
shop.sell(new camelliaAdapter(new camellia(5)));
