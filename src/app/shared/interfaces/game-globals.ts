import { Artifact } from "./artifact";
import { TestPit } from "./test-pit";


export interface GameGlobals {
    level: number;
    levelHardness: number;
    levelLayers: number;
    siteRichness: number;
    insightPoints: number;
    funding: number;
    seed: string;
    gridResolution: number;
    numberOfLayers: number;
    guaranteedArtifacts: number;
    currentPit: TestPit;
    collectedArtefacts: Array<Artifact>;
    storedArtefacts: Array<Artifact>;
    reasearchedArtefacts: Array<Artifact>;
    artefactHistroy: Array<Artifact>;

}
