/* =====================================================================
   YG STUDIO — script.js
   Semua isi website diatur di BAGIAN 0–8 di bawah ini.
   Semua FOTO diatur di index.html, paling bawah (blok "PENGATURAN FOTO").
   Cukup ganti teks / link / nama file foto, tidak perlu mengubah HTML.
   ===================================================================== */

/* ====== 0. FOTO ======
   SEMUA FOTO DIATUR DI index.html, blok "PENGATURAN FOTO" di paling bawah.
   Di file ini tidak perlu mengubah nama foto lagi.                          */
const FOLDER = window.FOLDER_FOTO != null ? window.FOLDER_FOTO : "img/";
const FOTO = window.FOTO_UTAMA || {};

/* ====== 1. KONTAK & SOSIAL MEDIA ====== */
const CONFIG = {
  whatsapp: "6281260331361",            // format 62..., tanpa + dan spasi
  whatsappTampil: "+62 812-6033-1361",
  instagram: "yg_stud1o",               // username IG tanpa @
  igPosts: "",                          // isi angka asli, mis. "120" (kosongkan = disembunyikan)
  igFollowers: "",                      // isi angka asli, mis. "2.300"
  facebook: "yehezkiel_gtgs",           // username Facebook (ganti dengan username HALAMAN studio)
  facebookUrl: "",                      // opsional: link lengkap halaman FB studio (menggantikan username di atas)
  fbCover: "",                          // opsional: foto sampul Facebook, mis. "img/cover-fb.jpg"
  facebookTampil: "YG STUDIO",
  youtube: "@YGSTUD1O",
  tiktok: "",                           // isi "@username" kalau punya TikTok (kosong = disembunyikan)
  alamat: "Ruko Komplek Lahi Raja Munthe",
  pesanDefault: "Halo YG STUDIO, saya ingin bertanya tentang layanan kalian."
};

/* ====== 2. PROMO NATAL & TAHUN BARU ======
   aktif:false  → semua tampilan promo otomatis hilang (setelah musim promo)
   berakhir     → batas hitung mundur (format tahun-bulan-tanggal jam)        */
const PROMO = {
  aktif: true,
  berakhir: "2027-01-05T23:59:59+07:00",
  intro: "Paket spesial musim Natal & Tahun Baru",
  items: [
    { name:"Foto Natal", for:"Keluarga, gereja & komunitas",
      hl:{ t:"Foto sepuasnya", s:"Semua foto langsung diedit" },
      spec:[["Fotografer","1 orang"],["Liputan","Full acara"],["Lokasi","Rumah / gereja"],["Foto Edit","Semua foto (all in)"],["Semua File Asli",true]],
      perks:[] },
    { name:"Video Cinematic Natal", for:"Perayaan Natal keluarga & gereja",
      hl:{ t:"Film cinematic Natal", s:"Durasi 2–3 menit" },
      spec:[["Videografer","1 orang"],["Liputan","Full acara"],["Resolusi","4K"],["Musik Berlisensi",true]],
      perks:["Bonus teaser 30 detik untuk Reels/TikTok"] },
    { name:"Live Natal 1 Kamera", for:"Ibadah & perayaan kecil",
      hl:{ t:"Tayang langsung HD", s:"1 kamera · 1 platform" },
      spec:[["Kamera","1 kamera"],["Platform","YouTube / FB / IG"],["Overlay Tema Natal",true],["Rekaman Full HD",true]],
      perks:["GRATIS overlay & countdown tema Natal"] },
    { name:"Live Natal 2 Kamera", for:"Ibadah Natal & KKR",
      hl:{ t:"2 angle bergantian", s:"Wide + close-up" },
      spec:[["Kamera","2 kamera"],["Platform","1 platform"],["Audio Mixer",true],["Overlay Tema Natal",true],["Rekaman Full HD",true]],
      perks:["GRATIS overlay & countdown tema Natal","Lower third nama pengkhotbah / pengisi acara"] },
    { name:"Live Natal 3 Kamera", for:"Perayaan Natal besar & tahun baru", badge:"Favorit",
      hl:{ t:"Seperti siaran TV", s:"3 kamera · multi-platform" },
      spec:[["Kamera","3 kamera"],["Platform","Hingga 2 sekaligus"],["Audio Mixer",true],["Overlay Tema Natal",true],["Rekaman Tiap Kamera",true]],
      perks:["GRATIS overlay & countdown tema Natal","GRATIS video highlight 1 menit"] },
    { name:"All In Natal: Foto + Video", for:"Abadikan Natal lengkap",
      hl:{ t:"Foto sepuasnya + film cinematic", s:"Semua foto diedit · film 2–3 menit" },
      spec:[["Foto","1 fotografer · semua diedit"],["Video","Cinematic 2–3 menit"],["Semua File Asli",true]],
      perks:["Lebih hemat dibanding pesan terpisah"] },
    { name:"All In Natal: Foto + Video + Live", for:"Gereja, komunitas & perayaan besar", badge:"Paling Hemat", deal:true,
      hl:{ t:"Semua kebutuhan Natal", s:"Foto + cinematic + live" },
      spec:[["Foto","Sepuasnya · semua diedit"],["Video","Cinematic 3 menit"],["Live","Pilih 1 / 2 / 3 kamera"],["Semua File Asli",true]],
      perks:["Hemat paling besar di musim promo","GRATIS overlay & countdown tema Natal","GRATIS teaser Reels H+1","Prioritas jadwal 24–31 Desember"] },
  ]
};

/* ====== 2b. COMING SOON ======
   true  → bagian itu tampil sebagai "Segera hadir" (isi aslinya disembunyikan, tidak dihapus)
   false → bagian itu tampil normal lagi. Cukup ubah true/false, tidak perlu mengubah yang lain. */
const SOON = { galeri:true, portfolio:true, paket:true };

/* Foto yang ditampilkan DI DALAM kartu "Segera hadir" (tanpa fitur filter / klik).
   true  = foto tampil utuh (tidak terpotong) di kartu Segera hadir
   false = kartu hanya berisi kotak abu-abu seperti semula */
const SOON_FOTO = { galeri:true, portfolio:true };

/* ====== 2c. FORM BOOKING MODE NATAL ======
   Berlaku selama PROMO.aktif = true. Ubah ke false untuk mengembalikan pilihan lengkap. */
const FORM_NATAL = {
  acara: true,     // "Rencana Acara" hanya berisi pilihan Natal (daftar di bawah)
  layanan: true,   // "Layanan" hanya Promo Natal & Tahun Baru (otomatis terpilih)
  pilihanAcara: ["Ibadah / Perayaan Natal", "Natal Keluarga", "Natal Sekolah / Kantor / Komunitas"]
};

/* ====== 3. PAKET ======
   img    : nama file foto paket di folder img/paket/ (promo: img/promo/)
   hl     : kotak sorotan di atas tabel  { t: judul, s: keterangan }
   spec   : [judul baris, isi]  — isi boleh teks, true (✓) atau false (✗)
   perks  : daftar keuntungan
   badge  : label pojok; hot:true = disorot; deal:true = kartu BIG DEAL emas   */
const SEPUASNYA = n => ({ t:"Foto sepuasnya", s:`${n} foto terbaik diedit` });
const PAKET = {
  foto: {
    label:"Foto", icon:"fa-camera",
    intro:"Semua paket foto: jepret sepuasnya, kamu tinggal pilih foto terbaik untuk diedit.",
    items:[
      { name:"Portrait Session 2 Jam", for:"Wisuda, keluarga, couple, profil",
        hl:SEPUASNYA(25),
        spec:[["Durasi","2 jam"],["Fotografer","1 orang"],["Lokasi","Ditentukan client"],["Foto Edit","25 foto"],["Semua File Asli",true]],
        perks:["Bebas ganti outfit selama sesi","Arahan gaya dari fotografer"] },
      { name:"Portrait Tambahan +2 Jam", for:"Perpanjangan sesi portrait", badge:"Add-on",
        hl:{ t:"Tambah 2 jam sesi", s:"+20 foto edit" },
        spec:[["Durasi","+2 jam (total 4 jam)"],["Lokasi","Bisa pindah lokasi"],["Foto Edit","+20 foto"],["Semua File Asli",true]],
        perks:["Cocok untuk 2 lokasi / 2 konsep berbeda"] },
      { name:"Product Shoot", for:"UMKM, katalog, menu",
        hl:{ t:"Foto sepuasnya", s:"20 foto edit per produk" },
        spec:[["Fotografer","1 orang"],["Durasi","Per produk"],["Foto Edit","20 foto / produk"],["Lokasi","Studio"],["Semua File Asli",true]] },
      { name:"Prewedding", for:"Pasangan sebelum menikah", badge:"Populer", hot:true,
        hl:SEPUASNYA(100),
        spec:[["Fotografer","2 orang"],["Lokasi","2 lokasi"],["Foto Edit","100 foto"],["Album Cetak","10 halaman"],["Semua File Asli",true]],
        perks:["Konsep & moodboard gratis","GRATIS 1 cetak 16R + frame"] },
      { name:"MBS (Lamaran Adat)", for:"Acara MBS / lamaran adat",
        hl:SEPUASNYA(80),
        spec:[["Fotografer","2 orang"],["Liputan","Full acara"],["Foto Edit","80 foto"],["Album Cetak","10 halaman"],["Semua File Asli",true]],
        perks:["Dokumentasi seluruh prosesi adat","Foto keluarga besar lengkap"] },
      { name:"Wedding Akad & Adat", for:"Pernikahan 2 hari (akad + adat)",
        hl:SEPUASNYA(250),
        spec:[["Fotografer","3 orang"],["Liputan","2 hari: akad & adat"],["Foto Edit","250 foto"],["Album Cetak","20 halaman"],["Semua File Asli",true]],
        perks:["Foto keluarga per rombongan","Preview 20 foto H+3"] },
      { name:"Big Deal Wedding Foto", for:"Prewedding + MBS + Akad + Adat", badge:"Big Deal", deal:true,
        hl:{ t:"Foto sepuasnya di 4 acara", s:"450+ foto terbaik diedit" },
        spec:[["Rangkaian","Prewed · MBS · Akad · Adat"],["Fotografer","Hingga 3 orang"],["Foto Edit","450+ foto"],["Album","Premium 30 hal + box"],["Semua File Asli",true]],
        perks:["Jauh lebih hemat dibanding pesan terpisah","GRATIS foto kanvas 40×60 + frame","GRATIS 2 cetak 16R","Bonus sesi foto keluarga 1 jam","Prioritas jadwal & editing"] },
      { name:"Foto Event Sekolah", for:"Pelepasan, wisuda, pensi, class meeting",
        hl:SEPUASNYA(150),
        spec:[["Fotografer","2 orang"],["Liputan","Full acara"],["Foto Edit","150 foto"],["Foto per Kelas",true],["Semua File Asli",true]],
        perks:["Link galeri online untuk dibagikan ke siswa & orang tua"] },
      { name:"Foto Event Besar", for:"Konser, festival, seminar, acara kantor",
        hl:SEPUASNYA(200),
        spec:[["Fotografer","3 orang"],["Liputan","Full acara"],["Foto Edit","200 foto"],["Same-day Preview","20 foto"],["Semua File Asli",true]],
        perks:["Foto siap posting di hari yang sama"] },
    ]
  },
  video: {
    label:"Video", icon:"fa-video",
    intro:"Film cinematic untuk setiap rangkaian acara, dari MBS sampai pesta adat.",
    items:[
      { name:"Cinematic MBS", for:"Acara MBS / lamaran adat",
        hl:{ t:"Film cinematic MBS", s:"Highlight 3–5 menit" },
        spec:[["Videografer","2 orang"],["Liputan","Full acara"],["Hasil","Highlight + full dokumentasi"],["Resolusi","4K"],["Musik Berlisensi",true],["Revisi","2x"]] },
      { name:"Cinematic Prewedding", for:"Pasangan",
        hl:{ t:"Cerita cinta kalian", s:"Film 3–4 menit" },
        spec:[["Videografer","2 orang"],["Lokasi","2 lokasi"],["Hasil","Film 3–4 menit"],["Resolusi","4K"],["Musik Berlisensi",true],["Revisi","2x"]],
        perks:["Konsep cerita & storyboard gratis"] },
      { name:"Cinematic Wedding (Akad)", for:"Akad / pemberkatan", badge:"Populer", hot:true,
        hl:{ t:"Film cinematic akad", s:"Highlight 4–6 menit" },
        spec:[["Videografer","2 orang"],["Liputan","Full akad"],["Hasil","Highlight + full akad"],["Resolusi","4K"],["Musik Berlisensi",true],["Revisi","2x"]] },
      { name:"Cinematic Pesta Adat", for:"Pesta adat",
        hl:{ t:"Film cinematic adat", s:"Highlight 5–7 menit" },
        spec:[["Videografer","2 orang"],["Liputan","Full acara adat"],["Hasil","Highlight + full dokumentasi"],["Resolusi","4K"],["Musik Berlisensi",true],["Revisi","2x"]] },
      { name:"Big Deal Cinematic", for:"Prewedding + MBS + Akad + Adat", badge:"Big Deal", deal:true,
        hl:{ t:"4 film + 1 The Wedding Film", s:"Rangkuman 8–10 menit" },
        spec:[["Rangkaian","Prewed · MBS · Akad · Adat"],["Videografer","2–3 orang"],["Hasil","4 highlight + film utama"],["Resolusi","4K"],["Revisi","3x"]],
        perks:["Jauh lebih hemat dibanding pesan terpisah","GRATIS teaser 1 menit H+3 untuk sosmed","GRATIS flashdisk custom + box kayu","Bonus drone untuk acara adat","Prioritas editing"] },
      { name:"Video Event Sekolah", for:"Pelepasan, wisuda, pensi",
        hl:{ t:"Aftermovie sekolah", s:"3–5 menit + dokumentasi" },
        spec:[["Videografer","2 orang"],["Liputan","Full acara"],["Hasil","Aftermovie + full acara"],["Resolusi","Full HD / 4K"],["Revisi","2x"]],
        perks:["Bonus teaser Reels untuk akun sekolah"] },
      { name:"Video Event Besar", for:"Konser, festival, seminar",
        hl:{ t:"Aftermovie event", s:"2–4 menit" },
        spec:[["Videografer","2–3 orang"],["Liputan","Full acara"],["Hasil","Aftermovie + highlight sosmed"],["Resolusi","4K"],["Revisi","2x"]] },
      { name:"Reels / TikTok", for:"Konten brand & UMKM",
        hl:{ t:"Siap upload", s:"3 video vertikal 30–60 detik" },
        spec:[["Videografer","1 orang"],["Hasil","3 video"],["Resolusi","Full HD"],["Musik Berlisensi",true],["Revisi","1x"]] },
      { name:"Company Profile", for:"Perusahaan & instansi",
        hl:{ t:"Video profil profesional", s:"3–5 menit" },
        spec:[["Videografer","2 orang"],["Produksi","1–2 hari"],["Hasil","Video 3–5 menit"],["Resolusi","4K"],["Revisi","3x"]] },
    ]
  },
  live: {
    label:"Live Streaming", icon:"fa-tower-broadcast",
    intro:"Pilih jumlah kamera sesuai acara. Makin banyak kamera, makin seperti siaran TV.",
    items:[
      { name:"Live 1 Kamera", for:"Ibadah, syukuran, acara kecil",
        hl:{ t:"Siaran HD stabil", s:"1 kamera · 1 platform" },
        spec:[["Kamera","1 kamera"],["Platform","YouTube / FB / IG"],["Overlay Nama Acara",true],["Audio Mixer",false],["Rekaman Full HD",true],["Operator","1 orang"]],
        perks:["Praktis & hemat","Link siaran siap dibagikan H-1"] },
      { name:"Live 2 Kamera", for:"Pemberkatan, MBS, seminar",
        hl:{ t:"2 angle bergantian", s:"Wide + close-up" },
        spec:[["Kamera","2 kamera"],["Platform","1 platform"],["Overlay Nama Acara",true],["Audio Mixer",true],["Rekaman Full HD",true],["Operator","2 orang"]],
        perks:["Ekspresi & detail acara lebih terlihat","Lower third nama mempelai / pembicara"] },
      { name:"Live 3 Kamera", for:"Wedding, pesta adat, konser", badge:"Populer", hot:true,
        hl:{ t:"Seperti siaran TV", s:"3 kamera · 2 platform" },
        spec:[["Kamera","3 kamera"],["Platform","Hingga 2 sekaligus"],["Overlay Custom",true],["Audio Mixer",true],["Rekaman Tiap Kamera",true],["Operator","3 orang"]],
        perks:["Overlay custom sesuai tema acara","Rekaman tiap kamera diberikan","Backup internet"] },
      { name:"Big Deal Live 2 Hari", for:"Akad + pesta adat", badge:"Big Deal", deal:true,
        hl:{ t:"3 kamera selama 2 hari", s:"Multi-streaming hingga 3 platform" },
        spec:[["Kamera","3 kamera"],["Durasi","2 hari acara"],["Platform","Hingga 3 sekaligus"],["Audio Mixer",true],["Rekaman Tiap Kamera",true]],
        perks:["Jauh lebih hemat dibanding pesan per hari","GRATIS video highlight 1 menit","GRATIS desain overlay & countdown","Backup internet ganda"] },
    ]
  },
  allin: {
    label:"All In", icon:"fa-layer-group",
    intro:"Foto, video, dan live dalam satu paket. Satu tim, satu koordinasi, lebih hemat.",
    items:[
      { name:"All In Wedding", for:"Akad & adat (2 hari)",
        hl:{ t:"Foto + film cinematic", s:"Untuk akad & adat" },
        spec:[["Foto","Sepuasnya · 250 edit"],["Video","Cinematic akad + adat"],["Live",false],["Album","20 halaman"],["Semua File Asli",true]],
        perks:["Satu tim untuk semua dokumentasi","Lebih hemat dibanding pesan terpisah"] },
      { name:"All In Wedding + Live", for:"Akad & adat (2 hari)", badge:"Populer", hot:true,
        hl:{ t:"Foto + cinematic + live", s:"Keluarga jauh ikut menyaksikan" },
        spec:[["Foto","Sepuasnya · 250 edit"],["Video","Cinematic akad + adat"],["Live","3 kamera"],["Album","20 halaman"],["Semua File Asli",true]],
        perks:["GRATIS overlay custom nama mempelai","Rekaman live diberikan full"] },
      { name:"All In Big Deal Wedding", for:"Prewed + MBS + Akad + Adat", badge:"Big Deal", deal:true,
        hl:{ t:"Semua acara, semua layanan", s:"Foto + cinematic + live" },
        spec:[["Rangkaian","Prewed · MBS · Akad · Adat"],["Foto","Sepuasnya · 450+ edit"],["Video","4 film + The Wedding Film"],["Live","3 kamera (akad & adat)"],["Album","Premium 30 hal + box"]],
        perks:["Penawaran paling besar dari YG STUDIO","GRATIS kanvas 40×60 + 2 cetak 16R","GRATIS teaser 1 menit H+3","GRATIS undangan digital","Prioritas jadwal & editing"] },
      { name:"All In Pelepasan Sekolah", for:"Pelepasan, wisuda & perpisahan",
        hl:{ t:"Foto + aftermovie + live", s:"Orang tua bisa menonton dari rumah" },
        spec:[["Foto","Sepuasnya · 200 edit"],["Video","Aftermovie 3–5 menit"],["Live","2 kamera"],["Foto per Kelas",true],["Galeri Online",true]],
        perks:["Bonus teaser Reels untuk akun sekolah","Link galeri untuk semua siswa"] },
      { name:"All In Event Besar", for:"Konser, festival, seminar, gathering",
        hl:{ t:"Foto + aftermovie + live", s:"Dokumentasi lengkap event" },
        spec:[["Foto","Sepuasnya · 250 edit"],["Video","Aftermovie + highlight"],["Live","3 kamera"],["Same-day Preview",true],["Semua File Asli",true]] },
      { name:"Foto + Live Syukuran", for:"Ibadah, syukuran, ulang tahun",
        hl:{ t:"Foto + live 1 kamera", s:"Hemat untuk acara keluarga" },
        spec:[["Foto","Sepuasnya · 80 edit"],["Video",false],["Live","1 kamera"],["Semua File Asli",true]] },
    ]
  },
  desain: {
    label:"Desain", icon:"fa-pen-nib",
    intro:"Identitas visual yang konsisten dan bikin brand gampang diingat.",
    items:[
      { name:"Social Media Kit", for:"Feed & story Instagram",
        spec:[["Konsep Awal","2 opsi"],["Revisi","3x"],["Jumlah Desain","12 konten"],["File Master",true],["Panduan Brand",false],["Siap Cetak",false]] },
      { name:"Logo & Branding", for:"Usaha baru & rebranding", badge:"Populer", hot:true,
        spec:[["Konsep Awal","3 opsi"],["Revisi","5x"],["Jumlah Desain","Logo + 5 aset"],["File Master",true],["Panduan Brand",true],["Siap Cetak",true]] },
      { name:"Undangan Digital", for:"Wedding, MBS, ulang tahun",
        spec:[["Konsep Awal","2 opsi"],["Revisi","3x"],["Jumlah Desain","1 desain + animasi"],["File Master",true],["Panduan Brand",false],["Siap Cetak",false]] },
      { name:"Desain Cetak", for:"Banner, poster, brosur",
        spec:[["Konsep Awal","2 opsi"],["Revisi","3x"],["Jumlah Desain","Per item"],["File Master",true],["Panduan Brand",false],["Siap Cetak",true]] },
    ]
  },
  website: {
    label:"Website", icon:"fa-code", isNew:true,
    intro:"Layanan baru! Website cepat, rapi di HP, dan terhubung langsung ke WhatsApp.",
    items:[
      { name:"Landing Page", for:"Promo produk / event", badge:"New", red:true,
        spec:[["Jumlah Halaman","1 halaman"],["Desain Responsif",true],["Domain & Hosting","Tahun pertama"],["Tombol WhatsApp",true],["Admin Edit Konten",false],["Waktu Pengerjaan","± 5 hari"]] },
      { name:"Company Profile", for:"Perusahaan & UMKM", badge:"Populer", hot:true,
        spec:[["Jumlah Halaman","Hingga 6"],["Desain Responsif",true],["Domain & Hosting","Tahun pertama"],["Tombol WhatsApp",true],["Admin Edit Konten",true],["Waktu Pengerjaan","± 14 hari"]] },
      { name:"Toko Online", for:"Jualan via website",
        spec:[["Jumlah Halaman","Tidak terbatas"],["Desain Responsif",true],["Domain & Hosting","Tahun pertama"],["Katalog Produk",true],["Admin Edit Konten",true],["Waktu Pengerjaan","± 21 hari"]] },
      { name:"Website Undangan", for:"Wedding & acara",
        spec:[["Jumlah Halaman","1 halaman"],["Desain Responsif",true],["Domain & Hosting","Subdomain"],["Tombol WhatsApp",true],["RSVP Tamu",true],["Waktu Pengerjaan","± 3 hari"]] },
    ]
  }
};

/* foto kartu paket & promo → diatur di index.html (bagian bawah → "4. FOTO KARTU PAKET & PROMO") */
(function(){
  const FP = window.FOTO_PAKET || {};
  PROMO.items.forEach(p => { p.img = (FP.promo || {})[p.name] || ""; });
  Object.entries(PAKET).forEach(([k, c]) => c.items.forEach(p => { p.img = (FP[k] || {})[p.name] || ""; }));
})();

/* ====== 4. GALERI ======
   Foto, judul, kategori, dan ukuran galeri diatur di index.html (bagian bawah → "2. FOTO GALERI"). */
const GALERI = window.FOTO_GALERI || [];

/* ====== 5. PORTFOLIO ======
   P(jenis, judul, klien, tahun, foto, linkYouTubeEmbed)
   jenis: foto | video | live | desain | website
   foto kosong "" = gambar contoh otomatis; video embed: "https://www.youtube.com/embed/ID" */
const P = (type, title, client, year, img = "", video = "") => ({ type, title, client, year, img, video });
const PORTFOLIO = [
  // ---- FOTO (20)
  P("foto","Wedding Akad & Adat","Klien Wedding","2026"),
  P("foto","MBS Keluarga Besar","Klien MBS","2026"),
  P("foto","Prewedding Pegunungan","Klien Prewedding","2026"),
  P("foto","Pesta Adat","Klien Wedding","2026"),
  P("foto","Pemberkatan Gereja","Klien Wedding","2026"),
  P("foto","Prewedding Danau","Klien Prewedding","2026"),
  P("foto","Pelepasan SMA","Sekolah","2026"),
  P("foto","Wisuda Universitas","Klien Wisuda","2026"),
  P("foto","Portrait Keluarga","Klien Keluarga","2026"),
  P("foto","Couple Session","Klien Couple","2026"),
  P("foto","Product Shoot Kopi","UMKM Kopi","2025"),
  P("foto","Product Skincare","Brand Lokal","2025"),
  P("foto","Menu Restoran","Restoran","2025"),
  P("foto","Sweet Seventeen","Klien Ulang Tahun","2025"),
  P("foto","Seminar Nasional","Instansi","2025"),
  P("foto","Konser Musik","Event Organizer","2025"),
  P("foto","Ibadah Natal","Gereja","2025"),
  P("foto","Maternity Session","Klien Keluarga","2025"),
  P("foto","Pensi Sekolah","Sekolah","2025"),
  P("foto","Corporate Gathering","Perusahaan","2025"),
  // ---- VIDEO (20)
  P("video","Cinematic Wedding Akad","Klien Wedding","2026"),
  P("video","Cinematic MBS","Klien MBS","2026"),
  P("video","Cinematic Pesta Adat","Klien Wedding","2026"),
  P("video","Cinematic Prewedding","Klien Prewedding","2026"),
  P("video","The Wedding Film","Klien Big Deal","2026"),
  P("video","Aftermovie Pelepasan","Sekolah","2026"),
  P("video","Teaser Wedding 1 Menit","Klien Wedding","2026"),
  P("video","Aftermovie Konser","Event Organizer","2026"),
  P("video","Company Profile","Perusahaan","2026"),
  P("video","Reels Produk UMKM","UMKM","2026"),
  P("video","Cinematic Pemberkatan","Klien Wedding","2025"),
  P("video","Highlight Wisuda","Kampus","2025"),
  P("video","Video Natal Gereja","Gereja","2025"),
  P("video","Aftermovie Festival","Event Organizer","2025"),
  P("video","Cinematic Lamaran","Klien MBS","2025"),
  P("video","Video Profil Sekolah","Sekolah","2025"),
  P("video","Same Day Edit Adat","Klien Wedding","2025"),
  P("video","Reels Restoran","Restoran","2025"),
  P("video","Highlight Seminar","Instansi","2025"),
  P("video","Music Video Lokal","Musisi","2025"),
  // ---- LIVE (20)
  P("live","Live Pesta Adat 3 Kamera","Klien Wedding","2026"),
  P("live","Live Pemberkatan","Klien Wedding","2026"),
  P("live","Live MBS","Klien MBS","2026"),
  P("live","Live Pelepasan SMA","Sekolah","2026"),
  P("live","Live Ibadah Minggu","Gereja","2026"),
  P("live","Live Seminar Nasional","Instansi","2026"),
  P("live","Live Konser Amal","Komunitas","2026"),
  P("live","Live Wisuda","Kampus","2026"),
  P("live","Live KKR","Gereja","2026"),
  P("live","Live Turnamen Futsal","Komunitas","2026"),
  P("live","Live Natal Gereja","Gereja","2025"),
  P("live","Live Tahun Baru","Komunitas","2025"),
  P("live","Live Rapat Hybrid","Perusahaan","2025"),
  P("live","Live Akad Nikah","Klien Wedding","2025"),
  P("live","Live Lomba Paduan Suara","Panitia","2025"),
  P("live","Live Pensi Sekolah","Sekolah","2025"),
  P("live","Live Syukuran","Klien Keluarga","2025"),
  P("live","Live Webinar","Instansi","2025"),
  P("live","Live Festival Budaya","Pemerintah Daerah","2025"),
  P("live","Live Pelantikan","Organisasi","2025"),
  // ---- DESAIN (10)
  P("desain","Logo Kedai Kopi","UMKM","2026"),
  P("desain","Undangan Digital Wedding","Klien Wedding","2026"),
  P("desain","Feed Instagram Brand","Brand Lokal","2026"),
  P("desain","Banner Event Sekolah","Sekolah","2026"),
  P("desain","Poster Konser","Event Organizer","2026"),
  P("desain","Branding Klinik","Klinik","2025"),
  P("desain","Undangan MBS","Klien MBS","2025"),
  P("desain","Menu Restoran","Restoran","2025"),
  P("desain","Kartu Natal Gereja","Gereja","2025"),
  P("desain","Packaging Produk","UMKM","2025"),
  // ---- WEBSITE (2)
  P("website","Website Toko Kopi","UMKM Kopi","2026"),
  P("website","Company Profile Konstruksi","Perusahaan","2026"),
];

/* ====== 6. TIM ======
   foto: nama file foto (taruh di folder yang sama / folder img)
   kalau foto tidak ditemukan, otomatis tampil inisial nama            */
const TIM = [
  { nama:"Yehezkiel Ginting",  peran:"Founder & Lead Photographer", exp:6, ig:"yehezkiel_gtgs", bio:"Memimpin arah kreatif dan menangani sesi wedding utama.", skill:["Wedding","Lighting","Art Direction"] },
  { nama:"Eskario Hasibuan",   peran:"Videographer",                exp:2, ig:"eskario_75",     bio:"Spesialis cinematic video dan live video.",                skill:["Cinematic","Photography","Multi-cam"] },
  { nama:"Threestian Girsang", peran:"Floor Director",              exp:2, ig:"tian_batuu",     bio:"Mengatur multi-kamera dan siaran ke banyak platform.",     skill:["Multi-cam","OBS / vMix","Live Video"] },
  { nama:"Tamara Silalahi",    peran:"Operator",                    exp:2, ig:"tamarasamasam",                           bio:"Mengoperasikan multi-kamera dan siaran langsung ke banyak platform.", skill:["Multi-cam","OBS / vMix","Live Video"] },
];
TIM.forEach(m => { m.foto = (window.FOTO_TIM || {})[m.nama] || ""; });

/* ====== 6b. TESTIMONI ======
   teks  : kalimat testimoni
   nama  : nama klien (kosongkan "" = nama tidak ditampilkan)
   proyek: paket / project yang dikerjakan (tampil di bawah teks)
   CATATAN: kalimat di bawah adalah draf. Ganti dengan ucapan asli klien (atau minta persetujuan klien) sebelum website dipublikasikan. */
const TESTIMONI = [
  { teks:"Dari prewedding sampai pesta adat, semuanya terabadikan lengkap. Fotografernya paham urutan acara adat, jadi tidak ada momen keluarga yang terlewat. Sangat kami rekomendasikan YG STUDIO.", nama:"", proyek:"Paket Big Deal Wedding" },
  { teks:"Film cinematic-nya bikin satu keluarga terharu. Gambarnya rapi, musiknya pas, rasanya seperti menonton film sendiri. Kalau mau hasil video yang berkelas, YG STUDIO jawabannya.", nama:"", proyek:"Video Cinematic Wedding" },
  { teks:"Foto, video, dan live ditangani satu tim, jadi koordinasinya mudah dan hasilnya selaras. Keluarga yang jauh pun bisa ikut menyaksikan. Praktis dan memuaskan.", nama:"", proyek:"Paket All In Wedding + Live" },
  { teks:"Live streaming YSM Robotics berjalan lancar dari awal sampai akhir. Tim sigap, gambar dan suara stabil, penonton bisa mengikuti acara tanpa gangguan. Kami rekomendasikan YG STUDIO untuk acara live.", nama:"Sondius", proyek:"Project Live Stream YSM Robotics" },
  { teks:"Video pelepasan SMA-1 menjadi kenangan yang ingin kami putar berulang kali. Momen penting tertangkap, editingnya rapi, dan kerja timnya profesional.", nama:"Alfa Bimer", proyek:"Project Video Pelepasan SMA-1" },
  { teks:"Jepret sepuasnya itu benar adanya. Kami tinggal memilih foto terbaik, hasil editnya halus dan pengerjaannya tepat waktu. Pelayanannya ramah dari awal konsultasi.", nama:"", proyek:"Paket Foto" }
];

/* ====== 7. POSTINGAN INSTAGRAM (6 kotak) ======
   img: foto asli dari IG studio (simpan di folder img/). Kalau file belum ada, tampil kotak kosong rapi.
   url: link postingan IG (kosongkan "" = ke profil)                     */
const IG_POSTS = window.FOTO_IG || [];   // diatur di index.html (bagian bawah → "6. FOTO POSTINGAN INSTAGRAM")

/* ====== 8. PILIHAN "RENCANA ACARA" ADA DI index.html (form booking) ====== */


/* =====================================================================
   LOGIKA WEBSITE — tidak perlu diubah
   ===================================================================== */
const LABEL = { foto:"Fotografi", video:"Videografi", live:"Live Stream", desain:"Desain", website:"Website" };
const ICONS = { foto:"fa-camera", video:"fa-play", live:"fa-tower-broadcast", desain:"fa-pen-nib", website:"fa-code" };
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const big = url => url;
const ext = a => { a.target = "_blank"; a.rel = "noopener"; };
const esc = s => String(s).replace(/"/g, "&quot;");
/* ---- Foto: foto disimpan di folder sendiri (bukan link internet) ---- */
function fotoSrc(nama){ if (!nama) return ""; return nama.includes("/") ? nama : FOLDER + nama; }
function fotoFb(nama){ return nama && !nama.includes("/") ? nama : ""; }   // cadangan: cari di samping index.html
function fotoErr(el){ const f = el.dataset.fb; if (f && !el.dataset.tried){ el.dataset.tried = "1"; el.src = f; } else el.remove(); }
function fotoOk(el){
  const p = el.parentElement; if (!p) return;
  p.classList.add("has-img");
  if (el.dataset.foto === "fbCover") p.style.setProperty("--cover", 'url("' + (el.currentSrc || el.src).replace(/"/g, "%22") + '")');
}
function setFoto(){
  $$("[data-foto]").forEach(img => {
    const nama = FOTO[img.dataset.foto];
    if (!nama) return img.remove();
    img.dataset.fb = fotoFb(nama); img.onerror = () => fotoErr(img); img.onload = () => fotoOk(img);
    img.src = fotoSrc(nama);
    if (img.complete && img.naturalWidth) fotoOk(img);
  });
}

const ssGet = k => { try { return sessionStorage.getItem(k); } catch(e){ return null; } };
const ssSet = (k, v) => { try { sessionStorage.setItem(k, v); } catch(e){} };

/* ---- Link sosial ---- */
const waURL = (msg = CONFIG.pesanDefault) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const igURL = u => `https://www.instagram.com/${u.replace("@","")}/`;
const fbURL = () => CONFIG.facebookUrl || `https://www.facebook.com/${CONFIG.facebook}`;
const ytURL = () => `https://www.youtube.com/${CONFIG.youtube.startsWith("@") ? CONFIG.youtube : "@" + CONFIG.youtube}`;
function setLinks(){
  $$(".wa-link").forEach(a => { a.href = waURL(); ext(a); });
  $$(".ig-link").forEach(a => { a.href = igURL(CONFIG.instagram); ext(a); });
  $$(".fb-link").forEach(a => { a.href = fbURL(); ext(a); });
  $$(".fbm-link").forEach(a => { a.href = `https://m.me/${CONFIG.facebook}`; ext(a); });
  $$(".yt-link").forEach(a => { a.href = ytURL(); ext(a); });
  $$(".tt-link").forEach(a => {
    if (!CONFIG.tiktok) { a.classList.add("is-empty"); return; }
    a.href = `https://www.tiktok.com/${CONFIG.tiktok.startsWith("@") ? CONFIG.tiktok : "@" + CONFIG.tiktok}`; ext(a);
  });
  $("#waText").textContent = CONFIG.whatsappTampil;
  $("#fWa").textContent = CONFIG.whatsappTampil;
  $("#igText").textContent = "@" + CONFIG.instagram;
  $("#igUser").textContent = CONFIG.instagram;
  $("#igPosts").textContent = CONFIG.igPosts;
  $("#igFollowers").textContent = CONFIG.igFollowers;
  $("#fbText").textContent = "@" + CONFIG.facebook;
  $("#fbName").textContent = CONFIG.facebookTampil;
  $("#fbHandle").textContent = "facebook.com/" + CONFIG.facebook;
  setFoto();
  $("#alamatText").textContent = CONFIG.alamat;
  $("#fAlamat").textContent = CONFIG.alamat;
}

/* ---- Loader ---- */
window.addEventListener("load", () => setTimeout(() => $("#loader").classList.add("hide"), 1000));
setTimeout(() => $("#loader").classList.add("hide"), 3500);

/* ---- Cursor ---- */
const cursor = $("#cursor"), dot = $("#cursorDot");
let mx = -100, my = -100, cx = -100, cy = -100;
document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
(function loop(){ cx += (mx - cx) * .15; cy += (my - cy) * .15; cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
document.addEventListener("mouseover", e => cursor.classList.toggle("big", !!e.target.closest("a, button, .b-item, .project, .service-card")));

/* ---- Header / nav ---- */
const header = $("#header"), burger = $("#burger"), navLinks = $("#navLinks");
burger.addEventListener("click", () => { burger.classList.toggle("open"); navLinks.classList.toggle("open"); });
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { burger.classList.remove("open"); navLinks.classList.remove("open"); }));
const navIds = [...navLinks.querySelectorAll("a")].map(a => a.getAttribute("href").slice(1));
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 50);
  $("#toTop").classList.toggle("show", y > 600);
  let current = "home";
  navIds.forEach(id => { const s = document.getElementById(id); if (s && s.offsetParent !== null && y >= s.offsetTop - 220) current = id; });
  navLinks.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}, { passive:true });
$("#toTop").addEventListener("click", () => window.scrollTo({ top: 0 }));

/* ---- Announcement bar (bergantian) ---- */
function initAnnounce(){
  const items = [...$$(".ann-item")].filter(el => el.offsetParent !== null || !el.classList.contains("promo-only"));
  const usable = PROMO.aktif ? items : items.filter(el => !el.classList.contains("promo-only"));
  usable.forEach((el, i) => el.classList.toggle("active", i === 0));
  if (usable.length < 2) return;
  let i = 0;
  setInterval(() => {
    const cur = usable[i]; i = (i + 1) % usable.length; const nxt = usable[i];
    cur.classList.add("out"); cur.classList.remove("active");
    nxt.classList.remove("out"); nxt.classList.add("active");
    setTimeout(() => cur.classList.remove("out"), 650);
  }, 5000);
}

/* ---- Salju ---- */
function initSnow(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  $$(".snow").forEach(box => {
    const n = +box.dataset.flakes || 30;
    let html = "";
    for (let i = 0; i < n; i++){
      const size = (Math.random() * 4 + 2).toFixed(1), dur = (Math.random() * 8 + 7).toFixed(1);
      html += `<span class="flake" style="left:${(Math.random()*100).toFixed(1)}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:-${(Math.random()*dur).toFixed(1)}s;--drift:${(Math.random()*80-40).toFixed(0)}px"></span>`;
    }
    box.innerHTML = html;
  });
}

/* ---- Hitung mundur promo ---- */
function initCountdown(){
  const end = new Date(PROMO.berakhir).getTime();
  const pad = n => String(n).padStart(2, "0");
  function tick(){
    let d = Math.max(0, end - Date.now());
    if (d === 0){ $("#cdLabel").textContent = "Promo telah berakhir. Pantau promo berikutnya di Instagram kami!"; }
    const days = Math.floor(d / 864e5); d -= days * 864e5;
    const h = Math.floor(d / 36e5); d -= h * 36e5;
    const m = Math.floor(d / 6e4); d -= m * 6e4;
    const s = Math.floor(d / 1e3);
    $("#cdD").textContent = pad(days); $("#cdH").textContent = pad(h); $("#cdM").textContent = pad(m); $("#cdS").textContent = pad(s);
  }
  tick(); setInterval(tick, 1000);
}

/* ---- Typing ---- */
const words = ["Momen", "Cerita", "Hari Bahagia", "Acaramu", "Natalmu", "Website-mu"];
let wi = 0, ci = 0, del = false;
/* tinggi judul dikunci sebesar kata terpanjang, jadi saat kata berganti (1 baris / 2 baris) isi di bawahnya tidak bergeser */
function fixTypedHeight(){
  const t = $("#typed"), box = t && t.parentElement; if (!box) return;
  const keep = t.textContent;
  box.style.minHeight = "";
  let max = 0;
  words.forEach(w => { t.textContent = w; max = Math.max(max, box.offsetHeight); });
  t.textContent = keep;
  box.style.minHeight = max + "px";
}
let fixTimer;
window.addEventListener("resize", () => { clearTimeout(fixTimer); fixTimer = setTimeout(fixTypedHeight, 150); });
window.addEventListener("load", fixTypedHeight);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fixTypedHeight);
function type(){
  const el = $("#typed"), w = words[wi];
  el.textContent = w.slice(0, ci);
  if (!del && ci < w.length) ci++;
  else if (del && ci > 0) ci--;
  else if (!del) { del = true; return setTimeout(type, 1600); }
  else { del = false; wi = (wi + 1) % words.length; }
  setTimeout(type, del ? 55 : 105);
}

/* ---- Reveal + counter ---- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("show");
    en.target.querySelectorAll(".counter").forEach(countUp);
    io.unobserve(en.target);
  });
}, { threshold: .1 });
function countUp(el){
  const target = +el.dataset.target, dur = 1800, start = performance.now();
  (function step(now){
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

/* ---- Tilt kartu layanan ---- */
$$(".tilt").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty("--mx", x + "px"); card.style.setProperty("--my", y + "px");
    card.style.transform = `perspective(800px) rotateY(${(x / r.width - .5) * 8}deg) rotateX(${(.5 - y / r.height) * 8}deg)`;
  });
  card.addEventListener("mouseleave", () => card.style.transform = "");
});

/* ---- Lightbox ---- */
let lbList = [], lbIndex = 0;
function openLB(list, i){
  lbList = list; lbIndex = i;
  const p = list[i];
  $("#lbContent").innerHTML = p.video
    ? `<iframe src="${p.video}?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`
    : `<img src="${big(p.img)}" data-fb="${p.fb ? esc(big(p.fb)) : ""}" onerror="fotoErr(this)" alt="${esc(p.caption)}">`;
  $("#lbCaption").textContent = p.caption;
  const link = $("#lbLink");
  link.classList.toggle("show", !!p.yt);
  link.href = ytURL();
  $("#lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLB(){ $("#lightbox").classList.remove("open"); $("#lbContent").innerHTML = ""; document.body.style.overflow = ""; }
const moveLB = d => openLB(lbList, (lbIndex + d + lbList.length) % lbList.length);
$("#lbClose").addEventListener("click", closeLB);
$("#lbPrev").addEventListener("click", () => moveLB(-1));
$("#lbNext").addEventListener("click", () => moveLB(1));
$("#lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLB(); });
document.addEventListener("keydown", e => {
  if (!$("#lightbox").classList.contains("open")) return;
  if (e.key === "Escape") closeLB();
  if (e.key === "ArrowRight") moveLB(1);
  if (e.key === "ArrowLeft") moveLB(-1);
});

/* ---- Galeri (filter + tampilkan lebih banyak) ---- */
let galCat = "Semua", galLimit = 12;
function buildGalFilters(){
  const cats = ["Semua", ...new Set(GALERI.map(g => g.cat))];
  if (cats.length <= 2){ $("#galFilters").innerHTML = ""; return; }
  $("#galFilters").innerHTML = cats.map(c => {
    const n = c === "Semua" ? GALERI.length : GALERI.filter(g => g.cat === c).length;
    return `<button class="filter ${c === galCat ? "active" : ""}" data-cat="${esc(c)}">${c} <small>${n}</small></button>`;
  }).join("");
  $$("#galFilters .filter").forEach(b => b.addEventListener("click", () => { galCat = b.dataset.cat; galLimit = 12; buildGalFilters(); renderGaleri(); }));
}
function renderGaleri(){
  const list = GALERI.filter(g => galCat === "Semua" || g.cat === galCat);
  const shown = list.slice(0, galLimit);
  const gFb = g => fotoFb(g.img);
  const lb = list.map(g => ({ img:fotoSrc(g.img), fb:gFb(g), caption:`${g.cat} · ${g.cap}` }));
  $("#bento").innerHTML = shown.map((g, i) => `
    <figure class="b-item ${g.size}" data-i="${i}" style="animation-delay:${(i % 6) * 60}ms">
      <img src="${esc(fotoSrc(g.img))}" data-fb="${esc(gFb(g))}" onerror="fotoErr(this)" alt="${esc(g.cap)}" loading="lazy">
      <figcaption class="b-cap"><div><small>${g.cat}</small><br><b>${g.cap}</b></div><i class="fa-solid fa-expand"></i></figcaption>
    </figure>`).join("");
  $$(".b-item").forEach(el => el.addEventListener("click", () => openLB(lb, +el.dataset.i)));
  $("#galMore").hidden = list.length <= galLimit;
}
$("#galMore").addEventListener("click", () => { galLimit += 12; renderGaleri(); });

/* ---- Portfolio (filter + lihat lainnya) ---- */
let pfType = "all", pfLimit = 9;
const pfCount = {};
PORTFOLIO.forEach(p => { pfCount[p.type] = (pfCount[p.type] || 0) + 1; p._n = pfCount[p.type]; });
const pfName = p => ((window.FOTO_PORTFOLIO || {})[p.type] || [])[p._n - 1] || p.img || "";
const PF = PORTFOLIO.filter(p => pfName(p));   // hanya project yang fotonya sudah diisi di index.html
const pfImg = p => fotoSrc(pfName(p));
const pfFb = p => fotoFb(pfName(p));
function buildPfFilters(){
  const types = [["all","Semua"],["foto","Foto"],["video","Video"],["live","Live Stream"],["desain","Desain"],["website","Website"]];
  $("#pfFilters").innerHTML = types.map(([k, l]) => {
    const n = k === "all" ? PF.length : PF.filter(p => p.type === k).length;
    if (!n) return "";
    return `<button class="filter ${k === pfType ? "active" : ""}" data-filter="${k}">${l} <small>${n}</small>${k === "website" ? '<span class="new-pill sm">NEW</span>' : ""}</button>`;
  }).join("");
  if ($$("#pfFilters .filter").length <= 2) $("#pfFilters").innerHTML = "";
  $$("#pfFilters .filter").forEach(b => b.addEventListener("click", () => { pfType = b.dataset.filter; pfLimit = 9; buildPfFilters(); renderPortfolio(); }));
}
function renderPortfolio(){
  const list = PF.map((p, i) => ({ ...p, i })).filter(p => pfType === "all" || p.type === pfType);
  const shown = list.slice(0, pfLimit);
  const lb = list.map(p => ({ img:pfImg(p), fb:pfFb(p), video:p.video, yt:p.type === "video" || p.type === "live", caption:`${LABEL[p.type]} · ${p.title}` }));
  $("#projects").innerHTML = shown.map((p, k) => `
    <article class="project" data-k="${k}" style="animation-delay:${(k % 9) * 50}ms">
      <div class="p-img">
        <img src="${esc(pfImg(p))}" data-fb="${esc(pfFb(p))}" onerror="fotoErr(this)" alt="${esc(p.title)}" loading="lazy">
        <span class="p-tag"><i class="fa-solid ${ICONS[p.type]}"></i> ${LABEL[p.type]}${p.type === "website" ? ' <span class="new-pill sm">NEW</span>' : ""}</span>
        <div class="p-play"><i class="fa-solid ${p.type === "video" || p.type === "live" ? "fa-play" : "fa-expand"}"></i></div>
      </div>
      <div class="p-body"><h4>${p.title}</h4><div class="p-meta"><span>${p.client}</span><span>${p.year}</span></div></div>
    </article>`).join("");
  $$(".project").forEach(el => el.addEventListener("click", () => openLB(lb, +el.dataset.k)));
  const left = list.length - shown.length;
  $("#pfMore").hidden = left <= 0;
  $("#pfLeft").textContent = left > 0 ? `(${left} lagi)` : "";
}
$("#pfMore").addEventListener("click", () => { pfLimit += 9; renderPortfolio(); });

/* ---- Tim ---- */
function renderTim(){
  $("#team").innerHTML = TIM.map((m, i) => {
    const initial = m.nama.split(" ").map(w => w[0]).slice(0, 2).join("");
    return `
    <article class="member reveal" style="transition-delay:${i * 100}ms">
      <div class="m-photo">
        <div class="m-initial">${initial}</div>
        ${m.foto ? `<img src="${esc(fotoSrc(m.foto))}" data-fb="${esc(fotoFb(m.foto))}" onerror="fotoErr(this)" alt="${esc(m.nama)}" loading="lazy">` : ""}
        <span class="m-exp"><b>${m.exp}</b> thn pengalaman</span>
        ${m.ig ? `<a class="m-ig" href="${igURL(m.ig)}" target="_blank" rel="noopener"><i class="fa-brands fa-instagram"></i> Lihat Instagram</a>` : ""}
      </div>
      <div class="m-body">
        <h4>${m.nama}</h4>
        <div class="m-role">${m.peran}</div>
        <p>${m.bio}</p>
        <div class="m-tags">${m.skill.map(s => `<span>${s}</span>`).join("")}</div>
        ${m.ig ? `<a class="m-handle" href="${igURL(m.ig)}" target="_blank" rel="noopener"><i class="fa-brands fa-instagram"></i> @${m.ig.replace("@","")}</a>` : ""}
      </div>
    </article>`;
  }).join("");
  $$(".member").forEach(el => io.observe(el));
}

/* ---- Kartu paket (dipakai paket & promo) ---- */
function cell(v){
  if (v === true)  return `<b><i class="fa-solid fa-circle-check yes"></i></b>`;
  if (v === false) return `<b><i class="fa-solid fa-circle-xmark no"></i></b>`;
  return `<b>${v}</b>`;
}
function cardHTML(p, catKey, catLabel, icon, isPromo){
  const waMsg = `Halo YG STUDIO, saya tertarik dengan paket ${catLabel} "${p.name}". Boleh info detail dan biayanya?`;
  return `
  <article class="pk-card ${p.hot ? "hot" : ""} ${p.deal ? "deal" : ""}">
    <div class="pk-img">
      ${isPromo ? '<span class="promo-ribbon">PROMO</span>' : ""}
      ${p.img ? `<img src="${esc(fotoSrc(p.img))}" data-fb="${esc(fotoFb(p.img))}" onerror="fotoErr(this)" alt="${esc(p.name)}" loading="lazy">` : ""}
      ${p.badge ? `<span class="pk-badge ${p.red ? "red" : ""}">${p.deal && !isPromo ? "🔥 " : ""}${p.badge}</span>` : ""}
      <span class="pk-cat"><i class="fa-solid ${icon}"></i> ${catLabel}</span>
    </div>
    <div class="pk-content">
      ${p.deal ? `<span class="deal-flag"><i class="fa-solid fa-crown"></i> ${isPromo ? "PENAWARAN TERBAIK" : "KEUNTUNGAN BESAR"}</span>` : ""}
      <h4>${p.name}</h4>
      <p class="pk-for">Cocok untuk <b>${p.for}</b></p>
      ${p.hl ? `<div class="pk-hl"><i class="fa-solid ${/sepuasnya/i.test(p.hl.t) ? "fa-infinity" : "fa-star"}"></i><div><b>${p.hl.t}</b><small>${p.hl.s}</small></div></div>` : ""}
      <ul class="pk-rows">${p.spec.map(([l, v]) => `<li class="${v === false ? "off" : ""}"><span>${l}</span>${cell(v)}</li>`).join("")}</ul>
      ${p.perks && p.perks.length ? `<div class="pk-perks"><h6>${p.deal ? "Keuntungan Besar" : "Keuntungan"}</h6><ul>${p.perks.map(x => `<li><i class="fa-solid fa-gift"></i>${x}</li>`).join("")}</ul></div>` : ""}
      <div class="pk-actions">
        <button class="btn" data-book="${catKey}" data-pkg="${esc(p.name)}"><i class="fa-regular fa-calendar-check"></i> ${isPromo ? "Ambil Promo Ini" : "Booking Paket Ini"}</button>
        <a class="btn-wa" href="${waURL(waMsg)}" target="_blank" rel="noopener" aria-label="Tanya via WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
      </div>
    </div>
  </article>`;
}

/* ---- Slider generik ---- */
function makeSlider(root, dotsEl){
  const track = root.querySelector(".pk-track"), prev = root.querySelector(".prev"), next = root.querySelector(".next");
  const step = () => { const c = track.querySelector(".pk-card"); return c ? c.offsetWidth + 24 : 1; };
  const go = i => track.scrollTo({ left: i * step(), behavior: "smooth" });
  function update(){
    const idx = Math.round(track.scrollLeft / step());
    [...dotsEl.children].forEach((d, i) => d.classList.toggle("active", i === idx));
    prev.disabled = track.scrollLeft < 5;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
  }
  function refresh(){
    const n = track.querySelectorAll(".pk-card").length;
    dotsEl.innerHTML = Array.from({ length:n }, (_, i) => `<button aria-label="Kartu ${i + 1}"></button>`).join("");
    [...dotsEl.children].forEach((d, i) => d.addEventListener("click", () => go(i)));
    track.scrollLeft = 0;
    requestAnimationFrame(update);
  }
  track.addEventListener("scroll", update, { passive:true });
  window.addEventListener("resize", update);
  prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  let dragging = false, moved = false, sx = 0, sl = 0;
  track.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.target.closest("a,button")) return; dragging = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  window.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 5 && !moved){ moved = true; track.classList.add("dragging"); }
    if (moved) track.scrollLeft = sl - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!dragging) return; dragging = false;
    if (moved){ track.classList.remove("dragging"); go(Math.round(track.scrollLeft / step())); }
  });
  return { track, refresh };
}

/* ---- Paket ---- */
let paketSlider;
function setTab(tab){
  if (!PAKET[tab]) return;
  const cat = PAKET[tab];
  $$(".pk-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === tab));
  $("#pkIntro").innerHTML = (cat.isNew ? '<span class="new-pill sm">NEW</span> ' : "") + cat.intro;
  paketSlider.track.innerHTML = cat.items.map(p => cardHTML(p, tab, cat.label, cat.icon, false)).join("");
  paketSlider.track.classList.remove("fade"); void paketSlider.track.offsetWidth; paketSlider.track.classList.add("fade");
  paketSlider.refresh();
}
$$(".pk-tab").forEach(t => t.addEventListener("click", () => setTab(t.dataset.tab)));
document.addEventListener("click", e => {
  const el = e.target.closest("[data-tab]");
  if (!el || el.classList.contains("pk-tab")) return;
  e.preventDefault();
  setTab(el.dataset.tab);
  $("#paket").scrollIntoView({ behavior: "smooth" });
});

/* ---- Promo ---- */
let promoSlider;
function renderPromo(){
  promoSlider.track.innerHTML = PROMO.items.map(p => cardHTML(p, "promo", "Promo Natal", "fa-gift", true)).join("");
  promoSlider.refresh();
}

/* ---- Instagram grid ---- */
function renderIG(){
  const typeIcon = { video:"fa-clapperboard", multi:"fa-clone" };
  $("#igGrid").innerHTML = IG_POSTS.map(p => `
    <a class="ig-post" href="${p.url || igURL(CONFIG.instagram)}" target="_blank" rel="noopener">
      <i class="fa-solid fa-camera ph-i"></i>
      ${p.img ? `<img src="${esc(fotoSrc(p.img))}" data-fb="${esc(fotoFb(p.img))}" onerror="fotoErr(this)" alt="Postingan Instagram YG STUDIO" loading="lazy">` : ""}
      ${p.type ? `<i class="fa-solid ${typeIcon[p.type]} type"></i>` : ""}
      <div class="ov"><i class="fa-brands fa-instagram"></i> Lihat di Instagram</div>
    </a>`).join("");
}

/* ---- Testimoni ---- */
function initTesti(){
  const tr = $("#testiTrack"), dt = $("#testiDots");
  tr.innerHTML = TESTIMONI.map(t => `
    <div class="testi"><div class="stars">★★★★★</div><p>“${t.teks}”</p>${t.nama ? `<h5>${t.nama}</h5>` : ""}<small>${t.proyek}</small></div>`).join("");
  const n = tr.children.length;
  let idx = 0, timer;
  for (let i = 0; i < n; i++){
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Testimoni " + (i + 1));
    b.addEventListener("click", () => { go(i); reset(); });
    dt.appendChild(b);
  }
  function go(i){ idx = i; tr.style.transform = `translateX(-${i * 100}%)`; [...dt.children].forEach((d, j) => d.classList.toggle("active", j === i)); }
  function reset(){ clearInterval(timer); timer = setInterval(() => go((idx + 1) % n), 5500); }
  go(0); reset();
}

/* ---- FAQ ---- */
$$(".faq-item").forEach(item => {
  item.querySelector(".faq-q").addEventListener("click", () => {
    const open = item.classList.contains("open");
    $$(".faq-item").forEach(x => { x.classList.remove("open"); x.querySelector(".faq-a").style.maxHeight = null; });
    if (!open){ item.classList.add("open"); const a = item.querySelector(".faq-a"); a.style.maxHeight = a.scrollHeight + "px"; }
  });
});

/* ---- Toast (Promo lalu Website) ---- */
const TOASTS = [
  { key:"ygToastPromo", promo:true, badge:'<span class="promo-pill">🎄 PROMO</span>', title:"Promo Natal & Tahun Baru", text:"Foto, video cinematic & live dengan bonus spesial. Jadwal Desember cepat penuh!", link:"#promo", label:"Lihat promo" },
  { key:"ygToastWeb", badge:'<span class="new-pill">NEW</span>', title:"Jasa Pembuatan Website", text:"Landing page, company profile & toko online. Konsultasi gratis!", link:"#paket", tab:"website", label:"Lihat paket" },
];
let toastNow = null;
function showToast(t){
  toastNow = t;
  const el = $("#toast");
  el.classList.toggle("xmas", !!t.promo);
  $("#toastBadge").innerHTML = t.badge;
  $("#toastTitle").textContent = t.title;
  $("#toastText").textContent = t.text;
  const link = $("#toastLink");
  link.href = t.link; link.innerHTML = `${t.label} <i class="fa-solid fa-arrow-right"></i>`;
  if (t.tab) link.dataset.tab = t.tab; else delete link.dataset.tab;
  el.classList.add("show");
}
/* popup promo hanya muncul di beranda; saat halaman digulir ke bawah otomatis disembunyikan */
const atHome = () => window.scrollY < window.innerHeight * 0.8;
let toastWait = null;
function nextToast(delay){
  const t = TOASTS.find(x => (!x.promo || PROMO.aktif) && ssGet(x.key) !== "1" && !(x.key === "ygToastWeb" && SOON.paket));
  if (!t) return;
  setTimeout(() => { if (atHome()) showToast(t); else toastWait = t; }, delay);
}
window.addEventListener("scroll", () => {
  if (toastNow && !atHome()) { $("#toast").classList.remove("show"); toastWait = toastNow; toastNow = null; }
  else if (toastWait && atHome()) { const t = toastWait; toastWait = null; showToast(t); }
}, { passive:true });
function hideToast(){
  $("#toast").classList.remove("show");
  if (toastNow){ ssSet(toastNow.key, "1"); toastNow = null; nextToast(20000); }
}
$("#toastClose").addEventListener("click", hideToast);
$("#toastLink").addEventListener("click", hideToast);

/* ---- BOOKING ---- */
const KATEGORI = () => {
  const list = Object.entries(PAKET).map(([k, c]) => ({ key:k, label: k === "foto" ? "Fotografi" : k === "video" ? "Video Cinematic" : k === "allin" ? "Paket All In (Foto + Video + Live)" : k === "desain" ? "Desain Grafis" : k === "website" ? "Pembuatan Website" : c.label, items:c.items }));
  if (PROMO.aktif) list.unshift({ key:"promo", label:"🎄 Promo Natal & Tahun Baru", items:PROMO.items });
  return (FORM_NATAL.layanan && PROMO.aktif) ? list.filter(x => x.key === "promo") : list;
};
const fKat = $("#fKategori"), fPkt = $("#fPaket");
function fillKategori(){
  const list = KATEGORI();
  fKat.innerHTML = '<option value="" disabled selected hidden></option>' + list.map(k => `<option value="${k.key}">${k.label}</option>`).join("");
  if (list.length === 1){ fKat.value = list[0].key; fillPaket(list[0].key); }
}
function initFormNatal(){
  if (!PROMO.aktif || !FORM_NATAL.acara) return;
  $("#fAcara").innerHTML = '<option value="" disabled selected hidden></option>' + FORM_NATAL.pilihanAcara.map(a => `<option>${a}</option>`).join("");
}
function fillPaket(catKey, selected){
  const k = KATEGORI().find(x => x.key === catKey);
  if (!k){ fPkt.disabled = true; return; }
  fPkt.innerHTML = '<option value="" disabled selected hidden></option>' +
    k.items.map(p => `<option value="${esc(p.name)}">${p.deal ? "🔥 " : ""}${p.name}</option>`).join("") +
    '<option value="Belum yakin, minta rekomendasi">Belum yakin, minta rekomendasi</option>';
  fPkt.disabled = false;
  if (selected) fPkt.value = selected;
  updatePicked();
}
function updatePicked(){
  const k = KATEGORI().find(x => x.key === fKat.value);
  const p = k && k.items.find(x => x.name === fPkt.value);
  const box = $("#picked");
  if (!p){ box.classList.remove("show"); box.innerHTML = ""; return; }
  box.innerHTML = `<i class="fa-solid fa-circle-check"></i><div><b>${p.name}</b><small>${p.for}${p.hl ? " · " + p.hl.t + " (" + p.hl.s + ")" : ""}</small></div>`;
  box.classList.add("show");
}
fKat.addEventListener("change", () => fillPaket(fKat.value));
fPkt.addEventListener("change", updatePicked);
function bookPackage(catKey, name){
  fKat.value = catKey; fillPaket(catKey, name);
  const acara = $("#fAcara");
  if (catKey === "promo" && !acara.value) acara.value = "Ibadah / Perayaan Natal";
  if (catKey === "website" && !acara.value) acara.value = "Pembuatan Website";
  $("#booking").scrollIntoView({ behavior: "smooth" });
  const form = $("#bookForm");
  form.classList.add("flash"); setTimeout(() => form.classList.remove("flash"), 1600);
  setTimeout(() => $("#fNama").focus({ preventScroll:true }), 700);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-book]");
  if (b) bookPackage(b.dataset.book, b.dataset.pkg);
});

$("#bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  const req = [["#fNama","nama"],["#fAcara","rencana acara"],["#fKategori","layanan"],["#fPaket","paket"]];
  $$(".field").forEach(f => f.classList.remove("err"));
  const missing = req.filter(([id]) => !v(id));
  if (missing.length){
    missing.forEach(([id]) => $(id).closest(".field").classList.add("err"));
    $("#formErr").textContent = "Mohon lengkapi: " + missing.map(m => m[1]).join(", ") + ".";
    return;
  }
  $("#formErr").textContent = "";
  const nama = v("#fNama"), hp = v("#fHp"), acara = v("#fAcara"), lokasi = v("#fLokasi"), catatan = v("#fPesan");
  const tglRaw = v("#fTanggal");
  const tgl = tglRaw ? new Date(tglRaw + "T00:00:00").toLocaleDateString("id-ID", { weekday:"long", day:"numeric", month:"long", year:"numeric" }) : "";
  const katLabel = fKat.options[fKat.selectedIndex].text.replace("🎄 ", "");
  const paket = v("#fPaket");

  let kalimat = `Saya *${nama}*, calon client Anda, yang berencana mengadakan *${acara}*`;
  if (tgl) kalimat += ` pada *${tgl}*`;
  if (lokasi) kalimat += ` di *${lokasi}*`;
  kalimat += ".";

  const msg =
`Halo YG STUDIO 👋

${kalimat}

━━━━━━━━━━━━━━━
📋 *DETAIL BOOKING*
━━━━━━━━━━━━━━━
👤 Nama : ${nama}
📱 No. WA : ${hp || "-"}
🎉 Acara : ${acara}
📅 Tanggal : ${tgl || "Belum ditentukan"}
📍 Lokasi : ${lokasi || "-"}
🎬 Layanan : ${katLabel}
📦 Paket : ${paket}

📝 *Kebutuhan / Catatan:*
${catatan || "-"}

Mohon info ketersediaan jadwal dan penawaran biayanya. Terima kasih 🙏`;
  window.open(waURL(msg), "_blank");
});


/* ---- Coming soon: Galeri, Portfolio, Paket ---- */
function initSoon(){
  const promoBtn = PROMO.aktif ? '<a href="#promo" class="btn"><i class="fa-solid fa-gift"></i> Lihat Promo Natal</a>' : '<a href="#booking" class="btn"><i class="fa-regular fa-calendar-check"></i> Booking Jadwal</a>';
  const DATA = {
    galeri: {
      badge: "Segera hadir", visual: "tiles",
      judul: "Galeri sedang kami kurasi",
      teks: "Kami sedang memilih foto-foto terbaik dari berbagai sesi agar tampil rapi. Sambil menunggu, intip karya terbaru kami di Instagram.",
      tombol: '<a href="#" class="btn ig-link"><i class="fa-brands fa-instagram"></i> Lihat di Instagram</a>' + promoBtn.replace("btn\"", "btn btn-ghost\"")
    },
    portfolio: {
      badge: "Segera hadir", visual: "wide",
      judul: "Portfolio sedang disusun",
      teks: "Project-project terbaru sedang kami rapikan. Ingin melihat contoh hasil lebih dulu? Minta langsung lewat WhatsApp, kami kirimkan sesuai kebutuhanmu.",
      tombol: '<a href="#" class="btn wa-link"><i class="fa-brands fa-whatsapp"></i> Minta contoh karya</a><a href="#" class="btn btn-ghost yt-link"><i class="fa-brands fa-youtube"></i> Tonton di YouTube</a>'
    },
    paket: {
      badge: "Segera hadir", visual: "chips",
      judul: "Paket reguler segera hadir",
      teks: "Daftar paket lengkap sedang kami finalisasi. Untuk pernikahan, event, dan kebutuhan lainnya, kami siap kirim penawaran langsung lewat WhatsApp." + (PROMO.aktif ? " Untuk musim ini, Promo Natal & Tahun Baru sudah tersedia." : ""),
      tombol: (PROMO.aktif ? promoBtn : "") + '<a href="#" class="btn' + (PROMO.aktif ? " btn-ghost" : "") + ' wa-link"><i class="fa-brands fa-whatsapp"></i> Konsultasi via WhatsApp</a>'
    }
  };
  const CHIPS = [["fa-camera","Fotografi"],["fa-video","Video Cinematic"],["fa-tower-broadcast","Live Streaming"],["fa-layer-group","All In"],["fa-pen-nib","Desain Grafis"],["fa-code","Website"]];
  const soonFotos = k => (k === "galeri" ? GALERI.map(g => g.img) : PF.slice(0, 6).map(pfName)).filter(Boolean);
  Object.keys(DATA).forEach(k => {
    if (!SOON[k]) return;
    const sec = document.getElementById(k), d = DATA[k];
    if (!sec) return;
    sec.classList.add("is-soon");
    const fotos = SOON_FOTO[k] ? soonFotos(k) : [];
    const vis = d.visual === "chips"
      ? '<div class="soon-chips">' + CHIPS.map(c => `<span><i class="fa-solid ${c[0]}"></i>${c[1]}</span>`).join("") + '</div>'
      : fotos.length
      ? '<div class="soon-photos">' + fotos.map(n => `<img src="${esc(fotoSrc(n))}" data-fb="${esc(fotoFb(n))}" onerror="fotoErr(this)" alt="" loading="lazy">`).join("") + '</div>'
      : '<div class="soon-tiles' + (d.visual === "wide" ? " wide" : "") + '">' + "<span></span>".repeat(d.visual === "wide" ? 3 : 6) + '</div>';
    const card = document.createElement("div");
    card.className = "soon-card";
    card.innerHTML = vis + `<span class="soon-badge"><i class="fa-regular fa-clock"></i> ${d.badge}</span><h3>${d.judul}</h3><p>${d.teks}</p><div class="soon-btns">${d.tombol}</div>`;
    sec.appendChild(card);
    const a = document.querySelector('#navLinks a[href="#' + k + '"]');
    if (a) a.insertAdjacentHTML("beforeend", ' <span class="soon-tag">Soon</span>');
  });
  if (SOON.paket) {
    $$(".service-card .s-link").forEach(s => { s.innerHTML = 'Info paket <i class="fa-solid fa-arrow-right"></i>'; });
    if (PROMO.aktif) {
      const b = document.querySelector(".hero-btns .btn:not(.btn-ghost)");
      if (b) { b.setAttribute("href", "#promo"); b.innerHTML = 'Lihat Promo Natal <i class="fa-solid fa-arrow-right"></i>'; }
    }
  }
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  if (!PROMO.aktif) document.body.classList.add("no-promo");
  initSoon();
  setLinks();
  paketSlider = makeSlider($('[data-slider="paket"]'), $("#pkDots"));
  promoSlider = makeSlider($('[data-slider="promo"]'), $("#promoDots"));
  buildGalFilters(); renderGaleri();
  buildPfFilters(); renderPortfolio();
  renderTim();
  renderIG();
  setTab("foto");
  if (PROMO.aktif){ renderPromo(); initCountdown(); }
  initFormNatal();
  fillKategori();
  initAnnounce();
  initSnow();
  $$(".reveal").forEach(el => io.observe(el));
  initTesti();
  nextToast(4000);
  type();
  $("#year").textContent = new Date().getFullYear();
});

/* =====================================================================
   RUANG STUDIO — area privat checklist alat (khusus tim)
   Dibuka lewat ikon gembok di footer atau alamat  #ruang-studio
   ===================================================================== */
(function(){
  /* ---- Pengaturan ---- */
  const ADMIN = {
    garam: "yg-studio-v1",
    // Untuk mengganti kata sandi: klik "Ganti kata sandi" di layar kunci,
    // lalu tempel baris hash baru di sini (kata sandi tidak ditulis di file ini)
    hash: "d675b4ca86120f850b02aa01d73a8db0d8127120ebd8701ad370cb9e7fa98481"
  };
  const KONDISI = ["Baik","Rusak","Perlu servis","Hilang"];

  /* ---- Data ---- */
  const KEY = "yg-studio-alat-v2", SES = "yg-studio-sesi";
  const el = id => document.getElementById(id);
  const root = el("studio");
  if (!root) return;
  let fails = 0, lockUntil = 0;

  const uid = () => Math.random().toString(36).slice(2, 9);
  const mk = (name = "", qty = 1, cond = "Baik", note = "") => ({ id:uid(), name, qty, cond, note, ok:false });
  const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
  const fresh = () => ({ phase:"out", info:{ acara:"", tgl:today(), petugas:"", nomor:"" }, out:[mk()], back:[] });   // mulai dengan 1 baris kosong, tim menambah alat sendiri
  function loadS(){
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.out) && Array.isArray(d.back) && d.info) return d; } catch(e){}
    return fresh();
  }
  let S = loadS();
  const saveS = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
  const isOpen = () => { try { return sessionStorage.getItem(SES) === "1"; } catch(e){ return false; } };
  const setOpen = v => { try { v ? sessionStorage.setItem(SES, "1") : sessionStorage.removeItem(SES); } catch(e){} };

  async function hashPw(pw){
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ADMIN.garam + ":" + pw));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  }

  function openStudio(){ root.hidden = false; document.body.classList.add("studio-open"); view(); }
  function closeStudio(){
    setOpen(false);   // keluar dari Ruang Studio = terkunci lagi
    root.hidden = true; document.body.classList.remove("studio-open");
    if (location.hash === "#ruang-studio") history.replaceState(null, "", location.pathname + location.search);
  }
  function view(){
    const ok = isOpen();
    el("studioGate").hidden = ok; el("studioApp").hidden = !ok;
    if (ok) renderAll(); else setTimeout(() => el("gatePw").focus(), 60);
  }

  /* ---- Layar kunci ---- */
  el("gateForm").addEventListener("submit", async e => {
    e.preventDefault();
    const err = el("gateErr");
    if (Date.now() < lockUntil) { err.textContent = "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi."; return; }
    if (!(window.crypto && crypto.subtle)) { err.textContent = "Buka website lewat alamat https agar kunci bisa bekerja."; return; }
    const h = await hashPw(el("gatePw").value);
    if (h === ADMIN.hash) { fails = 0; err.textContent = ""; el("gatePw").value = ""; setOpen(true); view(); }
    else {
      fails++;
      if (fails >= 3) { lockUntil = Date.now() + 15000 * fails; err.textContent = "Kata sandi salah. Tunggu beberapa detik sebelum mencoba lagi."; }
      else err.textContent = "Kata sandi salah.";
    }
  });
  el("gateNew").addEventListener("click", () => { el("newBox").hidden = !el("newBox").hidden; });
  el("newMake").addEventListener("click", async () => {
    const p = el("newPw").value, out = el("newOut");
    if (p.length < 8) { out.value = "Kata sandi minimal 8 karakter."; return; }
    if (!(window.crypto && crypto.subtle)) { out.value = "Buka lewat alamat https agar bisa membuat hash."; return; }
    out.value = 'hash: "' + await hashPw(p) + '"';
  });
  el("stLock").addEventListener("click", () => { setOpen(false); view(); });
  el("studioClose").addEventListener("click", closeStudio);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !root.hidden) closeStudio(); });
  document.querySelectorAll("#studioOpen").forEach(b => b.addEventListener("click", openStudio));
  /* kunci otomatis saat pindah tab / keluar dari browser / layar mati */
  const lockNow = () => { if (isOpen()) { setOpen(false); if (!root.hidden) view(); } };
  document.addEventListener("visibilitychange", () => { if (document.hidden) lockNow(); });
  window.addEventListener("pagehide", lockNow);
  const byHash = () => { if (location.hash === "#ruang-studio") openStudio(); };
  window.addEventListener("hashchange", byHash); byHash();

  /* ---- Checklist (tabel) ---- */
  const norm = s => String(s).trim().toLowerCase().replace(/\s+/g, " ");
  const named = list => list.filter(x => x.name.trim());
  function sums(list){
    const m = {};
    named(list).forEach(x => { const k = norm(x.name); m[k] = m[k] || { name:x.name.trim(), qty:0 }; m[k].qty += x.qty; });
    return m;
  }
  // alat yang berangkat tetapi pulang kurang / tidak tercatat
  function kurang(){
    const o = sums(S.out), b = sums(S.back);
    return Object.keys(o).filter(k => (b[k] ? b[k].qty : 0) < o[k].qty).map(k => ({ key:k, name:o[k].name, need:o[k].qty, have:b[k] ? b[k].qty : 0 }));
  }
  const bermasalah = list => named(list).filter(x => x.cond !== "Baik");

  function paint(r, x, short){
    r.classList.toggle("done", !!x.ok);
    r.classList.toggle("warn", x.cond !== "Baik" || (S.phase === "back" && short.has(norm(x.name))));
  }
  function repaint(){
    const short = new Set(S.phase === "back" ? kurang().map(k => k.key) : []);
    const list = S[S.phase];
    el("stRows").querySelectorAll(".st-row2").forEach(r => { const x = list.find(i => i.id === r.dataset.id); if (x) paint(r, x, short); });
  }
  function summary(){
    const list = named(S[S.phase]), sum = el("stSum"); sum.className = "st-sum";
    const b = document.createElement("b"), s = document.createElement("span");
    const total = list.reduce((a, x) => a + x.qty, 0), checked = list.filter(x => x.ok).length, bad = bermasalah(S[S.phase]);
    if (S.phase === "out") {
      b.textContent = list.length + " alat · " + total + " unit";
      s.textContent = checked + " sudah dicentang" + (bad.length ? " · " + bad.length + " alat perlu dicek (rusak / hilang)" : "");
      if (bad.length) sum.classList.add("bad"); else if (list.length && checked === list.length) sum.classList.add("ok");
    } else if (!S.back.length) {
      b.textContent = "Belum ada data pulang"; s.textContent = "Tekan “Salin dari Berangkat” atau tambah alat.";
    } else {
      const k = kurang();
      if (k.length || bad.length) {
        sum.classList.add("bad"); b.textContent = "Perlu dicek";
        s.textContent = k.map(n => n.name + " (berangkat " + n.need + ", pulang " + n.have + ")").concat(bad.map(n => n.name + " (" + n.cond + ")")).join("; ");
      } else {
        sum.classList.add("ok"); b.textContent = "Semua alat kembali dan dalam kondisi baik";
        s.textContent = list.length + " alat · " + total + " unit · " + checked + " sudah dicentang";
      }
    }
    sum.replaceChildren(b, s);
  }
  function refresh(){ summary(); repaint(); }

  function rowEl(x){
    const r = document.createElement("div");
    r.className = "st-row2"; r.setAttribute("role", "row"); r.dataset.id = x.id;
    r.innerHTML =
      '<label class="st-chk"><input type="checkbox" aria-label="Sudah dicek"><span></span></label>' +
      '<input class="st-in st-name" data-f="name" placeholder="Nama alat" aria-label="Alat" autocomplete="off">' +
      '<label class="st-c st-qty"><span>Jumlah</span><input class="st-in st-n" data-f="qty" type="number" min="0" inputmode="numeric" aria-label="Jumlah"></label>' +
      '<label class="st-c st-cond"><span>Kondisi</span><select class="st-in" data-f="cond" aria-label="Kondisi">' + KONDISI.map(k => "<option>" + k + "</option>").join("") + "</select></label>" +
      '<label class="st-c st-keter"><span>Keterangan</span><input class="st-in" data-f="note" placeholder="Keterangan" aria-label="Keterangan" autocomplete="off"></label>' +
      '<button type="button" class="st-del" aria-label="Hapus alat">×</button>';
    r.querySelector('[data-f="name"]').value = x.name;
    r.querySelector('[data-f="qty"]').value = x.qty;
    r.querySelector('[data-f="cond"]').value = KONDISI.includes(x.cond) ? x.cond : "Baik";
    r.querySelector('[data-f="note"]').value = x.note;
    r.querySelector('input[type="checkbox"]').checked = !!x.ok;
    return r;
  }
  function renderRows(){
    const box = el("stRows"), list = S[S.phase];
    box.innerHTML = "";
    if (!list.length) box.innerHTML = '<div class="st-empty">Belum ada alat. Tekan “Tambah alat”.</div>';
    list.forEach(x => box.appendChild(rowEl(x)));
  }
  function renderAll(){
    el("stSeg").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.p === S.phase));
    el("stCopy").hidden = S.phase !== "back";
    el("stSendTxt").textContent = "Kirim daftar " + (S.phase === "out" ? "Berangkat" : "Pulang");
    el("stAcara").value = S.info.acara; el("stTgl").value = S.info.tgl; el("stPetugas").value = S.info.petugas; el("stNomor").value = S.info.nomor;
    el("stErr").textContent = "";
    renderRows(); refresh();
  }

  /* edit isi tabel */
  const rowsBox = el("stRows");
  function onEdit(e){
    const r = e.target.closest(".st-row2"); if (!r) return;
    const x = S[S.phase].find(i => i.id === r.dataset.id); if (!x) return;
    if (e.target.type === "checkbox") x.ok = e.target.checked;
    else {
      const f = e.target.dataset.f; if (!f) return;
      x[f] = f === "qty" ? Math.max(0, parseInt(e.target.value, 10) || 0) : e.target.value;
    }
    saveS(); refresh();
  }
  rowsBox.addEventListener("input", onEdit);
  rowsBox.addEventListener("change", onEdit);
  rowsBox.addEventListener("click", e => {
    const d = e.target.closest(".st-del"); if (!d) return;
    const id = d.closest(".st-row2").dataset.id;
    S[S.phase] = S[S.phase].filter(i => i.id !== id);
    saveS(); renderRows(); refresh();
  });
  el("stAddRow").addEventListener("click", () => {
    S[S.phase].push(mk()); saveS(); renderRows(); refresh();
    const last = rowsBox.lastElementChild; if (last) last.querySelector('[data-f="name"]').focus();
  });

  /* data acara */
  [["stAcara","acara"],["stTgl","tgl"],["stPetugas","petugas"],["stNomor","nomor"]].forEach(([id, k]) =>
    el(id).addEventListener("input", e => { S.info[k] = e.target.value; saveS(); }));

  /* Berangkat / Pulang */
  const copyDariBerangkat = () => { S.back = named(S.out).map(x => mk(x.name, x.qty)); };
  el("stSeg").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    S.phase = b.dataset.p;
    if (S.phase === "back" && !S.back.length && named(S.out).length) copyDariBerangkat();
    saveS(); renderAll();
  }));

  /* tombol dengan konfirmasi ketuk dua kali */
  function confirmTap(btn, idle, ask, fn){
    if (btn._t) { clearTimeout(btn._t); btn._t = null; btn.textContent = idle; btn.classList.remove("warn"); fn(); return; }
    btn.textContent = ask; btn.classList.add("warn");
    btn._t = setTimeout(() => { btn._t = null; btn.textContent = idle; btn.classList.remove("warn"); }, 4000);
  }
  el("stCopy").addEventListener("click", () => confirmTap(el("stCopy"), "Salin dari Berangkat", "Yakin? Isi Pulang akan diganti", () => { copyDariBerangkat(); saveS(); renderAll(); }));
  el("stReset").addEventListener("click", () => confirmTap(el("stReset"), "Mulai acara baru", "Yakin? Ketuk lagi untuk mengosongkan", () => {
    const nomor = S.info.nomor; S = fresh(); S.info.nomor = nomor; saveS(); renderAll();
  }));

  /* ---- Kirim ke WhatsApp (tabel teks) ---- */
  function buildMsg(phase){
    const list = named(S[phase]), judul = phase === "out" ? "BERANGKAT" : "PULANG";
    const tgl = S.info.tgl ? new Date(S.info.tgl + "T00:00:00").toLocaleDateString("id-ID", { weekday:"long", day:"numeric", month:"long", year:"numeric" }) : "-";
    const L = ["*CHECKLIST ALAT — " + judul + "*"];
    L.push("Acara/Lokasi : " + (S.info.acara.trim() || "-"));
    L.push("Tanggal      : " + tgl);
    if (S.info.petugas.trim()) L.push("Petugas      : " + S.info.petugas.trim());
    L.push("", "*DAFTAR ALAT*");
    list.forEach((x, i) => L.push((i + 1) + ". " + x.name.trim() + " ||| J : " + x.qty + " ||| K : " + x.cond + " ||| Ket : " + (x.note.trim() || "-")));
    L.push("", "Total: " + list.length + " alat (" + list.reduce((a, x) => a + x.qty, 0) + " unit)", "Sudah dicentang: " + list.filter(x => x.ok).length + " dari " + list.length);
    if (phase === "back") {
      const k = kurang(), bad = bermasalah(S.back);
      if (k.length || bad.length) {
        L.push("", "⚠️ *Perlu dicek:*");
        k.forEach(n => L.push("- " + n.name + ": berangkat " + n.need + ", pulang " + n.have));
        bad.forEach(n => L.push("- " + n.name + ": " + n.cond));
      } else L.push("", "✅ Semua alat kembali lengkap dan dalam kondisi baik.");
    } else {
      const bad = bermasalah(S.out);
      if (bad.length) { L.push("", "⚠️ *Perlu dicek:*"); bad.forEach(n => L.push("- " + n.name + ": " + n.cond)); }
    }
    return L.join("\n");
  }
  function waNum(v){
    let d = String(v).replace(/\D/g, "");
    if (!d) return "";
    if (d.startsWith("0")) d = "62" + d.slice(1); else if (d.startsWith("8")) d = "62" + d;
    return d;
  }
  el("stSend").addEventListener("click", () => {
    const err = el("stErr"); err.textContent = "";
    if (!named(S[S.phase]).length) { err.textContent = "Daftar masih kosong. Tambahkan alat dulu."; return; }
    const raw = el("stNomor").value.trim(), num = waNum(raw);
    if (raw && (num.length < 9 || num.length > 15)) { err.textContent = "Nomor WhatsApp tidak valid. Contoh: 0812xxxxxxx."; return; }
    window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(buildMsg(S.phase)), "_blank", "noopener");
  });
})();
