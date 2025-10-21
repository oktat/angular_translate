import { Component } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HomeComponent } from './home/home.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TranslateModule, HomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  translate!: TranslateService;

  constructor(private translateService: TranslateService) {}

  ngOnInit(): void {
    this.translate = this.translateService;
    this.translate.use('hu');
  }

  changeLanguage(lang: Event): void {
    this.translate.use((lang.target as HTMLSelectElement).value);
  }
}
