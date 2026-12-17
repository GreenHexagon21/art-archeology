import { Component, OnDestroy } from '@angular/core';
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
export class Archeology implements OnDestroy {
  gameGlobals: GameGlobals = {
    level: 1,
    siteRichness: 0.1,
    insightPoints: 0,
    funding: 100,
    seed: '',
    gridResolution: 5,
    numberOfLayers: 10,
  };

  testPit: TestPit = {
    tiles: [],
  };

  files: File[] = [];

  // Keep track of generated URLs so we can release them.
  private imageUrls: string[] = [];

  ngOnInit() {
    this.gameGlobals.seed = Math.floor(Math.random() * 10000 + 1).toString();
  }

  ngOnDestroy(): void {
    this.revokeImageUrls();
  }

  private revokeImageUrls(): void {
    this.imageUrls.forEach((url) => URL.revokeObjectURL(url));
    this.imageUrls = [];
  }

  onTileClick(tile: TestPitTile) {
    tile.clickCount += 1;

    if (tile.clickCount > tile.hardness) {
      tile.clickCount = 0;
      tile.layers -= 1;
    }
    console.log(tile)
  }

  onFolderSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files) return;

    this.revokeImageUrls();

    this.files = Array.from(input.files);

    const imageFiles = this.files.filter((file) => file.type.startsWith('image/'));

    if (imageFiles.length === 0) {
      this.testPit.tiles = [];
      console.warn('No image files found in the selected folder.');
      return;
    }

    const imageSources = imageFiles.map((file) => {
      const url = URL.createObjectURL(file);
      this.imageUrls.push(url);
      return url;
    });

    const tiles: TestPitTile[][] = [];

    for (let i = 0; i < this.gameGlobals.gridResolution; i++) {
      const tileRow: TestPitTile[] = [];

      for (let j = 0; j < this.gameGlobals.gridResolution; j++) {
        if (Math.random() < this.gameGlobals.siteRichness) {
          const fileIndex = Math.floor(Math.random() * imageSources.length);
          const imageSrc = imageSources[fileIndex];

          const artifact: Artifact = {
            imageSrc: imageSrc,
            effects: undefined,
            artist: undefined,
            value: Math.floor(Math.random() * 100 + 1) * this.gameGlobals.level,
            rarity: undefined,
            info: undefined,
          };

          const tile: TestPitTile = {
            artefact: [artifact],
            hardness: this.gameGlobals.level * 5,
            layers: 10,
            textureSrc: undefined,
            artefactLayers: [Math.floor(Math.random() * this.gameGlobals.numberOfLayers + 1)],
            clickCount: 0,
          };

          tileRow.push(tile);
        } else {
          const tile: TestPitTile = {
            artefact: undefined,
            hardness: this.gameGlobals.level * 5,
            layers: this.gameGlobals.numberOfLayers,
            textureSrc: undefined,
            artefactLayers: undefined,
            clickCount: 0,
          };

          tileRow.push(tile);
        }
      }

      tiles.push(tileRow);
    }

    this.testPit.tiles = tiles;
  }
}
