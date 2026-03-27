import {
  trigger, transition, style, animate, query, group
} from '@angular/animations';

export const routeAnimations = trigger('routeAnimations', [

  transition('home => about', [
    query(':enter, :leave', [ style({ position: 'absolute', width: '100%', top: 0, left: 0 }) ], { optional: true }),
    group([
      query(':leave', [ animate('350ms cubic-bezier(0.4,0,0.2,1)', style({ opacity: 0, transform: 'translateX(-50px)' })) ], { optional: true }),
      query(':enter', [ style({ opacity: 0, transform: 'translateX(50px)' }),
        animate('450ms 80ms cubic-bezier(0.4,0,0.2,1)', style({ opacity: 1, transform: 'translateX(0)' })) ], { optional: true }),
    ])
  ]),

  transition('about => home', [
    query(':enter, :leave', [ style({ position: 'absolute', width: '100%', top: 0, left: 0 }) ], { optional: true }),
    group([
      query(':leave', [ animate('350ms cubic-bezier(0.4,0,0.2,1)', style({ opacity: 0, transform: 'translateX(50px)' })) ], { optional: true }),
      query(':enter', [ style({ opacity: 0, transform: 'translateX(-50px)' }),
        animate('450ms 80ms cubic-bezier(0.4,0,0.2,1)', style({ opacity: 1, transform: 'translateX(0)' })) ], { optional: true }),
    ])
  ]),

  transition('* => projects', [
    query(':enter, :leave', [ style({ position: 'absolute', width: '100%', top: 0, left: 0 }) ], { optional: true }),
    group([
      query(':leave', [ animate('300ms ease', style({ opacity: 0, transform: 'scale(0.98)' })) ], { optional: true }),
      query(':enter', [ style({ opacity: 0, transform: 'translateY(35px)' }),
        animate('450ms 60ms cubic-bezier(0.4,0,0.2,1)', style({ opacity: 1, transform: 'translateY(0)' })) ], { optional: true }),
    ])
  ]),

  transition('* => contact', [
    query(':enter, :leave', [ style({ position: 'absolute', width: '100%', top: 0, left: 0 }) ], { optional: true }),
    group([
      query(':leave', [ animate('300ms ease', style({ opacity: 0, transform: 'translateY(-20px)' })) ], { optional: true }),
      query(':enter', [ style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('450ms 60ms ease', style({ opacity: 1, transform: 'translateY(0)' })) ], { optional: true }),
    ])
  ]),

  transition('* <=> *', [
    query(':enter, :leave', [ style({ position: 'absolute', width: '100%', top: 0, left: 0 }) ], { optional: true }),
    group([
      query(':leave', [ animate('280ms ease', style({ opacity: 0 })) ], { optional: true }),
      query(':enter', [ style({ opacity: 0 }), animate('380ms 80ms ease', style({ opacity: 1 })) ], { optional: true }),
    ])
  ]),
]);
