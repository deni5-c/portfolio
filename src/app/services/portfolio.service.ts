import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Artwork, Technique, Exhibition } from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {

  private artworks: Artwork[] = [
    {
      id: 1, title: 'Shadow Protocol',
      description: 'Thumbnail for a gaming video with 4.2M views. Concept built on dramatic light vs darkness contrast, aggressive typography and glitch effects.',
      medium: 'YouTube Thumbnail', tags: ['Gaming', 'Cinematic', 'Photoshop'],
      year: 2024, dimensions: '1280 x 720 px', color: '#ef4444', featured: true,
      series: 'Gaming Series', behanceUrl: 'https://behance.net',
    },
    {
      id: 2, title: 'Empire Falls',
      description: 'Thumbnail for a history content creator with 2.8M subscribers. Epic composition with cinematic effects and a vintage color palette.',
      medium: 'YouTube Thumbnail', tags: ['History', 'Cinematic', 'Composite'],
      year: 2024, dimensions: '1280 x 720 px', color: '#f59e0b', featured: true,
      series: 'History & Edu', behanceUrl: 'https://behance.net',
    },
    {
      id: 3, title: 'Clutch or Kick',
      description: 'Viral thumbnail for a CS2 channel with 1.1M views in 48 hours. Exaggerated facial expression, dynamic background and maximum-impact title.',
      medium: 'YouTube Thumbnail', tags: ['Esports', 'Viral', 'Face Reaction'],
      year: 2024, dimensions: '1280 x 720 px', color: '#f97316', featured: true,
      series: 'Gaming Series',
    },
    {
      id: 4, title: 'Millionaire at 20',
      description: 'Thumbnail for a finance & motivation video. Clean composition with an aspirational focus — warm colors, bold font and lifestyle imagery.',
      medium: 'YouTube Thumbnail', tags: ['Finance', 'Motivation', 'Clean'],
      year: 2024, dimensions: '1280 x 720 px', color: '#eab308', featured: false,
      series: 'Finance & Lifestyle',
    },
    {
      id: 5, title: 'The Last Dungeon',
      description: 'Thumbnail for an RPG let\'s play with 900K views. Epic scene composed of multiple layers, dramatic lighting and custom character art.',
      medium: 'YouTube Thumbnail', tags: ['RPG', 'Fantasy', 'Composite'],
      year: 2024, dimensions: '1280 x 720 px', color: '#8b5cf6', featured: true,
      series: 'Gaming Series', behanceUrl: 'https://behance.net',
    },
    {
      id: 6, title: 'I Survived 100 Days',
      description: 'Thumbnail for a challenge video with 6.7M views. Classic trending style with maximum emotion and perfect text hierarchy.',
      medium: 'YouTube Thumbnail', tags: ['Challenge', 'Trending', 'Viral'],
      year: 2023, dimensions: '1280 x 720 px', color: '#22d3ee', featured: false,
      series: 'Challenge & Survival',
    },
    {
      id: 7, title: 'AI Will Replace Us',
      description: 'Thumbnail for a tech video with 3.4M views. Futuristic aesthetic, blue and violet palette, hologram effects and dystopian mood.',
      medium: 'YouTube Thumbnail', tags: ['Tech', 'Futuristic', 'Viral'],
      year: 2023, dimensions: '1280 x 720 px', color: '#6366f1', featured: false,
      series: 'Tech & Future',
    },
    {
      id: 8, title: 'Speedrun Gone Wrong',
      description: 'Thumbnail for a speedrunning video with 2.1M views. Iconic exaggerated reaction face, speed blur effects and maximally saturated colors.',
      medium: 'YouTube Thumbnail', tags: ['Speedrun', 'Reaction', 'Gaming'],
      year: 2023, dimensions: '1280 x 720 px', color: '#10b981', featured: false,
      series: 'Gaming Series',
    },
  ];

  private techniques: Technique[] = [
    { name: 'Adobe Photoshop',      level: 97, category: 'software' },
    { name: 'Adobe Illustrator',    level: 82, category: 'software' },
    { name: 'Midjourney / AI Assets', level: 88, category: 'software' },
    { name: 'Figma',                level: 75, category: 'software' },
    { name: 'Color Grading',        level: 95, category: 'style' },
    { name: 'Photo Compositing',    level: 93, category: 'style' },
    { name: 'Typography Design',    level: 90, category: 'style' },
    { name: 'Face Cutout & Retouch',level: 96, category: 'style' },
    { name: 'CTR Optimization',     level: 92, category: 'traditional' },
    { name: 'A/B Testing',          level: 85, category: 'traditional' },
    { name: 'Trend Research',       level: 88, category: 'traditional' },
    { name: 'Brand Consistency',    level: 80, category: 'traditional' },
  ];

  private exhibitions: Exhibition[] = [
    {
      name: 'Collab with @ShadowGaming',
      location: 'YouTube — 4.2M subscribers',
      year: '2024', type: 'online',
      description: 'Official thumbnail designer for one of the biggest gaming channels on YouTube. Over 40 thumbnails delivered with an average CTR of 12.4%.',
    },
    {
      name: 'Collab with @HistoryUnveiled',
      location: 'YouTube — 2.8M subscribers',
      year: '2024', type: 'online',
      description: 'Full visual brand redesign for a history content channel. Cinematic-aesthetic thumbnails, consistent with the channel brand.',
    },
    {
      name: 'Collab with @TechNomad',
      location: 'YouTube — 1.6M subscribers',
      year: '2023', type: 'online',
      description: 'Thumbnail designer for an international tech channel. Focus on futuristic and impactful thumbnails for trending videos.',
    },
    {
      name: 'Featured on ThumbnailsDB',
      location: 'ThumbnailsDB.com (Global)',
      year: '2023', type: 'group',
      description: 'Selected among the top 50 thumbnail designers under 20 on the industry reference platform. Recognized for cinematic style and high CTR rates.',
    },
  ];

  getArtworks(): Observable<Artwork[]> { return of(this.artworks); }
  getFeaturedArtworks(): Observable<Artwork[]> { return of(this.artworks.filter(a => a.featured)); }
  getArtworksByMedium(m: string): Observable<Artwork[]> {
    return of(m === 'all' ? this.artworks : this.artworks.filter(a => a.medium === m));
  }
  getTechniques(): Observable<Technique[]> { return of(this.techniques); }
  getTechniquesByCategory(cat: string): Observable<Technique[]> {
    return of(this.techniques.filter(t => t.category === cat));
  }
  getExhibitions(): Observable<Exhibition[]> { return of(this.exhibitions); }
  getMediums(): string[] { return ['all', ...new Set(this.artworks.map(a => a.series!).filter(Boolean))]; }
  getSeries(): string[] { return [...new Set(this.artworks.filter(a => a.series).map(a => a.series!))]; }
  getStats() { return { works: 120, collaborations: 18, years: 5, views: 50 }; }
}
