import P5 from "p5";
import type {IBody} from "./IBody";
import type {IRocket} from "./IRocket";
import type {IShip} from "./IShip";

export interface IAsteroid extends IBody {
    distanceSquared: number,
    collide(sketch: P5, rockets: IRocket[]): number,
    damage(hit: number): boolean
    hitMe(sketch: P5, me: IShip): boolean
    draw(sketch: P5): void
}
