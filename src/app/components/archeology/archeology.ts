import { ChangeDetectorRef, Component, inject, OnDestroy } from '@angular/core';
import { TestPitTile } from '../../shared/interfaces/test-pit-tile';
import { GameGlobals } from '../../shared/interfaces/game-globals';
import { Artifact } from '../../shared/interfaces/artifact';
import { TestPit } from '../../shared/interfaces/test-pit';
import { TileStates } from '../../shared/enums/tile-states';
import { Globals } from '../../shared/services/globals';

@Component({
  imports: [],
  selector: 'app-archeology',
  styleUrl: './archeology.scss',
  templateUrl: './archeology.html',
})
export class Archeology implements OnDestroy {
  private readonly clickAudio = new Audio('/assets/sounds/stone.wav');
  private readonly liftAudio = new Audio('/assets/sounds/pickup.wav');
  gameGlobalsService = inject(Globals);
  private cdr = inject(ChangeDetectorRef);
  protected readonly TileStates = TileStates;
  isTurfRolled: boolean = false;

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

  private imageUrls: string[] = [];

  ngOnInit() {
    this.gameGlobalsService.gameGlobals.seed = Math.floor(Math.random() * 10000 + 1).toString();
  }

  ngOnDestroy(): void {
    this.revokeImageUrls();
  }

  private revokeImageUrls(): void {
    this.imageUrls.forEach((url) => URL.revokeObjectURL(url));
    this.imageUrls = [];
  }

  clickOnTile(tile: TestPitTile) {
    if (tile.isHovered) {
      if (this.isTurfRolled) {
        if (tile.artefact?.[0]) {
          if (tile.artefact![0].state != TileStates.Lifted) {
            this.onTileClick(tile);
          }
        } else {
          setTimeout(() => {
            this.onTileClick(tile);
            this.clickOnTile(tile);
          }, 1000);
        }
      }
    }
  }

  onMouseEnterTile(tile: TestPitTile) {
    tile.isHovered = true;
    this.clickOnTile(tile);
  }

  onMouseExitTile(tile: TestPitTile) {
    tile.isHovered = false;
  }

  onTileClick(tile: TestPitTile) {
    tile.clickCount += 1;

    if (tile.clickCount > tile.hardness) {
      tile.clickCount = 0;
      tile.layers -= 1;
    }
    this.play(this.clickAudio);
    if (tile.artefact && tile.artefactLayers) {
      if (tile.layers == tile.artefactLayers[0] && tile.clickCount == tile.hardness) {
        //add event listener to tile img
        this.liftArtifact(new Event('none'), tile);
      }
    }
  }

  liftArtifact(event: Event, tile: TestPitTile) {
    if (tile.artefact) {
      console.log(tile.artefact[0]);
      if (tile.artefact[0].state == TileStates.Lifted) {
        event.stopPropagation();
      } else {
        this.play(this.liftAudio);
        tile.artefact[0].state = TileStates.Lifted;
      }
    }
  }
  handleCollect(tile: TestPitTile) {
    if (tile.artefact) {
      if (tile.artefact[0].state == TileStates.Lifted) {
        tile.artefact[0].state = TileStates.ToCollection;
        setTimeout(() => {
          let rmvdArtifact = tile.artefact!.pop();
          this.gameGlobalsService.gameGlobals.artefactHistroy.push(rmvdArtifact!);
          this.gameGlobalsService.addFunding(Math.floor(rmvdArtifact!.value / 2));
          this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts--;
          console.log(this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts);
          if (this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts == 0) {
            this.makeNewPit();
          }
        }, 500);
      }
    }
  }
  handleDeepStorage(tile: TestPitTile) {
    if (tile.artefact) {
      if (tile.artefact[0].state == TileStates.Lifted) {
        tile.artefact[0].state = TileStates.ToDeepStorage;
        setTimeout(() => {
          let rmvdArtifact = tile.artefact!.pop();
          this.gameGlobalsService.gameGlobals.collectedArtefacts.push(rmvdArtifact!);
          this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts--;
        }, 500);
      }
      if (this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts == 0) {
        this.makeNewPit();
      }
    }
  }
  handleResearch(tile: TestPitTile) {
    if (tile.artefact) {
      if (tile.artefact[0].state == TileStates.Lifted) {
        tile.artefact[0].state = TileStates.ToDeepStorage;
        setTimeout(() => {
          let rmvdArtifact = tile.artefact!.pop();
          this.gameGlobalsService.gameGlobals.reasearchedArtefacts.push(rmvdArtifact!);
          this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts--;
          if (this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts == 0) {
            this.makeNewPit();
          }
        }, 500);
      }
    }
  }

  createArtifact(imageSrc: string): Artifact {
    const artifact: Artifact = {
      imageSrc,
      effects: undefined,
      artist: undefined,
      value: Math.floor(Math.random() * 100 + 1) * this.gameGlobalsService.gameGlobals.level,
      rarity: undefined,
      info: undefined,
      randomPosistion: {
        xOffset: Math.floor(Math.random() * 30),
        yOffset: Math.floor(Math.random() * 40),
        rotation: Math.floor(Math.random() * 360),
      },
      state: TileStates.Resting,
    };

    return artifact;
  }

  createTestPitTile(artifact: Artifact | undefined): TestPitTile {
    const tile: TestPitTile = {
      artefact: artifact ? [artifact] : undefined,
      hardness:
        this.gameGlobalsService.gameGlobals.level *
        this.gameGlobalsService.gameGlobals.levelHardness,
      layers: this.gameGlobalsService.gameGlobals.levelLayers,
      textureSrc: undefined,
      artefactLayers: artifact
        ? [Math.floor(Math.random() * this.gameGlobalsService.gameGlobals.numberOfLayers + 1)]
        : undefined,
      clickCount: 0,
      isHovered: false,
    };

    return tile;
  }
  makeNewPit() {
    console.log('new p');
    this.isTurfRolled = false;

    const imageFiles = this.files.filter((file) => file.type.startsWith('image/'));
    this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts = 0;

    if (imageFiles.length === 0) {
      this.gameGlobalsService.gameGlobals.currentPit.tiles = [];
      console.warn('No image files found in the selected folder.');
      return;
    }

    const imageSources = imageFiles.map((file) => {
      const url = URL.createObjectURL(file);
      this.imageUrls.push(url);
      return url;
    });

    this.gameGlobalsService.gameGlobals.currentPit.tiles = [];

    for (let i = 0; i < this.gameGlobalsService.gameGlobals.gridResolution; i++) {
      const tileRow: TestPitTile[] = [];

      for (let j = 0; j < this.gameGlobalsService.gameGlobals.gridResolution; j++) {
        if (Math.random() < this.gameGlobalsService.gameGlobals.siteRichness) {
          this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts++;
          console.log(this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts);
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

      this.gameGlobalsService.gameGlobals.currentPit.tiles.push(tileRow);
    }

    while (
      this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts <
      this.gameGlobalsService.gameGlobals.guaranteedArtifacts
    ) {
      const row = Math.floor(
        Math.random() * this.gameGlobalsService.gameGlobals.currentPit.tiles.length,
      );
      const col = Math.floor(
        Math.random() * this.gameGlobalsService.gameGlobals.currentPit.tiles[row].length,
      );
      const tile = this.gameGlobalsService.gameGlobals.currentPit.tiles[row][col];

      if (!tile.artefact) {
        const fileIndex = Math.floor(Math.random() * imageSources.length);
        const artifact = this.createArtifact(imageSources[fileIndex]);

        tile.artefact = [artifact];
        tile.artefactLayers = [
          Math.floor(Math.random() * this.gameGlobalsService.gameGlobals.numberOfLayers + 1),
        ];

        this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts++;
        console.log(this.gameGlobalsService.gameGlobals.currentPit.totalArtifacts);
      }
    }
    this.cdr.detectChanges();
  }

  onFolderSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files) return;

    this.revokeImageUrls();

    this.files = Array.from(input.files);

    this.makeNewPit();
    //this.testPit.tiles = tiles;
  }
}
