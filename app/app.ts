import { Component, signal, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnDestroy {
  napis = signal('Kliknij przycisk');
  sekundy = signal(0);
  dziala = signal(false);
  timeoutId?: number;
  intervalId?: number;

  zmienNapis() {
    window.clearTimeout(this.timeoutId);
    this.napis.set('Czekaj...');
    // Jednorazowe wykonanie po 2000 ms.
    this.timeoutId = window.setTimeout(() => {
      this.napis.set('Gotowe!');
    }, 2000);
  }

  start() {
    if (this.intervalId !== undefined) return;
    this.dziala.set(true);
    // Powtarzanie co 1000 ms.
    this.intervalId = window.setInterval(() => {
      this.sekundy.update(s => s + 1);
    }, 1000);
  }

  stop() {
    window.clearInterval(this.intervalId);
    this.intervalId = undefined;
    this.dziala.set(false);
  }

  reset() {
    this.stop();
    this.sekundy.set(0);
  }

  ngOnDestroy() {
    this.stop();
    window.clearTimeout(this.timeoutId);
  }
}


//ts