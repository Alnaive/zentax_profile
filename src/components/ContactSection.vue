<template>
  <section id="kontak" class="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="max-w-3xl mb-12">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
          Page 09 · Hubungi Kami
        </div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Mari Bangun Kerja Sama yang Berkelanjutan
        </h2>
        <p class="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
          Terima kasih telah meluangkan waktu untuk mengenal kami lebih dekat. Kami percaya, kerja sama yang baik dimulai dari kepercayaan. Mari bersama-sama membangun bisnis yang lebih kuat dengan kepatuhan pajak yang terjamin.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <!-- Contact Cards Column (Left, col-span-5) -->
        <div class="lg:col-span-5 space-y-4">
          <!-- WhatsApp / Phone Card -->
          <a
            :href="companyStore.companyInfo.whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-500 hover:shadow-md transition-all group"
          >
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.02L7.55 18.84L4.42 19.66L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z" />
              </svg>
            </div>
            <div>
              <p class="text-xs uppercase font-bold tracking-wider text-slate-400">Telepon / WhatsApp</p>
              <p class="text-lg font-mono font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                0815 5868 7451
              </p>
              <p class="text-xs text-slate-500 mt-0.5">Respon Cepat Konsultasi Pajak</p>
            </div>
          </a>

          <!-- Email Card -->
          <a
            href="mailto:ZENTAX099@GMAIL.COM"
            class="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-amber-500 hover:shadow-md transition-all group"
          >
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p class="text-xs uppercase font-bold tracking-wider text-slate-400">E-mail Resmi</p>
              <p class="text-base font-mono font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                ZENTAX099@GMAIL.COM
              </p>
              <p class="text-xs text-slate-500 mt-0.5">Pengiriman Berkas & Proposal</p>
            </div>
          </a>

          <!-- Instagram Card -->
          <a
            :href="companyStore.companyInfo.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-purple-500 hover:shadow-md transition-all group"
          >
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </div>
            <div>
              <p class="text-xs uppercase font-bold tracking-wider text-slate-400">Instagram</p>
              <p class="text-base font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                @Zentax_smd
              </p>
              <p class="text-xs text-slate-500 mt-0.5">Tips Perpajakan & Edukasi Coretax</p>
            </div>
          </a>

          <!-- Alamat Kantor Card -->
          <div class="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p class="text-xs uppercase font-bold tracking-wider text-slate-400">Alamat Kantor</p>
              <p class="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                Jalan Lambung Mangkurat Gang 3, Kel Pelita, Kec Samarinda Ilir, Kota Samarinda, Provinsi Kalimantan Timur
              </p>
              <p class="text-xs text-slate-500 mt-1">Konsultasi tatap muka langsung (dengan janji temu)</p>
            </div>
          </div>
        </div>

        <!-- Interactive Consultation Booking Form (Right, col-span-7) -->
        <div id="konsultasi-builder" class="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md">
          <div class="border-b border-slate-200 pb-4 mb-6">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-600">Formulir Interaktif</span>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
              Jadwalkan Konsultasi Pajak Anda
            </h3>
            <p class="text-xs text-slate-500 mt-1">
              Pesan langsung terkirim ke WhatsApp konsultan Zentax tanpa formulir yang rumit.
            </p>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Nama Anda / PIC *
                </label>
                <input
                  v-model="companyStore.consultationForm.clientName"
                  type="text"
                  placeholder="Contoh: Bpk. Hendra"
                  required
                  class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Nama Usaha / Perusahaan
                </label>
                <input
                  v-model="companyStore.consultationForm.companyName"
                  type="text"
                  placeholder="Contoh: CV. Berkah Makmur"
                  class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Nomor WhatsApp *
                </label>
                <input
                  v-model="companyStore.consultationForm.phone"
                  type="tel"
                  placeholder="0812xxxxxxxx"
                  required
                  class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Metode Konsultasi
                </label>
                <select
                  v-model="companyStore.consultationForm.consultationMode"
                  class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:outline-none bg-white"
                >
                  <option value="Tatap Muka di Samarinda">Tatap Muka di Kantor Samarinda</option>
                  <option value="Online Zoom / Google Meet">Online via Zoom / Google Meet</option>
                  <option value="Chat WhatsApp Langsung">Chat Cepat via WhatsApp</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                Kebutuhan Layanan
              </label>
              <select
                v-model="companyStore.consultationForm.serviceType"
                class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:outline-none bg-white"
              >
                <option value="Pelaporan SPT Tahunan Badan">Pelaporan SPT Tahunan Badan</option>
                <option value="Pelaporan SPT Orang Pribadi (OP)">Pelaporan SPT Orang Pribadi (OP)</option>
                <option value="Pembuatan & Pelaporan Coretax DJP">Pembuatan & Pelaporan Coretax DJP</option>
                <option value="Pelaporan SPT Masa (PPh 21, 23, PPN)">Pelaporan SPT Masa (PPh 21, 23, PPN)</option>
                <option value="PPH Final UMKM 0.5%">PPH Final UMKM 0.5%</option>
                <option value="Konsultasi Perencanaan & Efisiensi Pajak">Konsultasi Perencanaan & Efisiensi Pajak</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                Catatan / Deskripsi Singkat Kebutuhan
              </label>
              <textarea
                v-model="companyStore.consultationForm.notes"
                rows="3"
                placeholder="Tuliskan gambaran singkat kondisi pajak atau pertanyaan spesifik yang ingin dibahas..."
                class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:outline-none"
              ></textarea>
            </div>

            <div class="pt-3 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="submit"
                class="w-full sm:flex-1 inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-slate-800 transition-all duration-200 active:scale-95"
              >
                <svg class="mr-2 w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.02L7.55 18.84L4.42 19.66L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z" />
                </svg>
                Kirim via WhatsApp
              </button>

              <button
                type="button"
                @click="copyMessageToClipboard"
                class="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <svg v-if="!copied" class="mr-1.5 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <svg v-else class="mr-1.5 w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                {{ copied ? 'Tersalin!' : 'Salin Teks' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useCompanyStore } from '../stores/companyStore';

const companyStore = useCompanyStore();
const copied = ref(false);

const handleSubmit = () => {
  const url = companyStore.generateWhatsAppMessage();
  window.location.href = url;
};

const copyMessageToClipboard = async () => {
  const form = companyStore.consultationForm;
  const text = `Halo Zentax Indonesia,\n\nSaya ingin berkonsultasi mengenai perpajakan:\n` +
    `• Nama: ${form.clientName || 'Calon Klien'}\n` +
    `• Perusahaan: ${form.companyName || '-'}\n` +
    `• No. Kontak: ${form.phone || '-'}\n` +
    `• Layanan yang dibutuhkan: ${form.serviceType}\n` +
    `• Metode Konsultasi: ${form.consultationMode}\n` +
    `• Catatan: ${form.notes || 'Mohon informasi jadwal dan penawaran'}\n\nTerima kasih.`;

  try {
    await navigator.clipboard.writeText(text);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2500);
  } catch (err) {
    console.error('Failed to copy', err);
  }
};
</script>
