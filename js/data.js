const DEFAULT_DATA = {
  mapel: [
    {
      id: "M01",
      nama: "Administrasi Sistem Jaringan",
      jurusan: "TJKT",
      guru: "Bpk. Hendra Gunawan, S.Kom",
      bobot: { tugas: 30, praktik: 40, ujian: 30 },
      materi: "Konfigurasi Debian, DHCP Server, DNS, Web Server"
    },
    {
      id: "M02",
      nama: "Pemrograman Web & Perangkat Bergerak",
      jurusan: "RPL",
      guru: "Ibu Siti Rahmawati, S.Pd",
      bobot: { tugas: 25, praktik: 50, ujian: 25 },
      materi: "HTML5, CSS3, JavaScript Dasar, Database MySQL"
    },
    {
      id: "M03",
      nama: "Praktikum Akuntansi Lembaga",
      jurusan: "AKL",
      guru: "Bpk. Drs. Wahyu Hidayat",
      bobot: { tugas: 30, praktik: 40, ujian: 30 },
      materi: "Jurnal Umum, Buku Besar, Neraca Saldo, Laporan Keuangan"
    },
    {
      id: "M04",
      nama: "Matematika Terapan",
      jurusan: "Umum",
      guru: "Ibu Dewi Lestari, M.Pd",
      bobot: { tugas: 35, praktik: 25, ujian: 40 },
      materi: "Matriks, Vektor, Statistika, Peluang"
    }
  ],
  siswa: [
    {
      nis: "2625001",
      nama: "Alya Putri Ramadhani",
      kelas: "XI TJKT 1",
      jurusan: "TJKT",
      nilai: [
        { mapelId: "M01", tugas: 88, praktik: 92, ujian: 85, catatan: "Mantap di praktik Debian" },
        { mapelId: "M04", tugas: 80, praktik: 78, ujian: 75, catatan: "Perlu latihan soal matriks" }
      ]
    },
    {
      nis: "2625002",
      nama: "Bima Sakti Pratama",
      kelas: "XI TJKT 1",
      jurusan: "TJKT",
      nilai: [
        { mapelId: "M01", tugas: 75, praktik: 84, ujian: 70, catatan: "Tingkatkan nilai teori" }
      ]
    },
    {
      nis: "2625003",
      nama: "Citra Kirana",
      kelas: "XI RPL 2",
      jurusan: "RPL",
      nilai: [
        { mapelId: "M02", tugas: 90, praktik: 95, ujian: 88, catatan: "Tampilan UI sangat rapi" }
      ]
    },
    {
      nis: "2625004",
      nama: "Dimas Arya Saputra",
      kelas: "XI RPL 2",
      jurusan: "RPL",
      nilai: [
        { mapelId: "M02", tugas: 70, praktik: 78, ujian: 72, catatan: "Kejar tugas JavaScript" }
      ]
    },
    {
      nis: "2625005",
      nama: "Eka Nuraini",
      kelas: "XI AKL 1",
      jurusan: "AKL",
      nilai: [
        { mapelId: "M03", tugas: 92, praktik: 90, ujian: 89, catatan: "Teliti dalam neraca saldo" }
      ]
    }
  ],
  inventaris: [
    { id: "ATK01", nama: "Spidol Whiteboard Hitam", stok: 18, satuan: "pcs", minimal: 5 },
    { id: "ATK02", nama: "Spidol Whiteboard Biru", stok: 4, satuan: "pcs", minimal: 5 },
    { id: "ATK03", nama: "Penghapus Whiteboard", stok: 8, satuan: "pcs", minimal: 3 },
    { id: "ATK04", nama: "Kertas HVS A4 (70gr)", stok: 3, satuan: "rim", minimal: 2 },
    { id: "ATK05", nama: "Tinta Printer Hitam", stok: 2, satuan: "botol", minimal: 2 }
  ],
  transaksiAtk: [
    { tanggal: "2026-12-21", guru: "Bpk. Drs. Wahyu Hidayat", item: "Print Soal Evaluasi (40 lembar)", jenis: "Keluar", jumlah: 1, catatan: "Titipan catatan kertas" },
    { tanggal: "2026-12-22", guru: "Ibu Siti Rahmawati, S.Pd", item: "Spidol Whiteboard Hitam", jenis: "Keluar", jumlah: 2, catatan: "Untuk Lab RPL" },
    { tanggal: "2026-12-22", guru: "Tata Usaha (Restock)", item: "Kertas HVS A4 (70gr)", jenis: "Masuk", jumlah: 2, catatan: "Pengadaan mingguan" }
  ],
  tiketCs: [
    { id: "CS01", tanggal: "2026-12-22", nama: "Bima Sakti Pratama", kelas: "XI TJKT 1", jenis: "Buku Bank Nilai Hilang", keterangan: "Buku tabungan nilai tertinggal di lab, mohon dicetak ulang.", status: "Menunggu" },
    { id: "CS02", tanggal: "2026-12-23", nama: "Dimas Arya Saputra", kelas: "XI RPL 2", jenis: "Konfirmasi Tugas", keterangan: "Mau mengumpulkan tugas susulan Web ke Ibu Siti.", status: "Selesai" }
  ]
};
