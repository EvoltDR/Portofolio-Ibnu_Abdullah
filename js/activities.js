// Kegiatan yang tampil di web. Untuk menambah: simpan foto di images/<nama-kegiatan>/,
// lalu tambahkan satu blok { ... } di daftar ini. Urutannya diatur otomatis dari tanggal terbaru.
// date: "2026-02" atau "2026-02-27". category: salah satu kunci di CATEGORIES.
const CATEGORIES = {
  work: { id: "Pekerjaan", en: "Work" },
  learning: { id: "Belajar", en: "Learning" },
  project: { id: "Proyek", en: "Project" },
  community: { id: "Kebersamaan", en: "Community" },
};

const ACTIVITIES = [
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
    slug: "idul-adha-morowali",
    date: "2025-06-06",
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
      { src: "images/idul-adha-2025/idul-adha-2.jpg", width: 1200, height: 1600, alt: { id: "Mengacungkan jempol di depan kantor IMIP", en: "A thumbs up in front of the IMIP office" } },
      { src: "images/idul-adha-2025/idul-adha-3.jpg", width: 1200, height: 1600, alt: { id: "Berdua dengan teman seangkatan", en: "With a friend from the same intake" } },
      { src: "images/idul-adha-2025/idul-adha-4.jpg", width: 1200, height: 1600, alt: { id: "Foto bersama di bawah bendera Merah Putih", en: "Group photo under the Indonesian flag" } },
    ],
  },
];
