import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  signal,
  computed,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavLink {
  path: string;
  label: string;
  exact: boolean;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav [class]="navClass()">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">

          <!-- Brand -->
          <a routerLink="/" class="flex items-center gap-1 group" (click)="closeMenu()">
            <svg class="w-6 h-6 text-android" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-5.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48A5.84 5.84 0 0 0 12 1.5c-.96 0-1.86.23-2.66.63L7.85.65c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.3 1.3A5.92 5.92 0 0 0 6 7h12a5.92 5.92 0 0 0-2.47-4.84zM10 5H9V4h1v1zm5 0h-1V4h1v1z"/>
            </svg>
            <span class="font-black text-white text-lg tracking-tight">Android</span>
            <span class="font-light text-zinc-400 text-lg tracking-tight">Evolution</span>
          </a>

          <!-- Desktop Links -->
          <div class="hidden md:flex items-center gap-10">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive="text-android"
                [routerLinkActiveOptions]="{ exact: link.exact }"
                class="text-zinc-400 hover:text-white transition-colors duration-200 text-sm font-medium tracking-widest uppercase"
              >
                {{ link.label }}
              </a>
            }
          </div>

          <!-- Mobile hamburger -->
          <button
            (click)="toggleMenu()"
            class="md:hidden text-zinc-400 hover:text-white p-2 transition-colors"
            aria-label="Toggle menu"
          >
            @if (isMenuOpen()) {
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            } @else {
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            }
          </button>
        </div>

        <!-- Mobile menu -->
        @if (isMenuOpen()) {
          <div class="md:hidden border-t border-zinc-800 py-4 space-y-1">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive="text-android"
                [routerLinkActiveOptions]="{ exact: link.exact }"
                (click)="closeMenu()"
                class="block px-2 py-3 text-zinc-400 hover:text-white transition-colors text-sm font-medium tracking-widest uppercase"
              >
                {{ link.label }}
              </a>
            }
          </div>
        }
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  isMenuOpen = signal(false);
  isScrolled = signal(false);

  readonly navLinks: NavLink[] = [
    { path: '/', label: 'Inicio', exact: true },
    { path: '/timeline', label: 'Timeline', exact: false },
    { path: '/about', label: 'Acerca de', exact: false },
  ];

  navClass = computed(() =>
    [
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      this.isScrolled()
        ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80'
        : 'bg-transparent',
    ].join(' ')
  );

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 24);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
