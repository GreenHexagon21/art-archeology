import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-archeology',
  styleUrl: './archeology.scss',
  templateUrl: './archeology.html',
})
export class Archeology {

  files: File[] = [];
  onFolderSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    this.files = Array.from(input.files);
  }

}
