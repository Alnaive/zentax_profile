<template>
  <section id="hero" class="relative overflow-hidden bg-white pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200">
    <!-- Subtle architectural background pattern -->
    <div class="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0e2042_1px,transparent_1px)] [background-size:24px_24px]"></div>

    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
        <!-- Text Column -->
        <div class="lg:col-span-6 flex flex-col justify-center">
          <!-- Clean Unboxed Editorial Metadata -->
          <div class="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-amber-600 uppercase mb-4">
            <span>Gen Z Tax Consulting</span>
            <span aria-hidden="true" class="text-slate-300">·</span>
            <span>Samarinda, Kalimantan Timur</span>
            <span aria-hidden="true" class="text-slate-300">·</span>
            <span>Coretax DJP 2024/2025 Ready</span>
          </div>

          <!-- Main Hero Headline with text-wrap: balance -->
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] text-balance">
            Mitra Solusi Pajak dan Bisnis Anda yang Profesional & Terpercaya
          </h1>

          <!-- Body Copy -->
          <p class="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Zentax Indonesia hadir menjembatani kompleksitas regulasi perpajakan dengan solusi yang praktis, transparan, dan aplikatif. Kami mendampingi UMKM, startup, hingga perusahaan di Samarinda dan seluruh Indonesia dalam mengelola kewajiban pajak tepat waktu tanpa risiko sanksi administrasi.
          </p>

          <!-- CTAs -->
          <div class="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#konsultasi-builder"
              class="inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-slate-800 transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0"
            >
              Jadwalkan Konsultasi
              <svg class="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <a
              :href="companyStore.companyInfo.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-400 transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 shadow-sm"
            >
              <svg class="mr-2 w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.02L7.55 18.84L4.42 19.66L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z" />
              </svg>
              WA: 0822-5128-6631
            </a>
          </div>

          <!-- Trust Subtext -->
          <div class="mt-6 flex items-center gap-3 text-xs text-slate-500">
            <span class="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Konsultasi online via Zoom/GMeet atau tatap muka di Samarinda Ilir</span>
          </div>
        </div>

        <!-- Visual Hero Anchor -->
        <div class="lg:col-span-6">
          <div class="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-xl bg-slate-100 group">
            <img
              src="/src/assets/images/hero_tax_consulting_1792240425246.jpg"
              alt="Tim Zentax Indonesia Konsultan Pajak Samarinda"
              class="w-full aspect-16/9 lg:aspect-4/3 object-cover transition-transform duration-500 group-hover:scale-102"
              referrerpolicy="no-referrer"
            />
            <!-- Visual scrim gradient for contrast -->
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>

            <!-- Authentic bottom badge matching PDF cover styling -->
            <div class="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3 text-white">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-white/95 p-1.5 shadow flex items-center justify-center shrink-0">
                  <ZentaxLogo :showText="false" size="sm" />
                </div>
                <div>
                  <p class="text-xs uppercase tracking-wider text-amber-300 font-bold">Resmi Terdaftar</p>
                  <p class="text-sm font-semibold">Zentax Indonesia · Gen Z Tax Consulting</p>
                </div>
              </div>
              <div class="text-right">
                <span class="text-xs font-mono tabular-nums text-slate-200">Est. 2025 · Samarinda</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Full-width 4-column KPI / Trust Strip below Hero Split (Section 5 rule 13) -->
      <div class="mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
        <div>
          <p class="text-xs font-bold text-amber-600 uppercase tracking-wider">Tahun Berdiri</p>
          <p class="mt-1 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">2025</p>
          <p class="mt-0.5 text-xs text-slate-500">Berakar di Samarinda, Kaltim</p>
        </div>
        <div>
          <p class="text-xs font-bold text-amber-600 uppercase tracking-wider">Coretax Ready</p>
          <p class="mt-1 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">100%</p>
          <p class="mt-0.5 text-xs text-slate-500">Sistem DJP Baru & Faktur</p>
        </div>
        <div>
          <p class="text-xs font-bold text-amber-600 uppercase tracking-wider">Kepatuhan Hukum</p>
          <p class="mt-1 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">Legal</p>
          <p class="mt-0.5 text-xs text-slate-500">Sesuai UU Harmonisasi Perpajakan</p>
        </div>
        <div>
          <p class="text-xs font-bold text-amber-600 uppercase tracking-wider">Fleksibilitas</p>
          <p class="mt-1 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">Hybrid</p>
          <p class="mt-0.5 text-xs text-slate-500">Online & Konsultasi Tatap Muka</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useCompanyStore } from '../stores/companyStore';
import ZentaxLogo from './ZentaxLogo.vue';

const companyStore = useCompanyStore();
</script>
