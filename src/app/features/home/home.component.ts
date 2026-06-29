import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { PHONES_DATA } from '../../core/data/phones.data';
import type { Phone } from '../../core/models/phone.model';
import { VersionsCarouselComponent } from '../../shared/components/versions-carousel/versions-carousel.component';

interface Stat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, VersionsCarouselComponent],
  template: `
    <!-- ─── HERO ─── -->
    <section class="min-h-screen flex items-center justify-center relative overflow-hidden bg-zinc-950">
      <!-- Glow background -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                    w-[700px] h-[700px] bg-android/5 rounded-full blur-3xl"></div>
        <div class="absolute top-0 right-0 w-[400px] h-[400px] bg-android/3 rounded-full blur-3xl"></div>
      </div>

      <!-- Grid overlay -->
      <div class="absolute inset-0 opacity-[0.03] pointer-events-none"
           style="background-image: linear-gradient(#3ddc84 1px, transparent 1px), linear-gradient(90deg, #3ddc84 1px, transparent 1px); background-size: 60px 60px;"></div>

      <div class="relative z-10 text-center px-6 max-w-6xl mx-auto pt-20">
        <p class="text-android text-xs font-semibold tracking-[0.4em] uppercase mb-8">
          Historia · Evolución · Tecnología
        </p>

        <h1 class="text-[clamp(3.5rem,12vw,9rem)] font-black text-white leading-none tracking-tight mb-8">
          ANDROID<br>
          <span class="text-android">EVOLUTION</span>
        </h1>

        <p class="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Desde el HTC Dream en 2008 hasta los smartphones con IA generativa de hoy.
          Un recorrido por la historia del sistema operativo más utilizado del mundo.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a routerLink="/timeline"
             class="px-8 py-4 bg-android text-zinc-950 font-bold text-sm tracking-widest uppercase
                    hover:bg-white transition-colors duration-200">
            Explorar Timeline
          </a>
          <a routerLink="/about"
             class="px-8 py-4 border border-zinc-700 text-white font-medium text-sm tracking-widest uppercase
                    hover:border-android hover:text-android transition-colors duration-200">
            Acerca de Android
          </a>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span class="text-zinc-600 text-xs tracking-widest uppercase">Scroll</span>
        <svg class="w-4 h-4 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
        </svg>
      </div>
    </section>

    <!-- ─── STATS ─── -->
    <section class="border-y border-zinc-800 py-14 bg-zinc-950">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        @for (stat of stats; track stat.label) {
          <div>
            <div class="text-4xl md:text-5xl font-black text-android mb-2">{{ stat.value }}</div>
            <div class="text-zinc-500 text-xs font-medium tracking-widest uppercase">{{ stat.label }}</div>
          </div>
        }
      </div>
    </section>

    <!-- ─── CAROUSEL ─── -->
    <app-versions-carousel />

    <!-- ─── FEATURED ─── -->
    <section class="py-28 px-6 bg-zinc-950">
      <div class="max-w-7xl mx-auto">
        <div class="mb-16">
          <p class="text-android text-xs font-semibold tracking-[0.4em] uppercase mb-4">Destacados</p>
          <h2 class="text-5xl md:text-6xl font-black text-white leading-none">
            Momentos<br>Clave
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-px bg-zinc-800">
          @for (phone of featuredPhones; track phone.id) {
            <div class="bg-zinc-950 p-10 hover:bg-zinc-900 transition-colors duration-300 group cursor-pointer"
                 (click)="goToTimeline()">
              <p class="text-android text-xs font-bold tracking-[0.3em] uppercase mb-6">{{ phone.year }}</p>
              <h3 class="text-white text-2xl font-bold mb-4 group-hover:text-android transition-colors duration-200">
                {{ phone.name }}
              </h3>
              <p class="text-zinc-500 text-sm leading-relaxed mb-8">{{ phone.description }}</p>
              <div class="flex items-center gap-2 text-zinc-600 text-xs font-medium tracking-wide group-hover:text-android/60 transition-colors">
                <span>{{ phone.androidVersion }}</span>
                <svg class="w-3 h-3 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ─── CTA ─── -->
    <section class="py-28 px-6 bg-zinc-950 border-t border-zinc-800">
      <div class="max-w-7xl mx-auto">
        <div class="bg-zinc-900 border border-zinc-800 p-12 md:p-20 relative overflow-hidden">
          <!-- Accent glow -->
          <div class="absolute -top-20 -right-20 w-64 h-64 bg-android/10 rounded-full blur-3xl pointer-events-none"></div>

          <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
            <div class="max-w-xl">
              <p class="text-android text-xs font-semibold tracking-[0.4em] uppercase mb-4">Ver todo</p>
              <h2 class="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                ¿Querés ver la<br>historia completa?
              </h2>
              <p class="text-zinc-400 leading-relaxed">
                Explorá todos los hitos de Android, desde sus humildes comienzos en 2008 hasta la revolución de la IA en 2024.
              </p>
            </div>
            <a routerLink="/timeline"
               class="shrink-0 px-10 py-5 bg-android text-zinc-950 font-black text-sm tracking-widest uppercase
                      hover:bg-white transition-colors duration-200 whitespace-nowrap">
              Ver Timeline →
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent {
  private readonly router = inject(Router);

  readonly featuredPhones: Phone[] = [
    PHONES_DATA[0], // 2008
    PHONES_DATA[3], // 2013
    PHONES_DATA[7], // 2024
  ];

  readonly stats: Stat[] = [
    { value: '16+', label: 'Años de historia' },
    { value: '8', label: 'Dispositivos icónicos' },
    { value: '3B+', label: 'Usuarios activos' },
    { value: '#1', label: 'Sistema operativo' },
  ];

  goToTimeline(): void {
    this.router.navigate(['/timeline']);
  }
}
