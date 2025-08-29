let quizData = [];
let gameData = [];
let materiData = {
    anak: {},
    remaja: {}
};

document.addEventListener('DOMContentLoaded', function() {
    initData();
    showPage('beranda');
    initNavigation();
});

// Definisi Data Statis
function initData() {
    // Data Materi Edukasi untuk Anak-anak
    materiData.anak = {
        "cinta_rupiah": {
            "id": "cinta",
            "judul": "💝 CINTA RUPIAH",
            "deskripsi": "\"Aku sayang uang Indonesia!\"",
            "konten": {
                "pengantar": "Mari kita mengenal uang rupiah lebih dekat!",
                "poin_utama": [
                    { 
                        "icon": "🔍", 
                        "teks": "MENGENAL UANG RUPIAH", 
                        "detail": "Uang Kertas:💵\nSeperti kertas warna-warni yang cantik\nUang Logam:🪙\nSeperti koin bulat yang mengkilap\n\nCiri-ciri uang asli yang mudah dilihat:\n• Ada gambar Burung Garuda 🦅\n• Ada tulisan \"Indonesia\"\n• Ada angka yang menunjukkan nilainya\n• Warnanya cerah dan jelas\n• Ada garis-garis khusus yang berkilau"
                    },
                    { 
                        "icon": "🧼", 
                        "teks": "MERAWAT UANG RUPIAH", 
                        "detail": "Cara merawat uang:\n 👝 Simpan di dompet atau tempat khusus\n ❌ Jangan dilipat-lipat\n ❌ Jangan dicoret-coret\n ❌ Jangan dibasahi atau dimainkan\n ❌ Jangan distaples\n\nMengapa harus dirawat?\nAgar uang tetap bagus dan bisa dipakai lama!"
                    },
                    { 
                        "icon": "🛡️", 
                        "teks": "MENJAGA DARI UANG PALSU", 
                        "detail": "Apa itu uang palsu?🦹‍♂️❗\nUang tiruan yang dibuat oleh orang jahat\n\nBagaimana menjaga diri?\n• Selalu lihat ciri-ciri uang asli\n• Kalau ada yang aneh segera lapor\n• Jangan terima uang dari orang asing"
                    }
                ]
            }
        },
        "bangga_rupiah": {
            "id": "bangga",
            "judul": "🏆 BANGGA RUPIAH",
            "deskripsi": "\"Aku bangga pakai uang Indonesia!\"",
            "konten": {
                "pengantar": "Rupiah adalah kebanggaan bangsa Indonesia!",
                "poin_utama": [
                    { 
                        "icon": "🏆", 
                        "teks": "RUPIAH = LAMBANG INDONESIA", 
                        "detail": "Rupiah adalah uang khusus milik Indonesia\n\nSama seperti bendera merah putih yang jadi lambang negara, rupiah juga menjadi ciri khas Indonesia. Jadi, kalau kita selalu memakai rupiah, artinya kita bangga menjadi anak Indonesia😊"
                    },
                    { 
                        "icon": "💳", 
                        "teks": "RUPIAH = UANG YANG SAH", 
                        "detail": "Di Indonesia jika kita ingin belanja harus menggunakan rupiah🛒\n\nRupiah adalah uang yang sah dan benar-benar diperbolehkan oleh negara. Jadi, jika kamu ingin beli mainan, jajan makanan, atau barang apa pun, ingat ya, selalu gunakan rupiah!!"
                    },
                    { 
                        "icon": "🤝", 
                        "teks": "RUPIAH MEMPERSATUKAN KITA", 
                        "detail": "Dari Sabang sampai Merauke, semua orang di Indonesia pakai rupiah. Uang rupiah membuat kita semua bersatu sebagai satu bangsa Indonesia. Kakak di Jakarta atau adik di Papua, semuanya tetap memakai uang yang sama, yaitu rupiah👨‍👩‍👧"
                    }
                ]
            }
        },
        "paham_rupiah": {
            "id": "paham",
            "judul": "🧠 PAHAM RUPIAH",
            "deskripsi": "\"Aku mengerti kegunaan uang!\"",
            "konten": {
                "pengantar": "Mari belajar bagaimana menggunakan rupiah dengan pintar!",
                "poin_utama": [
                    { 
                        "icon": "🔄", 
                        "teks": "BERINTERAKSI DENGAN UANG", 
                        "detail": "👉Uang punya banyak kegunaan\n\nUang bisa dipakai untuk menghitung harga barang, misalnya permen seharga 2000 rupiah. Uang juga bisa untuk membeli, yaitu menukar uang dengan barang yang kita mau. Selain itu, uang bisa disimpan supaya bisa dipakai nanti."
                    },
                    { 
                        "icon": "🛒", 
                        "teks": "BERBELANJA DENGAN RUPIAH", 
                        "detail": "Jika ingin beli sesuatu, kita pakai rupiah😀\n\nDengan rupiah kita bisa beli makanan, mainan, buku, dan banyak hal lain. Kalau rupiah kuat, kita bisa belanja lebih banyak!!"
                    },
                    { 
                        "icon": "💰", 
                        "teks": "BERHEMAT ITU PINTAR", 
                        "detail": "Mengapa harus berhemat?🤔\n• Agar bisa membantu orang tua\n• Agar bisa dipakai saat keadaan penting\n\nCara berhemat:\n• Berpikir dulu sebelum beli sesuatu\n• Membawa bekal dari rumah\n• Menabung sedikit-sedikit setiap hari"
                    }
                ]
            }
        }
    };

    // Data Materi Edukasi untuk Remaja
    materiData.remaja = {
        "cinta_rupiah": {
            "id": "cinta",
            "judul": "💝 CINTA RUPIAH",
            "deskripsi": "\"Mengenal, Merawat, dan Melindungi Mata Uang Kita\"",
            "konten": {
                "pengantar": "Zaman sekarang, uang palsu makin canggih! Sebagai generasi muda yang kritis, kamu harus bisa bedain mana uang asli dan palsu.",
                "poin_utama": [
                    { 
                        "icon": "🔍", 
                        "teks": "MENGENALI RUPIAH: Jadi Detektif Uang!", 
                        "subtitle": "",
                        "detail": "Dua jenis uang rupiah:\n• Uang Kertas (kertas khusus)\n• Uang Logam (berbagai bahan logam)\n\nCiri Umum yang Mudah Diingat:\n🦅 Garuda Pancasila - Lambang negara\n💯 Nilai nominal - Angka dan huruf\n🔢 Nomor seri - Kode unik setiap uang\n📅 Tahun emisi - Kapan uang ini diterbitkan\n✍️ Tanda tangan resmi - Pemerintah dan Bank Indonesia\n\nFitur Keamanan Canggih:\n• Warna cerah dan jelas - Tidak pudar atau buram\n• Benang pengaman - Garis berkilau yang tertanam\n• Tanda air - Gambar transparan saat diterawang\n• Cetak timbul - Tekstur yang terasa saat diraba"
                    },
                    { 
                        "icon": "🧼", 
                        "teks": "MERAWAT RUPIAH: Hormati Uang Kita!", 
                        "subtitle": "",
                        "detail": "3 Cara Merawat Rupiah:\n\n1. Rapi 📁\n• Simpan di dompet yang benar\n• Jangan dilipat sembarangan\n• Pisahkan uang besar dan kecil\n\n2. Resik/Bersih ✨\n• Jangan coret-coret! Uang bukan buku tulis\n• Jangan jadikan pembatas buku\n• Jaga tetap bersih, jaga nilainya\n\n3. Utuh 🔒\n• Jangan distaples! Uang bukan kertas ujian\n• Jangan disobek atau digunting\n• Hindari air atau panas berlebihan\n\nDampak nyata kalau kita semua peduli:\n• Uang bertahan lebih lama = ekonomi lebih efisien\n• Biaya cetak uang berkurang = dana bisa dialokasi untuk hal lain\n• Citra Indonesia sebagai negara yang menghargai mata uangnya"
                    },
                    { 
                        "icon": "🛡️", 
                        "teks": "MENJAGA DARI UANG PALSU: Waspada dan Cerdas!", 
                        "subtitle": "",
                        "detail": "3 Strategi Bank Indonesia:\n\n1. Preemptif (Pencegahan Dini) 🎯\n• Edukasi besar-besaran tentang ciri uang asli\n• Kampanye di media sosial dan platform digital\n• Kerjasama dengan influencer dan pembuat konten\n• Workshop dan seminar di sekolah\n\n2. Preventif (Pencegahan Aktif) 🔐\n• Teknologi keamanan tingkat tinggi pada uang\n• Prosedur pelaporan yang jelas\n• Sistem deteksi otomatis di bank dan ATM\n• Kontrol kualitas ketat dalam produksi uang\n\n3. Represif (Penegakan Hukum) ⚖️\n• Kerjasama dengan Botasupal\n• Sanksi pidana berat untuk pelaku\n• Penyelidikan mendalam jaringan pemalsu\n• Penuntutan maksimal untuk efek jera\n\nSebagai anak digital, kamu bisa bantu dengan:\n• Bagikan info tentang ciri uang asli di sosial media\n• Laporkan aktivitas mencurigakan\n• Edukasi teman-teman tentang bahaya uang palsu"
                    }
                ]
            }
        },
        "bangga_rupiah": {
            "id": "bangga",
            "judul": "🏆 BANGGA RUPIAH",
            "deskripsi": "\"Lebih dari Uang - Ini Identitas Kita\"",
            "konten": {
                "pengantar": "Bayangin kalau di perbatasan Indonesia-Malaysia, orang lebih suka pakai ringgit daripada rupiah. Gimana perasaan kamu? Itulah pentingnya rupiah sebagai simbol kedaulatan!",
                "poin_utama": [
                    { 
                        "icon": "🏆", 
                        "teks": "SIMBOL KEDAULATAN: Indonesia Kuat!", 
                        "subtitle": "",
                        "detail": "Kenapa penting:\n• Menunjukkan kemandirian ekonomi Indonesia\n• Membangun kepercayaan internasional terhadap Indonesia\n• Memperkuat posisi tawar Indonesia di kancah global\n• Mempertahankan identitas nasional di era globalisasi\n\nFakta menarik: Rupiah harus tersedia sampai ke daerah 3T (Terdepan, Terluar, Terpencil). Bank Indonesia punya program khusus untuk memastikan hal ini!"
                    },
                    { 
                        "icon": "💳", 
                        "teks": "PEMBAYARAN YANG SAH: Ketahui Hakmu!", 
                        "subtitle": "",
                        "detail": "Berdasarkan UU No. 7 Tahun 2011 tentang Mata Uang, RUPIAH WAJIB digunakan untuk transaksi di Indonesia.\n\nPenerapan di dunia nyata:\n• Belanja di mall, warung, toko online = HARUS terima rupiah\n• Gaji, upah, honorarium = HARUS dibayar rupiah\n• Kontrak, perjanjian = HARUS dalam rupiah\n• Harga barang/jasa = HARUS dicantumkan dalam rupiah\n\nKalau ada yang menolak rupiah?\n• Kamu bisa laporkan ke Bank Indonesia\n• Mereka bisa kena sanksi administratif\n• Ini hak kamu sebagai warga negara!"
                    },
                    { 
                        "icon": "🤝", 
                        "teks": "PEMERSATU BANGSA: Bersatu dalam Keberagaman", 
                        "subtitle": "",
                        "detail": "Perspektif sejarah:\nRupiah lahir dari semangat kemerdekaan. Sebelumnya, Indonesia pakai mata uang kolonial Belanda dan Jepang. Rupiah = simbol kemerdekaan ekonomi!\n\nKonteks modern:\nDari Sabang sampai Merauke, dari Miangas sampai Rote, semua pakai rupiah. Ini bukan cuma soal ekonomi, tapi tentang persatuan!\n\nTantangan era digital:\n• Dompet digital, mata uang kripto, mata uang asing makin populer\n• Tapi rupiah tetap jadi tulang punggung ekonomi Indonesia\n• Rupiah digital sedang dikembangkan Bank Indonesia\n\nTanggung jawab generasi kamu:\n• Pertahankan relevansi rupiah di era digital\n• Promosikan penggunaan rupiah di kalangan muda\n• Pahami nasionalisme ekonomi vs globalisasi"
                    }
                ]
            }
        },
        "paham_rupiah": {
            "id": "paham",
            "judul": "🧠 PAHAM RUPIAH",
            "deskripsi": "\"Pengelolaan Uang Cerdas untuk Generasi Cerdas\"",
            "konten": {
                "pengantar": "Evolusi digital yang kamu alami: Tunai → Kartu Debit → Mobile Banking → Dompet Digital → Mata Uang Kripto. Kemudahan ↑, tapi kebutuhan literasi keuangan makin tinggi!",
                "poin_utama": [
                    { 
                        "icon": "🔄", 
                        "teks": "BERINTERAKSI DENGAN UANG: Ekosistem Keuangan", 
                        "subtitle": "",
                        "detail": "Fungsi Dasar Uang:\n\n1. Satuan Hitung 📊\n• Semua harga dinyatakan dalam rupiah\n• Memudahkan perbandingan nilai barang/jasa\n• Standar pengukuran untuk aktivitas ekonomi\n\n2. Alat Tukar 💱\n• Ganti sistem barter yang ribet\n• Memudahkan perdagangan dan bisnis\n• Memungkinkan spesialisasi dan pembagian kerja\n\n3. Penyimpan Nilai 💎\n• Menjaga kekayaan dari waktu ke waktu\n• Tapi hati-hati dengan inflasi!\n• Bandingkan dengan instrumen investasi lain\n\nKesadaran risiko:\n• Kekhawatiran privasi data dalam pembayaran digital\n• Ancaman keamanan siber\n• Masalah perlindungan konsumen\n• Pentingnya edukasi keuangan"
                    },
                    { 
                        "icon": "🛒", 
                        "teks": "BERBELANJA DENGAN RUPIAH: Dampak Ekonomi", 
                        "subtitle": "",
                        "detail": "Dampak inflasi pada hidup kamu:\n• Harga makanan di kantin naik\n• Ongkos transportasi naik\n• Harga gadget impor naik\n• Daya beli uang jajan kamu turun\n\nNilai tukar penting:\n• Rupiah lemah → Produk impor mahal → Smartphone, laptop, konsol game naik harga\n• Rupiah kuat → Travelling ke luar negeri lebih terjangkau\n\nCara jadi konsumen cerdas:\n• Pahami tren harga dan pola musiman\n• Bandingkan harga di berbagai platform\n• Budgeting dan perencanaan keuangan\n• Dukung produk lokal untuk memperkuat rupiah\n\nLiterasi ekonomi untuk remaja:\n• Pahami indikator ekonomi dasar (inflasi, suku bunga, nilai tukar)\n• Baca berita finansial dengan pemikiran kritis\n• Pelajari dasar-dasar investasi sejak dini\n• Pahami dampak kebijakan ekonomi"
                    },
                    { 
                        "icon": "💰", 
                        "teks": "BERHEMAT: Minimalisme Bertemu Kebijaksanaan Finansial", 
                        "subtitle": "",
                        "detail": "Analisis kebutuhan vs keinginan:\n• Kebutuhan: Makanan, transport, pendidikan, kesehatan\n• Keinginan: Gadget terbaru, item fashion, hiburan\n• Area abu-abu: Smartphone (kebutuhan atau keinginan?)\n\nStrategi hemat cerdas:\n\n1. Aturan 50/30/20 (Dimodifikasi untuk Pelajar):\n• 50% untuk kebutuhan pokok\n• 30% untuk keinginan/hiburan\n• 20% untuk tabungan/investasi\n\n2. Teknik menunda kepuasan:\n• Tunggu 24-48 jam sebelum beli barang non-esensial\n• Tanya diri sendiri: \"Masih mau beli setelah seminggu?\"\n• Hindari pembelian impulsif\n\nTarget keuangan untuk usia kamu:\n• Dana darurat (walau kecil)\n• Dana pendidikan untuk kuliah\n• Pengembangan literasi investasi\n• Membangun riwayat kredit yang baik"
                    }
                ]
            }
        },        
    };

    // Data Kuis
    quizData = [
        { 
            "id": 1, 
            "pertanyaan": "Strategi Bank Indonesia dalam memerangi uang palsu yang berfokus pada edukasi melalui kerjasama dengan influencer dan pembuat konten digital termasuk dalam kategori:", 
            "pilihan": ["Strategi Preemptif", "Strategi Preventif", "Strategi Represif", "Strategi Botasupal"], 
            "jawaban_benar": 0, 
            "penjelasan": "Strategi Preemptif adalah pencegahan dini melalui edukasi besar-besaran, termasuk kampanye di media sosial dan kerjasama dengan influencer.", 
            "poin": 10 
        },
        { 
            "id": 2, 
            "pertanyaan": "Menurut UU No. 7 Tahun 2011 tentang Mata Uang, jika ada merchant yang menolak pembayaran rupiah tanpa alasan yang jelas, konsekuensi yang dapat diterima adalah:", 
            "pilihan": ["Denda maksimal Rp 1 miliar", "Sanksi administratif dari Bank Indonesia", "Pencabutan izin usaha", "Pidana penjara 2 tahun"], 
            "jawaban_benar": 1, 
            "penjelasan": "Merchant yang menolak rupiah dapat dikenakan sanksi administratif dari Bank Indonesia, dan masyarakat berhak melaporkannya.", 
            "poin": 15 
        },
        { 
            "id": 3, 
            "pertanyaan": "Dalam evolusi digital pembayaran 'Tunai → Kartu Debit → Mobile Banking → Dompet Digital → Mata Uang Kripto', yang paling tepat menggambarkan tren yang terjadi adalah:", 
            "pilihan": ["Kemudahan ↓, Privasi ↑, Keamanan ↑", "Kemudahan ↑, Privasi ↑, Keamanan ↓", "Kemudahan ↑, Privasi ↓, Kekhawatiran Keamanan ↑", "Kemudahan ↓, Privasi ↓, Keamanan ↑"], 
            "jawaban_benar": 2, 
            "penjelasan": "Seiring digitalisasi, kemudahan meningkat tapi privasi menurun dan kekhawatiran keamanan meningkat, sehingga literasi keuangan makin penting.", 
            "poin": 20 
        },
        { 
            "id": 4, 
            "pertanyaan": "Program Bank Indonesia untuk memastikan rupiah tersedia hingga daerah 3T (Terdepan, Terluar, Terpencil) bertujuan untuk:", 
            "pilihan": ["Meningkatkan literasi keuangan masyarakat", "Memperkuat simbol kedaulatan ekonomi Indonesia", "Mengurangi biaya operasional bank", "Mempermudah transaksi digital"], 
            "jawaban_benar": 1, 
            "penjelasan": "Program ini memperkuat rupiah sebagai simbol kedaulatan dan memastikan identitas nasional tetap terjaga di seluruh Indonesia.", 
            "poin": 10 
        },
        { 
            "id": 5, 
            "pertanyaan": "Dampak ekonomi makro dari kebiasaan berhemat generasi muda yang paling tepat adalah:", 
            "pilihan": ["Inflasi meningkat karena daya beli turun", "Tabungan individu → Tabungan nasional → Modal investasi", "Nilai tukar rupiah menurun", "Impor barang mewah meningkat"], 
            "jawaban_benar": 1, 
            "penjelasan": "Kebiasaan menabung individu berkontribusi pada tabungan nasional yang kemudian menjadi modal investasi untuk pembangunan ekonomi.", 
            "poin": 10 
        },
        { 
            "id": 6, 
            "pertanyaan": "Prinsip '3R Merawat Rupiah' yang mencakup Rapi, Resik, dan Utuh memiliki dampak ekonomi jangka panjang berupa:", 
            "pilihan": ["Meningkatkan nilai tukar rupiah terhadap dolar", "Mengurangi biaya cetak uang dan alokasi dana untuk hal lain", "Mempercepat digitalisasi pembayaran", "Meningkatkan investasi asing"], 
            "jawaban_benar": 1, 
            "penjelasan": "Merawat rupiah dengan baik membuat uang bertahan lebih lama, mengurangi biaya cetak, dan dana dapat dialokasikan untuk kepentingan lain.", 
            "poin": 10 
        },
        { 
            "id": 7, 
            "pertanyaan": "Botasupal dalam konteks strategi represif pemberantasan uang palsu adalah singkatan dari:", 
            "pilihan": ["Badan Koordinasi Pemberantasan Rupiah Palsu", "Badan Otoritas Supervisi Rupiah Palsu", "Biro Koordinasi Pemalsuan Rupiah", "Badan Operasi Pencegahan Rupiah Palsu"], 
            "jawaban_benar": 0, 
            "penjelasan": "Botasupal adalah Badan Koordinasi Pemberantasan Rupiah Palsu yang bekerja sama dengan Bank Indonesia dalam penegakan hukum.", 
            "poin": 15 
        },
        { 
            "id": 8, 
            "pertanyaan": "Ketika rupiah menguat terhadap mata uang asing, dampak yang paling dirasakan remaja Indonesia adalah:", 
            "pilihan": ["Harga gadget impor naik drastis", "Biaya travelling ke luar negeri lebih terjangkau", "Daya beli uang jajan menurun", "Harga makanan di kantin naik"], 
            "jawaban_benar": 1, 
            "penjelasan": "Rupiah kuat membuat mata uang asing relatif lebih murah, sehingga travelling ke luar negeri menjadi lebih terjangkau.", 
            "poin": 15 
        },
        { 
            "id": 9, 
            "pertanyaan": "Dalam strategi 'berbelanja berdasarkan nilai' untuk remaja, prioritas yang paling tepat adalah:", 
            "pilihan": ["Membeli gadget terbaru untuk prestise", "Mengutamakan barang bermerek terkenal", "Prioritaskan pengalaman daripada barang material", "Fokus pada item fashion trending"], 
            "jawaban_benar": 2, 
            "penjelasan": "Berbelanja berdasarkan nilai menekankan pada pengalaman yang memberikan pembelajaran dan pengembangan diri dibanding barang material.", 
            "poin": 20 
        },
        { 
            "id": 10, 
            "pertanyaan": "Perspektif sejarah rupiah sebagai 'simbol kemerdekaan ekonomi' merujuk pada fakta bahwa:", 
            "pilihan": ["Rupiah pertama kali dicetak tahun 1945", "Sebelum rupiah, Indonesia menggunakan mata uang kolonial Belanda dan Jepang", "Rupiah memiliki nilai yang lebih tinggi dari mata uang lain", "Rupiah diakui secara internasional"], 
            "jawaban_benar": 1, 
            "penjelasan": "Rupiah lahir dari semangat kemerdekaan menggantikan mata uang kolonial Belanda dan Jepang, menjadikannya simbol kemerdekaan ekonomi.", 
            "poin": 10 
        },
        { 
            "id": 11, 
            "pertanyaan": "Sebagai 'Digital Payment Advocate', peran paling strategis yang bisa dilakukan remaja adalah:", 
            "pilihan": ["Menggunakan mata uang kripto untuk semua transaksi", "Menghindari pembayaran digital sama sekali", "Mendukung pengembangan rupiah digital dan edukasi keamanan transaksi", "Mempromosikan mata uang asing dalam transaksi digital"], 
            "jawaban_benar": 2, 
            "penjelasan": "Digital Payment Advocate mendukung sistem pembayaran digital berbasis rupiah dan mengedukasi tentang keamanan transaksi digital.", 
            "poin": 15 
        },
        { 
            "id": 12, 
            "pertanyaan": "Dalam analisis 'kebutuhan vs keinginan', smartphone dikategorikan sebagai 'area abu-abu' karena:", 
            "pilihan": ["Harganya terlalu mahal untuk remaja", "Tidak semua remaja memilikinya", "Bisa menjadi kebutuhan (komunikasi, belajar) sekaligus keinginan (prestise, hiburan)", "Teknologinya terlalu kompleks"], 
            "jawaban_benar": 2, 
            "penjelasan": "Smartphone berada di area abu-abu karena dapat berfungsi sebagai kebutuhan untuk komunikasi dan pendidikan, sekaligus keinginan untuk prestise dan hiburan.", 
            "poin": 20 
        }
    ];

    // Data Game
    gameData = [
        { "id": "1k", "nilai": 1000, "nilai_display": "Rp 1.000", "image": "assets/images/money/rupiah_1k.png" },
        { "id": "2k", "nilai": 2000, "nilai_display": "Rp 2.000", "image": "assets/images/money/rupiah_2k.png" },
        { "id": "5k", "nilai": 5000, "nilai_display": "Rp 5.000", "image": "assets/images/money/rupiah_5k.png" },
        { "id": "10k", "nilai": 10000, "nilai_display": "Rp 10.000", "image": "assets/images/money/rupiah_10k.png" },
        { "id": "20k", "nilai": 20000, "nilai_display": "Rp 20.000", "image": "assets/images/money/rupiah_20k.png" },
        { "id": "50k", "nilai": 50000, "nilai_display": "Rp 50.000", "image": "assets/images/money/rupiah_50k.png" },
        { "id": "100k", "nilai": 100000, "nilai_display": "Rp 100.000", "image": "assets/images/money/rupiah_100k.png" },
        { "id": "100c", "nilai": 100, "nilai_display": "Rp 100", "image": "assets/images/money/koin_100.png" },
        { "id": "200c", "nilai": 200, "nilai_display": "Rp 200", "image": "assets/images/money/koin_200.png" },
        { "id": "500c", "nilai": 500, "nilai_display": "Rp 500", "image": "assets/images/money/koin_500.png" },
        { "id": "1000c", "nilai": 1000, "nilai_display": "Rp 1.000", "image": "assets/images/money/koin_1000.png" }
    ];
}


// Navigasi
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }

    const body = document.body;
    body.classList.remove('main-background', 'anak-background', 'remaja-background');

    if (pageId === 'beranda' || pageId === 'info') {
        body.classList.add('main-background');
    } else if (pageId === 'anak-anak' || pageId === 'edukasi-anak' || pageId === 'game') {
        body.classList.add('anak-background');
    } else if (pageId === 'remaja' || pageId === 'edukasi-remaja' || pageId === 'kuis') {
        body.classList.add('remaja-background');
    }

    if (pageId === 'kuis') {
        initQuiz();
    } else if (pageId === 'game') {
        initGame();
    } else if (pageId === 'edukasi-anak') {
        renderEdukasiAnak();
    } else if (pageId === 'edukasi-remaja') {
        renderEdukasiRemaja();
    }
    
    window.scrollTo(0, 0);
}


// Fungsi Edukasi Anak
function renderEdukasiAnak() {
    const topicContainer = document.getElementById('topic-anak-content');
    if (!materiData.anak || !topicContainer) return;
    
    let html = '';
    const topics = Object.values(materiData.anak);
    topics.forEach((topic, index) => {
        const isReverse = index % 2 !== 0;
        const reverseClass = isReverse ? 'reverse' : '';
        
        html += `
        <div class="topic-section ${reverseClass}">
            <div class="topic-image">
                <div class="rupiah-showcase">
                    <div class="rupiah-note">
                        <div class="note-front">${topic.id === 'cinta' ? '💝' : topic.id === 'bangga' ? '🏆' : '🧠'}</div>
                        <div class="note-text">${topic.judul.split(' ')[1]}</div>
                    </div>
                </div>
            </div>
            <div class="topic-text">
                <h2>${topic.judul}</h2>
                <div class="highlight-box">
                    <p><strong>${topic.deskripsi}</strong></p>
                    <p>${topic.konten.pengantar}</p>
                </div>
                <ul class="topic-points">
                    ${topic.konten.poin_utama.map((point, pointIndex) => `
                        <li class="expandable-point" onclick="toggleExplanation('${topic.id}-${pointIndex}')">
                            ${point.icon} ${point.teks} ${point.subtitle ? '<br><small>' + point.subtitle + '</small>' : ''}
                            <div class="point-explanation" id="${topic.id}-${pointIndex}" style="display: none;">
                                <div class="explanation-content">
                                    ${point.detail.replace(/\n/g, '<br>')}
                                </div>
                            </div>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>
        `;
    });
    
    topicContainer.innerHTML = html;
}

//fungsi toggleExplanation
function toggleExplanation(id) {
    const explanation = document.getElementById(id);
    if (explanation) {
        if (explanation.style.display === 'none' || explanation.style.display === '') {
            // Sembunyikan semua penjelasan yang sedang terbuka pada halaman
            document.querySelectorAll('.point-explanation').forEach(el => {
                if(el.id !== id) {
                    el.style.display = 'none';
                }
            });
            // Tampilkan penjelasan yang diklik
            explanation.style.display = 'block';
            explanation.style.animation = 'fadeIn 0.3s ease-in';
        } else {
            explanation.style.display = 'none';
        }
    }
}

// Fungsi Edukasi Remaja
function renderEdukasiRemaja() {
    const topicContainer = document.getElementById('topic-remaja-content');
    if (!materiData.remaja || !topicContainer) return;

    let html = '';
    const topics = Object.values(materiData.remaja);
    topics.forEach((topic, index) => {
        const isReverse = index % 2 !== 0;
        const reverseClass = isReverse ? 'reverse' : '';
        
        html += `
        <div class="topic-section ${reverseClass}">
            <div class="topic-image">
                <div class="rupiah-showcase">
                    <div class="rupiah-note">
                        <div class="note-front">${topic.id === 'cinta' ? '💝' : topic.id === 'bangga' ? '🏆' : '🧠'}</div>
                        <div class="note-text">${topic.judul.split(' ')[1]}</div>
                    </div>
                </div>
            </div>
            <div class="topic-text">
                <h2>${topic.judul}</h2>
                <div class="highlight-box">
                    <p><strong>${topic.deskripsi}</strong></p>
                    <p>${topic.konten.pengantar}</p>
                </div>
                <ul class="topic-points">
                    ${topic.konten.poin_utama.map((point, pointIndex) => `
                        <li class="expandable-point" onclick="toggleExplanation('${topic.id}-${pointIndex}')">
                            ${point.icon} ${point.teks} ${point.subtitle ? '<br><small>' + point.subtitle + '</small>' : ''}
                            <div class="point-explanation" id="${topic.id}-${pointIndex}" style="display: none;">
                                <div class="explanation-content">
                                    ${point.detail.replace(/\n/g, '<br>')}
                                </div>
                            </div>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>
        `;
    });
    
    topicContainer.innerHTML = html;
}

// Fungsi untuk toggle display penjelasan
function toggleExplanation(id) {
    const explanation = document.getElementById(id);
    if (explanation) {
        if (explanation.style.display === 'none' || explanation.style.display === '') {
            // Sembunyikan semua penjelasan yang sedang terbuka
            document.querySelectorAll('.point-explanation').forEach(el => {
                if(el.id !== id) {
                    el.style.display = 'none';
                }
            });

            // Tampilkan penjelasan yang diklik
            explanation.style.display = 'block';
            explanation.style.animation = 'fadeIn 0.3s ease-in';
        } else {
            explanation.style.display = 'none';
        }
    }
}



// Fungsi Kuis
let currentQuizQuestion = 0;
let quizScore = 0;
let selectedAnswerIndex = null;
let quizAnswered = false;

function initQuiz() {
    if (!quizData || quizData.length === 0) {
        console.error("Quiz data not available.");
        return;
    }
    
    currentQuizQuestion = 0;
    quizScore = 0;
    selectedAnswerIndex = null;
    quizAnswered = false;
    
    quizData.sort(() => Math.random() - 0.5);
    
    document.getElementById('quiz-title').textContent = "🧩 Kuis Cinta Rupiah";
    document.getElementById('quiz-content').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    
    loadQuizQuestion();
}

function loadQuizQuestion() {
    if (currentQuizQuestion >= quizData.length) {
        showQuizResult();
        return;
    }
    
    const question = quizData[currentQuizQuestion];
    const questionTextEl = document.getElementById('question-text');
    const optionsGridEl = document.getElementById('options-grid');
    const nextBtn = document.getElementById('next-btn');
    const explanationBox = document.getElementById('explanation-box');
    
    if (questionTextEl) questionTextEl.textContent = question.pertanyaan;
    document.getElementById('quiz-question-num').textContent = currentQuizQuestion + 1;
    document.getElementById('quiz-total').textContent = quizData.length;
    document.getElementById('progress-fill').style.width = `${((currentQuizQuestion) / quizData.length) * 100}%`;
    
    if (optionsGridEl) {
        optionsGridEl.innerHTML = '';
        question.pilihan.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span> <span class="option-text">${option}</span>`;
            button.onclick = () => handleQuizSelection(index);
            optionsGridEl.appendChild(button);
        });
    }

    if (nextBtn) nextBtn.style.display = 'none';
    if (explanationBox) explanationBox.style.display = 'none';
    selectedAnswerIndex = null;
    quizAnswered = false;
}

function handleQuizSelection(index) {
    if (quizAnswered) return;

    selectedAnswerIndex = index;
    const options = document.querySelectorAll('#options-grid .option-btn');
    options.forEach(btn => btn.classList.remove('selected'));
    options[index].classList.add('selected');

    processQuizAnswer();
}

function processQuizAnswer() {
    if (selectedAnswerIndex === null || quizAnswered) return;
    
    quizAnswered = true;
    const currentQuestion = quizData[currentQuizQuestion];
    const correctIndex = currentQuestion.jawaban_benar;
    const options = document.querySelectorAll('#options-grid .option-btn');
    const nextBtn = document.getElementById('next-btn');
    const explanationBox = document.getElementById('explanation-box');
    
    options.forEach((btn, index) => {
        btn.disabled = true;
        if (index === correctIndex) {
            btn.classList.add('correct');
        } else if (index === selectedAnswerIndex) {
            btn.classList.add('wrong');
        }
    });

    if (selectedAnswerIndex === correctIndex) {
        quizScore += currentQuestion.poin || 10;
    }

    if (explanationBox) {
        document.getElementById('explanation-text').textContent = currentQuestion.penjelasan;
        explanationBox.style.display = 'block';
    }

    if (nextBtn) {
        nextBtn.style.display = 'inline-flex';
        nextBtn.onclick = () => {
            currentQuizQuestion++;
            loadQuizQuestion();
        };
    }
}

function showQuizResult() {
    if (document.getElementById('quiz-content')) document.getElementById('quiz-content').style.display = 'none';
    if (document.getElementById('quiz-result')) document.getElementById('quiz-result').style.display = 'block';
    
    const finalScoreEl = document.getElementById('final-score');
    const finalTotalEl = document.getElementById('final-total');
    const resultMessageEl = document.getElementById('result-message');
    
    const totalQuestions = quizData.length;
    const totalPoints = quizData.reduce((total, q) => total + q.poin, 0);
    const percentage = (quizScore / totalPoints) * 100;
    
    if (finalScoreEl) finalScoreEl.textContent = quizScore;
    if (finalTotalEl) finalTotalEl.textContent = totalPoints;
    
    let message = "";
    if (percentage >= 80) {
        message = "🎉 Luar biasa! Anda benar-benar memahami Rupiah dengan sangat baik. Pengetahuan Anda tentang mata uang Indonesia sangat mengesankan!";
    } else if (percentage >= 60) {
        message = "👍 Bagus! Pengetahuan Anda tentang Rupiah sudah cukup baik, namun masih ada ruang untuk pembelajaran lebih lanjut.";
    } else if (percentage >= 40) {
        message = "📚 Tidak buruk! Anda memiliki pemahaman dasar tentang Rupiah. Cobalah pelajari lebih banyak di bagian Topik.";
    } else {
        message = "🤔 Sepertinya Anda perlu belajar lebih banyak tentang Rupiah. Jangan berkecil hati! Kunjungi bagian Topik untuk meningkatkan pengetahuan Anda.";
    }
    
    if (resultMessageEl) resultMessageEl.textContent = message;
    if (document.getElementById('progress-fill')) document.getElementById('progress-fill').style.width = '100%';
}

function restartQuiz() {
    initQuiz();
}


// Fungsi Game
let gameScore = 0;
let gameLevel = 1;
let gameLives = 3;
let currentGameQuestionCount = 0;
let gameCurrentMoney = null;

function initGame() {
    if (!gameData || gameData.length === 0) {
        console.error("Game data not available.");
        return;
    }
    
    gameScore = 0;
    gameLevel = 1;
    gameLives = 3;
    currentGameQuestionCount = 0;
    
    updateGameStats();
    showGameQuestion();
}

function updateGameStats() {
    const scoreEl = document.getElementById('game-score');
    const levelEl = document.getElementById('game-level');
    const livesEl = document.getElementById('game-lives');
    
    if (scoreEl) scoreEl.textContent = gameScore;
    if (levelEl) levelEl.textContent = gameLevel;
    if (livesEl) livesEl.textContent = '❤️'.repeat(gameLives);
}

function showGameQuestion() {
    if (gameLives <= 0) {
        gameOver();
        return;
    }

    if (currentGameQuestionCount >= 5) {
        levelUp();
        return;
    }
    
    gameCurrentMoney = gameData[Math.floor(Math.random() * gameData.length)];
    
    const moneyImageEl = document.getElementById('money-image-img');
    const moneyValueEl = document.getElementById('money-value');
    const optionsGridEl = document.getElementById('game-options-grid');
    const feedbackEl = document.getElementById('game-feedback');
    
    if (moneyImageEl) moneyImageEl.src = gameCurrentMoney.image;
    if (moneyValueEl) moneyValueEl.textContent = "Rp ???";
    if (feedbackEl) {
        feedbackEl.textContent = "";
        feedbackEl.style.color = 'inherit';
    }
    
    const options = [gameCurrentMoney.nilai_display];
    while (options.length < 4) {
        const randomMoney = gameData[Math.floor(Math.random() * gameData.length)];
        if (!options.includes(randomMoney.nilai_display)) {
            options.push(randomMoney.nilai_display);
        }
    }
    
    options.sort(() => Math.random() - 0.5);
    
    if (optionsGridEl) {
        optionsGridEl.innerHTML = '';
        options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.onclick = () => checkGameAnswer(option, gameCurrentMoney.nilai_display);
            optionsGridEl.appendChild(button);
        });
    }
}

function checkGameAnswer(selectedValue, correctValue) {
    const options = document.querySelectorAll('#game-options-grid .option-btn');
    const feedback = document.getElementById('game-feedback');
    const moneyValue = document.getElementById('money-value');
    
    options.forEach(option => {
        option.disabled = true;
        if (option.textContent === correctValue) {
            option.classList.add('correct');
        } else if (option.textContent === selectedValue) {
            option.classList.add('wrong');
        }
    });
    
    if (moneyValue) {
        moneyValue.textContent = correctValue;
    }
    
    if (selectedValue === correctValue) {
        gameScore += 10;
        if (feedback) {
            feedback.textContent = "🎉 Benar! +10 poin";
            feedback.style.color = "#4caf50";
        }
    } else {
        gameLives--;
        if (feedback) {
            feedback.textContent = `❌ Salah! Jawaban benar: ${correctValue}`;
            feedback.style.color = "#f44336";
        }
    }
    
    updateGameStats();
    currentGameQuestionCount++;
    
    setTimeout(() => {
        showGameQuestion();
    }, 2000);
}

function levelUp() {
    gameLevel++;
    currentGameQuestionCount = 0;
    gameScore += 50;
    updateGameStats();
    alert(`🎉 Selamat! Naik ke level ${gameLevel}!\n\nSkor: ${gameScore}\nNyawa: ${gameLives}`);
    showGameQuestion();
}

function gameOver() {
    const message = `🎮 Game Over!\n\nSkor akhir: ${gameScore}\nLevel tertinggi: ${gameLevel}\n\nTerima kasih sudah bermain!`;
    alert(message);
    initGame();
}

// Fungsi Utilitas dan Animasi
function addFloatingEffect() {
    const coins = document.querySelectorAll('.coin');
    coins.forEach((coin, index) => {
        coin.style.animationDelay = `${index * 0.5}s`;
    });
}
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addFloatingEffect, 1000);
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
}); 