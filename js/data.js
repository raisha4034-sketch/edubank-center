const STORAGE_KEY = 'edubank_smk_data_v1';
const THEME_KEY = 'edubank_theme_v1';
const SIDEBAR_KEY = 'edubank_sidebar_open_v1';
const DATA_JSON_URL = 'data/edubank-data.json';

function initThemeAndSidebar() {
  if (localStorage.getItem(THEME_KEY) === 'dark') {
    document.body.classList.add('dark-mode');
  }
  const savedOpen = localStorage.getItem(SIDEBAR_KEY);
  if (savedOpen === 'false') {
    document.body.classList.add('sidebar-closed');
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) btn.textContent = isDark ? '☀️ Mode Terang' : '🌙 Mode Gelap';
  if (typeof renderDashboard === 'function' && document.getElementById('stat-cs')) {
    renderDashboard();
  }
}

function toggleSidebar() {
  const isClosed = document.body.classList.toggle('sidebar-closed');
  localStorage.setItem(SIDEBAR_KEY, isClosed ? 'false' : 'true');
}

function hydrateSiswaNilai(data) {
  const mapelMap = new Map((data.mapel || []).map((m) => [m.id, m]));
  (data.siswa || []).forEach((s) => {
    (s.nilai || []).forEach((n) => {
      if (Array.isArray(n.pertemuan) && n.pertemuan.length > 0) return;
      const m = mapelMap.get(n.mapelId);
      const scores = Array.isArray(n.p) && n.p.length
        ? n.p
        : [n.tugas || 75, n.praktik || 75, n.ujian || 75, 75, 75, 75];
      n.pertemuan = Array.from({ length: 6 }, (_, i) => {
        const sil = m?.silabusPertemuan?.[i];
        return {
          ke: i + 1,
          materi: sil?.topik || `${m?.nama || 'Mapel'} — Topik Pertemuan ${i + 1}`,
          adaTugas: sil ? Boolean(sil.tugas) : i % 2 === 0,
          nilai: Number(scores[i] ?? 75)
        };
      });
    });
  });
  return data;
}

function loadData() {
  if (window.__EDUBANK_MEM_DATA__) {
    return hydrateSiswaNilai(structuredClone(window.__EDUBANK_MEM_DATA__));
  }
  const base = structuredClone(DEFAULT_DATA);
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const saved = JSON.parse(raw);
      Object.assign(base, saved);
    } catch (e) {
      console.warn('Override localStorage tidak valid, pakai DEFAULT_DATA.');
    }
  }
  if (!Array.isArray(base.jadwal) || base.jadwal.length === 0) {
    base.jadwal = typeof buildJadwalBelajar === 'function'
      ? buildJadwalBelajar(base.rombel, base.mapel)
      : [];
  }
  window.__EDUBANK_MEM_DATA__ = structuredClone(base);
  return hydrateSiswaNilai(base);
}

function saveData(data) {
  window.__EDUBANK_MEM_DATA__ = structuredClone(data);
  const liteOverride = {
    mapel: data.mapel,
    inventaris: data.inventaris,
    transaksiAtk: data.transaksiAtk,
    tiketCs: data.tiketCs,
    _source: data._source || 'session'
  };
  try {
    const json = JSON.stringify(liteOverride);
    if (json.length < 1_500_000) {
      localStorage.setItem(STORAGE_KEY, json);
    }
  } catch (err) {
    console.warn('Lewati simpan localStorage, data tetap aktif di memori:', err);
  }
}

async function loadDataCenterAsync() {
  if (window.__EDUBANK_MEM_DATA__) {
    return loadData();
  }
  try {
    const res = await fetch(DATA_JSON_URL, { cache: 'no-store' });
    if (res.ok) {
      const external = await res.json();
      const merged = Object.assign(
        structuredClone(DEFAULT_DATA),
        external,
        { _source: 'data/edubank-data.json' }
      );
      if (!Array.isArray(merged.jadwal) || merged.jadwal.length === 0) {
        merged.jadwal = typeof buildJadwalBelajar === 'function'
          ? buildJadwalBelajar(merged.rombel, merged.mapel)
          : [];
      }
      window.__EDUBANK_MEM_DATA__ = merged;
      return hydrateSiswaNilai(structuredClone(merged));
    }
  } catch (_) {
    // Fallback diam-diam ke DEFAULT_DATA / localStorage
  }
  return loadData();
}

function resetData() {
  const yakin = confirm('Yakin mau reset semua data ke awal? Input manual, transaksi ATK, dan tiket CS akan hilang.');
  if (!yakin) return;
  localStorage.removeItem(STORAGE_KEY);
  window.__EDUBANK_MEM_DATA__ = null;
  location.reload();
}

function hitungNilaiAkhir(nilaiObj, mapelObj) {
  if (!nilaiObj || !mapelObj) return 0;
  if (Array.isArray(nilaiObj.pertemuan) && nilaiObj.pertemuan.length > 0) {
    const total = nilaiObj.pertemuan.reduce((acc, p) => acc + Number(p.nilai || 0), 0);
    return Number((total / nilaiObj.pertemuan.length).toFixed(1));
  }
  if (Array.isArray(nilaiObj.p) && nilaiObj.p.length > 0) {
    const total = nilaiObj.p.reduce((acc, v) => acc + Number(v || 0), 0);
    return Number((total / nilaiObj.p.length).toFixed(1));
  }
  const b = mapelObj.bobot || { tugas: 30, praktik: 40, ujian: 30 };
  const totalBobot = b.tugas + b.praktik + b.ujian || 100;
  const skor =
    (Number(nilaiObj.tugas || 0) * b.tugas +
      Number(nilaiObj.praktik || 0) * b.praktik +
      Number(nilaiObj.ujian || 0) * b.ujian) /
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
  initThemeAndSidebar();
  const el = document.getElementById('sidebar-container');
  if (!el) return;

  const menus = [
    { href: 'index.html', label: 'Dashboard', icon: '📊', id: 'dashboard' },
    { href: 'bank-nilai.html', label: 'Bank Nilai Siswa', icon: '📘', id: 'bank-nilai' },
    { href: 'mapel-guru.html', label: 'Guru & Mapel', icon: '👩‍🏫', id: 'mapel-guru' },
    { href: 'jadwal.html', label: 'Jadwal Belajar', icon: '🗓️', id: 'jadwal' },
    { href: 'data-center.html', label: 'Data Center', icon: '🗄️', id: 'data-center' },
    { href: 'inventaris.html', label: 'Inventaris ATK', icon: '📦', id: 'inventaris' },
    { href: 'layanan-cs.html', label: 'Layanan CS', icon: '🎧', id: 'layanan-cs' }
  ];

  const isDark = document.body.classList.contains('dark-mode');
  el.innerHTML = `
    <button type="button" class="sidebar-toggle-btn no-print" onclick="toggleSidebar()" title="Buka / Tutup Menu">⋮</button>
    <aside class="sidebar">
      <div>
        <div class="brand">
          <div class="brand-icon">EB</div>
          <div class="brand-text">
            <h2>EduBank SMK</h2>
            <span>Ruang Nilai & ATK</span>
          </div>
        </div>
        <ul class="nav-links">
          ${menus.map((m) => `
            <li><a href="${m.href}" class="${m.id === activePage ? 'active' : ''}"><span>${m.icon}</span><span>${m.label}</span></a></li>
          `).join('')}
        </ul>
      </div>
      <button type="button" id="btn-theme-toggle" class="btn btn-outline theme-toggle" onclick="toggleTheme()">
        ${isDark ? '☀️ Mode Terang' : '🌙 Mode Gelap'}
      </button>
    </aside>
  `;
}

function setDonut(id, pct, colorHex, trackHex, label) {
  const el = document.getElementById(id);
  if (!el) return;
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  el.style.background = `conic-gradient(${colorHex} ${clamped}%, ${trackHex} ${clamped}% 100%)`;
  el.innerHTML = `<span>${label}</span>`;
}

function renderDashboard() {
  const data = loadData();
  const isDark = document.body.classList.contains('dark-mode');
  const trackHex = isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(148, 163, 184, 0.32)';

  const totalSiswa = (data.siswa || []).length;
  const totalAtk = (data.inventaris || []).length || 1;
  const stokMenipis = (data.inventaris || []).filter((i) => i.stok <= i.minimal).length;
  const totalTiket = (data.tiketCs || []).length || 1;
  const tiketAktif = (data.tiketCs || []).filter((t) => t.status !== 'Selesai').length;

  let totalSkor = 0;
  let jumlahNilai = 0;
  (data.siswa || []).forEach((s) => {
    (s.nilai || []).forEach((n) => {
      const m = (data.mapel || []).find((mp) => mp.id === n.mapelId);
      if (m) {
        totalSkor += hitungNilaiAkhir(n, m);
        jumlahNilai++;
      }
    });
  });
  const rataRata = jumlahNilai ? Number((totalSkor / jumlahNilai).toFixed(1)) : 0;

  document.getElementById('stat-cs').textContent = tiketAktif;
  document.getElementById('stat-stok').textContent = stokMenipis;
  document.getElementById('stat-rata').textContent = rataRata.toFixed(1);
  document.getElementById('stat-siswa').textContent = totalSiswa;

  const pctCs = (tiketAktif / totalTiket) * 100;
  const amanAtk = totalAtk - stokMenipis;
  const pctAtk = (amanAtk / totalAtk) * 100;

  setDonut('ring-cs', pctCs, '#F59E0B', trackHex, `${Math.round(pctCs)}%`);
  setDonut('ring-stok', pctAtk, stokMenipis > 0 ? '#F43F5E' : '#10B981', trackHex, `${amanAtk}/${totalAtk}`);
  setDonut('ring-rata', rataRata, '#10B981', trackHex, `${Math.round(rataRata)}%`);
  setDonut('ring-siswa', 100, '#6366F1', trackHex, `${(data.rombel || []).length} Kls`);

  const listCs = document.getElementById('dashboard-tiket-list');
  if (listCs) {
    listCs.innerHTML = (data.tiketCs || [])
      .slice(-4)
      .reverse()
      .map((t) => `
        <li class="mini-item">
          <div>
            <strong>${t.nama}</strong> <small style="color:var(--text-muted)">• ${t.kelas}</small><br>
            <small style="color:var(--text-muted)">${t.jenis}</small>
          </div>
          <span class="badge ${t.status === 'Selesai' ? 'badge-success' : 'badge-warning'}">${t.status}</span>
        </li>
      `)
      .join('');
  }

  const listStok = document.getElementById('dashboard-stok-list');
  if (listStok) {
    const sorted = [...(data.inventaris || [])]
      .sort((a, b) => a.stok - a.minimal - (b.stok - b.minimal))
      .slice(0, 5);
    listStok.innerHTML = sorted
      .map((item) => {
        const menipis = item.stok <= item.minimal;
        return `
          <li class="mini-item">
            <span><strong>${item.nama}</strong></span>
            <span class="badge ${menipis ? 'badge-danger' : 'badge-success'}">${item.stok} ${item.satuan}</span>
          </li>
        `;
      })
      .join('');
  }
}
