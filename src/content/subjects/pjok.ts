import type { QuestionItem } from '../questions';

export const PJOK_QUESTIONS: QuestionItem[] = [
  {
    number: 1,
    question:
      'Permainan olahraga beregu yang bertujuan memasuki daerah pertahanan lawan untuk mencetak angka sekaligus mencegah lawan mencetak poin di daerah sendiri seperti bola basket dan sepak bola dikelompokkan sebagai ....',
    options: {
      A: 'Permainan net (net games)',
      B: 'Permainan invasi (invasion games)',
      C: 'Permainan lapangan (striking games)',
      D: 'Olahraga atletik nomor lompat jauh',
    },
    correctKey: 'B',
    explanation:
      'Bola basket, sepak bola, dan bola tangan termasuk permainan invasi karena menuntut regu menyerang area lawan untuk mencetak angka sambil menjaga area sendiri.',
  },
  {
    number: 2,
    question:
      'Dalam pertandingan bola basket resmi berstandar FIBA, jumlah pemain inti dari setiap regu yang berada di dalam lapangan permainan adalah ....',
    options: {
      A: 'Enam pemain utama tiap regu',
      B: 'Sebelas pemain utama tiap regu',
      C: 'Lima pemain utama tiap regu',
      D: 'Tujuh pemain utama tiap regu',
    },
    correctKey: 'C',
    explanation:
      'Sesuai aturan resmi FIBA dan PERBASI, setiap tim bola basket menurunkan 5 pemain inti di dalam lapangan.',
  },
  {
    number: 3,
    question:
      'Seorang pemain bola basket berhasil melakukan tembakan masuk ke dalam keranjang lawan dari luar garis busur berjarak 6,75 meter. Perolehan angka yang diberikan wasit untuk tembakan tersebut adalah ....',
    options: {
      A: 'Dua poin untuk regu penyerang',
      B: 'Satu poin untuk regu penyerang',
      C: 'Empat poin untuk regu penyerang',
      D: 'Tiga poin untuk regu penyerang',
    },
    correctKey: 'D',
    explanation:
      'Tembakan masuk dari luar garis busur tiga poin (jarak 6,75 m pada standar FIBA) bernilai 3 poin, dari dalam area bernilai 2 poin, dan lemparan bebas bernilai 1 poin.',
  },
  {
    number: 4,
    question:
      'Saat bertanding bola basket, Riko menghadapi penjagaan ketat dari pemain lawan bertubuh tinggi di depannya. Teknik operan yang paling efektif dilakukan Riko dengan cara memantulkan bola ke lantai pada jarak dua pertiga menuju rekan setimnya adalah ....',
    options: {
      A: 'Bounce pass (operan pantul)',
      B: 'Chest pass (operan setinggi dada)',
      C: 'Overhead pass (operan atas kepala)',
      D: 'Lay-up shoot (tembakan melayang)',
    },
    correctKey: 'A',
    explanation:
      'Bounce pass dilakukan dengan memantulkan bola ke lantai kira-kira dua pertiga jarak ke penerima agar melewati penjagaan lawan yang tinggi.',
  },
  {
    number: 5,
    question:
      'Teknik mengoper bola basket dengan cara memegang bola menggunakan kedua tangan di depan dada lalu mendorongnya lurus ke depan sehingga laju bola cepat dan akurat untuk jarak pendek adalah ....',
    options: {
      A: 'Bounce pass dengan memantulkan bola ke lantai',
      B: 'Chest pass (operan lurus dari depan dada)',
      C: 'Overhead pass dari atas belakang kepala',
      D: 'Jump shoot sambil melompat ke atas ring',
    },
    correctKey: 'B',
    explanation:
      'Chest pass merupakan operan dasar jarak pendek yang dilepaskan dari depan dada sehingga bola meluncur cepat, datar, dan akurat.',
  },
  {
    number: 6,
    question:
      'Ketika melakukan teknik menggiring bola (dribbling) dalam permainan bola basket agar bola tidak mudah direbut lawan dan arah serangan terlihat jelas, gerakan tangan dan pandangan mata yang benar adalah ....',
    options: {
      A: 'Memukul bola dengan telapak tangan terbuka sambil menunduk',
      B: 'Memegang bola dengan dua tangan sambil berlari cepat',
      C: 'Mendorong bola dengan jari-jari lentur dan pandangan ke depan',
      D: 'Menendang bola pelan menyusuri garis tepi lapangan',
    },
    correctKey: 'C',
    explanation:
      'Saat melakukan dribbling, bola didorong (bukan dipukul) menggunakan jari-jari dan bantalan telapak tangan dengan pandangan tetap menatap ke depan untuk membaca posisi kawan dan lawan.',
  },
  {
    number: 7,
    question:
      'Dalam permainan bola basket, gerakan memotong atau menghalangi jalur operan dan pergerakan pemain lawan untuk merebut penguasaan bola disebut ....',
    options: {
      A: 'Travelling (melangkah lebih dari dua langkah tanpa memantulkan bola)',
      B: 'Dribbling (memantulkan bola ke lantai secara terus-menerus)',
      C: 'Shooting (menembakkan bola ke arah ring lawan)',
      D: 'Intercepting (memotong jalur operan bola lawan)',
    },
    correctKey: 'D',
    explanation:
      'Intercepting adalah teknik bertahan berupa gerakan cepat memotong jalur operan bola lawan agar penguasaan bola beralih ke tim sendiri.',
  },
  {
    number: 8,
    question:
      'Permainan bola voli, bulu tangkis, dan tenis meja dikelompokkan ke dalam jenis permainan net karena memiliki ciri utama berupa ....',
    options: {
      A: 'Jaring pembatas tengah lapangan tanpa kontak fisik langsung',
      B: 'Kontak fisik langsung untuk merebut bola dari lawan',
      C: 'Satu keranjang sasaran tinggi di kedua ujung lapangan',
      D: 'Bak pasir khusus sebagai area pendaratan atlet',
    },
    correctKey: 'A',
    explanation:
      'Permainan net memisahkan area kedua tim menggunakan jaring pembatas (net) sehingga pemain tidak melakukan kontak fisik langsung saat bertanding.',
  },
  {
    number: 9,
    question:
      'Perhatikan tabel ukuran tinggi net bola voli resmi berstandar internasional FIVB berikut:\n\n| Kategori Pertandingan | Tinggi Net Resmi |\n| --- | --- |\n| Putra | ... meter |\n| Putri | ... meter |\n\nUkuran tinggi net resmi untuk kategori putra dan putri secara berurutan adalah ....',
    options: {
      A: '2,24 meter dan 2,43 meter',
      B: '2,43 meter dan 2,24 meter',
      C: '3,05 meter dan 2,50 meter',
      D: '2,00 meter dan 1,85 meter',
    },
    correctKey: 'B',
    explanation:
      'Menurut standar resmi FIVB dan PBVSI, tinggi net bola voli untuk kategori putra adalah 2,43 meter, sedangkan untuk kategori putri adalah 2,24 meter.',
  },
  {
    number: 10,
    question:
      'Seorang pemain bola voli menerima serangan smash keras dari lawan dengan merapatkan kedua lengan lurus di depan badan dan lutut ditekuk rendah. Perkenaan bola yang benar saat melakukan passing bawah adalah pada bagian ....',
    options: {
      A: 'Telapak tangan terbuka menghadap ke atas',
      B: 'Ujung jari-jari tangan di depan atas dahi',
      C: 'Lengan bawah di antara pergelangan tangan dan siku',
      D: 'Kepalan kedua tangan yang terkunci rapat',
    },
    correctKey: 'C',
    explanation:
      'Perkenaan bola pada teknik passing bawah harus mengenai bidang datar lengan bawah (proksimal di atas pergelangan tangan hingga mendekati siku) agar pantulan stabil.',
  },
  {
    number: 11,
    question:
      'Pemain bola voli yang bertugas khusus mengatur serangan dengan memberikan umpan bola tinggi dan akurat kepada smasher menggunakan teknik passing atas disebut ....',
    options: {
      A: 'Libero (pemain bertahan berseragam khusus)',
      B: 'Server (pemukul bola pertama dari luar garis akhir)',
      C: 'Blocker (penghadang pukulan smash di depan net)',
      D: 'Tosser atau set-upper (pengumpan utama tim)',
    },
    correctKey: 'D',
    explanation:
      'Tosser (setter/set-upper) berperan sebagai pengatur ritme serangan dengan menyajikan umpan matang bagi smasher (spiker).',
  },
  {
    number: 12,
    question:
      'Saat melakukan teknik passing atas dalam permainan bola voli, posisi jari-jari tangan dan perkenaan bola yang tepat adalah ....',
    options: {
      A: 'Jari-jari terbuka membentuk mangkuk di depan atas dahi',
      B: 'Kedua lengan diluruskan rapat di depan bawah badan',
      C: 'Telapak tangan mengepal rapat memukul bola keras',
      D: 'Punggung tangan diayunkan dari arah samping badan',
    },
    correctKey: 'A',
    explanation:
      'Passing atas dilakukan dengan membuka kedua telapak tangan dan jari-jari menyerupai mangkuk di depan atas dahi lalu mendorong bola memakai ruas ujung jari.',
  },
  {
    number: 13,
    question:
      'Pukulan pembuka permainan dalam bola voli yang dilakukan dari belakang garis akhir dengan melambungkan bola tinggi di atas depan kepala lalu memukulnya menggunakan telapak tangan terbuka adalah ....',
    options: {
      A: 'Servis bawah dengan ayunan tangan mengepal',
      B: 'Servis atas dengan memukul bola di atas kepala',
      C: 'Passing bawah untuk menerima bola servis rendah',
      D: 'Passing atas untuk mengumpan bola melambung tinggi',
    },
    correctKey: 'B',
    explanation:
      'Servis atas diawali dengan melambungkan bola di depan atas kepala kemudian memukulnya dengan telapak tangan terbuka mengarah ke bidang lapangan lawan.',
  },
  {
    number: 14,
    question:
      'Cabang olahraga atletik dijuluki sebagai "Mother of Sports" (ibu dari segala cabang olahraga) karena gerakan dasarnya mencerminkan aktivitas alami manusia sehari-hari, yaitu ....',
    options: {
      A: 'Renang, selam, dayung, dan layar',
      B: 'Tendang, tangkis, pukul, dan elak',
      C: 'Jalan, lari, lompat, dan lempar',
      D: 'Giring, oper, tembak, dan tangkap',
    },
    correctKey: 'C',
    explanation:
      'Atletik melatih gerak dasar alami manusia berupa berjalan, berlari, melompat, dan melempar yang menjadi fondasi banyak cabang olahraga lain.',
  },
  {
    number: 15,
    question:
      'Induk organisasi cabang olahraga atletik tingkat nasional di Indonesia yang bertugas membina atlet dan menyelenggarakan kejuaraan atletik adalah ....',
    options: {
      A: 'PERBASI (induk bola basket Indonesia)',
      B: 'PBVSI (induk bola voli Indonesia)',
      C: 'IPSI (induk pencak silat Indonesia)',
      D: 'PASI (Persatuan Atletik Seluruh Indonesia)',
    },
    correctKey: 'D',
    explanation:
      'Induk organisasi atletik nasional Indonesia adalah PASI (Persatuan Atletik Seluruh Indonesia), sedangkan induk dunianya adalah World Athletics.',
  },
  {
    number: 16,
    question:
      'Perhatikan tabel urutan tahapan teknik dasar dalam perlombaan lompat jauh berikut:\n\n| Urutan | Nama Tahapan | Tujuan Gerak |\n| --- | --- | --- |\n| 1 | Awalan (approach) | Membangun kecepatan lari maksimal |\n| 2 | ... | Mengubah kecepatan horizontal ke tolakan ke atas |\n| 3 | Melayang (flight) | Menjaga keseimbangan tubuh di udara |\n| 4 | Mendarat (landing) | Menjatuhkan tubuh ke depan di bak pasir |\n\nUrutan keempat tahapan lompat jauh dari awal hingga akhir yang tepat adalah ....',
    options: {
      A: 'Awalan, tolakan, melayang, dan mendarat',
      B: 'Tolakan, awalan, mendarat, dan melayang',
      C: 'Melayang, awalan, tolakan, dan mendarat',
      D: 'Mendarat, melayang, tolakan, dan awalan',
    },
    correctKey: 'A',
    explanation:
      'Keempat fase teknik dasar lompat jauh harus berurutan secara berkesinambungan: awalan -> tolakan (tumpuan) -> melayang di udara -> mendarat.',
  },
  {
    number: 17,
    question:
      'Saat melakukan tahapan tolakan (take-off) tepat di atas papan tumpuan lompat jauh, kaki yang digunakan untuk menolak dan ketentuan batas papan yang benar adalah ....',
    options: {
      A: 'Dua kaki bersamaan melompat tanpa awalan lari',
      B: 'Satu kaki terkuat tanpa melewati garis batas papan tumpuan',
      C: 'Satu kaki melewati garis plastisin papan tumpuan',
      D: 'Dua kaki melangkah bergantian di dalam bak pasir',
    },
    correctKey: 'B',
    explanation:
      'Tolakan lompat jauh wajib menggunakan satu kaki terkuat tepat di papan tumpuan dan tidak boleh menyentuh atau melewati garis batas plastisin agar lompatan dinyatakan sah.',
  },
  {
    number: 18,
    question:
      'Setelah menolak dari papan tumpuan lompat jauh, seorang pelompat menekuk kedua lututnya ke depan dada seperti posisi orang berjongkok di udara dengan kedua lengan diayun ke depan. Gaya melayang tersebut dinamakan ....',
    options: {
      A: 'Gaya menggantung (hang style)',
      B: 'Gaya berjalan di udara (walking in the air)',
      C: 'Gaya jongkok (tuck style)',
      D: 'Gaya menyamping membelakangi bak pasir',
    },
    correctKey: 'C',
    explanation:
      'Gaya jongkok (tuck style) ditandai dengan menekuk kedua lutut rapat ke depan dada menyerupai sikap berjongkok saat melayang di udara.',
  },
  {
    number: 19,
    question:
      'Pada gaya menggantung (hang style) dalam lompat jauh, sikap tubuh pelompat saat berada pada fase melayang di udara adalah ....',
    options: {
      A: 'Kedua lutut ditekuk rapat ke depan dada',
      B: 'Kaki melangkah bergantian seperti gerakan berlari',
      C: 'Badan membungkuk rapat menyentuh ujung jari kaki',
      D: 'Badan melenting ke belakang dengan kedua lengan terangkat ke atas',
    },
    correctKey: 'D',
    explanation:
      'Pada gaya menggantung (hang style), badan pelompat melenting ke belakang dengan kedua tangan diangkat ke atas dan kaki ditekuk ke belakang sebelum bersiap mendarat.',
  },
  {
    number: 20,
    question:
      'Ketika mendarat di bak pasir pada lompat jauh, pelompat harus menjatuhkan tubuh dan kedua lengan condong ke depan, bukan jatuh terduduk ke belakang, karena jarak lompatan diukur dari ....',
    options: {
      A: 'Bekas bagian tubuh yang paling dekat dengan papan tolakan',
      B: 'Bekas bagian tubuh yang paling jauh dari papan tolakan',
      C: 'Titik tengah garis lebar bak pasir pendaratan',
      D: 'Ujung jari tangan sebelum pelompat jatuh ke depan',
    },
    correctKey: 'A',
    explanation:
      'Dalam aturan resmi atletik, hasil jarak lompat jauh diukur dari tepi dalam papan tolakan ke bekas anggota tubuh (kaki, tangan, atau bokong) yang paling dekat dengan papan tolakan.',
  },
  {
    number: 21,
    question:
      'Seni beladiri tradisional asli budaya rumpun Melayu Nusantara yang memadukan pembelaan diri, olah tubuh, dan pembentukan karakter luhur adalah pencak silat. Induk organisasi pencak silat nasional dan internasional secara berurutan adalah ....',
    options: {
      A: 'PASI di Indonesia dan FIFA di tingkat internasional',
      B: 'IPSI di Indonesia dan PERSILAT di tingkat internasional',
      C: 'PBVSI di Indonesia dan FIVB di tingkat internasional',
      D: 'PERBASI di Indonesia dan FIBA di tingkat internasional',
    },
    correctKey: 'B',
    explanation:
      'Organisasi induk pencak silat di Indonesia adalah IPSI (Ikatan Pencak Silat Indonesia), sedangkan di tingkat dunia adalah PERSILAT (Persekutuan Pencak Silat Antarabangsa).',
  },
  {
    number: 22,
    question:
      'Pencak silat memiliki empat aspek utama yang saling berkaitan dalam pembinaan pesilat, yaitu aspek mental spiritual, aspek seni budaya, aspek beladiri, dan aspek ....',
    options: {
      A: 'Perdagangan untuk mencari keuntungan ekonomi',
      B: 'Pertanian untuk mengolah lahan persawahan',
      C: 'Olahraga untuk prestasi dan kebugaran jasmani',
      D: 'Pertambangan untuk menggali kekayaan alam',
    },
    correctKey: 'C',
    explanation:
      'Empat aspek nilai luhur dalam pencak silat meliputi mental spiritual, seni budaya, beladiri, dan olahraga.',
  },
  {
    number: 23,
    question:
      'Sikap menapakkan kedua kaki dengan posisi tertentu untuk memperkukuh tumpuan tubuh agar tidak mudah dijatuhkan saat menyerang maupun bertahan dalam pencak silat disebut ....',
    options: {
      A: 'Pola langkah untuk berpindah tempat serangan',
      B: 'Tangkisan untuk menahan serangan langsung lawan',
      C: 'Pukulan lurus yang mengarah ke sasaran depan',
      D: 'Kuda-kuda sebagai dasar tumpuan kekuatan kaki',
    },
    correctKey: 'D',
    explanation:
      'Kuda-kuda adalah posisi menapakkan kedua kaki untuk menjaga keseimbangan dan memperkukuh tumpuan tubuh pesilat.',
  },
  {
    number: 24,
    question:
      'Dalam pencak silat, pesilat membuka kedua kaki lebar ke samping sejajar lalu menekuk kedua lutut sehingga titik berat badan berada tepat di tengah. Sikap tersebut dinamakan ....',
    options: {
      A: 'Kuda-kuda tengah dengan berat badan seimbang',
      B: 'Kuda-kuda depan dengan kaki muka ditekuk',
      C: 'Kuda-kuda belakang dengan tumpuan kaki belakang',
      D: 'Kuda-kuda silang dengan kedua kaki menyilang',
    },
    correctKey: 'A',
    explanation:
      'Kuda-kuda tengah menempatkan kedua kaki terbuka sejajar ke samping dan kedua lutut ditekuk agar berat badan tertumpu merata di tengah.',
  },
  {
    number: 25,
    question:
      'Serangan menggunakan tangan dalam pencak silat dengan lintasan ayunan dari bawah ke atas mengarah ke ulu hati atau dagu lawan disebut ....',
    options: {
      A: 'Pukulan lurus dengan posisi kepalan menelungkup',
      B: 'Pukulan bandul (pukulan sengkol)',
      C: 'Pukulan tegak yang mengarah ke sendi bahu',
      D: 'Pukulan melingkar menuju pelipis samping',
    },
    correctKey: 'B',
    explanation:
      'Pukulan bandul atau sengkol dilancarkan dengan menekuk siku dan mengayunkan kepalan dari bawah ke atas mengarah ke ulu hati atau dagu.',
  },
  {
    number: 26,
    question:
      'Usaha pembelaan diri dalam pencak silat dengan cara mengadakan kontak langsung menggunakan lengan atau kaki untuk membendung serangan lawan agar tidak mengenai sasaran disebut ....',
    options: {
      A: 'Elakan dengan memindahkan sasaran tanpa sentuhan',
      B: 'Pola langkah untuk menggeser posisi berdiri',
      C: 'Tangkisan dengan menahan serangan secara kontak langsung',
      D: 'Kuda-kuda untuk memperkuat pijakan kaki',
    },
    correctKey: 'C',
    explanation:
      'Berbeda dengan hindaran/elakan yang tanpa sentuhan, tangkisan adalah teknik pembelaan dengan kontak langsung untuk membendung serangan lawan.',
  },
  {
    number: 27,
    question:
      'Perhatikan tabel jenis teknik tangkisan dasar pencak silat menurut standar IPSI berikut:\n\n| Jenis Tangkisan | Arah Gerakan Lengan | Bagian Sasaran yang Dilindungi |\n| --- | --- | --- |\n| Tangkisan dalam | Dari arah luar ke dalam badan | Dada dan ulu hati |\n| Tangkisan luar | Dari arah dalam ke luar badan | Dada dan sisi samping badan |\n| Tangkisan bawah | Dari arah atas ke bawah | Tungkai dan badan bagian bawah |\n| ... | Dari arah bawah ke atas | Bagian kepala dan muka |\n\nTeknik pembelaan ketika lawan melancarkan pukulan lurus ke arah kepala bagian atas sesuai tabel tersebut adalah ....',
    options: {
      A: 'Tangkisan bawah (dari atas ke bawah melindungi kaki)',
      B: 'Tangkisan dalam (dari arah luar ke dalam badan)',
      C: 'Tangkisan luar (dari arah dalam ke luar badan)',
      D: 'Tangkisan atas (dari bawah ke atas melindungi kepala)',
    },
    correctKey: 'D',
    explanation:
      'Tangkisan atas dilakukan dengan mengayunkan lengan dari bawah ke atas sejajar di atas dahi untuk melindungi kepala dari serangan.',
  },
  {
    number: 28,
    question:
      'Serangan kaki dalam pencak silat yang dilakukan dengan lintasan melengkung dari samping seperti sabit menggunakan punggung kaki disebut ....',
    options: {
      A: 'Tendangan sabit menggunakan perkenaan punggung kaki',
      B: 'Tendangan lurus menggunakan pangkal jari kaki',
      C: 'Tendangan T dengan posisi badan menyamping',
      D: 'Tendangan belakang dengan memutar badan penuh',
    },
    correctKey: 'A',
    explanation:
      'Tendangan sabit memiliki lintasan menyamping melengkung seperti bulan sabit dengan perkenaan pada punggung kaki.',
  },
  {
    number: 29,
    question:
      'Pada tendangan T dalam pencak silat, posisi tubuh pesilat menyamping dan tungkai diluruskan ke arah sasaran menggunakan bagian telapak kaki luar atau tumit sehingga tubuh membentuk huruf ....',
    options: {
      A: 'Huruf S dengan langkah berkelok',
      B: 'Huruf T dengan posisi tubuh menyamping',
      C: 'Huruf U dengan pola langkah melingkar',
      D: 'Huruf O dengan sikap badan membungkuk',
    },
    correctKey: 'B',
    explanation:
      'Tendangan T dinamakan demikian karena sikap tubuh yang menyamping dan tungkai penendang yang lurus ke samping membentuk huruf T.',
  },
  {
    number: 30,
    question:
      'Perubahan injakan kaki dari satu titik ke titik lain dalam pencak silat yang membentuk lintasan lurus, zig-zag, huruf U, segitiga, segi empat, atau huruf S disebut ....',
    options: {
      A: 'Kuda-kuda sebagai penopang berat badan diam',
      B: 'Tangkisan sebagai penahan pukulan ke arah dada',
      C: 'Pola langkah pengatur jarak dan sudut serangan',
      D: 'Tendangan sebagai serangan terhadap sasaran tubuh lawan',
    },
    correctKey: 'C',
    explanation:
      'Pola langkah mengatur perubahan injakan kaki membentuk lintasan lurus, zig-zag, huruf U, segitiga, segi empat, maupun huruf S untuk mendekati atau menghindar dari lawan.',
  },
];
