import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface KeyFact {
  value: string;
  label: string;
  description: string;
}

interface AndroidVersion {
  number: string;
  name: string;
  year: number;
}

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <!-- ─── HEADER ─── -->
    <div class="pt-32 pb-20 px-6 bg-zinc-950 border-b border-zinc-800 relative overflow-hidden">
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-android/5 rounded-full blur-3xl"></div>
      </div>
      <div class="max-w-7xl mx-auto relative z-10">
        <p class="text-android text-xs font-semibold tracking-[0.4em] uppercase mb-6">Sobre Android</p>
        <h1 class="text-[clamp(3rem,10vw,7rem)] font-black text-white leading-none tracking-tight">
          ACERCA DE<br>ANDROID
        </h1>
      </div>
    </div>

    <!-- ─── STORY ─── -->
    <section class="py-28 px-6 bg-zinc-950">
      <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">

        <!-- Text -->
        <div>
          <h2 class="text-3xl md:text-4xl font-black text-white mb-10 leading-tight">
            El sistema operativo<br>que cambió el mundo
          </h2>

          <div class="space-y-6 text-zinc-400 leading-relaxed">
            <p>
              Android nació en 2003 como proyecto de <strong class="text-white">Andy Rubin</strong>, con la visión
              original de crear un sistema operativo moderno para cámaras digitales. Google lo adquirió en 2005
              y pivotó rápidamente hacia los teléfonos móviles.
            </p>
            <p>
              El <strong class="text-white">5 de noviembre de 2007</strong> se anunció la Open Handset Alliance —
              un consorcio de 34 empresas tecnológicas y de telecomunicaciones — junto con el lanzamiento de Android
              como el primer sistema operativo libre y de código abierto para dispositivos móviles.
            </p>
            <p>
              Un año después, el <strong class="text-white">HTC Dream (T-Mobile G1)</strong> se convirtió en el primer
              teléfono comercial con Android. Desde entonces, el sistema operativo no dejó de crecer hasta convertirse
              en la plataforma móvil más usada del planeta.
            </p>
            <p>
              Hoy, Android impulsa más de <strong class="text-android">3.000 millones de dispositivos activos</strong>
              en todo el mundo, con una cuota de mercado global superior al 72%.
            </p>
          </div>
        </div>

        <!-- Key facts grid -->
        <div class="grid grid-cols-2 gap-4">
          @for (fact of keyFacts; track fact.label) {
            <div class="bg-zinc-900 border border-zinc-800 p-8 hover:border-android/40 transition-colors duration-300">
              <div class="text-4xl md:text-5xl font-black text-android mb-3">{{ fact.value }}</div>
              <div class="text-white font-bold text-sm mb-2">{{ fact.label }}</div>
              <div class="text-zinc-500 text-xs leading-relaxed">{{ fact.description }}</div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ─── OPEN SOURCE ─── -->
    <section class="py-24 px-6 bg-zinc-900 border-y border-zinc-800">
      <div class="max-w-7xl mx-auto">
        <div class="grid md:grid-cols-3 gap-px bg-zinc-800">

          <div class="bg-zinc-900 p-10">
            <div class="w-10 h-10 bg-android/10 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-5 h-5 text-android" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
              </svg>
            </div>
            <h3 class="text-white font-bold text-lg mb-3">Código Abierto</h3>
            <p class="text-zinc-500 text-sm leading-relaxed">
              AOSP (Android Open Source Project) permite que cualquier fabricante adapte Android a sus dispositivos sin costo alguno.
            </p>
          </div>

          <div class="bg-zinc-900 p-10">
            <div class="w-10 h-10 bg-android/10 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-5 h-5 text-android" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <h3 class="text-white font-bold text-lg mb-3">Ecosistema Seguro</h3>
            <p class="text-zinc-500 text-sm leading-relaxed">
              Google Play Protect analiza miles de millones de apps diariamente para proteger a los usuarios de malware y amenazas.
            </p>
          </div>

          <div class="bg-zinc-900 p-10">
            <div class="w-10 h-10 bg-android/10 rounded-lg flex items-center justify-center mb-6">
              <svg class="w-5 h-5 text-android" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 class="text-white font-bold text-lg mb-3">IA Integrada</h3>
            <p class="text-zinc-500 text-sm leading-relaxed">
              Desde Android 14, la IA generativa es parte central del sistema operativo con Google Gemini integrado de forma nativa.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── VERSIONS ─── -->
    <section class="py-28 px-6 bg-zinc-950">
      <div class="max-w-7xl mx-auto">
        <div class="mb-16">
          <p class="text-android text-xs font-semibold tracking-[0.4em] uppercase mb-4">Historial</p>
          <h2 class="text-4xl md:text-5xl font-black text-white leading-none">Versiones de Android</h2>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          @for (version of androidVersions; track version.number) {
            <div class="bg-zinc-900 border border-zinc-800 p-6 hover:border-android/40 transition-colors duration-300 group">
              <div class="text-android text-xl font-black mb-1 group-hover:text-android">{{ version.number }}</div>
              @if (version.name) {
                <div class="text-white font-semibold text-sm mb-1">{{ version.name }}</div>
              }
              <div class="text-zinc-600 text-xs">{{ version.year }}</div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ─── CTA ─── -->
    <section class="py-20 px-6 bg-zinc-950 border-t border-zinc-800">
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8">
        <p class="text-zinc-400 text-lg">Conocé cada dispositivo en detalle</p>
        <a routerLink="/timeline"
           class="px-8 py-4 bg-android text-zinc-950 font-bold text-sm tracking-widest uppercase
                  hover:bg-white transition-colors duration-200">
          Ver Timeline →
        </a>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly keyFacts: KeyFact[] = [
    {
      value: '2003',
      label: 'Fundación de Android Inc.',
      description: 'Andy Rubin crea Android como startup independiente.',
    },
    {
      value: '72%',
      label: 'Cuota de mercado global',
      description: 'Android domina el mercado mundial de smartphones.',
    },
    {
      value: '3B+',
      label: 'Dispositivos activos',
      description: 'Más de 3 mil millones de dispositivos usan Android.',
    },
    {
      value: '190+',
      label: 'Países con Android',
      description: 'Presente en casi todos los mercados del planeta.',
    },
  ];

  readonly androidVersions: AndroidVersion[] = [
    { number: 'Android 1.0', name: '', year: 2008 },
    { number: 'Android 1.5', name: 'Cupcake', year: 2009 },
    { number: 'Android 2.0', name: 'Eclair', year: 2009 },
    { number: 'Android 2.3', name: 'Gingerbread', year: 2010 },
    { number: 'Android 3.0', name: 'Honeycomb', year: 2011 },
    { number: 'Android 4.0', name: 'Ice Cream Sandwich', year: 2011 },
    { number: 'Android 4.1', name: 'Jelly Bean', year: 2012 },
    { number: 'Android 4.4', name: 'KitKat', year: 2013 },
    { number: 'Android 5.0', name: 'Lollipop', year: 2014 },
    { number: 'Android 6.0', name: 'Marshmallow', year: 2015 },
    { number: 'Android 7.0', name: 'Nougat', year: 2016 },
    { number: 'Android 8.0', name: 'Oreo', year: 2017 },
    { number: 'Android 9.0', name: 'Pie', year: 2018 },
    { number: 'Android 10', name: '', year: 2019 },
    { number: 'Android 11', name: '', year: 2020 },
    { number: 'Android 12', name: 'Material You', year: 2021 },
    { number: 'Android 13', name: 'Tiramisu', year: 2022 },
    { number: 'Android 14', name: 'Upside Down Cake', year: 2023 },
    { number: 'Android 15', name: 'Vanilla Ice Cream', year: 2024 },
    { number: 'Android 16', name: '', year: 2025 },
  ];
}
