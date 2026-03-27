# Mara Voicu — Portfolio Artist Digital

Proiect Angular 15 pentru portofoliul unui artist digital, cu design dark premium violet/magenta.

## Stack
- **Angular 15** + **Tailwind CSS 3** + **Angular Animations**
- **Reactive Forms** cu validare
- **Canvas HTML5** — particule animate in hero
- **TypeScript** strict mode

## Rulare rapida
```bash
npm install
ng serve
# http://localhost:4200
```

## Pagini
| Ruta | Componenta | Descriere |
|------|------------|-----------|
| `/` | HomeComponent | Hero cu Canvas, lucrari featured, stats |
| `/about` | AboutComponent | Bio, tehnici, expozitii |
| `/projects` | ProjectsComponent | Galerie filtrare medium/serie/search |
| `/contact` | ContactComponent | Formular comision + FAQ accordion |

## Checklist Laboratoare

### Lab 2
- NavbarComponent, FooterComponent, HomeComponent
- Rutare configurata in `app-routing.module.ts`
- Home page cu continut relevant (artist digital)

### Lab 3
- 4 rute functionale
- `PortfolioService` cu 8 lucrari, tehnici, expozitii mock
- `*ngFor`, `*ngIf` pe toate paginile
- Formular comision cu `ReactiveFormsModule` + validare
- Filtrare lucrari cu `[(ngModel)]` (search bidirectional)
- Preview live prin `valueChanges`

### Lab 4
- `BrowserAnimationsModule` + 4 animatii de ruta distincte
- Canvas HTML5 cu particule colorate (violet/magenta/cyan)
- Scroll reveal cu `IntersectionObserver`
- Skill bars animate la intrare viewport
- Typewriter effect cu cursor clipitor
- Custom cursor cu lerp smoothing
- Hover cards cu transform + box-shadow
- SVG orbit animation (About page)
- FAQ accordion cu CSS transition
- Marquee strip animat (Home)
- Budget buttons cu clip-path + hover effects
