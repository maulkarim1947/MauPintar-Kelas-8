import type { QuestionItem } from '../questions';

export const IPA_QUESTIONS: QuestionItem[] = [
  {
    number: 1,
    question:
      'Pada tahun 1665, seorang ilmuwan mengamati sayatan gabus pohon ek menggunakan mikroskop sederhana dan menemukan ruang-ruang kecil kosong yang kemudian diberi nama cellula (sel). Ilmuwan yang dimaksud adalah ....',
    options: {
      A: 'Rudolf Virchow pencetus teori pembelahan sel',
      B: 'Robert Hooke penemu istilah sel',
      C: 'Antonie van Leeuwenhoek pengamat mikroorganisme',
      D: 'Matthias Schleiden peneliti jaringan tumbuhan',
    },
    correctKey: 'B',
    explanation:
      'Robert Hooke mengamati sayatan tipis gabus pohon ek pada tahun 1665 dan menamai ruang kecil tersebut cellula (sel).',
  },
  {
    number: 2,
    question:
      'Dina mengamati preparat bawang merah di laboratorium IPA menggunakan mikroskop cahaya. Ia memasang lensa okuler dengan perbesaran 10× dan memutar revolver pada lensa objektif berkekuatan 40×. Perbesaran total bayangan spesimen yang diamati Dina adalah ....',
    options: {
      A: '50 kali ukuran asli',
      B: '40 kali ukuran asli',
      C: '400 kali ukuran asli',
      D: '100 kali ukuran asli',
    },
    correctKey: 'C',
    explanation:
      'Perbesaran total mikroskop cahaya dihitung dengan mengalikan perbesaran lensa okuler dan lensa objektif: M_total = 10× · 40× = 400 kali.',
  },
  {
    number: 3,
    question:
      'Saat menggunakan mikroskop cahaya, Raka sudah menemukan bayangan preparat, tetapi gambarnya masih tampak agak buram. Bagian mekanik mikroskop yang harus diputar Raka secara perlahan untuk memperoleh fokus bayangan yang tajam adalah ....',
    options: {
      A: 'Makrometer (sekrup pemutar kasar)',
      B: 'Diafragma pengatur intensitas cahaya',
      C: 'Revolver tempat memasang lensa objektif',
      D: 'Mikrometer (sekrup pemutar halus)',
    },
    correctKey: 'D',
    explanation:
      'Mikrometer (sekrup pemutar halus) menggeser tabung atau meja preparat secara perlahan untuk mempertajam fokus bayangan.',
  },
  {
    number: 4,
    question:
      'Di dalam sel eukariotik terdapat organel bermembran rangkap yang berfungsi sebagai tempat berlangsungnya respirasi seluler untuk menghasilkan energi dalam bentuk ATP. Organel yang dijuluki sebagai pusat pembangkit energi sel tersebut adalah ....',
    options: {
      A: 'Mitokondria penghasil energi seluler (ATP)',
      B: 'Ribosom tempat sintesis rantai protein',
      C: 'Lisosom pencerna zat sisa intraseluler',
      D: 'Badan Golgi pengemas zat sekresi',
    },
    correctKey: 'A',
    explanation:
      'Mitokondria merupakan organel tempat terjadinya respirasi seluler aerob yang menghasilkan energi kimia berupa ATP.',
  },
  {
    number: 5,
    question:
      'Perhatikan tabel perbandingan organel antara Sel Tumbuhan dan Sel Hewan berikut:\n\n| Organel Sel | Sel Tumbuhan | Sel Hewan |\n| --- | --- | --- |\n| Dinding sel | Ada (tersusun dari selulosa) | Tidak ada |\n| Kloroplas | Ada (untuk fotosintesis) | Tidak ada |\n| Vakuola | Satu ukuran besar (sentral) | Kecil atau tidak ada |\n| Sentriol | Tidak ada pada tumbuhan berbiji | Ada |\n\nBerdasarkan tabel tersebut, tiga bagian khas yang menyebabkan bentuk sel tumbuhan kaku sekaligus mampu berfotosintesis adalah ....',
    options: {
      A: 'Lisosom, sentriol, dan membran sel',
      B: 'Dinding sel, kloroplas, dan vakuola besar',
      C: 'Nukleus, sitoplasma, dan badan Golgi',
      D: 'Ribosom, mitokondria, dan retikulum endoplasma',
    },
    correctKey: 'B',
    explanation:
      'Sel tumbuhan memiliki dinding sel yang memberi bentuk kaku, kloroplas untuk fotosintesis, serta vakuola sentral berukuran besar untuk menyimpan air dan cadangan makanan.',
  },
  {
    number: 6,
    question:
      'Di bidang kedokteran modern, para peneliti mengembangkan sel yang belum terspesialisasi sehingga mampu memperbarui diri dan berdiferensiasi menjadi berbagai jenis sel khusus seperti sel saraf atau sel otot jantung. Sel tersebut dikenal sebagai ....',
    options: {
      A: 'Sel epidermis pelindung jaringan luar',
      B: 'Sel xilem pengangkut air dan mineral',
      C: 'Sel punca (stem cells)',
      D: 'Sel eritrosit pengikat gas oksigen',
    },
    correctKey: 'C',
    explanation:
      'Sel punca (stem cells) adalah sel yang belum terdiferensiasi serta mampu membelah dan berkembang menjadi beragam jenis sel khusus.',
  },
  {
    number: 7,
    question:
      'Urutan tingkatan organisasi kehidupan pada organisme multiseluler dari tingkat paling sederhana menuju tingkat paling kompleks yang benar adalah ....',
    options: {
      A: 'Jaringan -> sel -> organ -> sistem organ -> organisme',
      B: 'Sel -> organ -> jaringan -> organisme -> sistem organ',
      C: 'Organisme -> sistem organ -> organ -> jaringan -> sel',
      D: 'Sel -> jaringan -> organ -> sistem organ -> organisme',
    },
    correctKey: 'D',
    explanation:
      'Hierarki organisasi kehidupan tersusun dari tingkat terkecil hingga utuh: Sel -> Jaringan -> Organ -> Sistem Organ -> Organisme.',
  },
  {
    number: 8,
    question:
      'Pada tumbuhan berpembuluh terdapat dua jenis jaringan pengangkut yang arah alirannya berbeda. Jaringan yang berfungsi mengangkut air dan garam mineral dari akar menuju daun untuk bahan fotosintesis adalah ....',
    options: {
      A: 'Xilem yang mengangkut air dari akar menuju daun',
      B: 'Floem yang mengangkut hasil fotosintesis ke seluruh tubuh',
      C: 'Parenkim yang menyimpan cadangan makanan tumbuhan',
      D: 'Meristem yang merupakan jaringan muda aktif membelah',
    },
    correctKey: 'A',
    explanation:
      'Pembuluh kayu (xilem) berfungsi mengangkut air dan unsur hara mineral dari akar naik ke daun, sedangkan floem mengedarkan hasil fotosintesis.',
  },
  {
    number: 9,
    question:
      'Jaringan otot pada tubuh manusia dibedakan menjadi tiga jenis berdasarkan struktur dan cara kerjanya. Jaringan otot yang bekerja secara tidak sadar, tidak mudah lelah, berbentuk serabut bercabang, dan hanya ditemukan pada dinding jantung adalah ....',
    options: {
      A: 'Otot lurik yang melekat pada rangka tulang',
      B: 'Otot jantung dengan serabut bercabang',
      C: 'Otot polos pada dinding lambung dan usus',
      D: 'Jaringan ikat penghubung antartulang sendi',
    },
    correctKey: 'B',
    explanation:
      'Otot jantung memiliki sel bercabang dengan satu atau dua inti di tengah, bekerja secara tidak sadar (involunter), dan tahan terhadap kelelahan.',
  },
  {
    number: 10,
    question:
      'Saat sarapan pagi, Dani mengunyah nasi putih cukup lama hingga terasa agak manis di mulut. Perubahan rasa tersebut terjadi karena enzim di dalam air liur memecah zat tepung (amilum) menjadi gula maltosa. Enzim yang berperan adalah ....',
    options: {
      A: 'Enzim pepsin pengurai protein di lambung',
      B: 'Enzim lipase pengurai lemak menjadi asam lemak',
      C: 'Enzim amilase (ptialin) pada rongga mulut',
      D: 'Enzim tripsin yang bekerja di usus halus',
    },
    correctKey: 'C',
    explanation:
      'Kelenjar ludah menghasilkan enzim amilase (ptialin) yang memecah karbohidrat kompleks (amilum) menjadi gula sederhana (maltosa).',
  },
  {
    number: 11,
    question:
      'Proses penyerapan sari-sari makanan hasil pencernaan kimiawi agar masuk ke dalam pembuluh darah dan diedarkan ke seluruh sel tubuh berlangsung secara optimal pada bagian ....',
    options: {
      A: 'Usus besar tempat penyerapan kembali sisa air',
      B: 'Kerongkongan tempat terjadinya gerak peristaltik',
      C: 'Lambung tempat pengasaman makanan oleh asam klorida',
      D: 'Usus halus yang memiliki jonjot atau vili',
    },
    correctKey: 'D',
    explanation:
      'Bagian usus halus (khususnya ileum) dilengkapi ribuan lipatan jonjot usus (vili) yang memperluas bidang penyerapan sari makanan ke kapiler darah.',
  },
  {
    number: 12,
    question:
      'Pembuluh darah dalam sistem peredaran darah manusia memiliki struktur dan arah aliran tertentu. Pembuluh darah yang membawa darah kaya karbon dioksida (CO₂) dari bilik kanan jantung menuju paru-paru untuk dibersihkan adalah ....',
    options: {
      A: 'Arteri pulmonalis menuju organ paru-paru',
      B: 'Vena pulmonalis menuju serambi kiri jantung',
      C: 'Aorta besar yang mengalirkan darah ke seluruh tubuh',
      D: 'Vena kava yang membawa darah menuju serambi kanan',
    },
    correctKey: 'A',
    explanation:
      'Arteri pulmonalis adalah satu-satunya pembuluh nadi yang mengalirkan darah miskin oksigen (kaya CO₂) dari bilik kanan jantung menuju paru-paru.',
  },
  {
    number: 13,
    question:
      'Pertukaran gas oksigen (O₂) dari udara pernapasan ke dalam kapiler darah serta pelepasan karbon dioksida (CO₂) dari darah menuju rongga paru-paru terjadi secara difusi di dalam struktur gelembung halus yang disebut ....',
    options: {
      A: 'Trakea (batang tenggorokan bercincin tulang rawan)',
      B: 'Alveolus pada ujung percabangan bronkiolus',
      C: 'Laring (pangkal tenggorokan tempat pita suara)',
      D: 'Rongga hidung sebagai penyaring debu udara',
    },
    correctKey: 'B',
    explanation:
      'Dinding alveolus sangat tipis, lembap, dan dikelilingi banyak kapiler darah sehingga sangat efektif untuk pertukaran gas O₂ dan CO₂ secara difusi.',
  },
  {
    number: 14,
    question:
      'Perhatikan tabel pasangan organ ekskresi dan zat sisa metabolisme pada manusia berikut:\n\n| No | Organ Ekskresi | Zat Sisa yang Dikeluarkan |\n| --- | --- | --- |\n| 1 | Ginjal | Urine (air, garam mineral, dan urea) |\n| 2 | Hati | Oksigen dan glukosa murni |\n| 3 | Kulit | Cairan empedu pekat |\n| 4 | Paru-paru | Garam mineral dan urine |\n\nBerdasarkan tabel tersebut, pasangan organ ekskresi dan zat sisa metabolisme yang benar ditunjukkan oleh nomor ....',
    options: {
      A: 'Nomor 2 (hati mengeluarkan glukosa murni)',
      B: 'Nomor 3 (kulit mengeluarkan cairan empedu)',
      C: 'Nomor 1 (ginjal mengeluarkan urine berisi urea)',
      D: 'Nomor 4 (paru-paru mengeluarkan urine)',
    },
    correctKey: 'C',
    explanation:
      'Ginjal menyaring darah dan mengeluarkan urine (air, garam mineral, urea). Paru-paru mengeluarkan CO₂ dan uap air, kulit mengeluarkan keringat, sedangkan hati menghasilkan getah empedu.',
  },
  {
    number: 15,
    question:
      'Andi mendorong sebuah lemari besi besar di ruang kelas dengan gaya sebesar 250 N selama sepuluh menit, namun lemari tersebut tetap diam di tempat dan tidak bergeser sedikit pun. Besar usaha yang dilakukan Andi menurut konsep IPA adalah ....',
    options: {
      A: '250 Joule sesuai besar gaya dorongan',
      B: '2.500 Joule akibat lama waktu dorong',
      C: '25 Joule karena massa lemari berat',
      D: '0 Joule karena tidak terjadi perpindahan',
    },
    correctKey: 'D',
    explanation:
      'Usaha dirumuskan W = F × s. Karena lemari tidak berpindah (s = 0 m), maka W = 250 × 0 = 0 Joule.',
  },
  {
    number: 16,
    question:
      'Dua orang siswa mendorong sebuah meja belajar secara searah di atas lantai kelas. Siswa pertama memberikan gaya 60 N dan siswa kedua memberikan gaya 40 N sehingga meja berpindah sejauh 3 meter. Besar usaha total kedua siswa tersebut adalah ....',
    options: {
      A: '300 Joule',
      B: '100 Joule',
      C: '60 Joule',
      D: '200 Joule',
    },
    correctKey: 'A',
    explanation:
      'Resultan gaya searah: F_total = 60 N + 40 N = 100 N. Usaha total: W = F_total × s = 100 × 3 = 300 Joule.',
  },
  {
    number: 17,
    question:
      'Sebuah peti kayu ditarik ke kanan dengan gaya 120 N, sementara gaya gesek lantai menahan ke kiri sebesar 30 N. Jika peti berpindah ke kanan sejauh 4 meter, besar usaha resultan yang bekerja pada peti adalah ....',
    options: {
      A: '480 Joule',
      B: '360 Joule',
      C: '600 Joule',
      D: '90 Joule',
    },
    correctKey: 'B',
    explanation:
      'Resultan gaya berlawanan arah: F_resultan = 120 N - 30 N = 90 N. Usaha resultan: W = 90 × 4 = 360 Joule.',
  },
  {
    number: 18,
    question:
      'Buah kelapa bermassa 2 kg menggantung pada tangkai pohon setinggi 10 meter dari permukaan tanah. Jika percepatan gravitasi bumi g = 10 m/s², besar energi potensial gravitasi yang dimiliki buah kelapa tersebut adalah ....',
    options: {
      A: '20 Joule',
      B: '100 Joule',
      C: '200 Joule',
      D: '2.000 Joule',
    },
    correctKey: 'C',
    explanation:
      'Energi potensial gravitasi dihitung dengan rumus Eₚ = m × g × h = 2 kg × 10 m/s² × 10 m = 200 Joule.',
  },
  {
    number: 19,
    question:
      'Pada pembangkit listrik tenaga air (PLTA) maupun kincir air tradisional, aliran air dari tempat tinggi memutar turbin lalu menggerakkan generator hingga menghasilkan arus listrik. Urutan perubahan bentuk energi yang terjadi pada peristiwa tersebut adalah ....',
    options: {
      A: 'Energi kimia menjadi kalor lalu energi cahaya',
      B: 'Energi listrik menjadi bunyi lalu energi kimia',
      C: 'Energi nuklir menjadi cahaya lalu energi gerak',
      D: 'Energi potensial menjadi kinetik lalu energi listrik',
    },
    correctKey: 'D',
    explanation:
      'Air di ketinggian memiliki energi potensial gravitasi, kemudian mengalir memutar turbin (energi kinetik/mekanik), dan diubah generator menjadi energi listrik.',
  },
  {
    number: 20,
    question:
      'Sebuah mesin pengangkat barang melakukan usaha sebesar 6.000 Joule dalam waktu 20 sekon untuk memindahkan muatan ke lantai atas. Besar daya yang dihasilkan oleh mesin tersebut adalah ....',
    options: {
      A: '300 Watt',
      B: '30 Watt',
      C: '120.000 Watt',
      D: '3.000 Watt',
    },
    correctKey: 'A',
    explanation:
      'Daya merupakan kecepatan melakukan usaha: P = W / t = 6.000 Joule / 20 sekon = 300 Watt.',
  },
  {
    number: 21,
    question:
      'Seorang tukang bangunan menggunakan linggis untuk mencungkil batu besar dengan meletakkan tumpuan batu kecil di antara batu besar dan tangan yang menekan ujung linggis. Jenis pesawat sederhana yang digunakan tukang tersebut adalah ....',
    options: {
      A: 'Tuas golongan kedua (beban berada di tengah)',
      B: 'Tuas golongan pertama (titik tumpu di tengah)',
      C: 'Tuas golongan ketiga (kuasa berada di tengah)',
      D: 'Katrol bebas bergerak dengan dua tali penopang',
    },
    correctKey: 'B',
    explanation:
      'Karena titik tumpu berada di antara titik beban dan titik kuasa, linggis pada posisi mencungkil tersebut bekerja sebagai tuas golongan pertama.',
  },
  {
    number: 22,
    question:
      'Sebuah tuas digunakan untuk mengangkat beban seberat 400 N. Jika panjang lengan beban (l_b) 0,5 meter dan panjang lengan kuasa (l_k) 2 meter, gaya kuasa minimal yang diperlukan untuk mengangkat beban tersebut adalah ....',
    options: {
      A: '200 Newton',
      B: '800 Newton',
      C: '100 Newton',
      D: '400 Newton',
    },
    correctKey: 'C',
    explanation:
      'Pada kesetimbangan tuas berlaku w × l_b = F × l_k. Maka F = (400 N × 0,5 m) / 2 m = 200 / 2 = 100 N.',
  },
  {
    number: 23,
    question:
      'Alat-alat rumah tangga dan perkakas berikut ini yang bekerja berdasarkan prinsip tuas golongan kedua karena posisi beban berada di antara titik tumpu dan titik kuasa adalah ....',
    options: {
      A: 'Gunting kain dan tang penjepit kawat',
      B: 'Pinset medis dan sekop pengangkat pasir',
      C: 'Jungkat-jungkit taman dan linggis pencungkil',
      D: 'Gerobak dorong roda satu dan alat pemecah kemiri',
    },
    correctKey: 'D',
    explanation:
      'Gerobak dorong roda satu, pembuka tutup botol, dan alat pemecah kemiri memiliki posisi beban di tengah antara titik tumpu dan kuasa (tuas golongan kedua).',
  },
  {
    number: 24,
    question:
      'Saat seorang siswa menggunakan pinset untuk mengambil benda kecil atau mencangkul menggunakan sekop, letak titik kuasa berada di tengah di antara titik tumpu dan beban. Pesawat sederhana tersebut tergolong ....',
    options: {
      A: 'Tuas golongan ketiga (kuasa di tengah)',
      B: 'Tuas golongan pertama (tumpu di tengah)',
      C: 'Tuas golongan kedua (beban di tengah)',
      D: 'Bidang miring dengan lintasan papan landai',
    },
    correctKey: 'A',
    explanation:
      'Letak titik kuasa di tengah di antara titik tumpu dan beban merupakan ciri khas tuas golongan ketiga, seperti pada pinset, stapler, dan sekop.',
  },
  {
    number: 25,
    question:
      'Seorang warga menimba air dari dalam sumur menggunakan satu buah katrol tetap yang dipasang di atas tiang sumur. Jika berat ember berisi air adalah 150 N, gaya tarik minimal yang diperlukan warga adalah ....',
    options: {
      A: '75 Newton',
      B: '150 Newton',
      C: '300 Newton',
      D: '50 Newton',
    },
    correctKey: 'B',
    explanation:
      'Katrol tetap tunggal memiliki keuntungan mekanis KM = 1, sehingga gaya kuasa sama dengan berat beban: F = w = 150 N.',
  },
  {
    number: 26,
    question:
      'Di pelabuhan peti kemas, pekerja menggunakan sistem katrol majemuk yang memiliki 4 tali penopang beban untuk mengangkat kontainer seberat 2.400 N. Gaya kuasa minimal yang dibutuhkan untuk mengangkat kontainer tersebut adalah ....',
    options: {
      A: '1.200 Newton',
      B: '800 Newton',
      C: '600 Newton',
      D: '2.400 Newton',
    },
    correctKey: 'C',
    explanation:
      'Keuntungan mekanis katrol majemuk sama dengan jumlah tali penopangnya (KM = 4). Gaya kuasa F = w / KM = 2.400 N / 4 = 600 N.',
  },
  {
    number: 27,
    question:
      'Perhatikan tabel data pemindahan drum oli menggunakan papan bidang miring berikut:\n\n| Besaran | Nilai Pengukuran |\n| --- | --- |\n| Berat beban drum oli (w) | 600 N |\n| Tinggi bak truk (h) | 1,5 m |\n| Panjang papan miring (s) | 4,5 m |\n\nBerdasarkan data pada tabel tersebut, keuntungan mekanis bidang miring dan gaya dorong minimal yang diperlukan pekerja secara berurutan adalah ....',
    options: {
      A: '2 kali dan gaya kuasa 300 N',
      B: '4 kali dan gaya kuasa 150 N',
      C: '3 kali dan gaya kuasa 600 N',
      D: '3 kali dan gaya kuasa 200 N',
    },
    correctKey: 'D',
    explanation:
      'Keuntungan mekanis bidang miring: KM = s / h = 4,5 / 1,5 = 3 kali. Gaya dorong minimal: F = w / KM = 600 / 3 = 200 N.',
  },
  {
    number: 28,
    question:
      'Untuk mempermudah memindahkan beban berat ke tempat tinggi menggunakan bidang miring, langkah paling tepat agar gaya dorong yang dibutuhkan menjadi semakin kecil adalah ....',
    options: {
      A: 'Memperpanjang papan bidang miring agar lebih landai',
      B: 'Memperpendek papan bidang miring agar lebih curam',
      C: 'Memperbesar ketinggian bak truk pengangkut barang',
      D: 'Menambah massa beban drum di atas papan miring',
    },
    correctKey: 'A',
    explanation:
      'Memperpanjang lintasan bidang miring (s) memperbesar keuntungan mekanis KM = s / h sehingga lintasan menjadi lebih landai dan gaya F lebih kecil.',
  },
  {
    number: 29,
    question:
      'Alat pertukangan seperti kapak, pisau, paku, dan sekrup memanfaatkan prinsip dasar pesawat sederhana untuk membelah atau menyatukan benda keras, yaitu prinsip kerja ....',
    options: {
      A: 'Katrol tetap pengubah arah tarikan gaya',
      B: 'Bidang miring berbentuk baji dan ulir',
      C: 'Tuas jenis kedua dengan beban di tengah',
      D: 'Roda berporos seperti pada setir mobil',
    },
    correctKey: 'B',
    explanation:
      'Kapak, pisau, pahat, paku, dan ulir sekrup merupakan penerapan prinsip bidang miring karena memiliki sisi miring yang memperkecil gaya tekan.',
  },
  {
    number: 30,
    question:
      'Sebuah katrol bebas tunggal digunakan untuk mengangkat karung beras seberat 300 N. Karena keuntungan mekanis katrol bebas bernilai dua, besar gaya kuasa yang diperlukan untuk mengangkat karung tersebut adalah ....',
    options: {
      A: '300 Newton',
      B: '600 Newton',
      C: '150 Newton',
      D: '100 Newton',
    },
    correctKey: 'C',
    explanation:
      'Katrol bebas tunggal memiliki keuntungan mekanis KM = 2, sehingga gaya kuasa yang dibutuhkan adalah F = w / 2 = 300 / 2 = 150 N.',
  },
];
