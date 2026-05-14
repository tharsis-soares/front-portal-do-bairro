// ─── Core Domain Models ──────────────────────────────────────────────────────

/**
 * Represents a beach listing in the BeachScape platform.
 * Core domain entity returned by {@link BeachService} endpoints.
 */
export interface Beach {
  /** Unique identifier from the backend. */
  id: string;
  /** Display name shown in cards and detail pages (e.g. "Praia da Ferrugem"). */
  name: string;
  /** Short descriptive text; also used as location fallback in card templates. */
  description: string;
  /** Absolute URL of the hero image (Unsplash or backend CDN). */
  imageUrl: string;
  /** Activity category tag (e.g. "Surf", "Família", "Mergulho"). */
  category: string;
  /** Aggregate star rating on a 0–5 scale. */
  rating: number;
  /** When `true` the beach is surfaced in the "Em destaque" carousel. */
  featured: boolean;
  // ── Card display helpers ──────────────────────────────────────────────
  /** Short label rendered on the card badge overlay (e.g. "Em alta"). */
  badgeText?: string;
  /** CSS hex colour for the badge background (defaults to coral `#E8644A`). */
  badgeColor?: string;
  /** Price label shown on the card (displayed as "Grátis" when absent). */
  price?: string;
  /** Human-readable location string (e.g. "Garopaba, SC"). */
  location?: string;
  /** Current surf/swimming condition label (e.g. "Excelente", "Boa"). */
  condition?: string;
  /** Wave height description shown as a floating overlay (e.g. "1.5–2m"). */
  waveInfo?: string;
}

/**
 * Promotional banner managed via the admin panel and served through
 * {@link BannerService}. Supports four layout contexts.
 */
export interface Banner {
  /** Unique identifier from the backend. */
  id: string;
  /** Primary headline text. */
  title: string;
  /** Secondary supporting text. */
  subtitle: string;
  /** Absolute URL of the banner image. */
  imageUrl: string;
  /** Optional navigation URL (internal route or external link). */
  link?: string;
  /** Display sort order; lower values appear first. */
  order: number;
  /** When `false` the banner is hidden from all public pages. */
  active: boolean;
  /**
   * Determines which slot the banner occupies:
   * - `hero`    — full-width top-of-page hero
   * - `promo`   — mid-page promotional block
   * - `strip`   — thin horizontal strip
   * - `sidebar` — sidebar widget
   */
  layout: 'hero' | 'promo' | 'strip' | 'sidebar';
}

/**
 * Navigation / filter category item used in tab-based UIs
 * (e.g. CategoriesComponent pills, sidebar filters).
 */
export interface CategoryItem {
  /** Unique slug identifier (e.g. "surf", "mergulho"). */
  id: string;
  /** Display name (e.g. "Surf", "Mergulho"). */
  name: string;
  /** Emoji or icon identifier for the tab button. */
  icon: string;
  /** Optional accent colour (CSS hex) for active state styling. */
  color?: string;
}

/**
 * Top-level travel destination grouping multiple beaches and attractions
 * (e.g. "Garopaba", "Fernando de Noronha").
 */
export interface Destination {
  /** Unique identifier from the backend. */
  id: string;
  /** Destination name (e.g. "Garopaba"). */
  name: string;
  /** State or country context (e.g. "Santa Catarina"). */
  country: string;
  /** Hero image URL. */
  imageUrl: string;
  /** Short marketing description shown in destination cards. */
  description: string;
  /** Number of indexed beaches in this destination. */
  beachCount: number;
  /** Number of other attractions (restaurants, events, etc.). */
  attractionCount: number;
  /** When `true` the destination is pinned in featured sections. */
  featured?: boolean;
  /** Eagerly loaded beach listings (only present when fetched with `include=beaches`). */
  beaches?: Beach[];
}

// ─── Auth Responses ──────────────────────────────────────────────────────────

/**
 * Payload returned by `POST /auth/login`.
 * Tokens are included for completeness but **must not** be stored in
 * client-side storage — the server sets HttpOnly cookies automatically.
 */
export interface AuthResponse {
  userId: string;
  email: string;
  role: string;
  /** @deprecated Managed via HttpOnly cookie — do not persist on the client. */
  accessToken: string;
  /** @deprecated Managed via HttpOnly cookie — do not persist on the client. */
  refreshToken: string;
}

/**
 * Payload returned by `POST /auth/register`.
 * Indicates successful account creation; the user must verify their email.
 */
export interface RegisterResponse {
  userId: string;
  email: string;
  /** Human-readable status message (e.g. "Verification email sent"). */
  message: string;
}

/**
 * Payload returned by `GET /auth/me`.
 * Used by {@link AuthService.bootstrap} to hydrate the in-memory session
 * from an existing HttpOnly cookie without re-exposing tokens.
 */
export interface MeResponse {
  email: string;
  /** List of role strings (e.g. `["ROLE_USER", "ROLE_TENANT_ADMIN"]`). */
  roles: string[];
}

/**
 * Payload returned by `POST /auth/refresh`.
 * Rotated tokens are set as HttpOnly cookies by the server; the client
 * does not need to store the values contained here.
 */
export interface RefreshResponse {
  /** @deprecated Rotation is server-side. Do not persist. */
  accessToken: string;
  /** @deprecated Rotation is server-side. Do not persist. */
  refreshToken: string;
}

/** Generic success message envelope returned by simple mutation endpoints. */
export interface MessageResponse {
  message: string;
}

/**
 * Structured error body returned by the API on 4xx/5xx responses.
 * Parsed by the global error handler in the auth interceptor.
 */
export interface ApiError {
  /** HTTP status code (e.g. 401, 403, 404). */
  status: number;
  /** Short error code string (e.g. "Unauthorized", "Not Found"). */
  error: string;
  /** Human-readable error description. */
  message: string;
  /** ISO 8601 timestamp of when the error occurred on the server. */
  timestamp: string;
}

/**
 * Authenticated user session object held in {@link AuthService} memory.
 * Not persisted to storage — reconstructed from `GET /auth/me` on bootstrap.
 */
export interface User {
  /** Backend user UUID (absent for unauthenticated placeholders). */
  id?: string;
  email: string;
  /**
   * Raw role strings from the backend (may include `ROLE_` prefix).
   * Use {@link AuthService.hasRole} for normalised role checks.
   */
  roles: string[];
}

// ─── Listing Domain Models ───────────────────────────────────────────────────

/** Discriminated union of all content types surfaced by listing queries. */
export type ActivityCategory = 'surf' | 'mergulho' | 'passeios' | 'trilhas';

/**
 * Restaurant listing as returned by the gastronomy API endpoints.
 */
export interface Restaurant {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  /** Cuisine type (e.g. "Frutos do Mar", "Contemporâneo"). */
  cuisine: string;
  location: string;
  /** 0–5 star rating. */
  rating: number;
  /** Price tier indicator (e.g. "R$ 50–100 / pessoa"). */
  priceRange: string;
  featured?: boolean;
  phone?: string;
  /** Formatted opening hours string (e.g. "Ter–Dom 12h–22h"). */
  hours?: string;
}

/**
 * Accommodation listing (pousada, hotel, chalé, eco-lodge, etc.).
 */
export interface Accommodation {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  /** Property type label (e.g. "Pousada", "Resort", "Chalé"). */
  type: string;
  location: string;
  /** 0–5 star rating. */
  rating: number;
  /** Formatted nightly rate (e.g. "R$ 350 / noite"). */
  pricePerNight: string;
  featured?: boolean;
  /** List of amenity labels (e.g. ["Wi-Fi", "Piscina", "Café da manhã"]). */
  amenities?: string[];
}

/**
 * Event listing (festival, workshop, competition, recurring activity).
 */
export interface Event {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  /** Category label (e.g. "Festival", "Esporte", "Gastronomia"). */
  category: string;
  location: string;
  /** ISO 8601 date string or human-readable date (e.g. "15 Mar 2026"). */
  date: string;
  /** Formatted price or "Gratuito". */
  price: string;
  featured?: boolean;
}

/**
 * Guided or self-led activity offered by a partner (surf lesson, dive tour, etc.).
 */
export interface Activity {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  /** Typed category for filtering; see {@link ActivityCategory}. */
  category: ActivityCategory;
  location: string;
  /** Human-readable duration (e.g. "2h", "Meio dia"). */
  duration: string;
  /** Difficulty tier (e.g. "Iniciante", "Intermediário", "Avançado"). */
  difficulty: string;
  /** Formatted price string (e.g. "R$ 120 / pessoa"). */
  price: string;
  /** 0–5 star rating. */
  rating: number;
  featured?: boolean;
}

/**
 * Business partner registered on the platform (surf school, tour operator, etc.).
 */
export interface Partner {
  id: string;
  name: string;
  description: string;
  /** Absolute URL of the partner logo image. */
  logoUrl: string;
  /** Optional public website URL. */
  website?: string;
  /** Category label (e.g. "Escola de Surf", "Operadora de Turismo"). */
  category: string;
}

/**
 * Union type of all searchable listing entities.
 * Used by generic listing components and search results.
 */
export type ListingItem = Beach | Restaurant | Accommodation | Event | Activity | Destination;

/**
 * Discriminator string that identifies the concrete type within a {@link ListingItem}.
 */
export type ListingType = 'beach' | 'restaurant' | 'accommodation' | 'event' | 'activity' | 'destination';

// ─── User Management ─────────────────────────────────────────────────────────

/**
 * Role levels available on the platform, ordered from most to least privileged.
 * Used by {@link roleGuard} and the admin user-management API.
 */
export type UserRole =
  | 'SUPER_ADMIN'       // Full platform access; can create/delete tenants
  | 'TENANT_ADMIN'      // Manages one tenant and its users
  | 'BUSINESS_OWNER'    // Manages a single business listing
  | 'RESTAURANT_MANAGER'// Manages a single restaurant listing
  | 'USER';             // Authenticated end-user with no management rights

/**
 * Lightweight user record returned by `GET /users/admin/users` paginated list.
 */
export interface UserListItem {
  id: string;
  email: string;
  /** When `true` the user has platform-wide super-admin privileges. */
  platformAdmin: boolean;
  /** When `false` the account is suspended and cannot sign in. */
  active: boolean;
  /** Whether the user has completed email verification. */
  emailVerified: boolean;
  /** ISO 8601 account creation timestamp. */
  createdAt: string;
}

/**
 * Generic paginated response envelope used by Spring-style paginated APIs.
 * @template T  Type of each record in `content`.
 */
export interface Page<T> {
  /** Slice of records for the current page. */
  content: T[];
  /** Total number of records across all pages. */
  totalElements: number;
  /** Total number of pages given the current `size`. */
  totalPages: number;
  /** Zero-based current page index. */
  number: number;
  /** Number of records per page. */
  size: number;
}

/** Request body for `POST /admin/users` — creates and invites a new user. */
export interface InviteUserRequest {
  email: string;
  /** Initial role assigned to the new user. */
  role: UserRole;
}

/** Request body for `PUT /admin/users/:id/role`. */
export interface UpdateRoleRequest {
  role: UserRole;
}

/** Request body for `PATCH /admin/users/:id/status`. */
export interface UpdateStatusRequest {
  /** Pass `true` to activate or `false` to suspend the account. */
  active: boolean;
}
