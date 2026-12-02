// ==================== FUNGSI LOCAL STORAGE FAVORIT ====================

// 1. Ambil daftar ID doa favorit dari localStorage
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

// 2. Simpan daftar ID doa favorit ke localStorage
function simpanFavorit(daftarId) {
  localStorage.setItem('doaFavorit', JSON.stringify(daftarId));
}

// 3. Tampilkan semua doa favorit ke halaman
function tampilkanFavorit() {
  const wadah = document.getElementById('favorite-list');
  if (!wadah || typeof doaData === 'undefined') return;

  const daftarId = ambilFavorit();
  const daftarDoaFavorit = [];

  // Cari data doa lengkap dari doaData berdasarkan ID yang tersimpan
  for (let i = 0; i < daftarId.length; i++) {
    const idDicari = daftarId[i];
    for (let j = 0; j < doaData.length; j++) {
      if (doaData[j].id === idDicari) {
        daftarDoaFavorit.push(doaData[j]);
        break;
      }
    }
  }

  // Kosongkan wadah dulu
  wadah.innerHTML = '';

  // Tampilkan setiap doa favorit dalam bentuk kartu dropdown
  for (let i = 0; i < daftarDoaFavorit.length; i++) {
    const doa = daftarDoaFavorit[i];
    wadah.innerHTML += `
      <details class="card-doa favorite-card">
        <summary class="dropdown-header">
          <div class="header-left">
            <span class="badge-count">Doa Harian</span>
            <span class="dropdown-title">${doa.title}</span>
          </div>
          <div class="header-right">
            <button class="btn-star active" onclick="toggleFavorite(event, this, ${doa.id})" title="Hapus dari Favorit">
              <span class="star-icon">★</span>
            </button>
            <span class="dropdown-icon">▼</span>
          </div>
        </summary>
        <div class="dropdown-body">
          <p class="text-arabic">${doa.arabic}</p>
          <p class="text-latin">${doa.latin}</p>
          <p class="text-terjemahan">"${doa.meaning}"</p>
          <p class="text-riwayat">${doa.source}</p>
        </div>
      </details>
    `;
  }

  updateFavoriteCount();
}

// 4. Hapus doa dari favorit saat tombol bintang diklik
function toggleFavorite(event, btn, idDoa) {
  // Supaya dropdown tidak ikut terbuka/tertutup saat tombol bintang diklik
  event.stopPropagation();
  event.preventDefault();

  const card = btn.closest('.favorite-card');
  const icon = btn.querySelector('.star-icon');

  if (!card || card.dataset.removing === 'true') return;

  // Hapus ID doa dari localStorage
  const daftarId = ambilFavorit();
  const posisi = daftarId.indexOf(idDoa);
  if (posisi !== -1) {
    daftarId.splice(posisi, 1);
    simpanFavorit(daftarId);
  }

  // Ubah bintang jadi kosong dan jalankan animasi menghilang halus
  btn.classList.remove('active');
  if (icon) icon.innerText = '☆';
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

// 5. Perbarui jumlah doa favorit & tampilkan pesan kosong jika tidak ada data
function updateFavoriteCount() {
  const jumlahKartu = document.querySelectorAll('.favorite-card').length;
  const countBadge = document.getElementById('favorite-count');
  const emptyState = document.getElementById('empty-state');

  if (countBadge) {
    countBadge.innerText = jumlahKartu + ' Doa';
    countBadge.style.display = jumlahKartu === 0 ? 'none' : 'inline-block';
  }

  if (emptyState) {
    emptyState.style.display = jumlahKartu === 0 ? 'block' : 'none';
  }
}

// Jalankan saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', tampilkanFavorit);
