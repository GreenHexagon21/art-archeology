import { Component, inject } from '@angular/core';

import { Archeology } from '../../components/archeology/archeology';
import { Globals } from '../../shared/services/globals';

@Component({
  imports: [Archeology],
  selector: 'app-main-page',
  styleUrl: './main-page.scss',
  templateUrl: './main-page.html',
})
export class MainPage {
  gameGlobalsService = inject(Globals);
}
