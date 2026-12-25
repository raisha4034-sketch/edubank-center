const THEME_KEY = 'edubank_theme_v1';
const SIDEBAR_KEY = 'edubank_sidebar_open_v1';
const IDB_NAME = 'EduBankDB_v1';
const IDB_STORE = 'state';
const IDB_KEY = 'main_data';

function openEduBankDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet() {
  try {
    const db = await openEduBankDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(IDB_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('IndexedDB read gagal, pakai memori:', err);
    return null;
  }
}

async function idbSet(value) {
  try {
    const db = await openEduBankDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      const req = store.put(value, IDB_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    return true;
  } catch (err) {
    console.warn('IndexedDB write gagal:', err);
    return false;
  }
}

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

function buildDefaultNilaiForSiswa(tingkat, jurusan, mapelList) {
  const paket = (mapelList || []).filter(
    (m) => m.tingkat === tingkat && (m.jurusan === jurusan || m.jurusan === 'Umum')
  );
  return paket.map((m) => ({
    mapelId: m.id,
    tugas: 0,
    praktik: 0,
    ujian: 0,
    p: [0, 0, 0, 0, 0, 0],
    pertemuan: Array.from({ length: 6 }, (_, i) => {
      const sil = m.silabusPertemuan?.[i];
      return {
        ke: i + 1,
        materi: sil?.topik || `${m.nama} — Topik Pertemuan ${i + 1}`,
        adaTugas: sil ? Boolean(sil.tugas) : i % 2 === 0,
        nilai: 0
      };
    }),
    catatan: 'Belum dinilai'
  }));
}

function hydrateData(data) {
  const base = data || structuredClone(DEFAULT_DATA);
  if (!Array.isArray(base.mapel) || base.mapel.length === 0) {
    base.mapel = structuredClone(DEFAULT_DATA.mapel);
  }
  if (typeof ensureMapelSilabus === 'function') {
    ensureMapelSilabus(base.mapel);
  }
  const mapelMap = new Map(base.mapel.map((m) => [m.id, m]));

  if (!Array.isArray(base.siswa)) {
    base.siswa = [];
  }

  base.siswa.forEach((s) => {
    if (!Array.isArray(s.nilai) || s.nilai.length === 0) {
      s.nilai = buildDefaultNilaiForSiswa(s.tingkat || 'X', s.jurusan || 'TKJ', base.mapel);
    } else {
      s.nilai.forEach((n) => {
        if (Array.isArray(n.pertemuan) && n.pertemuan.length >= 6) return;
        const m = mapelMap.get(n.mapelId);
        const scores = Array.isArray(n.p) && n.p.length ? n.p : [0, 0, 0, 0, 0, 0];
        n.pertemuan = Array.from({ length: 6 }, (_, i) => {
          const sil = m?.silabusPertemuan?.[i];
          return {
            ke: i + 1,
            materi: sil?.topik || `${m?.nama || 'Mapel'} — Topik Pertemuan ${i + 1}`,
            adaTugas: sil ? Boolean(sil.tugas) : i % 2 === 0,
            nilai: Number(scores[i] ?? 0)
          };
        });
      });
    }
  });

  if (!Array.isArray(base.jadwal) || base.jadwal.length === 0) {
    base.jadwal = typeof buildJadwalBelajarFromSiswa === 'function'
      ? buildJadwalBelajarFromSiswa(base.siswa, base.mapel)
      : [];
  }

  return base;
}

function loadData() {
  if (window.__EDUBANK_MEM_DATA__) {
    return hydrateData(structuredClone(window.__EDUBANK_MEM_DATA__));
  }
  const fresh = hydrateData(structuredClone(DEFAULT_DATA));
  window.__EDUBANK_MEM_DATA__ = structuredClone(fresh);
  return fresh;
}

async function loadDataCenterAsync() {
  if (window.__EDUBANK_MEM_DATA__) {
    return loadData();
  }
  const saved = await idbGet();
  if (saved) {
    const hydrated = hydrateData(saved);
    window.__EDUBANK_MEM_DATA__ = structuredClone(hydrated);
    return hydrated;
  }
  const fresh = hydrateData(structuredClone(DEFAULT_DATA));
  window.__EDUBANK_MEM_DATA__ = structuredClone(fresh);
  await idbSet(fresh);
  return fresh;
}

function saveData(data) {
  const hydrated = hydrateData(structuredClone(data));
  window.__EDUBANK_MEM_DATA__ = structuredClone(hydrated);
  idbSet(hydrated);
}

async function saveDataAsync(data) {
  const hydrated = hydrateData(structuredClone(data));
  window.__EDUBANK_MEM_DATA__ = structuredClone(hydrated);
  return await idbSet(hydrated);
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
  return 0;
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
    { href: 'data-center.html', label: 'Data Center', icon: '🗄️', id: 'data-center' },
    { href: 'bank-nilai.html', label: 'Bank Nilai Siswa', icon: '📘', id: 'bank-nilai' },
    { href: 'mapel-guru.html', label: 'Guru & Mapel', icon: '👩‍🏫', id: 'mapel-guru' },
    { href: 'jadwal.html', label: 'Jadwal Belajar', icon: '🗓️', id: 'jadwal' },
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

async function renderDashboard() {
  const data = await loadDataCenterAsync();
  const isDark = document.body.classList.contains('dark-mode');
  const trackHex = isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(148, 163, 184, 0.32)';

  const totalSiswa = (data.siswa || []).length;
  const totalKelas = new Set((data.siswa || []).map((s) => s.kelas).filter(Boolean)).size;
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

  if (document.getElementById('stat-cs')) document.getElementById('stat-cs').textContent = tiketAktif;
  if (document.getElementById('stat-stok')) document.getElementById('stat-stok').textContent = stokMenipis;
  if (document.getElementById('stat-rata')) document.getElementById('stat-rata').textContent = rataRata.toFixed(1);
  if (document.getElementById('stat-siswa')) document.getElementById('stat-siswa').textContent = totalSiswa;

  const pctCs = (tiketAktif / totalTiket) * 100;
  const amanAtk = totalAtk - stokMenipis;
  const pctAtk = (amanAtk / totalAtk) * 100;

  setDonut('ring-cs', pctCs, '#F59E0B', trackHex, `${Math.round(pctCs)}%`);
  setDonut('ring-stok', pctAtk, stokMenipis > 0 ? '#F43F5E' : '#10B981', trackHex, `${amanAtk}/${totalAtk}`);
  setDonut('ring-rata', rataRata, '#10B981', trackHex, `${Math.round(rataRata)}%`);
  setDonut('ring-siswa', 100, '#6366F1', trackHex, `${totalKelas} Kls`);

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
