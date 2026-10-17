<template>
  <section id="founders" class="py-16 lg:py-24 bg-white border-b border-slate-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="max-w-3xl mb-12">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
          Page 04 · Leadership & Konsultan
        </div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Tim Pendiri Zentax Indonesia
        </h2>
        <p class="mt-3 text-base sm:text-lg text-slate-600">
          Didirikan oleh praktisi perpajakan dan perbankan lulusan Politeknik Negeri Samarinda dengan pengalaman nyata sebagai Supervisor (SPV) Pajak industri.
        </p>
      </div>

      <!-- Founders 2-column Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <div
          v-for="founder in companyStore.founders"
          :key="founder.name"
          class="flex flex-col bg-slate-50/70 rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        >
          <!-- Founder Image & Badge Header -->
          <div class="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 sm:p-8 bg-white border-b border-slate-200">
            <div class="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-2xl overflow-hidden border-2 border-amber-400 shadow-md">
              <img
                :src="founder.image"
                :alt="founder.name"
                class="w-full h-full object-cover"
                referrerpolicy="no-referrer"
              />
            </div>
            <div class="text-center sm:text-left flex-1">
              <span class="text-xs font-bold uppercase tracking-wider text-amber-600">
                Founder · Zentax Indonesia
              </span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                {{ founder.name }}
              </h3>
              <p class="text-sm font-semibold text-slate-700 mt-1">
                {{ founder.role }}
              </p>
              <div class="mt-3 text-xs text-slate-500 space-y-0.5">
                <p><span class="font-semibold text-slate-700">Pendidikan:</span> {{ founder.education }}</p>
                <p><span class="font-semibold text-slate-700">Institusi:</span> {{ founder.institution }}</p>
              </div>
            </div>
          </div>

          <!-- Professional Experience Timeline (Faithful to PDF Page 4) -->
          <div class="p-6 sm:p-8 flex-1 flex flex-col justify-between">
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                <span>Pengalaman Kerja Profesional</span>
                <span class="h-px bg-slate-200 flex-1"></span>
              </h4>

              <div class="space-y-4">
                <div
                  v-for="(exp, idx) in founder.experience"
                  :key="idx"
                  class="relative pl-6 border-l-2 border-amber-400"
                >
                  <div class="absolute -left-1.5 top-1 w-2.5 h-2.5 rounded-full bg-slate-900 border-2 border-white"></div>
                  <div class="flex items-center justify-between gap-2">
                    <p class="text-sm font-bold text-slate-900">
                      {{ exp.company }}
                    </p>
                    <span class="font-mono text-xs text-slate-500 shrink-0 tabular-nums">
                      {{ exp.period }}
                    </span>
                  </div>
                  <p class="text-xs font-semibold text-amber-700 mt-0.5">
                    {{ exp.role }}
                  </p>
                </div>
              </div>

              <!-- Brief specialization -->
              <p class="mt-6 text-xs text-slate-600 leading-relaxed bg-white rounded-xl p-3.5 border border-slate-200/80">
                <span class="font-bold text-slate-800">Fokus Keahlian:</span> {{ founder.bio }}
              </p>
            </div>

            <!-- Quick connect -->
            <div class="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
              <span class="text-slate-500">Konsultan Pajak Aktif</span>
              <a
                :href="companyStore.companyInfo.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="font-semibold text-amber-600 hover:text-amber-700 transition-colors inline-flex items-center gap-1"
              >
                Konsultasi Langsung
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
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
