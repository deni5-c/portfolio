import { Component, OnInit, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.service';
import { Technique, Exhibition } from '../../models/portfolio.model';

@Component({ selector: 'app-about', templateUrl: './about.component.html', styleUrls: ['./about.component.css'] })
export class AboutComponent implements OnInit, AfterViewInit {
  techniques: Technique[] = [];
  exhibitions: Exhibition[] = [];
  activeTab: 'software' | 'traditional' | 'style' = 'software';

  tabs = [
    { key: 'software'    as const, label: 'Software' },
    { key: 'traditional' as const, label: 'CTR Strategy' },
    { key: 'style'       as const, label: 'Visual Techniques' },
  ];

  timeline = [
    { year: '2021', age: '12 y/o', title: 'First thumbnail', desc: 'Made my first thumbnail for a friend\'s small Minecraft channel. He paid me with an in-game skin. I was hooked.' },
    { year: '2022', age: '13 y/o', title: 'First paid clients', desc: 'First paid clients on Fiverr — $5 per thumbnail. Learning Photoshop seriously, tutorials day and night.' },
    { year: '2023', age: '14 y/o', title: 'YouTube channel', desc: 'Opened my own speedart and tutorial channel. Started understanding what makes a thumbnail get clicked.' },
    { year: '2024', age: '15 y/o', title: 'First international YouTuber', desc: 'First collab with a creator with 500K subscribers from the UK. My portfolio grows rapidly.' },
    { year: '2025', age: '16 y/o', title: 'Massive scaling', desc: 'Working with 10+ channels simultaneously, some with millions of subscribers. First thumbnail with 1M+ views.' },
    { year: '2026', age: '17 y/o', title: 'Present', desc: 'Active collaborations with international YouTubers. 120+ thumbnails delivered, average CTR of 11.8%.' },
  ];

  values = [
    { icon: '🎯', label: 'CTR First',     desc: 'Aesthetics matter, but the click is the metric.' },
    { icon: '⚡', label: 'Fast Delivery', desc: '24–48h turnaround on any project.' },
    { icon: '📊', label: 'Data-Driven',   desc: 'I test and iterate based on real performance data.' },
    { icon: '🌍', label: 'International', desc: 'Working with creators from UK, US, Canada, Europe.' },
  ];

  constructor(private svc: PortfolioService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.svc.getTechniques().subscribe(t => {
      this.techniques = t;
      // Animate initial tab bars after data loads
      setTimeout(() => this.animateBars(), 200);
    });
    this.svc.getExhibitions().subscribe(e => this.exhibitions = e);
  }

  ngAfterViewInit(): void {
    const obs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    }), { threshold: 0.1 });
    setTimeout(() => document.querySelectorAll('.reveal,.reveal-left,.reveal-right')
      .forEach(el => obs.observe(el)), 100);
  }

  get filtered(): Technique[] {
    return this.techniques.filter(t => t.category === this.activeTab);
  }

  setTab(tab: 'software' | 'traditional' | 'style'): void {
    this.activeTab = tab;
    // Let Angular re-render the new *ngFor items first, then animate
    this.cdr.detectChanges();
    setTimeout(() => this.animateBars(), 50);
  }

  private animateBars(): void {
    // Reset all bars then re-animate so transition replays
    const bars = document.querySelectorAll('.skill-bar-fill');
    bars.forEach((b: any) => b.classList.remove('animated'));
    // Small gap so the CSS transition actually replays from 0
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bars.forEach((b: any) => b.classList.add('animated'));
      });
    });
  }

  badgeClass(type: string): string {
    return { solo: 'badge-solo', group: 'badge-group', online: 'badge-online' }[type] || '';
  }
  badgeLabel(type: string): string {
    return { solo: 'Solo', group: 'Featured', online: 'Collab' }[type] || type;
  }
  track(i: number, t: Technique): string { return t.name; }
  trackExp(i: number, e: Exhibition): string { return e.name; }
  trackTl(i: number, t: any): string { return t.year; }
}
