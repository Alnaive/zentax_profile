<template>
  <section id="portofolio" class="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="max-w-3xl mb-12">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
          Page 08 · Rekam Jejak & Diferensiasi
        </div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Portofolio Klien & Keunggulan Zentax
        </h2>
        <p class="mt-3 text-base text-slate-600">
          Selama ini Zentax telah dipercaya oleh berbagai pelaku usaha, mulai dari UMKM hingga korporasi. Kami mendampingi mereka dalam memastikan kepatuhan pajak sekaligus efisiensi biaya usaha.
        </p>
      </div>

      <!-- Part 1: Portofolio Klien (PDF Page 8 Top) -->
      <div class="mb-16">
        <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6 flex items-center gap-2">
          <span>Klien yang Telah Kami Tangani</span>
          <span class="h-px bg-slate-200 flex-1"></span>
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            v-for="client in companyStore.clients"
            :key="client.id"
            class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between text-xs mb-3">
                <span class="font-bold text-amber-600 uppercase tracking-wide">
                  {{ client.type }}
                </span>
                <span class="text-slate-400 font-mono text-[11px]">
                  Verified Client
                </span>
              </div>

              <h4 class="text-2xl font-extrabold text-slate-900 tracking-tight">
                {{ client.name }}
              </h4>

              <div class="mt-4 flex flex-wrap gap-2">
                <span
                  v-for="(s, idx) in client.scope"
                  :key="idx"
                  class="bg-slate-100 text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-md border border-slate-200/80"
                >
                  {{ s }}
                </span>
              </div>

              <p class="mt-4 text-sm text-slate-600 leading-relaxed">
                {{ client.description }}
              </p>
            </div>

            <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span class="font-semibold text-emerald-700 flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                {{ client.impact }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Part 2: Keunggulan Kompetitif Zentax (PDF Page 8 Bottom) -->
      <div>
        <div class="max-w-2xl mb-8">
          <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Kenapa Memilih Zentax Consulting?
          </h3>
          <p class="mt-1 text-sm text-slate-600">
            Nilai diferensiasi utama yang menjadikan Zentax mitra strategis yang diandalkan oleh para pelaku bisnis.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(adv, aIdx) in companyStore.competitiveAdvantages"
            :key="adv.id"
            class="bg-white rounded-xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-amber-400 transition-colors"
          >
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-amber-800 font-bold text-xs">
                  0{{ aIdx + 1 }}
                </span>
                <span class="text-[11px] font-mono text-slate-400 uppercase">Keunggulan</span>
              </div>
              <h4 class="text-base font-bold text-slate-900 tracking-tight leading-snug">
                {{ adv.title }}
              </h4>
              <p class="mt-2.5 text-xs text-slate-600 leading-relaxed">
                {{ adv.description }}
              </p>
            </div>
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
