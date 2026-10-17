<template>
  <section id="coretax-check" class="py-16 lg:py-24 bg-white border-b border-slate-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <!-- Explanatory Column -->
        <div class="lg:col-span-5">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
            Regulasi Terkini DJP 2024/2025
          </div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Kesiapan Bisnis Anda Menghadapi Coretax DJP
          </h2>
          <p class="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Sistem Inti Administrasi Perpajakan (Coretax) memperbarui seluruh alur penerbitan faktur pajak, validasi NIK 16 digit, hingga pelaporan SPT terpadu. Zentax siap mendampingi migrasi data dan operasional pajak Anda agar transisi berjalan mulus tanpa kendala administratif.
          </p>

          <!-- Status Card -->
          <div class="mt-8 rounded-2xl bg-slate-900 p-6 text-white border border-slate-800">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-xs uppercase tracking-wider text-amber-400 font-bold">Skor Kesiapan Anda</p>
                <p class="mt-1 text-3xl font-mono font-extrabold text-white tabular-nums">
                  {{ companyStore.coretaxScore }}%
                </p>
              </div>
              <div class="text-right">
                <span
                  :class="[
                    'px-2.5 py-1 text-xs font-bold rounded-full',
                    companyStore.coretaxScore >= 80
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : companyStore.coretaxScore >= 40
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  ]"
                >
                  {{
                    companyStore.coretaxScore >= 80
                      ? 'Siap Transisi'
                      : companyStore.coretaxScore >= 40
                      ? 'Perlu Penyesuaian'
                      : 'Belum Siap'
                  }}
                </span>
              </div>
            </div>

            <!-- Progress Bar -->
            <div class="mt-4 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                class="h-full bg-amber-400 transition-all duration-300"
                :style="{ width: `${companyStore.coretaxScore}%` }"
              ></div>
            </div>

            <p class="mt-4 text-xs text-slate-300 leading-relaxed">
              {{
                companyStore.coretaxScore === 100
                  ? 'Selamat! Bisnis Anda telah memenuhi poin dasar kesiapan Coretax. Zentax dapat membantu memastikan audit dan validasi final.'
                  : 'Masih ada poin kesiapan yang belum terpenuhi. Hubungi konsultan Zentax untuk pendampingan teknis dan validasi berkas.'
              }}
            </p>

            <a
              :href="companyStore.companyInfo.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-4 inline-flex items-center justify-center w-full rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors"
            >
              Konsultasi Coretax via WhatsApp
            </a>
          </div>
        </div>

        <!-- Interactive Checklist Column -->
        <div class="lg:col-span-7 bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
          <div class="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
            <h3 class="text-lg font-bold text-slate-900">
              Checklist Kesiapan Administratif & Teknis
            </h3>
            <span class="text-xs text-slate-500 font-mono">Centang yang sudah selesai</span>
          </div>

          <div class="space-y-3.5">
            <div
              v-for="item in companyStore.coretaxChecklist"
              :key="item.id"
              @click="companyStore.toggleChecklistItem(item.id)"
              :class="[
                'flex items-start gap-3.5 p-4 rounded-xl border transition-all cursor-pointer select-none',
                item.checked
                  ? 'bg-white border-amber-300 shadow-xs'
                  : 'bg-white/60 border-slate-200 hover:border-slate-300'
              ]"
            >
              <div
                :class="[
                  'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors',
                  item.checked
                    ? 'bg-slate-900 border-slate-900 text-amber-400'
                    : 'border-slate-300 bg-white'
                ]"
              >
                <svg v-if="item.checked" class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
              </div>
              <div class="flex-1">
                <p
                  :class="[
                    'text-sm font-semibold transition-colors',
                    item.checked ? 'text-slate-900' : 'text-slate-600'
                  ]"
                >
                  {{ item.label }}
                </p>
              </div>
            </div>
          </div>

          <div class="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>Dikelola oleh Pinia Store</span>
            <button
              type="button"
              @click="companyStore.coretaxChecklist.forEach(i => i.checked = false)"
              class="text-xs font-semibold text-slate-700 hover:text-rose-600 transition-colors"
            >
              Reset Checklist
            </button>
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
