const STORAGE_KEY = 'edubank_smk_data_v1';

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    saveData(DEFAULT_DATA);
    return structuredClone(DEFAULT_DATA);
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    saveData(DEFAULT_DATA);
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetData() {
  localStorage.removeItem(STORAGE_KEY);
  saveData(DEFAULT_DATA);
  location.reload();
}

function hitungNilaiAkhir(nilaiObj, mapelObj) {
  if (!nilaiObj || !mapelObj) return 0;
  const b = mapelObj.bobot;
  const totalBobot = b.tugas + b.praktik + b.ujian || 100;
  const skor =
    (Number(nilaiObj.tugas) * b.tugas +
      Number(nilaiObj.praktik) * b.praktik +
      Number(nilaiObj.ujian) * b.ujian) /
    totalBobot;
  return Number(skor.toFixed(1));
}

function getPredikat(skor) {
  if (skor >= 90) return { label: 'Sangat Baik', cls: 'badge-success' };
  if (skor >= 75) return { label: 'Tuntas', cls: 'badge-primary' };
  if (skor >= 65) return { label: 'Evaluasi', cls: 'badge-warning' };
  return { label: 'Perlu Bantuan', cls: 'badge-danger' };
}

function renderSidebar(activePage) {
  const el = document.getElementById('sidebar-container');
  if (!el) return;

  const menus = [
    { href: 'index.html', label: 'Dashboard', icon: '📊', id: 'dashboard' },
    { href: 'bank-nilai.html', label: 'Bank Nilai Siswa', icon: '📘', id: 'bank-nilai' },
    { href: 'mapel-guru.html', label: 'Guru & Mapel', icon: '👩‍🏫', id: 'mapel-guru' },
    { href: 'inventaris.html', label: 'Inventaris ATK', icon: '📦', id: 'inventaris' },
    { href: 'layanan-cs.html', label: 'Layanan CS', icon: '🎧', id: 'layanan-cs' }
  ];

  el.innerHTML = `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-icon">EB</div>
        <div class="brand-text">
          <h2>EduBank SMK</h2>
          <span>Ruang Nilai & ATK</span>
        </div>
      </div>
      <ul class="nav-links">
        ${menus
          .map(
            (m) => `
          <li>
            <a href="${m.href}" class="${m.id === activePage ? 'active' : ''}">
              <span>${m.icon}</span>
              <span>${m.label}</span>
            </a>
          </li>
        `
          )
          .join('')}
      </ul>
    </aside>
  `;
}

function renderDashboard() {
  const data = loadData();
  const totalSiswa = data.siswa.length;
  const stokMenipis = data.inventaris.filter((i) => i.stok <= i.minimal).length;
  const tiketAktif = data.tiketCs.filter((t) => t.status !== 'Selesai').length;

  let totalSkor = 0;
  let jumlahNilai = 0;
  data.siswa.forEach((s) => {
    s.nilai.forEach((n) => {
      const m = data.mapel.find((mp) => mp.id === n.mapelId);
      if (m) {
        totalSkor += hitungNilaiAkhir(n, m);
        jumlahNilai++;
      }
    });
  });
  const rataRata = jumlahNilai ? (totalSkor / jumlahNilai).toFixed(1) : '0.0';

  document.getElementById('stat-siswa').textContent = totalSiswa;
  document.getElementById('stat-rata').textContent = rataRata;
  document.getElementById('stat-stok').textContent = stokMenipis;
  document.getElementById('stat-cs').textContent = tiketAktif;

  const tbodyTiket = document.getElementById('dashboard-tiket-body');
  if (tbodyTiket) {
    tbodyTiket.innerHTML = data.tiketCs
      .slice(-5)
      .reverse()
      .map(
        (t) => `
      <tr>
        <td>${t.tanggal}</td>
        <td><strong>${t.nama}</strong><br><small style="color:var(--text-muted)">${t.kelas}</small></td>
        <td>${t.jenis}</td>
        <td><span class="badge ${t.status === 'Selesai' ? 'badge-success' : 'badge-warning'}">${t.status}</span></td>
      </tr>
    `
      )
      .join('');
  }

  const tbodyStok = document.getElementById('dashboard-stok-body');
  if (tbodyStok) {
    tbodyStok.innerHTML = data.inventaris
      .map((item) => {
        const menipis = item.stok <= item.minimal;
        return `
        <tr>
          <td>${item.nama}</td>
          <td><strong>${item.stok}</strong> ${item.satuan}</td>
          <td><span class="badge ${menipis ? 'badge-danger' : 'badge-success'}">${menipis ? 'Perlu Restock' : 'Aman'}</span></td>
        </tr>
      `;
      })
      .join('');
  }
}
