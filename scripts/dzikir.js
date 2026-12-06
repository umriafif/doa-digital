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
        tampilkanToast('Bacaan dzikir berhasil disalin');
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
  tampilkanToast('Bacaan dzikir berhasil disalin');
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


// ==================== 3. FILTER KELOMPOK WAKTU DZIKIR ====================

function filterGroup(tombolAktif, groupId, titleText, subtitleText) {
  // Sembunyikan semua kelompok dzikir
  document.querySelectorAll('.dzikir-group').forEach(function (group) {
    group.style.display = 'none';
  });

  // Nonaktifkan semua tombol filter
  document.querySelectorAll('.btn-filter').forEach(function (btn) {
    btn.classList.remove('active');
  });

  // Tampilkan kelompok yang dipilih
  const targetGroup = document.getElementById('group-' + groupId);
  if (targetGroup) {
    targetGroup.style.display = 'block';
  }

  // Aktifkan tombol & perbarui teks header
  if (tombolAktif) {
    tombolAktif.classList.add('active');
  }
  const titleEl = document.getElementById('header-title');
  const subtitleEl = document.getElementById('header-subtitle');
  if (titleEl) titleEl.innerText = titleText;
  if (subtitleEl) subtitleEl.innerText = subtitleText;
}


// ==================== 4. LOCAL STORAGE FAVORIT DZIKIR ====================

function ambilDzikirFavorit() {
  const data = localStorage.getItem('dzikirFavorit');
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function simpanDzikirFavorit(daftar) {
  localStorage.setItem('dzikirFavorit', JSON.stringify(daftar));
}

// Ambil nama kategori berdasarkan wadah group kartu dzikir
function ambilNamaKategori(card) {
  const group = card.closest('.dzikir-group');
  if (!group) return 'Dzikir';
  if (group.id === 'group-pagi') return 'Dzikir Pagi';
  if (group.id === 'group-petang') return 'Dzikir Petang';
  if (group.id === 'group-sholat') return 'Dzikir Sholat';
  return 'Dzikir';
}

// Ambil judul singkat agar mudah dikenali di halaman favorit
function buatJudulSingkat(card, nomorUrut) {
  const latinEl = card.querySelector('.text-latin');
  const artiEl = card.querySelector('.text-terjemahan');
  const sumberTeks = (latinEl && latinEl.textContent.trim())
    || (artiEl && artiEl.textContent.trim())
    || ('Bacaan Dzikir #' + nomorUrut);

  if (sumberTeks.length > 52) {
    return sumberTeks.slice(0, 52).trim() + '...';
  }
  return sumberTeks;
}


// ==================== 5. INISIALISASI COUNTER, BOOKMARK, SALIN & BACK TO TOP ====================

function ambilTanggalHariIni() {
  const now = new Date();
  const tahun = now.getFullYear();
  const bulan = String(now.getMonth() + 1).padStart(2, '0');
  const tanggal = String(now.getDate()).padStart(2, '0');
  return `${tahun}-${bulan}-${tanggal}`;
}

document.addEventListener('DOMContentLoaded', function () {
  // 1. Terapkan ukuran huruf Arab tersimpan
  const ukuranTersimpan = localStorage.getItem('ukuranArab') || 'sedang';
  terapkanUkuranArab(ukuranTersimpan);

  // 2. Cek pergantian hari untuk reset hitungan dzikir otomatis
  const today = ambilTanggalHariIni();
  const savedDate = localStorage.getItem('dzikir_last_date');

  const counterButtons = document.querySelectorAll('.btn-counter');
  const progressFill = document.getElementById('dzikir-progress-fill');
  const progressPercent = document.getElementById('dzikir-progress-percent');

  if (savedDate !== today) {
    localStorage.setItem('dzikir_last_date', today);
    counterButtons.forEach(function (_, index) {
      localStorage.removeItem('dzikir_count_' + index);
    });
  }

  // Fungsi memperbarui tampilan tombol counter
  function perbaruiTampilanCounter(button, currentCount, targetCount) {
    if (targetCount > 0) {
      if (currentCount >= targetCount) {
        button.classList.add('done');
        button.innerHTML = `<i class="fa-solid fa-check"></i> Selesai: ${currentCount} / ${targetCount}`;
      } else {
        button.classList.remove('done');
        button.textContent = `Hitung: ${currentCount} / ${targetCount}`;
      }
    } else {
      button.textContent = `Hitung: ${currentCount}`;
    }
  }

  // Fungsi menghitung dan memperbarui progress bar harian
  function updateOverallProgress() {
    let totalTarget = 0;
    let totalDone = 0;

    counterButtons.forEach(function (button, index) {
      const target = parseInt(button.getAttribute('data-target'), 10) || 0;
      const current = parseInt(localStorage.getItem('dzikir_count_' + index), 10) || 0;

      if (target > 0) {
        totalTarget += target;
        totalDone += Math.min(current, target);
      }
    });

    const percent = totalTarget > 0 ? Math.min(100, Math.round((totalDone / totalTarget) * 100)) : 0;

    if (progressFill) progressFill.style.width = percent + '%';
    if (progressPercent) progressPercent.textContent = percent + ' %';
  }

  // 3. Pasang 1 listener bersih pada setiap tombol counter
  counterButtons.forEach(function (button, index) {
    const targetCount = parseInt(button.getAttribute('data-target'), 10) || 0;
    let currentCount = parseInt(localStorage.getItem('dzikir_count_' + index), 10) || 0;

    perbaruiTampilanCounter(button, currentCount, targetCount);

    button.addEventListener('click', function () {
      currentCount = (parseInt(localStorage.getItem('dzikir_count_' + index), 10) || 0) + 1;
      localStorage.setItem('dzikir_count_' + index, currentCount);
      localStorage.setItem('dzikir_last_date', today);

      perbaruiTampilanCounter(button, currentCount, targetCount);
      updateOverallProgress();

      if (targetCount > 0 && currentCount === targetCount) {
        tampilkanToast('Alhamdulillah, target bacaan tercapai!');
      }
    });
  });

  updateOverallProgress();

  // 4. Tombol Reset Hitungan Harian
  const btnReset = document.getElementById('btnResetDzikir');
  if (btnReset) {
    btnReset.addEventListener('click', function () {
      const yakin = confirm('Reset semua hitungan dzikir hari ini kembali ke 0?');
      if (!yakin) return;

      counterButtons.forEach(function (button, index) {
        localStorage.removeItem('dzikir_count_' + index);
        const targetCount = parseInt(button.getAttribute('data-target'), 10) || 0;
        perbaruiTampilanCounter(button, 0, targetCount);
      });

      updateOverallProgress();
      tampilkanToast('Hitungan dzikir hari ini berhasil direset');
    });
  }

  // 5. Pasang tombol Salin & aktifkan tombol Bookmark di setiap kartu dzikir
  const semuaKartu = document.querySelectorAll('.card-doa');
  let daftarFavorit = ambilDzikirFavorit();

  semuaKartu.forEach(function (card, index) {
    const idDzikir = 'dz-' + (index + 1);

    // Tambah tombol Salin di samping tombol Hitung
    const actionBar = card.querySelector('.counter-action');
    if (actionBar && !actionBar.querySelector('.btn-copy-dzikir')) {
      const btnCopy = document.createElement('button');
      btnCopy.type = 'button';
      btnCopy.className = 'btn-copy-dzikir';
      btnCopy.innerHTML = '<i class="fa-regular fa-copy"></i> Salin';
      btnCopy.addEventListener('click', function () {
        const arab = card.querySelector('.text-arabic') ? card.querySelector('.text-arabic').textContent.trim() : '';
        const latin = card.querySelector('.text-latin') ? card.querySelector('.text-latin').textContent.trim() : '';
        const arti = card.querySelector('.text-terjemahan') ? card.querySelector('.text-terjemahan').textContent.trim() : '';
        const riwayat = card.querySelector('.text-riwayat') ? card.querySelector('.text-riwayat').textContent.trim() : '';

        const teks = `${arab}\n\n${latin}\n\nArti: ${arti}${riwayat ? '\n(' + riwayat + ')' : ''}`;
        salinTeks(teks);
      });
      actionBar.insertBefore(btnCopy, actionBar.firstChild);
    }

    // Aktifkan tombol Bookmark
    const btnBookmark = card.querySelector('.btn-bookmark');
    if (btnBookmark) {
      const sudahFavorit = daftarFavorit.some(function (item) {
        return item.id === idDzikir;
      });

      if (sudahFavorit) {
        btnBookmark.classList.add('active');
        btnBookmark.innerHTML = '<i class="fa-solid fa-star"></i>';
        btnBookmark.setAttribute('title', 'Hapus dari Favorit');
      }

      btnBookmark.addEventListener('click', function () {
        daftarFavorit = ambilDzikirFavorit();
        const posisi = daftarFavorit.findIndex(function (item) {
          return item.id === idDzikir;
        });

        if (posisi === -1) {
          daftarFavorit.push({
            id: idDzikir,
            kategori: ambilNamaKategori(card),
            title: buatJudulSingkat(card, index + 1),
            arabic: card.querySelector('.text-arabic') ? card.querySelector('.text-arabic').textContent.trim() : '',
            latin: card.querySelector('.text-latin') ? card.querySelector('.text-latin').textContent.trim() : '',
            meaning: card.querySelector('.text-terjemahan') ? card.querySelector('.text-terjemahan').textContent.trim() : '',
            riwayat: card.querySelector('.text-riwayat') ? card.querySelector('.text-riwayat').textContent.trim() : ''
          });
          simpanDzikirFavorit(daftarFavorit);
          btnBookmark.classList.add('active');
          btnBookmark.innerHTML = '<i class="fa-solid fa-star"></i>';
          btnBookmark.setAttribute('title', 'Hapus dari Favorit');
          tampilkanToast('Dzikir disimpan ke Favorit');
        } else {
          daftarFavorit.splice(posisi, 1);
          simpanDzikirFavorit(daftarFavorit);
          btnBookmark.classList.remove('active');
          btnBookmark.innerHTML = '<i class="fa-regular fa-star"></i>';
          btnBookmark.setAttribute('title', 'Simpan ke Favorit');
          tampilkanToast('Dzikir dihapus dari Favorit');
        }
      });
    }
  });

  // 6. Tombol Kembali ke Atas (Back to Top)
  const btnTop = document.getElementById('btnBackToTop');
  if (btnTop) {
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
});
