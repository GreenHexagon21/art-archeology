import { Injectable, signal } from '@angular/core';
import { GameGlobals } from '../interfaces/game-globals';

@Injectable({
    providedIn: 'root'
})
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
        currentPit: { totalArtifacts: 0, tiles: [] },
        collectedArtefacts: [],
        storedArtefacts: [],
        reasearchedArtefacts: [],
        artefactHistroy: []
    };

    readonly funding = signal(this._gameGlobals.funding);

    addFunding(amount: number): void {
        this._gameGlobals.funding += amount;
        this.funding.set(this._gameGlobals.funding);
    }

    public get gameGlobals(): GameGlobals {
        return this._gameGlobals;
    }

    public set gameGlobals(value: GameGlobals) {
        this._gameGlobals = value;
        this.funding.set(value.funding);
    }

}