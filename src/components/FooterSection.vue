<template>
  <footer class="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        <!-- Brand & Slogan -->
        <div class="md:col-span-5 space-y-4">
          <div class="flex items-center gap-3">
            <ZentaxLogo size="md" />
          </div>
          <p class="text-slate-300 text-sm leading-relaxed max-w-sm">
            Mitra Solusi Pajak dan Bisnis Anda. Memberikan layanan perpajakan yang profesional, praktis, terpercaya, dan adaptif terhadap transformasi digital perpajakan Indonesia.
          </p>
          <div class="pt-2 text-slate-400 space-y-1">
            <p>Jalan Lambung Mangkurat Gang 3, Kel Pelita, Samarinda Ilir</p>
            <p>Kota Samarinda, Provinsi Kalimantan Timur, Indonesia</p>
          </div>
        </div>

        <!-- Navigation Links Mirror -->
        <div class="md:col-span-4 grid grid-cols-2 gap-4">
          <div>
            <p class="font-bold uppercase tracking-wider text-white text-xs mb-3">Navigasi Profil</p>
            <ul class="space-y-2">
              <li><a href="#profil" class="hover:text-amber-400 transition-colors">Tentang Kami</a></li>
              <li><a href="#founders" class="hover:text-amber-400 transition-colors">Tim Pendiri</a></li>
              <li><a href="#nilai-visi" class="hover:text-amber-400 transition-colors">Visi & Misi</a></li>
              <li><a href="#layanan" class="hover:text-amber-400 transition-colors">Layanan Pajak</a></li>
              <li><a href="#portofolio" class="hover:text-amber-400 transition-colors">Portofolio Klien</a></li>
            </ul>
          </div>
          <div>
            <p class="font-bold uppercase tracking-wider text-white text-xs mb-3">Layanan Spesifik</p>
            <ul class="space-y-2">
              <li><a href="#layanan" class="hover:text-amber-400 transition-colors">SPT Masa PPh & PPN</a></li>
              <li><a href="#layanan" class="hover:text-amber-400 transition-colors">SPT Tahunan Badan</a></li>
              <li><a href="#coretax-check" class="hover:text-amber-400 transition-colors">Coretax DJP Advisory</a></li>
              <li><a href="#layanan" class="hover:text-amber-400 transition-colors">PPh Final UMKM 0.5%</a></li>
              <li><a href="#kontak" class="hover:text-amber-400 transition-colors">Konsultasi Pajak</a></li>
            </ul>
          </div>
        </div>

        <!-- Working Hours & Contact -->
        <div class="md:col-span-3 space-y-3">
          <p class="font-bold uppercase tracking-wider text-white text-xs mb-3">Hubungi Kami</p>
          <p class="text-slate-300 font-mono">WA: 6282251286631</p>
          <p class="text-slate-300 font-mono">Email: ZENTAX099@GMAIL.COM</p>
          <p class="text-slate-300">Instagram: @Zentax_smd</p>
          <div class="pt-2">
            <a
              href="#hero"
              class="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold"
            >
              <span>Kembali ke Atas</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Quiet Bottom Copyright Bar -->
      <div class="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
        <p>© 2025 Zentax Indonesia · Gen Z Tax Consulting. Hak cipta dilindungi undang-undang.</p>
        <p class="text-slate-400">Mitra Solusi Pajak dan Bisnis Anda</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import ZentaxLogo from './ZentaxLogo.vue';
</script>
