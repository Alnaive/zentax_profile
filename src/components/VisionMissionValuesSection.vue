<template>
  <section id="nilai-visi" class="py-16 lg:py-24 bg-slate-900 text-white border-b border-slate-800">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="max-w-3xl mb-12">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
          Page 06 · Fondasi & Filosofi
        </div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Visi, Misi & Nilai Utama
        </h2>
        <p class="mt-3 text-base sm:text-lg text-slate-400">
          Prinsip dasar yang menggerakkan setiap analisis, kepatuhan, dan strategi perpajakan yang kami berikan kepada klien.
        </p>
      </div>

      <!-- Bento-style Grid for Visi, Misi, and Nilai Utama -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <!-- Visi & Misi (Left Column, col-span-5) -->
        <div class="lg:col-span-5 flex flex-col justify-between space-y-6">
          <!-- Visi Card -->
          <div class="bg-slate-800/80 rounded-2xl p-6 sm:p-8 border border-slate-700/80 shadow-md">
            <div class="flex items-center gap-3 mb-4">
              <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-slate-950 font-bold text-sm">
                V
              </span>
              <h3 class="text-lg font-bold text-white tracking-wide uppercase">
                Visi Kami
              </h3>
            </div>
            <p class="text-base sm:text-lg text-slate-200 font-medium leading-relaxed">
              "{{ companyStore.vision }}"
            </p>
          </div>

          <!-- Misi Card -->
          <div class="bg-slate-800/80 rounded-2xl p-6 sm:p-8 border border-slate-700/80 shadow-md flex-1">
            <div class="flex items-center gap-3 mb-5">
              <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-slate-950 font-bold text-sm">
                M
              </span>
              <h3 class="text-lg font-bold text-white tracking-wide uppercase">
                Misi Kami
              </h3>
            </div>
            <ul class="space-y-4 text-sm sm:text-base text-slate-300">
              <li
                v-for="(item, idx) in companyStore.mission"
                :key="idx"
                class="flex items-start gap-3"
              >
                <span class="font-mono text-xs font-bold text-amber-400 mt-1 shrink-0">
                  0{{ idx + 1 }}.
                </span>
                <span class="leading-relaxed">{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Nilai Utama (Right Column, col-span-7) -->
        <div class="lg:col-span-7 bg-slate-800/50 rounded-2xl p-6 sm:p-8 border border-slate-700/80">
          <div class="mb-6 flex items-center justify-between border-b border-slate-700 pb-4">
            <div>
              <p class="text-xs uppercase tracking-wider text-amber-400 font-bold">Prinsip Kerja</p>
              <h3 class="text-xl font-bold text-white mt-0.5">4 Nilai Utama Zentax</h3>
            </div>
            <span class="text-xs font-mono text-slate-400">Core Values</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div
              v-for="(val, index) in companyStore.coreValues"
              :key="val.title"
              class="bg-slate-900/90 rounded-xl p-5 border border-slate-700/60 hover:border-amber-500/50 transition-colors"
            >
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-mono font-bold text-amber-400">
                  0{{ index + 1 }}
                </span>
                <span class="text-[11px] text-slate-400 font-medium">
                  {{ val.summary }}
                </span>
              </div>
              <h4 class="text-lg font-bold text-white tracking-tight">
                {{ val.title }}
              </h4>
              <p class="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {{ val.description }}
              </p>
            </div>
          </div>

          <!-- Bottom Assurance Note -->
          <div class="mt-6 pt-5 border-t border-slate-700/80 flex items-center gap-3 text-xs text-slate-400">
            <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Semua pendampingan memprioritaskan ketepatan undang-undang perpajakan terbaru demi keamanan finansial klien.</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useCompanyStore } from '../stores/companyStore';

const companyStore = useCompanyStore();
</script>
