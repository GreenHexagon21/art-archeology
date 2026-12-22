import { TileStates } from "../enums/tile-states";
import { RandomPosition } from "./random-position";

export interface Artifact {
    imageSrc: string;
    effects: Array<string> | undefined;
    artist: string | undefined;
    value: number;
    rarity: string | undefined;
    info: string | undefined;
    randomPosistion: RandomPosition;
    state: TileStates;
}
