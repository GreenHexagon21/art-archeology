import { Component } from '@angular/core';

import { Archeology } from '../../components/archeology/archeology';

@Component({
  imports: [Archeology],
  selector: 'app-main-page',
  styleUrl: './main-page.scss',
  templateUrl: './main-page.html',
})
export class MainPage {}
