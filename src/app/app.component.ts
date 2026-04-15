import { Component } from '@angular/core';
import { BirthdayComponent } from './birthday/birthday.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BirthdayComponent],
  template: `<app-birthday></app-birthday>`
})
export class AppComponent {}
