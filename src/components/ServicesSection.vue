<template>
  <section id="layanan" class="py-16 lg:py-24 bg-white border-b border-slate-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div class="max-w-2xl">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
            Page 07 · Solusi Lengkap
          </div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Layanan Perpajakan Zentax
          </h2>
          <p class="mt-3 text-base text-slate-600">
            Mulai dari kepatuhan administrasi rutin hingga konsultasi perencanaan strategis. Dirancang agar bisnis Anda bebas risiko denda dan efisien secara finansial.
          </p>
        </div>

        <!-- Filter Segmented Control (allowed interactive buttons) -->
        <div class="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 shrink-0">
          <button
            type="button"
            @click="companyStore.selectedServiceCategory = 'all'"
            :class="[
              'px-4 py-2 text-xs font-bold rounded-lg transition-all duration-150 whitespace-nowrap',
              companyStore.selectedServiceCategory === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            ]"
          >
            Semua Layanan
          </button>
          <button
            type="button"
            @click="companyStore.selectedServiceCategory = 'kepatuhan'"
            :class="[
              'px-4 py-2 text-xs font-bold rounded-lg transition-all duration-150 whitespace-nowrap',
              companyStore.selectedServiceCategory === 'kepatuhan'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            ]"
          >
            Kepatuhan Pajak (Compliance)
          </button>
          <button
            type="button"
            @click="companyStore.selectedServiceCategory = 'konsultasi'"
            :class="[
              'px-4 py-2 text-xs font-bold rounded-lg transition-all duration-150 whitespace-nowrap',
              companyStore.selectedServiceCategory === 'konsultasi'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            ]"
          >
            Konsultasi & Advisory
          </button>
        </div>
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="service in companyStore.filteredServices"
          :key="service.id"
          class="relative flex flex-col justify-between bg-slate-50/60 rounded-2xl p-6 sm:p-7 border border-slate-200/90 hover:border-amber-400 hover:shadow-md transition-all duration-200 group"
        >
          <div>
            <!-- Category and Badge -->
            <div class="flex items-center justify-between text-xs mb-3">
              <span class="font-bold uppercase tracking-wider text-amber-700">
                {{ service.category === 'kepatuhan' ? 'Kepatuhan Pajak' : 'Konsultasi Pajak' }}
              </span>
              <span class="text-slate-500 font-mono text-[11px]">
                {{ service.badge }}
              </span>
            </div>

            <!-- Title -->
            <h3 class="text-xl font-bold text-slate-900 tracking-tight group-hover:text-amber-700 transition-colors">
              {{ service.title }}
            </h3>

            <!-- Description -->
            <p class="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {{ service.description }}
            </p>

            <!-- Sub-items (Directly from PDF Page 7) -->
            <div class="mt-5 pt-4 border-t border-slate-200/80">
              <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                Cakupan Pekerjaan:
              </p>
              <ul class="space-y-2 text-xs text-slate-700">
                <li
                  v-for="(sub, sIdx) in service.subItems"
                  :key="sIdx"
                  class="flex items-start gap-2"
                >
                  <span class="font-semibold text-slate-900 min-w-16">{{ sub.name }}</span>
                  <span class="text-slate-400">·</span>
                  <span class="text-slate-600">{{ sub.detail }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Bottom Action -->
          <div class="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between">
            <span class="text-xs text-slate-500">Konsultasikan kebutuhan ini</span>
            <a
              href="#konsultasi-builder"
              @click="companyStore.consultationForm.serviceType = service.title"
              class="text-xs font-bold text-slate-900 hover:text-amber-600 inline-flex items-center gap-1 transition-colors"
            >
              Pilih Layanan
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Interactive Quick Tax Simulation Widget -->
      <div class="mt-16 rounded-2xl bg-slate-900 text-white p-6 sm:p-10 border border-slate-800 shadow-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-5">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-400">
              Simulasi Cepat Mandiri
            </span>
            <h3 class="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              Kalkulator Estimasi Kewajiban Pajak
            </h3>
            <p class="mt-3 text-sm text-slate-300 leading-relaxed">
              Cari tahu jenis kewajiban perpajakan yang sesuai dengan profil bisnis Anda di Indonesia dan dapatkan rekomendasi kepatuhan langsung dari Zentax.
            </p>
          </div>

          <div class="lg:col-span-7 bg-slate-800/80 rounded-xl p-5 sm:p-6 border border-slate-700">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wide">
                  Bentuk Entitas Usaha
                </label>
                <select
                  v-model="entityType"
                  class="w-full rounded-lg bg-slate-900 border border-slate-700 text-sm text-white px-3 py-2.5 focus:border-amber-400 focus:outline-none"
                >
                  <option value="umkm">UMKM / Usahawan Orang Pribadi</option>
                  <option value="cv_pt">Badan Usaha (CV / PT)</option>
                  <option value="karyawan">Karyawan / Profesional Lepas</option>
                </select>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wide">
                  Omzet / Pendapatan Pertahun
                </label>
                <select
                  v-model="revenueRange"
                  class="w-full rounded-lg bg-slate-900 border border-slate-700 text-sm text-white px-3 py-2.5 focus:border-amber-400 focus:outline-none"
                >
                  <option value="under_500m">&lt; Rp 500 Juta / Tahun</option>
                  <option value="500m_4_8b">Rp 500 Juta - Rp 4,8 Miliar</option>
                  <option value="above_4_8b">&gt; Rp 4,8 Miliar (Wajib PKP & PPN)</option>
                </select>
              </div>
            </div>

            <!-- Dynamic Recommendation Box -->
            <div class="mt-4 p-4 rounded-lg bg-slate-900/90 border border-slate-700/80">
              <p class="text-xs text-amber-400 font-bold uppercase tracking-wider">
                Rekomendasi Skema Kepatuhan:
              </p>
              <p class="mt-1 text-sm font-semibold text-white">
                {{ calculationResult.title }}
              </p>
              <p class="mt-1 text-xs text-slate-300 leading-relaxed">
                {{ calculationResult.advice }}
              </p>
              <div class="mt-3 flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
                <span
                  v-for="(tag, tIdx) in calculationResult.tags"
                  :key="tIdx"
                  class="bg-slate-800 px-2 py-0.5 rounded border border-slate-700 text-slate-200"
                >
                  {{ tag }}
                </span>
              </div>
            </div>

            <div class="mt-4 flex items-center justify-end">
              <a
                href="#konsultasi-builder"
                @click="companyStore.consultationForm.notes = `Hasil simulasi: ${calculationResult.title}`"
                class="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
              >
                Konsultasikan Skema Ini dengan Zentax
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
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
import { ref, computed } from 'vue';
import { useCompanyStore } from '../stores/companyStore';

const companyStore = useCompanyStore();

const entityType = ref<'umkm' | 'cv_pt' | 'karyawan'>('cv_pt');
const revenueRange = ref<'under_500m' | '500m_4_8b' | 'above_4_8b'>('500m_4_8b');

const calculationResult = computed(() => {
  if (entityType.value === 'umkm') {
    if (revenueRange.value === 'under_500m') {
      return {
        title: 'Skema PPh Final UMKM 0% (Batasan Omzet Rp 500 Juta)',
        advice: 'Sesuai PP 55 Tahun 2022, omzet sampai dengan Rp 500 juta bebas pajak bagi orang pribadi. Tetap wajib menyusun rekap omzet dan pelaporan SPT Tahunan Orang Pribadi 1770.',
        tags: ['PPh Final 0.5%', 'SPT OP 1770', 'Rekap Omzet Bulanan']
      };
    } else if (revenueRange.value === '500m_4_8b') {
      return {
        title: 'Skema PPh Final UMKM 0.5% (PP 55 / 2022)',
        advice: 'Dikenakan tarif final 0.5% atas omzet di atas Rp 500 juta. Pembayaran masa tiap bulan dan pelaporan SPT Tahunan di akhir tahun fiskal.',
        tags: ['PPh Final 0.5%', 'Kode Billing 411128-420', 'SPT 1770']
      };
    } else {
      return {
        title: 'Wajib Pengukuhan PKP & Pembukuan Tarif Umum',
        advice: 'Omzet melebihi Rp 4,8 Miliar wajib dikukuhkan sebagai Pengusaha Kena Pajak (PKP), memungut PPN 11%/12%, dan menggunakan metode pembukuan fiskal.',
        tags: ['Wajib PKP', 'PPN Masa', 'e-Faktur Coretax', 'Pembukuan PPh 25/29']
      };
    }
  } else if (entityType.value === 'cv_pt') {
    if (revenueRange.value === 'above_4_8b') {
      return {
        title: 'Badan Usaha Skala Menengah/Besar (PKP & Pembukuan Penuh)',
        advice: 'Wajib pembukuan komersial dan fiskal, pelaporan PPh 21 karyawan, PPh 23 pemotongan jasa, SPT Masa PPN, serta SPT Tahunan Badan formulir 1771 dengan lampiran 1A-8A.',
        tags: ['SPT Tahunan Badan 1771', 'SPT Masa PPh 21/23/25', 'PPN e-Faktur Coretax', 'Rekonsiliasi Fiskal']
      };
    } else {
      return {
        title: 'Badan Usaha UMKM (CV/PT Beromzet < Rp 4,8 Miliar)',
        advice: 'Dapat memanfaatkan skema PPh Final 0.5% (untuk jangka waktu tertentu: 4 tahun bagi CV, 3 tahun bagi PT) atau fasilitas pengurangan tarif 50% pasal 31E UU PPh.',
        tags: ['SPT Badan 1771', 'PPh Final UMKM / Pasal 31E', 'e-Bupot Unifikasi']
      };
    }
  } else {
    return {
      title: 'Wajib Pajak Orang Pribadi Karyawan / Profesional',
      advice: 'Pelaporan SPT Tahunan formulir 1770S (karyawan 1 pemberi kerja/lebih) atau formulir 1770 (profesional bebas/freelancer) dengan bukti potong 1721-A1 / 1721-A2.',
      tags: ['SPT 1770S / 1770', 'Bukti Potong 1721-A1', 'Kompensasi PTKP', 'Validasi NIK-NPWP']
    };
  }
});
</script>
