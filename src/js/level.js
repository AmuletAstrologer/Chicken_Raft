// maak hier een level
import { Scene } from "excalibur";
import { Background } from "./background";
import { Chicken } from "./chicken";
import { Hat } from "./hat";
import { Tree } from "./tree";


export class Level extends Scene {

    onInitialize(engine) { 

        const background = new Background
        this.add(background)

        const tree = new Tree
        this.add(tree)

        const chicken = new Chicken
        this.add(chicken)

    }

}