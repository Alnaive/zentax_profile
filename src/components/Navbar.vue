<template>
  <header class="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-all">
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
      <!-- Zone 1: Brand Wordmark -->
      <a href="#hero" class="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg p-1">
        <ZentaxLogo size="md" />
      </a>

      <!-- Zone 2: Single-line Text Navigation Links -->
      <nav class="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
        <a href="#profil" class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-amber-500 decoration-2">
          Tentang Kami
        </a>
        <a href="#founders" class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-amber-500 decoration-2">
          Tim Pendiri
        </a>
        <a href="#nilai-visi" class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-amber-500 decoration-2">
          Visi & Nilai
        </a>
        <a href="#layanan" class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-amber-500 decoration-2">
          Layanan
        </a>
        <a href="#portofolio" class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-amber-500 decoration-2">
          Portofolio Klien
        </a>
        <a href="#coretax-check" class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-amber-500 decoration-2">
          Coretax DJP
        </a>
      </nav>

      <!-- Zone 3: 1 Primary Action -->
      <div class="flex items-center gap-3 shrink-0">
        <a
          href="#kontak"
          class="hidden sm:inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-slate-800 transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 border border-slate-900"
        >
          Hubungi Kami
        </a>

        <!-- Mobile Menu Toggle Button -->
        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          class="md:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Toggle menu"
        >
          <svg v-if="!mobileOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Drawer / Dropdown -->
    <div v-show="mobileOpen" class="md:hidden border-b border-slate-200 bg-white px-6 py-5 shadow-lg animate-in slide-in-from-top duration-200">
      <nav class="flex flex-col gap-4 text-base font-medium text-slate-700">
        <a @click="mobileOpen = false" href="#profil" class="py-1 hover:text-amber-600 transition-colors">Tentang Kami</a>
        <a @click="mobileOpen = false" href="#founders" class="py-1 hover:text-amber-600 transition-colors">Tim Pendiri</a>
        <a @click="mobileOpen = false" href="#nilai-visi" class="py-1 hover:text-amber-600 transition-colors">Visi & Nilai</a>
        <a @click="mobileOpen = false" href="#layanan" class="py-1 hover:text-amber-600 transition-colors">Layanan Perpajakan</a>
        <a @click="mobileOpen = false" href="#portofolio" class="py-1 hover:text-amber-600 transition-colors">Portofolio & Keunggulan</a>
        <a @click="mobileOpen = false" href="#coretax-check" class="py-1 hover:text-amber-600 transition-colors">Coretax DJP Checklist</a>
        <a @click="mobileOpen = false" href="#kontak" class="mt-2 inline-flex items-center justify-center rounded-lg bg-amber-500 px-4 py-2.5 text-center font-bold text-slate-900 shadow hover:bg-amber-400 transition-colors">
          Konsultasi Pajak Sekarang
        </a>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ZentaxLogo from './ZentaxLogo.vue';

const mobileOpen = ref(false);
</script>
