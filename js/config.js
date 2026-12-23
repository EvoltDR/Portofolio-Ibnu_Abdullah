// Isi website (selain kegiatan, yang ada di js/activities.js) diatur dari file ini.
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

  role: { id: "IT Support & Hardware", en: "IT Support & Hardware" },

  intro: {
    id: "Saya merawat komputer, printer, dan jaringan supaya orang lain bisa terus bekerja. Terakhir 15 bulan di pabrik baja PT Dexin Steel Indonesia, dengan 60+ perbaikan PC.",
    en: "I keep computers, printers, and networks running so other people can get on with their work. Most recently 15 months at the PT Dexin Steel Indonesia steel plant, with 60+ PC repairs.",
  },

  facts: [
    { label: { id: "Lokasi", en: "Based in" }, value: { id: "Majene, Sulawesi Barat. Siap ditempatkan di seluruh Indonesia", en: "Majene, West Sulawesi. Ready to be placed anywhere in Indonesia" } },
    { label: { id: "Pendidikan", en: "Education" }, value: { id: "S1 Teknik Informatika, Universitas Dipa Makassar. IPK 3,71/4,00, Cum Laude", en: "Bachelor of Informatics Engineering, Universitas Dipa Makassar. GPA 3.71/4.00, Cum Laude" } },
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

  education: [
    { title: { id: "S1 Teknik Informatika (S.Kom.)", en: "Bachelor of Informatics Engineering (S.Kom.)" }, detail: { id: "Universitas Dipa Makassar. IPK 3,71/4,00, Cum Laude", en: "Universitas Dipa Makassar. GPA 3.71/4.00, Cum Laude" }, date: { id: "Oktober 2020 – Februari 2024", en: "October 2020 – February 2024" } },
    { title: { id: "English Proficiency Test (TOEFL), skor 530", en: "English Proficiency Test (TOEFL), score 530" }, detail: { id: "Brighten English", en: "Brighten English" }, date: { id: "April 2024, berlaku hingga April 2026", en: "April 2024, valid until April 2026" } },
    { title: { id: "Sertifikat Kompetensi BNSP, Junior Network Administrator", en: "BNSP Certificate of Competence, Junior Network Administrator" }, detail: { id: "LSP Teknologi Digital", en: "LSP Teknologi Digital" }, date: { id: "April 2023, berlaku hingga April 2026", en: "April 2023, valid until April 2026" } },
    { title: { id: "Pelatihan VSGA Junior Network Administrator", en: "VSGA Junior Network Administrator training" }, detail: { id: "Kominfo, 24 jam", en: "Kominfo, 24 hours" }, date: { id: "April 2023", en: "April 2023" } },
  ],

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
    id: "Ada lowongan, pekerjaan, atau pertanyaan soal komputer dan jaringan? Kirim email, saya baca sendiri.",
    en: "Have a vacancy, a job, or a question about computers and networks? Send an email, I read them myself.",
  },
  email: "ibnua846@gmail.com",
};
