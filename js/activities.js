// Kegiatan yang tampil di web. Untuk menambah: simpan foto di images/<nama-kegiatan>/,
// lalu tambahkan satu blok { ... } di daftar ini. Urutannya diatur otomatis dari tanggal terbaru.
// date: "2026-02" atau "2026-02-27". showDate: false menyembunyikan tanggal yang belum pasti. category: salah satu kunci di CATEGORIES.
const CATEGORIES = {
  work: { id: "Pekerjaan", en: "Work" },
  learning: { id: "Belajar", en: "Learning" },
  project: { id: "Proyek", en: "Project" },
  community: { id: "Kebersamaan", en: "Community" },
};

const ACTIVITIES = [
  {
    slug: "cctv-fiber-optic",
    date: "2026-08",
    cover: 1,
    category: "work",
    place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
    title: { id: "Turun ke lapangan: CCTV dan fiber optic", en: "Out in the field: CCTV and fiber optics" },
    text: {
      id: [
        "Tidak semua pekerjaan IT selesai di depan layar. Di area pabrik, saya membantu tim IT lapangan memasang CCTV dan menarik kabel fiber optic.",
        "Kadang kabelnya lewat jauh di atas kepala, kadang di bawah lantai. Di sini helm, masker, dan sarung tangan sama pentingnya dengan alat kerja.",
      ],
      en: [
        "Not all IT work gets done in front of a screen. Around the plant, I helped the field IT team install CCTV and pull fiber optic cable.",
        "Sometimes the cable runs high overhead, sometimes under the floor. Out here a helmet, mask, and gloves matter as much as the tools.",
      ],
    },
    photos: [
      { src: "images/cctv-fiber/lapangan-1.jpg", width: 1600, height: 900, focus: "36% 50%", alt: { id: "Bersama tim IT lapangan di area pabrik", en: "With the field IT team at the plant" } },
      { src: "images/cctv-fiber/lapangan-2.jpg", width: 1200, height: 1600, focus: "50% 32%", alt: { id: "Ibnu menarik kabel dari bawah lantai pabrik", en: "Ibnu pulling cable from under the plant floor" } },
      { src: "images/cctv-fiber/lapangan-3.jpg", width: 1200, height: 1600, alt: { id: "Tim bekerja di ketinggian dengan tangga dan sabuk pengaman", en: "The team working at height with a ladder and safety harness" } },
      { src: "images/cctv-fiber/lapangan-4.jpg", width: 1200, height: 1600, alt: { id: "Mengenakan helm dan masker di area pabrik", en: "Wearing a helmet and mask at the plant" } },
    ],
  },
  {
    slug: "perbaikan-printer-epson",
    date: "2026-01-15", // untuk urutan saja: antara pelatihan OTDR dan Imlek 2026, menurut nomor file foto
    showDate: false,
    category: "work",
    place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
    title: { id: "Memperbaiki printer Epson, dari pengecekan sampai testing", en: "Repairing Epson printers, from first check to final test" },
    text: {
      id: "Satu printer yang macet bisa menahan pekerjaan banyak orang. Karena itu saya menangani perbaikan printer Epson dari awal sampai akhir: memeriksa sumber masalahnya, membongkar bagian yang perlu dibersihkan atau disetel, lalu mengetesnya sebelum dipakai lagi.",
      en: "One stuck printer can hold up a lot of people. That is why I handled Epson printer repairs from start to finish: finding the source of the problem, opening up the parts that needed cleaning or adjusting, then testing the printer before it went back into use.",
    },
    photos: [
      { src: "images/printer-epson/printer-1.jpg", width: 1600, height: 1200, alt: { id: "Ibnu membongkar printer Epson di ruang kerja", en: "Ibnu opening up an Epson printer in the workshop" } },
      { src: "images/printer-epson/printer-2.jpg", width: 1600, height: 1200, alt: { id: "Memeriksa bagian dalam printer Epson L5190", en: "Checking the inside of an Epson L5190 printer" } },
    ],
  },
  {
    slug: "gala-imlek-2026",
    date: "2026-02",
    category: "work",
    place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
    title: { id: "Di balik panggung Gala Imlek 2026", en: "Behind the stage at the 2026 Lunar New Year Gala" },
    text: {
      id: [
        "Penonton melihat panggungnya, saya bekerja di baliknya. Pada Gala Tahun Baru Imlek PT Dexin Steel Indonesia, saya menjadi operator di belakang layar dan membantu mengurus sound system serta lighting.",
        "Pekerjaan ini jarang terlihat, tetapi langsung terasa kalau meleset: suara harus terdengar jelas, dan cahaya harus menyala pada waktunya.",
      ],
      en: [
        "The audience saw the stage, I worked behind it. At PT Dexin Steel Indonesia’s Lunar New Year Gala, I was a backstage operator, helping run the sound system and lighting.",
        "It is work people rarely see but notice at once when it slips: the sound has to be clear, and the lights have to come on at the right moment.",
      ],
    },
    // focus: bagian foto yang harus tetap terlihat kalau foto terpotong (mendatar, tegak)
    photos: [
      { src: "images/imlek-2026/gala-imlek-1.jpg", width: 1200, height: 1600, focus: "50% 5%", alt: { id: "Ibnu dan rekan operator di samping meja mixer", en: "Ibnu and a fellow operator beside the mixing console" } },
      { src: "images/imlek-2026/gala-imlek-2.jpg", width: 960, height: 1280, alt: { id: "Pengisi acara dan tim di panggung gala", en: "Performers and crew on stage at the gala" } },
      { src: "images/imlek-2026/gala-imlek-3.jpg", width: 1200, height: 1600, alt: { id: "Di depan layar panggung Gala Tahun Baru Imlek Dexin", en: "In front of the stage screen at the Dexin Lunar New Year Gala" } },
      { src: "images/imlek-2026/gala-imlek-4.jpg", width: 1200, height: 1600, alt: { id: "Ibnu memegang angpau di bawah lampion", en: "Ibnu holding a red envelope under a lantern" } },
    ],
  },
  {
    slug: "mandarin-dexin",
    date: "2026-02",
    category: "learning",
    place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
    title: { id: "Belajar bahasa Mandarin di Dexin", en: "Learning Mandarin at Dexin" },
    text: {
      id: "Selama bekerja di PT Dexin Steel Indonesia, saya ikut belajar bahasa Mandarin dari materi HSK 1 hingga HSK 2 bersama rekan-rekan kerja.",
      en: "While working at PT Dexin Steel Indonesia, I studied Mandarin from HSK 1 through HSK 2 material together with my coworkers.",
    },
    cover: 1, // foto untuk bagian atas halaman, dihitung dari 0
    photos: [
      { src: "images/mandarin/kelas-mandarin-1.jpg", width: 1600, height: 1200, alt: { id: "Foto bersama peserta di depan spanduk Induksi Center Dexin", en: "Group photo in front of the Induksi Center Dexin banner" } },
      { src: "images/mandarin/kelas-mandarin-2.jpg", width: 1600, height: 1200, alt: { id: "Para peserta berseragam kerja mengacungkan jempol", en: "The group in work uniforms giving a thumbs up" } },
      { src: "images/mandarin/kelas-mandarin-3.jpg", width: 1600, height: 1200, alt: { id: "Para peserta bergaya santai sambil menunjuk ke tengah", en: "The group in a playful pose, pointing to the center" } },
    ],
  },
  {
    slug: "ulang-tahun-bulanan",
    date: "2025-12-18",
    category: "community",
    place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
    title: { id: "Ulang tahun bulanan, ruang diskusi bersama pimpinan", en: "Monthly birthdays, and a table to talk with our manager" },
    text: {
      id: [
        "Setiap bulan, Departemen Digital Intelligence merayakan ulang tahun anggotanya, dipimpin langsung oleh manajer departemen.",
        "Setelah lilin ditiup, meja yang sama menjadi tempat membahas pekerjaan yang sedang berjalan. Dari pertemuan seperti ini, pimpinan dan tim menjadi lebih dekat, dan masalah kerja lebih mudah dibicarakan.",
      ],
      en: [
        "Every month, the Digital Intelligence Department celebrates its members’ birthdays, led by the department manager.",
        "Once the candles are out, the same table becomes a place to go over the work in progress. Gatherings like this bring managers and the team closer, and make problems at work easier to raise.",
      ],
    },
    photos: [
      { src: "images/ulang-tahun-2025/ulang-tahun-1.jpg", width: 1600, height: 901, focus: "100% 50%", alt: { id: "Rekan yang berulang tahun memegang lilin di meja rapat", en: "Birthday colleagues holding candles at the meeting table" } },
      { src: "images/ulang-tahun-2025/ulang-tahun-2.jpg", width: 1280, height: 960, alt: { id: "Tiga rekan bermahkota kertas di depan kue ulang tahun", en: "Three colleagues in paper crowns by the birthday cake" } },
      { src: "images/ulang-tahun-2025/ulang-tahun-3.jpg", width: 961, height: 1280, focus: "50% 60%", alt: { id: "Tim berkumpul mengelilingi meja rapat", en: "The team gathered around the meeting table" } },
    ],
  },
  {
    slug: "pelatihan-otdr",
    date: "2026-01", // untuk urutan saja: setelah 18 Desember 2025, tanggal pastinya belum diketahui
    showDate: false,
    category: "learning",
    place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
    title: { id: "Membaca redaman fiber optic dengan OTDR", en: "Reading fiber optic loss with an OTDR" },
    text: {
      id: [
        "Kabel fiber optic bisa terlihat baik-baik saja, padahal sinyalnya melemah di tengah jalan. OTDR membantu menemukan di titik mana itu terjadi.",
        "Dalam pelatihan ini saya belajar memakai OTDR untuk memeriksa redaman pada kabel optik, lewat simulasi pengecekan dan bimbingan langsung dari senior.",
      ],
      en: [
        "A fiber optic cable can look perfectly fine while its signal fades partway along. An OTDR helps find the point where that happens.",
        "In this training I learned to use an OTDR to check signal loss in optical cable, through simulated checks and direct guidance from a senior colleague.",
      ],
    },
    photos: [
      { src: "images/otdr/otdr-1.jpg", width: 1351, height: 1600, alt: { id: "Mempelajari layar OTDR yang tersambung ke kabel fiber optic", en: "Studying the screen of an OTDR connected to a fiber optic cable" } },
      { src: "images/otdr/otdr-2.jpg", width: 1200, height: 1600, alt: { id: "Senior membimbing penggunaan OTDR", en: "A senior colleague guiding the use of the OTDR" } },
      { src: "images/otdr/otdr-3.jpg", width: 1200, height: 1600, alt: { id: "Pengecekan kabel optik dengan OTDR, dilihat dari atas", en: "Checking optical cable with the OTDR, seen from above" } },
    ],
  },
  {
    slug: "idul-adha-morowali",
    date: "2026-05-27",
    cover: 1,
    category: "community",
    place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
    title: { id: "Idul Adha pertama di tanah rantau", en: "My first Eid al-Adha away from home" },
    text: {
      id: [
        "Ini Idul Adha pertama saya di Morowali, saat bertugas sebagai Cadangan Keahlian di Departemen Digital Intelligence, PT Dexin Steel Indonesia.",
        "Takbirnya sama seperti di rumah, hanya kali ini di sebelah saya ada teman-teman seangkatan. Kami datang sebagai rekan satu angkatan, dan pagi itu, di halaman kantor IMIP, rasanya seperti keluarga.",
      ],
      en: [
        "This was my first Eid al-Adha in Morowali, while I was part of the Cadangan Keahlian (skilled reserve) program in the Digital Intelligence Department at PT Dexin Steel Indonesia.",
        "The takbir sounded the same as at home, only this time the people beside me were friends from my intake. We arrived as colleagues, and that morning, in front of the IMIP office, it felt like family.",
      ],
    },
    photos: [
      { src: "images/idul-adha-2025/idul-adha-1.jpg", width: 1600, height: 1200, alt: { id: "Teman-teman seangkatan berfoto di halaman kantor IMIP", en: "Friends from the same intake in front of the IMIP office" } },
      { src: "images/idul-adha-2025/idul-adha-2.jpg", width: 1200, height: 1600, focus: "50% 88%", alt: { id: "Mengacungkan jempol di depan kantor IMIP", en: "A thumbs up in front of the IMIP office" } },
      { src: "images/idul-adha-2025/idul-adha-3.jpg", width: 1200, height: 1600, alt: { id: "Berdua dengan teman seangkatan", en: "With a friend from the same intake" } },
      { src: "images/idul-adha-2025/idul-adha-4.jpg", width: 1200, height: 1600, alt: { id: "Foto bersama di bawah bendera Merah Putih", en: "Group photo under the Indonesian flag" } },
    ],
  },
];
