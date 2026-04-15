import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-birthday',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './birthday.component.html',
  styleUrls: ['./birthday.component.css']
})
export class BirthdayComponent implements OnInit {

  @ViewChild('bgMusic') bgMusic!: ElementRef<HTMLIFrameElement>;

  surprise = false;

  fullText = `Dear Amma ❤️\n\nI am sorry I didn’t talk for 3 weeks...\nI miss you so much...\nI love you very very much ❤️\n\nHappy Birthday Amma 🎂`;

  displayText = '';
  i = 0;

  ngOnInit() {
    this.typeEffect();
  }

  typeEffect() {
    if (this.i < this.fullText.length) {
      this.displayText += this.fullText.charAt(this.i);
      this.i++;
      setTimeout(() => this.typeEffect(), 40);
    }
  }

  showSurprise() {
    this.surprise = true;
    
    // Instantly show all text if they click early
    this.displayText = this.fullText;
    this.i = this.fullText.length;

    // Start playing background music automatically
    if (this.bgMusic) {
      this.bgMusic.nativeElement.contentWindow?.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
    }

    // Creative Firework Confetti
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: this.randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: this.randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  }

  private randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }
}
