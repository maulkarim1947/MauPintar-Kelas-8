export interface QuestionItem {
  number: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctKey: "A" | "B" | "C" | "D";
  explanation: string;
}

export interface SubjectBank {
  id: string;
  name: string;
  shortName: string;
  lang: "id-ID" | "en-US";
  blockColor: "emerald" | "diamond" | "oak" | "gold" | "lapis" | "redstone" | "iron";
  rawTitle: string;
  questions: QuestionItem[];
}

export const SUBJECT_BANKS: SubjectBank[] = [
  {
    "id": "bahasa-indonesia",
    "name": "Bahasa Indonesia",
    "shortName": "B. Indonesia",
    "lang": "id-ID",
    "blockColor": "emerald",
    "rawTitle": "BAHASA INDONESIA",
    "questions": [
      {
        "number": 1,
        "question": "Di halaman rumah di Sidoarjo, Raka mengamati pohon mangga milik kakeknya selama dua pekan. Ia mencatat tinggi batang 2,4 meter, warna daun hijau tua, serta buah yang manis. Saat menulis laporan, Raka menambahkan anggapan pribadi bahwa pohon mangga kakeknya pasti paling istimewa dibandingkan seluruh pohon buah di desa tersebut. Bagian yang kurang tepat untuk teks laporan hasil observasi adalah ....",
        "options": {
          "A": "Penilaian subjektif mengenai keistimewaan pohon mangga",
          "B": "Pengukuran tinggi batang utama pohon mangga",
          "C": "Pengamatan warna daun pada pohon mangga",
          "D": "Pencatatan waktu pengamatan selama dua pekan"
        },
        "correctKey": "A",
        "explanation": "Teks LHO harus objektif dan faktual; anggapan pribadi bahwa pohon paling istimewa termasuk opini subjektif."
      },
      {
        "number": 2,
        "question": "Dalam tugas kelompok Bahasa Indonesia, Nisa menyusun laporan hasil observasi tentang budidaya lele di kolam terpal warga Sidoarjo. Paragraf pertamanya berbunyi: \"Lele adalah salah satu jenis ikan air tawar yang banyak dibudidayakan masyarakat karena pertumbuhannya relatif cepat dan tahan terhadap kondisi air tertentu.\" Kalimat tersebut paling tepat dikategorikan sebagai bagian ....",
        "options": {
          "A": "Pernyataan umum dengan kopula definisi jelas",
          "B": "Deskripsi bagian rincian fisik tubuh ikan",
          "C": "Deskripsi manfaat hasil panen budidaya lele",
          "D": "Penutup simpulan dari keseluruhan hasil pengamatan"
        },
        "correctKey": "A",
        "explanation": "Memuat definisi umum objek dengan kopula \"adalah\"."
      },
      {
        "number": 3,
        "question": "Bima membaca dua paragraf dalam laporan observasi tentang tanaman bakau di kawasan pesisir. Paragraf pertama merinci batang berkayu keras, akar tunjang mencengkeram lumpur, dan daun tebal berlapis lilin. Paragraf kedua memaparkan data persentase penyerapan karbon serta fungsi kawasan bakau menahan abrasi pantai. Perbedaan jenis paragraf pada kedua kutipan tersebut adalah ....",
        "options": {
          "A": "Paragraf pertama menggambarkan ciri, paragraf kedua memaparkan",
          "B": "Paragraf pertama memaparkan data, paragraf kedua menggambarkan ciri",
          "C": "Paragraf pertama menyimpulkan manfaat, paragraf kedua mendefinisikan istilah",
          "D": "Paragraf pertama memuat opini, paragraf kedua menyusun langkah"
        },
        "correctKey": "A",
        "explanation": "Paragraf pertama menggambarkan ciri fisik (deskripsi), sedangkan paragraf kedua memaparkan data dan fungsi (eksposisi)."
      },
      {
        "number": 4,
        "question": "Ketika mengetik laporan hasil observasi mengenai kegiatan belajar daring siswa SMP di Sidoarjo, Dita menuliskan beberapa istilah asing dan daerah. Ia ragu apakah kata \"online\" dan \"gedhang\" perlu diberi perlakuan khusus sesuai kaidah penulisan ejaan yang berlaku. Ketentuan penulisan yang tepat untuk kedua kata tersebut adalah ....",
        "options": {
          "A": "Keduanya dicetak miring karena belum baku",
          "B": "Keduanya dicetak tebal agar mudah dibaca",
          "C": "Keduanya diberi tanda kutip ganda penuh",
          "D": "Keduanya ditulis kapital pada awal kata"
        },
        "correctKey": "A",
        "explanation": "Kata bahasa asing (\"online\") maupun bahasa daerah (\"gedhang\") yang belum diserap baku ke KBBI ditulis miring."
      },
      {
        "number": 5,
        "question": "Sinta memperbaiki tanda baca pada draf laporan observasi sebelum dikumpulkan kepada guru. Kalimat awalnya berbunyi: \"Pengamatan dilakukan pada hari Senin tetapi cuaca hujan deras mengguyur wilayah sekolah sejak pagi.\" Perbaikan tanda baca koma yang tepat pada kalimat tersebut adalah ....",
        "options": {
          "A": "Membubuhkan koma sebelum kata penghubung tetapi",
          "B": "Membubuhkan koma setelah kata penghubung tetapi",
          "C": "Membubuhkan koma sebelum kata hari Senin",
          "D": "Membubuhkan koma setelah kata hujan deras"
        },
        "correctKey": "A",
        "explanation": "Tanda koma wajib ditulis sebelum kata penghubung pertentangan seperti \"tetapi\"."
      },
      {
        "number": 6,
        "question": "Dalam sebuah paragraf laporan hasil observasi tentang perpustakaan sekolah, kalimat utamanya berada di akhir paragraf dan menyimpulkan seluruh rincian sebelumnya. Rincian tersebut membahas rak buku kayu, meja baca panjang, ruang berpendingin udara, dan pencahayaan lampu yang terang. Letak gagasan utama pada paragraf tersebut berada pada ....",
        "options": {
          "A": "Kalimat terakhir sebagai simpulan seluruh uraian",
          "B": "Kalimat pertama sebagai pembuka seluruh uraian",
          "C": "Kalimat kedua sebagai penguat contoh fakta",
          "D": "Kalimat ketiga sebagai perinci bagian ruang"
        },
        "correctKey": "A",
        "explanation": "Gagasan utama yang berada di akhir paragraf setelah perincian disebut paragraf induktif."
      },
      {
        "number": 7,
        "question": "Bayu mencatat hasil pengamatan terhadap seekor kucing peliharaan di rumahnya. Ia menuliskan berat badan kucing 4,2 kilogram, usia 1,5 tahun, serta bulu berwarna putih keabu-abuan dengan ekor panjang. Jenis data yang ditunjukkan oleh angka berat badan dan usia pada catatan Bayu adalah ....",
        "options": {
          "A": "Data kuantitatif berupa ukuran dan angka",
          "B": "Data kualitatif berupa sifat dan warna",
          "C": "Opini pribadi mengenai kondisi hewan peliharaan",
          "D": "Dugaan sementara sebelum melakukan pengamatan langsung"
        },
        "correctKey": "A",
        "explanation": "Data angka (4,2 kg dan 1,5 tahun) merupakan data kuantitatif."
      },
      {
        "number": 8,
        "question": "Yusuf hendak menulis teks laporan hasil observasi tentang pembuatan terasi udang di desa pesisir. Ia sudah menentukan topik serta tujuan pengamatan, lalu turun langsung ke lokasi untuk mencatat fakta yang terlihat. Tahapan berikutnya yang paling tepat dilakukan Yusuf sebelum menulis teks utuh adalah ....",
        "options": {
          "A": "Menyusun kerangka laporan sesuai struktur baku",
          "B": "Membagikan angket kepada seluruh warga desa",
          "C": "Memasang poster ajakan di papan pengumuman",
          "D": "Mewawancarai kepala sekolah di ruang guru"
        },
        "correctKey": "A",
        "explanation": "Setelah menentukan topik/tujuan dan mencatat data observasi, langkah berikutnya adalah menyusun kerangka sesuai struktur."
      },
      {
        "number": 9,
        "question": "Rani membaca teks laporan hasil observasi yang memuat bagian penjelasan mengenai kegunaan tanaman lidah buaya sebagai bahan pelembap alami kulit dan perawatan rambut. Bagian struktur teks laporan hasil observasi yang ditunjukkan oleh informasi tersebut adalah ....",
        "options": {
          "A": "Deskripsi manfaat yang bersifat penutup opsional",
          "B": "Pernyataan umum yang memuat definisi objek",
          "C": "Deskripsi bagian yang merinci struktur fisik",
          "D": "Judul laporan yang menggambarkan keseluruhan isi"
        },
        "correctKey": "A",
        "explanation": "Penjelasan kegunaan/fungsi objek merupakan deskripsi manfaat yang bersifat opsional."
      },
      {
        "number": 10,
        "question": "Guru meminta siswa menuliskan kalimat yang memuat perincian tiga objek atau lebih menggunakan tanda baca titik dua secara benar. Kalimat yang tepat untuk memenuhi kaidah penggunaan tanda baca titik dua tersebut adalah ....",
        "options": {
          "A": "Siswa menyiapkan perlengkapan berikut: buku, penggaris, pensil",
          "B": "Siswa menyiapkan: buku, penggaris, dan pensil warna",
          "C": "Siswa membeli: buku tulis dan pensil baru",
          "D": "Siswa membawa: tas sekolah untuk belajar bersama"
        },
        "correctKey": "A",
        "explanation": "Titik dua dipakai pada akhir pernyataan lengkap (\"perlengkapan berikut:\") yang diikuti perincian."
      },
      {
        "number": 11,
        "question": "OSIS SMP di Sidoarjo membuat media promosi untuk mengajak siswa mengurangi sampah plastik sekali pakai di kantin sekolah. Media tersebut dipasang di dinding mading sekolah dengan perpaduan ilustrasi menarik serta tulisan singkat yang mencolok. Jenis media promosi yang dibuat OSIS tersebut adalah ....",
        "options": {
          "A": "Poster yang memadukan gambar dan kata",
          "B": "Slogan yang mengutamakan kekuatan kata saja",
          "C": "Berita singkat yang memuat unsur peristiwa",
          "D": "Laporan observasi yang berisi data angka"
        },
        "correctKey": "A",
        "explanation": "Poster memadukan unsur gambar dan kata-kata serta dipajang di tempat umum."
      },
      {
        "number": 12,
        "question": "Sebuah toko perlengkapan olahraga di Sidoarjo memasang spanduk bertuliskan: \"Sepatu Lari Ringan Nyaman, Diskon 25% Khusus Akhir Pekan Ini!\". Tujuan utama dari pemasangan teks promosi tersebut adalah ....",
        "options": {
          "A": "Menarik pembeli agar memanfaatkan potongan harga",
          "B": "Mengajak warga menjaga kebersihan lingkungan sekitar",
          "C": "Menjelaskan proses pembuatan sepatu secara rinci",
          "D": "Melaporkan hasil penjualan selama satu bulan"
        },
        "correctKey": "A",
        "explanation": "Iklan komersial bertujuan mempromosikan produk/promo agar menarik pembeli."
      },
      {
        "number": 13,
        "question": "Karang taruna desa membuat kampanye hemat listrik melalui tulisan pendek berbunyi: \"Matikan Lampu Saat Siang, Hemat Energi Masa Depan.\" Jika dibandingkan dengan iklan komersial produk elektronik, kampanye karang taruna tersebut termasuk ke dalam ....",
        "options": {
          "A": "Iklan nonkomersial yang mengajak kepedulian sosial",
          "B": "Iklan komersial yang mengejar keuntungan usaha",
          "C": "Laporan hasil observasi yang bersifat objektif",
          "D": "Artikel ilmiah populer yang memuat riset"
        },
        "correctKey": "A",
        "explanation": "Imbauan hemat energi tanpa motif laba bisnis termasuk iklan nonkomersial."
      },
      {
        "number": 14,
        "question": "Dalam lomba membuat iklan layanan masyarakat tentang gerakan membaca, Fajar menulis kalimat: \"Yuk, biasakan membaca buku minimal lima belas menit setiap hari sebelum tidur!\" Ciri kebahasaan yang menonjol pada kalimat tersebut adalah ....",
        "options": {
          "A": "Kalimat persuasif dengan kata ajakan halus",
          "B": "Kalimat imperatif dengan akhiran partikel lah",
          "C": "Kalimat perbandingan dengan kata lebih dari",
          "D": "Kalimat analogi dengan kata kiasan ibarat"
        },
        "correctKey": "A",
        "explanation": "Kata \"Yuk\" menunjukkan kalimat persuasif yang membujuk secara halus."
      },
      {
        "number": 15,
        "question": "Sebuah poster kesehatan lingkungan mencantumkan kalimat: \"Buanglah sampah pada tempatnya demi menjaga saluran air tetap lancar!\" Bentuk kalimat yang digunakan pada poster tersebut adalah ....",
        "options": {
          "A": "Kalimat imperatif berisi perintah dengan seru",
          "B": "Kalimat persuasif berisi ajakan halus santun",
          "C": "Kalimat fakta berisi data hasil penelitian",
          "D": "Kalimat tanya berisi permintaan informasi umum"
        },
        "correctKey": "A",
        "explanation": "Kata \"Buanglah\" dengan akhiran \"-lah\" dan tanda seru menandai kalimat imperatif."
      },
      {
        "number": 16,
        "question": "Sebuah frasa pendek berbunyi: \"Sekolah Sehat, Generasi Hebat, Masa Depan Kuat.\" Frasa tersebut dirancang agar mudah diingat, ringkas, dan mencerminkan semangat utama tanpa menampilkan gambar ilustrasi. Bentuk teks tersebut paling tepat disebut ....",
        "options": {
          "A": "Slogan yang mengutamakan kekuatan kata singkat",
          "B": "Poster yang mengutamakan gambar berukuran besar",
          "C": "Iklan komersial yang menawarkan barang dagangan",
          "D": "Paragraf eksposisi yang memaparkan data statistik"
        },
        "correctKey": "A",
        "explanation": "Slogan berupa kalimat/frasa pendek yang mengutamakan kekuatan kata tanpa gambar."
      },
      {
        "number": 17,
        "question": "Rina merancang poster ajakan tertib berlalu lintas bagi siswa yang bersepeda ke sekolah. Setelah menentukan tujuan serta sasaran pembaca, ia merumuskan inti pesan lalu memilih kata-kata yang singkat dan mudah dipahami. Langkah berikutnya yang perlu dilakukan Rina adalah ....",
        "options": {
          "A": "Menyusun tata letak gambar dan tulisan",
          "B": "Mewawancarai kepala dinas perhubungan setempat dulu",
          "C": "Menghitung rata-rata curah hujan tahunan daerah",
          "D": "Membuat daftar pustaka dari jurnal ilmiah"
        },
        "correctKey": "A",
        "explanation": "Setelah merumuskan pesan dan bahasa, langkah berikutnya menyusun visual/ilustrasi poster."
      },
      {
        "number": 18,
        "question": "Dua iklan ditampilkan berdampingan: iklan pertama mempromosikan minuman kemasan sehat dengan harga terjangkau, sedangkan iklan kedua mengajak warga menanam pohon di pekarangan rumah. Perbedaan mendasar kedua iklan tersebut terletak pada ....",
        "options": {
          "A": "Tujuan komersial mencari laba dan nonkomersial",
          "B": "Penggunaan gambar ilustrasi dan tanda seru",
          "C": "Penempatan kalimat ajakan dan kalimat tanya",
          "D": "Jumlah kata pembuka dan penutup pesan"
        },
        "correctKey": "A",
        "explanation": "Iklan komersial berorientasi keuntungan ekonomi, sedangkan iklan nonkomersial mengajak kepedulian sosial."
      },
      {
        "number": 19,
        "question": "Damar menulis kalimat ajakan untuk mengikuti kegiatan donor darah remaja di balai desa: \"Mari bersama-sama membantu sesama melalui aksi kemanusiaan yang penuh kepedulian.\" Kata kunci yang menandai sifat persuasif pada kalimat tersebut adalah ....",
        "options": {
          "A": "Kata mari yang mengajak secara halus",
          "B": "Kata melalui yang menunjukkan alat bantu",
          "C": "Kata penuh yang menerangkan jumlah sifat",
          "D": "Kata balai yang menunjukkan tempat kegiatan"
        },
        "correctKey": "A",
        "explanation": "Kata \"Mari\" merupakan penanda utama kalimat persuasif."
      },
      {
        "number": 20,
        "question": "Sebuah poster peringatan bahaya penyalahgunaan gawai menjelang waktu tidur mencantumkan kalimat: \"Jangan bermain gawai terlalu larut malam!\" Kalimat tersebut termasuk ke dalam jenis kalimat ....",
        "options": {
          "A": "Imperatif larangan yang diakhiri tanda seru",
          "B": "Persuasif ajakan yang menggunakan kata ayo",
          "C": "Definisi umum yang memakai kata adalah",
          "D": "Perbandingan langsung yang memakai kata daripada"
        },
        "correctKey": "A",
        "explanation": "Kata \"Jangan\" disertai tanda seru menandai kalimat imperatif larangan."
      },
      {
        "number": 21,
        "question": "Nadia membaca tulisan di majalah remaja mengenai manfaat tidur cukup bagi konsentrasi belajar siswa SMP. Penulis menjelaskan hasil penelitian tidur secara santai dan komunikatif agar mudah dipahami pembaca umum. Jenis tulisan yang dibaca Nadia tersebut adalah ....",
        "options": {
          "A": "Artikel ilmiah populer berbahasa ringan komunikatif",
          "B": "Teks laporan hasil observasi bersifat rahasia",
          "C": "Slogan singkat tanpa penjelasan alasan logis",
          "D": "Poster layanan masyarakat berisi gambar saja"
        },
        "correctKey": "A",
        "explanation": "Artikel ilmiah populer memuat ilmu pengetahuan dengan bahasa yang ringan dan mudah dipahami khalayak luas."
      },
      {
        "number": 22,
        "question": "Dalam sebuah artikel ilmiah populer tentang sampah organik, terdapat dua kalimat berikut. Kalimat (1): \"Berdasarkan data dinas lingkungan hidup, sampah sisa makanan menyumbang sekitar empat puluh persen volume sampah rumah tangga.\" Kalimat (2): \"Sebaiknya setiap keluarga mengolah sisa makanan menjadi kompos sejak dini.\" Pernyataan yang tepat mengenai kedua kalimat tersebut adalah ....",
        "options": {
          "A": "Kalimat kesatu fakta, kalimat kedua opini",
          "B": "Kalimat kesatu opini, kalimat kedua fakta",
          "C": "Keduanya merupakan fakta hasil observasi lapangan",
          "D": "Keduanya merupakan opini subjektif penulis artikel"
        },
        "correctKey": "A",
        "explanation": "Kalimat (1) memuat data/persentase nyata (fakta), sedangkan kalimat (2) berisi anjuran/saran (\"Sebaiknya\", opini)."
      },
      {
        "number": 23,
        "question": "Untuk melengkapi artikel ilmiah populer tentang pemanfaatan ruang terbuka hijau di kota, Bagas mewawancarai seorang petugas dinas pertamanan. Sebelum pertemuan berlangsung, ia menyusun daftar pertanyaan, menentukan alat perekam, dan menyiapkan sapaan yang santun. Sikap yang ditunjukkan Bagas mencerminkan ....",
        "options": {
          "A": "Persiapan dan etika wawancara yang baik",
          "B": "Pengisian angket tertutup oleh responden umum",
          "C": "Penulisan poster ajakan di ruang publik",
          "D": "Penyuntingan tanda baca pada teks laporan"
        },
        "correctKey": "A",
        "explanation": "Menyusun daftar pertanyaan, menyiapkan alat, dan menyapa santun merupakan bagian persiapan serta etika wawancara."
      },
      {
        "number": 24,
        "question": "Dalam artikel ilmiah populer tentang literasi digital, penulis menuliskan kalimat: \"Membaca buku cetak secara rutin memberikan ketenangan lebih mendalam daripada sekadar menggulir layar ponsel.\" Jenis kalimat yang digunakan penulis pada kutipan tersebut adalah ....",
        "options": {
          "A": "Kalimat perbandingan menggunakan kata daripada",
          "B": "Kalimat analogi menggunakan kata bagaikan",
          "C": "Kalimat imperatif menggunakan akhiran lah",
          "D": "Kalimat definisi menggunakan kata merupakan"
        },
        "correctKey": "A",
        "explanation": "Kata \"lebih ... daripada\" menandai kalimat perbandingan langsung."
      },
      {
        "number": 25,
        "question": "Sebuah artikel ilmiah populer menjelaskan fungsi sistem peredaran darah dengan kalimat: \"Jaringan pembuluh darah di tubuh manusia ibarat jalan raya yang menyalurkan pasokan ke seluruh kota.\" Pola kalimat yang dipakai oleh penulis artikel tersebut adalah ....",
        "options": {
          "A": "Kalimat analogi dengan kiasan ibarat",
          "B": "Kalimat perbandingan dengan kata lebih",
          "C": "Kalimat larangan dengan kata jangan",
          "D": "Kalimat ajakan dengan kata ayo"
        },
        "correctKey": "A",
        "explanation": "Kata kiasan \"ibarat\" membandingkan dua hal berbeda kategori sehingga membentuk analogi."
      },
      {
        "number": 26,
        "question": "Pada bagian pembahasan artikel ilmiah populer tentang pendidikan inklusif, penulis menggunakan kata \"peserta didik\" dan \"inklusif\". Pasangan kata yang tepat untuk menyatakan sinonim dari kata \"peserta didik\" dan antonim dari kata \"inklusif\" secara berurutan adalah ....",
        "options": {
          "A": "Siswa dan eksklusif secara berurutan",
          "B": "Guru dan terbuka secara berurutan",
          "C": "Orangtua dan ramah secara berurutan",
          "D": "Pembaca dan luas secara berurutan"
        },
        "correctKey": "A",
        "explanation": "Sinonim \"peserta didik\" adalah \"siswa\", sedangkan antonim \"inklusif\" adalah \"eksklusif\"."
      },
      {
        "number": 27,
        "question": "Tio ingin mengumpulkan data mengenai kebiasaan sarapan sehat siswa kelas delapan di sekolahnya dengan menyebarkan lembar pertanyaan tertulis kepada seratus responden. Teknik pengumpulan data yang dipilih oleh Tio tersebut paling tepat disebut ....",
        "options": {
          "A": "Kuesioner atau angket tertulis kepada responden",
          "B": "Wawancara langsung dengan satu narasumber ahli",
          "C": "Observasi fisik pada lingkungan sekitar sekolah",
          "D": "Studi pustaka melalui buku referensi lama"
        },
        "correctKey": "A",
        "explanation": "Daftar pertanyaan tertulis yang diisi oleh responden disebut kuesioner/angket."
      },
      {
        "number": 28,
        "question": "Ketika menulis artikel ilmiah populer mengenai pengolahan limbah cair rumah tangga, seorang penulis mengutip jurnal penelitian serta buku pedoman pengelolaan lingkungan. Cara mengumpulkan data yang dilakukan penulis tersebut termasuk ke dalam ....",
        "options": {
          "A": "Membaca tulisan orang lain sebagai rujukan",
          "B": "Melakukan wawancara langsung dengan warga sekitar",
          "C": "Menyebarkan kuesioner kepada seluruh siswa kelas",
          "D": "Mengamati objek langsung di lapangan terbuka"
        },
        "correctKey": "A",
        "explanation": "Mengambil rujukan dari buku atau jurnal penelitian termasuk membaca tulisan orang lain / studi pustaka."
      },
      {
        "number": 29,
        "question": "Sebuah kalimat dalam artikel ilmiah populer berbunyi: \"Menurut pendapat pakar gizi, sarapan bergizi seimbang membantu menjaga daya konsentrasi belajar siswa sepanjang pagi hari.\" Unsur yang menandai kalimat tersebut sebagai opini adalah ....",
        "options": {
          "A": "Penggunaan kata menurut pendapat pakar gizi",
          "B": "Penyebutan waktu belajar sepanjang pagi hari",
          "C": "Penjelasan manfaat bagi daya konsentrasi siswa",
          "D": "Penempatan tanda titik pada akhir kalimat"
        },
        "correctKey": "A",
        "explanation": "Kata \"Menurut\" menunjukkan pendapat/penilaian yang menjadi ciri kalimat opini."
      },
      {
        "number": 30,
        "question": "Dina membandingkan dua kalimat: \"Kopi lokal lebih harum aromanya daripada minuman bubuk instan\" dan \"Pikirannya bagaikan air jernih yang menenangkan suasana.\" Perbedaan kedua kalimat tersebut terletak pada ....",
        "options": {
          "A": "Perbandingan langsung dan analogi kiasan",
          "B": "Ajakan halus dan perintah tegas",
          "C": "Fakta angka dan data statistik",
          "D": "Definisi umum dan deskripsi bagian"
        },
        "correctKey": "A",
        "explanation": "Kalimat pertama membandingkan dua hal setara (\"lebih ... daripada\"), sedangkan kalimat kedua memakai kiasan (\"bagaikan\")."
      }
    ]
  },
  {
    "id": "bahasa-inggris",
    "name": "Bahasa Inggris",
    "shortName": "B. Inggris",
    "lang": "en-US",
    "blockColor": "diamond",
    "rawTitle": "BAHASA INGGRIS",
    "questions": [
      {
        "number": 1,
        "question": "Rina sends a WhatsApp message to her classmate, Dika, at 3:00 p.m. She writes: \"Hi Dika, don't forget to bring our group poster about Sidoarjo traditional food tomorrow morning. See you at school!\" Based on the message, what is Rina's main purpose in writing it?",
        "options": {
          "A": "To remind Dika about bringing poster",
          "B": "To cancel their study plan tomorrow",
          "C": "To apologize for being late today",
          "D": "To ask about snack price list"
        },
        "correctKey": "A",
        "explanation": "Kalimat \"don't forget to bring our group poster...\" menunjukkan tujuan mengingatkan (to remind)."
      },
      {
        "number": 2,
        "question": "Look at the note on the kitchen table: \"To: Mom. I will go to the library after school and return at four. Love, Tari.\" Which part of the short message shows the receiver of the message?",
        "options": {
          "A": "The opening line addressed to Mom",
          "B": "The middle sentence about school library",
          "C": "The closing word before sender name",
          "D": "The final name written at bottom"
        },
        "correctKey": "A",
        "explanation": "\"To: Mom\" di bagian awal menunjukkan penerima pesan (receiver)."
      },
      {
        "number": 3,
        "question": "During a class discussion about the new school garden, Aldi asks: \"What do you think about planting more trees near the classroom?\" Nadia replies: \"In my opinion, it will make the schoolyard cooler and cleaner.\" What is Nadia doing in her response?",
        "options": {
          "A": "Giving her opinion about planting trees",
          "B": "Asking for opinion about school garden",
          "C": "Refusing the idea with strong anger",
          "D": "Canceling a meeting with her classmate"
        },
        "correctKey": "A",
        "explanation": "Frasa \"In my opinion...\" menandai penyampaian pendapat (giving opinion)."
      },
      {
        "number": 4,
        "question": "Budi says: \"I think learning English through songs is fun.\" Sinta responds: \"I agree with you because songs help us remember new vocabulary easily.\" How does Sinta respond to Budi's opinion?",
        "options": {
          "A": "She expresses agreement with clear reason",
          "B": "She asks Budi to repeat question",
          "C": "She disagrees and changes topic quickly",
          "D": "She writes a short reminder note"
        },
        "correctKey": "A",
        "explanation": "\"I agree with you because...\" menunjukkan persetujuan disertai alasan."
      },
      {
        "number": 5,
        "question": "Read this short text: \"Mom, I am at the bookstore now. I am buying two notebooks and a pencil case for my math class. I'll be home soon. — Rafi.\" What does the word \"I'll\" in the message indicate?",
        "options": {
          "A": "A plan or promise in future",
          "B": "A past activity finished last week",
          "C": "A polite request for borrowing money",
          "D": "A strict rule inside school library"
        },
        "correctKey": "A",
        "explanation": "\"I'll\" (I will) dalam pesan rencana menunjukkan tindakan di waktu mendatang (simple future)."
      },
      {
        "number": 6,
        "question": "When a friend asks, \"How do you feel about our upcoming class trip to Sidoarjo museum?\", which expression is most appropriate to ask for someone's viewpoint?",
        "options": {
          "A": "Asking how someone feels about trip",
          "B": "Giving advice to buy museum tickets",
          "C": "Listing items needed for morning breakfast",
          "D": "Greeting a teacher at classroom door"
        },
        "correctKey": "A",
        "explanation": "\"How do you feel about...\" digunakan untuk menanyakan pendapat/perasaan seseorang."
      },
      {
        "number": 7,
        "question": "Read the message: \"Dear Anton, our badminton practice this afternoon is postponed until Friday because the hall is being cleaned. Please tell our teammates. Regards, Bayu.\" What information is stated in the message?",
        "options": {
          "A": "Practice is moved to next Friday",
          "B": "Match starts earlier in morning hall",
          "C": "Team buys new rackets today afternoon",
          "D": "Coach cancels training for whole month"
        },
        "correctKey": "A",
        "explanation": "Pesan menyatakan latihan ditunda/dipindahkan ke hari Jumat."
      },
      {
        "number": 8,
        "question": "Two students discuss a new rule in the school canteen. Student A asks: \"Do you agree with reducing plastic straws in the canteen?\" Student B answers: \"I'm not sure about that because some drinks still need straws.\" Student B's reply shows ....",
        "options": {
          "A": "Hesitation or doubt about new rule",
          "B": "Strong agreement with canteen rule change",
          "C": "Clear instruction on washing glass cups",
          "D": "Polite apology for missing morning class"
        },
        "correctKey": "A",
        "explanation": "\"I'm not sure about that...\" menyatakan keraguan/belum yakin."
      },
      {
        "number": 9,
        "question": "A short memo says: \"Hi Maya, please bring your English workbook to my house at 2 p.m. We can do the exercises together. — Citra.\" Who is the sender of this short message?",
        "options": {
          "A": "Citra who writes at end",
          "B": "Maya who reads at beginning",
          "C": "An English teacher at school",
          "D": "Maya's older brother at home"
        },
        "correctKey": "A",
        "explanation": "Nama di akhir pesan (\"— Citra\") adalah pengirim (sender)."
      },
      {
        "number": 10,
        "question": "If a friend gives an idea you strongly disagree with during a group project, which response is polite and clear?",
        "options": {
          "A": "I don't think that idea works",
          "B": "That sounds really great to me",
          "C": "Please pass me two fresh apples",
          "D": "Happy birthday to you my friend"
        },
        "correctKey": "A",
        "explanation": "\"I don't think that idea works\" menyatakan ketidaksetujuan secara sopan."
      },
      {
        "number": 11,
        "question": "Mother leaves a shopping list on the table: \"1 loaf of bread, 1 dozen eggs, 2 bottles of cooking oil, 1 bunch of spinach, and 1 kg of flour.\" How many eggs should the shopper buy?",
        "options": {
          "A": "Twelve eggs according to dozen unit",
          "B": "Six eggs according to dozen unit",
          "C": "Two eggs according to dozen unit",
          "D": "Ten eggs according to dozen unit"
        },
        "correctKey": "A",
        "explanation": "\"A dozen\" berarti 12 buah/butir."
      },
      {
        "number": 12,
        "question": "Look at the ingredients on a shopping list: flour, sugar, butter, eggs, and baking powder. Based on these items, what is the writer most likely planning to make?",
        "options": {
          "A": "A baked cake or sweet pastry",
          "B": "A bowl of spicy noodle soup",
          "C": "A glass of iced mango juice",
          "D": "A plate of fried tempeh slices"
        },
        "correctKey": "A",
        "explanation": "Tepung, gula, mentega, telur, dan baking powder adalah bahan umum membuat kue panggang."
      },
      {
        "number": 13,
        "question": "Read this sentence carefully: \"We need to buy ... sugar and ... carrots before we start cooking lunch.\" Which pair of words correctly completes the sentence?",
        "options": {
          "A": "Some sugar and several carrots now",
          "B": "Many sugar and much carrots now",
          "C": "A few sugar and much carrots",
          "D": "An sugar and a milk now"
        },
        "correctKey": "A",
        "explanation": "\"Some\" cocok untuk kalimat positif/kebutuhan umum dan \"several\" untuk countable plural (\"carrots\")."
      },
      {
        "number": 14,
        "question": "Dina asks her brother at the grocery store: \"How ... bottles of milk do we have in the refrigerator?\" Her brother replies: \"We don't have ... milk left.\" Which words correctly fill in the blanks?",
        "options": {
          "A": "Many bottles and any milk left",
          "B": "Much bottles and some milk left",
          "C": "Many milk and any bottles left",
          "D": "Much sugar and a eggs left"
        },
        "correctKey": "A",
        "explanation": "\"How many\" untuk countable plural (\"bottles\") dan \"any\" untuk kalimat negatif (\"don't have any milk\")."
      },
      {
        "number": 15,
        "question": "Which of the following nouns is categorized as an uncountable noun in English cooking vocabulary?",
        "options": {
          "A": "Cooking oil used for frying food",
          "B": "Fresh carrots sliced for vegetable soup",
          "C": "Ripe bananas arranged on kitchen table",
          "D": "Boiled eggs peeled for breakfast plate"
        },
        "correctKey": "A",
        "explanation": "\"Cooking oil\" adalah benda cair yang tergolong uncountable noun."
      },
      {
        "number": 16,
        "question": "Look at the sentence: \"There ... three loaves of bread on the counter, but there ... any butter in the bowl.\" Which words correctly complete the sentence?",
        "options": {
          "A": "Are three loaves and isn't any",
          "B": "Is three loaves and aren't any",
          "C": "Are three loaves and are any",
          "D": "Is three loaves and is any"
        },
        "correctKey": "A",
        "explanation": "\"There are\" untuk jamak (\"three loaves\") dan \"there isn't any\" untuk uncountable singular (\"butter\")."
      },
      {
        "number": 17,
        "question": "To ask about the quantity of an uncountable ingredient like flour in a recipe, which question is grammatically correct?",
        "options": {
          "A": "How much flour do we need?",
          "B": "How many flour do we need?",
          "C": "How few flour do we need?",
          "D": "How one flour do we need?"
        },
        "correctKey": "A",
        "explanation": "\"How much\" digunakan untuk menanyakan jumlah uncountable noun seperti \"flour\"."
      },
      {
        "number": 18,
        "question": "Which partitive expression matches the food item \"spinach\" or \"bananas\" in a shopping list?",
        "options": {
          "A": "A bunch of fresh green spinach",
          "B": "A slice of fresh green spinach",
          "C": "A loaf of fresh green spinach",
          "D": "A bar of fresh green spinach"
        },
        "correctKey": "A",
        "explanation": "\"A bunch of\" tepat untuk sayuran berdaun/ikat seperti bayam (spinach) atau pisang."
      },
      {
        "number": 19,
        "question": "In a negative statement about ingredients, Dita says: \"We don't have ... garlic in the basket.\" Why is \"any\" preferred over \"some\" in standard grammar rules?",
        "options": {
          "A": "Because sentence is negative in form",
          "B": "Because garlic is plural countable noun",
          "C": "Because basket is big wooden box",
          "D": "Because time is late afternoon hour"
        },
        "correctKey": "A",
        "explanation": "\"Any\" dipakai pada kalimat negatif (\"don't have any...\")."
      },
      {
        "number": 20,
        "question": "A student writes a note: \"Please buy a jar of strawberry jam and a bar of dark chocolate.\" The word \"jar\" refers to ....",
        "options": {
          "A": "Glass container used for holding jam",
          "B": "Thin slice cut from round cake",
          "C": "Big sack filled with white rice",
          "D": "Small spoon used for stirring tea"
        },
        "correctKey": "A",
        "explanation": "\"Jar\" adalah wadah/toples kaca untuk menyimpan selai atau bahan makanan sejenis."
      },
      {
        "number": 21,
        "question": "During a cultural project in Sidoarjo, students learn how to make \"Udeng Pacul Gowang\", a traditional headwear often made with Sidoarjo batik cloth. What is the main purpose of a procedure text titled \"How to Make Udeng Pacul Gowang\"?",
        "options": {
          "A": "To explain steps making traditional headwear",
          "B": "To tell past holiday story trip",
          "C": "To send birthday wish to friend",
          "D": "To list grocery prices at market"
        },
        "correctKey": "A",
        "explanation": "Tujuan procedure text adalah menjelaskan cara/langkah membuat sesuatu (\"to explain/tell how to make...\")."
      },
      {
        "number": 22,
        "question": "In a procedure text, the section that lists items such as batik cloth, scissors, needle, thread, and glue is called ....",
        "options": {
          "A": "Materials and tools needed for making",
          "B": "Goal showing final product name clearly",
          "C": "Steps showing sequence of actions taken",
          "D": "Sender showing writer name at end"
        },
        "correctKey": "A",
        "explanation": "Bagian \"Materials/Tools\" memuat daftar bahan dan alat yang diperlukan."
      },
      {
        "number": 23,
        "question": "Read this step from a procedure text: \"First, fold the batik cloth neatly into a triangle.\" What kind of sentence structure is used at the beginning of the instruction?",
        "options": {
          "A": "Imperative sentence starting with base verb",
          "B": "Past tense sentence with regular ending",
          "C": "Question sentence asking for clear opinion",
          "D": "Negative sentence using any before noun"
        },
        "correctKey": "A",
        "explanation": "Instruksi diawali kata kerja dasar (\"fold\") tanpa subjek, ciri kalimat imperatif."
      },
      {
        "number": 24,
        "question": "Which sequence word is most appropriate to introduce the very last step in a procedure text?",
        "options": {
          "A": "Finally tie knot tightly and neatly",
          "B": "First prepare clean cloth on table",
          "C": "Second measure length with wooden ruler",
          "D": "Next hold edge with both hands"
        },
        "correctKey": "A",
        "explanation": "\"Finally\" menandai langkah terakhir dalam urutan prosedur."
      },
      {
        "number": 25,
        "question": "Why does \"Udeng Pacul Gowang\" hold special cultural meaning in Sidoarjo according to local wisdom material?",
        "options": {
          "A": "Its shape reflects hard work spirit",
          "B": "It comes from distant mountain island",
          "C": "It serves as sweet bakery recipe",
          "D": "It works as digital computer memory"
        },
        "correctKey": "A",
        "explanation": "Bentuk \"Udeng Pacul Gowang\" melambangkan semangat kerja keras masyarakat Sidoarjo."
      },
      {
        "number": 26,
        "question": "Read this card: \"Dear Grandma, Happy Mother's Day! Thank you for always caring for us. May God always bless you with good health. Love, Your Granddaughter.\" What is the function of the sentence \"May God always bless you with good health\"?",
        "options": {
          "A": "Expressing hope or prayer for receiver",
          "B": "Listing ingredients for birthday cake recipe",
          "C": "Asking opinion about school uniform color",
          "D": "Giving first step of craft making"
        },
        "correctKey": "A",
        "explanation": "\"May God always bless you...\" merupakan doa/harapan (wish/hope) bagi penerima."
      },
      {
        "number": 27,
        "question": "Look at the card in question 26 again. Who is the receiver of the greeting card?",
        "options": {
          "A": "Grandma addressed at top of card",
          "B": "Granddaughter signing at bottom of card",
          "C": "Classmate studying together after school hours",
          "D": "Shopkeeper selling fresh fruit at market"
        },
        "correctKey": "A",
        "explanation": "Kartu ditujukan kepada \"Grandma\" sebagai penerima (receiver)."
      },
      {
        "number": 28,
        "question": "A classmate wins first place in an English speech contest. Which greeting card type and expression fits this achievement best?",
        "options": {
          "A": "Congratulations card saying congratulations on winning",
          "B": "Get well card saying sorry loss",
          "C": "Condolence card saying happy new year",
          "D": "Thank you card saying pass salt"
        },
        "correctKey": "A",
        "explanation": "Ucapan selamat atas prestasi menggunakan ungkapan \"Congratulations on...\"."
      },
      {
        "number": 29,
        "question": "Your friend is absent from school because she is in the hospital with a fever. Which message is most suitable to write on a get well card?",
        "options": {
          "A": "Get well soon and rest well",
          "B": "Happy birthday and blow candles now",
          "C": "Fold paper neatly into small square",
          "D": "Buy two loaves of white bread"
        },
        "correctKey": "A",
        "explanation": "\"Get well soon\" adalah ungkapan harapan lekas sembuh untuk orang yang sakit."
      },
      {
        "number": 30,
        "question": "Which three parts form the standard generic structure of a greeting card?",
        "options": {
          "A": "Receiver, body with wish, and sender",
          "B": "Goal, materials list, and action steps",
          "C": "Heading, lead paragraph, and closing note",
          "D": "Question, agreement reply, and farewell line"
        },
        "correctKey": "A",
        "explanation": "Struktur kartu ucapan meliputi Receiver, Body (expression + wish/hope), dan Sender."
      }
    ]
  },
  {
    "id": "bahasa-jawa",
    "name": "Bahasa Jawa",
    "shortName": "B. Jawa",
    "lang": "id-ID",
    "blockColor": "oak",
    "rawTitle": "BAHASA JAWA / MULOK PROV. JAWA TIMUR",
    "questions": [
      {
        "number": 1,
        "question": "Saben dina Minggu esuk, Bima maca layang kabar sing terbit saben dina kanggo ngerteni pawarta paling anyar ing Kabupaten Sidoarjo. Wacan kang diwaca Bima iku diarani ....",
        "options": {
          "A": "Ariwarti kang terbit saben dina",
          "B": "Kalawarti kang terbit saben sasi",
          "C": "Geguritan kang isine endah banget",
          "D": "Tembang macapat kang ana paugerane"
        },
        "correctKey": "A",
        "explanation": "Ariwarti yaiku layang kabar/koran kang terbit saben dina, dene kalawarti terbit mingguan/wulanan."
      },
      {
        "number": 2,
        "question": "Nalika nulis pawarta babagan banjir ing dhaerah tanggul, wartawan kudu nulis kedadeyan miturut kasunyatan tanpa ditambahi panemu pribadi. Titikane pawarta kasebut diarani ....",
        "options": {
          "A": "Faktual lan objektif apa anane",
          "B": "Subjektif lan kebak pangira-ira dhewe",
          "C": "Fiktif lan mung gaweyan pangripta",
          "D": "Ringkes lan tanpa katrangan papan"
        },
        "correctKey": "A",
        "explanation": "Pawarta kudu faktual (nyata) lan objektif (apa anane tanpa mihak)."
      },
      {
        "number": 3,
        "question": "Ing struktur teks pawarta, bageyan paragraf pisanan kang ngemot inti sari utawa ringkesan saka kabeh kedadeyan diarani ....",
        "options": {
          "A": "Teras pawarta ing wiwitan wacan",
          "B": "Irah-irahan minangka judhul pawarta utama",
          "C": "Surasa pawarta minangka andharan rinci",
          "D": "Panutup pawarta minangka dudutan pungkasan"
        },
        "correctKey": "A",
        "explanation": "Teras pawarta (lead) mapan ing paragraf kapisan lan ngemot inti sari pawarta."
      },
      {
        "number": 4,
        "question": "Gatekna cuplikan pawarta iki: \"Wingi sore udan deres dibarengi angin gedhe nrajang wilayah Kecamatan Porong saengga wit-witan padha ambruk ing pinggir dalan.\" Unsur pawarta kang nuduhake jalaran utawa sebab kedadeyan iku diarani ....",
        "options": {
          "A": "Geneya utawa kena apa kedadeyane",
          "B": "Sapa wae paraga kang melu",
          "C": "Ing ngendi papan kedadeyan prastawa",
          "D": "Kapan wektu kedadeyan udan deres"
        },
        "correctKey": "A",
        "explanation": "Geneya (why) nakokake sebab utawa jalaran kedadeyan prastawa."
      },
      {
        "number": 5,
        "question": "Gatekna ukara iki: \"Adhik maca buku crita rakyat ing ruang tamu.\" Yen ukara kasebut diowahi dadi ukara tanggap kang trep miturut paramasastra Jawa, wujude yaiku ....",
        "options": {
          "A": "Buku crita rakyat diwaca adhik",
          "B": "Adhik didhawuhi maca buku crita",
          "C": "Buku crita lagi dipundhut ibu",
          "D": "Adhik nulis buku crita rakyat"
        },
        "correctKey": "A",
        "explanation": "Ukara tanggap ngowahi lesan (buku crita rakyat) dadi jejer kanthi wasesa ater-ater di- (diwaca)."
      },
      {
        "number": 6,
        "question": "Ing ngisor iki kang klebu tuladhane ukara tanduk amarga wasesane nganggo ater-ater anuswara yaiku ....",
        "options": {
          "A": "Ibu nyapu latar ngarep omah",
          "B": "Latar ngarep omah disapu ibu",
          "C": "Layang iku wis daktulis wingi",
          "D": "Buku pelajaran kokgawa menyang sekolah"
        },
        "correctKey": "A",
        "explanation": "\"Nyapu\" nganggo ater-ater anuswara ny-, mula kalebu ukara tanduk (aktif)."
      },
      {
        "number": 7,
        "question": "Tembung \"tinulis\" ing ukara \"Serat punika tinulis dening pujangga keraton\" nuduhake yen ukara kasebut kalebu ukara tanggap amarga nganggo ....",
        "options": {
          "A": "Seselan -in- ing tembung kriya",
          "B": "Ater-ater anuswara ny- ing ngarep",
          "C": "Panambang -ake ing pungkasaning tembung",
          "D": "Tembung garba kang disuda wandane"
        },
        "correctKey": "A",
        "explanation": "Seselan -in- ing tembung \"tinulis\" (tulis + -in-) dadi ciri ukara tanggap."
      },
      {
        "number": 8,
        "question": "Tembang macapat nduweni telung paugeran baku. Cacahing wanda utawa suku kata saben sagatra ing tembang macapat diarani ....",
        "options": {
          "A": "Guru wilangan saben larik tembang",
          "B": "Guru gatra saben sapada tembang",
          "C": "Guru lagu tibaning swara pungkasan",
          "D": "Watak tembang kanggo pitutur luhur"
        },
        "correctKey": "A",
        "explanation": "Guru wilangan yaiku cacahing wanda (suku kata) saben sagatra."
      },
      {
        "number": 9,
        "question": "Tembang Pangkur nduweni watak sereng, gagah, lan mantep kanggo medharake pitutur luhur. Cacahing gatra saben sapada ing tembang Pangkur yaiku ....",
        "options": {
          "A": "Pitung gatra saben sapada tembang",
          "B": "Limang gatra saben sapada tembang",
          "C": "Sangang gatra saben sapada tembang",
          "D": "Patang gatra saben sapada tembang"
        },
        "correctKey": "A",
        "explanation": "Tembang Pangkur dumadi saka 7 gatra saben sapada."
      },
      {
        "number": 10,
        "question": "Guru wilangan lan guru lagu tembang macapat Pangkur saka gatra kapisan nganti gatra kapitu kang trep yaiku ....",
        "options": {
          "A": "8a, 11i, 8u, 7a, 12u, 8a, 8i",
          "B": "8u, 8i, 8a, 8i, 8a, 8i, 8a",
          "C": "12u, 6a, 8i, 12a, 7i, 8u, 8a",
          "D": "10i, 6o, 10e, 10i, 6i, 6u, 8a"
        },
        "correctKey": "A",
        "explanation": "Paugeran baku tembang Pangkur yaiku 8a, 11i, 8u, 7a, 12u, 8a, 8i."
      },
      {
        "number": 11,
        "question": "Kegiatan ngowahi wujud teks tembang macapat dadi wujud gancaran utawa prosa tanpa ngowahi maknane supaya gampang dimangerteni isine diarani ....",
        "options": {
          "A": "Nggancarake tembang dadi wujud prosa",
          "B": "Ngarang geguritan nganggo basa kawi",
          "C": "Maca pawarta ana ing radhio",
          "D": "Nulis angka nganggo pada pangkat"
        },
        "correctKey": "A",
        "explanation": "Nggancarake tegese ngowahi wujud tembang (puisi) dadi gancaran (prosa)."
      },
      {
        "number": 12,
        "question": "Tembung garba yaiku tembung loro kang digandheng dadi siji kanthi nyuda cacahing wanda. Tembung \"prapteng\" ing tembang macapat asale saka tembung ....",
        "options": {
          "A": "Prapta karo ing digandheng siji",
          "B": "Prabu karo ing digandheng siji",
          "C": "Papan karo ing digandheng siji",
          "D": "Panggih karo ing digandheng siji"
        },
        "correctKey": "A",
        "explanation": "Tembung garba \"prapteng\" asale saka tembung \"prapta + ing\"."
      },
      {
        "number": 13,
        "question": "Yen tembung \"nara\" lan \"endra\" digandheng dadi tembung garba kanggo njangkepi guru wilangan tembang, bakal dadi tembung ....",
        "options": {
          "A": "Narendra kang tegese ratu agung",
          "B": "Narapati kang tegese punggawa praja",
          "C": "Narawita kang tegese abdi dalem",
          "D": "Naradipa kang tegese pandhita luhur"
        },
        "correctKey": "A",
        "explanation": "\"Nara + endra\" digandheng dadi tembung garba \"narendra\"."
      },
      {
        "number": 14,
        "question": "Tembung garba \"ratwagung\" kang kerep tinemu ing karya sastra Jawa minangka gabungan saka tembung ....",
        "options": {
          "A": "Ratu karo agung dadi siji",
          "B": "Rata karo agung dadi siji",
          "C": "Raga karo agung dadi siji",
          "D": "Rasa karo agung dadi siji"
        },
        "correctKey": "A",
        "explanation": "\"Ratwagung\" asale saka gabungan tembung \"ratu + agung\"."
      },
      {
        "number": 15,
        "question": "Sajrone panulisan aksara Jawa, pasangan aksara kang diraketake ing sangisore aksara sigeg kanggo nulis konsonan rangkap wa lan la diarani ....",
        "options": {
          "A": "Panjingan wa lan panjingan la",
          "B": "Aksara swara lan aksara murda",
          "C": "Sandhangan panyigeg lan sandhangan wyanjana",
          "D": "Pada pangkat lan pada lungsi"
        },
        "correctKey": "A",
        "explanation": "Panjingan wa (꧀ꦮ) lan panjingan la (꧀ꦭ) diraketake ing sangisore aksara sigeg."
      },
      {
        "number": 16,
        "question": "Tembung \"swara\" lan \"klapa\" yen ditulis nganggo aksara Jawa nggunakake panjingan kang trep yaiku ....",
        "options": {
          "A": "ꦱ꧀ꦮꦫ lan ꦏ꧀ꦭꦥ kanthi bener",
          "B": "ꦱꦫꦮ lan ꦏꦥꦭ kanthi bener",
          "C": "ꦱꦸꦮꦫ lan ꦏꦼꦭꦥ kanthi bener",
          "D": "ꦱꦮꦫ lan ꦏꦭꦥ kanthi bener"
        },
        "correctKey": "A",
        "explanation": "Swara = ꦱ꧀ꦮꦫ (panjingan wa) lan klapa = ꦏ꧀ꦭꦥ (panjingan la)."
      },
      {
        "number": 17,
        "question": "Miturut wewaton panulisan aksara Jawa, aksara ra ora kena diwenehi sandhangan pepet, nanging wajib diganti nganggo aksara mirunggan kang diarani ....",
        "options": {
          "A": "Pa cerek kanggo uni re",
          "B": "Nga lelet kanggo uni le",
          "C": "Pengkal kanggo seselan konsonan ya",
          "D": "Cakra kanggo seselan konsonan ra"
        },
        "correctKey": "A",
        "explanation": "Uni \"re\" (pepet) ing aksara Jawa wajib ditulis nganggo Pa Cerek (ꦉ)."
      },
      {
        "number": 18,
        "question": "Tembung \"rega\" lan \"resik\" yen ditulis nganggo aksara Jawa kang trep nggunakake pa cerek yaiku ....",
        "options": {
          "A": "ꦉꦒ lan ꦉꦱꦶꦏ꧀ kanthi bener",
          "B": "ꦫꦼꦒ lan ꦫꦼꦱꦶꦏ꧀ kanthi bener",
          "C": "ꦊꦒ lan ꦊꦱꦶꦏ꧀ kanthi bener",
          "D": "ꦫꦺꦒ lan ꦫꦺꦱꦶꦏ꧀ kanthi bener"
        },
        "correctKey": "A",
        "explanation": "Rega = ꦉꦒ lan resik = ꦉꦱꦶꦏ꧀ nganggo Pa Cerek."
      },
      {
        "number": 19,
        "question": "Saliyane pa cerek, aksara la uga ora kena diwenehi pepet, nanging kudu diganti aksara nga lelet. Panulisan tembung \"lemah\" kang bener yaiku ....",
        "options": {
          "A": "ꦊꦩꦃ nganggo aksara nga lelet",
          "B": "ꦭꦼꦩꦃ nganggo aksara la pepet",
          "C": "ꦉꦩꦃ nganggo aksara pa cerek",
          "D": "ꦭꦺꦩꦃ nganggo sandhangan taling biasa"
        },
        "correctKey": "A",
        "explanation": "Uni \"le\" (pepet) wajib nganggo Nga Lelet (ꦊ), dadi lemah = ꦊꦩꦃ."
      },
      {
        "number": 20,
        "question": "Tembung dwipurwa yaiku tembung kang dirangkep wanda ngarepe lan swarane malih dadi pepet. Tuladhane tembung \"lelara\" yen ditulis aksara Jawa yaiku ....",
        "options": {
          "A": "ꦊꦭꦫ nganggo nga lelet ngarep",
          "B": "ꦭꦼꦭꦫ nganggo la pepet biasa",
          "C": "ꦉꦭꦫ nganggo pa cerek ngarep",
          "D": "ꦭꦭꦫ tanpa rangkepan wanda ngarep"
        },
        "correctKey": "A",
        "explanation": "Lelara ditulis ꦊꦭꦫ nganggo Nga Lelet ing wanda pisanan."
      },
      {
        "number": 21,
        "question": "Yen tembung \"resik\" dirangkep wanda ngarepe dadi tembung dwipurwa \"reresik\", panulisan aksara Jawane kang trep yaiku ....",
        "options": {
          "A": "ꦉꦉꦱꦶꦏ꧀ nganggo pa cerek rangkep",
          "B": "ꦫꦼꦫꦼꦱꦶꦏ꧀ nganggo ra pepet rangkep",
          "C": "ꦊꦊꦱꦶꦏ꧀ nganggo nga lelet rangkep",
          "D": "ꦫꦺꦫꦺꦱꦶꦏ꧀ nganggo taling ing ngarep"
        },
        "correctKey": "A",
        "explanation": "Reresik ditulis ꦉꦉꦱꦶꦏ꧀ nganggo Pa Cerek rangkep."
      },
      {
        "number": 22,
        "question": "Ing panulisan aksara Jawa, saben nulis angka Jawa ing sajroning ukara wajib diapit dening tandha wacan kang diarani ....",
        "options": {
          "A": "Pada pangkat ing ngarep mburi",
          "B": "Pada lungsi ing pungkasaning ukara",
          "C": "Pada lingsa kanggo misah gatra",
          "D": "Adheg-adheg ing wiwitan paragraf anyar"
        },
        "correctKey": "A",
        "explanation": "Angka Jawa ing sajroning ukara wajib diapit Pada Pangkat (꧇...꧇)."
      },
      {
        "number": 23,
        "question": "Wujud angka Jawa kanggo angka 2, 5, lan 8 kanthi urut lan trep miturut paugeran aksara Jawa yaiku ....",
        "options": {
          "A": "꧒, ꧕, lan ꧘ kanthi urut",
          "B": "꧑, ꧔, lan ꧗ kanthi urut",
          "C": "꧓, ꧖, lan ꧙ kanthi urut",
          "D": "꧒, ꧖, lan ꧐ kanthi urut"
        },
        "correctKey": "A",
        "explanation": "Angka 2 = ꧒, angka 5 = ꧕, lan angka 8 = ꧘."
      },
      {
        "number": 24,
        "question": "Frasa \"Kelas 8\" yen ditulis nganggo aksara Jawa lan tandha wacan angka kang bener yaiku ....",
        "options": {
          "A": "ꦏꦼꦭꦱ꧀꧇꧘꧇ diapit pada pangkat",
          "B": "ꦏꦼꦭꦱ꧀꧘ tanpa tandha pada pangkat",
          "C": "ꦏꦼꦭꦱ꧀꧇꧗꧇ diapit pada pangkat",
          "D": "ꦏꦼꦭꦱ꧀꧇꧙꧇ diapit pada pangkat"
        },
        "correctKey": "A",
        "explanation": "\"Kelas 8\" ditulis ꦏꦼꦭꦱ꧀꧇꧘꧇ kanthi pada pangkat."
      },
      {
        "number": 25,
        "question": "Miturut Wewaton Sriwedari, yen aksara na sigeg ketemu pasangan ca utawa pasangan ja ing satembung, aksara na kasebut wajib malih dadi aksara ....",
        "options": {
          "A": "Nya banjur dipasangi ca ja",
          "B": "Nga banjur dipasangi ca ja",
          "C": "Ra banjur dipasangi ca ja",
          "D": "Ta banjur dipasangi ca ja"
        },
        "correctKey": "A",
        "explanation": "Aksara na (ꦤ) sigeg ketemu pasangan ca/ja malih dadi aksara nya (ꦚ)."
      },
      {
        "number": 26,
        "question": "Tembung \"kanca\" lan \"banjir\" yen ditulis nganggo aksara Jawa kang bener miturut paugeran aksara na ketemu ca lan ja yaiku ....",
        "options": {
          "A": "ꦏꦚ꧀ꦕ lan ꦧꦚ꧀ꦗꦶꦂ kanthi trep",
          "B": "ꦏꦤ꧀ꦕ lan ꦧꦤ꧀ꦗꦶꦂ kanthi trep",
          "C": "ꦏꦔ꧀ꦕ lan ꦧꦔ꧀ꦗꦶꦂ kanthi trep",
          "D": "ꦏꦟ꧀ꦕ lan ꦧꦟ꧀ꦗꦶꦂ kanthi trep"
        },
        "correctKey": "A",
        "explanation": "Kanca ditulis ꦏꦚ꧀ꦕ lan banjir ditulis ꦧꦚ꧀ꦗꦶꦂ."
      },
      {
        "number": 27,
        "question": "Tembung \"janji\" lan \"panci\" uga ngetrapake paugeran owahing aksara na dadi nya. Panulisan tembung \"panci\" ing aksara Jawa yaiku ....",
        "options": {
          "A": "ꦥꦚ꧀ꦕꦶ nganggo aksara nya sigeg",
          "B": "ꦥꦤ꧀ꦕꦶ nganggo aksara na sigeg",
          "C": "ꦥꦔ꧀ꦕꦶ nganggo aksara nga sigeg",
          "D": "ꦥꦩ꧀ꦕꦶ nganggo aksara ma sigeg"
        },
        "correctKey": "A",
        "explanation": "Panci ditulis ꦥꦚ꧀ꦕꦶ nganggo aksara nya sigeg."
      },
      {
        "number": 28,
        "question": "Ing frasa \"mangan lemper\", tembung \"lemper\" dumunung ing mburi aksara sigeg \"n\". Mula swara \"le\" ing tembung lemper ditulis nganggo ....",
        "options": {
          "A": "Pasangan la diparingi sandhangan pepet",
          "B": "Aksara nga lelet tanpa pasangan",
          "C": "Aksara pa cerek ing mburi",
          "D": "Pasangan ra diparingi sandhangan taling"
        },
        "correctKey": "A",
        "explanation": "Sawise aksara sigeg, uni \"le\" nganggo pasangan la diwenehi pepet (꧀ꦭꦼ)."
      },
      {
        "number": 29,
        "question": "Gatekna aksara Jawa iki: ꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇. Aksara Jawa kasebut yen diwaca nganggo aksara Latin unine yaiku ....",
        "options": {
          "A": "Taun 2026 kanthi angka Jawa",
          "B": "Taun 2025 kanthi angka Jawa",
          "C": "Taun 2024 kanthi angka Jawa",
          "D": "Taun 2027 kanthi angka Jawa"
        },
        "correctKey": "A",
        "explanation": "ꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇ unine \"Taun 2026\"."
      },
      {
        "number": 30,
        "question": "Tembung \"sregep\" yen ditulis nganggo aksara Jawa ora nganggo pa cerek amarga ana konsonan rangkap \"sr\", saengga nggunakake sandhangan ....",
        "options": {
          "A": "Keret kanggo seselan uni re",
          "B": "Cakra kanggo seselan uni ra",
          "C": "Pengkal kanggo seselan uni ya",
          "D": "Wulu kanggo swara vokal i"
        },
        "correctKey": "A",
        "explanation": "Konsonan rangkap + pepet (\"sre\") ditulis nganggo sandhangan keret (ꦽ)."
      }
    ]
  },
  {
    "id": "btq",
    "name": "Baca Tulis Al-Qur’an (BTQ)",
    "shortName": "BTQ",
    "lang": "id-ID",
    "blockColor": "gold",
    "rawTitle": "BACA TULIS AL-QUR'AN / BTQ",
    "questions": [
      {
        "number": 1,
        "question": "Dalam ilmu tajwid menurut Imam Ibnu al-Jazari, tempat keluarnya huruf hijaiyah berjumlah tujuh belas makhraj yang dikelompokkan menjadi lima area utama. Area makhraj yang menjadi tempat keluarnya tiga huruf mad (alif, wawu, ya) adalah ....",
        "options": {
          "A": "Al-Jauf yang berarti rongga mulut",
          "B": "Al-Halq yang berarti bagian tenggorokan",
          "C": "Asy-Syafatain yang berarti dua bibir",
          "D": "Al-Khaisyum yang berarti pangkal hidung"
        },
        "correctKey": "A",
        "explanation": "Al-Jauf adalah rongga mulut dan tenggorokan tempat keluarnya tiga huruf mad (ا و ي)."
      },
      {
        "number": 2,
        "question": "Ketika melafalkan huruf Lam (ل), Nun (ن), dan Ra (ر), ujung lidah menempel pada langit-langit atas bagian depan atau gusi atas. Kelompok ketiga huruf tersebut dalam makharijul huruf disebut ....",
        "options": {
          "A": "Huruf Dzalqiyah dari ujung lidah",
          "B": "Huruf Nath'iyah dari pangkal gigi",
          "C": "Huruf Litsawiyah dari ujung gigi",
          "D": "Huruf Syafawiyah dari dua bibir"
        },
        "correctKey": "A",
        "explanation": "Huruf Dzalqiyah (ل ن ر) keluar dari ujung lidah ke langit-langit depan/gusi atas."
      },
      {
        "number": 3,
        "question": "Ahmad berlatih melafalkan huruf Tha (ط), Dal (د), dan Ta (ت) dengan menempelkan ujung lidah pada pangkal gigi seri atas bagian dalam. Kelompok huruf yang dilafalkan Ahmad tersebut adalah ....",
        "options": {
          "A": "Huruf Nath'iyah pada pangkal gigi",
          "B": "Huruf Dzalqiyah pada langit-langit depan",
          "C": "Huruf Asaliyah pada gigi bawah",
          "D": "Huruf Halqiyah pada bagian tenggorokan"
        },
        "correctKey": "A",
        "explanation": "Huruf Nath'iyah (ط د ت) keluar dari ujung lidah menempel pada pangkal gigi seri atas."
      },
      {
        "number": 4,
        "question": "Saat membaca Surah al-Fatihah dan surah pendek, Fatimah memperhatikan cara pengucapan huruf Zha (ظ), Dzal (ذ), dan Tsa (ث) dengan ujung lidah sedikit menyentuh ujung gigi seri atas. Ketiga huruf ini tergolong ....",
        "options": {
          "A": "Huruf Litsawiyah pada ujung gigi",
          "B": "Huruf Nath'iyah pada gusi dalam",
          "C": "Huruf Dzalqiyah pada ujung lidah",
          "D": "Huruf Syafawiyah pada dua bibir"
        },
        "correctKey": "A",
        "explanation": "Huruf Litsawiyah (ظ ذ ث) keluar dari ujung lidah yang menyentuh ujung gigi seri atas."
      },
      {
        "number": 5,
        "question": "Perbedaan utama antara makhraj huruf Nath'iyah (ط د ت) dengan huruf Litsawiyah (ظ ذ ث) terletak pada bagian gigi seri atas yang disentuh oleh ujung lidah, yaitu ....",
        "options": {
          "A": "Pangkal gigi dan ujung gigi",
          "B": "Gigi geraham dan langit belakang",
          "C": "Pangkal lidah dan rongga hidung",
          "D": "Bibir bawah dan langit tengah"
        },
        "correctKey": "A",
        "explanation": "Nath'iyah di pangkal gigi seri atas, sedangkan Litsawiyah di ujung gigi seri atas."
      },
      {
        "number": 6,
        "question": "Bacaan mad yang dibaca panjang dua harakat atau satu alif karena terdapat alif setelah fathah, wawu sukun setelah dhammah, atau ya sukun setelah kasrah tanpa bertemu hamzah atau sukun disebut ....",
        "options": {
          "A": "Mad Asli atau Mad Thabi'i",
          "B": "Mad Wajib Muttasil lima harakat",
          "C": "Mad Lazim Mutsaqqal Kilmi enam",
          "D": "Mad 'Aridh Lissukun saat waqaf"
        },
        "correctKey": "A",
        "explanation": "Mad Asli / Mad Thabi'i dibaca panjang 2 harakat (1 alif)."
      },
      {
        "number": 7,
        "question": "Dalam skema pembagian ilmu tajwid pada buku ajar BTQ kelas delapan, cabang mad yang panjang bacaannya lebih dari dua harakat karena bertemu hamzah, sukun, atau tasydid (Mad Far'i) berjumlah ....",
        "options": {
          "A": "Tiga belas macam hukum mad",
          "B": "Lima macam hukum bacaan mad",
          "C": "Tujuh macam hukum bacaan mad",
          "D": "Sepuluh macam hukum bacaan mad"
        },
        "correctKey": "A",
        "explanation": "Sesuai skema buku ajar BTQ kelas 8, Mad Far'i terbagi menjadi 13 macam."
      },
      {
        "number": 8,
        "question": "Pada lafaz \"وَلَا الضَّالِّيْنَ\" dalam Surah al-Fatihah ayat ketujuh, terdapat huruf mad yang bertemu dengan huruf bertasydid dalam satu kata sehingga wajib dibaca enam harakat. Hukum bacaan tersebut adalah ....",
        "options": {
          "A": "Mad Lazim Mutsaqqal Kilmi wajib",
          "B": "Mad Lazim Mukhaffaf Kilmi ringan",
          "C": "Mad Lazim Mutsaqqal Harfi pembuka",
          "D": "Mad Jaiz Munfasil dua kata"
        },
        "correctKey": "A",
        "explanation": "\"وَلَا الضَّالِّيْنَ\" adalah Mad Lazim Mutsaqqal Kilmi (mad bertemu tasydid dalam satu kata, 6 harakat)."
      },
      {
        "number": 9,
        "question": "Di dalam seluruh mushaf Al-Qur'an, hanya terdapat satu contoh lafaz Mad Lazim Mukhaffaf Kilmi yang terdapat pada Surah Yunus ayat 51 dan 91, yaitu lafaz ....",
        "options": {
          "A": "اٰلْـٰٔنَ dibaca enam harakat penuh",
          "B": "الصَّاخَّةُ dibaca enam harakat penuh",
          "C": "الٓمٓ dibaca pada awal surah",
          "D": "الرَّحِيْمُ dibaca ketika berhenti waqaf"
        },
        "correctKey": "A",
        "explanation": "Lafaz \"اٰلْـٰٔنَ\" merupakan satu-satunya contoh Mad Lazim Mukhaffaf Kilmi dalam Al-Qur'an."
      },
      {
        "number": 10,
        "question": "Huruf-huruf pembuka surah (fawatihus suwar) yang terdiri atas tiga huruf hijaiyah dengan huruf mad di tengahnya dan diidghamkan ke huruf sesudahnya, seperti huruf Lam pada \"الٓمٓ\", termasuk hukum ....",
        "options": {
          "A": "Mad Lazim Mutsaqqal Harfi enam",
          "B": "Mad Lazim Mukhaffaf Harfi dua",
          "C": "Mad Lazim Mukhaffaf Kilmi kata",
          "D": "Mad Shilah Qashirah dua harakat"
        },
        "correctKey": "A",
        "explanation": "Huruf Lam pada \"الٓمٓ\" diidghamkan ke Mim sehingga menjadi Mad Lazim Mutsaqqal Harfi (6 harakat)."
      },
      {
        "number": 11,
        "question": "Pada pembuka surah seperti \"حٰمٓ\", \"يٰسٓ\", dan \"طٰهٰ\", huruf-huruf yang terhimpun dalam ungkapan \"حَيٌّ طَهُرَ\" menurut skema buku BTQ dibaca sepanjang ....",
        "options": {
          "A": "Dua harakat seperti mad thabi'i",
          "B": "Enam harakat dengan suara berat",
          "C": "Lima harakat karena bertemu hamzah",
          "D": "Empat harakat karena berhenti waqaf"
        },
        "correctKey": "A",
        "explanation": "Lima huruf \"حَيٌّ طَهُرَ\" pada fawatihus suwar dibaca 2 harakat."
      },
      {
        "number": 12,
        "question": "Perbedaan mendasar antara Mad Wajib Muttasil dengan Mad Jaiz Munfasil terletak pada letak huruf mad dan hamzah yang mengikutinya, yaitu ....",
        "options": {
          "A": "Satu kata dan dua kata",
          "B": "Awal surah dan akhir ayat",
          "C": "Huruf bertasydid dan huruf sukun",
          "D": "Bacaan washal dan bacaan waqaf"
        },
        "correctKey": "A",
        "explanation": "Mad Wajib Muttasil terjadi dalam satu kata, sedangkan Mad Jaiz Munfasil terjadi dalam dua kata."
      },
      {
        "number": 13,
        "question": "Keterampilan menulis huruf, kata, dan kalimat bahasa Arab dengan benar sesuai kaidah khat dan rasm agar terhindar dari kesalahan bacaan maupun perubahan makna disebut ....",
        "options": {
          "A": "Ilmu Imla' dalam tulis Arab",
          "B": "Ilmu Tajwid dalam makhraj huruf",
          "C": "Ilmu Nahwu dalam susunan kalimat",
          "D": "Ilmu Sharaf dalam perubahan kata"
        },
        "correctKey": "A",
        "explanation": "Imla' adalah ilmu/keterampilan menulis huruf dan kalimat Arab sesuai kaidah yang benar."
      },
      {
        "number": 14,
        "question": "Pada awal pembelajaran menulis Arab, guru menuliskan ayat pendek di papan tulis lalu siswa menyalinnya ke buku tulis sambil melihat langsung tulisan di papan. Metode imla' tersebut dinamakan ....",
        "options": {
          "A": "Imla' Manqul dengan cara menyalin",
          "B": "Imla' Mandzur dengan cara menghafal",
          "C": "Imla' Istima'i dengan cara mendengar",
          "D": "Imla' Ikhtibari dengan cara ujian"
        },
        "correctKey": "A",
        "explanation": "Imla' Manqul dilakukan dengan menyalin langsung teks yang dilihat."
      },
      {
        "number": 15,
        "question": "Guru memperlihatkan sebuah kalimat Arab di kartu, siswa diminta mengamati susunan huruf dan harakatnya, lalu kartu ditutup dan siswa menuliskannya kembali dari ingatan. Metode tersebut adalah ....",
        "options": {
          "A": "Imla' Mandzur setelah tulisan ditutup",
          "B": "Imla' Manqul sambil melihat teks",
          "C": "Imla' Istima'i dari bacaan lisan",
          "D": "Imla' Ibtida'i untuk tingkat dasar"
        },
        "correctKey": "A",
        "explanation": "Imla' Mandzur dilakukan dengan melihat teks, menutupnya, lalu menulis dari ingatan."
      },
      {
        "number": 16,
        "question": "Ketika guru membacakan ayat Al-Qur'an secara lisan tanpa memperlihatkan teks tertulis dan siswa menuliskannya berdasarkan apa yang didengar, metode imla' yang diterapkan adalah ....",
        "options": {
          "A": "Imla' Istima'i mengandalkan pendengaran teliti",
          "B": "Imla' Manqul menyalin dari buku",
          "C": "Imla' Mandzur melihat sejenak lalu",
          "D": "Imla' Kitabi menyalin mushaf lengkap"
        },
        "correctKey": "A",
        "explanation": "Imla' Istima'i dilakukan dengan menulis berdasarkan dikte yang didengar."
      },
      {
        "number": 17,
        "question": "Dalam kaidah penulisan huruf hijaiyah bersambung, terdapat enam huruf yang hanya dapat disambung dengan huruf sebelumnya (kanan) dan tidak bisa disambung dengan huruf sesudahnya (kiri), yaitu ....",
        "options": {
          "A": "ا د ذ ر ز و",
          "B": "ب ت ث ن ي س",
          "C": "ج ح خ ع غ ف",
          "D": "ص ض ط ظ ك ل"
        },
        "correctKey": "A",
        "explanation": "Enam huruf yang tidak dapat disambung dengan huruf sesudahnya adalah ا د ذ ر ز و."
      },
      {
        "number": 18,
        "question": "Perbedaan penulisan dan pelafalan antara Ta Marbuthah (ة) dengan Ta Maftuhah (ت) ketika dibaca berhenti (waqaf) adalah ....",
        "options": {
          "A": "Berbunyi ha dan tetap ta",
          "B": "Berbunyi sin dan tetap shad",
          "C": "Berbunyi mim dan tetap nun",
          "D": "Berbunyi wawu dan tetap ya"
        },
        "correctKey": "A",
        "explanation": "Ta Marbuthah (ة) berbunyi \"ha\" saat waqaf, sedangkan Ta Maftuhah (ت) tetap berbunyi \"ta\"."
      },
      {
        "number": 19,
        "question": "Standar penulisan mushaf Al-Qur'an yang digunakan umat Islam di seluruh dunia dibukukan pada masa pemerintahan Khalifah Utsman bin Affan r.a. dengan ketua panitia Zaid bin Tsabit, yang dikenal dengan nama ....",
        "options": {
          "A": "Rasm Utsmani sebagai standar mushaf",
          "B": "Rasm Imla'i untuk tulisan umum",
          "C": "Rasm Kufi untuk kaligrafi masjid",
          "D": "Rasm Naskhi untuk buku pelajaran"
        },
        "correctKey": "A",
        "explanation": "Standar penulisan Al-Qur'an disebut Rasm Utsmani."
      },
      {
        "number": 20,
        "question": "Dalam penulisan Alif Lam (ال), tanda baca sukun ditulis jelas di atas huruf Lam pada Alif Lam Qamariyah seperti \"الْقَمَرُ\", sedangkan pada Alif Lam Syamsiyah seperti \"الشَّمْسُ\" ditandai dengan ....",
        "options": {
          "A": "Tasydid pada huruf sesudah lam",
          "B": "Sukun ganda di atas alif",
          "C": "Tanwin kasrah di akhir kata",
          "D": "Hamzah washal di tengah huruf"
        },
        "correctKey": "A",
        "explanation": "Alif Lam Syamsiyah ditandai dengan tasydid pada huruf sesudah Lam."
      },
      {
        "number": 21,
        "question": "Kelompok huruf hijaiyah yang keluar dari ujung lidah yang paling runcing dan sejajar dengan dinding dalam gigi seri bawah disebut ....",
        "options": {
          "A": "Huruf Asaliyah dari ujung runcing",
          "B": "Huruf Syafawiyah dari dua bibir",
          "C": "Huruf Dzalqiyah dari gusi atas",
          "D": "Huruf Nath'iyah dari pangkal gigi"
        },
        "correctKey": "A",
        "explanation": "Huruf Asaliyah keluar dari ujung lidah runcing sejajar gigi seri bawah."
      },
      {
        "number": 22,
        "question": "Anggota huruf Asaliyah terdiri atas tiga huruf yaitu Shad (ص), Sin (س), dan Zay (ز). Ketiga huruf tersebut juga dijuluki Huruf Shafir karena saat dilafalkan menghasilkan ....",
        "options": {
          "A": "Suara desis atau siulan kuat",
          "B": "Suara dengung di pangkal hidung",
          "C": "Suara pantulan membalik ke dalam",
          "D": "Suara getaran berulang di tenggorokan"
        },
        "correctKey": "A",
        "explanation": "Huruf ص س ز disebut Huruf Shafir karena mengeluarkan bunyi desis/siulan."
      },
      {
        "number": 23,
        "question": "Huruf-huruf yang tempat keluarnya berasal dari pertemuan kedua bibir atau perut bibir bawah dengan ujung gigi seri atas dikelompokkan ke dalam ....",
        "options": {
          "A": "Huruf Syafawiyah pada area bibir",
          "B": "Huruf Asaliyah pada gigi bawah",
          "C": "Huruf Litsawiyah pada ujung gigi",
          "D": "Huruf Halqiyah pada pangkal tenggorokan"
        },
        "correctKey": "A",
        "explanation": "Huruf Syafawiyah berasal dari asy-syafatain (dua bibir)."
      },
      {
        "number": 24,
        "question": "Keempat huruf Syafawiyah terdiri atas huruf Fa (ف), Ba (ب), Mim (م), dan Wawu (و). Huruf Syafawiyah yang keluar dari perut bibir bawah menempel pada ujung gigi seri atas adalah ....",
        "options": {
          "A": "Huruf Fa dengan bunyi lembut",
          "B": "Huruf Ba dengan bibir merapat",
          "C": "Huruf Mim disertai suara dengung",
          "D": "Huruf Wawu dengan bibir membulat"
        },
        "correctKey": "A",
        "explanation": "Huruf Fa (ف) keluar dari perut bibir bawah yang menempel pada ujung gigi seri atas."
      },
      {
        "number": 25,
        "question": "Perbedaan cara pelafalan huruf Wawu pada kelompok Syafawiyah (wawu ghairu maddiyah) dibandingkan huruf Ba dan Mim adalah ....",
        "options": {
          "A": "Kedua bibir dimonyongkan tanpa merapat",
          "B": "Kedua bibir dirapatkan sangat kuat",
          "C": "Ujung lidah ditempelkan ke gusi",
          "D": "Pangkal lidah diangkat ke langit"
        },
        "correctKey": "A",
        "explanation": "Wawu ghairu maddiyah dilafalkan dengan memonyongkan/membulatkan kedua bibir tanpa merapat penuh."
      },
      {
        "number": 26,
        "question": "Kelompok huruf hijaiyah berikut ini yang seluruh anggotanya merupakan huruf yang sebagian badannya ditulis turun memotong ke bawah garis buku adalah ....",
        "options": {
          "A": "ج ح خ ر ز س",
          "B": "ا ب ت ث د ذ",
          "C": "ط ظ ف ك هـ ا",
          "D": "ب ت ث ط ظ ك"
        },
        "correctKey": "A",
        "explanation": "Huruf ج ح خ ر ز س sebagian badannya turun memotong garis buku."
      },
      {
        "number": 27,
        "question": "Metode imla' yang dilaksanakan guru pada akhir semester untuk menguji dan mengevaluasi penguasaan kaidah penulisan Arab siswa setelah berlatih disebut ....",
        "options": {
          "A": "Imla' Ikhtibari sebagai evaluasi akhir",
          "B": "Imla' Manqul sebagai latihan menyalin",
          "C": "Imla' Mandzur sebagai pengamatan singkat",
          "D": "Imla' Istima'i sebagai dikte harian"
        },
        "correctKey": "A",
        "explanation": "Imla' Ikhtibari adalah imla' untuk menguji kemampuan siswa."
      },
      {
        "number": 28,
        "question": "Lafaz pembuka surah \"قٓ\" dan \"نٓ\" termasuk ke dalam Mad Lazim Mukhaffaf Harfi yang ejaannya terdiri atas tiga huruf tanpa idgham, sehingga dibaca panjang ....",
        "options": {
          "A": "Enam harakat tanpa suara idgham",
          "B": "Dua harakat seperti mad badal",
          "C": "Empat harakat jika dibaca sambung",
          "D": "Satu harakat tanpa pemanjangan suara"
        },
        "correctKey": "A",
        "explanation": "Huruf قٓ dan نٓ dieja tiga huruf tanpa idgham sehingga dibaca 6 harakat (Mad Lazim Mukhaffaf Harfi)."
      },
      {
        "number": 29,
        "question": "Dalam pembagian huruf Asaliyah (ص س ز), huruf Shad (ص) memiliki ciri khusus yang membedakannya dari huruf Sin (س), yaitu ....",
        "options": {
          "A": "Bersifat tebal dan lidah melengkung",
          "B": "Bersifat tipis dan keluar bibir",
          "C": "Keluar dari pangkal tenggorokan bawah",
          "D": "Tidak mengeluarkan suara desis sama"
        },
        "correctKey": "A",
        "explanation": "Huruf Shad (ص) bersifat isti'la (tebal) dan ithbaq (lidah melengkung ke langit-langit)."
      },
      {
        "number": 30,
        "question": "Pasangan nama kelompok makhraj dan tiga huruf anggotanya berikut ini yang seluruhnya tepat sesuai ilmu tajwid adalah ....",
        "options": {
          "A": "Dzalqiyah (ل ن ر) tepat",
          "B": "Nath'iyah (ظ ذ ث) tepat",
          "C": "Litsawiyah (ط د ت) tepat",
          "D": "Asaliyah (ف ب م) tepat"
        },
        "correctKey": "A",
        "explanation": "Dzalqiyah beranggotakan ل ن ر; Nath'iyah = ط د ت; Litsawiyah = ظ ذ ث; Asaliyah = ص س ز."
      }
    ]
  },
  {
    "id": "informatika",
    "name": "Informatika",
    "shortName": "Informatika",
    "lang": "id-ID",
    "blockColor": "lapis",
    "rawTitle": "INFORMATIKA",
    "questions": [
      {
        "number": 1,
        "question": "Panitia pentas seni SMP di Sidoarjo membagi tugas besar acara menjadi beberapa tim kecil, yaitu tim panggung, tim konsumsi, tim perlengkapan, dan tim dokumentasi agar pekerjaan lebih mudah dikelola. Penerapan pilar berpikir komputasional pada kegiatan tersebut adalah ....",
        "options": {
          "A": "Dekomposisi memecah masalah menjadi bagian",
          "B": "Abstraksi menyaring detail yang tidak",
          "C": "Pengenalan pola mencari kesamaan data",
          "D": "Algoritma menyusun urutan langkah sistematis"
        },
        "correctKey": "A",
        "explanation": "Membagi tugas besar menjadi bagian-bagian kecil disebut Dekomposisi."
      },
      {
        "number": 2,
        "question": "Saat membuat peta rute perjalanan dari sekolah menuju alun-alun kota, Rafa hanya menggambar jalan utama serta persimpangan penting tanpa menggambar warna rumah warga di pinggir jalan. Pilar berpikir komputasional yang diterapkan Rafa adalah ....",
        "options": {
          "A": "Abstraksi mengabaikan detail tidak relevan",
          "B": "Dekomposisi membagi masalah besar menjadi",
          "C": "Algoritma menyusun langkah berurutan logis",
          "D": "Pengenalan pola menemukan keteraturan jadwal"
        },
        "correctKey": "A",
        "explanation": "Menyaring detail penting dan membuang detail tidak relevan disebut Abstraksi."
      },
      {
        "number": 3,
        "question": "Dalam kurikulum Informatika SMP, terdapat delapan elemen utama pembelajaran. Elemen yang membahas cara kerja perangkat keras, perangkat lunak, pengalamatan memori, serta unit pemroses pusat adalah ....",
        "options": {
          "A": "Sistem Komputer sebagai fondasi perangkat",
          "B": "Dampak Sosial Informatika dalam masyarakat",
          "C": "Analisis Data dalam lembar kerja",
          "D": "Praktik Lintas Bidang dalam proyek"
        },
        "correctKey": "A",
        "explanation": "Sistem Komputer (SK) mempelajari hardware, software, memori, dan CPU."
      },
      {
        "number": 4,
        "question": "Sebuah mesin pengolah angka bekerja mengikuti aturan fungsi f(x) = 3x - 2, lalu hasilnya diteruskan ke mesin kedua g(y) = y + 5. Jika nilai masukan awal adalah x = 4, maka keluaran akhir dari mesin kedua adalah ....",
        "options": {
          "A": "Nilai lima belas sebagai hasil",
          "B": "Nilai sepuluh sebagai hasil akhir",
          "C": "Nilai dua belas sebagai hasil",
          "D": "Nilai sembilan sebagai hasil akhir"
        },
        "correctKey": "A",
        "explanation": "f(4) = 3(4) - 2 = 10, kemudian g(10) = 10 + 5 = 15."
      },
      {
        "number": 5,
        "question": "Dalam konsep fungsi pada komputasi, hubungan antara masukan (input), proses, dan keluaran (output) memiliki aturan baku yang harus dipenuhi, yaitu ....",
        "options": {
          "A": "Setiap satu input menghasilkan satu",
          "B": "Satu input menghasilkan banyak output",
          "C": "Output muncul tanpa proses pengolahan",
          "D": "Input diabaikan saat menghasilkan keluaran"
        },
        "correctKey": "A",
        "explanation": "Fungsi memetakan setiap satu input ke tepat satu output."
      },
      {
        "number": 6,
        "question": "Diketahui himpunan siswa anggota klub robotika A = {Budi, Citra, Dedi, Eka} dan klub pemrograman B = {Citra, Eka, Farhan, Gita}. Anggota himpunan hasil operasi irisan (A ∩ B) adalah ....",
        "options": {
          "A": "Citra dan Eka anggota keduanya",
          "B": "Budi dan Dedi anggota pertama",
          "C": "Farhan dan Gita anggota kedua",
          "D": "Semua anggota dari kedua klub"
        },
        "correctKey": "A",
        "explanation": "Irisan (A ∩ B) berisi anggota yang ada di kedua himpunan, yaitu Citra dan Eka."
      },
      {
        "number": 7,
        "question": "Pada ilustrasi timbangan digital di buku Informatika kelas delapan, tersedia keping beban bernilai 1 gram, 2 gram, 4 gram, 8 gram, dan 16 gram (masing-masing maksimal satu keping). Jika beban yang ditimbang seberat 21 gram, susunan bilangan biner lima digit dari kiri ke kanan (16-8-4-2-1) adalah ....",
        "options": {
          "A": "10101 dalam sistem bilangan biner",
          "B": "11001 dalam sistem bilangan biner",
          "C": "10011 dalam sistem bilangan biner",
          "D": "10110 dalam sistem bilangan biner"
        },
        "correctKey": "A",
        "explanation": "21 = 16 + 4 + 1 = 1×16 + 0×8 + 1×4 + 0×2 + 1×1 = 10101₂."
      },
      {
        "number": 8,
        "question": "Bilangan desimal 25 jika dikonversi menjadi bilangan biner (basis 2) dengan cara membagi dua secara berulang dan membaca sisa pembagian dari bawah ke atas akan menghasilkan ....",
        "options": {
          "A": "11001 dalam bentuk bilangan biner",
          "B": "10011 dalam bentuk bilangan biner",
          "C": "11010 dalam bentuk bilangan biner",
          "D": "10101 dalam bentuk bilangan biner"
        },
        "correctKey": "A",
        "explanation": "25 : 2 = 12 sisa 1; 12 : 2 = 6 sisa 0; 6 : 2 = 3 sisa 0; 3 : 2 = 1 sisa 1; 1 : 2 = 0 sisa 1 -> 11001₂."
      },
      {
        "number": 9,
        "question": "Dalam ilustrasi pengiriman paket logam mulia menggunakan tas pada buku Informatika, setiap tas berisi maksimal tujuh batang logam berukuran 1 gram, 8 gram, atau 64 gram. Sistem bilangan yang diwakili oleh ilustrasi tas tersebut adalah ....",
        "options": {
          "A": "Sistem bilangan oktal basis delapan",
          "B": "Sistem bilangan biner basis dua",
          "C": "Sistem bilangan desimal basis sepuluh",
          "D": "Sistem bilangan heksadesimal basis enam"
        },
        "correctKey": "A",
        "explanation": "Tas berisi maksimal 7 batang (digit 0–7) dengan kelipatan 1, 8, 64 mewakili bilangan Oktal (basis 8)."
      },
      {
        "number": 10,
        "question": "Bilangan oktal 34 dalam basis 8 jika dikonversi ke dalam bilangan desimal (basis 10) akan bernilai ....",
        "options": {
          "A": "Dua puluh delapan dalam desimal",
          "B": "Tiga puluh empat dalam desimal",
          "C": "Dua puluh empat dalam desimal",
          "D": "Tiga puluh dua dalam desimal"
        },
        "correctKey": "A",
        "explanation": "34₈ = (3 × 8¹) + (4 × 8⁰) = 24 + 4 = 28₁₀."
      },
      {
        "number": 11,
        "question": "Bilangan desimal 45 jika diubah menjadi bilangan oktal (basis 8) melalui pembagian berulang dengan delapan akan menghasilkan ....",
        "options": {
          "A": "55 dalam sistem bilangan oktal",
          "B": "45 dalam sistem bilangan oktal",
          "C": "65 dalam sistem bilangan oktal",
          "D": "53 dalam sistem bilangan oktal"
        },
        "correctKey": "A",
        "explanation": "45 : 8 = 5 sisa 5; 5 : 8 = 0 sisa 5 -> dibaca dari bawah ke atas menjadi 55₈."
      },
      {
        "number": 12,
        "question": "Di dapur kantin sekolah, petugas menumpuk piring bersih secara vertikal satu di atas yang lain. Piring yang paling terakhir diletakkan di bagian paling atas akan menjadi piring pertama yang diambil pembeli. Prinsip struktur data tersebut adalah ....",
        "options": {
          "A": "Stack dengan prinsip LIFO tumpukan",
          "B": "Queue dengan prinsip FIFO antrean",
          "C": "Array dengan indeks acak bebas",
          "D": "Tree dengan cabang akar daun"
        },
        "correctKey": "A",
        "explanation": "Tumpukan piring mengikuti prinsip Stack: LIFO (Last In, First Out)."
      },
      {
        "number": 13,
        "question": "Dalam struktur data Stack (tumpukan), perintah untuk menambahkan data baru ke posisi paling atas tumpukan disebut Push, sedangkan perintah untuk mengambil data dari puncak tumpukan disebut ....",
        "options": {
          "A": "Pop mengambil data paling atas",
          "B": "Enqueue menambah data dari belakang",
          "C": "Dequeue mengeluarkan data dari depan",
          "D": "Paste menempelkan data dari clipboard"
        },
        "correctKey": "A",
        "explanation": "Operasi pengambilan data dari puncak Stack disebut Pop."
      },
      {
        "number": 14,
        "question": "Antrean pembelian tiket masuk museum mengikuti prinsip FIFO (First In, First Out), yaitu pengunjung yang datang lebih awal akan dilayani lebih dahulu. Pada struktur data Queue, proses masuknya data baru dari bagian belakang antrean disebut ....",
        "options": {
          "A": "Enqueue masuk dari bagian belakang",
          "B": "Dequeue keluar dari bagian depan",
          "C": "Push masuk dari bagian puncak",
          "D": "Pop keluar dari bagian puncak"
        },
        "correctKey": "A",
        "explanation": "Operasi penambahan data dari bagian belakang Queue disebut Enqueue."
      },
      {
        "number": 15,
        "question": "Sebuah tumpukan (Stack) mula-mula kosong, kemudian dijalankan urutan operasi: Push(10), Push(20), Pop(), Push(30), Push(40), Pop(). Data yang berada di posisi paling atas tumpukan setelah seluruh operasi selesai adalah ....",
        "options": {
          "A": "Angka tiga puluh di puncak",
          "B": "Angka empat puluh di puncak",
          "C": "Angka dua puluh di puncak",
          "D": "Angka sepuluh di puncak"
        },
        "correctKey": "A",
        "explanation": "Isi stack bertahap: [10] -> [10,20] -> Pop(20) sisa [10] -> [10,30] -> [10,30,40] -> Pop(40) sisa [10,30], puncak = 30."
      },
      {
        "number": 16,
        "question": "Saat menyusun laporan praktikum di aplikasi pengolah kata, Rina ingin menangkap sebagian area grafik tertentu di layar monitor tanpa ikut merekam seluruh tampilan desktop. Alat bantu tangkap layar yang paling tepat digunakan Rina adalah ....",
        "options": {
          "A": "Snipping Tool untuk sebagian layar",
          "B": "Print Screen untuk seluruh layar",
          "C": "Control X untuk memindahkan teks",
          "D": "Control V untuk menempelkan gambar"
        },
        "correctKey": "A",
        "explanation": "Snipping Tool (Win+Shift+S) digunakan menangkap sebagian area layar sesuai pilihan."
      },
      {
        "number": 17,
        "question": "Dalam aplikasi perkantoran, objek utama yang diolah pada perangkat lunak pengolah lembar kerja (spreadsheet) tersusun atas pertemuan baris dan kolom yang disebut ....",
        "options": {
          "A": "Sel atau cell lembar kerja",
          "B": "Slide atau halaman presentasi layar",
          "C": "Paragraf atau kalimat dokumen teks",
          "D": "Animasi atau transisi efek gerak"
        },
        "correctKey": "A",
        "explanation": "Pertemuan baris dan kolom pada spreadsheet disebut sel (cell)."
      },
      {
        "number": 18,
        "question": "Untuk melakukan simulasi percobaan rangkaian listrik dan gelombang secara interaktif melalui komputer tanpa harus merakit komponen fisik di laboratorium sekolah, siswa dapat memanfaatkan laboratorium maya seperti ....",
        "options": {
          "A": "PhET Interactive Simulations dari Colorado",
          "B": "Windows Explorer dari sistem operasi",
          "C": "Microsoft Paint untuk menggambar bebas",
          "D": "Adobe Reader untuk membuka dokumen"
        },
        "correctKey": "A",
        "explanation": "PhET Interactive Simulations merupakan salah satu laboratorium maya di buku Informatika kelas 8."
      },
      {
        "number": 19,
        "question": "Perangkat keras komputer seperti scanner, mikrofon, dan webcam dikelompokkan ke dalam jenis perangkat masukan (input device) karena berfungsi untuk ....",
        "options": {
          "A": "Memasukkan data ke sistem komputer",
          "B": "Menampilkan gambar ke layar monitor",
          "C": "Menyimpan berkas secara permanen lama",
          "D": "Menghitung operasi aritmatika dan logika"
        },
        "correctKey": "A",
        "explanation": "Perangkat input memasukkan data/sinyal dari luar ke dalam sistem komputer."
      },
      {
        "number": 20,
        "question": "Perangkat lunak berikut ini yang termasuk kelompok Sistem Operasi (Operating System) sebagai pengelola utama seluruh sumber daya perangkat keras komputer adalah ....",
        "options": {
          "A": "Linux, Windows, dan sistem Android",
          "B": "Python, Scratch, dan kode Java",
          "C": "Microsoft Word, Excel, dan Canva",
          "D": "Google Chrome, Firefox, dan Edge"
        },
        "correctKey": "A",
        "explanation": "Linux, Windows, dan Android adalah contoh Sistem Operasi (Operating System)."
      },
      {
        "number": 21,
        "question": "Dalam sistem pengalamatan memori komputer, digunakan sistem bilangan heksadesimal (basis 16) yang memakai angka 0 sampai 9 serta huruf A sampai F. Nilai desimal dari huruf C dan F secara berurutan adalah ....",
        "options": {
          "A": "Dua belas dan lima belas",
          "B": "Sepuluh dan empat belas",
          "C": "Sebelas dan tiga belas",
          "D": "Tiga belas dan enam belas"
        },
        "correctKey": "A",
        "explanation": "Pada heksadesimal: A=10, B=11, C=12, D=13, E=14, F=15."
      },
      {
        "number": 22,
        "question": "Alamat memori komputer tertulis dalam bilangan heksadesimal 2F (basis 16). Jika dikonversi ke dalam bilangan desimal (basis 10), nilai alamat memori tersebut adalah ....",
        "options": {
          "A": "Empat puluh tujuh dalam desimal",
          "B": "Tiga puluh tujuh dalam desimal",
          "C": "Empat puluh dua dalam desimal",
          "D": "Lima puluh satu dalam desimal"
        },
        "correctKey": "A",
        "explanation": "2F₁₆ = (2 × 16¹) + (15 × 16⁰) = 32 + 15 = 47₁₀."
      },
      {
        "number": 23,
        "question": "Alasan utama sistem bilangan heksadesimal sering digunakan untuk menuliskan alamat memori RAM maupun MAC address perangkat jaringan adalah ....",
        "options": {
          "A": "Satu digit mewakili empat bit",
          "B": "Hanya memakai angka nol satu",
          "C": "Sama persis dengan bilangan desimal",
          "D": "Tidak memerlukan proses konversi data"
        },
        "correctKey": "A",
        "explanation": "Satu digit heksadesimal (0–15) mewakili tepat 4 bit biner (2⁴ = 16), sehingga sangat ringkas."
      },
      {
        "number": 24,
        "question": "Di dalam Central Processing Unit (CPU), terdapat bagian yang bertugas melakukan seluruh operasi perhitungan matematika seperti penjumlahan serta perbandingan logika AND, OR, dan NOT. Bagian CPU tersebut adalah ....",
        "options": {
          "A": "Arithmetic Logic Unit atau ALU",
          "B": "Control Unit sebagai pengendali instruksi",
          "C": "Register sebagai memori cepat internal",
          "D": "Harddisk sebagai penyimpanan data besar"
        },
        "correctKey": "A",
        "explanation": "ALU (Arithmetic Logic Unit) bertugas melakukan operasi hitung aritmatika dan logika."
      },
      {
        "number": 25,
        "question": "Bagian di dalam CPU yang berfungsi mengatur dan mengendalikan lalu lintas instruksi serta aliran data antar komponen komputer selama siklus Fetch-Decode-Execute adalah ....",
        "options": {
          "A": "Control Unit atau unit kendali",
          "B": "Arithmetic Logic Unit untuk berhitung",
          "C": "Random Access Memory untuk sementara",
          "D": "Power Supply untuk arus listrik"
        },
        "correctKey": "A",
        "explanation": "Control Unit (CU) mengendalikan jalannya instruksi dan lalu lintas data dalam CPU."
      },
      {
        "number": 26,
        "question": "Memori internal berkecepatan sangat tinggi yang berada langsung di dalam chip CPU untuk menyimpan data sementara yang sedang diproses oleh ALU disebut ....",
        "options": {
          "A": "Register di dalam prosesor utama",
          "B": "Flashdisk di luar perangkat komputer",
          "C": "Optical disc untuk membaca keping",
          "D": "Cloud storage pada server internet"
        },
        "correctKey": "A",
        "explanation": "Register adalah memori internal berkecepatan sangat tinggi di dalam CPU."
      },
      {
        "number": 27,
        "question": "Laboratorium komputer SMP di Sidoarjo menghubungkan tiga puluh unit komputer siswa dan satu mesin pencetak (printer) dalam satu ruangan agar dapat berbagi berkas dengan cepat. Jenis jaringan komputer tersebut adalah ....",
        "options": {
          "A": "Local Area Network atau LAN",
          "B": "Internet global seluruh dunia luas",
          "C": "Bluetooth jarak sangat dekat pribadi",
          "D": "Satelit luar angkasa antar benua"
        },
        "correctKey": "A",
        "explanation": "Jaringan komputer dalam satu ruangan/gedung terbatas disebut LAN (Local Area Network)."
      },
      {
        "number": 28,
        "question": "Jaringan komunikasi global yang menghubungkan jutaan jaringan lokal di seluruh dunia menggunakan protokol komunikasi standar agar perangkat dapat saling bertukar informasi disebut ....",
        "options": {
          "A": "Internet dengan protokol standar TCP/IP",
          "B": "Intranet khusus satu ruang kelas",
          "C": "Local Area Network kabel lokal",
          "D": "Personal Area Network perangkat pribadi"
        },
        "correctKey": "A",
        "explanation": "Internet adalah jaringan global yang menghubungkan jaringan lokal menggunakan protokol TCP/IP."
      },
      {
        "number": 29,
        "question": "Perangkat jaringan komputer yang bertugas menghubungkan dua atau lebih jaringan yang berbeda (misalnya jaringan lokal sekolah dengan jaringan internet) serta menentukan rute terbaik pengiriman paket data adalah ....",
        "options": {
          "A": "Router penghubung antar jaringan berbeda",
          "B": "Switch penghubung dalam satu LAN",
          "C": "Kabel UTP penghantar sinyal fisik",
          "D": "Monitor penampil antarmuka pengguna sistem"
        },
        "correctKey": "A",
        "explanation": "Router menghubungkan jaringan yang berbeda dan menentukan rute paket data."
      },
      {
        "number": 30,
        "question": "Jika sebuah jaringan lokal (LAN) menggunakan media transmisi nirkabel gelombang radio sehingga laptop dan gawai siswa dapat terhubung tanpa kabel jaringan, perangkat pemancar sinyal yang digunakan adalah ....",
        "options": {
          "A": "Access Point pemancar sinyal Wi-Fi",
          "B": "Scanner pemindai dokumen kertas fisik",
          "C": "Proyektor penampil gambar ke dinding",
          "D": "Speaker pengeras keluaran suara audio"
        },
        "correctKey": "A",
        "explanation": "Access Point memancarkan sinyal Wi-Fi untuk jaringan lokal nirkabel (WLAN)."
      }
    ]
  },
  {
    "id": "ipa",
    "name": "Ilmu Pengetahuan Alam (IPA)",
    "shortName": "IPA",
    "lang": "id-ID",
    "blockColor": "emerald",
    "rawTitle": "ILMU PENGETAHUAN ALAM / IPA",
    "questions": [
      {
        "number": 1,
        "question": "Pada tahun 1665, seorang ilmuwan mengamati sayatan gabus pohon ek menggunakan mikroskop sederhana dan menemukan ruang-ruang kecil kosong yang kemudian diberi nama cellula (sel). Ilmuwan yang dimaksud adalah ....",
        "options": {
          "A": "Robert Hooke penemu istilah sel",
          "B": "Rudolf Virchow pencetus teori pembelahan",
          "C": "Antonie van Leeuwenhoek pengamat bakteri",
          "D": "Matthias Schleiden peneliti jaringan tumbuhan"
        },
        "correctKey": "A",
        "explanation": "Robert Hooke mengamati sayatan gabus tahun 1665 dan menamainya cellula (sel)."
      },
      {
        "number": 2,
        "question": "Dina mengamati preparat bawang merah di laboratorium IPA menggunakan mikroskop cahaya. Ia memasang lensa okuler dengan perbesaran 10x dan memutar revolver pada lensa objektif berkekuatan 40x. Perbesaran total bayangan spesimen yang diamati Dina adalah ....",
        "options": {
          "A": "Empat ratus kali ukuran asli",
          "B": "Lima puluh kali ukuran asli",
          "C": "Empat puluh kali ukuran asli",
          "D": "Seratus kali ukuran asli"
        },
        "correctKey": "A",
        "explanation": "Perbesaran total = $M_{\\text{okuler}} \\times M_{\\text{objektif}} = 10\\times \\times 40\\times = 400$ kali."
      },
      {
        "number": 3,
        "question": "Saat menggunakan mikroskop, Raka sudah menemukan bayangan preparat tetapi gambarnya masih tampak agak buram. Bagian mekanik mikroskop yang harus diputar Raka secara perlahan untuk memperoleh fokus bayangan yang tajam adalah ....",
        "options": {
          "A": "Mikrometer atau sekrup pemutar halus",
          "B": "Makrometer atau sekrup pemutar kasar",
          "C": "Diafragma pengatur intensitas cahaya masuk",
          "D": "Revolver tempat memasang lensa objektif"
        },
        "correctKey": "A",
        "explanation": "Mikrometer (pemutar halus) digunakan untuk mempertajam fokus bayangan mikroskop."
      },
      {
        "number": 4,
        "question": "Di dalam sel eukariotik terdapat organel bermembran rangkap yang berfungsi sebagai tempat berlangsungnya respirasi seluler untuk menghasilkan energi dalam bentuk ATP. Organel yang dijuluki sebagai pusat pembangkit energi sel tersebut adalah ....",
        "options": {
          "A": "Mitokondria penghasil energi seluler ATP",
          "B": "Ribosom tempat sintesis rantai protein",
          "C": "Lisosom pencerna zat sisa intraseluler",
          "D": "Badan Golgi pengemas zat sekresi"
        },
        "correctKey": "A",
        "explanation": "Mitokondria tempat respirasi sel menghasilkan energi (ATP)."
      },
      {
        "number": 5,
        "question": "Perbedaan struktur antara sel tumbuhan dan sel hewan menyebabkan sel tumbuhan memiliki bentuk yang kaku dan tetap serta mampu melakukan fotosintesis. Tiga bagian khas yang dimiliki sel tumbuhan tetapi tidak dimiliki sel hewan adalah ....",
        "options": {
          "A": "Dinding sel, kloroplas, vakuola besar",
          "B": "Lisosom, sentriol, dan membran sel",
          "C": "Nukleus, sitoplasma, dan badan Golgi",
          "D": "Ribosom, mitokondria, dan retikulum endoplasma"
        },
        "correctKey": "A",
        "explanation": "Sel tumbuhan memiliki dinding sel, kloroplas, dan vakuola sentral besar."
      },
      {
        "number": 6,
        "question": "Di bidang kedokteran modern, para peneliti mengembangkan sel yang belum terspesialisasi sehingga mampu memperbarui diri dan berdiferensiasi menjadi berbagai jenis sel khusus seperti sel saraf atau sel otot jantung. Sel tersebut dikenal sebagai ....",
        "options": {
          "A": "Sel punca atau stem cells",
          "B": "Sel epidermis pelindung jaringan luar",
          "C": "Sel xilem pengangkut air mineral",
          "D": "Sel eritrosit pengikat gas oksigen"
        },
        "correctKey": "A",
        "explanation": "Sel punca (stem cells) mampu memperbarui diri dan berdiferensiasi menjadi sel khusus."
      },
      {
        "number": 7,
        "question": "Urutan tingkatan organisasi kehidupan pada organisme multiseluler dari tingkat paling sederhana menuju tingkat paling kompleks yang benar adalah ....",
        "options": {
          "A": "Sel, jaringan, organ, sistem, organisme",
          "B": "Jaringan, sel, organ, sistem, organisme",
          "C": "Sel, organ, jaringan, organisme, sistem",
          "D": "Organisme, sistem, organ, jaringan, sel"
        },
        "correctKey": "A",
        "explanation": "Urutan organisasi kehidupan: Sel -> Jaringan -> Organ -> Sistem Organ -> Organisme."
      },
      {
        "number": 8,
        "question": "Pada tumbuhan berpembuluh, terdapat dua jenis jaringan pengangkut yang bekerja berlawanan arah. Jaringan yang berfungsi mengangkut air dan garam mineral dari akar menuju daun untuk bahan fotosintesis adalah ....",
        "options": {
          "A": "Xilem dari akar menuju daun",
          "B": "Floem dari daun ke seluruh",
          "C": "Parenkim tempat menyimpan cadangan makanan",
          "D": "Meristem jaringan muda aktif membelah"
        },
        "correctKey": "A",
        "explanation": "Xilem mengangkut air dan garam mineral dari akar ke daun."
      },
      {
        "number": 9,
        "question": "Jaringan otot pada tubuh manusia dibedakan menjadi tiga jenis berdasarkan struktur dan cara kerjanya. Jaringan otot yang bekerja secara tidak sadar, tidak mudah lelah, berbentuk serabut bercabang, dan hanya ditemukan pada dinding jantung adalah ....",
        "options": {
          "A": "Otot jantung dengan serabut bercabang",
          "B": "Otot lurik melekat pada rangka",
          "C": "Otot polos pada dinding lambung",
          "D": "Jaringan ikat penghubung antar tulang"
        },
        "correctKey": "A",
        "explanation": "Otot jantung berbentuk serabut bercabang, bekerja tidak sadar, dan tidak mudah lelah."
      },
      {
        "number": 10,
        "question": "Saat sarapan pagi, Dani mengunyah nasi putih cukup lama hingga terasa agak manis di mulut. Perubahan rasa tersebut terjadi karena enzim di dalam air liur memecah zat tepung (amilum) menjadi gula maltosa. Enzim yang berperan adalah ....",
        "options": {
          "A": "Enzim amilase atau ptialin mulut",
          "B": "Enzim pepsin pengurai protein lambung",
          "C": "Enzim lipase pengurai lemak emulsi",
          "D": "Enzim tripsin pada usus halus"
        },
        "correctKey": "A",
        "explanation": "Enzim amilase (ptialin) di mulut mengubah amilum menjadi maltosa."
      },
      {
        "number": 11,
        "question": "Proses penyerapan sari-sari makanan hasil pencernaan kimiawi agar masuk ke dalam pembuluh darah dan diedarkan ke seluruh sel tubuh berlangsung secara optimal pada bagian ....",
        "options": {
          "A": "Usus halus berjonjot atau vili",
          "B": "Usus besar penyerap sisa air",
          "C": "Kerongkongan tempat gerak peristaltik turun",
          "D": "Lambung tempat pengasaman oleh HCl"
        },
        "correctKey": "A",
        "explanation": "Penyerapan sari makanan terjadi di usus halus melalui jonjot usus (vili)."
      },
      {
        "number": 12,
        "question": "Pembuluh darah dalam sistem kardiovaskular memiliki ciri dan arah aliran berbeda. Pembuluh darah yang membawa darah kaya karbon dioksida dari bilik kanan jantung menuju paru-paru untuk dibersihkan adalah ....",
        "options": {
          "A": "Arteri pulmonalis menuju organ paru-paru",
          "B": "Vena pulmonalis menuju serambi kiri",
          "C": "Aorta besar menuju seluruh tubuh",
          "D": "Vena kava dari tubuh bagian"
        },
        "correctKey": "A",
        "explanation": "Arteri pulmonalis membawa darah kaya $\\text{CO}_2$ dari bilik kanan jantung ke paru-paru."
      },
      {
        "number": 13,
        "question": "Pertukaran gas oksigen dari udara pernapasan ke dalam kapiler darah serta pelepasan karbon dioksida dari darah menuju rongga paru-paru terjadi secara difusi di dalam struktur gelembung halus yang disebut ....",
        "options": {
          "A": "Alveolus pada ujung bronkiolus paru",
          "B": "Trakea batang tenggorokan bercincin rawan",
          "C": "Laring pangkal tenggorokan pita suara",
          "D": "Hidung tempat penyaringan debu udara"
        },
        "correctKey": "A",
        "explanation": "Pertukaran $\\text{O}_2$ dan $\\text{CO}_2$ terjadi secara difusi di alveolus paru-paru."
      },
      {
        "number": 14,
        "question": "Sistem ekskresi mengeluarkan zat sisa metabolisme yang bersifat racun bagi tubuh. Pasangan organ ekskresi dan zat sisa yang dikeluarkannya berikut ini yang tepat adalah ....",
        "options": {
          "A": "Ginjal mengeluarkan urine berisi urea",
          "B": "Hati mengeluarkan oksigen dan glukosa",
          "C": "Kulit mengeluarkan cairan empedu pekat",
          "D": "Paru-paru mengeluarkan garam dan urine"
        },
        "correctKey": "A",
        "explanation": "Ginjal mengekskresikan urine yang mengandung air, garam mineral, dan urea."
      },
      {
        "number": 15,
        "question": "Andi mendorong sebuah lemari besi besar di ruang kelas dengan gaya sebesar 250 N selama sepuluh menit, namun lemari tersebut tetap diam di tempat dan tidak bergeser sedikit pun. Besar usaha yang dilakukan Andi menurut konsep IPA adalah ....",
        "options": {
          "A": "Nol Joule karena tidak berpindah",
          "B": "Dua ratus lima puluh Joule",
          "C": "Dua ribu lima ratus Joule",
          "D": "Dua puluh lima Joule saja"
        },
        "correctKey": "A",
        "explanation": "Karena perpindahan $s = 0$, maka usaha $W = F \\times s = 250 \\times 0 = 0\\text{ Joule}$."
      },
      {
        "number": 16,
        "question": "Dua orang siswa mendorong sebuah meja belajar secara searah di atas lantai kelas. Siswa pertama memberikan gaya 60 N dan siswa kedua memberikan gaya 40 N sehingga meja berpindah sejauh 3 meter. Besar usaha total kedua siswa tersebut adalah ....",
        "options": {
          "A": "Tiga ratus Joule usaha total",
          "B": "Seratus Joule usaha total",
          "C": "Enam puluh Joule usaha total",
          "D": "Dua ratus Joule usaha total"
        },
        "correctKey": "A",
        "explanation": "$W = (F_1 + F_2) \\times s = (60 + 40) \\times 3 = 100 \\times 3 = 300\\text{ Joule}$."
      },
      {
        "number": 17,
        "question": "Sebuah peti kayu ditarik ke kanan dengan gaya 120 N, sementara gaya gesek lantai menahan ke kiri sebesar 30 N. Jika peti berpindah ke kanan sejauh 4 meter, besar usaha resultan yang bekerja pada peti adalah ....",
        "options": {
          "A": "Tiga ratus enam puluh Joule",
          "B": "Empat ratus delapan puluh Joule",
          "C": "Enam ratus Joule usaha total",
          "D": "Sembilan puluh Joule usaha total"
        },
        "correctKey": "A",
        "explanation": "$W = (120 - 30) \\times 4 = 90 \\times 4 = 360\\text{ Joule}$."
      },
      {
        "number": 18,
        "question": "Buah kelapa bermassa 2 kg menggantung pada tangkai pohon setinggi 10 meter dari permukaan tanah. Jika percepatan gravitasi bumi $g = 10\\text{ m/s}^2$, besar energi potensial gravitasi yang dimiliki buah kelapa tersebut adalah ....",
        "options": {
          "A": "Dua ratus Joule energi potensial",
          "B": "Dua puluh Joule energi potensial",
          "C": "Seratus Joule energi potensial",
          "D": "Dua ribu Joule energi potensial"
        },
        "correctKey": "A",
        "explanation": "$E_p = m \\times g \\times h = 2 \\times 10 \\times 10 = 200\\text{ Joule}$."
      },
      {
        "number": 19,
        "question": "Pada pembangkit listrik tenaga air (PLTA) maupun kincir air tradisional, aliran air dari tempat tinggi memutar turbin lalu menggerakkan generator hingga menghasilkan arus listrik. Urutan perubahan bentuk energi yang terjadi pada peristiwa tersebut adalah ....",
        "options": {
          "A": "Potensial menjadi kinetik lalu listrik",
          "B": "Kimia menjadi kalor lalu cahaya",
          "C": "Listrik menjadi bunyi lalu kimia",
          "D": "Nuklir menjadi cahaya lalu gerak"
        },
        "correctKey": "A",
        "explanation": "Air di ketinggian (potensial) mengalir memutar turbin (kinetik/mekanik) menjadi energi listrik."
      },
      {
        "number": 20,
        "question": "Sebuah mesin pengangkat barang melakukan usaha sebesar 6.000 Joule dalam waktu 20 sekon untuk memindahkan muatan ke lantai atas. Besar daya yang dihasilkan oleh mesin tersebut adalah ....",
        "options": {
          "A": "Tiga ratus Watt daya mesin",
          "B": "Tiga puluh Watt daya mesin",
          "C": "Seratus dua puluh ribu Watt",
          "D": "Tiga ribu Watt daya mesin"
        },
        "correctKey": "A",
        "explanation": "$P = W / t = 6.000 / 20 = 300\\text{ Watt}$."
      },
      {
        "number": 21,
        "question": "Seorang tukang bangunan menggunakan linggis untuk mencungkil batu besar dengan meletakkan tumpuan batu kecil di antara batu besar dan tangan yang menekan ujung linggis. Jenis pesawat sederhana yang digunakan tukang tersebut adalah ....",
        "options": {
          "A": "Tuas golongan pertama tumpu tengah",
          "B": "Tuas golongan kedua beban tengah",
          "C": "Tuas golongan ketiga kuasa tengah",
          "D": "Katrol bebas bergerak dua tali"
        },
        "correctKey": "A",
        "explanation": "Titik tumpu berada di antara beban dan kuasa merupakan tuas golongan I."
      },
      {
        "number": 22,
        "question": "Sebuah tuas digunakan untuk mengangkat beban seberat 400 N. Jika panjang lengan beban 0,5 meter dan panjang lengan kuasa 2 meter, gaya kuasa minimal yang diperlukan untuk mengangkat beban tersebut adalah ....",
        "options": {
          "A": "Seratus Newton gaya kuasa minimal",
          "B": "Dua ratus Newton gaya kuasa",
          "C": "Delapan ratus Newton gaya kuasa",
          "D": "Empat ratus Newton gaya kuasa"
        },
        "correctKey": "A",
        "explanation": "$F = (w \\times l_b) / l_k = (400 \\times 0,5) / 2 = 200 / 2 = 100\\text{ N}$."
      },
      {
        "number": 23,
        "question": "Alat-alat rumah tangga dan perkakas berikut ini yang bekerja berdasarkan prinsip tuas golongan kedua karena posisi beban berada di antara titik tumpu dan titik kuasa adalah ....",
        "options": {
          "A": "Gerobak dorong roda satu pemecah",
          "B": "Gunting kain dan tang penjepit",
          "C": "Pinset medis dan sekop pasir",
          "D": "Jungkat-jungkit taman dan linggis besi"
        },
        "correctKey": "A",
        "explanation": "Gerobak dorong roda satu dan pemecah kemiri memiliki beban di tengah (tuas jenis II)."
      },
      {
        "number": 24,
        "question": "Saat seorang siswa menggunakan pinset untuk mengambil benda kecil atau mencangkul menggunakan sekop, letak titik kuasa berada di tengah di antara titik tumpu dan beban. Pesawat sederhana tersebut tergolong ....",
        "options": {
          "A": "Tuas golongan ketiga kuasa tengah",
          "B": "Tuas golongan pertama tumpu tengah",
          "C": "Tuas golongan kedua beban tengah",
          "D": "Bidang miring landai panjang papan"
        },
        "correctKey": "A",
        "explanation": "Kuasa di tengah antara tumpu dan beban merupakan ciri tuas golongan III."
      },
      {
        "number": 25,
        "question": "Seorang warga menimba air dari dalam sumur menggunakan satu buah katrol tetap yang dipasang di atas tiang sumur. Jika berat ember berisi air adalah 150 N, gaya tarik minimal yang diperlukan warga adalah ....",
        "options": {
          "A": "Seratus lima puluh Newton saja",
          "B": "Tujuh puluh lima Newton saja",
          "C": "Tiga ratus Newton gaya tarik",
          "D": "Lima puluh Newton gaya tarik"
        },
        "correctKey": "A",
        "explanation": "Katrol tetap memiliki $KM = 1$ sehingga $F = w = 150\\text{ N}$."
      },
      {
        "number": 26,
        "question": "Di pelabuhan peti kemas, pekerja menggunakan sistem katrol majemuk yang memiliki 4 tali penopang beban untuk mengangkat kontainer seberat 2.400 N. Gaya kuasa minimal yang dibutuhkan untuk mengangkat kontainer tersebut adalah ....",
        "options": {
          "A": "Enam ratus Newton gaya kuasa",
          "B": "Seribu dua ratus Newton kuasa",
          "C": "Delapan ratus Newton gaya kuasa",
          "D": "Dua ribu empat ratus Newton"
        },
        "correctKey": "A",
        "explanation": "Katrol majemuk 4 tali memiliki $KM = 4$, sehingga $F = w / KM = 2.400 / 4 = 600\\text{ N}$."
      },
      {
        "number": 27,
        "question": "Seorang pekerja memindahkan drum oli seberat 600 N ke atas bak truk setinggi 1,5 meter menggunakan papan kayu miring sepanjang 4,5 meter. Keuntungan mekanis dan gaya dorong minimal yang diperlukan pekerja secara berurutan adalah ....",
        "options": {
          "A": "Tiga kali dan dua ratus",
          "B": "Dua kali dan tiga ratus",
          "C": "Empat kali dan seratus lima",
          "D": "Tiga kali dan enam ratus"
        },
        "correctKey": "A",
        "explanation": "$KM = s / h = 4,5 / 1,5 = 3$; gaya $F = w / KM = 600 / 3 = 200\\text{ N}$."
      },
      {
        "number": 28,
        "question": "Untuk mempermudah memindahkan beban berat ke tempat tinggi menggunakan bidang miring, langkah paling tepat agar gaya dorong yang dibutuhkan menjadi semakin kecil adalah ....",
        "options": {
          "A": "Memperpanjang papan agar lebih landai",
          "B": "Memperpendek papan agar lebih curam",
          "C": "Memperbesar tinggi bak truk angkut",
          "D": "Menambah massa beban di atasnya"
        },
        "correctKey": "A",
        "explanation": "Memperpanjang papan bidang miring ($s$) membuat lintasan lebih landai sehingga gaya $F$ makin kecil."
      },
      {
        "number": 29,
        "question": "Alat pertukangan seperti kapak, pisau, paku, dan sekrup memanfaatkan prinsip dasar pesawat sederhana untuk membelah atau menyatukan benda keras, yaitu prinsip kerja ....",
        "options": {
          "A": "Bidang miring berbentuk baji ulir",
          "B": "Katrol tetap pengubah arah tarik",
          "C": "Tuas jenis kedua beban tengah",
          "D": "Roda berporos pada setir mobil"
        },
        "correctKey": "A",
        "explanation": "Kapak, pisau, baji, dan sekrup menerapkan prinsip bidang miring."
      },
      {
        "number": 30,
        "question": "Sebuah katrol bebas tunggal digunakan untuk mengangkat karung beras seberat 300 N. Karena keuntungan mekanis katrol bebas bernilai dua, maka besar gaya kuasa yang diperlukan untuk mengangkat karung tersebut adalah ....",
        "options": {
          "A": "Seratus lima puluh Newton kuasa",
          "B": "Tiga ratus Newton gaya kuasa",
          "C": "Enam ratus Newton gaya kuasa",
          "D": "Seratus Newton gaya kuasa minimal"
        },
        "correctKey": "A",
        "explanation": "Katrol bebas memiliki $KM = 2$ sehingga $F = 300 / 2 = 150\\text{ N}$."
      }
    ]
  },
  {
    "id": "ips",
    "name": "Ilmu Pengetahuan Sosial (IPS)",
    "shortName": "IPS",
    "lang": "id-ID",
    "blockColor": "oak",
    "rawTitle": "ILMU PENGETAHUAN SOSIAL / IPS",
    "questions": [
      {
        "number": 1,
        "question": "Letak geografis Indonesia yang berada di antara Benua Asia dan Benua Australia serta Samudra Hindia dan Samudra Pasifik memengaruhi pola angin muson. Pada bulan Oktober hingga April bertiup angin muson barat yang berdampak pada wilayah Indonesia berupa ....",
        "options": {
          "A": "Musim hujan di sebagian besar",
          "B": "Musim kemarau panjang di pulau",
          "C": "Suhu dingin bersalju di pegunungan",
          "D": "Angin topan kering tanpa awan"
        },
        "correctKey": "A",
        "explanation": "Angin muson barat (Oktober–April) membawa banyak uap air sehingga menyebabkan musim hujan."
      },
      {
        "number": 2,
        "question": "Secara geologis, wilayah Indonesia merupakan tempat pertemuan tiga lempeng tektonik besar dunia, yaitu Lempeng Indo-Australia, Lempeng Eurasia, dan Lempeng Pasifik. Dampak positif kondisi geologis tersebut bagi pertanian Indonesia adalah ....",
        "options": {
          "A": "Tanah vulkanik sangat subur subur",
          "B": "Bebas dari risiko gempa tektonik",
          "C": "Tidak pernah terjadi erupsi gunung",
          "D": "Seluruh wilayah berupa gurun pasir"
        },
        "correctKey": "A",
        "explanation": "Aktivitas vulkanik menghasilkan abu vulkanik yang menyuburkan tanah pertanian."
      },
      {
        "number": 3,
        "question": "Perbedaan mendasar antara konsep cuaca dan iklim terletak pada cakupan wilayah serta rentang waktu pengamatannya, yaitu ....",
        "options": {
          "A": "Cuaca sesaat sempit, iklim lama",
          "B": "Cuaca tahunan luas, iklim harian",
          "C": "Cuaca tetap selamanya, iklim berubah",
          "D": "Cuaca hanya hujan, iklim panas"
        },
        "correctKey": "A",
        "explanation": "Cuaca adalah keadaan udara sesaat pada wilayah sempit; iklim rata-rata cuaca jangka panjang (±30 tahun) pada wilayah luas."
      },
      {
        "number": 4,
        "question": "Kawasan hutan yang ditetapkan pemerintah sebagai tempat perlindungan dan pelestarian keanekaragaman tumbuhan serta satwa liar seperti Cagar Alam dan Suaka Margasatwa termasuk ke dalam jenis ....",
        "options": {
          "A": "Hutan konservasi pelestarian flora fauna",
          "B": "Hutan produksi penghasil kayu bangunan",
          "C": "Hutan lindung pengatur tata air",
          "D": "Hutan tanaman industri kertas nasional"
        },
        "correctKey": "A",
        "explanation": "Cagar Alam dan Suaka Margasatwa termasuk Hutan Konservasi."
      },
      {
        "number": 5,
        "question": "Dalam pengelolaan sumber daya alam tambang di Indonesia, terdapat tahapan kegiatan yang berurutan mulai dari pencarian awal hingga pengolahan bahan galian. Urutan tahapan pertambangan yang benar adalah ....",
        "options": {
          "A": "Prospeksi, eksplorasi, eksploitasi, dan pengolahan",
          "B": "Eksploitasi, prospeksi, pengolahan, dan eksplorasi",
          "C": "Pengolahan, eksplorasi, prospeksi, dan eksploitasi",
          "D": "Eksplorasi, pengolahan, eksploitasi, dan prospeksi"
        },
        "correctKey": "A",
        "explanation": "Urutan tahapan pertambangan: Prospeksi -> Eksplorasi -> Eksploitasi -> Pengolahan."
      },
      {
        "number": 6,
        "question": "Minyak bumi, gas alam, batu bara, dan nikel merupakan barang tambang yang sangat vital bagi pertahanan, keamanan, serta perekonomian negara sehingga dikuasai oleh negara dan digolongkan sebagai bahan galian ....",
        "options": {
          "A": "Golongan A atau bahan strategis",
          "B": "Golongan B atau bahan vital",
          "C": "Golongan C atau bahan industri",
          "D": "Golongan D atau bahan ringan"
        },
        "correctKey": "A",
        "explanation": "Minyak bumi, gas alam, batu bara, dan nikel tergolong bahan galian Golongan A (strategis)."
      },
      {
        "number": 7,
        "question": "Kualitas Sumber Daya Manusia (SDM) suatu negara diukur melalui Indeks Pembangunan Manusia (IPM). Tiga dimensi dasar yang digunakan dalam penghitungan IPM adalah ....",
        "options": {
          "A": "Kesehatan, pendidikan, dan standar layak",
          "B": "Luas wilayah, jumlah tentara, hutan",
          "C": "Jumlah kendaraan, gedung tinggi, pabrik",
          "D": "Kekayaan tambang, panjang pantai, pulau"
        },
        "correctKey": "A",
        "explanation": "Tiga dimensi IPM: kesehatan (umur panjang/sehat), pendidikan (pengetahuan), dan standar hidup layak."
      },
      {
        "number": 8,
        "question": "Indonesia diperkirakan mengalami puncak bonus demografi pada dekade 2020–2030. Kondisi kependudukan yang menandai terjadinya bonus demografi adalah ....",
        "options": {
          "A": "Penduduk usia produktif lebih besar",
          "B": "Penduduk usia lanjut mendominasi kota",
          "C": "Angka kematian bayi meningkat tajam",
          "D": "Jumlah penduduk menurun setiap tahun"
        },
        "correctKey": "A",
        "explanation": "Bonus demografi ditandai proporsi penduduk usia produktif (15–64 tahun) lebih besar daripada nonproduktif."
      },
      {
        "number": 9,
        "question": "Di lingkungan masyarakat terdapat empat tingkatan norma sosial dari yang sanksinya paling ringan hingga paling berat. Urutan tingkatan norma dari ringan ke berat yang benar adalah ....",
        "options": {
          "A": "Cara, kebiasaan, tata kelakuan, adat",
          "B": "Adat, tata kelakuan, kebiasaan, cara",
          "C": "Kebiasaan, cara, adat, tata kelakuan",
          "D": "Tata kelakuan, adat, cara, kebiasaan"
        },
        "correctKey": "A",
        "explanation": "Urutan norma: Cara (usage) -> Kebiasaan (folkways) -> Tata kelakuan (mores) -> Adat istiadat (customs)."
      },
      {
        "number": 10,
        "question": "Lembaga sosial yang berperan memberikan sosialisasi primer pertama kali kepada anak sejak lahir, menanamkan nilai budi pekerti, serta membiasakan hidup hemat energi di rumah adalah ....",
        "options": {
          "A": "Lembaga keluarga sebagai lingkungan pertama",
          "B": "Lembaga ekonomi pengatur pasar barang",
          "C": "Lembaga politik pembuat undang-undang negara",
          "D": "Lembaga peradilan pemberi sanksi hukum"
        },
        "correctKey": "A",
        "explanation": "Lembaga keluarga merupakan tempat sosialisasi primer pertama kali bagi anak."
      },
      {
        "number": 11,
        "question": "Masuknya kebudayaan Hindu-Buddha ke Nusantara dijelaskan melalui beberapa teori. Teori yang menyatakan bahwa agama Hindu dibawa oleh kaum pendeta yang menguasai kitab suci Weda dan huruf Pallawa dikemukakan melalui ....",
        "options": {
          "A": "Teori Brahmana oleh J.C. van",
          "B": "Teori Waisya oleh N.J. Krom",
          "C": "Teori Arus Balik oleh Bosch",
          "D": "Teori Ksatria oleh R.C. Majumdar"
        },
        "correctKey": "A",
        "explanation": "Teori Brahmana dikemukakan J.C. van Leur berdasarkan penguasaan kitab Weda dan huruf Pallawa."
      },
      {
        "number": 12,
        "question": "Kerajaan Hindu tertua di Indonesia yang berdiri sekitar abad ke-4 Masehi di Kalimantan Timur dengan bukti peninggalan berupa tujuh buah prasasti Yupa bertuliskan huruf Pallawa dan bahasa Sanskerta adalah ....",
        "options": {
          "A": "Kerajaan Kutai dengan Raja Mulawarman",
          "B": "Kerajaan Tarumanegara dengan Raja Purnawarman",
          "C": "Kerajaan Sriwijaya dengan Raja Balaputradewa",
          "D": "Kerajaan Majapahit dengan Raja Hayam"
        },
        "correctKey": "A",
        "explanation": "Kerajaan Kutai (Raja Mulawarman) di Kalimantan Timur adalah kerajaan Hindu tertua di Indonesia."
      },
      {
        "number": 13,
        "question": "Kerajaan Buddha terbesar di Nusantara yang berpusat di Sumatra, menguasai jalur pelayaran Selat Malaka, dan dikenal sebagai kerajaan maritim serta pusat pembelajaran agama Buddha adalah ....",
        "options": {
          "A": "Kerajaan Sriwijaya di Pulau Sumatra",
          "B": "Kerajaan Singhasari di Jawa Timur",
          "C": "Kerajaan Mataram Kuno di Jawa",
          "D": "Kerajaan Kediri di tepi Brantas"
        },
        "correctKey": "A",
        "explanation": "Kerajaan Sriwijaya adalah kerajaan maritim Buddha terbesar di Sumatra."
      },
      {
        "number": 14,
        "question": "Puncak kejayaan Kerajaan Majapahit terjadi pada masa pemerintahan Raja Hayam Wuruk yang didampingi oleh Mahapatih Gajah Mada dengan ikrar mempersatukan wilayah Nusantara yang dikenal sebagai ....",
        "options": {
          "A": "Sumpah Palapa menyatukan wilayah Nusantara",
          "B": "Prasasti Ciaruteun telapak kaki raja",
          "C": "Candi Borobudur peninggalan Dinasti Syailendra",
          "D": "Kitab Arjunawiwaha karya Mpu Kanwa"
        },
        "correctKey": "A",
        "explanation": "Mahapatih Gajah Mada mengucapkan Sumpah Palapa untuk menyatukan Nusantara."
      },
      {
        "number": 15,
        "question": "Wilayah pesisir Kabupaten Sidoarjo memiliki garis pantai dan lahan tambak yang luas. Aktivitas ekonomi masyarakat pesisir yang paling sesuai dengan bentuk muka bumi pantai tersebut adalah ....",
        "options": {
          "A": "Budidaya tambak bandeng udang garam",
          "B": "Perkebunan teh kopi sayuran dingin",
          "C": "Pertambangan emas dan batu bara",
          "D": "Kehutanan kayu jati dataran tinggi"
        },
        "correctKey": "A",
        "explanation": "Daerah pesisir cocok untuk tambak ikan bandeng, udang, dan pembuatan garam."
      },
      {
        "number": 16,
        "question": "Perdagangan antarpulau dilakukan oleh pelaku ekonomi dari satu pulau ke pulau lain dalam wilayah negara yang sama. Dua faktor utama yang mendorong terjadinya perdagangan antarpulau adalah ....",
        "options": {
          "A": "Perbedaan faktor produksi dan harga",
          "B": "Persamaan iklim dan jenis tanah",
          "C": "Kesamaan budaya dan bahasa daerah",
          "D": "Larangan ekspor dan impor barang"
        },
        "correctKey": "A",
        "explanation": "Perdagangan antarpulau didorong oleh perbedaan faktor produksi dan perbedaan tingkat harga."
      },
      {
        "number": 17,
        "question": "Perubahan jumlah, persebaran, dan komposisi penduduk suatu wilayah dari waktu ke waktu (dinamika kependudukan) dipengaruhi oleh tiga faktor utama, yaitu ....",
        "options": {
          "A": "Kelahiran, kematian, dan perpindahan penduduk",
          "B": "Pendidikan, pekerjaan, dan hobi warga",
          "C": "Iklim, curah hujan, dan tanah",
          "D": "Perdagangan, industri, dan wisata bahari"
        },
        "correctKey": "A",
        "explanation": "Dinamika penduduk dipengaruhi kelahiran (natalitas), kematian (mortalitas), dan migrasi."
      },
      {
        "number": 18,
        "question": "Piramida penduduk Indonesia berbentuk limas dengan bagian dasar yang lebar karena angka kelahiran masih relatif tinggi dibandingkan angka kematian. Bentuk piramida penduduk tersebut dinamakan ....",
        "options": {
          "A": "Piramida ekspansif atau penduduk muda",
          "B": "Piramida stasioner atau penduduk dewasa",
          "C": "Piramida konstruktif atau penduduk tua",
          "D": "Piramida terbalik dengan lansia terbanyak"
        },
        "correctKey": "A",
        "explanation": "Piramida ekspansif berbentuk limas beralas lebar menggambarkan penduduk muda dengan kelahiran tinggi."
      },
      {
        "number": 19,
        "question": "Pak Budi semula bekerja sebagai guru mata pelajaran di SMP Negeri A, kemudian dipindahkan tugasnya menjadi guru mata pelajaran yang sama di SMP Negeri B dengan pangkat dan penghasilan tetap. Bentuk mobilitas sosial yang dialami Pak Budi adalah ....",
        "options": {
          "A": "Mobilitas horizontal pada lapisan sederajat",
          "B": "Mobilitas vertikal naik ke atas",
          "C": "Mobilitas vertikal turun ke bawah",
          "D": "Mobilitas antargenerasi berbeda zaman hidup"
        },
        "correctKey": "A",
        "explanation": "Perpindahan posisi yang sederajat tanpa perubahan status sosial disebut mobilitas horizontal."
      },
      {
        "number": 20,
        "question": "Seorang anak dari keluarga petani sederhana berhasil menempuh pendidikan tinggi hingga menjadi dokter spesialis dan meningkatkan taraf hidup keluarganya. Saluran mobilitas sosial vertikal naik yang ditempuh anak tersebut adalah ....",
        "options": {
          "A": "Lembaga pendidikan formal yang bermutu",
          "B": "Organisasi olahraga tingkat desa setempat",
          "C": "Perpindahan tempat tinggal antar kampung",
          "D": "Warisan harta kekayaan orang tua"
        },
        "correctKey": "A",
        "explanation": "Pendidikan merupakan saluran mobilitas sosial vertikal naik (social elevator)."
      },
      {
        "number": 21,
        "question": "Faktor struktural yang sering menjadi penghambat terjadinya mobilitas sosial vertikal naik di masyarakat karena membatasi akses pendidikan dan kesempatan kerja kelompok tertentu adalah ....",
        "options": {
          "A": "Kemiskinan dan perlakuan diskriminasi sosial",
          "B": "Ketekunan belajar dan kerja keras",
          "C": "Kemajuan teknologi informasi dan komunikasi",
          "D": "Keterbukaan kesempatan berusaha di kota"
        },
        "correctKey": "A",
        "explanation": "Kemiskinan dan diskriminasi menghambat mobilitas sosial vertikal naik."
      },
      {
        "number": 22,
        "question": "Teori yang berpendapat bahwa agama Islam masuk ke Nusantara langsung dari Arab pada abad ke-7 Masehi berdasarkan bukti perkampungan pedagang Arab di pesisir barat Sumatra dikemukakan oleh ....",
        "options": {
          "A": "Buya Hamka melalui Teori Makkah",
          "B": "Snouck Hurgronje melalui Teori Gujarat",
          "C": "Hoesein Djajadiningrat melalui Teori Persia",
          "D": "J.C. van Leur melalui Teori"
        },
        "correctKey": "A",
        "explanation": "Buya Hamka mengemukakan Teori Makkah (Islam masuk abad ke-7 langsung dari Arab)."
      },
      {
        "number": 23,
        "question": "Para ulama dan wali di Pulau Jawa menyebarkan ajaran Islam melalui pertunjukan seni budaya yang digemari masyarakat tanpa menghilangkan tradisi yang ada, seperti pertunjukan wayang kulit yang dipelopori oleh ....",
        "options": {
          "A": "Sunan Kalijaga melalui seni wayang",
          "B": "Sunan Bonang melalui pelayaran laut",
          "C": "Sultan Iskandar Muda di Aceh",
          "D": "Sultan Hasanuddin di Sulawesi Selatan"
        },
        "correctKey": "A",
        "explanation": "Sunan Kalijaga berdakwah menggunakan kesenian wayang kulit yang disukai masyarakat Jawa."
      },
      {
        "number": 24,
        "question": "Kerajaan Islam pertama di Indonesia yang berdiri pada abad ke-13 Masehi di pesisir utara Aceh dengan raja pertamanya Sultan Malik al-Saleh adalah ....",
        "options": {
          "A": "Kerajaan Samudera Pasai di Aceh",
          "B": "Kerajaan Demak di Jawa Tengah",
          "C": "Kerajaan Banten di ujung barat",
          "D": "Kerajaan Ternate di Kepulauan Maluku"
        },
        "correctKey": "A",
        "explanation": "Samudera Pasai di Aceh adalah kerajaan Islam pertama di Indonesia."
      },
      {
        "number": 25,
        "question": "Kerajaan Islam pertama di Pulau Jawa yang didirikan oleh Raden Patah dan menjadi pusat penyebaran agama Islam oleh para Wali Songo adalah ....",
        "options": {
          "A": "Kerajaan Demak di pesisir utara",
          "B": "Kerajaan Mataram Islam di Kotagede",
          "C": "Kerajaan Gowa-Tallo di Makassar",
          "D": "Kerajaan Pajang di pedalaman Jawa"
        },
        "correctKey": "A",
        "explanation": "Kerajaan Demak adalah kerajaan Islam pertama di Pulau Jawa."
      },
      {
        "number": 26,
        "question": "Sultan Hasanuddin dari Kerajaan Gowa-Tallo di Makassar mendapat julukan \"Ayam Jantan dari Timur\" dari penjajah Belanda karena ....",
        "options": {
          "A": "Keberaniannya gigih melawan monopoli VOC",
          "B": "Keahliannya beternak unggas di istana",
          "C": "Kesediaannya menyerahkan pelabuhan kepada Belanda",
          "D": "Keberhasilannya membangun candi batu besar"
        },
        "correctKey": "A",
        "explanation": "Sultan Hasanuddin dijuluki Ayam Jantan dari Timur karena kegigihannya melawan monopoli VOC."
      },
      {
        "number": 27,
        "question": "Bentuk atap masjid kuno seperti Masjid Agung Demak yang memiliki atap tumpang bersusun tiga serta menara Masjid Kudus yang menyerupai bangunan candi merupakan contoh nyata dari ....",
        "options": {
          "A": "Akulturasi budaya Islam dan lokal",
          "B": "Penolakan total terhadap budaya setempat",
          "C": "Pergantian seluruh tradisi menjadi Arab",
          "D": "Peperangan antar kerajaan di Jawa"
        },
        "correctKey": "A",
        "explanation": "Atap tumpang dan Menara Kudus merupakan wujud akulturasi budaya Islam dengan tradisi lokal/Hindu-Buddha."
      },
      {
        "number": 28,
        "question": "Lembaga sosial yang berfungsi membuat peraturan perundang-undangan tentang perlindungan lingkungan hidup serta menegakkan sanksi hukum bagi perusak hutan adalah ....",
        "options": {
          "A": "Lembaga politik dan hukum negara",
          "B": "Lembaga keluarga di lingkungan rumah",
          "C": "Lembaga agama di tempat ibadah",
          "D": "Lembaga ekonomi di pasar tradisional"
        },
        "correctKey": "A",
        "explanation": "Lembaga politik bertugas merumuskan undang-undang dan menjaga ketertiban hukum."
      },
      {
        "number": 29,
        "question": "Manfaat utama perdagangan antarpulau bagi konsumen di daerah yang tidak menghasilkan komoditas tertentu adalah ....",
        "options": {
          "A": "Menyediakan alternatif alat pemuas kebutuhan",
          "B": "Mengurangi jenis barang di pasar",
          "C": "Menaikkan harga barang setinggi mungkin",
          "D": "Menghambat distribusi hasil bumi daerah"
        },
        "correctKey": "A",
        "explanation": "Perdagangan antarpulau menyediakan beragam pilihan barang pemuas kebutuhan konsumen."
      },
      {
        "number": 30,
        "question": "Dalam masyarakat Indonesia yang majemuk dengan beragam suku, agama, dan budaya, sikap yang paling tepat untuk menjaga persatuan bangsa dan mencegah konflik sosial adalah ....",
        "options": {
          "A": "Mengembangkan toleransi dan empati sesama",
          "B": "Menganggap budaya sendiri paling unggul",
          "C": "Membatasi pergaulan hanya sesama suku",
          "D": "Memaksakan kebiasaan daerah kepada orang"
        },
        "correctKey": "A",
        "explanation": "Sikap toleransi, empati, dan Bhinneka Tunggal Ika menjadi modal pemersatu masyarakat majemuk."
      }
    ]
  },
  {
    "id": "pai",
    "name": "Pendidikan Agama Islam (PAI)",
    "shortName": "PAI",
    "lang": "id-ID",
    "blockColor": "gold",
    "rawTitle": "PENDIDIKAN AGAMA ISLAM & BUDI PEKERTI / PAI",
    "questions": [
      {
        "number": 1,
        "question": "Dalam Q.S. ar-Rum ayat 41 ditegaskan bahwa telah tampak kerusakan di darat dan di laut yang disebabkan oleh ulah tangan manusia sendiri, agar mereka merasakan sebagian akibat perbuatannya dan kembali ke jalan yang benar. Kandungan utama ayat tersebut adalah ....",
        "options": {
          "A": "Larangan merusak keseimbangan alam semesta",
          "B": "Perintah melaksanakan salat gerhana matahari",
          "C": "Ketentuan pembagian suhuf para nabi",
          "D": "Tata cara pengurusan jenazah muslim"
        },
        "correctKey": "A",
        "explanation": "Q.S. ar-Rum: 41 mengingatkan bahaya kerusakan di darat dan laut akibat ulah manusia."
      },
      {
        "number": 2,
        "question": "Allah Swt. menurunkan hujan dari langit untuk menumbuhkan buah-buahan sebagai rezeki serta menundukkan bahtera di lautan dan sungai-sungai agar bermanfaat bagi kehidupan manusia. Pernyataan tersebut dijelaskan di dalam ....",
        "options": {
          "A": "Surah Ibrahim ayat tiga puluh dua",
          "B": "Surah ar-Rum ayat empat puluh satu",
          "C": "Surah al-Hijr ayat sembilan belas",
          "D": "Surah al-Kafirun ayat enam terakhir"
        },
        "correctKey": "A",
        "explanation": "Q.S. Ibrahim: 32 menjelaskan hujan, sungai, dan kapal ditundukkan Allah bagi manusia."
      },
      {
        "number": 3,
        "question": "Ketika menaiki kendaraan bermotor maupun hewan tunggangan, umat Islam dianjurkan membaca doa \"Subhanalladzi sakhkhara lana hadza wa ma kunna lahu muqrinin\" sebagaimana tercantum dalam ....",
        "options": {
          "A": "Surah az-Zukhruf ayat tiga belas",
          "B": "Surah an-Nisa ayat lima puluh",
          "C": "Surah at-Taubah ayat seratus sembilan",
          "D": "Surah al-Fatihah ayat tujuh terakhir"
        },
        "correctKey": "A",
        "explanation": "Doa naik kendaraan terdapat dalam Q.S. az-Zukhruf: 13."
      },
      {
        "number": 4,
        "question": "Rasulullah saw. bersabda dalam hadis riwayat Bukhari bahwa setiap muslim yang menanam pohon atau tanaman lalu hasilnya dimakan oleh burung, manusia, atau binatang ternak, maka perbuatan tersebut bernilai ....",
        "options": {
          "A": "Sedekah jariyah bagi penanam pohon",
          "B": "Kewajiban zakat fitrah setiap tahun",
          "C": "Rukun pelaksanaan salat istiska hujan",
          "D": "Syarat sah membaca mushaf Al-Qur'an"
        },
        "correctKey": "A",
        "explanation": "Menanam pohon yang buahnya dimakan makhluk hidup bernilai sedekah (H.R. Bukhari)."
      },
      {
        "number": 5,
        "question": "Dalam ilmu tajwid, hukum bacaan huruf Ra (ر) dibaca tafkhim (tebal) apabila berharakat fathah atau dhammah, serta dibaca tarqiq (tipis) apabila ....",
        "options": {
          "A": "Berharakat kasrah atau didahului ya",
          "B": "Berharakat fathah bertemu huruf isti'la",
          "C": "Berharakat dhammah di awal kalimat",
          "D": "Sukun setelah huruf berharakat fathah"
        },
        "correctKey": "A",
        "explanation": "Huruf Ra dibaca tarqiq (tipis) jika berharakat kasrah atau waqaf didahului ya sukun."
      },
      {
        "number": 6,
        "question": "Lafaz \"بِسْمِ اللّٰهِ\" dan \"فِي دِينِ اللّٰهِ\" mengandung hukum bacaan Lam Jalalah yang harus dibaca tarqiq (tipis) karena lafaz Allah didahului oleh huruf berharakat ....",
        "options": {
          "A": "Kasrah sebelum lafaz Jalalah Allah",
          "B": "Fathah sebelum lafaz Jalalah Allah",
          "C": "Dhammah sebelum lafaz Jalalah Allah",
          "D": "Sukun sebelum lafaz Jalalah Allah"
        },
        "correctKey": "A",
        "explanation": "Lam Jalalah didahului harakat kasrah (\"bismi\", \"dini\") dibaca tarqiq (tipis)."
      },
      {
        "number": 7,
        "question": "Pada bacaan \"قُلْ هُوَ اللّٰهُ أَحَدٌ\" dan \"عَبْدُ اللّٰهِ\", huruf Lam pada lafaz Jalalah wajib dibaca tafkhim (tebal) karena didahului oleh harakat ....",
        "options": {
          "A": "Fathah dan dhammah secara berurutan",
          "B": "Kasrah dan sukun secara berurutan",
          "C": "Tanwin kasrah dan tanwin fathah",
          "D": "Kasrah asli dan ya sukun"
        },
        "correctKey": "A",
        "explanation": "Lam Jalalah didahului harakat fathah (\"huwa\") atau dhammah (\"abdu\") dibaca tafkhim (tebal)."
      },
      {
        "number": 8,
        "question": "Meyakini dengan sepenuh hati bahwa Allah Swt. telah menurunkan kitab-kitab suci kepada para nabi dan rasul-Nya sebagai pedoman hidup manusia merupakan rukun iman yang ke ....",
        "options": {
          "A": "Tiga dalam urutan rukun iman",
          "B": "Dua dalam urutan rukun iman",
          "C": "Empat dalam urutan rukun iman",
          "D": "Lima dalam urutan rukun iman"
        },
        "correctKey": "A",
        "explanation": "Iman kepada kitab-kitab Allah adalah rukun iman ke-3."
      },
      {
        "number": 9,
        "question": "Pasangan nama kitab suci, nabi penerimanya, serta bahasa asli kitab tersebut berikut ini yang paling tepat adalah ....",
        "options": {
          "A": "Taurat, Nabi Musa, bahasa Ibrani",
          "B": "Zabur, Nabi Isa, bahasa Suryani",
          "C": "Injil, Nabi Daud, bahasa Qibti",
          "D": "Al-Qur'an, Nabi Musa, bahasa Arab"
        },
        "correctKey": "A",
        "explanation": "Taurat diturunkan kepada Nabi Musa a.s. dalam bahasa Ibrani."
      },
      {
        "number": 10,
        "question": "Wahyu Allah Swt. yang diturunkan kepada para nabi masih berupa lembaran-lembaran terpisah dan belum dibukukan menjadi satu mushaf utuh disebut suhuf. Total seluruh suhuf yang diturunkan berjumlah seratus suhuf dengan rincian ....",
        "options": {
          "A": "Syits 50, Idris 30, Ibrahim 10, Musa 10",
          "B": "Syits 30, Idris 50, Ibrahim 10, Musa 10",
          "C": "Syits 40, Idris 30, Ibrahim 20, Musa 10",
          "D": "Syits 50, Idris 20, Ibrahim 20, Musa 10"
        },
        "correctKey": "A",
        "explanation": "Total 100 suhuf: Syits (50), Idris (30), Ibrahim (10), dan Musa (10)."
      },
      {
        "number": 11,
        "question": "Salah satu keistimewaan utama kitab suci Al-Qur'an dibandingkan kitab-kitab suci terdahulu adalah berlaku universal untuk seluruh alam semesta serta dijamin kemurniannya langsung oleh Allah Swt. sebagaimana ditegaskan dalam ....",
        "options": {
          "A": "Surah al-Hijr ayat sembilan mulia",
          "B": "Surah ar-Rum ayat empat puluh",
          "C": "Surah az-Zukhruf ayat tiga belas",
          "D": "Surah al-Kautsar ayat satu tiga"
        },
        "correctKey": "A",
        "explanation": "Q.S. al-Hijr: 9 menegaskan jaminan Allah menjaga kemurnian Al-Qur'an."
      },
      {
        "number": 12,
        "question": "Sikap seorang muslim terhadap kitab-kitab suci terdahulu seperti Taurat, Zabur, dan Injil yang asli sebelum mengalami perubahan adalah ....",
        "options": {
          "A": "Meyakini keberadaannya tanpa mengamalkan syariatnya",
          "B": "Mengingkari bahwa kitab pernah diturunkan",
          "C": "Mengamalkan seluruh hukum di dalamnya",
          "D": "Menyamakan kedudukannya dengan buku cerita"
        },
        "correctKey": "A",
        "explanation": "Umat Islam wajib meyakini keberadaan kitab terdahulu (ijmali), namun syariat yang diamalkan hanya Al-Qur'an."
      },
      {
        "number": 13,
        "question": "Dalam berinteraksi dengan teman maupun tetangga yang berbeda agama di lingkungan sekolah atau masyarakat, Islam mengajarkan sikap tasamuh (toleransi) yang batasan utamanya adalah ....",
        "options": {
          "A": "Bekerja sama sosial tanpa campur akidah",
          "B": "Mengikuti seluruh tata cara ibadahnya",
          "C": "Memaksakan keyakinan kepada pemeluk lain",
          "D": "Memutus hubungan silaturahmi sesama tetangga"
        },
        "correctKey": "A",
        "explanation": "Toleransi (tasamuh) dilakukan dalam kerja sama sosial tanpa mencampuradukkan akidah dan ibadah."
      },
      {
        "number": 14,
        "question": "Sifat amanah berarti dapat dipercaya dan menyampaikan hak kepada pemiliknya. Contoh penerapan amanah kepada diri sendiri sebagai seorang pelajar SMP adalah ....",
        "options": {
          "A": "Menjaga kesehatan dan disiplin belajar",
          "B": "Menjaga rahasia sahabat karib sekolah",
          "C": "Melaksanakan salat lima waktu tepat",
          "D": "Mengembalikan buku pinjaman perpustakaan kota"
        },
        "correctKey": "A",
        "explanation": "Menjaga kesehatan dan rajin belajar adalah bentuk amanah kepada diri sendiri."
      },
      {
        "number": 15,
        "question": "Menjalankan perintah Allah Swt. seperti salat wajib, puasa Ramadan, dan menjauhi larangan-Nya merupakan wujud pelaksanaan dari ....",
        "options": {
          "A": "Amanah kepada Allah Sang Pencipta",
          "B": "Amanah kepada sesama teman sebaya",
          "C": "Amanah kepada pengurus kelas sekolah",
          "D": "Amanah kepada lingkungan alam sekitar"
        },
        "correctKey": "A",
        "explanation": "Menaati perintah dan menjauhi larangan Allah adalah amanah kepada Allah Swt."
      },
      {
        "number": 16,
        "question": "Kesesuaian antara niat di dalam hati, ucapan lisan, dan tindakan nyata dalam kehidupan sehari-hari disebut sifat jujur (as-sidqu). Lawan kata dari sifat jujur dalam akhlak Islam adalah ....",
        "options": {
          "A": "Kidzib yang berarti sifat dusta",
          "B": "Khianat yang berarti ingkar janji",
          "C": "Takabur yang berarti sombong diri",
          "D": "Hasad yang berarti iri dengki"
        },
        "correctKey": "A",
        "explanation": "Lawan dari jujur (as-sidqu) adalah kidzib (dusta/bohong)."
      },
      {
        "number": 17,
        "question": "Saat mengerjakan ujian akhir semester di kelas, Rina memilih mengerjakan soal dengan kemampuannya sendiri meskipun pengawas sedang keluar sebentar dan tidak menyontek catatan. Sikap Rina mencerminkan ....",
        "options": {
          "A": "Jujur dalam perbuatan nyata sehari-hari",
          "B": "Jujur dalam niat hati semata",
          "C": "Jujur dalam menyampaikan berita lisan",
          "D": "Jujur dalam berjanji kepada teman"
        },
        "correctKey": "A",
        "explanation": "Tidak menyontek saat ujian adalah wujud jujur dalam perbuatan."
      },
      {
        "number": 18,
        "question": "Salah satu hikmah utama yang diperoleh seseorang apabila membiasakan perilaku jujur dan amanah dalam kehidupan sehari-hari adalah ....",
        "options": {
          "A": "Dipercaya orang lain dan hidup tenang",
          "B": "Dijauhi teman karena terlalu kaku",
          "C": "Kehilangan kesempatan meraih prestasi baik",
          "D": "Mendapat pujian berlebihan tanpa amal"
        },
        "correctKey": "A",
        "explanation": "Hikmah jujur dan amanah antara lain dipercaya orang lain dan hidup tenang."
      },
      {
        "number": 19,
        "question": "Salat sunah muakkad dua rakaat yang dilaksanakan ketika terjadi peristiwa gerhana matahari disebut Salat Kusuf, sedangkan yang dilaksanakan saat gerhana bulan disebut ....",
        "options": {
          "A": "Salat Khusuf dengan bacaan nyaring",
          "B": "Salat Istiska untuk memohon hujan",
          "C": "Salat Jenazah empat kali takbir",
          "D": "Salat Tahajud pada sepertiga malam"
        },
        "correctKey": "A",
        "explanation": "Salat gerhana bulan disebut Salat Khusuf dan bacaannya dinyaringkan (jahr)."
      },
      {
        "number": 20,
        "question": "Keistimewaan tata cara pelaksanaan salat gerhana (kusuf maupun khusuf) dibandingkan salat sunah dua rakaat pada umumnya terletak pada jumlah gerakan rukunnya, yaitu ....",
        "options": {
          "A": "Dua rakaat, empat rukuk, empat sujud",
          "B": "Dua rakaat, dua rukuk, empat sujud",
          "C": "Empat rakaat, empat rukuk, delapan sujud",
          "D": "Dua rakaat, empat rukuk, dua sujud"
        },
        "correctKey": "A",
        "explanation": "Salat gerhana dilakukan 2 rakaat dengan 4 kali rukuk dan 4 kali sujud."
      },
      {
        "number": 21,
        "question": "Pada pelaksanaan salat gerhana matahari maupun bulan, penyampaian dua khotbah oleh khatib yang berisi ajakan istigfar, sedekah, dan takwa dilakukan pada waktu ....",
        "options": {
          "A": "Setelah salam salat gerhana selesai",
          "B": "Sebelum takbiratul ihram dimulai imam",
          "C": "Di antara rakaat pertama kedua",
          "D": "Bersamaan saat rukuk kedua berlangsung"
        },
        "correctKey": "A",
        "explanation": "Khotbah salat gerhana dilaksanakan setelah salam selesai."
      },
      {
        "number": 22,
        "question": "Ketika terjadi musim kemarau panjang yang mengakibatkan kekeringan, umat Islam disunahkan melaksanakan salat memohon turunnya hujan di tanah lapang yang disebut ....",
        "options": {
          "A": "Salat Istiska secara berjamaah lapangan",
          "B": "Salat Khusuf saat gerhana bulan",
          "C": "Salat Rawatib mengiringi salat fardu",
          "D": "Salat Duha pada waktu pagi"
        },
        "correctKey": "A",
        "explanation": "Salat sunah meminta hujan disebut Salat Istiska."
      },
      {
        "number": 23,
        "question": "Sebelum melaksanakan salat Istiska di tanah lapang, umat Islam dianjurkan melakukan beberapa persiapan spiritual agar doa segera dikabulkan Allah Swt., di antaranya adalah ....",
        "options": {
          "A": "Puasa empat hari dan memperbanyak istigfar",
          "B": "Memakai pakaian mewah dan perhiasan",
          "C": "Mengadakan pesta makan besar bersama",
          "D": "Berdiam diri tanpa memohon ampunan"
        },
        "correctKey": "A",
        "explanation": "Sebelum salat Istiska dianjurkan berpuasa 4 hari dan memperbanyak istigfar."
      },
      {
        "number": 24,
        "question": "Pada khotbah salat Istiska, khatib memperbanyak membaca kalimat istigfar di awal khotbah pertama dan kedua, kemudian berdoa menghadap kiblat sambil melakukan gerakan khas berupa ....",
        "options": {
          "A": "Membalikkan selendang atau sorban luar",
          "B": "Mengangkat kedua kaki ke atas",
          "C": "Menutup wajah dengan kain putih",
          "D": "Berjalan mengelilingi lapangan tiga kali"
        },
        "correctKey": "A",
        "explanation": "Khatib membalikkan selendang/sorban sebagai simbol harapan perubahan cuaca dari kemarau ke hujan."
      },
      {
        "number": 25,
        "question": "Hukum melaksanakan salat jenazah bagi umat Islam di suatu wilayah ketika ada seorang muslim yang meninggal dunia adalah ....",
        "options": {
          "A": "Fardu kifayah bagi masyarakat setempat",
          "B": "Fardu ain bagi setiap individu",
          "C": "Sunah muakkad yang sangat dianjurkan",
          "D": "Mubah boleh dikerjakan atau ditinggal"
        },
        "correctKey": "A",
        "explanation": "Hukum salat jenazah adalah fardu kifayah."
      },
      {
        "number": 26,
        "question": "Dalam salat jenazah berjamaah, posisi berdiri imam diatur sesuai jenis kelamin jenazah yang disalatkan. Apabila jenazah berjenis kelamin laki-laki, posisi imam berdiri sejajar dengan bagian ....",
        "options": {
          "A": "Kepala jenazah yang berada kanan",
          "B": "Perut atau pinggang jenazah tersebut",
          "C": "Ujung kedua kaki jenazah terbaring",
          "D": "Lutut bagian bawah jenazah tersebut"
        },
        "correctKey": "A",
        "explanation": "Untuk jenazah laki-laki, imam berdiri sejajar kepala jenazah; untuk perempuan sejajar perut/pinggang."
      },
      {
        "number": 27,
        "question": "Ciri khas utama tata cara pelaksanaan salat jenazah yang membedakannya dari seluruh salat fardu maupun salat sunah lainnya adalah ....",
        "options": {
          "A": "Empat takbir berdiri tanpa rukuk sujud",
          "B": "Dua rakaat dengan empat kali rukuk",
          "C": "Empat rakaat dengan dua tasyahud akhir",
          "D": "Dua takbir disertai sujud tilawah panjang"
        },
        "correctKey": "A",
        "explanation": "Salat jenazah dilakukan berdiri dengan 4 takbir tanpa rukuk dan tanpa sujud."
      },
      {
        "number": 28,
        "question": "Urutan bacaan yang wajib dibaca oleh makmum maupun imam dalam salat jenazah setelah takbir pertama, takbir kedua, takbir ketiga, dan takbir keempat secara berurutan adalah ....",
        "options": {
          "A": "Al-Fatihah, salawat, doa jenazah, penutup",
          "B": "Salawat, Al-Fatihah, doa jenazah, salam",
          "C": "Doa jenazah, Al-Fatihah, salawat, salam",
          "D": "Al-Fatihah, doa penutup, salawat, doa"
        },
        "correctKey": "A",
        "explanation": "Urutan takbir jenazah: (1) Al-Fatihah, (2) Salawat Nabi, (3) Doa jenazah, (4) Doa penutup lalu salam."
      },
      {
        "number": 29,
        "question": "Doa khusus bagi jenazah \"Allahummagfirlahu warhamhu wa 'afihi wa'fu 'anhu\" dibaca pada rangkaian salat jenazah tepat setelah melakukan ....",
        "options": {
          "A": "Takbir ketiga sebelum takbir keempat",
          "B": "Takbir pertama sebelum membaca Fatihah",
          "C": "Takbir kedua sebelum membaca salawat",
          "D": "Salam pertama menoleh ke kanan"
        },
        "correctKey": "A",
        "explanation": "Doa khusus jenazah dibaca setelah takbir ketiga."
      },
      {
        "number": 30,
        "question": "Dalil Al-Qur'an yang memerintahkan umat Islam agar senantiasa bertakwa kepada Allah dan bersama orang-orang yang jujur adalah ....",
        "options": {
          "A": "Surah at-Taubah ayat seratus sembilan",
          "B": "Surah ar-Rum ayat empat puluh",
          "C": "Surah al-Fil ayat satu lima",
          "D": "Surah al-Ikhlas ayat satu empat"
        },
        "correctKey": "A",
        "explanation": "Q.S. at-Taubah: 119 memerintahkan orang beriman untuk selalu bersama orang-orang yang jujur (shadiqin)."
      }
    ]
  },
  {
    "id": "pjok",
    "name": "PJOK",
    "shortName": "PJOK",
    "lang": "id-ID",
    "blockColor": "redstone",
    "rawTitle": "PENDIDIKAN JASMANI, OLAHRAGA, DAN KESEHATAN / PJOK",
    "questions": [
      {
        "number": 1,
        "question": "Permainan olahraga beregu yang bertujuan memasuki daerah pertahanan lawan untuk mencetak angka sekaligus mencegah lawan mencetak poin di daerah sendiri seperti bola basket dan sepak bola dikelompokkan sebagai ....",
        "options": {
          "A": "Permainan invasi atau invasion games",
          "B": "Permainan net atau net games",
          "C": "Permainan lapangan atau striking games",
          "D": "Olahraga atletik nomor lompat jauh"
        },
        "correctKey": "A",
        "explanation": "Bola basket dan sepak bola termasuk permainan invasi (invasion games)."
      },
      {
        "number": 2,
        "question": "Dalam pertandingan bola basket resmi berstandar FIBA, jumlah pemain inti dari setiap regu yang berada di dalam lapangan permainan adalah ....",
        "options": {
          "A": "Lima pemain utama tiap regu",
          "B": "Enam pemain utama tiap regu",
          "C": "Sebelas pemain utama tiap regu",
          "D": "Tujuh pemain utama tiap regu"
        },
        "correctKey": "A",
        "explanation": "Setiap regu bola basket menurunkan 5 pemain inti di lapangan."
      },
      {
        "number": 3,
        "question": "Seorang pemain bola basket berhasil melakukan tembakan masuk ke dalam keranjang lawan dari luar garis busur berjarak 6,75 meter. Perolehan angka yang diberikan wasit untuk tembakan tersebut adalah ....",
        "options": {
          "A": "Tiga poin untuk regu penyerang",
          "B": "Dua poin untuk regu penyerang",
          "C": "Satu poin untuk regu penyerang",
          "D": "Empat poin untuk regu penyerang"
        },
        "correctKey": "A",
        "explanation": "Tembakan dari luar garis busur 6,75 m bernilai 3 poin."
      },
      {
        "number": 4,
        "question": "Saat bertanding bola basket, Riko menghadapi penjagaan ketat dari pemain lawan bertubuh tinggi di depannya. Teknik operan yang paling efektif dilakukan Riko dengan cara memantulkan bola ke lantai pada jarak dua pertiga menuju rekan setimnya adalah ....",
        "options": {
          "A": "Bounce pass atau operan pantul",
          "B": "Chest pass atau operan dada",
          "C": "Overhead pass atau operan atas",
          "D": "Lay-up shoot atau tembakan melayang"
        },
        "correctKey": "A",
        "explanation": "Bounce pass dilakukan dengan memantulkan bola ke lantai untuk melewati penjagaan lawan tinggi."
      },
      {
        "number": 5,
        "question": "Teknik mengoper bola basket dengan cara memegang bola menggunakan kedua tangan di depan dada lalu mendorongnya lurus ke depan sehingga laju bola cepat dan akurat untuk jarak pendek adalah ....",
        "options": {
          "A": "Chest pass dari depan dada",
          "B": "Bounce pass memantul ke lantai",
          "C": "Overhead pass dari atas kepala",
          "D": "Jump shoot sambil melompat tinggi"
        },
        "correctKey": "A",
        "explanation": "Chest pass adalah operan setinggi dada untuk jarak pendek dan cepat."
      },
      {
        "number": 6,
        "question": "Ketika melakukan teknik menggiring bola (dribbling) dalam permainan bola basket agar bola tidak mudah direbut lawan dan arah serangan terlihat jelas, gerakan tangan dan pandangan mata yang benar adalah ....",
        "options": {
          "A": "Mendorong dengan jari, pandangan depan",
          "B": "Memukul telapak tangan, pandangan bawah",
          "C": "Memegang dua tangan sambil berlari",
          "D": "Menendang bola pelan menyusuri garis"
        },
        "correctKey": "A",
        "explanation": "Dribbling dilakukan dengan mendorong bola memakai ujung jari dan pandangan ke depan."
      },
      {
        "number": 7,
        "question": "Dalam permainan bola basket, gerakan memotong atau menghalangi jalur operan dan pergerakan pemain lawan untuk merebut penguasaan bola disebut ....",
        "options": {
          "A": "Intercepting memotong jalur operan lawan",
          "B": "Travelling melangkah tanpa menggiring bola",
          "C": "Dribbling memantulkan bola ke lantai",
          "D": "Shooting menembak bola ke ring"
        },
        "correctKey": "A",
        "explanation": "Intercepting adalah memotong jalur operan atau menghalangi pergerakan lawan."
      },
      {
        "number": 8,
        "question": "Permainan bola voli, bulu tangkis, dan tenis meja dikelompokkan ke dalam jenis permainan net karena memiliki ciri utama berupa ....",
        "options": {
          "A": "Jaring pembatas tengah tanpa kontak",
          "B": "Kontak fisik langsung merebut bola",
          "C": "Satu keranjang tinggi di ujung",
          "D": "Bak pasir sebagai tempat mendarat"
        },
        "correctKey": "A",
        "explanation": "Permainan net menggunakan jaring pembatas tanpa kontak fisik langsung antar pemain."
      },
      {
        "number": 9,
        "question": "Dalam pertandingan bola voli berstandar internasional FIVB, tinggi net resmi untuk kategori putra dan putri secara berurutan adalah ....",
        "options": {
          "A": "2,43 meter dan 2,24 meter",
          "B": "2,24 meter dan 2,43 meter",
          "C": "3,05 meter dan 2,50 meter",
          "D": "2,00 meter dan 1,85 meter"
        },
        "correctKey": "A",
        "explanation": "Tinggi net bola voli putra = 2,43 m dan putri = 2,24 m."
      },
      {
        "number": 10,
        "question": "Seorang pemain bola voli menerima serangan smash keras dari lawan dengan merapatkan kedua lengan lurus di depan badan dan lutut ditekuk rendah. Perkenaan bola yang benar saat melakukan passing bawah adalah pada bagian ....",
        "options": {
          "A": "Lengan bawah di atas pergelangan",
          "B": "Telapak tangan terbuka menghadap atas",
          "C": "Ujung jari-jari di depan dahi",
          "D": "Kepalan tangan terkunci rapat sekali"
        },
        "correctKey": "A",
        "explanation": "Perkenaan passing bawah tepat pada lengan bagian bawah (antara pergelangan tangan dan siku)."
      },
      {
        "number": 11,
        "question": "Pemain bola voli yang bertugas khusus mengatur serangan dengan memberikan umpan bola tinggi dan akurat kepada smasher menggunakan teknik passing atas disebut ....",
        "options": {
          "A": "Tosser atau pengumpan utama tim",
          "B": "Libero pemain bertahan seragam beda",
          "C": "Server pemukul bola pertama lapangan",
          "D": "Blocker penghadang serangan di depan"
        },
        "correctKey": "A",
        "explanation": "Tosser (set-upper) bertugas mengumpan bola kepada smasher."
      },
      {
        "number": 12,
        "question": "Saat melakukan teknik passing atas dalam permainan bola voli, posisi jari-jari tangan dan perkenaan bola yang tepat adalah ....",
        "options": {
          "A": "Jari terbuka mangkuk di dahi",
          "B": "Kedua lengan lurus rapat bawah",
          "C": "Telapak tangan mengepal memukul keras",
          "D": "Punggung tangan diayun dari samping"
        },
        "correctKey": "A",
        "explanation": "Passing atas dilakukan di depan atas dahi dengan jari terbuka membentuk mangkuk."
      },
      {
        "number": 13,
        "question": "Pukulan pembuka permainan dalam bola voli yang dilakukan dari belakang garis akhir dengan melambungkan bola tinggi di atas depan kepala lalu memukulnya menggunakan telapak tangan terbuka adalah ....",
        "options": {
          "A": "Servis atas dari atas kepala",
          "B": "Servis bawah dengan tangan mengepal",
          "C": "Passing bawah menerima bola rendah",
          "D": "Passing atas mengumpan bola tinggi"
        },
        "correctKey": "A",
        "explanation": "Servis atas dilakukan dengan memukul bola di atas kepala menggunakan telapak tangan terbuka."
      },
      {
        "number": 14,
        "question": "Cabang olahraga atletik dijuluki sebagai \"Mother of Sports\" (ibu dari segala cabang olahraga) karena gerakan dasarnya mencerminkan aktivitas alami manusia sehari-hari, yaitu ....",
        "options": {
          "A": "Jalan, lari, lompat, dan lempar",
          "B": "Renang, selam, dayung, dan layar",
          "C": "Tendang, tangkis, pukul, dan elak",
          "D": "Giring, oper, tembak, dan tangkap"
        },
        "correctKey": "A",
        "explanation": "Atletik mencakup gerakan dasar jalan, lari, lompat, dan lempar."
      },
      {
        "number": 15,
        "question": "Induk organisasi cabang olahraga atletik tingkat nasional di Indonesia yang bertugas membina atlet dan menyelenggarakan kejuaraan atletik adalah ....",
        "options": {
          "A": "PASI sebagai induk atletik Indonesia",
          "B": "PERBASI sebagai induk bola basket",
          "C": "PBVSI sebagai induk bola voli",
          "D": "IPSI sebagai induk pencak silat"
        },
        "correctKey": "A",
        "explanation": "Induk organisasi atletik di Indonesia adalah PASI."
      },
      {
        "number": 16,
        "question": "Dalam perlombaan lompat jauh, terdapat empat tahapan gerak yang harus dilakukan secara berurutan dan berkesinambungan mulai dari awal hingga akhir, yaitu ....",
        "options": {
          "A": "Awalan, tolakan, melayang, dan mendarat",
          "B": "Tolakan, awalan, mendarat, dan melayang",
          "C": "Melayang, awalan, tolakan, dan mendarat",
          "D": "Mendarat, melayang, tolakan, dan awalan"
        },
        "correctKey": "A",
        "explanation": "Empat tahap lompat jauh: Awalan -> Tolakan -> Melayang -> Mendarat."
      },
      {
        "number": 17,
        "question": "Saat melakukan tahapan tolakan (take-off) tepat di atas papan tumpuan lompat jauh, kaki yang digunakan untuk menolak dan ketentuan batas papan yang benar adalah ....",
        "options": {
          "A": "Satu kaki terkuat tanpa melewati",
          "B": "Dua kaki bersamaan melompat jauh",
          "C": "Satu kaki melewati garis plastisin",
          "D": "Dua kaki bergantian di pasir"
        },
        "correctKey": "A",
        "explanation": "Tolakan menggunakan satu kaki terkuat tanpa melewati garis batas papan tumpuan."
      },
      {
        "number": 18,
        "question": "Setelah menolak dari papan tumpuan lompat jauh, seorang pelompat menekuk kedua lututnya ke depan dada seperti posisi orang berjongkok di udara dengan kedua lengan diayun ke depan. Gaya melayang tersebut dinamakan ....",
        "options": {
          "A": "Gaya jongkok atau tuck style",
          "B": "Gaya menggantung atau hang style",
          "C": "Gaya berjalan di atas udara",
          "D": "Gaya menyamping membelakangi bak pasir"
        },
        "correctKey": "A",
        "explanation": "Gaya jongkok (tuck style) menekuk kedua lutut ke depan dada saat melayang."
      },
      {
        "number": 19,
        "question": "Pada gaya menggantung (hang style) dalam lompat jauh, sikap tubuh pelompat saat berada pada fase melayang di udara adalah ....",
        "options": {
          "A": "Badan melenting lengan di atas",
          "B": "Kedua lutut ditekuk rapat dada",
          "C": "Kaki melangkah bergantian seperti berlari",
          "D": "Badan membungkuk menyentuh ujung kaki"
        },
        "correctKey": "A",
        "explanation": "Gaya menggantung (hang style) melentingkan badan ke belakang dengan lengan lurus ke atas."
      },
      {
        "number": 20,
        "question": "Ketika mendarat di bak pasir pada lompat jauh, pelompat harus menjatuhkan tubuh dan kedua lengan condong ke depan, bukan jatuh terduduk ke belakang, karena jarak lompatan diukur dari ....",
        "options": {
          "A": "Bekas tubuh terdekat papan tolakan",
          "B": "Bekas tubuh terjauh papan tolakan",
          "C": "Titik tengah bak pasir pendaratan",
          "D": "Ujung jari tangan di atas"
        },
        "correctKey": "A",
        "explanation": "Jarak lompat jauh diukur dari bekas anggota tubuh yang paling dekat dengan papan tolakan."
      },
      {
        "number": 21,
        "question": "Seni beladiri tradisional asli budaya rumpun Melayu Nusantara yang memadukan pembelaan diri, olah tubuh, dan pembentukan karakter luhur adalah pencak silat. Induk organisasi pencak silat nasional dan internasional secara berurutan adalah ....",
        "options": {
          "A": "IPSI di Indonesia dan PERSILAT",
          "B": "PASI di Indonesia dan FIFA",
          "C": "PBVSI di Indonesia dan FIVB",
          "D": "PERBASI di Indonesia dan FIBA"
        },
        "correctKey": "A",
        "explanation": "Induk pencak silat Indonesia = IPSI; internasional = PERSILAT."
      },
      {
        "number": 22,
        "question": "Pencak silat memiliki empat aspek utama yang saling berkaitan dalam pembinaan pesilat, yaitu aspek mental spiritual, aspek seni budaya, aspek beladiri, dan aspek ....",
        "options": {
          "A": "Olahraga untuk prestasi dan kebugaran",
          "B": "Perdagangan untuk mencari keuntungan ekonomi",
          "C": "Pertanian untuk mengolah lahan sawah",
          "D": "Pertambangan untuk menggali hasil bumi"
        },
        "correctKey": "A",
        "explanation": "Empat aspek pencak silat: mental spiritual, seni budaya, beladiri, dan olahraga."
      },
      {
        "number": 23,
        "question": "Sikap menapakkan kedua kaki dengan posisi tertentu untuk memperkukuh tumpuan tubuh agar tidak mudah dijatuhkan saat menyerang maupun bertahan dalam pencak silat disebut ....",
        "options": {
          "A": "Kuda-kuda sebagai dasar tumpuan kaki",
          "B": "Pola langkah berpindah tempat serangan",
          "C": "Tangkisan menahan serangan langsung lawan",
          "D": "Pukulan lurus mengarah sasaran depan"
        },
        "correctKey": "A",
        "explanation": "Kuda-kuda adalah posisi menapak kaki untuk memperkukuh tumpuan tubuh."
      },
      {
        "number": 24,
        "question": "Dalam pencak silat, pesilat membuka kedua kaki lebar ke samping sejajar lalu menekuk kedua lutut sehingga titik berat badan berada tepat di tengah. Sikap tersebut dinamakan ....",
        "options": {
          "A": "Kuda-kuda tengah seimbang kedua kaki",
          "B": "Kuda-kuda depan kaki muka ditekuk",
          "C": "Kuda-kuda belakang tumpuan kaki belakang",
          "D": "Kuda-kuda silang kaki menyilang rapat"
        },
        "correctKey": "A",
        "explanation": "Kuda-kuda tengah membagi berat badan seimbang di tengah dengan kedua lutut ditekuk."
      },
      {
        "number": 25,
        "question": "Serangan menggunakan tangan dalam pencak silat dengan lintasan ayunan dari bawah ke atas mengarah ke ulu hati atau dagu lawan disebut ....",
        "options": {
          "A": "Pukulan bandul atau pukulan sengkol",
          "B": "Pukulan lurus dengan kepalan menelungkup",
          "C": "Pukulan tegak mengarah sendi bahu",
          "D": "Pukulan melingkar mengarah pelipis samping"
        },
        "correctKey": "A",
        "explanation": "Pukulan bandul (sengkol) diayunkan dari bawah ke atas menuju ulu hati atau dagu."
      },
      {
        "number": 26,
        "question": "Usaha pembelaan diri dalam pencak silat dengan cara mengadakan kontak langsung menggunakan lengan atau kaki untuk membendung serangan lawan agar tidak mengenai sasaran disebut ....",
        "options": {
          "A": "Tangkisan menahan serangan kontak langsung",
          "B": "Elakan memindahkan sasaran tanpa menyentuh",
          "C": "Pola langkah menggeser posisi berdiri",
          "D": "Kuda-kuda memperkuat pijakan kaki bawah"
        },
        "correctKey": "A",
        "explanation": "Tangkisan adalah pembelaan dengan kontak langsung menahan serangan lawan."
      },
      {
        "number": 27,
        "question": "Ketika lawan melancarkan pukulan lurus ke arah kepala bagian atas, pesilat menangkis dengan mengayunkan lengan dari bawah ke atas melindungi kepala. Teknik pembelaan tersebut adalah ....",
        "options": {
          "A": "Tangkisan atas pelindung bagian kepala",
          "B": "Tangkisan bawah pelindung bagian kaki",
          "C": "Tangkisan dalam dari luar ke",
          "D": "Tangkisan luar dari dalam ke"
        },
        "correctKey": "A",
        "explanation": "Tangkisan atas dilakukan dari bawah ke atas untuk melindungi kepala."
      },
      {
        "number": 28,
        "question": "Serangan kaki dalam pencak silat yang dilakukan dengan lintasan melengkung dari samping seperti sabit menggunakan punggung kaki disebut ....",
        "options": {
          "A": "Tendangan sabit dengan punggung kaki",
          "B": "Tendangan lurus dengan pangkal jari",
          "C": "Tendangan T dengan posisi menyamping",
          "D": "Tendangan belakang memutar badan penuh"
        },
        "correctKey": "A",
        "explanation": "Tendangan sabit memiliki lintasan melengkung dengan perkenaan punggung kaki."
      },
      {
        "number": 29,
        "question": "Pada tendangan T dalam pencak silat, posisi tubuh pesilat menyamping dan tungkai diluruskan ke arah sasaran menggunakan bagian telapak kaki luar atau tumit sehingga tubuh membentuk huruf ....",
        "options": {
          "A": "Huruf T dengan tubuh menyamping",
          "B": "Huruf S dengan langkah berkelok",
          "C": "Huruf U dengan langkah melingkar",
          "D": "Huruf O dengan badan membungkuk"
        },
        "correctKey": "A",
        "explanation": "Tendangan T membentuk huruf T dengan posisi tubuh menyamping."
      },
      {
        "number": 30,
        "question": "Perubahan injakan kaki dari satu titik ke titik lain dalam pencak silat yang membentuk lintasan lurus, zig-zag, huruf U, segitiga, segi empat, atau huruf S disebut ....",
        "options": {
          "A": "Pola langkah pengatur jarak serangan",
          "B": "Kuda-kuda penopang berat badan diam",
          "C": "Tangkisan penahan pukulan arah dada",
          "D": "Tendangan penyerang sasaran tubuh lawan"
        },
        "correctKey": "A",
        "explanation": "Pola langkah mengatur perpindahan injakan kaki (lurus, zig-zag, U, S, segitiga)."
      }
    ]
  },
  {
    "id": "pkn",
    "name": "Pendidikan Pancasila (PKN)",
    "shortName": "PKN",
    "lang": "id-ID",
    "blockColor": "iron",
    "rawTitle": "PENDIDIKAN PANCASILA / PKN",
    "questions": [
      {
        "number": 1,
        "question": "Kedudukan Pancasila sebagai dasar negara Republik Indonesia tercantum secara resmi dalam Pembukaan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 pada bagian ....",
        "options": {
          "A": "Alinea keempat sebagai dasar negara",
          "B": "Alinea pertama tentang kemerdekaan bangsa",
          "C": "Alinea kedua tentang cita-cita negara",
          "D": "Alinea ketiga tentang rahmat Tuhan"
        },
        "correctKey": "A",
        "explanation": "Rumusan Pancasila sebagai dasar negara tercantum dalam Pembukaan UUD NRI Tahun 1945 alinea ke-4."
      },
      {
        "number": 2,
        "question": "Sebagai dasar negara, Pancasila berfungsi sebagai sumber dari segala sumber hukum di Indonesia. Artinya adalah ....",
        "options": {
          "A": "Semua peraturan tidak boleh bertentangan",
          "B": "Peraturan daerah lebih tinggi kedudukannya",
          "C": "Undang-undang dibuat tanpa pedoman nilai",
          "D": "Warga bebas melanggar aturan sekolah"
        },
        "correctKey": "A",
        "explanation": "Sebagai sumber dari segala sumber hukum, tidak boleh ada peraturan yang bertentangan dengan Pancasila."
      },
      {
        "number": 3,
        "question": "Pancasila sebagai pandangan hidup bangsa (way of life) mengandung arti bahwa nilai-nilai luhur Pancasila dijadikan sebagai ....",
        "options": {
          "A": "Penuntun sikap dan perilaku sehari-hari",
          "B": "Syarat mutlak mendirikan perusahaan asing",
          "C": "Pengganti seluruh adat istiadat daerah",
          "D": "Peraturan lalu lintas di jalan"
        },
        "correctKey": "A",
        "explanation": "Pandangan hidup (way of life) berarti penuntun sikap dan perilaku bangsa sehari-hari."
      },
      {
        "number": 4,
        "question": "Di sebuah sekolah di Sidoarjo, para siswa dari berbagai latar belakang suku dan agama saling menghormati, bekerja sama dalam piket kelas, serta menolak tindakan perundungan. Sikap tersebut mencerminkan pengamalan Pancasila sebagai ....",
        "options": {
          "A": "Pandangan hidup dalam pergaulan sekolah",
          "B": "Dasar hukum pembentukan peraturan daerah",
          "C": "Anggaran pendapatan dan belanja negara",
          "D": "Struktur organisasi pemerintahan tingkat pusat"
        },
        "correctKey": "A",
        "explanation": "Sikap toleransi, gotong royong, dan anti-perundungan merupakan pengamalan Pancasila sebagai pandangan hidup."
      },
      {
        "number": 5,
        "question": "Pancasila berkedudukan sebagai ideologi terbuka bagi bangsa Indonesia. Maksud dari sifat ideologi terbuka tersebut adalah ....",
        "options": {
          "A": "Nilai dasarnya tetap namun adaptif",
          "B": "Nilai dasarnya bebas diubah setiap",
          "C": "Menutup diri dari perkembangan ilmu",
          "D": "Meniru sepenuhnya ideologi negara lain"
        },
        "correctKey": "A",
        "explanation": "Ideologi terbuka memiliki nilai dasar yang tetap, namun penjabarannya adaptif mengikuti perkembangan zaman."
      },
      {
        "number": 6,
        "question": "Ketika pengurus OSIS mengadakan rapat program kerja sekolah, setiap anggota diberi kesempatan menyampaikan pendapat secara santun dan keputusan akhir diambil melalui musyawarah mufakat. Perilaku tersebut mencerminkan nilai Pancasila sebagai ....",
        "options": {
          "A": "Ideologi negara dalam berorganisasi demokratis",
          "B": "Hukum pidana dalam pengadilan negeri",
          "C": "Peraturan lalu lintas jalan raya",
          "D": "Kebijakan perdagangan antar pulau besar"
        },
        "correctKey": "A",
        "explanation": "Musyawarah mufakat dan menghargai pendapat mencerminkan Pancasila sebagai ideologi negara."
      },
      {
        "number": 7,
        "question": "Hukum dasar yang menjadi pedoman pokok dalam penyelenggaraan pemerintahan negara, membatasi kekuasaan pemerintah, serta menjamin hak-hak asasi warga negara disebut ....",
        "options": {
          "A": "Konstitusi negara baik tertulis maupun",
          "B": "Peraturan menteri tentang tata tertib",
          "C": "Keputusan kepala desa tingkat lokal",
          "D": "Anggaran dasar koperasi sekolah siswa"
        },
        "correctKey": "A",
        "explanation": "Konstitusi adalah hukum dasar penyelenggaraan negara, pembatas kekuasaan, dan penjamin hak warga."
      },
      {
        "number": 8,
        "question": "Naskah rancangan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 dirumuskan oleh badan bentukan Jepang pada masa persiapan kemerdekaan dalam Sidang Kedua tanggal 10–17 Juli 1945, yaitu ....",
        "options": {
          "A": "BPUPKI diketuai Radjiman Wedyodiningrat",
          "B": "PPKI diketuai oleh Ir. Soekarno",
          "C": "KNIP diketuai oleh Kasman Singodimedjo",
          "D": "PETA dipimpin oleh Supriyadi Blitar"
        },
        "correctKey": "A",
        "explanation": "BPUPKI diketuai Dr. K.R.T. Radjiman Wedyodiningrat merumuskan naskah UUD pada Sidang II."
      },
      {
        "number": 9,
        "question": "Dalam Sidang Kedua BPUPKI dibentuk Panitia Kecil Perancang Undang-Undang Dasar yang bertugas menyusun batang tubuh rancangan UUD. Tokoh yang mengetuai panitia kecil tersebut adalah ....",
        "options": {
          "A": "Prof. Dr. Mr. Soepomo ahli",
          "B": "Drs. Mohammad Hatta wakil presiden",
          "C": "Mr. Ahmad Soebardjo menteri luar",
          "D": "K.H. Wahid Hasyim tokoh ulama"
        },
        "correctKey": "A",
        "explanation": "Panitia Kecil Perancang UUD diketuai oleh Prof. Dr. Mr. Soepomo."
      },
      {
        "number": 10,
        "question": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 secara resmi disahkan dan ditetapkan sebagai konstitusi negara oleh Panitia Persiapan Kemerdekaan Indonesia (PPKI) pada tanggal ....",
        "options": {
          "A": "Delapan belas Agustus seribu sembilan",
          "B": "Tujuh belas Agustus seribu sembilan",
          "C": "Dua puluh dua Juni empat",
          "D": "Satu Juni seribu sembilan ratus"
        },
        "correctKey": "A",
        "explanation": "UUD NRI Tahun 1945 disahkan oleh PPKI pada tanggal 18 Agustus 1945."
      },
      {
        "number": 11,
        "question": "Selain mengesahkan UUD NRI Tahun 1945 pada sidang tanggal 18 Agustus 1945, PPKI juga menetapkan keputusan ketatanegaraan penting lainnya, yaitu ....",
        "options": {
          "A": "Memilih Soekarno Hatta presiden wakil",
          "B": "Membubarkan seluruh organisasi pemuda daerah",
          "C": "Mengubah lambang negara menjadi bintang",
          "D": "Membentuk Dewan Perwakilan Daerah baru"
        },
        "correctKey": "A",
        "explanation": "Pada 18 Agustus 1945, PPKI juga menetapkan Ir. Soekarno dan Drs. Moh. Hatta sebagai Presiden dan Wakil Presiden."
      },
      {
        "number": 12,
        "question": "UUD NRI Tahun 1945 memiliki sifat singkat dan supel. Makna dari sifat supel pada UUD NRI Tahun 1945 adalah ....",
        "options": {
          "A": "Dapat menyesuaikan perkembangan zaman amandemen",
          "B": "Tidak boleh diubah sampai kapanpun",
          "C": "Berisi ribuan pasal sangat rinci",
          "D": "Hanya berlaku selama lima tahun"
        },
        "correctKey": "A",
        "explanation": "Supel berarti luwes dan dapat menyesuaikan diri dengan perkembangan zaman melalui mekanisme perubahan (Pasal 37)."
      },
      {
        "number": 13,
        "question": "Dalam sistem hukum nasional Indonesia, kedudukan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 adalah sebagai ....",
        "options": {
          "A": "Hukum dasar tertulis paling tinggi",
          "B": "Peraturan pelaksana dari peraturan pemerintah",
          "C": "Keputusan bersama menteri dan gubernur",
          "D": "Peraturan setingkat peraturan daerah provinsi"
        },
        "correctKey": "A",
        "explanation": "UUD NRI Tahun 1945 adalah hukum dasar tertulis tertinggi dalam hierarki hukum nasional."
      },
      {
        "number": 14,
        "question": "Rani melihat tetangganya yang kurang mampu mengalami kesulitan biaya pendidikan, lalu ia mengajak warga sekitar bergotong royong membantu sesuai kemampuan. Tindakan Rani mencerminkan pelaksanaan amanat UUD NRI Tahun 1945 khususnya ....",
        "options": {
          "A": "Pasal tiga puluh satu empat",
          "B": "Pasal satu tentang bentuk negara",
          "C": "Pasal tiga puluh enam bendera",
          "D": "Pasal dua puluh empat peradilan"
        },
        "correctKey": "A",
        "explanation": "Pasal 31 mengatur hak pendidikan dan Pasal 34 mengatur kepedulian terhadap fakir miskin dan anak terlantar."
      },
      {
        "number": 15,
        "question": "Peraturan dan tata tertib yang diberlakukan di rumah, sekolah, lingkungan masyarakat, maupun negara memiliki tujuan utama yang sama, yaitu ....",
        "options": {
          "A": "Menciptakan ketertiban, keamanan, dan keadilan",
          "B": "Membatasi kebebasan warga secara mutlak",
          "C": "Memberikan hukuman berat tanpa alasan",
          "D": "Menguntungkan kelompok pengurus tertentu saja"
        },
        "correctKey": "A",
        "explanation": "Peraturan bertujuan menciptakan ketertiban, keamanan, dan keadilan bersama."
      },
      {
        "number": 16,
        "question": "Contoh bentuk peraturan tidak tertulis maupun tertulis yang berlaku di lingkungan sekolah dan wajib dipatuhi seluruh peserta didik adalah ....",
        "options": {
          "A": "Hadir tepat waktu memakai seragam",
          "B": "Membayar pajak kendaraan bermotor tahunan",
          "C": "Mengikuti pemilihan umum presiden wakil",
          "D": "Membuat surat izin mengemudi motor"
        },
        "correctKey": "A",
        "explanation": "Hadir tepat waktu dan memakai seragam sesuai jadwal adalah contoh tata tertib sekolah."
      },
      {
        "number": 17,
        "question": "Dalam ilmu hukum berlaku asas \"lex superior derogat legi inferiori\", yang artinya di dalam tata urutan peraturan perundang-undangan Indonesia adalah ....",
        "options": {
          "A": "Peraturan rendah tidak boleh bertentangan",
          "B": "Peraturan daerah mengalahkan undang-undang dasar",
          "C": "Semua peraturan memiliki derajat sama",
          "D": "Peraturan baru membatalkan undang-undang dasar"
        },
        "correctKey": "A",
        "explanation": "Peraturan yang lebih rendah tidak boleh bertentangan dengan peraturan yang lebih tinggi."
      },
      {
        "number": 18,
        "question": "Undang-undang yang menjadi dasar hukum pembentukan serta tata urutan peraturan perundang-undangan di Indonesia adalah ....",
        "options": {
          "A": "Undang-Undang Nomor dua belas 2011",
          "B": "Undang-Undang Nomor dua puluh 2003",
          "C": "Undang-Undang Nomor tiga puluh 2002",
          "D": "Undang-Undang Nomor satu tahun 1974"
        },
        "correctKey": "A",
        "explanation": "Tata urutan peraturan perundang-undangan diatur dalam UU Nomor 12 Tahun 2011."
      },
      {
        "number": 19,
        "question": "Menurut Pasal 7 Ayat (1) Undang-Undang Nomor 12 Tahun 2011, urutan jenis peraturan perundang-undangan dari yang tertinggi hingga terendah yang benar adalah ....",
        "options": {
          "A": "UUD, Tap MPR, UU, PP, Perpres",
          "B": "UUD, UU, Tap MPR, Perpres, PP",
          "C": "Tap MPR, UUD, PP, UU, Perpres",
          "D": "UU, UUD, Tap MPR, PP, Perpres"
        },
        "correctKey": "A",
        "explanation": "Urutan: UUD 1945 -> Tap MPR -> UU/Perppu -> PP -> Perpres -> Perda Provinsi -> Perda Kab./Kota."
      },
      {
        "number": 20,
        "question": "Dalam hierarki peraturan perundang-undangan nasional di Indonesia, jenis peraturan yang menempati kedudukan paling bawah atau urutan ketujuh adalah ....",
        "options": {
          "A": "Peraturan Daerah Kabupaten atau Kota",
          "B": "Peraturan Daerah tingkat Provinsi saja",
          "C": "Peraturan Presiden Republik Indonesia pusat",
          "D": "Peraturan Pemerintah pelaksana undang-undang pusat"
        },
        "correctKey": "A",
        "explanation": "Urutan ketujuh (paling bawah) dalam hierarki UU No. 12/2011 adalah Perda Kabupaten/Kota."
      },
      {
        "number": 21,
        "question": "Apabila negara berada dalam keadaan darurat atau kegentingan yang memaksa sehingga belum sempat dibentuk Undang-Undang bersama DPR, Presiden berhak menetapkan peraturan yang derajatnya setara dengan Undang-Undang, yaitu ....",
        "options": {
          "A": "Peraturan Pemerintah Pengganti Undang-Undang Perppu",
          "B": "Peraturan Daerah tingkat Provinsi baru",
          "C": "Keputusan Menteri dalam negeri pusat",
          "D": "Instruksi Bupati atau Wali Kota"
        },
        "correctKey": "A",
        "explanation": "Perppu ditetapkan Presiden dalam kegentingan memaksa dan kedudukannya setara Undang-Undang."
      },
      {
        "number": 22,
        "question": "Peraturan perundang-undangan yang ditetapkan oleh Presiden untuk menjalankan Undang-Undang sebagaimana mestinya dan berada tepat satu tingkat di bawah UU/Perppu adalah ....",
        "options": {
          "A": "Peraturan Pemerintah atau disingkat PP",
          "B": "Ketetapan Majelis Permusyawaratan Rakyat MPR",
          "C": "Peraturan Daerah Kabupaten atau Kota",
          "D": "Undang-Undang Dasar Negara Republik Indonesia"
        },
        "correctKey": "A",
        "explanation": "Peraturan Pemerintah (PP) berada satu tingkat di bawah UU/Perppu untuk menjalankan Undang-Undang."
      },
      {
        "number": 23,
        "question": "Dalam proses pembentukan peraturan perundang-undangan yang baik, terdapat asas keterbukaan. Maksud dari asas keterbukaan tersebut adalah ....",
        "options": {
          "A": "Proses pembentukan transparan diketahui masyarakat",
          "B": "Isi peraturan dirahasiakan dari warga",
          "C": "Hanya pejabat tertentu boleh membaca",
          "D": "Peraturan berlaku tanpa diundangkan resmi"
        },
        "correctKey": "A",
        "explanation": "Asas keterbukaan berarti proses pembentukan peraturan bersifat transparan dan dapat diketahui masyarakat."
      },
      {
        "number": 24,
        "question": "Lembaga negara yang memiliki kewenangan konstitusional untuk menguji Undang-Undang terhadap Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 adalah ....",
        "options": {
          "A": "Mahkamah Konstitusi Republik Indonesia pusat",
          "B": "Mahkamah Agung Republik Indonesia pusat",
          "C": "Komisi Pemberantasan Korupsi tingkat nasional",
          "D": "Badan Pemeriksa Keuangan negara pusat"
        },
        "correctKey": "A",
        "explanation": "Mahkamah Konstitusi (MK) berwenang menguji Undang-Undang terhadap UUD NRI Tahun 1945."
      },
      {
        "number": 25,
        "question": "Apabila terdapat suatu Peraturan Pemerintah, Peraturan Presiden, atau Peraturan Daerah yang diduga bertentangan dengan Undang-Undang di atasnya, lembaga peradilan yang berwenang melakukan uji materiil adalah ....",
        "options": {
          "A": "Mahkamah Agung Republik Indonesia pusat",
          "B": "Mahkamah Konstitusi Republik Indonesia pusat",
          "C": "Dewan Perwakilan Rakyat tingkat pusat",
          "D": "Majelis Permusyawaratan Rakyat tingkat pusat"
        },
        "correctKey": "A",
        "explanation": "Mahkamah Agung (MA) berwenang menguji peraturan perundang-undangan di bawah Undang-Undang terhadap Undang-Undang."
      },
      {
        "number": 26,
        "question": "Peraturan Daerah Kabupaten Sidoarjo dibentuk oleh Dewan Perwakilan Rakyat Daerah (DPRD) Kabupaten Sidoarjo dengan persetujuan bersama pejabat kepala daerah setempat, yaitu ....",
        "options": {
          "A": "Bupati Kabupaten Sidoarjo yang menjabat",
          "B": "Gubernur Provinsi Jawa Timur pusat",
          "C": "Presiden Republik Indonesia di Jakarta",
          "D": "Camat di wilayah kecamatan setempat"
        },
        "correctKey": "A",
        "explanation": "Perda Kabupaten dibentuk oleh DPRD Kabupaten dengan persetujuan bersama Bupati."
      },
      {
        "number": 27,
        "question": "Tahapan paling awal yang perlu dilakukan pemerintah setelah suatu peraturan perundang-undangan disahkan agar masyarakat mengetahui, memahami, dan mematuhinya adalah ....",
        "options": {
          "A": "Sosialisasi dan penyebarluasan informasi peraturan",
          "B": "Penjatuhan hukuman denda secara langsung",
          "C": "Pembubaran lembaga pembuat peraturan daerah",
          "D": "Penghapusan seluruh pasal dalam peraturan"
        },
        "correctKey": "A",
        "explanation": "Sosialisasi dan penyebarluasan dilakukan agar masyarakat mengetahui dan memahami peraturan baru."
      },
      {
        "number": 28,
        "question": "Sebagai warga negara dan pelajar yang berkomitmen terhadap tata urutan peraturan perundang-undangan, sikap kesadaran hukum yang paling tepat ditunjukkan dengan cara ....",
        "options": {
          "A": "Mematuhi aturan karena kesadaran diri",
          "B": "Tertib hanya saat ada petugas",
          "C": "Melanggar rambu ketika jalan sepi",
          "D": "Menyalahkan aturan jika terkena sanksi"
        },
        "correctKey": "A",
        "explanation": "Komitmen warga negara diwujudkan dengan patuh secara sadar hukum tanpa bergantung ada tidaknya petugas."
      },
      {
        "number": 29,
        "question": "Asas pembentukan peraturan perundang-undangan yang mensyaratkan bahwa setiap peraturan harus disusun dengan bahasa yang jelas, sistematis, dan tidak menimbulkan penafsiran ganda disebut ....",
        "options": {
          "A": "Asas kejelasan rumusan bahasa hukum",
          "B": "Asas kelembagaan pejabat pembentuk tepat",
          "C": "Asas keterbukaan informasi kepada publik",
          "D": "Asas kedayagunaan dan kehasilgunaan aturan"
        },
        "correctKey": "A",
        "explanation": "Asas kejelasan rumusan mensyaratkan bahasa hukum yang jelas dan tidak multitafsir."
      },
      {
        "number": 30,
        "question": "Hubungan antara Pancasila dengan UUD NRI Tahun 1945 dalam sistem ketatanegaraan Indonesia adalah ....",
        "options": {
          "A": "Pancasila sumber nilai, UUD penjabaran",
          "B": "UUD lebih tinggi daripada Pancasila",
          "C": "Keduanya berdiri terpisah tanpa kaitan",
          "D": "Pancasila hanya berlaku saat upacara"
        },
        "correctKey": "A",
        "explanation": "Pancasila merupakan sumber nilai/cita hukum, sedangkan UUD NRI Tahun 1945 adalah penjabaran konstitusionalnya."
      }
    ]
  }
];
