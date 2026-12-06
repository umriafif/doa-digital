// ==================== NOTIFIKASI TOAST ====================

let toastTimer = null;

function tampilkanToast(pesan, tipe) {
  const toastEl = document.getElementById('toastNotif');
  if (!toastEl) return;

  const ikon = tipe === 'peringatan'
    ? '<i class="fa-solid fa-triangle-exclamation"></i>'
    : '<i class="fa-solid fa-circle-check"></i>';

  toastEl.className = 'toast-notif show' + (tipe === 'peringatan' ? ' peringatan' : '');
  toastEl.innerHTML = `${ikon} <span>${pesan}</span>`;

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toastEl.classList.remove('show');
  }, 3000);
}


// ==================== JADWAL SHOLAT LENGKAP & BULANAN (API EQURAN.ID) ====================

// Data cadangan jika API tidak terhubung / offline
const FALLBACK_PRAYER_TIMES = {
  imsak: "04:02",
  subuh: "04:12",
  terbit: "05:28",
  dhuha: "06:12",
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
const MONTH_SHORT_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
];

// Wilayah tersimpan (default: DKI Jakarta & Jakarta Pusat)
let selectedProvinsi = localStorage.getItem('selectedProvinsi') || 'DKI Jakarta';
let selectedKabKota = localStorage.getItem('selectedKabKota') || 'Kota Adm. Jakarta Pusat';

// Bulan aktif pada tabel bulanan (default: bulan hari ini)
let selectedBulan = new Date().getMonth() + 1;
const selectedTahun = new Date().getFullYear();

// Menyimpan waktu sholat hari ini dan penanda render terakhir
let currentPrayerTimes = null;
let lastRenderedKey = '';

// Memperbarui jam dan tanggal lokal real-time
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

// Memperbarui countdown dan 8 kartu jadwal sholat hari ini
function updateCountdownAndCards(paksaRenderKartu) {
  if (!currentPrayerTimes) return;

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const nowSeconds = now.getSeconds();

  const fardhuPrayers = [
    { name: 'Subuh', time: currentPrayerTimes.subuh },
    { name: 'Dzuhur', time: currentPrayerTimes.dzuhur },
    { name: 'Ashar', time: currentPrayerTimes.ashar },
    { name: 'Maghrib', time: currentPrayerTimes.maghrib },
    { name: 'Isya', time: currentPrayerTimes.isya }
  ];

  let nextPrayer = null;
  let nextPrayerMinutes = 0;

  for (let i = 0; i < fardhuPrayers.length; i++) {
    const p = fardhuPrayers[i];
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
    nextPrayer = fardhuPrayers[0]; // Subuh esok hari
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

  // Render ulang 8 kartu hanya jika jadwal baru masuk atau sholat berikutnya berubah
  const renderKey = `${selectedKabKota}|${nextPrayer.name}|${currentPrayerTimes.subuh}`;
  const scheduleGrid = document.getElementById('scheduleGrid');

  if (scheduleGrid && (paksaRenderKartu || renderKey !== lastRenderedKey)) {
    lastRenderedKey = renderKey;

    const allPrayers = [
      { name: 'Imsak', time: currentPrayerTimes.imsak },
      { name: 'Subuh', time: currentPrayerTimes.subuh },
      { name: 'Terbit', time: currentPrayerTimes.terbit },
      { name: 'Dhuha', time: currentPrayerTimes.dhuha },
      { name: 'Dzuhur', time: currentPrayerTimes.dzuhur },
      { name: 'Ashar', time: currentPrayerTimes.ashar },
      { name: 'Maghrib', time: currentPrayerTimes.maghrib },
      { name: 'Isya', time: currentPrayerTimes.isya }
    ];

    scheduleGrid.innerHTML = allPrayers.map(function (p) {
      const isNext = (p.name === nextPrayer.name);
      return `
        <div class="card schedule-card ${isNext ? 'active-card' : ''}">
          <div class="schedule-card-header">
            <span class="schedule-label">${p.name}</span>
            ${isNext ? '<span class="schedule-badge-active">Berikutnya</span>' : ''}
          </div>
          <div class="schedule-time">
            ${p.time} <span class="time-unit">WIB</span>
          </div>
        </div>
      `;
    }).join('');
  }
}

// Membuat jadwal bulanan cadangan jika API offline
function buatJadwalBulanCadangan(tahun, bulan) {
  const jumlahHari = new Date(tahun, bulan, 0).getDate();
  const hasil = [];

  for (let tgl = 1; tgl <= jumlahHari; tgl++) {
    hasil.push({
      tanggal: tgl,
      imsak: FALLBACK_PRAYER_TIMES.imsak,
      subuh: FALLBACK_PRAYER_TIMES.subuh,
      terbit: FALLBACK_PRAYER_TIMES.terbit,
      dhuha: FALLBACK_PRAYER_TIMES.dhuha,
      dzuhur: FALLBACK_PRAYER_TIMES.dzuhur,
      ashar: FALLBACK_PRAYER_TIMES.ashar,
      maghrib: FALLBACK_PRAYER_TIMES.maghrib,
      isya: FALLBACK_PRAYER_TIMES.isya
    });
  }

  return hasil;
}

// Render tabel jadwal sholat 1 bulan penuh
function renderTabelBulanan(listJadwal, provinsiName, kabkotaName, bulan, tahun) {
  const titleEl = document.getElementById('monthlyTitle');
  const subtitleEl = document.getElementById('monthlySubtitle');
  const tbody = document.getElementById('monthlyTableBody');
  if (!tbody) return;

  const namaBulan = MONTH_NAMES[bulan - 1] || '';
  const namaBulanSingkat = MONTH_SHORT_NAMES[bulan - 1] || '';
  const jumlahHari = listJadwal.length;

  if (titleEl) {
    titleEl.textContent = `Jadwal bulan ${namaBulan}`;
  }
  if (subtitleEl) {
    subtitleEl.textContent = `${kabkotaName}, ${provinsiName} \u00B7 ${jumlahHari} hari \u00B7 ${tahun}`;
  }

  const now = new Date();
  const bulanHariIni = now.getMonth() + 1;
  const tanggalHariIni = now.getDate();
  const tahunHariIni = now.getFullYear();

  tbody.innerHTML = listJadwal.map(function (item) {
    const tglAngka = Number(item.tanggal);
    const tanggalObj = new Date(tahun, bulan - 1, tglAngka);
    const namaHari = item.hari || DAY_NAMES[tanggalObj.getDay()];

    const adalahHariIni = (
      tahun === tahunHariIni &&
      bulan === bulanHariIni &&
      tglAngka === tanggalHariIni
    );

    return `
      <tr class="${adalahHariIni ? 'today-row' : ''}">
        <td>${namaHari}, ${tglAngka} ${namaBulanSingkat}</td>
        <td>${item.imsak || '-'}</td>
        <td>${item.subuh || '-'}</td>
        <td>${item.terbit || '-'}</td>
        <td>${item.dhuha || '-'}</td>
        <td>${item.dzuhur || '-'}</td>
        <td>${item.ashar || '-'}</td>
        <td>${item.maghrib || '-'}</td>
        <td>${item.isya || '-'}</td>
      </tr>
    `;
  }).join('');
}

// Fungsi bantu memanggil API jadwal 1 bulan
async function ambilDataBulanDariApi(provinsiName, kabkotaName, bulan, tahun) {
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
  return (result.data && result.data.jadwal) ? result.data.jadwal : (result.jadwal || []);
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

// 3. Ambil jadwal sholat hari ini + tabel bulanan untuk wilayah terpilih
async function fetchJadwalSholat(provinsiName, kabkotaName, isUserChange) {
  const nextTimeEl = document.getElementById('nextPrayerTime');
  const countdownCard = document.getElementById('countdownCard');
  const scheduleGrid = document.getElementById('scheduleGrid');
  const monthlyCard = document.getElementById('monthlyTableCard');

  if (nextTimeEl && !currentPrayerTimes) {
    nextTimeEl.textContent = 'Memuat...';
  }

  if (isUserChange) {
    if (countdownCard) {
      countdownCard.classList.add('is-loading');
      countdownCard.classList.remove('is-updated');
    }
    if (scheduleGrid) {
      scheduleGrid.classList.add('is-loading');
      scheduleGrid.classList.remove('is-updated');
    }
    if (monthlyCard) {
      monthlyCard.classList.add('is-loading');
      monthlyCard.classList.remove('is-updated');
    }
  }

  const now = new Date();
  const bulanHariIni = now.getMonth() + 1;
  const tahunHariIni = now.getFullYear();
  const tanggalHariIni = now.getDate();

  let berhasilDariApi = false;
  let jadwalBulanHariIni = [];

  try {
    jadwalBulanHariIni = await ambilDataBulanDariApi(provinsiName, kabkotaName, bulanHariIni, tahunHariIni);

    const todayData = jadwalBulanHariIni.find(function (item) {
      return Number(item.tanggal) === tanggalHariIni;
    }) || jadwalBulanHariIni[0];

    if (todayData) {
      currentPrayerTimes = {
        imsak: todayData.imsak,
        subuh: todayData.subuh,
        terbit: todayData.terbit,
        dhuha: todayData.dhuha,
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

  updateCountdownAndCards(true);

  // Isi tabel bulanan: jika bulan aktif = bulan ini, pakai data yang sama (hemat 1 request API)
  if (selectedBulan === bulanHariIni) {
    const dataUntukTabel = jadwalBulanHariIni.length > 0
      ? jadwalBulanHariIni
      : buatJadwalBulanCadangan(selectedTahun, selectedBulan);
    renderTabelBulanan(dataUntukTabel, provinsiName, kabkotaName, selectedBulan, selectedTahun);
  } else {
    await fetchJadwalBulananSaja(provinsiName, kabkotaName, selectedBulan, selectedTahun, false);
  }

  if (isUserChange) {
    if (countdownCard) {
      countdownCard.classList.remove('is-loading');
      void countdownCard.offsetWidth;
      countdownCard.classList.add('is-updated');
    }
    if (scheduleGrid) {
      scheduleGrid.classList.remove('is-loading');
      void scheduleGrid.offsetWidth;
      scheduleGrid.classList.add('is-updated');
    }
    if (monthlyCard) {
      monthlyCard.classList.remove('is-loading');
      void monthlyCard.offsetWidth;
      monthlyCard.classList.add('is-updated');
    }

    if (berhasilDariApi) {
      tampilkanToast(`Jadwal sholat diperbarui: ${kabkotaName}, ${provinsiName}`, 'sukses');
    } else {
      tampilkanToast('Gagal memuat data terbaru, menampilkan jadwal cadangan', 'peringatan');
    }
  }
}

// 4. Ambil jadwal khusus tabel bulanan saat user mengganti dropdown bulan
async function fetchJadwalBulananSaja(provinsiName, kabkotaName, bulan, tahun, tampilkanNotif) {
  const monthlyCard = document.getElementById('monthlyTableCard');

  if (monthlyCard) {
    monthlyCard.classList.add('is-loading');
    monthlyCard.classList.remove('is-updated');
  }

  let listJadwal = [];
  let berhasil = false;

  try {
    listJadwal = await ambilDataBulanDariApi(provinsiName, kabkotaName, bulan, tahun);
    if (listJadwal.length > 0) {
      berhasil = true;
    } else {
      listJadwal = buatJadwalBulanCadangan(tahun, bulan);
    }
  } catch (error) {
    console.error('Gagal mengambil jadwal bulanan:', error);
    listJadwal = buatJadwalBulanCadangan(tahun, bulan);
  }

  renderTabelBulanan(listJadwal, provinsiName, kabkotaName, bulan, tahun);

  if (monthlyCard) {
    monthlyCard.classList.remove('is-loading');
    void monthlyCard.offsetWidth;
    monthlyCard.classList.add('is-updated');
  }

  if (tampilkanNotif) {
    const namaBulan = MONTH_NAMES[bulan - 1] || '';
    if (berhasil) {
      tampilkanToast(`Menampilkan jadwal bulan ${namaBulan} ${tahun}`, 'sukses');
    } else {
      tampilkanToast('Gagal memuat data bulan ini, menampilkan jadwal cadangan', 'peringatan');
    }
  }
}

// Inisialisasi halaman jadwal sholat
function initJadwalPage() {
  const provSelect = document.getElementById('provinsiSelect');
  const kabSelect = document.getElementById('kabkotaSelect');
  const bulanSelect = document.getElementById('bulanSelect');

  if (bulanSelect) {
    bulanSelect.value = String(selectedBulan);
    bulanSelect.addEventListener('change', function (e) {
      selectedBulan = Number(e.target.value);
      fetchJadwalBulananSaja(selectedProvinsi, selectedKabKota, selectedBulan, selectedTahun, true);
    });
  }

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
  updateCountdownAndCards(false);
  setInterval(function () {
    updateClock();
    updateCountdownAndCards(false);
  }, 1000);

  fetchProvinsi();
}

document.addEventListener('DOMContentLoaded', initJadwalPage);
