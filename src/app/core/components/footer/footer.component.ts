import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface SocialLink {
  label: string;
  href: string;
  icon: 'twitter' | 'instagram' | 'youtube' | 'github';
}

interface ContactItem {
  label: string;
  value: string;
  href: string;
  icon: 'email' | 'phone' | 'whatsapp';
}

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <footer class="bg-zinc-950 border-t border-zinc-800">

      <!-- Main footer grid -->
      <div class="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          <!-- Col 1: Brand + description + social -->
          <div class="lg:col-span-1">
            <a routerLink="/" class="flex items-center gap-1.5 mb-4">
              <svg class="w-6 h-6 text-android shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-5.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48A5.84 5.84 0 0 0 12 1.5c-.96 0-1.86.23-2.66.63L7.85.65c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.3 1.3A5.92 5.92 0 0 0 6 7h12a5.92 5.92 0 0 0-2.47-4.84zM10 5H9V4h1v1zm5 0h-1V4h1v1z"/>
              </svg>
              <span class="font-black text-white text-lg">Android</span>
              <span class="font-light text-zinc-400 text-lg">Evolution</span>
            </a>

            <p class="text-zinc-500 text-sm leading-relaxed mb-6">
              Un recorrido por 16 años de historia del sistema operativo más usado del planeta. De 2008 a la actualidad.
            </p>

            <!-- Social links -->
            <p class="text-zinc-600 text-xs font-semibold tracking-widest uppercase mb-3">Seguinos</p>
            <div class="flex gap-3">
              @for (social of socialLinks; track social.label) {
                <a
                  [href]="social.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  [attr.aria-label]="social.label"
                  class="w-9 h-9 flex items-center justify-center border border-zinc-800
                         text-zinc-500 hover:text-android hover:border-android
                         transition-colors duration-200"
                >
                  @switch (social.icon) {
                    @case ('twitter') {
                      <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    }
                    @case ('instagram') {
                      <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    }
                    @case ('youtube') {
                      <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    }
                    @case ('github') {
                      <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                      </svg>
                    }
                  }
                </a>
              }
            </div>
          </div>

          <!-- Col 2: Navegación -->
          <div>
            <h3 class="text-white text-xs font-semibold tracking-widest uppercase mb-6">Navegación</h3>
            <ul class="space-y-3">
              @for (link of navLinks; track link.path) {
                <li>
                  <a
                    [routerLink]="link.path"
                    class="text-zinc-500 hover:text-android text-sm transition-colors duration-200
                           flex items-center gap-2 group"
                  >
                    <span class="w-4 h-px bg-zinc-800 group-hover:bg-android group-hover:w-6
                                 transition-all duration-200"></span>
                    {{ link.label }}
                  </a>
                </li>
              }
            </ul>

            <h3 class="text-white text-xs font-semibold tracking-widest uppercase mb-6 mt-8">Contenido</h3>
            <ul class="space-y-3">
              @for (link of contentLinks; track link.label) {
                <li>
                  <a
                    [routerLink]="link.path"
                    class="text-zinc-500 hover:text-android text-sm transition-colors duration-200
                           flex items-center gap-2 group"
                  >
                    <span class="w-4 h-px bg-zinc-800 group-hover:bg-android group-hover:w-6
                                 transition-all duration-200"></span>
                    {{ link.label }}
                  </a>
                </li>
              }
            </ul>
          </div>

          <!-- Col 3: Contacto -->
          <div>
            <h3 class="text-white text-xs font-semibold tracking-widest uppercase mb-6">Contacto</h3>
            <ul class="space-y-5">
              @for (item of contactItems; track item.label) {
                <li>
                  <a [href]="item.href" class="flex items-start gap-3 group">
                    <span class="mt-0.5 w-8 h-8 shrink-0 flex items-center justify-center
                                 border border-zinc-800 text-zinc-500
                                 group-hover:border-android group-hover:text-android
                                 transition-colors duration-200">
                      @switch (item.icon) {
                        @case ('email') {
                          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                          </svg>
                        }
                        @case ('phone') {
                          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                          </svg>
                        }
                        @case ('whatsapp') {
                          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                        }
                      }
                    </span>
                    <span>
                      <span class="block text-zinc-600 text-xs font-semibold tracking-widest uppercase mb-0.5">
                        {{ item.label }}
                      </span>
                      <span class="text-zinc-400 text-sm group-hover:text-android transition-colors duration-200">
                        {{ item.value }}
                      </span>
                    </span>
                  </a>
                </li>
              }
            </ul>
          </div>

          <!-- Col 4: Ubicación -->
          <div>
            <h3 class="text-white text-xs font-semibold tracking-widest uppercase mb-6">Ubicación</h3>

            <!-- Google Maps embed -->
            <div class="relative border border-zinc-800 mb-5 overflow-hidden" style="height:150px">
              <iframe
                src="https://maps.google.com/maps?q=Av.+Corrientes+1234,+Buenos+Aires,+Argentina&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="150"
                style="border:0;filter:invert(90%) hue-rotate(180deg) saturate(0.8)"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Ubicación en Google Maps"
              ></iframe>
            </div>

            <address class="not-italic space-y-3">
              <p class="text-zinc-400 text-sm flex items-start gap-2">
                <svg class="w-4 h-4 text-android shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>
                  Av. Corrientes 1234, Piso 4<br>CABA, Argentina
                </span>
              </p>
              <p class="text-zinc-400 text-sm flex items-center gap-2">
                <svg class="w-4 h-4 text-android shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                Lun – Vie: 9:00 – 18:00
              </p>
              <p class="text-zinc-500 text-xs">GMT-3 · Hora de Argentina</p>
            </address>
          </div>

        </div>
      </div>

      <!-- Bottom bar -->
      <div class="border-t border-zinc-800/60">
        <div class="max-w-7xl mx-auto px-6 lg:px-8 py-5
                    flex flex-col sm:flex-row items-center justify-between gap-3">
          <p class="text-zinc-600 text-xs">
            &copy; {{ year }} Android Evolution. Proyecto educativo sin fines de lucro.
          </p>
          <div class="flex items-center gap-4 flex-wrap justify-center">
            <span class="text-zinc-700 text-xs cursor-pointer hover:text-zinc-500 transition-colors">Privacidad</span>
            <span class="text-zinc-800">·</span>
            <span class="text-zinc-700 text-xs cursor-pointer hover:text-zinc-500 transition-colors">Términos</span>
            <span class="text-zinc-800">·</span>
            <span class="text-zinc-700 text-xs">Android™ es marca de Google LLC</span>
          </div>
        </div>
      </div>

    </footer>
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();

  readonly navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/timeline', label: 'Timeline' },
    { path: '/about', label: 'Acerca de' },
  ];

  readonly contentLinks = [
    { path: '/timeline', label: 'Historia 2008 – 2024' },
    { path: '/about', label: 'Versiones de Android' },
    { path: '/about', label: 'Open Source & AOSP' },
  ];

  readonly contactItems: ContactItem[] = [
    {
      label: 'Email',
      value: 'hola@androidevolution.ar',
      href: 'mailto:hola@androidevolution.ar',
      icon: 'email',
    },
    {
      label: 'Teléfono',
      value: '+54 11 4000-0000',
      href: 'tel:+541140000000',
      icon: 'phone',
    },
    {
      label: 'WhatsApp',
      value: '+54 11 9000-0000',
      href: 'https://wa.me/5491190000000',
      icon: 'whatsapp',
    },
  ];

  readonly socialLinks: SocialLink[] = [
    { label: 'Twitter / X', href: '#', icon: 'twitter' },
    { label: 'Instagram',   href: '#', icon: 'instagram' },
    { label: 'YouTube',     href: '#', icon: 'youtube' },
    { label: 'GitHub',      href: '#', icon: 'github' },
  ];
}
