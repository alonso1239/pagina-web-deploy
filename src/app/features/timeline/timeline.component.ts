import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PHONES_DATA } from '../../core/data/phones.data';
import type { Phone } from '../../core/models/phone.model';

@Component({
  selector: 'app-timeline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <!-- ─── HEADER ─── -->
    <div class="pt-32 pb-20 px-6 bg-zinc-950 border-b border-zinc-800 relative overflow-hidden">
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-android/5 rounded-full blur-3xl"></div>
      </div>
      <div class="max-w-7xl mx-auto relative z-10">
        <p class="text-android text-xs font-semibold tracking-[0.4em] uppercase mb-6">Línea de tiempo</p>
        <h1 class="text-[clamp(3rem,10vw,7rem)] font-black text-white leading-none tracking-tight mb-6">
          ANDROID<br>TIMELINE
        </h1>
        <p class="text-zinc-400 text-lg max-w-2xl leading-relaxed">
          16 años de innovación. Del primer smartphone Android hasta la era de la inteligencia artificial generativa.
        </p>
      </div>
    </div>

    <!-- ─── TIMELINE ─── -->
    <section class="py-24 px-6 bg-zinc-950">
      <div class="max-w-5xl mx-auto">
        <div class="relative">

          <!-- Vertical line -->
          <div class="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-zinc-800"
               style="transform: translateX(-50%)"></div>

          @for (phone of phones; track phone.id; let isEven = $even) {

            <div class="relative mb-16 last:mb-0">
              <!-- Glow dot on the line -->
              <div class="absolute left-5 md:left-1/2 top-10 z-10"
                   style="transform: translate(-50%, 0)">
                <div class="w-4 h-4 rounded-full bg-android ring-4 ring-zinc-950
                            shadow-[0_0_14px_rgba(61,220,132,0.6)]"></div>
              </div>

              <!-- Card — alternates sides on md+ via CSS classes defined in styles.css -->
              <div [class]="isEven ? 'tl-card-left' : 'tl-card-right'">
                <div class="bg-zinc-900 border border-zinc-800 p-8
                            hover:border-android/40 transition-all duration-300 group">

                  <!-- Year + codename -->
                  <div class="flex items-center gap-4 mb-5">
                    <span class="text-4xl font-black text-android leading-none">{{ phone.year }}</span>
                    @if (phone.androidName) {
                      <span class="text-[10px] font-bold tracking-widest uppercase
                                   text-zinc-500 bg-zinc-800 px-3 py-1.5">
                        {{ phone.androidName }}
                      </span>
                    }
                  </div>

                  <!-- Title -->
                  <h3 class="text-white text-xl font-bold mb-1
                             group-hover:text-android transition-colors duration-200">
                    {{ phone.name }}
                  </h3>
                  <p class="text-android/60 text-xs font-semibold tracking-widest uppercase mb-5">
                    {{ phone.androidVersion }}
                  </p>

                  <!-- Description -->
                  <p class="text-zinc-400 text-sm leading-relaxed mb-7">
                    {{ phone.description }}
                  </p>

                  <!-- Feature tags -->
                  <div class="flex flex-wrap gap-2 mb-6">
                    @for (feature of phone.features; track feature) {
                      <span class="text-xs text-zinc-500 border border-zinc-700 px-3 py-1
                                   group-hover:border-zinc-600 transition-colors">
                        {{ feature }}
                      </span>
                    }
                  </div>

                  <!-- Highlight -->
                  <div class="flex items-center gap-2 text-android/70 text-xs font-semibold tracking-widest uppercase">
                    <div class="w-4 h-px bg-android/50"></div>
                    {{ phone.highlight }}
                  </div>
                </div>
              </div>

            </div>
          }

        </div>
      </div>
    </section>

    <!-- ─── CTA ─── -->
    <section class="py-20 px-6 bg-zinc-950 border-t border-zinc-800">
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8">
        <p class="text-zinc-400 text-lg">¿Querés saber más sobre Android?</p>
        <a routerLink="/about"
           class="px-8 py-4 border border-zinc-700 text-white font-medium text-sm tracking-widest uppercase
                  hover:border-android hover:text-android transition-colors duration-200">
          Acerca de Android →
        </a>
      </div>
    </section>
  `,
})
export class TimelineComponent {
  readonly phones: Phone[] = PHONES_DATA;
}
