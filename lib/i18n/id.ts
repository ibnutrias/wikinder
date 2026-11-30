/**
 * Indonesian UI strings for Wikinder.
 * Kept in one place so voice stays consistent and copy edits never touch logic.
 * Two separate settings: uiLang (interface) and articleLang (Wikipedia language).
 */
export const COPY = {
  wordmark: "Wikinder",
  appDescription:
    "Acak artikel Wikipedia dalam kartu yang bisa digeser. Simpan yang membuat penasaran, baca dengan tenang.",

  skipToContent: "Lompat ke konten",
  offline: "Kamu sedang offline. Kartu yang sudah dimuat tetap bisa digeser.",

  nav: {
    jelajah: "Jelajah",
    koleksi: "Koleksi",
    pengaturan: "Pengaturan",
    utama: "Navigasi utama",
    utamaLebar: "Navigasi utama, layar lebar",
  },

  umum: {
    tutup: "Tutup",
    batal: "Batal",
    simpan: "Simpan",
    hapus: "Hapus",
    buka: "Buka",
    kembali: "Kembali",
    berikutnya: "Berikutnya",
    menu: "Menu",
    pilih: "Pilih",
    cobaLagi: "Coba lagi",
    urungkan: "Urungkan",
    memuat: "Memuat…",
    tersimpan: "Tersimpan",
    aktif: "Aktif",
    dari: "dari",
  },

  deck: {
    bahasa: "Bahasa artikel",
    labelKartu: "Kartu artikel",
    ringkasan: "Ringkasan",
    bacaArtikel: "Baca artikel",
    sesiProgress: "Kemajuan sesi",
    kartuKe: (n: number, total: number) => `Kartu ${n} dari ${total}`,
    petunjuk: "Geser kartu, atau pakai tombol di bawah.",
    petunjukKeyboard:
      "Panah kiri melewati, panah kanan menyimpan, panah atas membaca, Z mengurungkan.",
    aksi: {
      lewati: "Lewati",
      simpan: "Simpan",
      baca: "Baca",
      urungkan: "Urungkan",
    },
    menu: "Aksi lain untuk kartu ini",
    bagikan: "Bagikan",
    bagikanTersalin: "Tautan disalin",
    bukaWikipedia: "Buka di Wikipedia",
    sembunyikan: "Sembunyikan artikel ini",
    sembunyikanBerhasil: "Artikel disembunyikan",
    disimpan: "Disimpan ke koleksi",
    dilewati: "Dilewati",
    sudahTersimpan: "Artikel ini sudah ada di koleksimu",
    semuaTersembunyi: "Semua kartu tersaring. Buka pengaturan untuk mengubah filter.",
  },

  sesi: {
    judul: "Sesi selesai",
    ringkasan: (n: number) => `${n} kartu sudah lewat. Ini yang tertinggal.`,
    dilihat: "Dilihat",
    disimpan: "Disimpan",
    dilewati: "Dilewati",
    mulaiBaru: "Mulai sesi baru",
    lihatKoleksi: "Lihat koleksi",
    catatanKecil: "Kartu yang kamu simpan menunggu di Koleksi.",
  },

  koleksi: {
    judul: "Koleksi",
    subjudul: "Yang kamu sisihkan untuk dibaca nanti.",
    tabIngin: "Ingin dibaca",
    tabSudah: "Sudah dibaca",
    kosongInginJudul: "Belum ada yang disimpan.",
    kosongInginPesan: "Geser kartu ke kanan untuk menyimpannya ke sini.",
    kosongSudahJudul: "Belum ada yang selesai.",
    kosongSudahPesan: "Tandai artikel selesai setelah membacanya, dan ia pindah ke sini.",
    mulaiJelajah: "Mulai jelajah",
    tersimpanPada: "Disimpan",
    menu: "Aksi untuk kartu ini",
    tandaiSelesai: "Tandai selesai",
    tandaiIngin: "Pindahkan ke ingin dibaca",
    hapus: "Hapus dari koleksi",
    dihapus: "Dihapus dari koleksi",
    jumlah: (n: number) => `${n} artikel`,
  },

  reader: {
    kembali: "Kembali",
    daftarIsi: "Daftar isi",
    tampilan: "Tampilan",
    aksiLain: "Aksi lain",
    simpan: "Simpan",
    tandaiSelesai: "Tandai selesai",
    sudahDibaca: "Sudah dibaca",
    disimpan: "Disimpan ke koleksi",
    ditandaiSelesai: "Ditandai sudah dibaca",
    menitBaca: (n: number) => `${n} menit baca`,
    diubah: (tanggal: string) => `Diubah ${tanggal}`,
    bukaSemua: "Buka semua",
    tutupSemua: "Tutup semua",
    bukaBagian: (judul: string) => `Buka bagian “${judul}”`,
    tutupBagian: (judul: string) => `Tutup bagian “${judul}”`,
    lanjutBaca: (bagian: string) => `Lanjutkan dari "${bagian}"`,
    lanjutBacaPesan: "Kamu berhenti di bagian ini terakhir kali.",
    lanjutkan: "Lanjutkan",
    mulaiAwal: "Mulai dari awal",
    sorot: "Sorot paragraf",
    sorotan: "Sorotan",
    sorotanKosong: "Belum ada sorotan. Tekan lama sebuah paragraf untuk menandainya.",
    hapusSorotan: "Hapus sorotan",
    sorotanDihapus: "Sorotan dihapus",
    sitasi: "Salin sitasi",
    sitasiJudul: "Salin sitasi",
    sitasiTeks: "Teks polos",
    sitasiApa: "APA ringkas",
    sitasiTersalin: "Sitasi disalin",
    sitasiGagal: "Tidak bisa menyalin. Pilih teksnya secara manual.",
    lisensi: "Lisensi CC BY-SA 4.0",
    bagikan: "Bagikan",
    tautanTersalin: "Tautan disalin",
    bukaWikipedia: "Buka di Wikipedia",
    bacaNyaring: "Baca nyaring",
    putar: "Putar",
    jeda: "Jeda",
    hentikan: "Hentikan",
    kecepatan: "Kecepatan",
    suaraTiada: "Belum ada suara untuk bahasa ini di perangkatmu.",
    berikutnya: "Lanjut ke artikel acak",
    keKoleksi: "Buka koleksi",
    atribusi:
      "Teks dari Wikipedia, berlisensi CC BY-SA 4.0. Wikinder bukan produk resmi Wikimedia.",
    lihatSumber: "Lihat artikel asli",
    progresBaca: "Progres baca",
    tandaiPrompt: "Tandai artikel ini sudah dibaca?",
    tandaiYa: "Tandai selesai",
    tandaiTidak: "Nanti",
    tampilanPanel: "Atur tampilan bacaan",
    pratinjau: "Contoh teks",
    kembalikan: "Kembalikan bawaan",
    ukuranTeks: "Ukuran teks",
    jenisHuruf: "Jenis huruf",
    serif: "Serif",
    sans: "Sans",
    tinggiBaris: "Tinggi baris",
    rapat: "Rapat",
    nyaman: "Nyaman",
    lapang: "Lapang",
    lebarBaca: "Lebar baca",
    sempit: "Sempit",
    normal: "Normal",
    lebar: "Lebar",
    tema: "Tema",
    navigasiSeksi: "Bagian berikutnya",
    pintasan: "Pintasan keyboard",
    pintasanDaftar: [
      { kunci: "j / k", aksi: "Bagian berikutnya / sebelumnya" },
      { kunci: "t", aksi: "Buka daftar isi" },
      { kunci: "a", aksi: "Buka panel tampilan" },
      { kunci: "s", aksi: "Simpan artikel" },
      { kunci: "?", aksi: "Tampilkan pintasan" },
      { kunci: "Esc", aksi: "Tutup panel atau kembali" },
    ],
    tanpaSeksi: "Artikel ini belum punya bagian. Ringkasannya ada di atas.",
    bagian: "bagian",
    modeFokus: "Mode fokus",
    gambarArtikel: "Gambar artikel",
    perbesarGambar: "Perbesar gambar",
  },

  pengaturan: {
    judul: "Pengaturan",
    subjudul: "Sesuaikan cara membaca, bukan isinya.",
    indeks: "Bagian pengaturan",
    tampilan: "Tampilan",
    jelajah: "Jelajah",
    membaca: "Membaca",
    aksesibilitas: "Gerak dan aksesibilitas",
    data: "Data",
    tentang: "Tentang",
    bahasaBagian: "Bahasa",
    bahasaBagianBantuan: "Tampilan aplikasi dan Wikipedia yang kamu baca.",
    situs: "Bahasa aplikasi",
    situsBantuan: "Mengubah menu, label, dan teks bantuan.",

    tema: "Tema",
    temaBantuan: "Ikuti sistem, atau pilih satu suasana.",
    temaNama: {
      system: "Sistem",
      terang: "Terang",
      gelap: "Gelap",
      sepia: "Sepia",
      kontras: "Kontras",
    } as Record<string, string>,
    ukuranTeks: "Ukuran teks bacaan",
    jenisHuruf: "Jenis huruf bacaan",
    tinggiBaris: "Tinggi baris",
    lebarBaca: "Lebar baca",
    pratinjau: "Pratinjau langsung",
    ukuranNama: {
      0: "Kecil",
      1: "Sedang",
      2: "Besar",
      3: "Lebih besar",
      4: "Terbesar",
    } as Record<number, string>,

    bahasa: "Bahasa artikel",
    bahasaBantuan: "Dipakai untuk kartu acak.",
    hanyaBergambar: "Hanya artikel bergambar",
    hanyaBergambarBantuan:
      "Kartu tanpa gambar tetap tersedia bila opsi ini mati.",
    jumlahKartu: "Kartu per sesi",
    getaran: "Getaran saat menggeser",
    getaranBantuan: "Getar singkat saat kartu digeser.",
    getaranTiada: "Tidak tersedia di perangkat ini — perangkat tidak mendukung getaran.",
    petunjukGestur: "Tampilkan lagi petunjuk gestur",
    petunjukGesturBantuan: "Menampilkan petunjuk geser di dek sampai kamu memakainya.",
    petunjukDinyalakan: "Petunjuk gestur akan muncul lagi",

    bukaSemua: "Buka semua bagian",
    bukaSemuaBantuan: "Bagian yang panjang langsung terbuka saat halaman dimuat.",
    daftarIsiDesktop: "Daftar isi samping di layar lebar",
    daftarIsiDesktopBantuan: "Tampilkan rail daftar isi di samping teks.",
    daftarIsiDesktopSempit:
      "Tidak tersedia di perangkat ini: layarnya terlalu sempit untuk panel samping. Pakai tombol daftar isi di header artikel.",
    lanjutkan: "Tawarkan lanjutkan membaca",
    lanjutkanBantuan: "Menampilkan tawaran kembali ke posisi terakhir.",
    kecepatanBaca: "Kecepatan baca nyaring",

    gerak: "Gerak",
    gerakBantuan: "Kurangi animasi, atau ikuti pengaturan sistem.",
    gerakNama: {
      system: "Ikuti sistem",
      reduce: "Kurangi",
      full: "Penuh",
    } as Record<string, string>,
    kontras: "Kontras tinggi",
    kontrasBantuan: "Memakai tema Kontras: hitam, putih, dan biru tua.",
    animasi: "Animasi",
    animasiBantuan: "Matikan untuk pengalaman tanpa gerak.",
    targetSentuh: "Ukuran target sentuh",
    targetSentuhBantuan: "Target besar menambah tinggi tombol.",
    targetNama: {
      normal: "Normal",
      besar: "Besar",
    } as Record<string, string>,

    hapusRiwayat: "Hapus riwayat artikel",
    hapusRiwayatBantuan: (n: number) => `${n} artikel pernah dilihat.`,
    hapusKoleksi: "Hapus koleksi",
    hapusKoleksiBantuan: (n: number) => `${n} artikel tersimpan.`,
    resetSemua: "Reset semua data",
    resetSemuaBantuan:
      "Koleksi, riwayat, sorotan, dan pengaturan di perangkat ini.",

    konfirmasiHapus: (n: number) => `Hapus ${n} artikel tersimpan`,
    konfirmasiRiwayat: (n: number) => `Hapus ${n} riwayat`,
    konfirmasiReset: "Hapus semua data Wikinder",
    konfirmasiPesan: "Tindakan ini tidak bisa dibatalkan.",
    terhapus: "Data dihapus",
    urungkan: "Urungkan",
    dikembalikan: "Dikembalikan",

    tentangIsi:
      "Wikinder bukan produk resmi Wikimedia. Konten berasal dari Wikipedia dan berlisensi CC BY-SA 4.0.",
    lisensi: "Baca lisensi CC BY-SA 4.0",
    versi: "Versi",
    pintasan: "Pintasan keyboard",
  },

  onboarding: {
    label: "Selamat datang di Wikinder",
    skip: "Lewati",
    lewatiTur: "Lewati tur",
    kembali: "Kembali",
    lanjut: "Lanjutkan",
    mulai: "Mulai jelajah",
    langkah: (n: number, total: number) => `Langkah ${n} dari ${total}`,
    masuk: {
      judul: "Wikipedia, satu kartu setiap kali.",
      pesan:
        "Pilih bahasa untuk aplikasi dan artikel yang ingin kamu jelajahi. Keduanya bisa diubah nanti.",
      situs: "Bahasa aplikasi",
      artikel: "Artikel Wikipedia",
    },
    tur: {
      judul: "Tur singkat",
      pesan:
        "Setiap gerakan diputar sebentar, lalu berlanjut ke gerakan berikutnya. Ketuk langkah untuk melihatnya lagi.",
      petunjukLangkah: "Putar ulang langkah",
      sentuh: {
        label: "Sentuh",
        judul: "Di ponsel atau tablet",
        pil: {
          kanan: "Geser kanan",
          kiri: "Geser kiri",
          ketuk: "Ketuk",
        },
        geserKanan: {
          judul: "Geser kanan untuk menyimpan",
          pesan:
            "Tarik kartu ke kanan sampai cap Simpan muncul, lalu lepaskan. Kartu masuk ke Koleksi.",
        },
        geserKiri: {
          judul: "Geser kiri untuk melewati",
          pesan:
            "Tarik ke kiri lalu lepaskan untuk melewati. Urungkan selalu bisa mengembalikan kartu.",
        },
        ketuk: {
          judul: "Ketuk untuk membaca artikel lengkap",
          pesan:
            "Kartu membesar menjadi artikel penuh. Panah kembali membawamu ke kartu yang sama.",
        },
        tombol: {
          judul: "Tombol juga bisa dipakai",
          pesan: "Simpan, Lewati, dan Baca selalu ada di bawah layar.",
        },
      },
      komputer: {
        label: "Mouse & keyboard",
        judul: "Di komputer",
        pil: {
          klik: "Klik",
          panah: "Tombol panah",
          urungkan: "Urungkan",
        },
        klik: {
          judul: "Klik untuk membaca",
          pesan:
            "Klik di mana saja pada kartu, atau tekan Enter, untuk membuka artikel penuh.",
        },
        panah: {
          judul: "Satu tombol untuk satu aksi",
          pesan: "→ menyimpan, ← melewati, ↑ membaca. Z mengembalikan kartu terakhir.",
        },
        urungkan: {
          judul: "Urungkan aksi apa pun",
          pesan: "Tekan Z atau klik Urungkan. Kartu kembali tepat ke posisinya.",
        },
        tombol: {
          judul: "Tombol juga bisa diklik",
          pesan: "Simpan, Lewati, dan Baca cukup satu klik di bagian bawah.",
        },
      },
    },
    siap: {
      judul: "Semua siap.",
      pesan:
        "Artikel tersimpan menunggu di Koleksi. Bahasa, tema, dan pengaturan membaca ada di Pengaturan.",
    },
  },

  error: {
    judul: "Halaman ini tidak bisa dibuka.",
    pesan: "Wikipedia tidak menjawab dengan lengkap. Coba lagi, atau kembali ke Jelajah.",
    tidakDitemukanJudul: "Artikel tidak ditemukan.",
    tidakDitemukanPesan:
      "Halaman ini mungkin sudah berpindah atau judulnya berubah.",
    keJelajah: "Kembali ke Jelajah",
    keKoleksi: "Buka Koleksi",
  },
} as const;

/** Language tag for the interface (uiLang). */
export type UiLang = "en" | "id";

/** Allowlisted Wikipedia article languages. */
export type ArticleLang = "en" | "id";

/** Full copy type. */
export type Copy = typeof COPY;