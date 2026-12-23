// Isi website (selain galeri foto, yang ada di js/gallery.js) diatur dari file ini.
const CONFIG = {
  name: "Ibnu Abdullah",

  // Username GitHub saja, tanpa tautan.
  githubUsername: "EvoltDR",

  // Nama repo yang ingin tampil paling depan, urut. Boleh dikosongkan.
  featuredRepos: [],
  // Repo yang tidak perlu tampil sebagai proyek.
  hiddenRepos: ["Portofolio-Ibnu_Abdullah"],
  maxRepos: 9,

  // Bahasa saat pertama dibuka: "id" atau "en"
  defaultLang: "id",

  tagline: {
    id: "IT Support & Hardware. Saya memperbaiki PC dan printer, memasang Windows, serta menyiapkan WiFi dan kabel LAN.",
    en: "IT Support & Hardware. I repair PCs and printers, install Windows, and set up WiFi and LAN cabling.",
  },

  // Satu baris = satu paragraf
  about: {
    id: [
      "Saya lulusan S1 Teknik Informatika Universitas Dipa Makassar dengan pengalaman 15 bulan sebagai IT Support di pabrik baja PT Dexin Steel Indonesia, Morowali.",
      "Saya siap bekerja on-site dan ditempatkan di seluruh Indonesia.",
    ],
    en: [
      "I hold a bachelor’s degree in Informatics Engineering from Universitas Dipa Makassar and spent 15 months in IT support at the PT Dexin Steel Indonesia steel plant in Morowali.",
      "I am ready to work on-site and to be placed anywhere in Indonesia.",
    ],
  },

  facts: [
    { label: { id: "Lokasi", en: "Based in" }, value: { id: "Majene, Sulawesi Barat", en: "Majene, West Sulawesi" } },
    { label: { id: "Pendidikan", en: "Education" }, value: { id: "S1 Teknik Informatika, 2020–2024. IPK 3,71/4,00, Cum Laude", en: "Bachelor of Informatics Engineering, 2020–2024. GPA 3.71/4.00, Cum Laude" } },
    { label: { id: "Bahasa", en: "Languages" }, value: { id: "Indonesia (aktif), Inggris (menengah), Mandarin (belajar materi HSK 1–2)", en: "Indonesian (fluent), English (intermediate), Mandarin (studied HSK 1–2 material)" } },
  ],

  experience: [
    {
      role: { id: "IT Support & Hardware", en: "IT Support & Hardware" },
      company: "PT Dexin Steel Indonesia",
      place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
      period: { id: "Mei 2025 – Agustus 2026", en: "May 2025 – August 2026" },
      note: {
        id: "Jabatan resmi: Cadangan Keahlian, Departemen Digital Intelligence",
        en: "Official title: Cadangan Keahlian (skilled reserve), Digital Intelligence Department",
      },
      points: {
        id: [
          "Menyelesaikan 60+ perbaikan PC, termasuk instalasi Windows dan penyiapan perangkat kerja karyawan.",
          "Mempercepat komputer lambat dengan menambah RAM, mengganti HDD ke SSD, dan cloning data tanpa menghapus file operasional.",
          "Mendiagnosis PC yang mati mendadak lewat pemeriksaan kelistrikan, pembongkaran unit, dan pengujian tiap komponen.",
          "Memperbaiki printer Epson: head print, cartridge, sensor kertas/encoder, dan driver.",
          "Menyiapkan router WiFi dan kabel LAN, serta membantu tim jaringan memasang fiber optic, switch, dan CCTV/NVR.",
        ],
        en: [
          "Completed 60+ PC repairs, including Windows installation and setting up employee workstations.",
          "Sped up slow computers by adding RAM, replacing HDDs with SSDs, and cloning data without deleting operational files.",
          "Diagnosed PCs that shut down suddenly through electrical checks, disassembly, and testing each component.",
          "Repaired Epson printers: print heads, cartridges, paper/encoder sensors, and drivers.",
          "Did basic WiFi router and LAN cable setup, and helped the network team install fiber optics, switches, and CCTV/NVR.",
        ],
      },
    },
    {
      role: { id: "IT Support & Administrasi (Magang)", en: "IT Support & Administration (Intern)" },
      company: "Badan Kepegawaian Daerah (BKD)",
      place: { id: "Makassar, Sulawesi Selatan", en: "Makassar, South Sulawesi" },
      period: { id: "Juli 2023 – September 2023", en: "July 2023 – September 2023" },
      points: {
        id: [
          "Merawat komputer dan memberi dukungan teknis selama Computer Assisted Test (CAT).",
          "Menangani gangguan hardware dan jaringan agar operasional kantor tetap berjalan.",
          "Menginput dan merekap data administrasi dengan Microsoft Excel dan Word.",
        ],
        en: [
          "Maintained computers and provided technical support during the Computer Assisted Test (CAT).",
          "Handled hardware and network problems to keep the office running.",
          "Entered and summarized administrative data in Microsoft Excel and Word.",
        ],
      },
    },
  ],

  skills: [
    { label: { id: "Hardware", en: "Hardware" }, value: { id: "Instalasi dan konfigurasi Windows, troubleshooting PC/laptop, upgrade RAM/SSD, cloning data, perbaikan printer Epson", en: "Windows installation and configuration, PC/laptop troubleshooting, RAM/SSD upgrades, data cloning, Epson printer repair" } },
    { label: { id: "Jaringan & CCTV", en: "Networks & CCTV" }, value: { id: "Setup dasar router WiFi, kabel LAN, IP addressing, subnetting, switch, fiber optic (membantu instalasi), CCTV/NVR", en: "Basic WiFi router setup, LAN cabling, IP addressing, subnetting, switches, fiber optics (assisted installation), CCTV/NVR" } },
    { label: { id: "Administrasi", en: "Administration" }, value: { id: "Microsoft Excel, Word, PowerPoint, input data", en: "Microsoft Excel, Word, PowerPoint, data entry" } },
    { label: { id: "Pemrograman", en: "Programming" }, value: { id: "Python (dasar)", en: "Python (basic)" } },
  ],

  certificates: {
    id: [
      "Sertifikat Kompetensi BNSP, Junior Network Administrator. LSP Teknologi Digital, April 2023 (berlaku hingga April 2026)",
      "Pelatihan VSGA Junior Network Administrator. Kominfo, 24 jam, April 2023",
      "English Proficiency Test (TOEFL), skor 530. Brighten English, April 2024 (berlaku hingga April 2026)",
    ],
    en: [
      "BNSP Certificate of Competence, Junior Network Administrator. LSP Teknologi Digital, April 2023 (valid until April 2026)",
      "VSGA Junior Network Administrator training. Kominfo, 24 hours, April 2023",
      "English Proficiency Test (TOEFL), score 530. Brighten English, April 2024 (valid until April 2026)",
    ],
  },

  // Proyek yang ditulis manual. Repo publik GitHub muncul otomatis setelahnya.
  projects: [
    {
      title: { id: "Windows Network Fix Tool", en: "Windows Network Fix Tool" },
      description: { id: "Program untuk memperbaiki pengaturan IPv4 dan DHCP pada komputer Windows.", en: "A program that repairs IPv4 and DHCP settings on Windows computers." },
      language: "Python",
    },
    {
      title: { id: "Deteksi ekspresi wajah", en: "Facial expression detection" },
      description: { id: "Tugas akhir: evaluasi model transfer learning VGG16 untuk deteksi ekspresi wajah secara real-time.", en: "Final-year project: evaluating a VGG16 transfer learning model for real-time facial expression detection." },
      language: "VGG16",
    },
  ],

  contactText: {
    id: "Ada pertanyaan atau peluang kerja? Silakan hubungi saya.",
    en: "Have a question or a job opportunity? Get in touch.",
  },

  // Tautan GitHub muncul otomatis.
  links: [
    { label: "ibnua846@gmail.com", url: "mailto:ibnua846@gmail.com" },
  ],
};
