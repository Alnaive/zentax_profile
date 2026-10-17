<template>
  <aside aria-label="Daftar Isi Profil" class="bg-slate-900 text-white border-y border-slate-800 py-3 px-4">
    <div class="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4 text-xs">
      <div class="flex items-center gap-3 shrink-0">
        <span class="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          Daftar Isi Dokumen (PDF Page 02)
        </span>
        <span class="hidden sm:inline text-slate-500">|</span>
      </div>

      <!-- Quick Page Links -->
      <nav class="flex flex-wrap items-center gap-x-5 gap-y-1 font-medium text-slate-300">
        <a href="#profil" class="hover:text-amber-400 transition-colors whitespace-nowrap">
          <span class="font-mono text-amber-500/80">03.</span> Introduce
        </a>
        <a href="#founders" class="hover:text-amber-400 transition-colors whitespace-nowrap">
          <span class="font-mono text-amber-500/80">04.</span> Founder
        </a>
        <a href="#profil" class="hover:text-amber-400 transition-colors whitespace-nowrap">
          <span class="font-mono text-amber-500/80">05.</span> Profil Perusahaan
        </a>
        <a href="#nilai-visi" class="hover:text-amber-400 transition-colors whitespace-nowrap">
          <span class="font-mono text-amber-500/80">06.</span> Visi & Misi
        </a>
        <a href="#layanan" class="hover:text-amber-400 transition-colors whitespace-nowrap">
          <span class="font-mono text-amber-500/80">07.</span> Layanan Zentax
        </a>
        <a href="#portofolio" class="hover:text-amber-400 transition-colors whitespace-nowrap">
          <span class="font-mono text-amber-500/80">08.</span> Portofolio & Keunggulan
        </a>
        <a href="#kontak" class="hover:text-amber-400 transition-colors whitespace-nowrap">
          <span class="font-mono text-amber-500/80">09.</span> Hubungi Kami
        </a>
      </nav>

      <!-- Print / Document trigger -->
      <div class="shrink-0 flex items-center gap-2">
        <button
          type="button"
          @click="$emit('openDocumentModal')"
          class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold border border-slate-700 transition-colors"
        >
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Ringkasan Dokumen
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
defineEmits(['openDocumentModal']);
</script>
