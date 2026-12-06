// ==================== 1. NOTIFIKASI TOAST & SALIN TEKS ====================

let toastTimer = null;

function tampilkanToast(pesan) {
  const toastEl = document.getElementById('toastNotif');
  if (!toastEl) return;

  toastEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${pesan}</span>`;
  toastEl.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toastEl.classList.remove('show');
  }, 2600);
}

function salinTeks(teks) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(teks)
      .then(function () {
        tampilkanToast('Bacaan berhasil disalin');
      })
      .catch(function () {
        salinCadangan(teks);
      });
  } else {
    salinCadangan(teks);
  }
}

function salinCadangan(teks) {
  const textarea = document.createElement('textarea');
  textarea.value = teks;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
  tampilkanToast('Bacaan berhasil disalin');
}

function salinDariKartu(btn) {
  const card = btn.closest('.favorite-card');
  if (!card) return;

  const judul = card.querySelector('.dropdown-title') ? card.querySelector('.dropdown-title').textContent.trim() : '';
  const arab = card.querySelector('.text-arabic') ? card.querySelector('.text-arabic').textContent.trim() : '';
  const latin = card.querySelector('.text-latin') ? card.querySelector('.text-latin').textContent.trim() : '';
  const arti = card.querySelector('.text-terjemahan') ? card.querySelector('.text-terjemahan').textContent.trim() : '';
  const riwayat = card.querySelector('.text-riwayat') ? card.querySelector('.text-riwayat').textContent.trim() : '';

  const teks = `${judul}\n\n${arab}\n\n${latin}\n\nArti: ${arti}${riwayat ? '\n(' + riwayat + ')' : ''}`;
  salinTeks(teks);
}


// ==================== 2. FUNGSI LOCAL STORAGE FAVORIT ====================

// Ambil daftar ID doa favorit dari localStorage
function ambilFavorit() {
  const data = localStorage.getItem('doaFavorit');
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Simpan daftar ID doa favorit ke localStorage
function simpanFavorit(daftarId) {
  localStorage.setItem('doaFavorit', JSON.stringify(daftarId));
}

// Ambil daftar dzikir favorit (disimpan dari halaman dzikir.html)
function ambilDzikirFavorit() {
  const data = localStorage.getItem('dzikirFavorit');
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Simpan daftar dzikir favorit ke localStorage
function simpanDzikirFavorit(daftarDzikir) {
  localStorage.setItem('dzikirFavorit', JSON.stringify(daftarDzikir));
}


// ==================== 3. TAMPILKAN DOA & DZIKIR FAVORIT ====================

function tampilkanFavorit() {
  const wadah = document.getElementById('favorite-list');
  if (!wadah) return;

  const daftarId = ambilFavorit();
  const daftarDoaFavorit = [];

  // Cari data doa lengkap dari doaData berdasarkan ID yang tersimpan
  if (typeof doaData !== 'undefined') {
    for (let i = 0; i < daftarId.length; i++) {
      const idDicari = daftarId[i];
      for (let j = 0; j < doaData.length; j++) {
        if (doaData[j].id === idDicari) {
          daftarDoaFavorit.push(doaData[j]);
          break;
        }
      }
    }
  }

  const daftarDzikirFavorit = ambilDzikirFavorit();

  // Kosongkan wadah dulu
  wadah.innerHTML = '';

  // 1. Render semua Doa Favorit
  for (let i = 0; i < daftarDoaFavorit.length; i++) {
    const doa = daftarDoaFavorit[i];
    wadah.innerHTML += `
      <details class="card-doa favorite-card" id="doa-${doa.id}">
        <summary class="dropdown-header">
          <div class="header-left">
            <span class="badge-count">Doa Harian</span>
            <span class="dropdown-title">${doa.title}</span>
          </div>
          <div class="header-right">
            <button type="button" class="btn-star active" onclick="toggleFavorite(event, this, ${doa.id})" title="Hapus dari Favorit" aria-label="Hapus dari Favorit">
              <i class="fa-solid fa-star star-icon"></i>
            </button>
            <i class="fa-solid fa-chevron-down dropdown-icon"></i>
          </div>
        </summary>
        <div class="dropdown-body">
          <div class="arabic-box">
            <p class="text-arabic">${doa.arabic}</p>
          </div>
          <p class="text-latin">${doa.latin}</p>
          <p class="text-terjemahan">${doa.meaning}</p>
          <div class="dropdown-footer-bar">
            <span class="text-riwayat">${doa.source}</span>
            <button type="button" class="btn-copy-fav" onclick="salinDariKartu(this)">
              <i class="fa-regular fa-copy"></i> Salin
            </button>
          </div>
        </div>
      </details>
    `;
  }

  // 2. Render semua Dzikir Favorit (jika ada yang di-bookmark dari dzikir.html)
  for (let i = 0; i < daftarDzikirFavorit.length; i++) {
    const dzikir = daftarDzikirFavorit[i];
    wadah.innerHTML += `
      <details class="card-doa favorite-card" id="dzikir-${dzikir.id}">
        <summary class="dropdown-header">
          <div class="header-left">
            <span class="badge-count badge-dzikir">${dzikir.kategori || 'Dzikir'}</span>
            <span class="dropdown-title">${dzikir.title}</span>
          </div>
          <div class="header-right">
            <button type="button" class="btn-star active" onclick="hapusDzikirFavorit(event, this, '${dzikir.id}')" title="Hapus dari Favorit" aria-label="Hapus dari Favorit">
              <i class="fa-solid fa-star star-icon"></i>
            </button>
            <i class="fa-solid fa-chevron-down dropdown-icon"></i>
          </div>
        </summary>
        <div class="dropdown-body">
          <div class="arabic-box">
            <p class="text-arabic">${dzikir.arabic}</p>
          </div>
          ${dzikir.latin ? `<p class="text-latin">${dzikir.latin}</p>` : ''}
          ${dzikir.meaning ? `<p class="text-terjemahan">${dzikir.meaning}</p>` : ''}
          <div class="dropdown-footer-bar">
            <span class="text-riwayat">${dzikir.riwayat || 'Dzikir Harian'}</span>
            <button type="button" class="btn-copy-fav" onclick="salinDariKartu(this)">
              <i class="fa-regular fa-copy"></i> Salin
            </button>
          </div>
        </div>
      </details>
    `;
  }

  updateFavoriteCount();
  bukaDoaDariUrl();
}


// ==================== 4. BUKA DOA OTOMATIS DARI PARAMETER URL (?id=...) ====================

function bukaDoaDariUrl() {
  const params = new URLSearchParams(window.location.search);
  const targetId = params.get('id');
  if (!targetId) return;

  const targetCard = document.getElementById('doa-' + targetId);
  if (!targetCard) return;

  // Buka dropdown doa yang diklik dan beri highlight sementara
  targetCard.open = true;
  targetCard.classList.add('highlight-target');

  setTimeout(function () {
    targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);

  setTimeout(function () {
    targetCard.classList.remove('highlight-target');
  }, 2500);
}


// ==================== 5. HAPUS FAVORIT (DOA & DZIKIR) ====================

function hapusKartuDenganAnimasi(card, btn) {
  const icon = btn.querySelector('.star-icon');

  btn.classList.remove('active');
  if (icon) {
    icon.classList.remove('fa-solid');
    icon.classList.add('fa-regular');
  }
  btn.setAttribute('title', 'Tambah ke Favorit');

  card.dataset.removing = 'true';
  card.style.transition = 'all 0.3s ease';
  card.style.opacity = '0';
  card.style.transform = 'scale(0.95)';

  setTimeout(function () {
    card.remove();
    updateFavoriteCount();
  }, 300);
}

function toggleFavorite(event, btn, idDoa) {
  event.stopPropagation();
  event.preventDefault();

  const card = btn.closest('.favorite-card');
  if (!card || card.dataset.removing === 'true') return;

  const daftarId = ambilFavorit();
  const posisi = daftarId.indexOf(idDoa);
  if (posisi !== -1) {
    daftarId.splice(posisi, 1);
    simpanFavorit(daftarId);
  }

  hapusKartuDenganAnimasi(card, btn);
  tampilkanToast('Doa dihapus dari Favorit');
}

function hapusDzikirFavorit(event, btn, idDzikir) {
  event.stopPropagation();
  event.preventDefault();

  const card = btn.closest('.favorite-card');
  if (!card || card.dataset.removing === 'true') return;

  const daftarDzikir = ambilDzikirFavorit();
  const sisaDzikir = daftarDzikir.filter(function (item) {
    return item.id !== idDzikir;
  });
  simpanDzikirFavorit(sisaDzikir);

  hapusKartuDenganAnimasi(card, btn);
  tampilkanToast('Dzikir dihapus dari Favorit');
}


// ==================== 6. UPDATE JUMLAH & EMPTY STATE ====================

function updateFavoriteCount() {
  const jumlahKartu = document.querySelectorAll('.favorite-card').length;
  const countBadge = document.getElementById('favorite-count');
  const emptyState = document.getElementById('empty-state');

  if (countBadge) {
    countBadge.innerText = jumlahKartu + ' Tersimpan';
    countBadge.style.display = jumlahKartu === 0 ? 'none' : 'inline-block';
  }

  if (emptyState) {
    emptyState.style.display = jumlahKartu === 0 ? 'block' : 'none';
  }
}

// Jalankan saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', function () {
  const ukuranTersimpan = localStorage.getItem('ukuranArab') || 'sedang';
  document.body.classList.add('arab-' + ukuranTersimpan);
  tampilkanFavorit();
});
