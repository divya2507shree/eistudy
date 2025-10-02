enum Direction { N = "N", E = "E", S = "S", W = "W" 
}
class Position {
    constructor(public x: number, public y: number) {}
    equals(pos: Position) { return (this.x === pos.x && this.y === pos.y) ? 1 : 0; 

    }
}
class Rover {
    constructor(public pos: Position, public dir: Direction) {}
    turnLeft() {
        const map: Record<Direction, Direction> = { N: Direction.W, W: Direction.S, S: Direction.E, E: Direction.N };
        this.dir = map[this.dir];
    }
turnRight() {
        const map: Record<Direction, Direction> = { N: Direction.E, E: Direction.S, S: Direction.W, W: Direction.N };
        this.dir = map[this.dir];
    }
move(grid: Grid) {
        const moves: Record<Direction, Position> = {
            N: new Position(this.pos.x, this.pos.y + 1),
            E: new Position(this.pos.x + 1, this.pos.y),
            S: new Position(this.pos.x, this.pos.y - 1),
            W: new Position(this.pos.x - 1, this.pos.y),
        };
        const newPos = moves[this.dir];
        const blocked = grid.checkBounds(newPos) === 1 || grid.checkObstacle(newPos) === 1 ? 1 : 0;
        if (blocked === 0) this.pos = newPos;
        else console.log(`Move blocked at (${newPos.x}, ${newPos.y})`);
    }
finalPosition() {
        console.log(`Final Position: (${this.pos.x}, ${this.pos.y}, ${this.dir})`);
    }
statusReport() {
        console.log(`Status Report: "Rover is at (${this.pos.x}, ${this.pos.y}) facing ${this.dir}. No Obstacles detected."`);
    }
}
class GridComponent { constructor(public pos: Position) {} 
}
class Obstacle extends GridComponent {}
class Grid {
    obstacles: Obstacle[] = [];
    constructor(public width: number, public height: number) {}
    addObstacle(o: Obstacle) { this.obstacles.push(o); 

    }
    checkBounds(pos: Position) {
        if (pos.x < 0 || pos.x >= this.width) return 1;
        if (pos.y < 0 || pos.y >= this.height) return 1;
        return 0;
    }
    checkObstacle(pos: Position) {
        for (let o of this.obstacles) {
            if (o.pos.equals(pos) === 1) return 1;
        }
        return 0;
    }
}
interface Command { execute(): void; }
class MoveCommand implements Command { constructor(private r: Rover, private g: Grid) {} execute() { this.r.move(this.g); 
} 
}
class LeftCommand implements Command { constructor(private r: Rover) {} execute() { this.r.turnLeft(); 
}
 }
class RightCommand implements Command { constructor(private r: Rover) {} execute() { this.r.turnRight(); 
} 
}
class Invoker {
    commands: Command[] = [];
    addCommand(c: Command) { this.commands.push(c); }
    executeCommands() { this.commands.forEach(c => c.execute()); this.commands = [];
     }
}
const grid = new Grid(10, 10);
grid.addObstacle(new Obstacle(new Position(2, 2)));
grid.addObstacle(new Obstacle(new Position(3, 5)));
const rover = new Rover(new Position(0, 0), Direction.N);
const invoker = new Invoker();
const commands: Command[] = [
    new MoveCommand(rover, grid),
    new MoveCommand(rover, grid),
    new RightCommand(rover),
    new MoveCommand(rover, grid),
    new LeftCommand(rover),
    new MoveCommand(rover, grid),
];
commands.forEach(c => invoker.addCommand(c));
invoker.executeCommands();
rover.finalPosition();
rover.statusReport();
