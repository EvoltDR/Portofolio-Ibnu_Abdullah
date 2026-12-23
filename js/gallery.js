// Galeri foto. Untuk menambah kegiatan: simpan fotonya di images/<nama-kegiatan>/,
// lalu tambahkan satu blok { ... } di paling atas daftar ini.
const GALLERY = [
  {
    title: { id: "Belajar bahasa Mandarin di Dexin", en: "Learning Mandarin at Dexin" },
    date: { id: "Februari 2026", en: "February 2026" },
    text: {
      id: "Selama bekerja di PT Dexin Steel Indonesia, saya ikut belajar bahasa Mandarin dari materi HSK 1 hingga HSK 2 bersama rekan-rekan kerja.",
      en: "While working at PT Dexin Steel Indonesia, I studied Mandarin from HSK 1 through HSK 2 material together with my coworkers.",
    },
    photos: [
      { src: "images/mandarin/kelas-mandarin-1.jpg", width: 1600, height: 1200, alt: { id: "Foto bersama peserta di depan spanduk Induksi Center Dexin", en: "Group photo in front of the Induksi Center Dexin banner" } },
      { src: "images/mandarin/kelas-mandarin-2.jpg", width: 1600, height: 1200, alt: { id: "Para peserta berseragam kerja mengacungkan jempol", en: "The group in work uniforms giving a thumbs up" } },
      { src: "images/mandarin/kelas-mandarin-3.jpg", width: 1600, height: 1200, alt: { id: "Para peserta bergaya santai sambil menunjuk ke tengah", en: "The group in a playful pose, pointing to the center" } },
    ],
  },
];
