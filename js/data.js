const DEFAULT_DATA = {
  // Daftar guru & mapel (1 mapel = 1 guru, terpisah per tingkat X, XI, XII)
  mapel: [
    // --- KELAS X ---
    { id: "X-M01", tingkat: "X", jurusan: "Umum", nama: "Pendidikan Agama & Budi Pekerti (X)", guru: "Bpk. H. Abdul Ghani, S.Pd.I", bobot: { tugas: 30, praktik: 35, ujian: 35 } },
    { id: "X-M02", tingkat: "X", jurusan: "Umum", nama: "Bahasa Indonesia (X)", guru: "Ibu Dra. Sri Wahyuningsih", bobot: { tugas: 30, praktik: 40, ujian: 30 } },
    { id: "X-M03", tingkat: "X", jurusan: "Umum", nama: "Matematika (X)", guru: "Bpk. Gunawan Santoso, M.Pd", bobot: { tugas: 35, praktik: 25, ujian: 40 } },
    { id: "X-M04", tingkat: "X", jurusan: "Umum", nama: "Bahasa Inggris (X)", guru: "Ibu Monica Sari, S.Pd", bobot: { tugas: 25, praktik: 45, ujian: 30 } },
    { id: "X-M05", tingkat: "X", jurusan: "Umum", nama: "Sejarah & Pancasila (X)", guru: "Bpk. Herman Wijaya, S.Pd", bobot: { tugas: 35, praktik: 30, ujian: 35 } },
    { id: "X-J01", tingkat: "X", jurusan: "TKJ", nama: "Dasar-Dasar TKJ (X)", guru: "Bpk. Arifin Nugroho, S.Kom", bobot: { tugas: 25, praktik: 50, ujian: 25 } },
    { id: "X-J02", tingkat: "X", jurusan: "AKL", nama: "Dasar-Dasar Akuntansi & Keuangan (X)", guru: "Ibu Farida Handayani, S.Ak", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "X-J03", tingkat: "X", jurusan: "OTKP", nama: "Dasar-Dasar Manajemen Perkantoran (X)", guru: "Ibu Lestari Wulandari, S.E", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "X-J04", tingkat: "X", jurusan: "Tata Busana", nama: "Dasar-Dasar Busana (X)", guru: "Ibu Rosita Dewi, S.Pd", bobot: { tugas: 25, praktik: 50, ujian: 25 } },
    { id: "X-J05", tingkat: "X", jurusan: "TO", nama: "Dasar-Dasar Teknik Otomotif (X)", guru: "Bpk. Joko Purnomo, S.T", bobot: { tugas: 20, praktik: 55, ujian: 25 } },
    { id: "X-J06", tingkat: "X", jurusan: "Teknik Elektronika", nama: "Dasar-Dasar Teknik Elektronika (X)", guru: "Bpk. Hendra Kurnia, S.T", bobot: { tugas: 25, praktik: 50, ujian: 25 } },

    // --- KELAS XI ---
    { id: "XI-M01", tingkat: "XI", jurusan: "Umum", nama: "Pendidikan Agama & Budi Pekerti (XI)", guru: "Bpk. Drs. Muhammad Ali", bobot: { tugas: 30, praktik: 35, ujian: 35 } },
    { id: "XI-M02", tingkat: "XI", jurusan: "Umum", nama: "Bahasa Indonesia (XI)", guru: "Ibu Kartini Rahayu, S.Pd", bobot: { tugas: 30, praktik: 40, ujian: 30 } },
    { id: "XI-M03", tingkat: "XI", jurusan: "Umum", nama: "Matematika (XI)", guru: "Bpk. Surya Dharma, M.Si", bobot: { tugas: 35, praktik: 25, ujian: 40 } },
    { id: "XI-M04", tingkat: "XI", jurusan: "Umum", nama: "Bahasa Inggris (XI)", guru: "Ibu Nadia Kusuma, S.Pd", bobot: { tugas: 25, praktik: 45, ujian: 30 } },
    { id: "XI-M05", tingkat: "XI", jurusan: "Umum", nama: "Sejarah & Pancasila (XI)", guru: "Bpk. Bambang Hartono, S.Pd", bobot: { tugas: 35, praktik: 30, ujian: 35 } },
    { id: "XI-J01", tingkat: "XI", jurusan: "TKJ", nama: "Administrasi Sistem Jaringan (XI)", guru: "Bpk. Teguh Prakoso, S.Kom", bobot: { tugas: 25, praktik: 50, ujian: 25 } },
    { id: "XI-J02", tingkat: "XI", jurusan: "AKL", nama: "Praktikum Akuntansi Perusahaan (XI)", guru: "Ibu Sulastri Utami, S.Ak", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "XI-J03", tingkat: "XI", jurusan: "OTKP", nama: "Layanan Bisnis & Kearsipan (XI)", guru: "Ibu Novita Anggraini, S.E", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "XI-J04", tingkat: "XI", jurusan: "Tata Busana", nama: "Pembuatan Pola & Busana (XI)", guru: "Ibu Hilda Marlina, S.Pd", bobot: { tugas: 25, praktik: 50, ujian: 25 } },
    { id: "XI-J05", tingkat: "XI", jurusan: "TO", nama: "Pemeliharaan Sasis & Mesin (XI)", guru: "Bpk. Wahyu Hidayat, S.T", bobot: { tugas: 20, praktik: 55, ujian: 25 } },
    { id: "XI-J06", tingkat: "XI", jurusan: "Teknik Elektronika", nama: "Mikrokontroler & Sensor Industri (XI)", guru: "Ibu Rina Anggraini, S.T", bobot: { tugas: 25, praktik: 50, ujian: 25 } },

    // --- KELAS XII ---
    { id: "XII-M01", tingkat: "XII", jurusan: "Umum", nama: "Pendidikan Agama & Budi Pekerti (XII)", guru: "Bpk. H. Zainal Abidin, S.Ag", bobot: { tugas: 30, praktik: 35, ujian: 35 } },
    { id: "XII-M02", tingkat: "XII", jurusan: "Umum", nama: "Bahasa Indonesia (XII)", guru: "Ibu Retno Palupi, S.Pd", bobot: { tugas: 30, praktik: 40, ujian: 30 } },
    { id: "XII-M03", tingkat: "XII", jurusan: "Umum", nama: "Matematika (XII)", guru: "Bpk. Firdaus Hakim, M.Pd", bobot: { tugas: 35, praktik: 25, ujian: 40 } },
    { id: "XII-M04", tingkat: "XII", jurusan: "Umum", nama: "Bahasa Inggris (XII)", guru: "Ibu Sabrina Putri, S.Pd", bobot: { tugas: 25, praktik: 45, ujian: 30 } },
    { id: "XII-M05", tingkat: "XII", jurusan: "Umum", nama: "Sejarah & Pancasila (XII)", guru: "Bpk. Darmawan Putra, S.Pd", bobot: { tugas: 35, praktik: 30, ujian: 35 } },
    { id: "XII-J01", tingkat: "XII", jurusan: "TKJ", nama: "Keamanan Jaringan & Cloud (XII)", guru: "Bpk. Yoga Pratama, S.Kom", bobot: { tugas: 25, praktik: 50, ujian: 25 } },
    { id: "XII-J02", tingkat: "XII", jurusan: "AKL", nama: "Akuntansi Lembaga & Perpajakan (XII)", guru: "Ibu Mira Damayanti, S.Ak", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "XII-J03", tingkat: "XII", jurusan: "OTKP", nama: "Manajemen Humas & Sarpras (XII)", guru: "Ibu Melisa Permata, S.E", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "XII-J04", tingkat: "XII", jurusan: "Tata Busana", nama: "Produksi Busana Industri (XII)", guru: "Ibu Karina Mahendra, S.Pd", bobot: { tugas: 25, praktik: 50, ujian: 25 } },
    { id: "XII-J05", tingkat: "XII", jurusan: "TO", nama: "Diagnosa Kendaraan Ringan (XII)", guru: "Bpk. Rudianto Saputra, S.T", bobot: { tugas: 20, praktik: 55, ujian: 25 } },
    { id: "XII-J06", tingkat: "XII", jurusan: "Teknik Elektronika", nama: "Perawatan & Perbaikan Audio-Video (XII)", guru: "Bpk. Eko Prasetyo, S.T", bobot: { tugas: 25, praktik: 50, ujian: 25 } }
  ],

  inventaris: [
    { id: "ATK01", nama: "Spidol Whiteboard Hitam", stok: 24, satuan: "pcs", minimal: 6 },
    { id: "ATK02", nama: "Spidol Whiteboard Biru", stok: 10, satuan: "pcs", minimal: 6 },
    { id: "ATK03", nama: "Kertas HVS A4 75gr", stok: 15, satuan: "rim", minimal: 5 },
    { id: "ATK04", nama: "Tinta Refill Printer Hitam", stok: 5, satuan: "botol", minimal: 2 }
  ],

  transaksiAtk: [
    { tanggal: "2026-12-18", guru: "Ibu Farida Handayani, S.Ak", item: "Kertas HVS A4 75gr", jenis: "Keluar", jumlah: 2, catatan: "Print lembar kerja AKL" }
  ],

  tiketCs: [
    { id: "CS01", tanggal: "2026-12-21", nama: "Contoh Siswa", kelas: "X TKJ 1", jenis: "Buku Bank Nilai Hilang", keterangan: "Minta cetak ulang buku nilai.", status: "Menunggu" }
  ],

  // Contoh awal 2 siswa (bisa langsung ditambah/diganti dengan upload Excel/CSV di Data Center)
  siswa: [
    {
      nis: "260001",
      nama: "Contoh Siswa Pertama",
      gender: "L",
      kelas: "X TKJ 1",
      jurusan: "TKJ",
      tingkat: "X",
      nilai: []
    },
    {
      nis: "260002",
      nama: "Contoh Siswa Kedua",
      gender: "P",
      kelas: "X AKL 1",
      jurusan: "AKL",
      tingkat: "X",
      nilai: []
    }
  ],

  jadwal: []
};

function ensureMapelSilabus(mapelList) {
  const templates = [
    { topik: "Orientasi, kontrak belajar & fondasi konsep", tugas: false },
    { topik: "Pendalaman teori & analisis studi kasus", tugas: true },
    { topik: "Praktik terarah tahap 1 & verifikasi langkah", tugas: true },
    { topik: "Evaluasi formatif & perbaikan kesalahan umum", tugas: false },
    { topik: "Praktik mandiri / proyek mini terukur", tugas: true },
    { topik: "Presentasi hasil, refleksi & rekap capaian", tugas: true }
  ];
  (mapelList || []).forEach((m) => {
    if (!Array.isArray(m.silabusPertemuan) || m.silabusPertemuan.length < 6) {
      m.silabusPertemuan = templates.map((t, i) => ({
        ke: i + 1,
        topik: `${m.nama} — ${t.topik}`,
        tugas: t.tugas
      }));
    }
  });
}

function buildJadwalBelajarFromSiswa(siswaList, mapelList) {
  const hariList = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
  const jamList = ["07.00–08.30", "08.30–10.00", "10.15–11.45", "12.30–14.00"];
  const kelasMap = new Map();

  (siswaList || []).forEach((s) => {
    if (s.kelas && !kelasMap.has(s.kelas)) {
      kelasMap.set(s.kelas, { kelas: s.kelas, tingkat: s.tingkat || "X", jurusan: s.jurusan || "Umum" });
    }
  });

  const jadwal = [];
  let idx = 0;
  kelasMap.forEach((info) => {
    const mapelTingkat = (mapelList || []).filter((m) => m.tingkat === info.tingkat);
    const slotMapel = [
      ...mapelTingkat.filter((m) => m.jurusan === info.jurusan),
      ...mapelTingkat.filter((m) => m.jurusan === "Umum")
    ];
    if (!slotMapel.length) return;

    let cursor = idx % slotMapel.length;
    hariList.forEach((hari) => {
      jamList.forEach((jam) => {
        const m = slotMapel[cursor % slotMapel.length];
        cursor++;
        jadwal.push({
          kelas: info.kelas,
          tingkat: info.tingkat,
          jurusan: info.jurusan,
          hari,
          jam,
          mapelId: m.id,
          mapel: m.nama,
          guru: m.guru
        });
      });
    });
    idx++;
  });

  return jadwal;
}

(function initDefaultData() {
  ensureMapelSilabus(DEFAULT_DATA.mapel);
})();
