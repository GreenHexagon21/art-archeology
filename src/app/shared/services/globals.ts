import { Service } from '@angular/core';
import { GameGlobals } from '../interfaces/game-globals';
import { TestPit } from '../interfaces/test-pit';

@Service()
export class Globals {
    private _gameGlobals: GameGlobals = {
        level: 1,
        levelHardness: 2,
        levelLayers: 10,
        siteRichness: 0.1,
        insightPoints: 0,
        funding: 100,
        seed: '',
        gridResolution: 5,
        numberOfLayers: 10,
        guaranteedArtifacts: 3,
        currentPit: { tiles: []},
        collectedArtefacts: [],
        storedArtefacts: [],
        reasearchedArtefacts: [],
        artefactHistroy: []
    };
    public get gameGlobals(): GameGlobals {
        return this._gameGlobals;
    }
    public set gameGlobals(value: GameGlobals) {
        this._gameGlobals = value;
    }
}
