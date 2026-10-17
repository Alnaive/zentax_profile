

<template>
  <main class="flex-1">
      <!-- 1. Hero Section (PDF Page 1 Cover & Trust) -->
      <HeroSection />

      <!-- 2. Introduction & Profil Perusahaan (PDF Page 3 & Page 5) -->
      <IntroductionSection />

      <!-- 3. Founders Profile & Experience (PDF Page 4) -->
      <FoundersSection />

      <!-- 4. Visi, Misi & Nilai Utama (PDF Page 6) -->
      <VisionMissionValuesSection />

      <!-- 5. Layanan Perpajakan & Interactive Tax Calculator (PDF Page 7) -->
      <ServicesSection />

      <!-- 6. Portofolio Klien & Keunggulan Kompetitif (PDF Page 8) -->
      <PortfolioAdvantagesSection />

      <!-- 7. Interactive Coretax DJP Readiness Assessment -->
      <CoretaxChecklistSection />

      <!-- 8. Kontak Kami & Interactive Booking Builder (PDF Page 9) -->
      <ContactSection />
    </main>
    <!-- Floating WhatsApp Direct Action (Fixed Bottom-Right) -->
    <div class="fixed bottom-6 right-6 z-40">
      <a
        :href="companyStore.companyInfo.whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-white shadow-xl hover:bg-emerald-500 transition-all duration-200 active:scale-95 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        aria-label="Hubungi Zentax via WhatsApp"
      >
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.02L7.55 18.84L4.42 19.66L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z" />
        </svg>
        <span class="text-xs font-bold whitespace-nowrap">Konsultasi WA</span>
      </a>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useCompanyStore } from '../stores/companyStore';
import HeroSection from '../components/HeroSection.vue';
import IntroductionSection from '../components/IntroductionSection.vue';
import FoundersSection from '../components/FoundersSection.vue';
import VisionMissionValuesSection from '../components/VisionMissionValuesSection.vue';
import ServicesSection from '../components/ServicesSection.vue';
import PortfolioAdvantagesSection from '../components/PortfolioAdvantagesSection.vue';
import CoretaxChecklistSection from '../components/CoretaxChecklistSection.vue';
import ContactSection from '../components/ContactSection.vue';

const companyStore = useCompanyStore();
</script>
