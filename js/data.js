const DEFAULT_DATA = {
  // 57 Rombel sesuai Spreadsheet "jumlah data siswa" (Sheet: data)
  // Total: X (577) + XI (579) + XII (565) = 1.721 Siswa
  rombel: [
    // --- KELAS 10 (577 Siswa) ---
    { tingkat: "X", nisPrefix: "26", jurusan: "TKJ", kelas: "X TKJ 1", jumlah: 31 },
    { tingkat: "X", nisPrefix: "26", jurusan: "TKJ", kelas: "X TKJ 2", jumlah: 30 },
    { tingkat: "X", nisPrefix: "26", jurusan: "TKJ", kelas: "X TKJ 3", jumlah: 30 },
    { tingkat: "X", nisPrefix: "26", jurusan: "TKJ", kelas: "X TKJ 4", jumlah: 30 },
    { tingkat: "X", nisPrefix: "26", jurusan: "TKJ", kelas: "X TKJ 5", jumlah: 28 },

    { tingkat: "X", nisPrefix: "26", jurusan: "AKL", kelas: "X AKL 1", jumlah: 32 },
    { tingkat: "X", nisPrefix: "26", jurusan: "AKL", kelas: "X AKL 2", jumlah: 32 },
    { tingkat: "X", nisPrefix: "26", jurusan: "AKL", kelas: "X AKL 3", jumlah: 32 },

    { tingkat: "X", nisPrefix: "26", jurusan: "OTKP", kelas: "X OTKP 1", jumlah: 29 },
    { tingkat: "X", nisPrefix: "26", jurusan: "OTKP", kelas: "X OTKP 2", jumlah: 29 },

    { tingkat: "X", nisPrefix: "26", jurusan: "Tata Busana", kelas: "X TB 1", jumlah: 30 },
    { tingkat: "X", nisPrefix: "26", jurusan: "Tata Busana", kelas: "X TB 2", jumlah: 32 },
    { tingkat: "X", nisPrefix: "26", jurusan: "Tata Busana", kelas: "X TB 3", jumlah: 32 },

    { tingkat: "X", nisPrefix: "26", jurusan: "TO", kelas: "X TO 1", jumlah: 31 },
    { tingkat: "X", nisPrefix: "26", jurusan: "TO", kelas: "X TO 2", jumlah: 28 },
    { tingkat: "X", nisPrefix: "26", jurusan: "TO", kelas: "X TO 3", jumlah: 27 },
    { tingkat: "X", nisPrefix: "26", jurusan: "TO", kelas: "X TO 4", jumlah: 27 },

    { tingkat: "X", nisPrefix: "26", jurusan: "Teknik Elektronika", kelas: "X TE 1", jumlah: 34 },
    { tingkat: "X", nisPrefix: "26", jurusan: "Teknik Elektronika", kelas: "X TE 2", jumlah: 33 },

    // --- KELAS 11 (579 Siswa) ---
    { tingkat: "XI", nisPrefix: "25", jurusan: "TKJ", kelas: "XI TKJ 1", jumlah: 31 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "TKJ", kelas: "XI TKJ 2", jumlah: 33 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "TKJ", kelas: "XI TKJ 3", jumlah: 28 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "TKJ", kelas: "XI TKJ 4", jumlah: 27 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "TKJ", kelas: "XI TKJ 5", jumlah: 28 },

    { tingkat: "XI", nisPrefix: "25", jurusan: "AKL", kelas: "XI AKL 1", jumlah: 32 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "AKL", kelas: "XI AKL 2", jumlah: 34 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "AKL", kelas: "XI AKL 3", jumlah: 33 },

    { tingkat: "XI", nisPrefix: "25", jurusan: "OTKP", kelas: "XI OTKP 1", jumlah: 28 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "OTKP", kelas: "XI OTKP 2", jumlah: 32 },

    { tingkat: "XI", nisPrefix: "25", jurusan: "Tata Busana", kelas: "XI TB 1", jumlah: 33 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "Tata Busana", kelas: "XI TB 2", jumlah: 32 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "Tata Busana", kelas: "XI TB 3", jumlah: 27 },

    { tingkat: "XI", nisPrefix: "25", jurusan: "TO", kelas: "XI TO 1", jumlah: 28 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "TO", kelas: "XI TO 2", jumlah: 34 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "TO", kelas: "XI TO 3", jumlah: 27 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "TO", kelas: "XI TO 4", jumlah: 32 },

    { tingkat: "XI", nisPrefix: "25", jurusan: "Teknik Elektronika", kelas: "XI TE 1", jumlah: 33 },
    { tingkat: "XI", nisPrefix: "25", jurusan: "Teknik Elektronika", kelas: "XI TE 2", jumlah: 27 },

    // --- KELAS 12 (565 Siswa) ---
    { tingkat: "XII", nisPrefix: "24", jurusan: "TKJ", kelas: "XII TKJ 1", jumlah: 30 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "TKJ", kelas: "XII TKJ 2", jumlah: 27 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "TKJ", kelas: "XII TKJ 3", jumlah: 29 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "TKJ", kelas: "XII TKJ 4", jumlah: 30 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "TKJ", kelas: "XII TKJ 5", jumlah: 28 },

    { tingkat: "XII", nisPrefix: "24", jurusan: "AKL", kelas: "XII AKL 1", jumlah: 33 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "AKL", kelas: "XII AKL 2", jumlah: 28 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "AKL", kelas: "XII AKL 3", jumlah: 32 },

    { tingkat: "XII", nisPrefix: "24", jurusan: "OTKP", kelas: "XII OTKP 1", jumlah: 32 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "OTKP", kelas: "XII OTKP 2", jumlah: 34 },

    { tingkat: "XII", nisPrefix: "24", jurusan: "Tata Busana", kelas: "XII TB 1", jumlah: 27 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "Tata Busana", kelas: "XII TB 2", jumlah: 27 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "Tata Busana", kelas: "XII TB 3", jumlah: 32 },

    { tingkat: "XII", nisPrefix: "24", jurusan: "TO", kelas: "XII TO 1", jumlah: 31 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "TO", kelas: "XII TO 2", jumlah: 27 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "TO", kelas: "XII TO 3", jumlah: 27 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "TO", kelas: "XII TO 4", jumlah: 27 },

    { tingkat: "XII", nisPrefix: "24", jurusan: "Teknik Elektronika", kelas: "XII TE 1", jumlah: 33 },
    { tingkat: "XII", nisPrefix: "24", jurusan: "Teknik Elektronika", kelas: "XII TE 2", jumlah: 31 }
  ],

  // 33 Guru & Mapel (1 mapel = 1 guru, terpisah per tingkat X, XI, XII untuk 6 jurusan)
  mapel: [
    // --- KELAS X (11 Guru) ---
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

    // --- KELAS XI (11 Guru) ---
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

    // --- KELAS XII (11 Guru) ---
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
    { id: "ATK03", nama: "Spidol Whiteboard Merah", stok: 6, satuan: "pcs", minimal: 5 },
    { id: "ATK04", nama: "Penghapus Whiteboard", stok: 12, satuan: "pcs", minimal: 4 },
    { id: "ATK05", nama: "Kertas HVS A4 75gr", stok: 15, satuan: "rim", minimal: 5 },
    { id: "ATK06", nama: "Kertas F4/Legal 75gr", stok: 8, satuan: "rim", minimal: 4 },
    { id: "ATK07", nama: "Tinta Refill Printer Hitam", stok: 5, satuan: "botol", minimal: 2 },
    { id: "ATK08", nama: "Tinta Refill Printer Warna (Set)", stok: 3, satuan: "set", minimal: 2 },
    { id: "ATK09", nama: "Pulpen Tinta Hitam", stok: 40, satuan: "pcs", minimal: 12 },
    { id: "ATK10", nama: "Map Snellhecter Plastik", stok: 35, satuan: "pcs", minimal: 10 },
    { id: "ATK11", nama: "Stapler Besar + Isi Staples No.10", stok: 9, satuan: "box", minimal: 3 },
    { id: "ATK12", nama: "Lakban Bening & Isolasi Kertas", stok: 7, satuan: "roll", minimal: 3 },
    { id: "ATK13", nama: "Amplop Dinas Coklat Folio", stok: 50, satuan: "lembar", minimal: 20 },
    { id: "ATK14", nama: "Stabilo Highlighter", stok: 14, satuan: "pcs", minimal: 5 }
  ],

  transaksiAtk: [
    { tanggal: "2026-12-18", guru: "Ibu Farida Handayani, S.Ak", item: "Kertas HVS A4 75gr", jenis: "Keluar", jumlah: 2, catatan: "Print lembar kerja AKL" },
    { tanggal: "2026-12-20", guru: "Bpk. Joko Purnomo, S.T", item: "Spidol Whiteboard Hitam", jenis: "Keluar", jumlah: 3, catatan: "Kebutuhan bengkel TO" },
    { tanggal: "2026-12-22", guru: "Tata Usaha", item: "Kertas HVS A4 75gr", jenis: "Masuk", jumlah: 10, catatan: "Restock bulanan ruang bank nilai" }
  ],

  tiketCs: [
    { id: "CS01", tanggal: "2026-12-21", nama: "Aditya Pratama Saputra", kelas: "XI TKJ 1", jenis: "Buku Bank Nilai Hilang", keterangan: "Buku tabungan nilai tertinggal di ruang praktik, minta cetak ulang.", status: "Menunggu" },
    { id: "CS02", tanggal: "2026-12-22", nama: "Adinda Putri Wijaya", kelas: "XII AKL 1", jenis: "Konfirmasi Tugas", keterangan: "Sudah setor jurnal penyesuaian ke Ibu Mira, mohon update status.", status: "Selesai" }
  ],

  siswa: [],
  jadwal: []
};

function createSeededRandom(seed) {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

// Pool nama dari Sheet2 Spreadsheet "jumlah data siswa", dikelompokkan per gender
const NAMA_DEPAN_L = [
  "Aditya", "Ahmad", "Agung", "Aji", "Akbar", "Aldy", "Alif", "Andika", "Angga", "Ananda",
  "Anton", "Arief", "Ari", "Arman", "Arya", "Asep", "Bagas", "Bagus", "Bayu", "Bima",
  "Bobby", "Budi", "Cahya", "Candra", "Daffa", "Damar", "Danang", "Dani", "David", "Dedi",
  "Deni", "Deri", "Deska", "Dewa", "Dhani", "Dicky", "Dimas", "Dito", "Doni", "Dwi",
  "Edo", "Eka", "Eko", "Erik", "Erwin", "Fachri", "Fadil", "Fahmi", "Fahri", "Faisal",
  "Fajar", "Farhan", "Fathur", "Fauzan", "Febri", "Feri", "Fikri", "Firman", "Galang", "Galih",
  "Gani", "Genta", "Gibran", "Gilang", "Ginanjar", "Gio", "Guntur", "Hafiz", "Haikal", "Hakim",
  "Hanif", "Haris", "Hasan", "Hendra", "Heri", "Hilman", "Huda", "Husen", "Ibnu", "Ihsan",
  "Ikbal", "Ilham", "Imam", "Indra", "Iqbal", "Irfan", "Irwan", "Ivan", "Jamal", "Jaka",
  "Jaya", "Jefri", "Johan", "Joni", "Julian", "Kamal", "Kevin", "Khairul", "Krisna", "Kurnia",
  "Lutfi", "Mahendra", "Malik", "Marcel", "Mario", "Maulana", "Miftah", "Mirza", "Mochamad", "Muhamad",
  "Muhammad", "Nabil", "Naufal", "Nazril", "Nico", "Noval", "Oki", "Omar", "Pandu", "Panji",
  "Pasha", "Prabu", "Putra", "Radit", "Rafi", "Rafly", "Rahmat", "Raka", "Rama", "Ramadhan",
  "Rangga", "Rayhan", "Reza", "Rezki", "Ridho", "Ridwan", "Rifai", "Rifqi", "Riko", "Rino",
  "Rio", "Risyad", "Rival", "Riyan", "Rizal", "Rizki", "Rizky", "Robi", "Rohman", "Roni",
  "Rudi", "Ryan", "Sabda", "Sadam", "Saepul", "Safiq", "Salman", "Samsul", "Sandi", "Satria",
  "Septian", "Sholeh", "Sigit", "Sonny", "Subhan", "Sugeng", "Suhendra", "Sulaiman", "Surya", "Syahrul",
  "Syarif", "Taufik", "Tegar", "Teguh", "Thoriq", "Tio", "Tito", "Tommy", "Toni", "Tri",
  "Umar", "Usman", "Vicky", "Vino", "Wahyu", "Wawan", "Wildan", "Wisnu", "Yadi", "Yanuar",
  "Yoga", "Yogi", "Yudi", "Yusuf", "Zaenal", "Zaki"
];

const NAMA_DEPAN_P = [
  "Aam", "Aas", "Adinda", "Adisti", "Afifah", "Agustina", "Aini", "Aisyah", "Ajeng", "Alda",
  "Alfi", "Alia", "Alifa", "Alina", "Alisa", "Aliya", "Alma", "Almira", "Alya", "Amalia",
  "Amanda", "Amelia", "Ana", "Anastasya", "Andini", "Anggi", "Anggraini", "Ani", "Anisa", "Anita",
  "Anna", "Annisa", "April", "Aprilia", "Ardhita", "Ariani", "Arini", "Arista", "Arumi", "Asha",
  "Asri", "Asti", "Astrid", "Asya", "Atika", "Aulia", "Aura", "Aurel", "Aurelia", "Citra",
  "Dina", "Eka", "Fitri", "Hana", "Intan", "Jasmine", "Kayla", "Laras", "Maya", "Melati",
  "Nabila", "Nadia", "Putri", "Rina", "Salma", "Salsabila", "Tasya", "Vira", "Wulan", "Zahra"
];

const NAMA_TENGAH = [
  "Pratama", "Fauzi", "Nugroho", "Putra", "Setiawan", "Ramadhan", "Rizki", "Maulana", "Saputra", "Kurniawan",
  "Wijaya", "Hidayat", "Santoso", "Kusuma", "Gunawan", "Firmansyah", "Wibowo", "Pangestu", "Permana", "Wahyudi",
  "Iskandar", "Hakim", "Surya", "Wijanarko", "Prasetyo", "Susanto", "Hermawan", "Darmawan", "Sudirman", "Syahputra",
  "Rahman", "Fadillah", "Ilyas", "Fajar", "Akbar", "Bagaskara", "Pamungkas", "Syarif", "Prayoga", "Purnama",
  "Budiman", "Sutrisno", "Hendrawan", "Mansur", "Zulfikar", "Haikal", "Rayhan", "Rasyid", "Haryanto", "Kusnadi",
  "Mulyadi", "Riyadi", "Sugiarto", "Wicaksono", "Sanjaya", "Yulianto", "Hartono", "Sucipto", "Sulaiman", "Arifin",
  "Mustofa", "Habibi", "Setyo", "Raharjo", "Khoirul", "Nasrullah", "Munandar", "Suherman", "Jaelani", "Sobari",
  "Supriadi", "Wahyu", "Ridwan", "Saefullah", "Taufik", "Rusdi", "Hasanuddin", "Zaelani", "Mulyana", "Karsono",
  "Sumardi", "Rohman", "Suparman", "Subagja", "Sutisna", "Haryadi", "Kosasih", "Darmadi", "Suryadi", "Rukmana",
  "Sunardi", "Rohim", "Hidayatullah", "Nurdiansyah", "Budiyanto", "Pramudya", "Adriansyah", "Mahendra", "Octavian", "Ardiansyah"
];

const NAMA_BELAKANG = [
  "Saputra", "Wijaya", "Kusuma", "Santoso", "Hidayat", "Pratama", "Setiawan", "Nugroho", "Ramadhan", "Putra",
  "Utomo", "Siregar", "Nasution", "Lubis", "Harahap", "Tanjung", "Simanjuntak", "Situmorang", "Ginting", "Sembiring",
  "Sinaga", "Pasaribu", "Hutapea", "Pardede", "Panjaitan", "Manurung", "Tampubolon", "Nainggolan", "Marpaung", "Hasibuan",
  "Ritonga", "Dalimunthe", "Batubara", "Pohan", "Rangkuti", "Matondang", "Daulay", "Chaniago", "Piliang", "Sikumbang",
  "Koto", "Guci", "Jambak", "Payung", "Mandailing", "Sitorus", "Simbolon", "Siahaan", "Nababan", "Silalahi",
  "Purba", "Saragih", "Damanik", "Barus", "Tarigan", "Karo", "Sitepu", "Bangun", "Pinem", "Sebayang",
  "Surbakti", "Meliala", "Bukit", "Depari", "Kaban", "Pandia", "Pelawi", "Singarimbun", "Gurning", "Sihombing",
  "Tobing", "Aritonang", "Pakpahan", "Hutasoit", "Simamora", "Manalu", "Sihite", "Banjarnahor", "Samosir", "Sagala",
  "Limbong", "Malau", "Turnip", "Sitanggang", "Nadeak", "Naibaho", "Sijabat", "Simarmata", "Sidabutar", "Sirait",
  "Sianipar", "Hutagalung", "Hutabarat", "Panggabean", "Tambunan", "Simatupang", "Sihaloho", "Sitinjak", "Munthe", "Padang",
  "Manik", "Lingga", "Berutu", "Sihotang", "Lase", "Mendrofa", "Gulo", "Harefa", "Laoli", "Waruwu",
  "Zega", "Zebua", "Gea", "Adam", "Ali", "Amin", "Anwar", "Arif", "Aziz", "Basri",
  "Dahlan", "Darwis", "Effendi", "Fadli", "Farid", "Gaffar", "Ghani", "Hadi", "Halim", "Hamid", "Haris", "Hasan", "Hasyim"
];

function ensureMapelSilabus(mapelList) {
  const templates = [
    { topik: "Orientasi, kontrak belajar & fondasi konsep", tugas: false },
    { topik: "Pendalaman teori & analisis studi kasus", tugas: true },
    { topik: "Praktik terarah tahap 1 & verifikasi langkah", tugas: true },
    { topik: "Evaluasi formatif & perbaikan kesalahan umum", tugas: false },
    { topik: "Praktik mandiri / proyek mini terukur", tugas: true },
    { topik: "Presentasi hasil, refleksi & rekap capaian", tugas: true }
  ];
  mapelList.forEach((m) => {
    if (!Array.isArray(m.silabusPertemuan) || m.silabusPertemuan.length < 6) {
      m.silabusPertemuan = templates.map((t, i) => ({
        ke: i + 1,
        topik: `${m.nama} — ${t.topik}`,
        tugas: t.tugas
      }));
    }
  });
}

function buildDummySiswa(rombelList, mapelList) {
  const rand = createSeededRandom(20261225);
  const seqByPrefix = { "26": 1, "25": 1, "24": 1 };
  const usedFullNames = new Set();
  const hasil = [];

  rombelList.forEach((r, rIdx) => {
    const mapelTingkat = mapelList.filter((m) => m.tingkat === r.tingkat);
    const umum = mapelTingkat.filter((m) => m.jurusan === "Umum");
    const jurusan = mapelTingkat.filter((m) => m.jurusan === r.jurusan);
    const paketMapel = [...jurusan, ...umum];

    const kelasSiswa = [];
    for (let i = 0; i < r.jumlah; i++) {
      const seq = seqByPrefix[r.nisPrefix]++;
      const nis = `${r.nisPrefix}${String(seq).padStart(4, "0")}`;
      const gender = (seq + i + rIdx) % 2 === 0 ? "P" : "L";
      const poolDepan = gender === "L" ? NAMA_DEPAN_L : NAMA_DEPAN_P;

      let nama = "";
      let attempt = 0;
      do {
        const d = poolDepan[Math.floor(rand() * poolDepan.length)];
        const t = NAMA_TENGAH[Math.floor(rand() * NAMA_TENGAH.length)];
        const b = NAMA_BELAKANG[Math.floor(rand() * NAMA_BELAKANG.length)];
        if (d !== t && t !== b && d !== b) {
          nama = `${d} ${t} ${b}`;
        }
        attempt++;
      } while ((!nama || usedFullNames.has(nama)) && attempt < 50);

      if (!nama || usedFullNames.has(nama)) {
        nama = `${poolDepan[seq % poolDepan.length]} ${NAMA_BELAKANG[(seq * 3) % NAMA_BELAKANG.length]} ${seq}`;
      }
      usedFullNames.add(nama);

      const nilai = paketMapel.map((m) => {
        const base = 66 + Math.floor(rand() * 29);
        const p = Array.from({ length: 6 }, () =>
          Math.max(58, Math.min(98, base + Math.floor(rand() * 11) - 5))
        );
        return {
          mapelId: m.id,
          tugas: base,
          praktik: Math.min(100, base + 2),
          ujian: Math.max(55, base - 2),
          p,
          catatan: base >= 78 ? "Stabil" : "Perlu pendampingan"
        };
      });

      kelasSiswa.push({
        nis,
        nama,
        gender,
        kelas: r.kelas,
        jurusan: r.jurusan,
        tingkat: r.tingkat,
        nilai
      });
    }

    kelasSiswa.sort((a, b) => a.nama.localeCompare(b.nama, "id"));
    hasil.push(...kelasSiswa);
  });

  return hasil;
}

function buildJadwalBelajar(rombelList, mapelList) {
  const hariList = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
  const jamList = ["07.00–08.30", "08.30–10.00", "10.15–11.45", "12.30–14.00"];
  const jadwal = [];

  rombelList.forEach((r, rIdx) => {
    const mapelTingkat = mapelList.filter((m) => m.tingkat === r.tingkat);
    const umum = mapelTingkat.filter((m) => m.jurusan === "Umum");
    const jurusan = mapelTingkat.filter((m) => m.jurusan === r.jurusan);
    const slotMapel = [...jurusan, ...umum];

    let cursor = rIdx % Math.max(1, slotMapel.length);
    hariList.forEach((hari) => {
      jamList.forEach((jam) => {
        const m = slotMapel[cursor % slotMapel.length];
        cursor++;
        jadwal.push({
          kelas: r.kelas,
          tingkat: r.tingkat,
          jurusan: r.jurusan,
          hari,
          jam,
          mapelId: m.id,
          mapel: m.nama,
          guru: m.guru
        });
      });
    });
  });

  return jadwal;
}

(function initDefaultData() {
  ensureMapelSilabus(DEFAULT_DATA.mapel);
  DEFAULT_DATA.siswa = buildDummySiswa(DEFAULT_DATA.rombel, DEFAULT_DATA.mapel);
  DEFAULT_DATA.jadwal = buildJadwalBelajar(DEFAULT_DATA.rombel, DEFAULT_DATA.mapel);
})();
