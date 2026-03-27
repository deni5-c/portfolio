import { Component, OnInit, AfterViewInit, OnDestroy, ElementRef, ViewChild, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { PortfolioService } from '../../services/portfolio.service';
import { Artwork } from '../../models/portfolio.model';

@Component({ selector: 'app-home', templateUrl: './home.component.html', styleUrls: ['./home.component.css'] })
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('heroCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  featured: Artwork[] = [];
  stats: any = {};
  typedText = '';
  stripWords = ['YouTube Thumbnails','CTR Optimization','Cinematic Design','Photo Compositing','Color Grading','Typography','Viral Content','International Clients'];
  statItems: {value: string; label: string}[] = [];
  private ctx!: CanvasRenderingContext2D;
  private particles: any[] = [];
  private animFrame!: number;
  private typeTimeout: any;
  private phrases = ['Thumbnail Designer','CTR Specialist','Visual Storyteller','Content Creator'];
  private phraseIndex = 0;
  private isDeleting = false;

  constructor(private svc: PortfolioService, private router: Router) {}

  ngOnInit(): void {
    this.svc.getFeaturedArtworks().subscribe(a => this.featured = a);
    const s = this.svc.getStats();
    this.statItems = [
      { value: s.works + '+',          label: 'Thumbnails Created' },
      { value: s.collaborations + '+', label: 'International YouTubers' },
      { value: s.years + ' Years',      label: 'Of Experience' },
      { value: s.views + 'M+',          label: 'Views Generated' },
    ];
    this.startTypewriter();
  }

  ngAfterViewInit(): void { this.initCanvas(); this.initScrollReveal(); }
  ngOnDestroy(): void { cancelAnimationFrame(this.animFrame); clearTimeout(this.typeTimeout); }
  @HostListener('window:resize') onResize() { this.resizeCanvas(); }

  artBg(color: string): string { return `linear-gradient(135deg, ${color}25, #0d0d12)`; }
  polyPoints(i: number): string {
    return ['200,50 350,300 50,300','300,80 380,250 150,320 80,180','200,30 370,200 280,360 80,300 50,120'][i % 3];
  }

  private initCanvas(): void {
    const c = this.canvasRef.nativeElement;
    this.ctx = c.getContext('2d')!;
    this.resizeCanvas(); this.createParticles(); this.animate();
  }
  private resizeCanvas(): void {
    const c = this.canvasRef.nativeElement;
    c.width = window.innerWidth; c.height = window.innerHeight;
  }
  private createParticles(): void {
    this.particles = [];
    const cols = ['rgba(139,92,246,','rgba(217,70,239,','rgba(34,211,238,'];
    for (let i = 0; i < Math.floor(window.innerWidth / 18); i++) {
      this.particles.push({ x: Math.random()*window.innerWidth, y: Math.random()*window.innerHeight,
        vx:(Math.random()-.5)*.4, vy:(Math.random()-.5)*.4, size:Math.random()*1.8+.3,
        color:cols[Math.floor(Math.random()*3)], opacity:Math.random()*.35+.05 });
    }
  }
  private animate(): void {
    const c = this.canvasRef.nativeElement;
    this.ctx.clearRect(0,0,c.width,c.height);
    this.particles.forEach(p => {
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=c.width; if(p.x>c.width)p.x=0;
      if(p.y<0)p.y=c.height; if(p.y>c.height)p.y=0;
      this.ctx.beginPath(); this.ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
      this.ctx.fillStyle=p.color+p.opacity+')'; this.ctx.fill();
    });
    this.particles.forEach((a,i) => {
      for(let j=i+1;j<this.particles.length;j++){
        const b=this.particles[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<90){this.ctx.beginPath();this.ctx.moveTo(a.x,a.y);this.ctx.lineTo(b.x,b.y);
          this.ctx.strokeStyle=`rgba(139,92,246,${.05*(1-d/90)})`;this.ctx.lineWidth=.5;this.ctx.stroke();}
      }
    });
    this.animFrame = requestAnimationFrame(()=>this.animate());
  }
  private startTypewriter(): void {
    const phrase = this.phrases[this.phraseIndex];
    this.typedText = this.isDeleting ? phrase.substring(0,this.typedText.length-1) : phrase.substring(0,this.typedText.length+1);
    let speed = this.isDeleting ? 55 : 105;
    if(!this.isDeleting && this.typedText===phrase){speed=2200;this.isDeleting=true;}
    else if(this.isDeleting && this.typedText===''){this.isDeleting=false;this.phraseIndex=(this.phraseIndex+1)%this.phrases.length;speed=400;}
    this.typeTimeout=setTimeout(()=>this.startTypewriter(),speed);
  }
  private initScrollReveal(): void {
    const obs = new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('visible');
        e.target.querySelectorAll('.skill-bar-fill').forEach((b:any)=>b.classList.add('animated'));}
    }),{threshold:.1});
    setTimeout(()=>document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>obs.observe(el)),100);
  }
  go(path: string): void { this.router.navigate([path]); }
  track(i: number, a: Artwork): number { return a.id; }
}
