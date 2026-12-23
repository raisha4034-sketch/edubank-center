const DEFAULT_DATA = {
  // 18 Rombel sesuai jurusan & jumlah siswa (range 30-35)
  rombel: [
    { kelas: "X TJKT 1", jurusan: "TJKT", jumlah: 34 },
    { kelas: "X TJKT 2", jurusan: "TJKT", jumlah: 32 },
    { kelas: "XI TJKT 1", jurusan: "TJKT", jumlah: 33 },
    { kelas: "XI TJKT 2", jurusan: "TJKT", jumlah: 31 },
    { kelas: "XII TJKT 1", jurusan: "TJKT", jumlah: 30 },

    { kelas: "XI AKL 1", jurusan: "AKL", jumlah: 33 },
    { kelas: "XII AKL 1", jurusan: "AKL", jumlah: 32 },

    { kelas: "XI MPLB 1", jurusan: "OTKP", jumlah: 34 },
    { kelas: "XII MPLB 1", jurusan: "OTKP", jumlah: 31 },

    { kelas: "X TO 1", jurusan: "TO", jumlah: 35 },
    { kelas: "X TO 2", jurusan: "TO", jumlah: 33 },
    { kelas: "XI TO 1", jurusan: "TO", jumlah: 32 },
    { kelas: "XII TO 1", jurusan: "TO", jumlah: 30 },

    { kelas: "X DPB 1", jurusan: "Tata Busana", jumlah: 34 },
    { kelas: "XI DPB 1", jurusan: "Tata Busana", jumlah: 32 },
    { kelas: "XII DPB 1", jurusan: "Tata Busana", jumlah: 31 },

    { kelas: "XI TE 1", jurusan: "Teknik Elektronika", jumlah: 33 },
    { kelas: "XII TE 1", jurusan: "Teknik Elektronika", jumlah: 31 }
  ],

  // Mapel Umum & Kejuruan (kurikulum SMK / Kemendikbud) + Rencana 2 Semester
  mapel: [
    {
      id: "U01",
      nama: "Pendidikan Agama Islam dan Budi Pekerti",
      jurusan: "Umum",
      guru: "Bpk. H. Ahmad Fauzi, S.Pd.I",
      bobot: { tugas: 30, praktik: 35, ujian: 35 },
      semester: {
        semester1: [
          { minggu: "P1-P3", topik: "Q.S. Al-Maidah/Al-Anfal & moderasi beragama", bobotPoin: 15 },
          { minggu: "P4-P6", topik: "Hakikat takwa, akhlak karimah, dan adab digital", bobotPoin: 15 },
          { minggu: "P7-P9", topik: "Fiqih muamalah, zakat, dan wakaf produktif", bobotPoin: 20 }
        ],
        semester2: [
          { minggu: "P10-P12", topik: "Sejarah peradaban Islam & kontribusi sains", bobotPoin: 15 },
          { minggu: "P13-P15", topik: "Keluarga sakinah, mawaddah, dan tanggung jawab sosial", bobotPoin: 15 },
          { minggu: "P16-P18", topik: "Refleksi proyek profil pelajar & evaluasi akhir", bobotPoin: 20 }
        ]
      }
    },
    {
      id: "U02",
      nama: "Pendidikan Pancasila",
      jurusan: "Umum",
      guru: "Ibu Dra. Ratna Kusuma",
      bobot: { tugas: 35, praktik: 30, ujian: 35 },
      semester: {
        semester1: [
          { minggu: "P1-P4", topik: "Ideologi Pancasila dalam konteks globalisasi", bobotPoin: 25 },
          { minggu: "P5-P8", topik: "Konstitusi, hak & kewajiban warga negara", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P9-P13", topik: "Harmoni keberagaman & demokrasi digital", bobotPoin: 25 },
          { minggu: "P14-P18", topik: "Studi kasus kebangsaan & presentasi akhir", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "U03",
      nama: "Bahasa Indonesia",
      jurusan: "Umum",
      guru: "Ibu Mega Wulandari, S.Pd",
      bobot: { tugas: 30, praktik: 40, ujian: 30 },
      semester: {
        semester1: [
          { minggu: "P1-P5", topik: "Teks argumentasi, laporan observasi, & fakta data", bobotPoin: 25 },
          { minggu: "P6-P9", topik: "Karya tulis ilmiah & penyuntingan EYD V", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Negosiasi, surat resmi, & proposal kegiatan", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Presentasi publik & portofolio literasi", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "U04",
      nama: "Bahasa Inggris",
      jurusan: "Umum",
      guru: "Bpk. Daniel Pratama, S.Pd",
      bobot: { tugas: 25, praktik: 45, ujian: 30 },
      semester: {
        semester1: [
          { minggu: "P1-P5", topik: "Analytical exposition & workplace communication", bobotPoin: 25 },
          { minggu: "P6-P9", topik: "Procedure texts, SOP manuals, & technical terms", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Discussion texts, interviews, & email profesional", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Pitching proyek & simulasi presentasi", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "U05",
      nama: "Matematika",
      jurusan: "Umum",
      guru: "Bpk. Rudi Hartono, M.Pd",
      bobot: { tugas: 35, praktik: 25, ujian: 40 },
      semester: {
        semester1: [
          { minggu: "P1-P5", topik: "Barisan, deret, & pemodelan bunga/keuangan", bobotPoin: 25 },
          { minggu: "P6-P9", topik: "Matriks, transformasi, & sistem persamaan", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Statistika deskriptif, kuartil, & regresi", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Peluang kejadian & analisis data kejuruan", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "U06",
      nama: "Sejarah",
      jurusan: "Umum",
      guru: "Ibu Yanti Suryani, S.Pd",
      bobot: { tugas: 35, praktik: 30, ujian: 35 },
      semester: {
        semester1: [
          { minggu: "P1-P5", topik: "Kolonialisme, pergerakan nasional, & identitas", bobotPoin: 25 },
          { minggu: "P6-P9", topik: "Proklamasi, dinamika demokrasi, & Orde Baru", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Reformasi & transformasi sosial-ekonomi", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Historiografi lokal & pameran mini sejarah", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K01",
      nama: "Administrasi Sistem Jaringan & Infrastruktur (TJKT)",
      jurusan: "TJKT",
      guru: "Bpk. Hendra Wijaya, S.Kom",
      bobot: { tugas: 25, praktik: 50, ujian: 25 },
      semester: {
        semester1: [
          { minggu: "P1-P4", topik: "Topologi VLAN, routing statis/dinamis, & firewall", bobotPoin: 25 },
          { minggu: "P5-P9", topik: "Instalasi Linux Server, DHCP, DNS, & SSH hardening", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Web server, reverse proxy, monitoring, & backup", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Troubleshooting jaringan skala lab & uji kompetensi", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K02",
      nama: "Praktikum Akuntansi Perusahaan Jasa, Dagang & Manufaktur (AKL)",
      jurusan: "AKL",
      guru: "Ibu Dra. Endang Sulastri",
      bobot: { tugas: 30, praktik: 45, ujian: 25 },
      semester: {
        semester1: [
          { minggu: "P1-P5", topik: "Jurnal khusus, buku besar pembantu, & kartu stok", bobotPoin: 25 },
          { minggu: "P6-P9", topik: "Jurnal penyesuaian, neraca lajur, & rekonsiliasi", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Laporan laba rugi, neraca, arus kas, & harga pokok", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Audit dasar dokumen & siklus akuntansi komputer", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K03",
      nama: "Manajemen Perkantoran & Layanan Bisnis (OTKP)",
      jurusan: "OTKP",
      guru: "Ibu Kartika Sari, S.E",
      bobot: { tugas: 30, praktik: 45, ujian: 25 },
      semester: {
        semester1: [
          { minggu: "P1-P5", topik: "Korespondensi bisnis, kearsipan digital, & SOP", bobotPoin: 25 },
          { minggu: "P6-P9", topik: "Pengelolaan rapat, agenda pimpinan, & perjalanan dinas", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Administrasi humas, keprotokolan, & layanan prima", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Simulasi kantor modern & laporan evaluasi", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K04",
      nama: "Pemeliharaan Sasis & Pemindah Tenaga Kendaraan Ringan (TO)",
      jurusan: "TO",
      guru: "Bpk. Agus Santoso, S.T",
      bobot: { tugas: 20, praktik: 55, ujian: 25 },
      semester: {
        semester1: [
          { minggu: "P1-P5", topik: "Keselamatan kerja (K3), kopling, & transmisi manual", bobotPoin: 25 },
          { minggu: "P6-P9", topik: "Sistem rem ABS/cakram, suspensi, & wheel alignment", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Sistem kemudi EPS, diferensial, & diagnosa scanner", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Overhaul ringan & pengujian laik jalan", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K05",
      nama: "Desain & Produksi Busana (Tata Busana)",
      jurusan: "Tata Busana",
      guru: "Ibu Nurhayati, S.Pd",
      bobot: { tugas: 25, praktik: 50, ujian: 25 },
      semester: {
        semester1: [
          { minggu: "P1-P5", topik: "Pengukuran badan, pecah pola konstruksi, & tekstil", bobotPoin: 25 },
          { minggu: "P6-P9", topik: "Teknik potong, kampuh, & pengoperasian mesin jahit", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Finishing busana kerja, kancing/resleting, & fitting", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Costing produksi, lookbook, & pameran busana", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K06",
      nama: "Sistem Kontrol & Mikrokontroler Elektronika (Teknik Elektronika)",
      jurusan: "Teknik Elektronika",
      guru: "Bpk. Bambang Setiawan, S.T",
      bobot: { tugas: 25, praktik: 50, ujian: 25 },
      semester: {
        semester1: [
          { minggu: "P1-P5", topik: "Rangkaian analog, op-amp, sensor, & power supply", bobotPoin: 25 },
          { minggu: "P6-P9", topik: "Pemrograman mikrokontroler, PWM, & komunikasi serial", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "PCB layout, soldering SMD, & kontrol aktuator", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Kalibrasi alat ukur & prototipe sistem kendali", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K07",
      nama: "Teknologi Layanan Jaringan & Keamanan Siber (TJKT)",
      jurusan: "TJKT",
      guru: "Ibu Citra Maharani, S.Kom",
      bobot: { tugas: 25, praktik: 50, ujian: 25 },
      semester: {
        semester1: [
          { minggu: "P1-P4", topik: "VoIP, SIP server, & manajemen bandwidth", bobotPoin: 25 },
          { minggu: "P5-P9", topik: "IDS/IPS, VPN site-to-site, & hardening", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Audit log, simulasi insiden, & cloud dasar", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Dokumentasi keamanan & uji praktik", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K08",
      nama: "Akuntansi Keuangan & Perpajakan (AKL)",
      jurusan: "AKL",
      guru: "Bpk. Hermawan Saputra, S.Ak",
      bobot: { tugas: 35, praktik: 35, ujian: 30 },
      semester: {
        semester1: [
          { minggu: "P1-P4", topik: "Ketentuan umum perpajakan & NPWP", bobotPoin: 25 },
          { minggu: "P5-P9", topik: "PPh Pasal 21, 22, 23, & kertas kerja", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "PPN, faktur pajak, & e-SPT simulasi", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Rekonsiliasi fiskal & studi kasus", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K09",
      nama: "Pemeliharaan Mesin Kendaraan Ringan (TO)",
      jurusan: "TO",
      guru: "Bpk. Dedi Kurniawan, S.T",
      bobot: { tugas: 20, praktik: 55, ujian: 25 },
      semester: {
        semester1: [
          { minggu: "P1-P4", topik: "Siklus motor bakar, valve clearance, & kompresi", bobotPoin: 25 },
          { minggu: "P5-P9", topik: "Sistem pelumasan, pendinginan, & EFI dasar", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Sensor emisi, bahan bakar, & analisa gas buang", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Tune-up berkala & evaluasi bengkel", bobotPoin: 25 }
        ]
      }
    },
    {
      id: "K10",
      nama: "Rangkaian Elektronika & Perawatan Audio-Video (Teknik Elektronika)",
      jurusan: "Teknik Elektronika",
      guru: "Ibu Rina Anggraini, S.Pd",
      bobot: { tugas: 25, praktik: 50, ujian: 25 },
      semester: {
        semester1: [
          { minggu: "P1-P4", topik: "Penguat sinyal, filter aktif, & osiloskop", bobotPoin: 25 },
          { minggu: "P5-P9", topik: "Rangkaian digital, ADC/DAC, & catu daya", bobotPoin: 25 }
        ],
        semester2: [
          { minggu: "P10-P14", topik: "Diagnosa kerusakan modul & penggantian komponen", bobotPoin: 25 },
          { minggu: "P15-P18", topik: "Laporan pengujian & presentasi alat", bobotPoin: 25 }
        ]
      }
    }
  ],

  // Data awal inventaris ATK & ruang layanan guru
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
    { tanggal: "2026-12-18", guru: "Ibu Dra. Endang Sulastri", item: "Kertas HVS A4 75gr", jenis: "Keluar", jumlah: 2, catatan: "Print lembar kerja AKL dari catatan kertas" },
    { tanggal: "2026-12-20", guru: "Bpk. Agus Santoso, S.T", item: "Spidol Whiteboard Hitam", jenis: "Keluar", jumlah: 3, catatan: "Kebutuhan bengkel TO" },
    { tanggal: "2026-12-22", guru: "Tata Usaha", item: "Kertas HVS A4 75gr", jenis: "Masuk", jumlah: 10, catatan: "Restock bulanan ruang bank nilai" }
  ],

  tiketCs: [
    { id: "CS01", tanggal: "2026-12-21", nama: "Raka Pratama", kelas: "XI TJKT 1", jenis: "Buku Bank Nilai Hilang", keterangan: "Buku tabungan nilai tertinggal di ruang praktik, minta cetak ulang.", status: "Menunggu" },
    { id: "CS02", tanggal: "2026-12-22", nama: "Nadia Putri", kelas: "XII AKL 1", jenis: "Konfirmasi Tugas", keterangan: "Sudah setor jurnal penyesuaian ke Ibu Endang, mohon update status.", status: "Selesai" }
  ],

  // Terisi otomatis oleh buildDummySiswa() saat pertama kali dibuat
  siswa: []
};

function buildDummySiswa(rombelList, mapelList) {
  const depan = [
    "Aditya", "Nabila", "Rizky", "Salsabila", "Fajar", "Aulia", "Ilham", "Zahra",
    "Bagas", "Melati", "Reza", "Anisa", "Gilang", "Tasya", "Daffa", "Salma",
    "Yoga", "Intan", "Kevin", "Rina", "Farhan", "Maya", "Hafiz", "Dina"
  ];
  const belakang = [
    "Saputra", "Rahmawati", "Hidayat", "Permata", "Kurniawan", "Lestari", "Maulana",
    "Putri", "Wijaya", "Sari", "Nugroho", "Fadilah", "Ramadhan", "Anggraini", "Putra"
  ];

  const hasil = [];
  let counter = 1;

  rombelList.forEach((r, rIdx) => {
    const mapelJurusan = mapelList.filter((m) => m.jurusan === r.jurusan);
    const mapelUmum = mapelList.filter((m) => m.jurusan === "Umum").slice(0, 2);
    const mapelSiswa = [...mapelJurusan, ...mapelUmum];

    for (let i = 0; i < r.jumlah; i++) {
      const nama = `${depan[(counter + rIdx * 3) % depan.length]} ${belakang[(counter * 2 + i) % belakang.length]}`;
      const nis = `26${String(counter).padStart(5, "0")}`;

      const nilai = mapelSiswa.map((m, mIdx) => {
        const base = 72 + ((counter + i * 3 + mIdx * 5) % 24);
        const tugas = Math.min(100, base);
        const praktik = Math.min(100, base + (i % 2 === 0 ? 3 : -2));
        const ujian = Math.min(100, Math.max(60, base - 2));
        return {
          mapelId: m.id,
          tugas,
          praktik,
          ujian,
          catatan: praktik >= 85 ? "Konsisten di praktik" : "Perlu latihan tambahan"
        };
      });

      hasil.push({
        nis,
        nama,
        kelas: r.kelas,
        jurusan: r.jurusan,
        nilai
      });
      counter++;
    }
  });

  return hasil;
}

DEFAULT_DATA.siswa = buildDummySiswa(DEFAULT_DATA.rombel, DEFAULT_DATA.mapel);
