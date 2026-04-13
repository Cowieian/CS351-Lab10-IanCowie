import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ngif, NgFor } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { GreetingCard } from './greeting-card/greeting-card';
import { GreetingForm } from './greeting-form/greeting-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, Ngif, NgFor, GreetingCard, GreetingForm, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CS351-Lab10-IanCowie1');
}
