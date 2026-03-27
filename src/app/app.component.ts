import { Component, OnInit, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { routeAnimations } from './animations/route-animations';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [routeAnimations]
})
export class AppComponent implements OnInit {
  title = 'portfolio';
  private cursorX = 0; private cursorY = 0;
  private ringX = 0;   private ringY = 0;

  ngOnInit(): void { this.animateCursor(); }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void { this.cursorX = e.clientX; this.cursorY = e.clientY; }

  private animateCursor(): void {
    const lerp = (s: number, e: number, f: number) => s + (e - s) * f;
    const run = () => {
      this.ringX = lerp(this.ringX, this.cursorX, 0.12);
      this.ringY = lerp(this.ringY, this.cursorY, 0.12);
      const dot  = document.querySelector('.cursor-dot')  as HTMLElement;
      const ring = document.querySelector('.cursor-ring') as HTMLElement;
      if (dot)  { dot.style.left  = this.cursorX + 'px'; dot.style.top  = this.cursorY + 'px'; }
      if (ring) { ring.style.left = this.ringX   + 'px'; ring.style.top = this.ringY   + 'px'; }
      requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  }

  prepareRoute(outlet: RouterOutlet) { return outlet?.activatedRouteData?.['animation']; }
}
