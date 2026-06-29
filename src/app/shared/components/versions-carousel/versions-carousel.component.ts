import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';

interface Slide {
  version: string;
  codename: string;
  year: number;
  tagline: string;
  gradientFrom: string;
  gradientTo: string;
  accentText: string;
}

@Component({
  selector: 'app-versions-carousel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="py-28 px-6 bg-zinc-950 border-t border-zinc-800">
      <div class="max-w-7xl mx-auto">

        <!-- Section header -->
        <div class="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p class="text-android text-xs font-semibold tracking-[0.4em] uppercase mb-4">Galería</p>
            <h2 class="text-5xl md:text-6xl font-black text-white leading-none">
              Versiones<br>Android
            </h2>
          </div>
          <p class="text-zinc-500 text-sm max-w-xs leading-relaxed">
            Cada versión marcó un hito. Del verde de Gingerbread al Material You de Android 12.
          </p>
        </div>

        <!-- Carousel wrapper -->
        <div
          class="relative overflow-hidden"
          (mouseenter)="isHovered.set(true)"
          (mouseleave)="isHovered.set(false)"
        >
          <!-- Slides -->
          <div class="relative aspect-[16/8] md:aspect-[16/7] overflow-hidden">
            @for (slide of slides; track slide.version; let i = $index) {
              <div
                class="absolute inset-0 transition-opacity duration-700 ease-in-out"
                [class.opacity-100]="i === currentIndex()"
                [class.opacity-0]="i !== currentIndex()"
                [style.background]="'linear-gradient(135deg, ' + slide.gradientFrom + ' 0%, ' + slide.gradientTo + ' 100%)'"
              >
                <!-- Noise / texture overlay -->
                <div class="absolute inset-0 opacity-10"
                     style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E');"></div>

                <!-- Large background version text -->
                <div class="absolute -right-8 -bottom-8 text-[20vw] font-black leading-none select-none pointer-events-none opacity-10 text-white">
                  {{ slide.year }}
                </div>

                <!-- Android Robot (large, decorative) -->
                <div class="absolute right-8 top-1/2 -translate-y-1/2 opacity-15 hidden md:block">
                  <svg viewBox="0 0 24 24" fill="white" class="w-48 h-48 lg:w-64 lg:h-64">
                    <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-5.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48A5.84 5.84 0 0 0 12 1.5c-.96 0-1.86.23-2.66.63L7.85.65c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.3 1.3A5.92 5.92 0 0 0 6 7h12a5.92 5.92 0 0 0-2.47-4.84zM10 5H9V4h1v1zm5 0h-1V4h1v1z"/>
                  </svg>
                </div>

                <!-- Text content -->
                <div class="absolute inset-0 flex flex-col justify-end p-8 md:p-14">
                  <div class="max-w-lg">
                    <p class="text-white/50 text-xs font-bold tracking-[0.4em] uppercase mb-3">
                      {{ slide.year }}
                    </p>
                    <h3
                      class="font-black text-white leading-none mb-2"
                      style="font-size: clamp(2.5rem, 7vw, 5rem)"
                    >
                      {{ slide.version }}
                    </h3>
                    @if (slide.codename) {
                      <p class="text-white/70 text-xl md:text-2xl font-light mb-4 tracking-wide">
                        {{ slide.codename }}
                      </p>
                    }
                    <p class="text-white/50 text-sm leading-relaxed max-w-sm">
                      {{ slide.tagline }}
                    </p>
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- Prev / Next buttons -->
          <button
            (click)="prev()"
            class="absolute left-4 top-1/2 -translate-y-1/2 z-10
                   w-10 h-10 flex items-center justify-center
                   bg-black/40 hover:bg-black/70 backdrop-blur-sm
                   text-white transition-colors duration-200"
            aria-label="Anterior"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>

          <button
            (click)="next()"
            class="absolute right-4 top-1/2 -translate-y-1/2 z-10
                   w-10 h-10 flex items-center justify-center
                   bg-black/40 hover:bg-black/70 backdrop-blur-sm
                   text-white transition-colors duration-200"
            aria-label="Siguiente"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          <!-- Progress bar -->
          <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10">
            <div
              class="h-full bg-android transition-all duration-300"
              [style.width]="progressWidth()"
            ></div>
          </div>
        </div>

        <!-- Dot indicators + counter -->
        <div class="mt-6 flex items-center justify-between">
          <div class="flex gap-2">
            @for (slide of slides; track slide.version; let i = $index) {
              <button
                (click)="goTo(i)"
                class="h-1.5 rounded-full transition-all duration-300"
                [class.bg-android]="i === currentIndex()"
                [class.w-6]="i === currentIndex()"
                [class.bg-zinc-700]="i !== currentIndex()"
                [class.w-2]="i !== currentIndex()"
                [attr.aria-label]="'Ir a slide ' + (i + 1)"
              ></button>
            }
          </div>
          <span class="text-zinc-600 text-xs font-mono">
            {{ currentIndex() + 1 }} / {{ slides.length }}
          </span>
        </div>
      </div>
    </section>
  `,
})
export class VersionsCarouselComponent implements OnInit, OnDestroy {
  readonly slides: Slide[] = [
    {
      version: 'Android 1.0',
      codename: '',
      year: 2008,
      tagline: 'El inicio de todo. El primer sistema operativo Android llegó al HTC Dream y cambió para siempre la industria mobile.',
      gradientFrom: '#1a1a2e',
      gradientTo: '#16213e',
      accentText: '#3ddc84',
    },
    {
      version: 'Android 2.3',
      codename: 'Gingerbread',
      year: 2010,
      tagline: 'La versión más estable de su era. Pulió la interfaz, mejoró el rendimiento y se convirtió en la favorita de millones.',
      gradientFrom: '#134e5e',
      gradientTo: '#71b280',
      accentText: '#a8e6cf',
    },
    {
      version: 'Android 4.0',
      codename: 'Ice Cream Sandwich',
      year: 2011,
      tagline: 'Una revolución de diseño. Unificó tablets y teléfonos con Holo UI y redefinió el lenguaje visual de Android.',
      gradientFrom: '#0f3460',
      gradientTo: '#1a6085',
      accentText: '#74b9ff',
    },
    {
      version: 'Android 4.1',
      codename: 'Jelly Bean',
      year: 2012,
      tagline: 'Project Butter llevó la fluidez a 60fps. El scrolar se volvió suave y la experiencia táctil cambió para siempre.',
      gradientFrom: '#6a3093',
      gradientTo: '#a044ff',
      accentText: '#dda0dd',
    },
    {
      version: 'Android 5.0',
      codename: 'Lollipop',
      year: 2014,
      tagline: 'Material Design: el lenguaje visual más influyente de Google. Sombras, colores vibrantes y animaciones fluidas.',
      gradientFrom: '#11998e',
      gradientTo: '#38ef7d',
      accentText: '#ffffff',
    },
    {
      version: 'Android 7.0',
      codename: 'Nougat',
      year: 2016,
      tagline: 'Multitarea real con pantalla dividida, respuestas directas en notificaciones y mejoras sustanciales en rendimiento.',
      gradientFrom: '#1488cc',
      gradientTo: '#2b32b2',
      accentText: '#87ceeb',
    },
    {
      version: 'Android 12',
      codename: 'Material You',
      year: 2021,
      tagline: 'El rediseño más ambicioso de Android. Personalización dinámica con colores extraídos de tu fondo de pantalla.',
      gradientFrom: '#834d9b',
      gradientTo: '#d04ed6',
      accentText: '#f8c8f8',
    },
    {
      version: 'Android 14',
      codename: 'Upside Down Cake',
      year: 2023,
      tagline: 'La IA generativa llegó al sistema operativo. Con Gemini integrado y controles de privacidad avanzados.',
      gradientFrom: '#0f5443',
      gradientTo: '#1e8449',
      accentText: '#3ddc84',
    },
  ];

  currentIndex = signal(0);
  isHovered = signal(false);

  progressWidth = () => `${((this.currentIndex() + 1) / this.slides.length) * 100}%`;

  private intervalId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  next(): void {
    this.currentIndex.update((i) => (i + 1) % this.slides.length);
  }

  prev(): void {
    this.currentIndex.update((i) => (i - 1 + this.slides.length) % this.slides.length);
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
  }

  private startAutoPlay(): void {
    this.intervalId = setInterval(() => {
      if (!this.isHovered()) {
        this.next();
      }
    }, 4500);
  }

  private stopAutoPlay(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
