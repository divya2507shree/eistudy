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
var Direction;
(function (Direction) {
    Direction["N"] = "N";
    Direction["E"] = "E";
    Direction["S"] = "S";
    Direction["W"] = "W";
})(Direction || (Direction = {}));
var Position = /** @class */ (function () {
    function Position(x, y) {
        this.x = x;
        this.y = y;
    }
    Position.prototype.equals = function (pos) {
        return (this.x === pos.x && this.y === pos.y) ? 1 : 0;
    };
    return Position;
}());
var Rover = /** @class */ (function () {
    function Rover(pos, dir) {
        this.pos = pos;
        this.dir = dir;
    }
    Rover.prototype.turnLeft = function () {
        var map = { N: Direction.W, W: Direction.S, S: Direction.E, E: Direction.N };
        this.dir = map[this.dir];
    };
    Rover.prototype.turnRight = function () {
        var map = { N: Direction.E, E: Direction.S, S: Direction.W, W: Direction.N };
        this.dir = map[this.dir];
    };
    Rover.prototype.move = function (grid) {
        var moves = {
            N: new Position(this.pos.x, this.pos.y + 1),
            E: new Position(this.pos.x + 1, this.pos.y),
            S: new Position(this.pos.x, this.pos.y - 1),
            W: new Position(this.pos.x - 1, this.pos.y),
        };
        var newPos = moves[this.dir];
        var blocked = grid.checkBounds(newPos) === 1 || grid.checkObstacle(newPos) === 1 ? 1 : 0;
        if (blocked === 0)
            this.pos = newPos;
        else
            console.log("Move blocked at (".concat(newPos.x, ", ").concat(newPos.y, ")"));
    };
    Rover.prototype.finalPosition = function () {
        console.log("Final Position: (".concat(this.pos.x, ", ").concat(this.pos.y, ", ").concat(this.dir, ")"));
    };
    Rover.prototype.statusReport = function () {
        console.log("Status Report: \"Rover is at (".concat(this.pos.x, ", ").concat(this.pos.y, ") facing ").concat(this.dir, ". No Obstacles detected.\""));
    };
    return Rover;
}());
var GridComponent = /** @class */ (function () {
    function GridComponent(pos) {
        this.pos = pos;
    }
    return GridComponent;
}());
var Obstacle = /** @class */ (function (_super) {
    __extends(Obstacle, _super);
    function Obstacle() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return Obstacle;
}(GridComponent));
var Grid = /** @class */ (function () {
    function Grid(width, height) {
        this.width = width;
        this.height = height;
        this.obstacles = [];
    }
    Grid.prototype.addObstacle = function (o) {
        this.obstacles.push(o);
    };
    Grid.prototype.checkBounds = function (pos) {
        if (pos.x < 0 || pos.x >= this.width)
            return 1;
        if (pos.y < 0 || pos.y >= this.height)
            return 1;
        return 0;
    };
    Grid.prototype.checkObstacle = function (pos) {
        for (var _i = 0, _a = this.obstacles; _i < _a.length; _i++) {
            var o = _a[_i];
            if (o.pos.equals(pos) === 1)
                return 1;
        }
        return 0;
    };
    return Grid;
}());
var MoveCommand = /** @class */ (function () {
    function MoveCommand(r, g) {
        this.r = r;
        this.g = g;
    }
    MoveCommand.prototype.execute = function () {
        this.r.move(this.g);
    };
    return MoveCommand;
}());
var LeftCommand = /** @class */ (function () {
    function LeftCommand(r) {
        this.r = r;
    }
    LeftCommand.prototype.execute = function () {
        this.r.turnLeft();
    };
    return LeftCommand;
}());
var RightCommand = /** @class */ (function () {
    function RightCommand(r) {
        this.r = r;
    }
    RightCommand.prototype.execute = function () {
        this.r.turnRight();
    };
    return RightCommand;
}());
var Invoker = /** @class */ (function () {
    function Invoker() {
        this.commands = [];
    }
    Invoker.prototype.addCommand = function (c) { this.commands.push(c); };
    Invoker.prototype.executeCommands = function () {
        this.commands.forEach(function (c) { return c.execute(); });
        this.commands = [];
    };
    return Invoker;
}());
var grid = new Grid(10, 10);
grid.addObstacle(new Obstacle(new Position(2, 2)));
grid.addObstacle(new Obstacle(new Position(3, 5)));
var rover = new Rover(new Position(0, 0), Direction.N);
var invoker = new Invoker();
var commands = [
    new MoveCommand(rover, grid),
    new MoveCommand(rover, grid),
    new RightCommand(rover),
    new MoveCommand(rover, grid),
    new LeftCommand(rover),
    new MoveCommand(rover, grid),
];
commands.forEach(function (c) { return invoker.addCommand(c); });
invoker.executeCommands();
rover.finalPosition();
rover.statusReport();
