import { Component, OnInit, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({ selector: 'app-navbar', templateUrl: './navbar.component.html', styleUrls: ['./navbar.component.css'] })
export class NavbarComponent implements OnInit {
  isScrolled = false;
  isMobileOpen = false;
  currentRoute = '';
  navLinks = [
    { label: 'Home',      path: '/' },
    { label: 'About',     path: '/about' },
    { label: 'Portfolio', path: '/projects' },
    { label: 'Contact',   path: '/contact' },
  ];
  constructor(private router: Router) {}
  ngOnInit(): void {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.currentRoute = e.urlAfterRedirects; this.isMobileOpen = false;
    });
  }
  @HostListener('window:scroll') onScroll(): void { this.isScrolled = window.scrollY > 40; }
  toggleMobile(): void { this.isMobileOpen = !this.isMobileOpen; }
  isActive(path: string): boolean {
    return path === '/' ? this.currentRoute === '/' : this.currentRoute.startsWith(path);
  }
}
