import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({ selector: 'app-contact', templateUrl: './contact.component.html', styleUrls: ['./contact.component.css'] })
export class ContactComponent implements OnInit, AfterViewInit, OnDestroy {
  form!: FormGroup;
  isLoading = false;
  isSuccess = false;
  isError = false;
  previewName = '';
  showPreview = false;
  private nameSub!: Subscription;

  commissionTypes = [
    'Gaming / Esports',
    'Vlogging',
    'Tech & Tutorials',
    'Finance & Business',
    'Education / Edu-tainment',
    'Entertainment / Comedy',
    'Travel & Lifestyle',
    'Other',
  ];

  budgetRanges = ['$15 — $30', '$30 — $50', '$50 — $100', '$100 — $200', '$200+'];

  faqs = [
    { q: 'How long does a thumbnail take?', a: 'Usually 24–48 hours from brief approval. For urgent projects I can deliver same day.' },
    { q: 'What files do I receive?', a: 'PNG 1280x720px optimized for YouTube, plus A/B variants if needed. PSD source file on request.' },
    { q: 'Do you do A/B testing?', a: 'Yes! I always recommend testing 2 thumbnail variants. I can make both versions at a reduced price.' },
    { q: 'Do you work with small channels?', a: 'Absolutely. I started with small channels and know how important a great first thumbnail is for growth.' },
  ];

  openFaq: number | null = null;

  constructor(private fb: FormBuilder, private svc: ContactService) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name:        ['', [Validators.required, Validators.minLength(2)]],
      email:       ['', [Validators.required, Validators.email]],
      type:        ['', Validators.required],
      budget:      ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(30)]],
    });
    this.nameSub = this.form.get('name')!.valueChanges.pipe(
      debounceTime(400), distinctUntilChanged()
    ).subscribe((v: string) => {
      const trimmed = (v || '').trim();
      if (trimmed.length >= 2) { this.previewName = trimmed; this.showPreview = true; }
      else { this.showPreview = false; setTimeout(() => { if (!this.showPreview) this.previewName = ''; }, 500); }
    });
  }

  ngAfterViewInit(): void {
    const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.1 });
    setTimeout(() => document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => obs.observe(el)), 100);
  }

  ngOnDestroy(): void { this.nameSub?.unsubscribe(); }
  get f() { return this.form.controls; }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isLoading = true; this.isSuccess = false; this.isError = false;
    this.svc.sendCommission(this.form.value).subscribe({
      next: res => {
        this.isLoading = false;
        if (res.success) { this.isSuccess = true; this.form.reset(); this.showPreview = false; setTimeout(() => { this.previewName = ''; }, 500); }
      },
      error: () => { this.isLoading = false; this.isError = true; }
    });
  }

  toggleFaq(i: number): void { this.openFaq = this.openFaq === i ? null : i; }
}
