// ==================== 0. NOTIFIKASI TOAST & SALIN TEKS ====================

let toastTimer = null;

// Menampilkan notifikasi toast singkat di bagian bawah layar
function tampilkanToast(pesan, tipe) {
  const toastEl = document.getElementById('toastNotif');
  if (!toastEl) return;

  const ikon = tipe === 'peringatan'
    ? '<i class="fa-solid fa-triangle-exclamation"></i>'
    : '<i class="fa-solid fa-circle-check"></i>';

  toastEl.className = 'toast-notif show' + (tipe === 'peringatan' ? ' peringatan' : '');
  toastEl.innerHTML = `${ikon} <span>${pesan}</span>`;

  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(function () {
    toastEl.classList.remove('show');
  }, 3000);
}

// Menyalin teks bacaan doa ke clipboard
function salinTeksDoa(doa) {
  const teks = `${doa.title}\n\n${doa.arabic}\n\n${doa.latin}\n\nArti: ${doa.meaning}\n(${doa.source})`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(teks)
      .then(function () {
        tampilkanToast('Bacaan doa berhasil disalin', 'sukses');
      })
      .catch(function () {
        salinCadangan(teks);
      });
  } else {
    salinCadangan(teks);
  }
}

// Cara cadangan menyalin teks jika clipboard API tidak tersedia
function salinCadangan(teks) {
  const textarea = document.createElement('textarea');
  textarea.value = teks;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
  tampilkanToast('Bacaan doa berhasil disalin', 'sukses');
}

// Cari objek doa berdasarkan ID
function cariDoaById(idDoa) {
  if (typeof doaData === 'undefined') return null;
  for (let i = 0; i < doaData.length; i++) {
    if (doaData[i].id === idDoa) {
      return doaData[i];
    }
  }
  return null;
}

// Salin doa langsung dari tombol di halaman
function salinDoaById(idDoa) {
  const doa = cariDoaById(idDoa);
  if (doa) {
    salinTeksDoa(doa);
  }
}


// ==================== 1. JADWAL SHOLAT & COUNTDOWN (API EQURAN.ID) ====================

// Data cadangan jika API tidak terhubung / offline
const FALLBACK_PRAYER_TIMES = {
  subuh: "04:12",
  dzuhur: "11:42",
  ashar: "15:02",
  maghrib: "17:54",
  isya: "19:07"
};

const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

// Wilayah tersimpan (default: DKI Jakarta & Jakarta Pusat)
let selectedProvinsi = localStorage.getItem('selectedProvinsi') || 'DKI Jakarta';
let selectedKabKota = localStorage.getItem('selectedKabKota') || 'Kota Adm. Jakarta Pusat';

// Menyimpan jadwal sholat aktif di memori
let currentPrayerTimes = null;

// Fungsi memperbarui jam dan tanggal lokal real-time
function updateClock() {
  const now = new Date();

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const clockEl = document.getElementById('currentClockDisplay');
  if (clockEl) {
    clockEl.textContent = `${hours}:${minutes}:${seconds} WIB`;
  }

  const dayName = DAY_NAMES[now.getDay()];
  const dateNum = now.getDate();
  const monthName = MONTH_NAMES[now.getMonth()];
  const yearNum = now.getFullYear();
  const dateEl = document.getElementById('currentDateDisplay');
  if (dateEl) {
    dateEl.textContent = `${dayName}, ${dateNum} ${monthName} ${yearNum}`;
  }
}

// Fungsi menghitung countdown sholat berikutnya
function updateCountdown() {
  if (!currentPrayerTimes) return;

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const nowSeconds = now.getSeconds();

  const prayers = [
    { name: 'Subuh', time: currentPrayerTimes.subuh },
    { name: 'Dzuhur', time: currentPrayerTimes.dzuhur },
    { name: 'Ashar', time: currentPrayerTimes.ashar },
    { name: 'Maghrib', time: currentPrayerTimes.maghrib },
    { name: 'Isya', time: currentPrayerTimes.isya }
  ];

  let nextPrayer = null;
  let nextPrayerMinutes = 0;

  for (let i = 0; i < prayers.length; i++) {
    const p = prayers[i];
    const bagianWaktu = p.time.split(':');
    const h = Number(bagianWaktu[0]);
    const m = Number(bagianWaktu[1]);
    const pMinutes = h * 60 + m;
    if (pMinutes > nowMinutes || (pMinutes === nowMinutes && nowSeconds === 0)) {
      nextPrayer = p;
      nextPrayerMinutes = pMinutes;
      break;
    }
  }

  let isTomorrow = false;
  if (!nextPrayer) {
    nextPrayer = prayers[0]; // Subuh esok hari
    const bagianWaktu = nextPrayer.time.split(':');
    nextPrayerMinutes = Number(bagianWaktu[0]) * 60 + Number(bagianWaktu[1]);
    isTomorrow = true;
  }

  let totalRemainingSeconds = 0;
  if (isTomorrow) {
    const remainingToday = (24 * 60 - nowMinutes) * 60 - nowSeconds;
    totalRemainingSeconds = remainingToday + (nextPrayerMinutes * 60);
  } else {
    totalRemainingSeconds = (nextPrayerMinutes * 60) - (nowMinutes * 60 + nowSeconds);
  }

  if (totalRemainingSeconds < 0) totalRemainingSeconds = 0;

  const cdHours = String(Math.floor(totalRemainingSeconds / 3600)).padStart(2, '0');
  const cdMinutes = String(Math.floor((totalRemainingSeconds % 3600) / 60)).padStart(2, '0');
  const cdSecs = String(totalRemainingSeconds % 60).padStart(2, '0');

  const nextNameEl = document.getElementById('nextPrayerName');
  const nextTimeEl = document.getElementById('nextPrayerTime');
  const countdownEl = document.getElementById('countdownDisplay');

  if (nextNameEl) nextNameEl.textContent = nextPrayer.name;
  if (nextTimeEl) nextTimeEl.textContent = `${nextPrayer.time} WIB`;
  if (countdownEl) countdownEl.textContent = `${cdHours}:${cdMinutes}:${cdSecs}`;
}

// 1. Ambil daftar Provinsi dari API
async function fetchProvinsi() {
  const provSelect = document.getElementById('provinsiSelect');
  if (!provSelect) return;

  try {
    const response = await fetch('https://equran.id/api/v2/shalat/provinsi');
    const result = await response.json();
    const provinsiList = Array.isArray(result) ? result : (result.data || []);

    provSelect.innerHTML = '';
    provinsiList.forEach(function (prov) {
      const opt = document.createElement('option');
      opt.value = prov;
      opt.textContent = prov;
      provSelect.appendChild(opt);
    });

    if (provinsiList.includes(selectedProvinsi)) {
      provSelect.value = selectedProvinsi;
    } else if (provinsiList.length > 0) {
      selectedProvinsi = provinsiList[0];
      provSelect.value = selectedProvinsi;
      localStorage.setItem('selectedProvinsi', selectedProvinsi);
    }
  } catch (error) {
    console.error('Gagal mengambil provinsi:', error);
    provSelect.innerHTML = `
      <option value="DKI Jakarta">DKI Jakarta</option>
      <option value="Jawa Barat">Jawa Barat</option>
      <option value="Jawa Tengah">Jawa Tengah</option>
      <option value="Jawa Timur">Jawa Timur</option>
      <option value="DI Yogyakarta">DI Yogyakarta</option>
    `;
    provSelect.value = selectedProvinsi;
  }

  // Ambil daftar kab/kota (false = load awal, tidak tampilkan toast)
  await fetchKabKota(provSelect.value, false);
}

// 2. Ambil daftar Kab/Kota berdasarkan Provinsi
async function fetchKabKota(provinsiName, isUserChange) {
  const kabSelect = document.getElementById('kabkotaSelect');
  if (!kabSelect) return;

  kabSelect.disabled = true;
  kabSelect.innerHTML = '<option value="">Memuat kab/kota...</option>';

  try {
    const response = await fetch('https://equran.id/api/v2/shalat/kabkota', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provinsi: provinsiName })
    });
    const result = await response.json();
    const kabList = Array.isArray(result) ? result : (result.data || []);

    kabSelect.innerHTML = '';
    kabList.forEach(function (kab) {
      const opt = document.createElement('option');
      opt.value = kab;
      opt.textContent = kab;
      kabSelect.appendChild(opt);
    });

    if (kabList.includes(selectedKabKota)) {
      kabSelect.value = selectedKabKota;
    } else if (kabList.length > 0) {
      selectedKabKota = kabList[0];
      kabSelect.value = selectedKabKota;
      localStorage.setItem('selectedKabKota', selectedKabKota);
    }
    kabSelect.disabled = false;
  } catch (error) {
    console.error('Gagal mengambil kab/kota:', error);
    kabSelect.innerHTML = '<option value="Kota Adm. Jakarta Pusat">Kota Adm. Jakarta Pusat</option>';
    selectedKabKota = 'Kota Adm. Jakarta Pusat';
    kabSelect.disabled = false;
  }

  await fetchJadwalSholat(provinsiName, kabSelect.value, isUserChange);
}

// 3. Ambil jadwal sholat untuk kota terpilih
async function fetchJadwalSholat(provinsiName, kabkotaName, isUserChange) {
  const nextTimeEl = document.getElementById('nextPrayerTime');
  const sholatMain = document.getElementById('sholatMain');

  if (nextTimeEl && !currentPrayerTimes) {
    nextTimeEl.textContent = 'Memuat...';
  }
  if (sholatMain && isUserChange) {
    sholatMain.classList.add('is-loading');
    sholatMain.classList.remove('is-updated');
  }

  const now = new Date();
  const bulan = now.getMonth() + 1;
  const tahun = now.getFullYear();
  const tanggalHariIni = now.getDate();
  let berhasilDariApi = false;

  try {
    const response = await fetch('https://equran.id/api/v2/shalat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        provinsi: provinsiName,
        kabkota: kabkotaName,
        bulan: bulan,
        tahun: tahun
      })
    });
    const result = await response.json();
    const listJadwal = (result.data && result.data.jadwal) ? result.data.jadwal : (result.jadwal || []);

    const todayData = listJadwal.find(function (item) {
      return Number(item.tanggal) === tanggalHariIni;
    }) || listJadwal[0];

    if (todayData) {
      currentPrayerTimes = {
        subuh: todayData.subuh,
        dzuhur: todayData.dzuhur,
        ashar: todayData.ashar,
        maghrib: todayData.maghrib,
        isya: todayData.isya
      };
      berhasilDariApi = true;
    } else {
      currentPrayerTimes = FALLBACK_PRAYER_TIMES;
    }
  } catch (error) {
    console.error('Gagal mengambil jadwal sholat:', error);
    currentPrayerTimes = FALLBACK_PRAYER_TIMES;
  }

  updateCountdown();

  // Jalankan transisi & notifikasi jika perubahan dilakukan oleh user
  if (sholatMain && isUserChange) {
    sholatMain.classList.remove('is-loading');
    void sholatMain.offsetWidth; // reset animasi CSS
    sholatMain.classList.add('is-updated');
  }

  if (isUserChange) {
    if (berhasilDariApi) {
      tampilkanToast(`Jadwal sholat diperbarui: ${kabkotaName}, ${provinsiName}`, 'sukses');
    } else {
      tampilkanToast('Gagal memuat data terbaru, menampilkan jadwal cadangan', 'peringatan');
    }
  }
}

// Inisialisasi sholat & event dropdown
function initPrayerClock() {
  const provSelect = document.getElementById('provinsiSelect');
  const kabSelect = document.getElementById('kabkotaSelect');

  if (provSelect) {
    provSelect.addEventListener('change', function (e) {
      selectedProvinsi = e.target.value;
      localStorage.setItem('selectedProvinsi', selectedProvinsi);
      fetchKabKota(selectedProvinsi, true);
    });
  }

  if (kabSelect) {
    kabSelect.addEventListener('change', function (e) {
      selectedKabKota = e.target.value;
      localStorage.setItem('selectedKabKota', selectedKabKota);
      fetchJadwalSholat(selectedProvinsi, selectedKabKota, true);
    });
  }

  updateClock();
  updateCountdown();
  setInterval(function () {
    updateClock();
    updateCountdown();
  }, 1000);

  fetchProvinsi();
}


// ==================== 2. DOA FAVORIT (MAKSIMAL 3 DARI LOCAL STORAGE) ====================

function ambilFavorit() {
  const data = localStorage.getItem('doaFavorit');
  if (!data) {
    return [];
  }
  try {
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function simpanFavorit(daftarId) {
  localStorage.setItem('doaFavorit', JSON.stringify(daftarId));
}

function renderFavoritePrayers() {
  const container = document.getElementById('favCardsContainer');
  if (!container || typeof doaData === 'undefined' || !doaData.length) return;

  const daftarId = ambilFavorit();
  const favoriteItems = [];

  // Ambil maksimal 3 doa favorit sesuai ID yang tersimpan di localStorage
  for (let i = 0; i < daftarId.length; i++) {
    if (favoriteItems.length >= 3) break;

    const doa = cariDoaById(daftarId[i]);
    if (doa) {
      favoriteItems.push(doa);
    }
  }

  if (favoriteItems.length === 0) {
    container.innerHTML = `
      <div class="fav-empty">
        <p class="fav-empty-text">Belum ada doa favorit yang disimpan.</p>
        <a href="daftar_doa.html" class="btn-fav-empty">Pilih Doa di Daftar Doa</a>
      </div>
    `;
    return;
  }

  container.innerHTML = favoriteItems.map(function (item) {
    return `
      <div class="card fav-card">
        <div class="fav-card-top">
          <h3 class="fav-card-title">${item.title}</h3>
          <span class="doa-source">${item.source}</span>
        </div>
        <div class="fav-arabic-box">
          <div class="fav-arabic">${item.arabic}</div>
        </div>
        <p class="fav-latin">${item.latin}</p>
        <p class="fav-meaning">${item.meaning}</p>
        <div class="fav-card-bottom">
          <button type="button" class="btn-fav-detail" onclick="bukaModalDoa(${item.id})">
            <i class="fa-solid fa-book-open"></i> Detail
          </button>
          <a href="favorit.html?id=${item.id}" class="fav-link-detail">
            Buka di Favorit <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    `;
  }).join('');
}


// ==================== 3. DAFTAR DOA (5 DOA TERPILIH - ACCORDION) ====================

const HOME_DOA_LIMIT = 5;

function renderAccordionList() {
  const container = document.getElementById('simpleList');
  const infoCount = document.getElementById('infoCount');
  if (!container || typeof doaData === 'undefined' || !doaData.length) return;

  const currentItems = doaData.slice(0, HOME_DOA_LIMIT);

  if (infoCount) {
    infoCount.textContent = `Menampilkan ${currentItems.length} doa`;
  }

  container.innerHTML = currentItems.map(function (item, index) {
    const itemNum = String(index + 1).padStart(2, '0');
    return `
      <div class="accordion-item" data-id="${item.id}">
        <div class="accordion-header">
          <div class="accordion-title-wrap">
            <span class="accordion-num">${itemNum}</span>
            <span class="accordion-title">${item.title}</span>
          </div>
          <div class="accordion-actions">
            <i class="fa-solid fa-chevron-down accordion-chevron"></i>
          </div>
        </div>
        <div class="accordion-body">
          <div class="accordion-body-inner">
            <div class="doa-arabic-box">
              <div class="doa-arabic">${item.arabic}</div>
            </div>
            <div class="doa-latin">${item.latin}</div>
            <div class="doa-meaning"><span class="label">Arti:</span> ${item.meaning}</div>
            <div class="accordion-meta-bar">
              <span class="accordion-source">${item.source}</span>
              <div class="accordion-btn-group">
                <button type="button" class="btn-small-action" onclick="bukaModalDoa(${item.id})">
                  <i class="fa-solid fa-book-open"></i> Detail
                </button>
                <button type="button" class="btn-small-action" onclick="salinDoaById(${item.id})">
                  <i class="fa-regular fa-copy"></i> Salin
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function setupAccordionEvents() {
  const container = document.getElementById('simpleList');
  if (!container) return;

  container.addEventListener('click', function (e) {
    const header = e.target.closest('.accordion-header');
    if (!header) return;
    const item = header.closest('.accordion-item');
    if (item) {
      item.classList.toggle('open');
    }
  });
}


// ==================== 4. POPUP MODAL BACA DOA & UKURAN HURUF ARAB ====================

let activeModalDoaId = null;

// Terapkan ukuran huruf Arab dari localStorage ke modal
function terapkanUkuranArab(ukuran) {
  const arabEl = document.getElementById('modalDoaArabic');
  const tombolUkuran = document.querySelectorAll('.btn-font-size');

  if (arabEl) {
    arabEl.classList.remove('arab-kecil', 'arab-sedang', 'arab-besar');
    arabEl.classList.add('arab-' + ukuran);
  }

  tombolUkuran.forEach(function (btn) {
    if (btn.getAttribute('data-size') === ukuran) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function ubahUkuranArab(ukuran) {
  localStorage.setItem('ukuranArab', ukuran);
  terapkanUkuranArab(ukuran);
}

// Perbarui tampilan tombol favorit di dalam modal
function perbaruiTombolFavoritModal(idDoa) {
  const btnFav = document.getElementById('btnModalFav');
  if (!btnFav) return;

  const daftarFavorit = ambilFavorit();
  const sudahFavorit = daftarFavorit.indexOf(idDoa) !== -1;

  if (sudahFavorit) {
    btnFav.classList.add('active');
    btnFav.innerHTML = '<i class="fa-solid fa-star"></i> Tersimpan di Favorit';
  } else {
    btnFav.classList.remove('active');
    btnFav.innerHTML = '<i class="fa-regular fa-star"></i> Simpan Favorit';
  }
}

// Buka popup modal doa berdasarkan ID
function bukaModalDoa(idDoa) {
  const doa = cariDoaById(idDoa);
  const modal = document.getElementById('doaModal');
  if (!doa || !modal) return;

  activeModalDoaId = idDoa;

  document.getElementById('modalDoaSource').textContent = doa.source;
  document.getElementById('modalDoaTitle').textContent = doa.title;
  document.getElementById('modalDoaArabic').textContent = doa.arabic;
  document.getElementById('modalDoaLatin').textContent = doa.latin;
  document.getElementById('modalDoaMeaning').textContent = doa.meaning;

  const ukuranTersimpan = localStorage.getItem('ukuranArab') || 'sedang';
  terapkanUkuranArab(ukuranTersimpan);
  perbaruiTombolFavoritModal(idDoa);

  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

// Tutup popup modal doa
function tutupModalDoa() {
  const modal = document.getElementById('doaModal');
  if (!modal) return;

  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeModalDoaId = null;
}

// Pasang event tombol modal (tutup, klik luar, Esc, salin, favorit)
function setupModalEvents() {
  const modal = document.getElementById('doaModal');
  const btnClose = document.getElementById('btnCloseModal');
  const btnCopy = document.getElementById('btnModalCopy');
  const btnFav = document.getElementById('btnModalFav');

  if (btnClose) {
    btnClose.addEventListener('click', tutupModalDoa);
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        tutupModalDoa();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && activeModalDoaId !== null) {
      tutupModalDoa();
    }
  });

  if (btnCopy) {
    btnCopy.addEventListener('click', function () {
      if (activeModalDoaId !== null) {
        salinDoaById(activeModalDoaId);
      }
    });
  }

  if (btnFav) {
    btnFav.addEventListener('click', function () {
      if (activeModalDoaId === null) return;

      const daftarFavorit = ambilFavorit();
      const posisi = daftarFavorit.indexOf(activeModalDoaId);

      if (posisi === -1) {
        daftarFavorit.push(activeModalDoaId);
        tampilkanToast('Doa ditambahkan ke Favorit', 'sukses');
      } else {
        daftarFavorit.splice(posisi, 1);
        tampilkanToast('Doa dihapus dari Favorit', 'sukses');
      }

      simpanFavorit(daftarFavorit);
      perbaruiTombolFavoritModal(activeModalDoaId);
      renderFavoritePrayers();
    });
  }
}


// ==================== 5. INISIALISASI ====================

document.addEventListener('DOMContentLoaded', function () {
  initPrayerClock();
  renderFavoritePrayers();
  renderAccordionList();
  setupAccordionEvents();
  setupModalEvents();
});
