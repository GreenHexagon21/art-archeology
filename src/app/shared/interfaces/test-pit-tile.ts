import { Artifact } from "./artifact";

export interface TestPitTile {
    artefact: Array<Artifact> | undefined;
    hardness: number;
    layers: number;
    textureSrc: string | undefined;
    artefactLayers: Array<number> | undefined;
    clickCount: number;
    isHovered: boolean;
}
