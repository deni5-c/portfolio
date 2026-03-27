import { Component, OnInit, AfterViewInit } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { PortfolioService } from '../../services/portfolio.service';
import { Artwork } from '../../models/portfolio.model';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  animations: [
    trigger('gridAnim', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(30px) scale(.97)' }),
          stagger(70, [animate('500ms cubic-bezier(.4,0,.2,1)', style({ opacity: 1, transform: 'none' }))])
        ], { optional: true })
      ])
    ])
  ]
})
export class ProjectsComponent implements OnInit, AfterViewInit {
  all: Artwork[] = [];
  filtered: Artwork[] = [];
  seriesList: string[] = [];   // ["Gaming Series", "History & Edu", ...]
  activeSeries = 'all';        // "all" = show everything
  searchQuery = '';

  constructor(private svc: PortfolioService) {}

  ngOnInit(): void {
    this.seriesList = this.svc.getSeries();
    this.svc.getArtworks().subscribe(a => { this.all = a; this.filtered = a; });
  }

  ngAfterViewInit(): void {
    const obs = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    setTimeout(() => document.querySelectorAll('.reveal').forEach(el => obs.observe(el)), 100);
  }

  filterSeries(s: string): void {
    this.activeSeries = s;
    this.apply();
  }

  onSearch(): void { this.apply(); }

  private apply(): void {
    let r = this.all;
    // Filter by series — "all" shows everything
    if (this.activeSeries !== 'all') {
      r = r.filter(a => a.series === this.activeSeries);
    }
    // Filter by search query
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      r = r.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q)) ||
        (a.series || '').toLowerCase().includes(q)
      );
    }
    this.filtered = r;
  }

  artBg(color: string): string { return `linear-gradient(145deg, ${color}20, var(--deep))`; }
  polyPoints(i: number): string {
    return ['200,50 350,300 50,300', '300,80 380,250 150,320 80,180', '200,30 370,200 280,360 80,300 50,120'][i % 3];
  }
  track(i: number, a: Artwork): number { return a.id; }
}
