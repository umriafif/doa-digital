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

function cariDoaById(idDoa) {
  for (let i = 0; i < doaData.length; i++) {
    if (doaData[i].id === idDoa) {
      return doaData[i];
    }
  }
  return null;
}

function salinDoaById(idDoa) {
  const doa = cariDoaById(idDoa);
  if (!doa) return;

  const teks = `${doa.title}\n\n${doa.arabic}\n\n${doa.latin}\n\nArti: ${doa.meaning}\n(${doa.source})`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(teks)
      .then(function () {
        tampilkanToast('Bacaan doa berhasil disalin');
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
  tampilkanToast('Bacaan doa berhasil disalin');
}


// ==================== 2. PENGATUR UKURAN HURUF ARAB ====================

function terapkanUkuranArab(ukuran) {
  document.body.classList.remove('arab-kecil', 'arab-sedang', 'arab-besar');
  document.body.classList.add('arab-' + ukuran);

  const tombolUkuran = document.querySelectorAll('.btn-font-size');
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


// ==================== 3. FUNGSI LOCAL STORAGE FAVORIT ====================

function ambilFavorit() {
  const data = localStorage.getItem('doaFavorit');
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function simpanFavorit(daftarId) {
  localStorage.setItem('doaFavorit', JSON.stringify(daftarId));
}

function toggleFavorit(idDoa) {
  const daftarFavorit = ambilFavorit();
  const posisi = daftarFavorit.indexOf(idDoa);

  if (posisi === -1) {
    daftarFavorit.push(idDoa);
    tampilkanToast('Doa disimpan ke Favorit');
  } else {
    daftarFavorit.splice(posisi, 1);
    tampilkanToast('Doa dihapus dari Favorit');
  }

  simpanFavorit(daftarFavorit);
  renderList();

  if (activeModalDoaId === idDoa) {
    perbaruiTombolFavoritModal(idDoa);
  }
}


// ==================== 4. KONFIGURASI DAFTAR DOA & SMART PAGINATION ====================

const ITEMS_PER_PAGE = 10;
let currentPage = 1;
let filteredData = [...doaData];

const searchInput = document.getElementById('searchInput');
const btnClearSearch = document.getElementById('btnClearSearch');
const doaListContainer = document.getElementById('doaListContainer');
const paginationContainer = document.getElementById('paginationContainer');
const paginationInfo = document.getElementById('paginationInfo');
const infoCount = document.getElementById('infoCount');

// Render list doa per halaman
function renderList() {
  doaListContainer.innerHTML = '';

  if (filteredData.length === 0) {
    doaListContainer.innerHTML = `
      <div class="no-result">
        <i class="fa-solid fa-magnifying-glass"></i>
        <p>Doa yang Anda cari tidak ditemukan.</p>
      </div>
    `;
    paginationContainer.innerHTML = '';
    if (paginationInfo) paginationInfo.textContent = '';
    infoCount.textContent = 'Menampilkan 0 doa';
    return;
  }

  const daftarFavorit = ambilFavorit();

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, filteredData.length);
  const currentItems = filteredData.slice(startIndex, endIndex);

  infoCount.textContent = `Menampilkan ${startIndex + 1}-${endIndex} dari ${filteredData.length} doa`;

  currentItems.forEach(function (item) {
    const sudahFavorit = daftarFavorit.indexOf(item.id) !== -1;
    const ikonBintang = sudahFavorit
      ? '<i class="fa-solid fa-star"></i>'
      : '<i class="fa-regular fa-star"></i>';
    const classAktif = sudahFavorit ? 'active' : '';
    const judulTombol = sudahFavorit ? 'Hapus dari Favorit' : 'Simpan ke Favorit';

    const card = document.createElement('div');
    card.className = 'doa-card';
    card.innerHTML = `
      <div class="doa-top">
        <div class="doa-top-left">
          <span class="doa-title">${item.title}</span>
          <span class="doa-source">${item.source}</span>
        </div>
        <button type="button" class="btn-star ${classAktif}" onclick="toggleFavorit(${item.id})" title="${judulTombol}" aria-label="${judulTombol}">
          ${ikonBintang}
        </button>
      </div>
      <div class="doa-arabic-box">
        <div class="doa-arabic">${item.arabic}</div>
      </div>
      <div class="doa-latin">${item.latin}</div>
      <div class="doa-meaning"><span class="label">Arti:</span> ${item.meaning}</div>
      <div class="doa-card-actions">
        <button type="button" class="btn-card-action" onclick="bukaModalDoa(${item.id})">
          <i class="fa-solid fa-book-open"></i> Detail
        </button>
        <button type="button" class="btn-card-action" onclick="salinDoaById(${item.id})">
          <i class="fa-regular fa-copy"></i> Salin
        </button>
      </div>
    `;
    doaListContainer.appendChild(card);
  });

  renderPagination();
}

// Membuat daftar nomor halaman ringkas dengan elipsis (...) agar rapi di HP
function buatDaftarHalaman(halamanAktif, totalHalaman) {
  const hasil = [];

  if (totalHalaman <= 5) {
    for (let i = 1; i <= totalHalaman; i++) {
      hasil.push(i);
    }
    return hasil;
  }

  hasil.push(1);

  if (halamanAktif > 3) {
    hasil.push('...');
  }

  const mulai = Math.max(2, halamanAktif - 1);
  const akhir = Math.min(totalHalaman - 1, halamanAktif + 1);

  for (let i = mulai; i <= akhir; i++) {
    hasil.push(i);
  }

  if (halamanAktif < totalHalaman - 2) {
    hasil.push('...');
  }

  hasil.push(totalHalaman);
  return hasil;
}

// Render tombol pagination ringkas
function renderPagination() {
  paginationContainer.innerHTML = '';
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  if (totalPages <= 1) {
    if (paginationInfo) paginationInfo.textContent = '';
    return;
  }

  // Tombol Sebelumnya
  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'page-btn';
  prevBtn.setAttribute('aria-label', 'Halaman sebelumnya');
  prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = function () {
    if (currentPage > 1) {
      currentPage--;
      renderList();
      scrollToSection();
    }
  };
  paginationContainer.appendChild(prevBtn);

  // Daftar nomor halaman + titik (...)
  const daftarHalaman = buatDaftarHalaman(currentPage, totalPages);
  for (let i = 0; i < daftarHalaman.length; i++) {
    const item = daftarHalaman[i];

    if (item === '...') {
      const dots = document.createElement('span');
      dots.className = 'page-dots';
      dots.textContent = '...';
      paginationContainer.appendChild(dots);
    } else {
      const pageBtn = document.createElement('button');
      pageBtn.type = 'button';
      pageBtn.className = `page-btn ${item === currentPage ? 'active' : ''}`;
      pageBtn.textContent = item;
      pageBtn.onclick = function () {
        if (currentPage !== item) {
          currentPage = item;
          renderList();
          scrollToSection();
        }
      };
      paginationContainer.appendChild(pageBtn);
    }
  }

  // Tombol Berikutnya
  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'page-btn';
  nextBtn.setAttribute('aria-label', 'Halaman berikutnya');
  nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = function () {
    if (currentPage < totalPages) {
      currentPage++;
      renderList();
      scrollToSection();
    }
  };
  paginationContainer.appendChild(nextBtn);

  if (paginationInfo) {
    paginationInfo.textContent = `Halaman ${currentPage} dari ${totalPages}`;
  }
}

function scrollToSection() {
  const section = document.getElementById('daftarDoaSection');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}


// ==================== 5. LIVE SEARCH & TOMBOL CLEAR ====================

function jalankanPencarian() {
  const keyword = searchInput.value.toLowerCase().trim();

  if (btnClearSearch) {
    if (keyword.length > 0) {
      btnClearSearch.classList.add('show');
    } else {
      btnClearSearch.classList.remove('show');
    }
  }

  filteredData = doaData.filter(function (item) {
    return (
      item.title.toLowerCase().includes(keyword) ||
      item.latin.toLowerCase().includes(keyword) ||
      item.meaning.toLowerCase().includes(keyword) ||
      item.arabic.includes(keyword)
    );
  });

  currentPage = 1;
  renderList();
}

if (searchInput) {
  searchInput.addEventListener('input', jalankanPencarian);
}

if (btnClearSearch) {
  btnClearSearch.addEventListener('click', function () {
    searchInput.value = '';
    jalankanPencarian();
    searchInput.focus();
  });
}


// ==================== 6. POPUP MODAL BACA DOA ====================

let activeModalDoaId = null;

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

  perbaruiTombolFavoritModal(idDoa);

  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function tutupModalDoa() {
  const modal = document.getElementById('doaModal');
  if (!modal) return;

  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeModalDoaId = null;
}

function setupModalEvents() {
  const modal = document.getElementById('doaModal');
  const btnClose = document.getElementById('btnCloseModal');
  const btnCopy = document.getElementById('btnModalCopy');
  const btnFav = document.getElementById('btnModalFav');

  if (btnClose) btnClose.addEventListener('click', tutupModalDoa);

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) tutupModalDoa();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && activeModalDoaId !== null) {
      tutupModalDoa();
    }
  });

  if (btnCopy) {
    btnCopy.addEventListener('click', function () {
      if (activeModalDoaId !== null) salinDoaById(activeModalDoaId);
    });
  }

  if (btnFav) {
    btnFav.addEventListener('click', function () {
      if (activeModalDoaId !== null) toggleFavorit(activeModalDoaId);
    });
  }
}


// ==================== 7. TOMBOL KEMBALI KE ATAS (BACK TO TOP) ====================

function setupBackToTop() {
  const btnTop = document.getElementById('btnBackToTop');
  if (!btnTop) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      btnTop.classList.add('show');
    } else {
      btnTop.classList.remove('show');
    }
  });

  btnTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


// ==================== 8. INISIALISASI ====================

document.addEventListener('DOMContentLoaded', function () {
  const ukuranTersimpan = localStorage.getItem('ukuranArab') || 'sedang';
  terapkanUkuranArab(ukuranTersimpan);
  setupModalEvents();
  setupBackToTop();
  renderList();
});
