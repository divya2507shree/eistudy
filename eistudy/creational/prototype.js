var game = /** @class */ (function () {
    function game(Name, heart) {
        if (heart === void 0) { heart = 3; }
        this.Name = Name;
        this.heart = heart;
        this.coins = 0;
    }
    game.prototype.collect = function () {
        var coinsthislevel = Math.floor(Math.random() * 11);
        if (coinsthislevel === 0) {
            this.heart--;
            console.log("".concat(this.Name, " collected 0 coins! lost a heart. Heart left:").concat(this.heart));
        }
        else {
            this.coins += coinsthislevel;
            console.log("".concat(this.Name, " collected ").concat(coinsthislevel, " coins this level"));
        }
    };
    game.prototype.showStatus = function () {
        console.log("\n".concat(this.Name, " has ").concat(this.coins, " coins and ").concat(this.heart, " lives remaining."));
    };
    return game;
}());
var Game = new game("Divya");
for (var level = 1; level <= 7; level++) {
    if (Game.heart <= 0) {
        console.log("\n game over! you lost all your heart");
        break;
    }
    console.log("\n level ".concat(level, ":"));
    Game.collect();
}
Game.showStatus();
