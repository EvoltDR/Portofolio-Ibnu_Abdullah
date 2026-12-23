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
    slug: "sampai-jumpa-dexin",
    date: "2026-08", // untuk urutan saja: akhir masa kerja menurut CV, tanggal makan bersamanya belum pasti
    showDate: false,
    cover: 1,
    category: "community",
    place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
    title: { id: "Sampai jumpa, Dexin", en: "Until we meet again, Dexin" },
    text: {
      id: [
        "Satu meja panjang, rekan satu departemen, dan teman-teman dari divisi lain. Kebersamaan ini menjadi kenangan terakhir yang saya simpan dari PT Dexin Steel Indonesia, hingga akhirnya saya memutuskan untuk mengundurkan diri.",
        "Setelah 15 bulan, saya pamit untuk melangkah ke tahap berikutnya dalam karier saya. Saya membawa pulang banyak pelajaran, dan teman-teman yang membuat pekerjaan berat terasa lebih ringan.",
        "Saya sangat bangga pernah berada di sini. Jika suatu saat takdir mempertemukan kita kembali, saya berharap bisa berkontribusi lagi untuk perusahaan ini.",
      ],
      en: [
        "One long table, colleagues from my department, and friends from other divisions. This is the last memory I keep from PT Dexin Steel Indonesia, before I finally decided to resign.",
        "After 15 months, I said goodbye to take the next step in my career. I took home a lot of lessons, and friends who made the heavy work feel lighter.",
        "I am very proud to have been part of this place. If fate brings us together again, I hope to contribute to this company once more.",
      ],
    },
    photos: [
      { src: "images/perpisahan/perpisahan-1.jpg", width: 1600, height: 1200, focus: "50% 60%", alt: { id: "Makan bersama rekan satu departemen dan teman dari divisi lain", en: "Sharing a meal with department colleagues and friends from other divisions" } },
      { src: "images/perpisahan/perpisahan-2.jpg", width: 1600, height: 900, focus: "42% 50%", alt: { id: "Ibnu dan seorang rekan menunjuk ke arah kamera", en: "Ibnu and a colleague pointing at the camera" } },
      { src: "images/perpisahan/perpisahan-3.jpg", width: 1200, height: 1600, focus: "50% 62%", alt: { id: "Rekan-rekan berseragam Dexin duduk di meja panjang", en: "Colleagues in Dexin uniforms around the long table" } },
      { src: "images/perpisahan/perpisahan-4.jpg", width: 1200, height: 1600, focus: "50% 75%", alt: { id: "Ibnu berseragam kerja di depan cermin lift", en: "Ibnu in work uniform in an elevator mirror" } },
    ],
  },
  {
    slug: "cctv-fiber-optic",
    date: "2026-08",
    cover: 1,
    category: "work",
    place: { id: "Morowali, Sulawesi Tengah", en: "Morowali, Central Sulawesi" },
    title: { id: "Turun ke lapangan: CCTV dan fiber optic", en: "Out in the field: CCTV and fiber optics" },
    text: {
      id: [
        "Tidak semua pekerjaan IT selesai di depan layar. Ada hari ketika saya meninggalkan meja, memakai helm, lalu membantu tim IT lapangan memasang CCTV dan menarik kabel fiber optic di area pabrik.",
        "Kabelnya kadang melintas jauh di atas kepala, kadang bersembunyi di bawah lantai. Dari sini saya melihat sendiri kerja di balik satu gambar CCTV atau koneksi yang stabil, dan mengapa alat pelindung sama pentingnya dengan alat kerja.",
      ],
      en: [
        "Not all IT work gets done in front of a screen. Some days I left my desk, put on a helmet, and helped the field IT team install CCTV and pull fiber optic cable around the plant.",
        "The cable sometimes runs high overhead and sometimes hides under the floor. Out here I saw for myself the work behind a single CCTV picture or a stable connection, and why protective gear matters as much as the tools.",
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
    title: { id: "Menghidupkan kembali printer Epson", en: "Bringing Epson printers back to work" },
    text: {
      id: "Satu printer yang macet bisa menahan pekerjaan banyak orang. Saya menangani perbaikannya dari awal sampai akhir: mencari sumber masalah, membongkar bagian yang perlu dibersihkan atau disetel, lalu mengetesnya. Pekerjaan baru saya anggap selesai kalau printernya siap dipakai lagi.",
      en: "One stuck printer can hold up a lot of people. I handled the repairs from start to finish: tracing the problem, opening up the parts that needed cleaning or adjusting, then testing the printer. I only call the job done when the printer is ready to use again.",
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
        "Saat semua mata tertuju ke panggung, saya berada di balik meja kontrol. Pada Gala Tahun Baru Imlek PT Dexin Steel Indonesia, saya bertugas sebagai operator di belakang layar dan membantu mengurus sound system serta lighting.",
        "Kalau semuanya lancar, tidak ada yang menyadari pekerjaan ini. Justru itu tujuannya: suara terdengar jelas, cahaya menyala pada waktunya, dan penonton tinggal menikmati acara.",
      ],
      en: [
        "While all eyes were on the stage, I was behind the control desk. At PT Dexin Steel Indonesia’s Lunar New Year Gala, I was a backstage operator, helping run the sound system and lighting.",
        "When everything goes well, nobody notices this work. That is the point: the sound is clear, the lights come on at the right moment, and the audience simply enjoys the show.",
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
    title: { id: "Belajar bahasa Mandarin bersama rekan kerja", en: "Learning Mandarin with my coworkers" },
    text: {
      id: "Bahasa Mandarin dekat dengan keseharian di PT Dexin Steel Indonesia, jadi saya ikut mempelajarinya. Bersama rekan-rekan kerja, saya memulai dari materi HSK 1 dan melanjutkan hingga HSK 2. Belajarnya serius, foto bersamanya tidak selalu.",
      en: "Mandarin is close to daily life at PT Dexin Steel Indonesia, so I joined in and studied it. Together with my coworkers, I started with HSK 1 material and continued through HSK 2. The studying was serious, the group photos not always.",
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
        "Sebulan sekali, meja rapat Departemen Digital Intelligence berubah fungsi: ada kue, lilin, dan rekan-rekan yang berulang tahun. Perayaannya dipimpin langsung oleh manajer departemen.",
        "Setelah lilin ditiup, obrolan mengalir ke pekerjaan yang sedang berjalan. Di momen seperti ini jarak antara pimpinan dan tim terasa lebih dekat, dan masalah kerja lebih mudah dibicarakan.",
      ],
      en: [
        "Once a month, the Digital Intelligence Department’s meeting table took on another job: cake, candles, and the colleagues whose birthdays it was. The department manager led the celebration in person.",
        "Once the candles were out, the talk turned to the work in progress. Moments like this brought managers and the team closer, and made problems at work easier to raise.",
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
        "Dari luar, kabel fiber optic bisa terlihat baik-baik saja, padahal sinyalnya melemah di tengah jalan. OTDR membantu menemukan di titik mana masalah itu terjadi.",
        "Dalam pelatihan ini saya belajar memeriksa redaman kabel optik lewat simulasi, dengan bimbingan langsung dari senior. Garis naik turun di layarnya ternyata sebuah petunjuk, asal tahu cara membacanya.",
      ],
      en: [
        "From the outside, a fiber optic cable can look perfectly fine while its signal fades partway along. An OTDR helps find the point where that happens.",
        "In this training I learned to check signal loss in optical cable through simulations, with direct guidance from a senior colleague. The line going up and down on its screen turns out to be a clue, once you know how to read it.",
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
        "Idul Adha kali ini saya rayakan di Morowali, untuk pertama kalinya, saat bertugas sebagai Cadangan Keahlian di Departemen Digital Intelligence, PT Dexin Steel Indonesia.",
        "Takbirnya sama seperti di rumah, hanya kali ini yang berdiri di sebelah saya adalah teman-teman seangkatan. Kami datang ke Morowali sebagai rekan kerja. Pagi itu, di halaman kantor IMIP, rasanya seperti keluarga.",
      ],
      en: [
        "I celebrated this Eid al-Adha in Morowali, my first one there, while I was part of the Cadangan Keahlian (skilled reserve) program in the Digital Intelligence Department at PT Dexin Steel Indonesia.",
        "The takbir sounded the same as at home, only this time the people beside me were friends from my intake. We came to Morowali as colleagues. That morning, in front of the IMIP office, it felt like family.",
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
