import {RouterOutlet} from '@angular/router';
import { Component, inject } from '@angular/core';
import { SeoService } from './seo.service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  constructor() {
    inject(SeoService).start();
  }
}
