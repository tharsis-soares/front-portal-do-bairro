# BeachScape — Angular Frontend


## Stack
- **Angular 17+** — Standalone components, functional interceptors/guards, signals
- **SCSS** — Component-scoped styles + global CSS variables and layout variants
- **RxJS** — HTTP observables with caching and pagination helpers
- **Angular Router** — Lazy-loaded feature modules, route guards, automatic bundle splitting
- **SSR-ready** — `@angular/ssr` support via simple `ng add` command

---

## Estrutura de pastas

```
src/app/
├── core/
│   ├── models/          # Interfaces TypeScript (Beach, Banner, CategoryItem, ...)
│   ├── services/        # Serviços HTTP (BeachService, BannerService, ...)
│   ├── guards/          # authGuard (CanActivateFn)
│   └── interceptors/    # authInterceptor — injeta Bearer token + trata 401
│
├── shared/
│   ├── components/
│   │   ├── navbar/          # NavbarComponent — scroll effect, links dinâmicos
│   │   ├── footer/          # FooterComponent
│   │   ├── beach-card/      # BeachCardComponent — card reutilizável de praia
│   │   ├── mini-card/       # MiniCardComponent — card compacto das abas
│   │   ├── section-header/  # SectionHeaderComponent — eyebrow + título + underline
│   │   └── promo-banner/    # PromoBannerComponent — banners/ads via API
│   ├── directives/
│   │   └── reveal.directive.ts  # bsReveal — IntersectionObserver scroll animation
│   └── pipes/
│       └── stars.pipe.ts        # stars — converte número em array de booleanos
│
├── features/
│   ├── home/
│   │   ├── home.component.*     # Orquestra seções + busca banner da API
│   │   └── components/
│   │       ├── hero/            # HeroComponent — banner fullscreen
│   │       ├── hot-beaches/     # HotBeachesComponent — busca praias em destaque
│   │       ├── categories/      # CategoriesComponent — abas com cache por tipo
│   │       └── destinations/    # DestinationsComponent — grid de destinos
│   └── admin/
│       └── admin.routes.ts      # Rotas lazy + protegidas por authGuard
│
├── app.routes.ts     # Rotas raiz com lazy loading
├── app.config.ts     # provideHttpClient + authInterceptor + provideRouter
└── app.component.ts  # Root — apenas <router-outlet>
```

---

## Banners / Propagandas

O sistema de banners é **100% orientado a dados da API** e responsivo a mudanças de layout:

```
GET /api/v1/banners?active=true&layout=promo
```

Cada banner retornado tem o tipo `Banner`:

```typescript
interface Banner {
  id: string;
  layout: 'promo' | 'hero' | 'sidebar' | 'strip'; // controla CSS variant
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  leftImageUrl?: string;
  rightImageUrl?: string;
  active: boolean;
  startsAt?: string;  // ISO date — controle de vigência
  endsAt?: string;
  trackingId?: string;
}
```

O componente `<bs-promo-banner>` automaticamente:
1. Registra uma **impressão** (`POST /banners/:id/impression`) ao renderizar
2. Registra um **clique** (`POST /banners/:id/click`) ao clicar no CTA
3. Aplica a classe CSS correta via `[ngClass]="'promo-banner--' + banner.layout"`
4. Abre o `ctaUrl` em nova aba com `noopener`

Para adicionar um novo slot de banner em qualquer página:
```typescript
// no componente pai
this.bannerService.getActive('hero').subscribe(({ data }) => {
  this.heroBanner = data[0] ?? null;
});
```

```html
<!-- no template -->
<bs-promo-banner *ngIf="heroBanner" [banner]="heroBanner"></bs-promo-banner>
```

> O componente `<bs-promo-banner>` automaticamente trata analytics (impressões/cliques), aplica a classe CSS correta (`promo-banner--${layout}`) e abre o `ctaUrl` em nova aba com `noopener`.

---

## Autenticação

- Token JWT armazenado em `localStorage` via `AuthService`
- `authInterceptor` funcional injeta `Authorization: Bearer <token>` em **todas** as requisições e trata 401
- Em caso de **401**, faz logout automático e redireciona para `/login` mantendo `returnUrl`
- Rotas admin protegidas por `authGuard` funcional

### Caching & Performance
- `CacheService` TTL (memória+session) para Beaches, Banners, Categorias
- `BeachService.getAll()` suporta filtros, ordenação, paginação e busca
- Skeleton loaders (`<app-skeleton-loader>`) mostrados sempre que dados assíncronos estão carregando
- `bsReveal` diretiva reutilizável para animações de scroll (fade, slide, zoom)

---

## Como rodar

```bash
npm install
# start dev server
ng serve
```

### Dicas rápidas
- Skeletons aparecem automaticamente em componentes de lista
- Troque `layout` em banners no backend para alterar aparência sem deploy
- Categorias têm cache por aba; alternar não re-fetch se já carregado
- Reveals: adicione `bsReveal` em qualquer elemento para animação ao scroll

### Variáveis de ambiente
- Desenvolvimento: `src/environments/environment.ts` → `apiUrl: 'http://localhost:3000/api/v1'`
- Produção: `src/environments/environment.prod.ts` → `apiUrl: 'https://api.beachscape.com.br/v1'`

---

## Para escalar

| Necessidade | Solução |
|---|---|
| Novo tipo de categoria | Adicionar em `CategoryType` (models) + backend |
| Novo layout de banner | Adicionar em `BannerLayout` + class SCSS em `promo-banner.component.scss` |
| Nova feature | Criar pasta em `features/`, adicionar rota lazy em `app.routes.ts` |
| Paginação | `BeachService.getAll({ page, perPage })` já suporta |
| SSR | `ng add @angular/ssr` — estrutura já é compatível |# front-portal-do-bairro
