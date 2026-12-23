const DEFAULT_DATA = {
  // 48 Rombel: X, XI, XII masing-masing TJKT(5), AKL(2), TO(4), OTKP(2), Tata Busana(3)
  rombel: (() => {
    const tingkatConfig = [
      { prefix: "X", code: "26" },
      { prefix: "XI", code: "25" },
      { prefix: "XII", code: "24" }
    ];
    const jurusanConfig = [
      { jurusan: "TJKT", label: "TJKT", jumlahKelas: 5 },
      { jurusan: "AKL", label: "AKL", jumlahKelas: 2 },
      { jurusan: "TO", label: "TO", jumlahKelas: 4 },
      { jurusan: "OTKP", label: "OTKP", jumlahKelas: 2 },
      { jurusan: "Tata Busana", label: "DPB", jumlahKelas: 3 }
    ];

    const list = [];
    tingkatConfig.forEach((t, tIdx) => {
      jurusanConfig.forEach((j, jIdx) => {
        for (let k = 1; k <= j.jumlahKelas; k++) {
          const jumlahSiswa = 30 + ((tIdx * 7 + jIdx * 3 + k * 2) % 6); // 30 - 35
          list.push({
            tingkat: t.prefix,
            nisPrefix: t.code,
            kelas: `${t.prefix} ${j.label} ${k}`,
            jurusan: j.jurusan,
            jumlah: jumlahSiswa
          });
        }
      });
    });
    return list;
  })(),

  // 30 Guru & Mapel (1 mapel = 1 guru, terpisah per tingkat X, XI, XII)
  mapel: [
    // --- KELAS X (10 Guru) ---
    { id: "X-M01", tingkat: "X", jurusan: "Umum", nama: "Pendidikan Agama & Budi Pekerti (X)", guru: "Bpk. H. Abdul Ghani, S.Pd.I", bobot: { tugas: 30, praktik: 35, ujian: 35 } },
    { id: "X-M02", tingkat: "X", jurusan: "Umum", nama: "Bahasa Indonesia (X)", guru: "Ibu Dra. Sri Wahyuningsih", bobot: { tugas: 30, praktik: 40, ujian: 30 } },
    { id: "X-M03", tingkat: "X", jurusan: "Umum", nama: "Matematika (X)", guru: "Bpk. Gunawan Santoso, M.Pd", bobot: { tugas: 35, praktik: 25, ujian: 40 } },
    { id: "X-M04", tingkat: "X", jurusan: "Umum", nama: "Bahasa Inggris (X)", guru: "Ibu Monica Sari, S.Pd", bobot: { tugas: 25, praktik: 45, ujian: 30 } },
    { id: "X-M05", tingkat: "X", jurusan: "Umum", nama: "Sejarah & Pancasila (X)", guru: "Bpk. Herman Wijaya, S.Pd", bobot: { tugas: 35, praktik: 30, ujian: 35 } },
    { id: "X-J01", tingkat: "X", jurusan: "TJKT", nama: "Dasar-Dasar TJKT (X)", guru: "Bpk. Arifin Nugroho, S.Kom", bobot: { tugas: 25, praktik: 50, ujian: 25 } },
    { id: "X-J02", tingkat: "X", jurusan: "AKL", nama: "Dasar-Dasar Akuntansi & Keuangan (X)", guru: "Ibu Farida Handayani, S.Ak", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "X-J03", tingkat: "X", jurusan: "TO", nama: "Dasar-Dasar Teknik Otomotif (X)", guru: "Bpk. Joko Purnomo, S.T", bobot: { tugas: 20, praktik: 55, ujian: 25 } },
    { id: "X-J04", tingkat: "X", jurusan: "OTKP", nama: "Dasar-Dasar Manajemen Perkantoran (X)", guru: "Ibu Lestari Wulandari, S.E", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "X-J05", tingkat: "X", jurusan: "Tata Busana", nama: "Dasar-Dasar Busana (X)", guru: "Ibu Rosita Dewi, S.Pd", bobot: { tugas: 25, praktik: 50, ujian: 25 } },

    // --- KELAS XI (10 Guru) ---
    { id: "XI-M01", tingkat: "XI", jurusan: "Umum", nama: "Pendidikan Agama & Budi Pekerti (XI)", guru: "Bpk. Drs. Muhammad Ali", bobot: { tugas: 30, praktik: 35, ujian: 35 } },
    { id: "XI-M02", tingkat: "XI", jurusan: "Umum", nama: "Bahasa Indonesia (XI)", guru: "Ibu Kartini Rahayu, S.Pd", bobot: { tugas: 30, praktik: 40, ujian: 30 } },
    { id: "XI-M03", tingkat: "XI", jurusan: "Umum", nama: "Matematika (XI)", guru: "Bpk. Surya Dharma, M.Si", bobot: { tugas: 35, praktik: 25, ujian: 40 } },
    { id: "XI-M04", tingkat: "XI", jurusan: "Umum", nama: "Bahasa Inggris (XI)", guru: "Ibu Nadia Kusuma, S.Pd", bobot: { tugas: 25, praktik: 45, ujian: 30 } },
    { id: "XI-M05", tingkat: "XI", jurusan: "Umum", nama: "Sejarah & Pancasila (XI)", guru: "Bpk. Bambang Hartono, S.Pd", bobot: { tugas: 35, praktik: 30, ujian: 35 } },
    { id: "XI-J01", tingkat: "XI", jurusan: "TJKT", nama: "Administrasi Sistem Jaringan (XI)", guru: "Bpk. Teguh Prakoso, S.Kom", bobot: { tugas: 25, praktik: 50, ujian: 25 } },
    { id: "XI-J02", tingkat: "XI", jurusan: "AKL", nama: "Praktikum Akuntansi Perusahaan (XI)", guru: "Ibu Sulastri Utami, S.Ak", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "XI-J03", tingkat: "XI", jurusan: "TO", nama: "Pemeliharaan Sasis & Mesin (XI)", guru: "Bpk. Wahyu Hidayat, S.T", bobot: { tugas: 20, praktik: 55, ujian: 25 } },
    { id: "XI-J04", tingkat: "XI", jurusan: "OTKP", nama: "Layanan Bisnis & Kearsipan (XI)", guru: "Ibu Novita Anggraini, S.E", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "XI-J05", tingkat: "XI", jurusan: "Tata Busana", nama: "Pembuatan Pola & Busana (XI)", guru: "Ibu Hilda Marlina, S.Pd", bobot: { tugas: 25, praktik: 50, ujian: 25 } },

    // --- KELAS XII (10 Guru) ---
    { id: "XII-M01", tingkat: "XII", jurusan: "Umum", nama: "Pendidikan Agama & Budi Pekerti (XII)", guru: "Bpk. H. Zainal Abidin, S.Ag", bobot: { tugas: 30, praktik: 35, ujian: 35 } },
    { id: "XII-M02", tingkat: "XII", jurusan: "Umum", nama: "Bahasa Indonesia (XII)", guru: "Ibu Retno Palupi, S.Pd", bobot: { tugas: 30, praktik: 40, ujian: 30 } },
    { id: "XII-M03", tingkat: "XII", jurusan: "Umum", nama: "Matematika (XII)", guru: "Bpk. Firdaus Hakim, M.Pd", bobot: { tugas: 35, praktik: 25, ujian: 40 } },
    { id: "XII-M04", tingkat: "XII", jurusan: "Umum", nama: "Bahasa Inggris (XII)", guru: "Ibu Sabrina Putri, S.Pd", bobot: { tugas: 25, praktik: 45, ujian: 30 } },
    { id: "XII-M05", tingkat: "XII", jurusan: "Umum", nama: "Sejarah & Pancasila (XII)", guru: "Bpk. Darmawan Putra, S.Pd", bobot: { tugas: 35, praktik: 30, ujian: 35 } },
    { id: "XII-J01", tingkat: "XII", jurusan: "TJKT", nama: "Keamanan Jaringan & Cloud (XII)", guru: "Bpk. Yoga Pratama, S.Kom", bobot: { tugas: 25, praktik: 50, ujian: 25 } },
    { id: "XII-J02", tingkat: "XII", jurusan: "AKL", nama: "Akuntansi Lembaga & Perpajakan (XII)", guru: "Ibu Mira Damayanti, S.Ak", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "XII-J03", tingkat: "XII", jurusan: "TO", nama: "Diagnosa Kendaraan Ringan (XII)", guru: "Bpk. Rudianto Saputra, S.T", bobot: { tugas: 20, praktik: 55, ujian: 25 } },
    { id: "XII-J04", tingkat: "XII", jurusan: "OTKP", nama: "Manajemen Humas & Sarpras (XII)", guru: "Ibu Melisa Permata, S.E", bobot: { tugas: 30, praktik: 45, ujian: 25 } },
    { id: "XII-J05", tingkat: "XII", jurusan: "Tata Busana", nama: "Produksi Busana Industri (XII)", guru: "Ibu Karina Mahendra, S.Pd", bobot: { tugas: 25, praktik: 50, ujian: 25 } }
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
    { tanggal: "2026-12-18", guru: "Ibu Farida Handayani, S.Ak", item: "Kertas HVS A4 75gr", jenis: "Keluar", jumlah: 2, catatan: "Print lembar kerja AKL dari catatan kertas" },
    { tanggal: "2026-12-20", guru: "Bpk. Joko Purnomo, S.T", item: "Spidol Whiteboard Hitam", jenis: "Keluar", jumlah: 3, catatan: "Kebutuhan bengkel TO" },
    { tanggal: "2026-12-22", guru: "Tata Usaha", item: "Kertas HVS A4 75gr", jenis: "Masuk", jumlah: 10, catatan: "Restock bulanan ruang bank nilai" }
  ],

  tiketCs: [
    { id: "CS01", tanggal: "2026-12-21", nama: "Raka Pratama", kelas: "XI TJKT 1", jenis: "Buku Bank Nilai Hilang", keterangan: "Buku tabungan nilai tertinggal di ruang praktik, minta cetak ulang.", status: "Menunggu" },
    { id: "CS02", tanggal: "2026-12-22", nama: "Nadia Putri", kelas: "XII AKL 1", jenis: "Konfirmasi Tugas", keterangan: "Sudah setor jurnal penyesuaian ke Ibu Mira, mohon update status.", status: "Selesai" }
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

function buildUniqueStudentNames(totalCount, seed = 4034) {
  const rand = createSeededRandom(seed);
  const kataUnik = [
    "Abimanyu", "Adelia", "Afifah", "Akmal", "Alena", "Alfian", "Alisha", "Alvaro", "Amara", "Andhika",
    "Angga", "Anindya", "Aqila", "Ardian", "Arini", "Arkan", "Asri", "Athallah", "Aurelia", "Azka",
    "Bastian", "Belinda", "Bhisma", "Bianca", "Bintang", "Cahaya", "Cakra", "Clarissa", "Danendra", "Darrell",
    "Davina", "Dea", "Delia", "Devano", "Dhea", "Dian", "Dirga", "Diva", "Dzaky", "Edo",
    "Elena", "Elina", "Elvano", "Emilia", "Enzo", "Erlangga", "Esti", "Evan", "Fadhil", "Fahmi",
    "Fairuz", "Falisha", "Farel", "Fatimah", "Febrian", "Felicia", "Fikri", "Fiona", "Frans", "Gading",
    "Galih", "Gema", "Ghani", "Gibran", "Gita", "Guntur", "Habib", "Hafsah", "Haikal", "Halim",
    "Hanif", "Hanna", "Haris", "Hasna", "Helena", "Hendrik", "Hilda", "Hisyam", "Ida", "Ihsan",
    "Ikhsan", "Imam", "Indira", "Iqbal", "Irwan", "Isabella", "Ivan", "Ivana", "Jafar", "Januar",
    "Jason", "Jelita", "Jihan", "Jonathan", "Julian", "Kamila", "Kanaya", "Karina", "Keisha", "Kenzi",
    "Keyla", "Khalid", "Kian", "Kirana", "Klara", "Krisna", "Laila", "Laksmi", "Lanang", "Latifa",
    "Leo", "Lestari", "Liana", "Lintang", "Lionel", "Livia", "Luqman", "Maira", "Malik", "Marcell",
    "Marsha", "Maulida", "Meisya", "Melvin", "Mikayla", "Miko", "Mirza", "Mona", "Muhammad", "Mutiara",
    "Nabil", "Nadine", "Naomi", "Narendra", "Nasya", "Nathan", "Nayaka", "Neza", "Nia", "Nicholas",
    "Niken", "Nilam", "Nino", "Nisa", "Nova", "Novel", "Nugraha", "Octavia", "Oemar", "Oktavian",
    "Oliver", "Omar", "Ovi", "Pandu", "Paramita", "Pascal", "Patricia", "Pramudya", "Prima", "Priscilla",
    "Qori", "Queen", "Raden", "Rafiq", "Rahma", "Raihan", "Raisa", "Rakha", "Rania", "Rasya",
    "Ratih", "Rayhan", "Regita", "Reynaldi", "Rhea", "Rian", "Richard", "Rifa", "Rifqi", "Rindu",
    "Rio", "Riska", "Rivaldo", "Rizqi", "Robby", "Roza", "Ruben", "Sabrina", "Safira", "Sahara",
    "Salman", "Samuel", "Sandra", "Sania", "Sasa", "Satya", "Savira", "Sekar", "Selena", "Septian",
    "Shafira", "Shaka", "Shania", "Sherly", "Shinta", "Sigit", "Silvia", "Sinta", "Syahda", "Syifa",
    "Talia", "Tamara", "Tariq", "Tasya", "Taufan", "Teuku", "Thalia", "Theo", "Tiara", "Tio",
    "Titus", "Tristan", "Ulfa", "Umar", "Ummi", "Vania", "Vasco", "Vera", "Veronica", "Vicky",
    "Vina", "Vincent", "Vira", "Wahyu", "Wanda", "Widi", "Wildan", "William", "Wina", "Wisnu",
    "Yasmine", "Yohanes", "Yosua", "Yudha", "Yulia", "Yusuf", "Zahara", "Zaid", "Zain", "Zalfa",
    "Zaskia", "Zeva", "Zidan", "Zoya", "Zulfa"
  ];

  const pool = [...kataUnik];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const names = [];
  let cursor = 0;
  for (let i = 0; i < totalCount; i++) {
    const w1 = pool[cursor % pool.length];
    const w2 = pool[(cursor + 1) % pool.length];
    const w3 = pool[(cursor + 2) % pool.length];
    cursor += 3;

    if (cursor <= pool.length) {
      names.push(`${w1} ${w2} ${w3}`);
    } else {
      const cycle = Math.floor(cursor / pool.length);
      names.push(`${w1} ${w2} ${w3} ${cycle}`);
    }
  }
  return names;
}

function buildDummySiswa(rombelList, mapelList) {
  const rand = createSeededRandom(20261223);
  const totalSiswa = rombelList.reduce((sum, r) => sum + r.jumlah, 0);
  const uniqueNames = buildUniqueStudentNames(totalSiswa, 9012);

  // Urutan NIS per tingkatan: 26 (X), 25 (XI), 24 (XII), mulai dari TJKT s/d Tata Busana
  const seqByPrefix = { "26": 1, "25": 1, "24": 1 };
  const hasil = [];
  let nameIdx = 0;

  rombelList.forEach((r, rIdx) => {
    const mapelTingkat = mapelList.filter((m) => m.tingkat === r.tingkat);
    const umum = mapelTingkat.filter((m) => m.jurusan === "Umum");
    const jurusan = mapelTingkat.filter((m) => m.jurusan === r.jurusan);
    const paketMapel = [...jurusan, ...umum];

    const kelasSiswa = [];
    for (let i = 0; i < r.jumlah; i++) {
      const seq = seqByPrefix[r.nisPrefix]++;
      const nis = `${r.nisPrefix}${String(seq).padStart(4, "0")}`;
      const nama = uniqueNames[nameIdx++] || `Siswa ${nis}`;
      const gender = (nameIdx + i + rIdx) % 2 === 0 ? "P" : "L";

      const nilai = paketMapel.map((m, mIdx) => {
        const base = 66 + Math.floor(rand() * 29);
        const pertemuan = Array.from({ length: 6 }, (_, pIdx) => ({
          ke: pIdx + 1,
          materi: `${m.nama} — Topik Pertemuan ${pIdx + 1}`,
          adaTugas: (pIdx + mIdx) % 2 === 0,
          nilai: Math.max(58, Math.min(98, base + Math.floor(rand() * 11) - 5))
        }));
        return {
          mapelId: m.id,
          tugas: base,
          praktik: Math.min(100, base + 2),
          ujian: Math.max(55, base - 2),
          pertemuan,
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

DEFAULT_DATA.siswa = buildDummySiswa(DEFAULT_DATA.rombel, DEFAULT_DATA.mapel);
DEFAULT_DATA.jadwal = buildJadwalBelajar(DEFAULT_DATA.rombel, DEFAULT_DATA.mapel);
