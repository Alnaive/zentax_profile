<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
    <div class="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
      <!-- Modal Header -->
      <div class="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-900 text-white">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-amber-500 p-1 flex items-center justify-center">
            <svg class="w-5 h-5 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h3 class="text-base font-bold text-white">Dossier Profil Perusahaan</h3>
            <p class="text-xs text-amber-400 font-mono">Zentax Indonesia · Ringkasan Eksekutif 9 Halaman</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button
            type="button"
            @click="handlePrint"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors shadow"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Cetak / Download PDF
          </button>
          <button
            type="button"
            @click="$emit('close')"
            class="text-slate-400 hover:text-white p-1.5 rounded-lg transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Modal Body (Printable Paper Layout) -->
      <div id="printable-profile" class="p-6 sm:p-10 overflow-y-auto space-y-8 text-slate-800 text-sm">
        <!-- Cover Header -->
        <div class="text-center border-b border-slate-200 pb-8">
          <div class="inline-block p-3 rounded-2xl bg-slate-50 border border-slate-200 mb-3">
            <div class="w-16 h-16 mx-auto">
              <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="44" stroke="#F59E0B" stroke-width="5" />
                <rect x="28" y="28" width="44" height="44" rx="3" transform="rotate(45 50 50)" fill="#0E2042" />
                <rect x="35" y="35" width="30" height="30" rx="2" transform="rotate(45 50 50)" fill="#FFFFFF" />
                <rect x="42" y="42" width="16" height="16" rx="1" transform="rotate(45 50 50)" fill="#0E2042" />
              </svg>
            </div>
          </div>
          <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">ZENTAX INDONESIA</h1>
          <p class="text-xs font-bold uppercase tracking-widest text-amber-600 mt-1">GEN Z TAX CONSULTING</p>
          <p class="text-base text-slate-600 font-semibold mt-2">Mitra Solusi Pajak dan Bisnis Anda</p>
          <div class="mt-4 flex flex-wrap justify-center gap-4 text-xs font-mono text-slate-500">
            <span>WA: 0815 5868 7451</span>
            <span>·</span>
            <span>IG: @Zentax_smd</span>
            <span>·</span>
            <span>Email: ZENTAX099@GMAIL.COM</span>
          </div>
        </div>

        <!-- Section 1: Profil & Legalitas -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-amber-700 mb-3 border-b border-amber-200 pb-1">
            01. Data Entitas & Domisili
          </h4>
          <div class="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <p class="text-slate-500">Nama Perusahaan:</p>
              <p class="font-bold text-slate-900">ZENTAX INDONESIA</p>
            </div>
            <div>
              <p class="text-slate-500">Tahun Pendirian:</p>
              <p class="font-bold text-slate-900">2025</p>
            </div>
            <div class="col-span-2">
              <p class="text-slate-500">Alamat Kantor:</p>
              <p class="font-medium text-slate-900">
                Jalan Lambung Mangkurat Gang 3, Kel Pelita, Kec Samarinda Ilir, Kota Samarinda, Provinsi Kalimantan Timur
              </p>
            </div>
          </div>
        </div>

        <!-- Section 2: Visi & Misi -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h4 class="text-xs font-bold uppercase tracking-wider text-amber-700 mb-2">Visi</h4>
            <p class="text-xs text-slate-700 leading-relaxed font-medium">
              "{{ companyStore.vision }}"
            </p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h4 class="text-xs font-bold uppercase tracking-wider text-amber-700 mb-2">Misi</h4>
            <ul class="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
              <li v-for="(m, i) in companyStore.mission" :key="i">{{ m }}</li>
            </ul>
          </div>
        </div>

        <!-- Section 3: Founders -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-amber-700 mb-3 border-b border-amber-200 pb-1">
            02. Tim Pendiri & Praktisi
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              v-for="f in companyStore.founders"
              :key="f.name"
              class="p-4 rounded-xl border border-slate-200 bg-white"
            >
              <p class="font-bold text-slate-900 text-sm">{{ f.name }}</p>
              <p class="text-xs text-amber-600 font-semibold">{{ f.role }}</p>
              <p class="text-xs text-slate-500 mt-1">{{ f.education }} · {{ f.institution }}</p>
              <div class="mt-3 text-[11px] text-slate-600 space-y-1 border-t border-slate-100 pt-2">
                <p class="font-semibold text-slate-800">Track Record:</p>
                <p v-for="(ex, xIdx) in f.experience" :key="xIdx">
                  • {{ ex.company }} ({{ ex.period }}) - {{ ex.role }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Section 4: Services -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-amber-700 mb-3 border-b border-amber-200 pb-1">
            03. Layanan Utama Perpajakan
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div class="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <p class="font-bold text-slate-900">Kepatuhan Pajak (Tax Compliance)</p>
              <ul class="mt-2 space-y-1 text-slate-600">
                <li>• SPT Masa Bulanan (PPh 21, 23, 25, PPN)</li>
                <li>• SPT Tahunan Orang Pribadi & Badan (1770 / 1771)</li>
                <li>• Pembuatan, validasi & pelaporan faktur Coretax DJP</li>
              </ul>
            </div>
            <div class="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <p class="font-bold text-slate-900">Konsultasi Pajak (Tax Advisory)</p>
              <ul class="mt-2 space-y-1 text-slate-600">
                <li>• Konsultasi Regulasi & Peraturan Baru DJP</li>
                <li>• Analisis & Efisiensi Beban Pajak Legal (Tax Planning)</li>
                <li>• Pendampingan PPh Final UMKM PP 55 (0.5%)</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 5: Klien Portofolio -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-amber-700 mb-3 border-b border-amber-200 pb-1">
            04. Portofolio Klien
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div v-for="c in companyStore.clients" :key="c.id" class="p-3 rounded-lg border border-slate-200">
              <p class="font-bold text-slate-900">{{ c.name }}</p>
              <p class="text-slate-500">{{ c.type }}</p>
              <p class="text-amber-700 font-medium mt-1">{{ c.scope.join(' · ') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCompanyStore } from '../stores/companyStore';

defineProps<{
  isOpen: boolean;
}>();

defineEmits(['close']);

const companyStore = useCompanyStore();

const handlePrint = () => {
  window.print();
};
</script>
