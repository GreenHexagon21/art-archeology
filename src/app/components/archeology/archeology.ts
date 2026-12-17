import { Component } from '@angular/core';
import { TestPitTile } from '../../shared/interfaces/test-pit-tile';
import { GameGlobals } from '../../shared/interfaces/game-globals';
import { Artifact } from '../../shared/interfaces/artifact';
import { TestPit } from '../../shared/interfaces/test-pit';

@Component({
  imports: [],
  selector: 'app-archeology',
  styleUrl: './archeology.scss',
  templateUrl: './archeology.html',
})
export class Archeology {
  gameGlobals: GameGlobals = {
    level: 1,
    siteRichness: 0.1,
    insightPoints: 0,
    funding: 100,
    seed: '',
    gridResolution: 5,
    numberOfLayers: 10,
  };
  ngOnInit() {
    this.gameGlobals.seed = Math.floor(Math.random() * 10000 + 1).toString();
  }

  onTileClick(tile:TestPitTile) {
    console.log(tile)
    tile.clickCount += 1;
    if (tile.clickCount > tile.hardness) {
      tile.clickCount = 0;
      tile.layers -= 1;
    }
    
  }

  testPit: TestPit = {
    tiles: [],
  };
  files: File[] = [];
  onFolderSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    this.files = Array.from(input.files);
    if (this.files.length > 0) {
      let tiles: TestPitTile[][] = [];
      for (let i = 0; i < this.gameGlobals.gridResolution; i++) {
        let tileRow: TestPitTile[] = [];
        for (let j = 0; j < this.gameGlobals.gridResolution; j++) {
          if (Math.random() < this.gameGlobals.siteRichness) {
            let fileIndex = Math.floor(Math.random() * this.files.length + 1);
            let artifact: Artifact = {
              imageSrc: this.files[fileIndex].webkitRelativePath,
              effects: undefined,
              artist: undefined,
              value: Math.floor(Math.random() * 100 + 1) * this.gameGlobals.level,
              rarity: undefined,
              info: undefined,
            };

            let tile: TestPitTile = {
              artefact: [artifact],
              hardness: this.gameGlobals.level * 5,
              layers: 10,
              textureSrc: undefined,
              artefactLayers: [Math.floor(Math.random() * this.gameGlobals.numberOfLayers + 1)],
              clickCount: 0
            };
            tileRow.push(tile);
          } else {
            let tile: TestPitTile = {
              artefact: undefined,
              hardness: this.gameGlobals.level * 5,
              layers: this.gameGlobals.numberOfLayers,
              textureSrc: undefined,
              artefactLayers: undefined,
              clickCount: 0
            };
            tileRow.push(tile);
          }
        }
        tiles.push(tileRow);
      }
      this.testPit.tiles = tiles;
    }
  }
}
