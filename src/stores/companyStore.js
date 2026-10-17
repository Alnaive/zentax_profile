import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCompanyStore = defineStore('company', () => {
  // Company Core Information
  const companyInfo = ref({
    name: 'ZENTAX INDONESIA',
    tagline: 'GEN Z TAX CONSULTING',
    motto: 'Mitra Solusi Pajak dan Bisnis Anda',
    established: 2025,
    location: 'Samarinda, Kalimantan Timur',
    address: 'Jalan Lambung Mangkurat Gang 3, Kel. Pelita, Kec. Samarinda Ilir, Kota Samarinda, Provinsi Kalimantan Timur',
    phone: '0822-5128-6631',
    whatsappUrl: 'https://wa.me/6282251286631',
    email: 'ZENTAX099@GMAIL.COM',
    instagram: '@Zentax_smd',
    instagramUrl: 'https://instagram.com/zentax_smd',
    workingHours: 'Senin - Jumat: 08:30 - 17:00 WITA | Sabtu: Konsultasi Online via Janji Temu'
  });

  // Founders data
  const founders = ref([
    {
      name: 'YUSRIL AMRI',
      role: 'Tax Managing Partner & Tax Lead',
      education: 'D4 Akuntansi Manajerial',
      institution: 'Politeknik Negeri Samarinda',
      image: '/src/assets/images/founder_yusril_amri_1792240425680.jpg',
      bio: 'Fokus pada strategi kepatuhan pajak korporasi, pendampingan pelaporan SPT Badan, perencanaan beban pajak legal, dan implementasi transisi Coretax DJP.',
      experience: [
        {
          company: 'PT. Kharisma Rancangadi Pratama',
          period: '2023 - 2025',
          role: 'SPV Pajak'
        },
        {
          company: 'PT. Duta Lintas Samudera',
          period: '2022',
          role: 'Staff Pajak'
        }
      ]
    },
    {
      name: 'MUHAMMAD RAMADHAN',
      role: 'Financial & Tax Advisory Partner',
      education: 'D4 Perbankan',
      institution: 'Politeknik Negeri Samarinda',
      image: '/src/assets/images/founder_muhammad_ramadhan_1792240426214.jpg',
      bio: 'Memiliki keahlian kuat dalam analisis cash flow perbankan, audit PPN, pemotongan PPh Jasa/Medika, serta mitigasi sengketa dan denda administrasi pajak.',
      experience: [
        {
          company: 'PT. Sumber Rezeki Medika Jaya',
          period: '2024',
          role: 'SPV Pajak'
        },
        {
          company: 'PT. Kharisma Rancangadi Pratama',
          period: '2022 - 2023',
          role: 'Staff Pajak'
        }
      ]
    }
  ]);

  // Core Values (Nilai Utama)
  const coreValues = ref([
    {
      title: 'Integritas',
      summary: 'Transparansi & Profesionalisme',
      description: 'Menjaga kepercayaan klien melalui pelaporan yang jujur, transparan, dan menjunjung tinggi kode etik konsultan pajak.'
    },
    {
      title: 'Kompetensi',
      summary: 'Didukung Tim Berpengalaman',
      description: 'Dikelola oleh praktisi yang berpengalaman langsung sebagai SPV Pajak di berbagai industri dan selalu update dengan regulasi terkini.'
    },
    {
      title: 'Solutif',
      summary: 'Aplikatif, Bukan Sekadar Teori',
      description: 'Memberikan strategi perpajakan yang konkret, langsung dapat diterapkan, dan memberikan penghematan legal yang nyata.'
    },
    {
      title: 'Kemitraan',
      summary: 'Mitra Strategis Jangka Panjang',
      description: 'Membangun relasi jangka panjang sebagai partner bertumbuh bagi UMKM, startup, hingga perusahaan berskala menengah-besar.'
    }
  ]);

  // Visi & Misi
  const vision = ref(
    'Menjadi konsultan pajak terpercaya yang memberikan nilai tambah dan solusi terbaik bagi setiap klien di Indonesia.'
  );

  const mission = ref([
    'Memberikan layanan konsultasi pajak yang profesional, akurat, dan sesuai ketentuan hukum.',
    'Membantu klien mengelola pajak secara efisien untuk mendukung pertumbuhan bisnis.',
    'Menjadi mitra strategis bagi individu dan perusahaan dalam setiap aspek perpajakan.'
  ]);

  // Services (Layanan Zentax)
  const services = ref([
    {
      id: 'kepatuhan-masa',
      category: 'kepatuhan',
      title: 'Pelaporan SPT Masa',
      badge: 'Rutin Bulanan',
      description: 'Pengelolaan dan pelaporan kewajiban pajak bulanan perusahaan untuk memastikan kepatuhan tanpa risiko keterlambatan dan denda.',
      subItems: [
        { name: 'PPh 21', detail: 'Pajak Penghasilan Karyawan & Tenaga Ahli' },
        { name: 'PPh 23', detail: 'Potongan atas jasa, sewa, royalti, dan dividen' },
        { name: 'PPh 25', detail: 'Angsuran bulanan Pajak Penghasilan Badan/Orang Pribadi' },
        { name: 'PPN', detail: 'Pajak Pertambahan Nilai & Faktur Elektronik' }
      ]
    },
    {
      id: 'kepatuhan-tahunan',
      category: 'kepatuhan',
      title: 'Pelaporan SPT Tahunan',
      badge: 'Kepatuhan Wajib',
      popular: true,
      description: 'Penyusunan laporan tahunan komprehensif, rekonsiliasi fiskal, dan penyerahan SPT Tahunan baik untuk perorangan maupun badan usaha.',
      subItems: [
        { name: 'Wajib Pajak Orang Pribadi (OP)', detail: 'Pelaporan 1770, 1770S, dan 1770SS bagi karyawan, profesional, dan usahawan' },
        { name: 'Wajib Pajak Badan', detail: 'Penyusunan formulir 1771, laporan keuangan fiskal, dan lampiran khusus' }
      ]
    },
    {
      id: 'coretax-djp',
      category: 'kepatuhan',
      title: 'Pembuatan & Pelaporan Coretax',
      badge: 'Regulasi DJP 2024/2025',
      popular: true,
      description: 'Pendampingan penuh implementasi sistem integrasi perpajakan baru Coretax DJP Republik Indonesia.',
      subItems: [
        { name: 'Penerbitan Faktur', detail: 'Pembuatan faktur pajak elektronik sesuai format sistem baru' },
        { name: 'Validasi Data', detail: 'Pengecekan NIK-NPWP 16 digit dan validasi data transaksi' },
        { name: 'Pelaporan Terintegrasi', detail: 'Monitoring status approval dan filing otomatis ke portal DJP' }
      ]
    },
    {
      id: 'konsultasi-regulasi',
      category: 'konsultasi',
      title: 'Konsultasi Regulasi & Peraturan Baru',
      badge: 'Advisory Strategis',
      description: 'Pemahaman mendalam tentang peraturan pajak terbaru dari Kementerian Keuangan & Dirjen Pajak beserta implikasi bisnisnya.',
      subItems: [
        { name: 'Tax Update Briefing', detail: 'Update regulasi perpajakan terkini serta dampaknya bagi arus kas bisnis' },
        { name: 'Interpretasi Aturan', detail: 'Panduan legal agar perusahaan terhindar dari salah tafsir pasal perpajakan' }
      ]
    },
    {
      id: 'efisiensi-pajak',
      category: 'konsultasi',
      title: 'Analisis & Efisiensi Beban Pajak',
      badge: 'Legal Tax Planning',
      description: 'Identifikasi potensi penghematan pajak secara legal (tax planning) untuk mendukung kesehatan arus kas dan keberlanjutan usaha.',
      subItems: [
        { name: 'Tax Review & Audit', detail: 'Pemeriksaan potensi risiko pajak sebelum terbit surat himbauan (SP2DK)' },
        { name: 'Tax Planning Legal', detail: 'Skema pemanfaatan insentif perpajakan yang sah sesuai perundang-undangan' }
      ]
    }
  ]);

  // Clients & Portfolio
  const clients = ref([
    {
      id: 'sabha-semesta',
      name: 'CV. SABHA SEMESTA',
      type: 'Usaha Dagang & Jasa (UMKM)',
      scope: ['PPH Final UMKM (PP 55)', 'SPT Tahunan Badan 1771'],
      description: 'Pendampingan kepatuhan pajak UMKM dengan tarif PPh Final 0.5%, penyusunan rekapitulasi omzet berkala, dan penyerahan SPT Tahunan Badan tanpa komplikasi.',
      tag: 'Kepatuhan UMKM Terverifikasi',
      impact: '100% Bebas Denda Administrasi & Arsip Pajak Terstruktur'
    },
    {
      id: 'rezeki-alam-raya',
      name: 'CV. REZEKI ALAM RAYA',
      type: 'Perdagangan & Distribusi',
      scope: ['Pelaporan PPH & PPN', 'SPT Tahunan Badan', 'Rekonsiliasi Faktur'],
      description: 'Pengelolaan siklus pajak bulanan PPh 21, PPh 23, serta pelaporan PPN Masa. Melakukan rekonsiliasi faktur pajak masukan-keluaran secara tepat waktu.',
      tag: 'Mitra Pajak Bulanan & Badan',
      impact: 'Rekonsiliasi PPN Akurat & Laporan SPT Tahunan Tepat Waktu'
    }
  ]);

  // Competitive Advantages (Keunggulan Kompetitif)
  const competitiveAdvantages = ref([
    {
      id: 'experience',
      title: 'Berpengalaman & Terpercaya',
      description: 'Tim kami terdiri dari konsultan yang telah berpengalaman sebagai Supervisor (SPV) Pajak mendampingi berbagai jenis wajib pajak di Indonesia.'
    },
    {
      id: 'regulation',
      title: 'Update Regulasi Terbaru',
      description: 'Selalu mengikuti aturan pajak terkini, termasuk adaptasi sistem Coretax DJP 2024/2025, integrasi NIK 16 digit, sehingga bisnis Anda tidak pernah tertinggal.'
    },
    {
      id: 'transparent',
      title: 'Solusi Efisien & Transparan',
      description: 'Kami membantu klien menemukan strategi pajak yang legal, terstruktur rapi, dan mudah dipahami tanpa ada biaya tersembunyi.'
    },
    {
      id: 'flexible',
      title: 'Layanan Fleksibel',
      description: 'Konsultasi dapat dilakukan baik secara daring (online conference) maupun tatap muka langsung di kantor Samarinda, menyesuaikan waktu klien.'
    }
  ]);

  // Interactive Coretax Readiness Quiz/Checklist state
  const coretaxChecklist = ref([
    { id: 'nik_npwp', label: 'Sudah memvalidasi NIK menjadi NPWP 16 digit pada akun DJP Online', checked: true },
    { id: 'sertifikat_digital', label: 'Memiliki Sertifikat Elektronik / Digital Signature aktif', checked: false },
    { id: 'faktur_pajak', label: 'Memahami tata cara penerbitan Faktur Pajak elektronik Coretax', checked: false },
    { id: 'pph_unifikasi', label: 'Sudah menggunakan e-Bupot 21/26 & Unifikasi bulanan', checked: true },
    { id: 'rekonsiliasi', label: 'Memiliki laporan keuangan periodik yang siap di-input ke Coretax', checked: false }
  ]);

  const coretaxScore = computed(() => {
    const checkedCount = coretaxChecklist.value.filter(item => item.checked).length;
    return Math.round((checkedCount / coretaxChecklist.value.length) * 100);
  });

  const toggleChecklistItem = (id) => {
    const item = coretaxChecklist.value.find(i => i.id === id);
    if (item) {
      item.checked = !item.checked;
    }
  };

  // Consultation Booking / Message Builder
  const consultationForm = ref({
    clientName: '',
    companyName: '',
    phone: '',
    email: '',
    serviceType: 'Pelaporan SPT Tahunan Badan',
    consultationMode: 'Tatap Muka di Samarinda',
    notes: ''
  });

  const generateWhatsAppMessage = () => {
    const form = consultationForm.value;
    const text = `Halo Zentax Indonesia,\n\nSaya ingin berkonsultasi mengenai perpajakan:\n` +
      `• Nama: ${form.clientName || 'Calon Klien'}\n` +
      `• Perusahaan: ${form.companyName || '-'}\n` +
      `• No. Kontak: ${form.phone || '-'}\n` +
      `• Layanan yang dibutuhkan: ${form.serviceType}\n` +
      `• Metode Konsultasi: ${form.consultationMode}\n` +
      `• Catatan: ${form.notes || 'Mohon informasi jadwal dan penawaran'}\n\nTerima kasih.`;
    return `https://wa.me/6282251286631?text=${encodeURIComponent(text)}`;
  };

  // Filter state for services
  const selectedServiceCategory = ref('all');

  const filteredServices = computed(() => {
    if (selectedServiceCategory.value === 'all') {
      return services.value;
    }
    return services.value.filter(s => s.category === selectedServiceCategory.value);
  });

  return {
    companyInfo,
    founders,
    coreValues,
    vision,
    mission,
    services,
    clients,
    competitiveAdvantages,
    coretaxChecklist,
    coretaxScore,
    toggleChecklistItem,
    consultationForm,
    generateWhatsAppMessage,
    selectedServiceCategory,
    filteredServices
  };
});