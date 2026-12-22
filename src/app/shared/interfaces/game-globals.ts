import { TestPit } from "./test-pit";


export interface GameGlobals {
    level: number;
    siteRichness: number;
    insightPoints: number;
    funding: number;
    seed: string;
    gridResolution: number;
    numberOfLayers: number;
    guaranteedArtifacts: number;
    currentPit: TestPit;
}
