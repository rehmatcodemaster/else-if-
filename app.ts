import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  display = true;
  x = 1;

  togglediv = false;

  hide() {
    this.display = false;
  }
  show() {
    this.display = true;
  }

  toggle() {
    this.display = !this.display;
  }
  toggletwo() {
    this.togglediv = !this.toggletwo;
  }
}
