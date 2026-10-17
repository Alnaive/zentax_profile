<template>
  <section id="profil" class="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="max-w-3xl mb-12">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
          Page 03 & 05 · Profil Perusahaan
        </div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Mengenal Zentax Indonesia
        </h2>
        <p class="mt-3 text-base sm:text-lg text-slate-600">
          Solusi perpajakan modern berintegritas tinggi yang beradaptasi penuh dengan era digital perpajakan Indonesia.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <!-- Left: Narrative & Strategic Mission -->
        <div class="lg:col-span-7 flex flex-col justify-between bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
          <div class="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
            <p>
              <strong class="font-bold text-slate-900">Zentax Indonesia</strong> adalah perusahaan konsultan pajak yang hadir untuk memberikan solusi perpajakan yang profesional, praktis, dan terpercaya. Dengan tim yang berpengalaman di bidang perpajakan dan regulasi, Zentax membantu individu maupun perusahaan dalam mengelola kewajiban pajak secara tepat, efisien, dan sesuai aturan yang berlaku.
            </p>
            <p>
              Kami memahami bahwa pajak seringkali menjadi hal yang rumit dan memakan waktu bagi pelaku usaha. Karena itu, Zentax hadir bukan hanya sebagai penyedia jasa administratif, tetapi juga sebagai <strong class="text-slate-900 font-semibold">mitra strategis</strong> yang siap mendampingi klien dalam setiap proses perpajakan—mulai dari perencanaan beban pajak yang sah, kepatuhan pelaporan berkala, hingga penyelesaian klarifikasi/sengketa pajak.
            </p>
            <p>
              Dengan mengedepankan integritas, ketepatan, dan pelayanan personal, Zentax berkomitmen untuk menjadi solusi konsultan pajak yang memberikan nilai tambah nyata bagi setiap klien.
            </p>
          </div>

          <!-- Highlight Quote from PDF Page 3 -->
          <div class="mt-8 rounded-xl bg-amber-50/70 border border-amber-200/80 p-5">
            <div class="flex items-start gap-4">
              <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-slate-950 font-bold">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-amber-800">Tujuan & Komitmen Kami</p>
                <p class="mt-1 text-sm font-medium text-slate-800 leading-snug">
                  "Kami bertujuan untuk menjadi mitra tepercaya, memberikan hasil, dan beradaptasi dengan digital, khususnya perpajakan yang terus berubah."
                </p>
              </div>
            </div>
          </div>

          <!-- Consultation Photo Preview -->
          <div class="mt-8 relative rounded-xl overflow-hidden border border-slate-200">
            <img
              src="/src/assets/images/tax_consultation_client_1792240427712.jpg"
              alt="Konsultasi Klien Pajak UMKM Zentax"
              class="w-full h-52 object-cover"
              referrerpolicy="no-referrer"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-4">
              <span class="text-xs text-white font-medium">Pendampingan langsung wajib pajak perorangan dan badan usaha di Kalimantan Timur</span>
            </div>
          </div>
        </div>

        <!-- Right: Official Company Dossier (PDF Page 5) -->
        <div class="lg:col-span-5 flex flex-col justify-between bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-md">
          <div>
            <div class="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div>
                <p class="text-xs uppercase tracking-wider text-amber-400 font-bold">Data Legal & Domisili</p>
                <h3 class="text-xl font-bold tracking-tight text-white mt-0.5">Profil Perusahaan</h3>
              </div>
              <span class="px-2.5 py-1 text-[11px] font-mono font-medium rounded bg-slate-800 text-amber-300 border border-slate-700">
                Official 2025
              </span>
            </div>

            <dl class="space-y-4 text-sm">
              <div class="border-b border-slate-800/80 pb-3">
                <dt class="text-xs text-slate-400 uppercase tracking-wide">Nama Resmi Perusahaan</dt>
                <dd class="mt-1 font-bold text-white text-base">ZENTAX INDONESIA</dd>
                <dd class="text-xs text-amber-400 font-medium">Gen Z Tax Consulting</dd>
              </div>

              <div class="border-b border-slate-800/80 pb-3">
                <dt class="text-xs text-slate-400 uppercase tracking-wide">Tahun Berdiri</dt>
                <dd class="mt-1 font-mono font-bold text-white text-base">2025</dd>
              </div>

              <div class="border-b border-slate-800/80 pb-3">
                <dt class="text-xs text-slate-400 uppercase tracking-wide">Alamat Kantor Operasional</dt>
                <dd class="mt-1 font-medium text-slate-200 text-sm leading-relaxed">
                  Jalan Lambung Mangkurat Gang 3, Kelurahan Pelita, Kecamatan Samarinda Ilir, Kota Samarinda, Provinsi Kalimantan Timur
                </dd>
              </div>

              <div class="border-b border-slate-800/80 pb-3">
                <dt class="text-xs text-slate-400 uppercase tracking-wide">Kontak Telepon / WhatsApp</dt>
                <dd class="mt-1">
                  <a
                    :href="companyStore.companyInfo.whatsappUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-mono font-bold text-amber-400 hover:text-amber-300 text-base transition-colors inline-flex items-center gap-2"
                  >
                    <span>0815 5868 7451</span>
                    <svg class="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </dd>
              </div>

              <div class="border-b border-slate-800/80 pb-3">
                <dt class="text-xs text-slate-400 uppercase tracking-wide">Alamat Email Resmi</dt>
                <dd class="mt-1">
                  <a
                    href="mailto:ZENTAX099@GMAIL.COM"
                    class="font-mono text-sm text-slate-200 hover:text-white transition-colors"
                  >
                    ZENTAX099@GMAIL.COM
                  </a>
                </dd>
              </div>

              <div>
                <dt class="text-xs text-slate-400 uppercase tracking-wide">Media Sosial Instagram</dt>
                <dd class="mt-1">
                  <a
                    :href="companyStore.companyInfo.instagramUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-semibold text-amber-400 hover:text-amber-300 text-sm transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>@Zentax_smd</span>
                    <span class="text-xs text-slate-400 font-normal">(Samarinda)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div class="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Wilayah Layanan: Kaltim & Nasional</span>
            <span class="text-emerald-400 font-medium">Buka Konsultasi</span>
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
