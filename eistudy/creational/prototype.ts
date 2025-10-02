class game{
    Name: string;
    heart: number;
    coins: number;
    constructor(Name: string, heart: number=3)
    {
        this.Name= Name;
        this.heart= heart;
        this.coins= 0;
    }
        collect(){
           let coinsthislevel = Math.floor(Math.random()*11);
           if(coinsthislevel === 0){
            this.heart--;
            console.log(`${this.Name} collected 0 coins! lost a heart. Heart left:${this.heart}`);
           }
           else{
            this.coins+=coinsthislevel;
            console.log(`${this.Name} collected ${coinsthislevel} coins this level`);
           }
        }
        showStatus(){
            console.log(`\n${this.Name} has ${this.coins} coins and ${this.heart} lives remaining.`)
        }
    }
    let Game = new game("Divya");
    for(let level = 1;level <=7; level++){
        if(Game.heart<=0){
            console.log("\n game over! you lost all your heart");
            break;
        }
        console.log(`\n level ${level}:`);
        Game.collect();
    }
    Game.showStatus();