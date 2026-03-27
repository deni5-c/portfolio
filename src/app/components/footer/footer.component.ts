import { Component } from '@angular/core';
@Component({ selector: 'app-footer', templateUrl: './footer.component.html', styleUrls: ['./footer.component.css'] })
export class FooterComponent {
  year = new Date().getFullYear();
  socials = [
    { label: 'YouTube',   url: 'https://youtube.com',   icon: 'youtube'   },
    { label: 'Twitter',   url: 'https://twitter.com',   icon: 'twitter'   },
    { label: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    { label: 'Behance',   url: 'https://behance.net',   icon: 'behance'   },
  ];
}
