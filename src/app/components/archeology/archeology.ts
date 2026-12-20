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
  private readonly clickAudio = new Audio('/assets/sounds/stone.wav');
  private readonly liftAudio = new Audio('/assets/sounds/pickup.wav');
  gameGlobals: GameGlobals = {
    level: 1,
    siteRichness: 0.1,
    insightPoints: 0,
    funding: 100,
    seed: '',
    gridResolution: 5,
    numberOfLayers: 10,
    guaranteedArtifacts: 1,
  };

  testPit: TestPit = {
    tiles: [],
  };

  files: File[] = [];

  constructor() {
    this.clickAudio.preload = 'auto';
    this.liftAudio.preload = 'auto';
  }
  play(audio: HTMLAudioElement): void {
    audio.currentTime = 0;
    audio.play().catch((err) => {
      console.error('Audio playback failed:', err);
    });
  }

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
    this.play(this.clickAudio);
    if (tile.artefact && tile.artefactLayers) {
      if (tile.layers == tile.artefactLayers[0]) {
        //add event listener to tile img
      }
    }
    console.log(tile);
  }
  liftArtifact(tile: TestPitTile) {
    if (tile.artefact) {
      console.log(tile.artefact[0]);
      if (tile.artefact[0].isLifted) {
        tile.artefact[0].isLifted = false;
        tile.artefact.pop();
      } else {
        this.play(this.liftAudio);
        tile.artefact[0].isLifted = true;
      }
    }
  }

  createArtifact(imageSrc: string): Artifact {
    const artifact: Artifact = {
      imageSrc,
      effects: undefined,
      artist: undefined,
      value: Math.floor(Math.random() * 100 + 1) * this.gameGlobals.level,
      rarity: undefined,
      info: undefined,
      randomPosistion: {
        xOffset: Math.floor(Math.random() * 30),
        yOffset: Math.floor(Math.random() * 40),
        rotation: Math.floor(Math.random() * 360),
      },
      isLifted: false,
    };

    return artifact;
  }

  createTestPitTile(artifact: Artifact | undefined): TestPitTile {
    const tile: TestPitTile = {
      artefact: artifact ? [artifact] : undefined,
      hardness: this.gameGlobals.level * 5,
      layers: 10,
      textureSrc: undefined,
      artefactLayers: artifact
        ? [Math.floor(Math.random() * this.gameGlobals.numberOfLayers + 1)]
        : undefined,
      clickCount: 0,
    };

    return tile;
  }

  onFolderSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    let artifactCount = 0;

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
          artifactCount++;
          const fileIndex = Math.floor(Math.random() * imageSources.length);
          const imageSrc = imageSources[fileIndex];

          const artifact: Artifact = this.createArtifact(imageSrc);

          const tile: TestPitTile = this.createTestPitTile(artifact);

          tileRow.push(tile);
        } else {
          const tile: TestPitTile = this.createTestPitTile(undefined);

          tileRow.push(tile);
        }
      }

      tiles.push(tileRow);
    }

    while (artifactCount < this.gameGlobals.guaranteedArtifacts) {
      const row = Math.floor(Math.random() * tiles.length);
      const col = Math.floor(Math.random() * tiles[row].length);
      const tile = tiles[row][col];

      if (!tile.artefact) {
        const fileIndex = Math.floor(Math.random() * imageSources.length);
        const artifact = this.createArtifact(imageSources[fileIndex]);

        tile.artefact = [artifact];
        tile.artefactLayers = [Math.floor(Math.random() * this.gameGlobals.numberOfLayers + 1)];

        artifactCount++;
      }
    }

    this.testPit.tiles = tiles;
  }
}
