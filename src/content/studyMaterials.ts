import type { SubjectStudyMaterial } from '../types';

export const STUDY_MATERIALS: Record<string, SubjectStudyMaterial> = {
  'bahasa-indonesia': {
    subjectId: 'bahasa-indonesia',
    curriculumTag: 'Kurikulum Merdeka · Bahasa Indonesia Kelas VIII Semester Ganjil',
    overview:
      'Menguasai tiga bab pokok semester ganjil sesuai Buku Siswa Bahasa Indonesia SMP Kelas VIII Kemendikbudristek & Modul MGMP Sidoarjo: Bab 1 Menulis Teks Laporan Hasil Observasi (LHO), Bab 2 Membuat Iklan, Slogan, dan Poster, serta Bab 3 Menulis Artikel Ilmiah Populer beserta kaidah kebahasaan EYD V, kalimat fakta-opini, perbandingan, analogi, dan metode pengumpulan data.',
    sources: [
      {
        title: 'Buku Siswa Bahasa Indonesia SMP/MTs Kelas VIII Kurikulum Merdeka',
        publisher: 'Kemendikdasmen · Sistem Informasi Perbukuan Indonesia (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Cara Membuat Teks Laporan Hasil Observasi & Kaidah Kebahasaannya',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/cara-membuat-teks-laporan-hasil-observasi-dan-kaidah-kebahasaannya',
      },
      {
        title: 'Pengertian Teks Iklan, Slogan, Poster dan Contohnya',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/pengertian-teks-iklan-dan-contohnya',
      },
      {
        title: 'Pengertian Artikel Ilmiah Populer dan Ciri-Cirinya',
        publisher: 'Kompas.com Skola',
        url: 'https://www.kompas.com/skola/read/2023/11/08/033000569/pengertian-artikel-ilmiah-populer-dan-ciri-cirinya',
      },
    ],
    sections: [
      {
        id: 'bind-1',
        chapterTitle: 'Bab 1: Menulis Teks Laporan Hasil Observasi (LHO)',
        summaryPoints: [
          'Teks Laporan Hasil Observasi (LHO) adalah teks yang memaparkan fakta-fakta tentang suatu objek pengamatan (hewan, tumbuhan, lingkungan, benda, atau kegiatan sosial) secara apa adanya tanpa campur tangan opini pribadi penulis.',
          'Tabel Struktur Baku & Ciri Kebahasaan Teks LHO:\n| Bagian Struktur | Pengertian Resmi Kemendikbud | Ciri-Ciri & Karakteristik | Penanda Kebahasaan & Contoh Soal SAS |\n| --- | --- | --- | --- |\n| 1. Pernyataan Umum (Definisi Umum) | Bagian pembuka yang mengenalkan objek pengamatan secara menyeluruh dan klasifikasinya | Berisi definisi objek, nama ilmiah, dan pengelompokan umum; berada di paragraf pertama | Menggunakan kata kopula: adalah, merupakan, ialah, yaitu. Contoh: "Lele adalah salah satu jenis ikan air tawar bertunas sungut..." |\n| 2. Deskripsi Bagian | Bagian isi yang merinci ciri fisik, organ, perilaku, habitat, atau bagian-bagian objek secara spesifik | Objektif, mendetail, faktual, memuat ukuran angka nyata atau pengamatan fisik langsung | Kata sifat, frasa nomina, kata penjelas ukuran. Contoh: "Pohon mangga memiliki tinggi batang 2,4 meter dengan daun hijau tua." |\n| 3. Deskripsi Manfaat / Simpulan | Bagian penutup yang menjelaskan kegunaan atau nilai guna objek bagi kehidupan (bersifat opsional) | Menutup laporan dengan paparan fungsi praktis tanpa memuat penilaian berlebihan/opini | Kata penanda fungsi: bermanfaat untuk, berguna sebagai, berfungsi. Contoh: "Lidah buaya bermanfaat sebagai pelembap alami kulit." |',
          'Tabel Komparasi Jenis Data, Paragraf, & Kaidah EYD V:\n| Unsur / Aspek | Pengertian | Ciri-Ciri Utama | Contoh Nyata dalam Soal SAS |\n| --- | --- | --- | --- |\n| Data Kuantitatif | Data hasil observasi berupa angka/ukuran terukur | Dapat dihitung dengan satuan pasti (meter, kg, derajat, persen) | Panjang ekor 32 sentimeter, berat 4,2 kg, suhu 32°C |\n| Data Kualitatif | Data hasil observasi berupa sifat, mutu, atau wujud fisik | Dinyatakan lewat kata deskriptif warna, bentuk, atau tekstur | Daun hijau tua berujung runcing, kulit bersisik kasar |\n| Paragraf Deduktif | Paragraf yang gagasan utamanya terletak di awal paragraf | Diawali kalimat topik umum lalu diikuti kalimat-kalimat pengembang khusus | Kalimat pertama memuat inti masalah, kalimat berikutnya rincian |\n| Paragraf Induktif | Paragraf yang gagasan utamanya terletak di akhir paragraf | Diawali rincian bukti/fakta khusus lalu ditutup kalimat simpulan di akhir | Rincian meja, rak buku, lampu terang disimpulkan: "Ruang perpustakaan itu sangat nyaman." |\n| Kaidah EYD V: Huruf Miring | Penulisan kata asing dan kata bahasa daerah | Kata yang belum diserap baku ke dalam KBBI wajib dicetak miring | Belajar secara *online*, memetik buah *gedhang* kepok |\n| Kaidah EYD V: Tanda Baca | Aturan pemakaian tanda koma (,) dan titik dua (:) | Koma dipakai sebelum konjungsi pertentangan; titik dua sesudah pernyataan lengkap | "...hari Senin, tetapi hujan deras..."; "Menyiapkan perlengkapan berikut: buku, pensil, dan mistar." |',
        ],
        formulasOrRules: [
          'Hindari Opini Subjektif: LHO harus 100% fakta terukur. Kata bernada perasaan seperti "paling istimewa", "sangat menakjubkan", atau "terasa nikmat" adalah OPINI dan tidak boleh masuk ke LHO.',
          'Pembeda Deskripsi vs Eksposisi: Paragraf deskripsi melukiskan bentuk fisik seolah pembaca melihat langsung; eksposisi memaparkan fakta/data informasi dan fungsi secara ilmiah.',
        ],
        keyExamples: [
          'Kalimat FAKTA LHO: "Sepeda motor memiliki dua roda berdiameter 17 inci dan kapasitas tangki 4,2 liter." (Objektif & Terukur).',
          'Kalimat OPINI (Bukan LHO): "Pohon mangga kakek di Sidoarjo adalah tanaman paling indah di dunia." (Subjektif/Perasaan).',
        ],
        thinkingPattern:
          'Saat menemukan soal LHO, eliminasi opsi yang memuat kata emosional atau pujian subjektif ("paling bagus", "terhebat"). Cari opsi yang memiliki angka pengukuran kuantitatif atau ciri fisik objektif.',
        speechText:
          'Bab satu Bahasa Indonesia membahas Teks Laporan Hasil Observasi. Teks LHO wajib objektif dan faktual. Strukturnya terdiri atas pernyataan umum dengan kopula adalah, deskripsi bagian yang merinci fisik, dan deskripsi manfaat. Ingat kaidah EYD V: istilah asing dan daerah wajib cetak miring, tanda koma wajib sebelum kata tetapi, dan titik dua dipakai setelah pernyataan lengkap sebelum perincian.',
      },
      {
        id: 'bind-2',
        chapterTitle: 'Bab 2: Membuat Iklan, Slogan, dan Poster',
        summaryPoints: [
          'Teks persuasi memadukan bahasa verbal dan visual untuk memengaruhi pembaca atau khalayak agar melakukan tindakan tertentu, membeli barang/jasa, atau mendukung gerakan sosial.',
          'Tabel Komparasi Iklan, Slogan, dan Poster:\n| Jenis Media | Pengertian Resmi Kemendikbud | Ciri-Ciri & Karakteristik | Unsur Dominan | Tujuan Utama & Contoh Nyata |\n| --- | --- | --- | --- | --- |\n| Iklan Komersial | Pemberitahuan yang membujuk khalayak tentang barang/jasa untuk menarik minat beli | Memuat keunggulan produk, promo potongan harga, kontak pemesanan, dan ilustrasi produk | Kata, gambar, gerak, dan suara | Menjual produk demi keuntungan ekonomi. Contoh: "Sepatu Lari Ringan, Diskon 25% Khusus Akhir Pekan Ini!" |\n| Iklan Nonkomersial (Layanan Masyarakat) | Iklan yang dibuat lembaga pemerintah/sosial untuk mengajak kepedulian publik | Bebas dari unsur keuntungan uang, berfokus pada masalah lingkungan, kesehatan, atau pendidikan | Kata, gambar, dan ajakan moral | Mengajak kesadaran bersama. Contoh: "Ayo Menanam Satu Pohon di Halaman Rumah demi Udara Bersih!" |\n| Slogan | Kalimat atau rangkaian perkataan pendek yang mencolok dan mudah diingat | Kalimat singkat, padat makna, berirama indah, tidak mengandalkan gambar besar | Kata-kata padat (semboyan) | Menegaskan prinsip atau visi gerakan. Contoh: "Sekolah Sehat, Generasi Hebat, Masa Depan Kuat." |\n| Poster | Plakat berupa gambar dan kata-kata yang ditempel di dinding atau tempat umum | Desain visual mencolok, perpaduan warna kontras, teks singkat, terbaca dari jarak jauh | Ilustrasi gambar dominan + teks singkat | Menyampaikan imbauan cepat di ruang publik mading sekolah. Contoh: Poster ajakan buang sampah pada tempatnya |',
          'Tabel Kaidah Kebahasaan Teks Persuasi & Iklan:\n| Kaidah Bahasa | Pengertian | Ciri-Ciri Penanda | Contoh Kalimat dalam Soal SAS |\n| --- | --- | --- | --- |\n| Kalimat Persuasif | Kalimat yang bertujuan membujuk atau mengajak pembaca secara halus dan sukarela | Menggunakan kata ajakan pembuka: "Yuk", "Mari", "Ayo" | "Yuk, biasakan membaca buku minimal 15 menit setiap hari sebelum tidur!" |\n| Kalimat Imperatif Perintah | Kalimat yang memuat instruksi atau keharusan bertindak secara tegas | Menggunakan kata kerja berpartikel "-lah" dan diakhiri tanda seru (!) | "Buanglah sampah pada tempatnya demi menjaga saluran air tetap lancar!" |\n| Kalimat Imperatif Larangan | Kalimat yang melarang suatu perbuatan yang merugikan | Menggunakan kata larangan "Jangan" atau "Dilarang" serta diakhiri tanda seru (!) | "Jangan bermain gawai terlalu larut malam!" |\n| Bahasa Iklan Efektif | Gaya penulisan pesan komersial | Ringkas, persuasif, jujur tanpa manipulasi, dan berorientasi pada kebutuhan konsumen | Menyajikan solusi praktis dan keunggulan nyata produk |',
        ],
        formulasOrRules: [
          'Tahapan Merancang Poster: (1) Menentukan topik dan tujuan kampanye → (2) Menentukan sasaran pembaca → (3) Merumuskan pesan kunci singkat → (4) Menyusun tata letak gambar dan tipografi yang kontras dan serasi.',
          'Pembeda Cepat Slogan vs Poster: Slogan berfokus pada kekuatan untaian kalimat pendek penuh semangat tanpa gambar; Poster mengutamakan kekuatan visual gambar mencolok yang dipadukan teks ringkas di dinding.',
        ],
        keyExamples: [
          '"Mari bersama menjaga kelestarian sungai di Sidoarjo!" → Kalimat persuasif (kata kunci: Mari).',
          '"Tertiblah berlalu lintas demi keselamatan bersama!" → Kalimat imperatif perintah (kata kunci: partikel -lah dan tanda seru !).',
        ],
        thinkingPattern:
          'Periksa bentuk fisiknya: jika hanya kalimat pendek penuh rima tanpa gambar = Slogan; jika berupa selebaran bergambar di mading = Poster; jika menawarkan produk dagang bertanda diskon = Iklan Komersial; jika ajakan hemat listrik dinas = Iklan Nonkomersial.',
        speechText:
          'Bab dua membahas Iklan, Slogan, dan Poster. Poster memadukan gambar mencolok dan teks ringkas untuk dipajang di tempat umum. Slogan mengutamakan kalimat pendek yang mudah diingat. Iklan komersial mencari keuntungan penjualan, sedangkan iklan nonkomersial mengajak kepedulian sosial. Kalimat persuasif memakai kata yuk atau mari, sedangkan imperatif memakai partikel lah atau kata larangan jangan.',
      },
      {
        id: 'bind-3',
        chapterTitle: 'Bab 3: Menulis Artikel Ilmiah Populer',
        summaryPoints: [
          'Artikel Ilmiah Populer adalah karya tulis yang memuat gagasan ilmu pengetahuan berdasarkan fakta dan penelitian, tetapi ditulis dengan bahasa yang ringan, komunikatif, dan mudah dipahami oleh pembaca umum di media massa.',
          'Tabel Perbedaan Fakta, Opini, Perbandingan, dan Analogi:\n| Konsep Kebahasaan | Pengertian Resmi Kemendikbud | Ciri-Ciri & Karakteristik | Contoh Nyata dalam Soal SAS |\n| --- | --- | --- | --- |\n| Fakta | Pernyataan tentang peristiwa nyata yang benar-benar terjadi dan dapat dibuktikan kebenarannya | Memuat angka kuantitatif, data riset resmi, tanggal, tempat, dan bersifat objektif universal | "Berdasarkan data dinas kebersihan, sampah sisa makanan menyumbang sekitar 40% volume sampah rumah tangga." |\n| Opini | Pendapat, pemikiran, pandangan, atau penilaian subjektif seseorang mengenai suatu hal | Memuat kata anjuran atau dugaan: sebaiknya, menurut saya, seharusnya, mungkin, paling | "Sebaiknya setiap keluarga mengolah sampah organik menjadi kompos sejak dini." |\n| Kalimat Perbandingan | Kalimat yang membandingkan dua hal setara secara langsung | Menggunakan kata penghubung komparasi: lebih ... daripada, berbeda dengan, sama seperti | "Membaca buku cetak memberikan ketenangan lebih mendalam daripada sekadar menggulir layar ponsel." |\n| Kalimat Analogi | Kalimat yang membandingkan dua hal berbeda kategori berdasarkan kemiripan fungsi secara kiasan | Menggunakan kata pembanding kias: ibarat, bagaikan, laksana, seumpama, bak | "Jaringan pembuluh darah di tubuh manusia ibarat jalan raya yang menyalurkan pasokan ke seluruh kota." |\n| Relasi Makna Kata | Hubungan kesamaan atau perlawanan arti kata | Sinonim = persamaan arti kata; Antonim = perlawanan arti kata | Sinonim "peserta didik" = siswa; Antonim "inklusif" = eksklusif |',
          'Tabel Tiga Metode Pengumpulan Data Ilmiah Populer:\n| Metode Pengumpulan Data | Pengertian | Ciri & Langkah Pelaksanaan | Etika & Keunggulan |\n| --- | --- | --- | --- |\n| 1. Wawancara | Tanya jawab lisan langsung dengan narasumber ahli atau saksi | Menyiapkan daftar pertanyaan terstruktur, alat perekam/catatan, menentukan janji temu | Berbahasa santun, tidak memotong pembicaraan, memperoleh informasi mendalam dari pakar |\n| 2. Kuesioner (Angket) | Daftar pertanyaan tertulis yang dibagikan kepada banyak responden | Responden mengisi jawaban tertulis secara serentak (kuesioner terbuka atau tertutup) | Efektif menjangkau sampel ratusan siswa/responden dalam waktu singkat untuk data statistik |\n| 3. Membaca Tulisan Orang Lain (Studi Pustaka) | Menelaah artikel jurnal, buku referensi, laporan riset, atau ensiklopedia resmi | Mengutip data atau teori ahli dan mencantumkan sumber rujukan secara jujur | Memperkuat landasan teori tulisan tanpa harus melakukan survei lapangan dari nol |',
        ],
        formulasOrRules: [
          'Rumus Membedakan Perbandingan vs Analogi: Jika kedua objek setara (buku cetak vs ponsel) gunakan "lebih ... daripada" (Perbandingan); jika membandingkan dua objek berbeda alam secara metaforik (pembuluh darah vs jalan raya) gunakan "ibarat/bagaikan" (Analogi).',
          'Rumus Membedakan Fakta vs Opini: Fakta = ada angka data lembaga resmi / rekaman peristiwa nyata; Opini = kata saran/subjektif (menurut saya, sebaiknya, paling indah).',
        ],
        keyExamples: [
          'Kalimat Fakta: "SMP Negeri 1 Sidoarjo memiliki 32 ruang kelas berpendingin udara." (Dapat diverifikasi).',
          'Kalimat Opini: "Belajar di perpustakaan sekolah adalah kegiatan paling menyenangkan di dunia." (Penilaian pribadi).',
        ],
        thinkingPattern:
          'Untuk soal Fakta vs Opini, cari kata "sebaiknya/menurut" untuk mendeteksi Opini, dan cari angka data terukur untuk mendeteksi Fakta. Untuk Perbandingan cari kata "daripada", untuk Analogi cari kata "ibarat/bagaikan".',
        speechText:
          'Bab tiga membahas Artikel Ilmiah Populer, yaitu karya tulis ilmu pengetahuan dengan gaya bahasa santai dan komunikatif. Bedakan fakta yang memuat data angka dengan opini yang memuat saran seperti sebaiknya atau menurut saya. Kenali tiga cara pengumpulan data yaitu wawancara narasumber, kuesioner angket tertulis, dan studi pustaka membaca tulisan orang lain. Kalimat perbandingan memakai lebih daripada, sedangkan kalimat analogi memakai kiasan ibarat atau bagaikan.',
      },
    ],
  },

  'bahasa-inggris': {
    subjectId: 'bahasa-inggris',
    curriculumTag: 'Kurikulum Merdeka · English Grade 8 Odd Semester',
    overview:
      'Mastering Grade 8 English competencies based on the official textbook English for Nusantara (Kemendikbudristek) and Sidoarjo English teacher modules: Unit 1 Short Messages, Asking/Giving Opinion & Simple Past Tense (Recount Text Chapter 1 Celebrating Independence Day), Unit 2 Shopping Lists (Countable/Uncountable Nouns & Quantifiers), and Unit 3 Procedure Text (Sidoarjo local wisdom Udeng Pacul Gowang) & Greeting Cards.',
    sources: [
      {
        title: 'Buku Siswa English for Nusantara SMP/MTs Kelas VIII Kurikulum Merdeka',
        publisher: 'Kemendikdasmen · Sistem Informasi Perbukuan Indonesia (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Mengenal Greeting Card: Pengertian, Struktur, dan Contohnya',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/mengenal-greeting-card-dan-contohnya',
      },
      {
        title: 'Perbedaan Countable Noun dan Uncountable Noun Beserta Quantifiers',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/countable-noun-dan-uncountable-noun',
      },
      {
        title: 'Simple Past Tense: Pengertian, Rumus, dan Contoh Kalimat',
        publisher: 'Kompas.com Skola',
        url: 'https://www.kompas.com/skola/read/2023/02/10/080000069/simple-past-tense-pengertian-rumus-dan-contoh-kalimat',
      },
    ],
    sections: [
      {
        id: 'bing-1',
        chapterTitle: 'Unit 1: Short Messages, Asking/Giving Opinion & Simple Past Tense',
        summaryPoints: [
          'A Short Message is a brief functional text sent digitally or on paper when direct conversation is not possible. Interpersonal expressions allow students to ask and deliver polite viewpoints during group projects.',
          'Table of Short Message Components & Communicative Functions:\n| Text Element / Function | Definition & Official Purpose | Characteristics & Clue Words | Example Sentences in SAS Exams |\n| --- | --- | --- | --- |\n| Receiver | The person to whom the message is sent | Written at the top: "To: ...", "Dear ...", "Hi ..." | "To: Mom", "Dear Anton", "Hi Dika" |\n| Message Body | The core communicative purpose of the note | Clue verbs: to remind, to inform, to postpone, to invite, to apologize | "Don\'t forget to bring our group poster tomorrow morning!" (Purpose: To remind) |\n| Sender | The person who writes and sends the message | Signed at the bottom: "Love, ...", "Regards, ...", "— Name" | "Love, Tari", "Best regards, Bayu", "— Citra" |\n| Asking Opinion | Inquiring what others think about a topic | Question pattern using think / feel | "What do you think about planting more trees?", "How do you feel about the trip?" |\n| Giving Opinion | Expressing a personal viewpoint politely | Sentence starter: In my opinion, I think that | "In my opinion, it makes the schoolyard cooler and cleaner." |\n| Expressing Agreement | Sharing the same viewpoint with valid reasoning | Words: I agree with you, That sounds great | "I agree with you because songs help us remember vocabulary easily." |\n| Polite Disagreement | Stating a differing view with respectful tone | Polite refusal: I don\'t think that idea works | "I don\'t think that idea works because the venue is too small." |\n| Hesitation / Doubt | Expressing uncertainty before making decisions | Words: I\'m not sure about that, I doubt it | "I\'m not sure about that because some drinks still require straws." |',
          'Table of Simple Past Tense (Recount Text — English for Nusantara Chapter 1):\n| Sentence Form | Grammatical Structure / Formula | Characteristics & Time Markers | Example Sentences in Real Exams |\n| --- | --- | --- | --- |\n| Verbal Positive (+) | Subject + Verb 2 (V2) + Object/Complement | Uses past action verb; Time markers: yesterday, last week, two days ago, in 2023 | "Yesterday morning, Galang participated in the Independence Day parade in Sidoarjo." |\n| Verbal Negative (-) | Subject + did not (didn\'t) + Verb 1 (Base Form) | Verb returns to base form V1 after auxiliary "did not" | "We did not (didn\'t) visit the museum last Saturday." |\n| Verbal Question (?) | Did + Subject + Verb 1 (Base Form) + ? | Begins with Did; Verb returns to base form V1 | "Did you join the marble-in-spoon race yesterday?" |\n| Nominal Sentence | Subject + was (I/He/She/It) / were (You/We/They) + Adj/Noun | Uses past linking verb was/were instead of action verbs | "I was very excited when our school won the speech contest." |\n| Regular Verbs | Base verb + -ed / -d | Fixed spelling pattern: visit → visited, clean → cleaned | "They cleaned the classroom yesterday afternoon." |\n| Irregular Verbs | Verbs with unique past form changes | Completely changes form: go → went, see → saw, win → won, buy → bought | "Dina bought two notebooks at the bookstore." |',
        ],
        formulasOrRules: [
          'Simple Future modal "will" (contraction "I\'ll"): indicates a future plan or immediate promise ("I\'ll be home soon" = I will return home shortly).',
          'Past Tense Golden Rule: After "did" or "didn\'t", NEVER use Verb 2! Always return to the base verb Verb 1 ("She didn\'t go", NOT "She didn\'t went").',
        ],
        keyExamples: [
          '"Hi Dika, don\'t forget to bring our group poster tomorrow!" → Communicative purpose: To remind Dika.',
          '"Our badminton practice this afternoon is postponed until Friday." → Meaning: The practice is rescheduled to Friday.',
        ],
        thinkingPattern:
          'For short message questions, look at the top line for receiver, bottom line for sender, and key verbs (remind, postpone, apologize) for the communicative purpose. For past events, check for yesterday/last week and verify Verb 2 in positive statements.',
        speechText:
          'Unit one covers Short Messages, Asking and Giving Opinion, and Simple Past Tense. In short messages, the top line is the receiver and the bottom name is the sender. Use In my opinion to share ideas and I agree to confirm them. Simple Past Tense uses Verb 2 for positive sentences and did not plus Verb 1 for negative sentences with time markers like yesterday or last week.',
      },
      {
        id: 'bing-2',
        chapterTitle: 'Unit 2: Shopping List, Countable/Uncountable Nouns & Quantifiers',
        summaryPoints: [
          'Shopping lists organize kitchen ingredients and grocery quantities using accurate quantifiers, partitive measurement containers, and proper noun categorization.',
          'Table of Countable vs Uncountable Nouns & Quantifiers:\n| Noun Classification | Definition Resmi Kemendikbud | Grammatical Characteristics | Question Words & Quantifiers | Examples & Partitive Containers |\n| --- | --- | --- | --- | --- |\n| Countable Nouns (Kata Benda Dapat Dihitung) | Items that can be counted individually using whole numbers (1, 2, 3...) | Has singular and plural forms (adds -s/-es); Can be preceded by a / an | Question: How many ...? (Plural); Positive: some, several, a few; Negative/Interrogative: any | eggs (1 dozen = 12 eggs), carrots, apples, bottles of milk, loaves of bread |\n| Uncountable Nouns (Kata Benda Tak Dapat Dihitung) | Substances, liquids, or grains that cannot be counted as separate individual units | Has NO plural form (never adds -s); Cannot use a / an directly; Takes singular verb (There is) | Question: How much ...?; Positive: some, a little; Negative/Interrogative: any | sugar, flour, cooking oil, butter, milk, salt, rice, garlic, cheese |\n| Partitive Measurement Units | Container or portion words that turn uncountable mass into countable units | Follows formula: a [container] of [uncountable noun] | Turns uncountable items into countable units for shopping lists | a loaf of bread, a bunch of spinach, a jar of jam, a bar of chocolate, a bottle of oil |',
          'Table of Existence Sentences (There is vs There are):\n| Sentence Polarity | Countable Plural Nouns | Uncountable Mass Nouns | Example Sentences in SAS Exams |\n| --- | --- | --- | --- |\n| Positive Statement (+) | There are + plural noun + (some/number) | There is + uncountable noun + (some) | "There are three loaves of bread on the counter." / "There is some sugar." |\n| Negative Statement (-) | There are not (aren\'t) + any + plural noun | There is not (isn\'t) + any + uncountable noun | "There aren\'t any carrots left." / "There isn\'t any butter in the bowl." |\n| Interrogative (?) | Are there + any + plural noun? | Is there + any + uncountable noun? | "Are there any eggs?" / "Is there any flour in the kitchen?" |',
        ],
        formulasOrRules: [
          'The Rule of Some vs Any: Use "some" in positive declarative sentences ("We have some sugar"); use "any" in negative sentences ("We don\'t have any garlic") and questions ("Do you have any apples?").',
          'Conversion Formula: 1 dozen (selusin) = 12 pieces/items ("1 dozen eggs" = 12 eggs).',
        ],
        keyExamples: [
          '"How many bottles of milk do we have?" (Bottles are countable plural → How many).',
          '"How much flour do we need to bake the cake?" (Flour is uncountable → How much).',
        ],
        thinkingPattern:
          'Ask two quick check questions: (1) Can I count it 1, 2, 3? Yes = Countable (How many, several); No = Uncountable (How much, a little). (2) Is the sentence negative or a question? If yes, always choose "any"!',
        speechText:
          'Unit two covers Shopping Lists, Countable and Uncountable Nouns, and Quantifiers. Use How many for countable nouns like bottles or eggs, and How much for uncountable nouns like flour or oil. Remember that one dozen equals twelve items. Use some in positive statements and any in negative sentences or questions.',
      },
      {
        id: 'bing-3',
        chapterTitle: 'Unit 3: Procedure Text & Greeting Cards',
        summaryPoints: [
          'Procedure text outlines sequential steps to accomplish a task or craft a cultural product. Greeting cards build interpersonal appreciation, well wishes, and empathy for social life events.',
          'Table of Procedure Text Structure & Language Features (Sidoarjo Local Wisdom):\n| Text Feature / Structure | Definition & Pedagogical Purpose | Grammatical Characteristics | Example in Sidoarjo "Udeng Pacul Gowang" Craft |\n| --- | --- | --- | --- |\n| 1. Goal / Aim | Stating the objective of what is going to be made or operated | Clearly stated in the main title using "How to make/use..." | "How to Make Udeng Pacul Gowang (Traditional Sidoarjo Batik Headwear)" |\n| 2. Materials & Tools | Listing ingredients, components, or instruments needed | Bulleted list of nouns with quantities and specifications | "Batik cloth (motif Udang-Bandeng), cardboard, scissors, fabric glue, needle and thread" |\n| 3. Steps / Methods | Step-by-step chronological directions to complete the goal | Sequential paragraphs or numbered steps using imperative sentences | "First, fold the batik cloth into a triangle. Second, attach the cardboard..." |\n| Imperative Base Verbs | Action command verbs instructing the reader directly | Must begin with base verb Verb 1 (V1) without -ing or -ed | "Fold the cloth neatly", "Cut the pattern", "Glue the edges", "Tie the back straps" |\n| Sequence Connectors | Signal words connecting steps in correct time order | Placed at the very start of instructions | First, Second, Next, Then, After that, Finally (marks the last step) |\n| Cultural Significance | Local wisdom value in Sidoarjo curriculum | Symbolic representation of cultural values | The shape of Udeng Pacul Gowang represents hard work (pacul/hoe) and humility |',
          'Table of Greeting Card Classification & Generic Structure:\n| Card Type | Social Occasion & Purpose | Key Wish / Hope Expressions | Structural Elements (Receiver, Body, Sender) |\n| --- | --- | --- | --- |\n| Congratulations Card | Expressing joy for achievements (winning contest, graduation) | "Congratulations on winning first place!", "Happy Graduation! Wish you great success!" | Top: "Dear Rafi," · Body: Achievement wish · Bottom: "Best regards, Dita" |\n| Get Well Card | Showing sympathy and wishing speedy recovery for someone ill | "Get well soon!", "Wishing you a speedy recovery and plenty of rest!" | Top: "Dear Maya," · Body: Health prayer · Bottom: "Your classmate, Sinta" |\n| Appreciation Card | Expressing gratitude to parents or teachers on special days | "Happy Mother\'s Day! Thank you for always caring for us. May God bless you." | Top: "Dear Grandma," · Body: Love and prayer · Bottom: "Love, Your Granddaughter" |\n| Condolence Card | Conveying heartfelt sympathy to someone facing bereavement | "Please accept our deepest condolences and sympathy for your loss." | Top: "Dear Bayu," · Body: Condolence prayer · Bottom: "From all of us in Class 8B" |',
        ],
        formulasOrRules: [
          'Procedure Grammar Rule: Every instruction MUST start with Verb 1 ("Fold the batik paper"), NEVER start with V-ing ("Folding...") or past tense ("Folded...").',
          'Greeting Card Triad: Receiver (at top with "Dear..."), Body (containing the occasion and a sincere wish/prayer like "May God bless you"), Sender (at bottom with "Sincerely / Love").',
        ],
        keyExamples: [
          '"First, fold the batik cloth neatly into a triangle." → Imperative sentence starting with base verb "fold".',
          '"Finally, let the glue dry so the udeng is ready to wear." → The sequence connector "Finally" marks the final step.',
        ],
        thinkingPattern:
          'In Procedure Text questions, ensure command verbs use base verb V1 and match sequence words (First → Next → Finally). In Greeting Card questions, pair the social situation (sick = Get well; winning = Congratulations; passed away = Condolence) to the right wish.',
        speechText:
          'Unit three covers Procedure Text and Greeting Cards. Procedure texts describe Goal, Materials, and Steps using imperative base verbs like fold and cut with sequence words like First, Next, and Finally. Udeng Pacul Gowang is a famous Sidoarjo craft. Greeting cards have Receiver, Body with a wish or prayer, and Sender. Match congratulations for winning, get well soon for sickness, and condolences for loss.',
      },
    ],
  },

  'bahasa-jawa': {
    subjectId: 'bahasa-jawa',
    curriculumTag: 'Mulok Provinsi Jawa Timur & Modul Sidoarjo · Kelas VIII Semester Ganjil',
    overview:
      'Nyinaoni materi pepak Basa Jawa SMP Kelas VIII Semester Ganjil adhedhasar Modul Kabupaten Sidoarjo lan buku resmi Kirtya Basa (Dinas Pendidikan Provinsi Jawa Timur): Bab 1 Teks Pawarta & Paramasastra Ukara Tanduk-Tanggap, Bab 2 Tembang Macapat Pangkur & Kawruh Tembung Garba, Bab 3 Wewaton Panulisan Aksara Jawa Ejaan Sriwedari, sarta Bab 4 Teks Cerkak, Unggah-Ungguh Basa, lan Kawruh Basa Paribasan.',
    sources: [
      {
        title: 'Buku Kirtya Basa Kelas VIII SMP/MTs',
        publisher: 'Dinas Pendidikan Provinsi Jawa Timur',
        url: 'https://www.kemdikbud.go.id/',
      },
      {
        title: 'Materi Pawarta Basa Jawa Kelas 8 (Pengertian, Unsur, Ciri)',
        publisher: 'Guru Spensaka',
        url: 'https://www.guruspensaka.com/2020/09/pawarta-basa-jawa-kelas-8.html',
      },
      {
        title: 'Tembang Macapat Pangkur: Paugeran, Watak, dan Maknanya',
        publisher: 'Pusat Studi Javanologi Universitas Sebelas Maret (UNS)',
        url: 'https://javanologi.uns.ac.id/2023/03/21/tembang-macapat-pangkur/',
      },
    ],
    sections: [
      {
        id: 'bjw-1',
        chapterTitle: 'Bab 1: Teks Pawarta & Ukara Tanduk–Tanggap',
        summaryPoints: [
          'Pawarta yaiku informasi utawa kabar ngenani sawijining prastawa anyar kang nyata (faktual lan aktual) kang diwartakake marang masyarakat lumantar media cithak utawa elektronik.',
          'Tabel Struktur & Jinis Teks Pawarta:\n| Perangan / Jinis | Pangerten Resmi miturut Buku Kirtya Basa | Ciri-Ciri & Titikan Baku | Unsur 5W+1H & Tuladha Nyata Soal SAS |\n| --- | --- | --- | --- |\n| Ariwarti | Layang kabar utawa koran kang wektu terbite saben dina | Terbit saben esuk/sore, ngemot kabar aktual paling anyar | Koran Jawa Pos, Surya, Harian Bangsa |\n| Kalawarti | Majalah utawa tabloid basa Jawa kang terbite berkala | Terbit mingguan, rong minggon, utawa sewulan sepisan | Majalah Jaya Baya, Panjebar Semangat, Mekar Sari |\n| Teras Pawarta (Lead) | Paragraf kapisan kang dadi pucuking pawarta | Ngemot inti sari pokok prastawa, migunakake pola piramida kuwalik | Paragraf 1 ngringkes apa kedadeyane, ing ngendi, lan sapa paragane |\n| Surasa Pawarta (Body) | Andharan wosing prastawa kanthi luwih rinci lan gamblang | Njlentrehake kronologi kedadeyan, akibat, lan katrangan saksi | Andharan jalaran banjir ing tanggul Porong Sidoarjo |\n| Unsur 5W+1H | Unsur baku pambangun pawarta jangkep | Apa (What), Sapa (Who), Kapan (When), Ing ngendi (Where), Geneya (Why), Kepriye (How) | Geneya/Kena apa = jalaran/sebab ("udan deres nrajang Porong saengga wit ambruk") |',
          'Tabel Paramasastra Ukara Tanduk (Aktif) vs Ukara Tanggap (Pasif):\n| Jinis Ukara | Pangerten Paramasastra | Ciri Wasesa & Imbuhan | Tuladha Owah-Owahan Ukara Soal SAS |\n| --- | --- | --- | --- |\n| Ukara Tanduk (Kalimat Aktif) | Ukara kang jejere nindakake sawijining pakaryan marang lesan | Wasesane migunakake tembung kriya tanduk kanthi ater-ater anuswara (m-, n-, ny-, ng-) | "Ibu nyapu latar ngarep omah saben esuk." / "Adhik maca buku crita rakyat." |\n| Ukara Tanggap Ater-ater Di- | Ukara kang jejere dadi sasaran pakaryan (pasif utama) | Wasesane migunakake tembung kriya tanggap kanthi ater-ater di- | "Latar ngarep omah disapu ibu saben esuk." / "Buku crita rakyat diwaca adhik." |\n| Ukara Tanggap Seselan -in- | Ukara tanggap kawi kang wasesane diseseli -in- | Wasesane kadhapuk saka tembung lingga + seselan -in- (maknane padha karo di-) | "Serat punika tinulis dening pujangga keraton." (tinulis = ditulis) |\n| Ukara Tanggap Tripurusa | Ukara tanggap kang wasesane migunakake ater-ater dak- utawa kok- | Dak- (utama purusa / aku); Kok- (madyama purusa / kowe) | "Layang uleman iku wis daktulis wingi sore." / "Buku iku kokgawa menyang ngendi?" |',
        ],
        formulasOrRules: [
          'Rumus Ngowahi Tanduk dadi Tanggap: Lesan (Objek) dipindhah menyang ngarep dadi Jejer (Subjek) → Ater-ater anuswara (ny-, n-, m-, ng-) diganti ater-ater di- utawa seselan -in-.',
          'Unsur Geneya vs Kepriye: Geneya (Kena apa / Why) nakokake jalaran utawa sebab; Kepriye (How) nakokake proses lumakune kedadeyan utawa swasana.',
        ],
        keyExamples: [
          'Tanduk: "Adhik maca buku crita rakyat" → Tanggap: "Buku crita rakyat diwaca adhik".',
          'Tembung "tinulis" = tulis + seselan -in- → kalebu tembung kriya tanggap.',
        ],
        thinkingPattern:
          'Gatekna wasesane: yen nganggo ater-ater anuswara (nyapu, nulis, maca) = Ukara Tanduk; yen nganggo di-, dak-, kok-, utawa seselan -in- (disapu, daktulis, tinulis) = Ukara Tanggap.',
        speechText:
          'Bab siji Basa Jawa ngrembug Pawarta lan Ukara Tanduk Tanggap. Ariwarti terbit saben dina, dene kalawarti terbit mingguan utawa wulanan. Teras pawarta manggon ing paragraf kapisan. Ukara tanduk nggunakake ater-ater anuswara kaya nyapu lan maca, dene ukara tanggap nggunakake di, dak, kok, utawa seselan in kaya disapu lan tinulis.',
      },
      {
        id: 'bjw-2',
        chapterTitle: 'Bab 2: Tembang Macapat Pangkur & Tembung Garba',
        summaryPoints: [
          'Tembang Pangkur asale saka tembung "mungkur" kang nduweni piwulang luhur supaya manungsa bisa nyingkiri hawa nepsu angkara murka kadonyan kaya kang kaandharake ing serat piwulang Wulangreh anggitane Sri Susuhunan Pakubuwana IV.',
          'Tabel Paugeran Baku Tembang Macapat Pangkur:\n| Paugeran Tembang | Pangerten Resmi Kirtya Basa | Ciri & Ketentuan Baku Tembang Pangkur | Tuladha Cakepan (Serat Wulangreh) |\n| --- | --- | --- | --- |\n| Guru Gatra | Cacahing larik/baris saben sapada (bait) tembang | Tembang Pangkur dumadi saka 7 gatra (pitung larik) | 7 larik saben sapada |\n| Guru Wilangan | Cacahing wanda (suku kata) saben sagatra | Wanda diitung saben kecapan lambe ing sagatra | 8, 11, 8, 7, 12, 8, 8 |\n| Guru Lagu | Tibaning swara vokal ing pungkasaning gatra | Swara vokal pungkasan (a, i, u, e, o) ing saben gatra | a, i, u, a, u, a, i |\n| Paugeran Jangkep | Gabungan guru gatra, wilangan, lan lagu | 7 gatra: 8a, 11i, 8u, 7a, 12u, 8a, 8i | Gatra 1: Mingkar-mingkuring angkara (8a) |\n| Watak Tembang | Watak rasa pangrasa kang kagambarake | Sereng, gagah, tegas, pitutur mantep, prasaja | Cocog kanggo medharake piwulang luhur lan pitutur perang |\n| Nggancarake Tembang | Parafrase tembang macapat | Ngowahi wujud tembang (puisi) dadi prosa (gancaran) | Makna tetep dijaga tanpa ngowahi surasane |',
          'Tabel Kawruh Basa Tembung Garba (Sandi Wanda):\n| Tembung Garba | Tembung Asal 1 | Tembung Asal 2 | Ciri Owahing Swara | Tegese ing Basa Indonesia |\n| --- | --- | --- | --- | --- |\n| prapteng | prapta | ing | a + i malih dadi swara e | teka ing / tiba di |\n| narendra | nara | endra | a + e nyawiji dadi e | ratu agung / raja diraja |\n| ratwagung | ratu | agung | u + a luluh malih dadi wa | ratu kang agung luhur |\n| lagyantuk | lagya | antuk | a + a luluh dadi ya | lagi oleh / sedang mendapat |\n| sireng | sira | ing | a + i luluh dadi e | kowe ing / engkau di |\n| lumakyeng | lumaku | ing | u + i luluh dadi ye | mlaku ing / berjalan di |',
        ],
        formulasOrRules: [
          'Hafalan Paugeran Pangkur: 7 Gatra = 8a - 11i - 8u - 7a - 12u - 8a - 8i.',
          'Kaidah Tembung Garba: Nggabungake rong tembung kanthi nyuda cacahing wanda supaya mathuk karo paugeran guru wilangan tembang macapat.',
        ],
        keyExamples: [
          'Gatra 1: "Ming-kar ming-kur-ing ang-ka-ra" → 8 wanda, swara pungkasan "a" (8a).',
          '"narendra" asale saka nara + endra (tegese ratu).',
        ],
        thinkingPattern:
          'Apalna rumus angka Pangkur: 8a, 11i, 8u, 7a, 12u, 8a, 8i. Nalika nggoleki tembung asal saka tembung garba, pisahna swara gabungane dadi rong tembung asline.',
        speechText:
          'Bab loro ngrembug Tembang Macapat Pangkur lan Tembung Garba. Paugeran tembang Pangkur yaiku pitung gatra kanthi paugeran wolu a, sewelas i, wolu u, pitu a, rolas u, wolu a, wolu i. Watake sereng, gagah, lan mantep. Tembung garba nggabungake rong tembung kaya prapteng saka prapta lan ing, narendra saka nara lan endra, sarta ratwagung saka ratu lan agung.',
      },
      {
        id: 'bjw-3',
        chapterTitle: 'Bab 3: Wewaton Panulisan Aksara Jawa (Ejaan Sriwedari)',
        summaryPoints: [
          'Panulisan aksara Jawa standar ing pasinaon sekolah Jawa Timur lan Sidoarjo manut Wewaton Sriwedari taun 1926 kanthi paugeran mirunggan ngenani aksara gantian lan tandha wacan.',
          'Tabel Wewaton Khusus Panulisan Aksara Jawa Sriwedari:\n| Kaidah Wewaton | Wujud Aksara / Sandhangan | Pangerten & Aturan Baku | Ciri-Ciri Panggunaan | Tuladha Tembung ing Soal SAS |\n| --- | --- | --- | --- | --- |\n| Pa Cerek (re) | ꦉ | Aksara gantine aksara Ra (ꦫ) kang diwenehi pepet | Aksara Ra ora kena dipepet! Swara "re" wajib ditulis Pa Cerek | rega (ꦉꦒ), resik (ꦉꦱꦶꦏ꧀), reresik (ꦉꦉꦱꦶꦏ꧀) |\n| Nga Lelet (le) | ꦊ | Aksara gantine aksara La (ꦭ) kang diwenehi pepet | Aksara La ora kena dipepet! Swara "le" wajib ditulis Nga Lelet | lemah (ꦊꦩꦃ), lelara (ꦊꦭꦫ), legi (ꦊꦒꦶ) |\n| Sandhangan Keret | ꦽ | Sandhangan wyanjana kanggo konsonan rangkap + swara "re" | Ditrapake yen swara "re" nggabung karo konsonan ngarepe | sregep (ꦱꦽꦒꦼꦥ꧀), kretarta (ꦏꦽꦠꦂꦠ) |\n| Na sigeg + Ca / Ja | ꦚ꧀ꦕ / ꦚ꧀ꦗ | Aksara Na (ꦤ) sigeg ketemu pasangan Ca utawa Ja malih dadi Nya (ꦚ) | Ing satembung, Na mati ketemu Ca/Ja wajib ditulis aksara Nya sigeg | kanca (ꦏꦚ꧀ꦕ), panci (ꦥꦚ꧀ꦕꦶ), banjir (ꦧꦚ꧀ꦗꦶꦂ) |\n| Angka Jawa | ꧐–꧙ (0=꧐, 1=꧑, 2=꧒, 3=꧓, 4=꧔, 5=꧕, 6=꧖, 7=꧗, 8=꧘, 9=꧙) | Lambang wilangan angka tradisional Jawa | Saben nulis angka Jawa wajib diapit Pada Pangkat (꧇...꧇) supaya ora kliru carakan | Kelas 8 (ꦏꦼꦭꦱ꧀꧇꧘꧇), Taun 2026 (ꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇) |\n| Swara "le" ing mburi aksara sigeg | ꧀ꦭꦼ | Nga lelet ora duwe pasangan | Yen swara "le" ing mburi aksara mati, nganggo pasangan La dipepet | mangan lemper (ꦩꦔꦤ꧀ꦭꦼꦩ꧀ꦥꦼꦂ) |\n| Panjingan Wa & La | ꧀ꦮ lan ꧀ꦭ | Pasangan aksara Wa lan La ing sangisore aksara sigeg | Ditulis nggantung kanggo konsonan rangkap | swara (ꦱ꧀ꦮꦫ), klapa (ꦏ꧀ꦭꦥ) |',
        ],
        formulasOrRules: [
          'Aturan Emas 1: Aja tau milih aksara Ra utawa La diwenehi sandhangan pepet! Jawaban sing bener mesthi nggunakake Pa Cerek (ꦉ) utawa Nga Lelet (ꦊ).',
          'Aturan Emas 2: Na sigeg ketemu Ca utawa Ja wajib dadi Nya sigeg (kanca = ꦏꦚ꧀ꦕ, dudu ꦏꦤ꧀ꦕ).',
          'Aturan Emas 3: Angka Jawa kudu diapit pada pangkat (꧇...꧇).',
        ],
        keyExamples: [
          'ꦏꦼꦭꦱ꧀꧇꧘꧇ = Kelas 8 (angka 8 diapit pada pangkat).',
          'ꦧꦚ꧀ꦗꦶꦂ = banjir (migunakake aksara Nya sigeg + pasangan Ja).',
        ],
        thinkingPattern:
          'Nalika ngadhepi soal aksara Jawa, priksa: (1) Apa ana uni "re/le" tanpa ra/la pepet? (2) Apa tembung kanca/banjir nganggo Nya? (3) Apa angka Jawa wis diapit pada pangkat (꧇...꧇)?',
        speechText:
          'Bab telu ngrembug Wewaton Ejaan Sriwedari. Aksara ra lan la ora kena dipepet, nanging diganti Pa Cerek kanggo re lan Nga Lelet kanggo le, dene konsonan rangkap sregep nganggo sandhangan Keret. Aksara na sigeg ketemu pasangan ca utawa ja wajib malih dadi nya kaya ing kanca lan banjir. Angka Jawa wajib diapit pada pangkat.',
      },
      {
        id: 'bjw-4',
        chapterTitle: 'Bab 4: Teks Cerkak, Unggah-Ungguh Basa, & Kawruh Basa',
        summaryPoints: [
          'Cerkak (crita cekak) ngemot lelakone manungsa kanthi ringkes. Unggah-ungguh basa Jawa nuduhake tata krama lan budi pekerti luhur nalika micara marang wong liya.',
          'Tabel Undha-Usuk Unggah-Ungguh Basa Jawa:\n| Tingkatan Basa | Pangerten Resmi Kirtya Basa | Ciri Panggunaan & Marang Sapa | Tuladha Tembung Undha-Usuk (Mangan, Turu, Lunga) | Tuladha Ukara Pacelathon Soal SAS |\n| --- | --- | --- | --- | --- |\n| Ngoko Lugu | Basa kang tembunge ngoko kabeh tanpa kacampuran krama | Kanggo kanca sapantaran sing wis akrab banget, utawa wong tuwa marang bocah | Mangan, Turu, Lunga | "Kowe sesuk apa sida melu sinau kelompok ing omahku?" |\n| Ngoko Alus | Basa ngoko kang kacampuran tembung krama inggil tumrap wong sing diajeni | Kanggo wong sing raket nanging ngurmati (sedulur tuwa marang enom, kanca kerja) | Dhahar, Sare, Tindak (tumrap wong sing diajeni) | "Mbak, panjenengan sesuk apa sida tindak menyang Sidoarjo?" |\n| Krama Lugu | Basa kang tembunge krama kabeh tanpa tembung krama inggil | Kanggo wong sing durung pati kenal, utawa bakul marang panuku | Nedha, Tilem, Kesah | "Kula mangke badhe kesah dhateng peken." |\n| Krama Alus (Inggil) | Basa kang nggunakake tembung krama alus lan krama inggil paling kurmat | Kanggo murid marang guru, anak marang wong tuwa, utawa abdi marang bendara | Dhahar, Sare, Tindak (tumrap mitra tutur) | "Bapak Kepala Sekolah nembe dhahar, dene kula sampun nedha." / "Pak Guru, kula nyuwun pirsa..." |',
          'Tabel Kawruh Basa (Paribasan, Bebasan, Saloka):\n| Jinis Unen-Unen | Pangerten miturut Kirtya Basa | Ciri Pepindhan & Rerenggan | Tuladha Unen-Unen & Tegese |\n| --- | --- | --- | --- |\n| Paribasan | Unen-unen ajeg panganggone, mawa teges wantah, ora ngemu pepindhan | Tembunge wantah tanpa ngumpamakake kahanan utawa barang | "Becik ketitik ala ketara" (tumindak becik lan ala bakal katon ing tembe mburi) |\n| Bebasan | Unen-unen ajeg panganggone, ngemu teges entar, pepindhane kahanan utawa solah bawa | Ngumpamakake kahanan utawa polah tingkahe manungsa | "Nabok nyilih tangan" (tumindak ala kanthi kongkonan wong liya) |\n| Saloka | Unen-unen ajeg panganggone, ngemu teges entar, pepindhane wonge (paraga) | Paraga utawa wonge diumpamakake kewan utawa barang | "Kebo nusu gudel" (wong tuwa njaluk wuruk/ngelmu marang wong enom) |',
        ],
        formulasOrRules: [
          'Kaidah Krama Inggil marang Awak Dhewe: Aja tau nggunakake tembung krama inggil kanggo awake dhewe! Kanggo awake dhewe cukup nganggo tembung andhap asor: "kula nedha" (bukan kula dhahar), "kula adus" (bukan kula siram), "kula nyuwun pirsa" (bukan kula nyuwun duka).',
        ],
        keyExamples: [
          'Murid matur marang guru nganggo Krama Alus: "Pak, kula nyuwun pirsa babagan tugas aksara Jawa."',
          '"Becik ketitik ala ketara" kalebu Paribasan amarga tegese wantah tanpa pepindhan.',
        ],
        thinkingPattern:
          'Ing soal unggah-ungguh, gatekna sapa sing ngomong: tumrap awake dhewe gunakake krama lugu/andhap asor (nedha, kesah), dene tumrap guru utawa wong tuwa wajib krama alus/inggil (dhahar, tindak, sare).',
        speechText:
          'Bab papat ngrembug Cerkak, Unggah-ungguh Basa, lan Kawruh Basa. Kanggo kanca akrab gunakake Ngoko Lugu, dene kanggo guru utawa wong tuwa wajib Krama Alus nganggo tembung krama inggil kaya dhahar lan tindak. Elinga, aja tau ngunggahake awake dhewe. Paribasan nduweni teges wantah kaya becik ketitik ala ketara, dene saloka ngumpamakake wonge kaya kebo nusu gudel.',
      },
    ],
  },

  btq: {
    subjectId: 'btq',
    curriculumTag: 'Kurikulum Muatan Lokal BTQ Sidoarjo · Kelas VIII Semester Ganjil',
    overview:
      'Menguasai materi pokok BTQ (Baca Tulis Al-Qur\'an) Kelas VIII Semester Ganjil sesuai Modul Ajar Muatan Lokal Kabupaten Sidoarjo & Standar Ilmu Tajwid Nasional: Bab 1 Makharijul Huruf (17 makhraj spesifik dalam 5 area utama Al-Makharij Al-\'Ammah), Bab 2 Hukum Bacaan Mad Thabi\'i & 13 Macam Mad Far\'i beserta harakatnya, serta Bab 3 Ilmu Imla\' dan Kaidah Penulisan Mushaf Standar Rasm Utsmani.',
    sources: [
      {
        title: 'Arti Makharijul Huruf, Pembagian 5 Area & 17 Makhraj',
        publisher: 'Detik Edu · Detikpedia',
        url: 'https://www.detik.com/edu/detikpedia/d-5864332/arti-makhorijul-huruf-al-jauf-pahami-untuk-modal-membaca-al-quran',
      },
      {
        title: '15 Hukum Bacaan Mad dalam Ilmu Tajwid Beserta Contohnya',
        publisher: 'Detik Hikmah',
        url: 'https://www.detik.com/hikmah/khazanah/d-6627702/15-hukum-bacaan-mad-dalam-ilmu-tajwid-beserta-contohnya',
      },
      {
        title: 'Mengenal Hukum Bacaan Mad: Mad Thabi\'i dan Mad Far\'i',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/hukum-bacaan-mad',
      },
      {
        title: 'Memahami Alif Lam Qamariyah dan Syamsiyah Hingga Contohnya',
        publisher: 'Gramedia Literasi',
        url: 'https://www.gramedia.com/literasi/memahami-alif-lam-qomariah-hingga-contohnya/',
      },
    ],
    sections: [
      {
        id: 'btq-1',
        chapterTitle: 'Bab 1: Makharijul Huruf (17 Tempat Keluar Huruf dalam 5 Area)',
        summaryPoints: [
          'Makharijul Huruf adalah tempat-tempat keluarnya huruf hijaiyah saat dilafalkan. Menurut Imam Ibnu al-Jazari, terdapat 17 makhraj khusus yang dikelompokkan ke dalam 5 area utama (Al-Makharij Al-\'Ammah).',
          'Tabel 5 Area Utama & 17 Makhraj Khusus:\n| Area Utama (Al-Makharij Al-\'Ammah) | Pengertian & Letak Anatomi | Huruf-Huruf Anggota | Ciri Karakteristik Suara & Cara Pelafalan |\n| --- | --- | --- | --- |\n| 1. Al-Jauf (الْجَوْف) | Rongga mulut dan rongga tenggorokan yang terbuka | 3 huruf mad: Alif (ا), Wawu mad (و), Ya mad (ي) | Suara mengalir bebas tanpa hambatan bibir atau lidah; dibaca panjang 2 harakat |\n| 2. Al-Halq (الْحَلْق) | Tenggorokan (terbagi 3 tingkatan makhraj) | Pangkal: ء هـ · Tengah: ع ح · Ujung: غ خ | Pangkal tenggorokan pita suara; tengah katup epiglotis; ujung dekat anak tekak |\n| 3. Al-Lisan (اللِّسَان) | Lidah (area terbesar dengan 10 makhraj untuk 18 huruf) | Pangkal: ق ك · Tengah: ج ش ي · Tepi: ض · Ujung: ل ن ر ط د ت ظ ذ ث ص س ز | Terbagi 4 kelompok ujung lidah: Dzalqiyah, Nath\'iyah, Litsawiyah, dan Asaliyah |\n| 4. Asy-Syafatain (الشَّفَتَيْن) | Kedua belah bibir (terbagi 2 makhraj untuk 4 huruf) | Perut bibir bawah: ف · Merapatkan dua bibir: ب م · Memonyongkan bibir: و | Huruf Fa (ف) menyentuh gigi seri atas; Ba dan Mim merapat; Wawu membulat |\n| 5. Al-Khaisyum (الْخَيْشُوم) | Pangkal rongga hidung bagian dalam | Suara dengung (ghunnah) pada Nun dan Mim bertasydid / ikhfa / idgham | Suara getaran dengung murni mengalir ke hidung, bukan melalui rongga mulut |',
          'Tabel 4 Kelompok Makhraj Lidah (Al-Lisan) yang Kerap Muncul di Ujian SAS:\n| Kelompok Makhraj | Pengertian & Letak Posisi Lidah | Huruf Anggota | Sifat Suara & Ciri Khusus | Contoh Lafaz Ujian |\n| --- | --- | --- | --- | --- |\n| Dzalqiyah | Ujung lidah menempel pada gusi atau langit-langit depan | Lam (ل), Nun (ن), Ra (ر) | Suara lancar dan ringan; huruf Ra memiliki sifat getar (takrir) | اَلْحَمْدُ, مِنْ نِعْمَةٍ, الرَّحْمٰنِ |\n| Nath\'iyah | Ujung lidah menempel pada pangkal gigi seri atas bagian dalam | Tha (ط), Dal (د), Ta (ت) | Menyentuh kulit langit-langit keras di pangkal gigi seri atas | طِبْتُمْ, اَلْحَمْدُ لِلّٰهِ, تَبَّتْ |\n| Litsawiyah | Ujung lidah keluar sedikit menyentuh ujung gigi seri atas | Zha (ظ), Dzal (ذ), Tsa (ث) | Lidah sedikit terjepit di antara ujung gigi seri atas dan bawah | الظَّالِمِيْنَ, الَّذِيْنَ, ثَلَاثَةَ |\n| Asaliyah (Huruf Shafir) | Ujung lidah paling runcing sejajar dinding gigi seri bawah | Shad (ص), Sin (س), Zay (ز) | Menghasilkan suara desis tajam/siulan (Shafir); Shad tebal (isti\'la/ithbaq) | الصِّرَاطَ, بِسْمِ, الزَّكَاةَ |',
        ],
        formulasOrRules: [
          'Cara Menguji Makhraj: Matikan huruf dengan harakat sukun lalu beri hamzah berharakat di depannya (misal: أَبْ untuk Ba, أَطْ untuk Tha, أَصْ untuk Shad). Titik tempat suara tertahan adalah makhraj aslinya.',
          'Pembeda Nath\'iyah vs Litsawiyah: Nath\'iyah (ط د ت) menempel di PANGKAL gigi seri atas; Litsawiyah (ظ ذ ث) menyentuh UJUNG gigi seri atas.',
        ],
        keyExamples: [
          'Huruf ف (Fa) → keluar dari perut bibir bawah yang menempel pada ujung gigi seri atas (kelompok Syafawiyah).',
          'Huruf ص س ز (Shad, Sin, Zay) → Huruf Asaliyah yang berdesis tajam (Shafir).',
        ],
        thinkingPattern:
          'Hafalkan 4 kelompok lidah: Dzalqiyah = Lam Nun Ra; Nath\'iyah = Tha Dal Ta (pangkal gigi); Litsawiyah = Zha Dzal Tsa (ujung gigi); Asaliyah = Shad Sin Zay (desis gigi bawah).',
        speechText:
          'Bab satu BTQ membahas Makharijul Huruf. Menurut Imam Ibnu al-Jazari ada tujuh belas makhraj dalam lima area utama: rongga mulut Al-Jauf, tenggorokan Al-Halq, lidah Al-Lisan, dua bibir Asy-Syafatain, dan pangkal hidung Al-Khaisyum. Pada lidah, hafalkan empat kelompok utama: Dzalqiyah yaitu lam nun ra, Nath\'iyah yaitu tha dal ta di pangkal gigi, Litsawiyah yaitu zha dzal tsa di ujung gigi, dan Asaliyah yaitu shad sin zay yang berdesis.',
      },
      {
        id: 'btq-2',
        chapterTitle: 'Bab 2: Hukum Bacaan Mad Thabi\'i & 13 Macam Mad Far\'i',
        summaryPoints: [
          'Mad secara bahasa berarti panjang atau menambah. Mad Thabi\'i (Mad Asli) adalah pemanjangan suara 2 harakat (1 alif) tanpa sebab hamzah, sukun, atau tasydid. Mad Far\'i adalah mad cabang yang panjangnya melebihi 2 harakat karena bertemu sebab hamzah, sukun, atau tasydid.',
          'Tabel Klasifikasi Lengkap Hukum Bacaan Mad:\n| Nama Hukum Mad | Pengertian Resmi & Sebab Terjadinya | Ciri-Ciri Karakteristik | Panjang Harakat | Contoh Lafaz Al-Qur\'an |\n| --- | --- | --- | --- | --- |\n| Mad Thabi\'i (Mad Asli) | Fathah diikuti alif, kasrah diikuti ya sukun, dhammah diikuti wawu sukun | Tidak bertemu hamzah, sukun, atau tasydid di dalam kata | 2 harakat (1 alif) | قَالَ, قِيْلَ, يَقُوْلُ |\n| Mad Wajib Muttasil | Mad Thabi\'i bertemu hamzah di dalam SATU kata bersambung | Hamzah berbentuk tegak menyatu dalam satu kalimat resmi | 4 sampai 5 harakat | جَاۤءَ, السَّمَاۤءُ, سُوۤءَ |\n| Mad Jaiz Munfasil | Mad Thabi\'i di akhir kata bertemu hamzah di AWAL KATA BERIKUTNYA | Mad dan hamzah terpisah dalam dua kata berbeda | 2, 4, atau 5 harakat | يٰٓاَيُّهَا, بِمَاۤ اُنْزِلَ, قُوْۤا اَنْفُسَكُمْ |\n| Mad Lazim Mutsaqqal Kilmi | Mad Thabi\'i bertemu huruf bertasydid dalam satu kata | Terdapat tanda tasydid tepat setelah huruf mad | 6 harakat (wajib diberatkan) | وَلَا الضَّالِّيْنَ, الصَّاخَّةُ, الدَّاۤبَّةِ |\n| Mad Lazim Mukhaffaf Kilmi | Mad Thabi\'i bertemu sukun asli tanpa tasydid dalam satu kata | Hanya ada satu kata di Al-Qur\'an (Q.S. Yunus: 51 & 91) | 6 harakat (ringan tanpa tasydid) | اٰلْـٰٔنَ (Al-Qur\'an Surah Yunus) |\n| Mad Lazim Mutsaqqal Harfi | Huruf fawatihus suwar dieja 3 huruf dan diidghamkan ke huruf berikutnya | Ada suara idgham dan tasydid antar ejaan huruf pembuka | 6 harakat | Huruf Lam pada lafaz الٓمٓ (Laam-miim) |\n| Mad Lazim Mukhaffaf Harfi | Huruf fawatihus suwar dieja 3 huruf tanpa diidghamkan | Huruf mad di tengah ejaan 3 huruf tanpa dengung idgham | 6 harakat | قٓ (Qaaf), نٓ (Nuun), صٓ (Shaad) |\n| Mad Harfi (حَيٌّ طَهُرَ) | Huruf fawatihus suwar yang ejaannya hanya terdiri atas 2 huruf | Terhimpun dalam rumus "ح ي ط هـ ر" di awal surah | 2 harakat (seperti Mad Asli) | ح pada حٰمٓ, ي pada يٰسٓ, ط dan هـ pada طٰهٰ |\n| Mad \'Aridh Lissukun | Mad Thabi\'i bertemu huruf hidup yang dibaca mati karena waqaf | Berada di akhir ayat atau tanda waqaf bacaan | 2, 4, atau 6 harakat | الْعٰلَمِيْنَ, الرَّحِيْمِ, نَسْتَعِيْنُ |\n| Mad Iwadh | Fathatain (tanwin fathah) yang dibaca waqaf di akhir kalimat | Tanwin fathah diganti menjadi bunyi mad panjang tanpa tanwin | 2 harakat | عَلِيْمًا حَكِيْمًا dibaca hakīmā |\n| Mad Badal | Huruf hamzah berharakat mendahului huruf mad | Asalnya dua hamzah yang diringankan menjadi mad | 2 harakat | اٰمَنَ, اُوْتِيَ, اِيْمَانًا |',
        ],
        formulasOrRules: [
          'Hafalkan Rumus Huruf Fawatihussuwar:\n• Rumus "حَيٌّ طَهُرَ" (ح ي ط هـ ر) = dieja 2 huruf → dibaca 2 harakat.\n• Rumus "نَقَصَ عَسَلُكُمْ" (ن ق ص ع س ل ك م) = dieja 3 huruf → dibaca 6 harakat.',
          'Pembeda Muttasil vs Munfasil: Muttasil (bersambung dalam 1 kata: جَاۤءَ); Munfasil (terpisah dalam 2 kata: يٰٓاَيُّهَا).',
        ],
        keyExamples: [
          'وَلَا الضَّالِّيْنَ → Mad Lazim Mutsaqqal Kilmi (ada mad bertemu tasydid dalam satu kata, dibaca 6 harakat).',
          'اٰلْـٰٔنَ → Mad Lazim Mukhaffaf Kilmi (satu-satunya di Al-Qur\'an, Surah Yunus ayat 51 dan 91).',
        ],
        thinkingPattern:
          'Periksa penyebabnya: bertemu hamzah (1 kata = Wajib Muttasil, 2 kata = Jaiz Munfasil); bertemu tasydid dalam kata = Lazim Mutsaqqal Kilmi; huruf pembuka surah eja 3 huruf = Lazim Harfi; waqaf akhir ayat = \'Aridh Lissukun.',
        speechText:
          'Bab dua membahas Hukum Bacaan Mad. Mad Thabi\'i dibaca dua harakat. Mad Wajib Muttasil bertemu hamzah dalam satu kata, Mad Jaiz Munfasil dalam dua kata terpisah. Mad Lazim Mutsaqqal Kilmi bertemu tasydid enam harakat seperti walad dhallin, dan satu-satunya Mad Lazim Mukhaffaf Kilmi adalah lafaz al-ana di Surah Yunus. Huruf pembuka hayyun thahura dibaca dua harakat, sedangkan huruf naqasha asalakum dibaca enam harakat.',
      },
      {
        id: 'btq-3',
        chapterTitle: 'Bab 3: Ilmu Imla\' & Kaidah Penulisan Mushaf (Rasm Utsmani)',
        summaryPoints: [
          'Ilmu Imla\' mempelajari aturan penulisan huruf, kata, dan kalimat Arab yang benar. Standar penulisan mushaf Al-Qur\'an sedunia adalah Rasm Utsmani yang dikodifikasi pada masa Khalifah Utsman bin Affan r.a.',
          'Tabel Empat Metode Pembelajaran Imla\':\n| Metode Imla\' | Pengertian Resmi | Langkah & Aktivitas Guru | Aktivitas & Peran Siswa | Tujuan Pembelajaran |\n| --- | --- | --- | --- | --- |\n| 1. Imla\' Manqul | Metode menyalin langsung teks Arab yang terlihat | Menuliskan contoh ayat di papan tulis atau kartu bacaan | Siswa menyalin tulisan ke buku sambil melihat langsung contoh | Melatih kelenturan tangan dan ketepatan bentuk huruf bagi pemula |\n| 2. Imla\' Mandzur | Metode melihat teks sebentar lalu ditutup dan ditulis dari ingatan | Menunjukkan kartu/teks tulisan, memberi waktu mengamati, lalu menutupnya | Siswa mengamati tanda baca, menutup mata/teks, lalu menulis dari ingatan | Melatih daya ingat visual dan ketelitian tanda harakat/tasydid |\n| 3. Imla\' Istima\'i | Metode menulis berdasarkan dikte lisan yang didengar | Guru membacakan kata/ayat secara tartil lisan tanpa memperlihatkan teks | Siswa mendengarkan dengan saksama lalu menuliskannya di buku | Melatih ketajaman pendengaran dan kepekaan membedakan makhraj huruf |\n| 4. Imla\' Ikhtibari | Metode tes evaluasi kemampuan menulis Arab tanpa bantuan | Guru memberikan soal ujian dikte pada akhir semester untuk penilaian | Siswa menulis mandiri tanpa melihat contoh apa pun | Menguji dan mengukur penguasaan kaidah penulisan Arab secara mandiri |',
          'Tabel Kaidah Penulisan Khat Arab & Rasm Utsmani:\n| Kaidah Penulisan | Pengertian & Aturan Baku | Ciri Karakteristik Huruf | Contoh Penulisan Lafaz yang Benar |\n| --- | --- | --- | --- |\n| 6 Huruf Putus Kiri | Huruf hijaiyah yang hanya bisa disambung dari kanan dan TIDAK BISA menyambung ke kiri | Huruf berdiri sendiri jika berada di depan/tengah sebelum huruf lain | ا د ذ ر ز و (Alif, Dal, Dzal, Ra, Zay, Wawu) |\n| Huruf Menembus Garis | Huruf hijaiyah yang sebagian badannya ditulis turun melewati garis dasar buku | Memiliki ekor melengkung ke bawah garis buku tulis | ج ح خ ر ز س ش ص ض ع غ ق ل م ن ي |\n| Ta Marbuthah (ة) vs Ta Maftuhah (ت) | Perbedaan pelafalan saat waqaf (berhenti) di akhir kalimat | Ta Marbuthah (ة) berbunyi "ha" sukun; Ta Maftuhah (ت) tetap berbunyi "ta" | رَحْمَةٌ dibaca "rahmah"; بِنْتٌ dibaca "bint" |\n| Alif Lam Qamariyah vs Syamsiyah | Penulisan artikel Alif Lam (ال) di depan kata benda | Qamariyah bertanda sukun di atas Lam (الْ); Syamsiyah bertanda tasydid setelah Lam | الْقَمَرُ (Qamariyah sukun jelas); الشَّمْسُ (Syamsiyah bertasydid) |',
        ],
        formulasOrRules: [
          'Hafalkan 6 Huruf Tidak Bisa Menyambung ke Kiri: "ا د ذ ر ز و" (Alif, Dal, Dzal, Ra, Zay, Wawu). Huruf setelah keenam huruf ini harus ditulis dalam bentuk awal/mandiri.',
          'Kaidah Ta Marbuthah: Jika dibaca sambung (washal) berbunyi "t", tetapi jika dibaca waqaf (berhenti) wajib berubah bunyi menjadi "h" sukun.',
        ],
        keyExamples: [
          'Guru mendiktekan ayat tanpa memperlihatkan tulisan ke murid → Metode Imla\' Istima\'i.',
          'Lafaz "رَحْمَةٌ" saat waqaf dibaca "rahmah" karena huruf akhirnya adalah Ta Marbuthah.',
        ],
        thinkingPattern:
          'Ingat 4 kata kunci metode Imla\': Manqul = menyalin; Mandzur = mengamati lalu ditutup; Istima\'i = mendengar dikte; Ikhtibari = ujian evaluasi. Ingat pula 6 huruf putus kiri: ا د ذ ر ز و.',
        speechText:
          'Bab tiga membahas Ilmu Imla dan Mushaf Rasm Utsmani. Standar penulisan mushaf Al-Qur\'an adalah Rasm Utsmani dari masa Khalifah Utsman bin Affan dengan ketua panitia Zaid bin Tsabit. Empat metode imla yaitu Manqul menyalin, Mandzur mengamati lalu ditutup, Istima\'i mendengar dikte lisan, dan Ikhtibari untuk ujian akhir. Hafalkan enam huruf yang tidak dapat menyambung ke kiri: alif, dal, dzal, ra, zay, dan wawu.',
      },
    ],
  },

  informatika: {
    subjectId: 'informatika',
    curriculumTag: 'Kurikulum Merdeka · Informatika Kelas VIII Semester Ganjil',
    overview:
      'Menguasai empat bab utama sesuai Buku Teks Resmi Informatika SMP Kelas VIII Kemendikbudristek & Kurikulum Sidoarjo: Bab 1 Informatika & Keterampilan Generik, Bab 2 Berpikir Komputasional (4 pilar, fungsi berantai, operasi himpunan, konversi bilangan biner-oktal-heksadesimal, Stack & Queue), Bab 3 Teknologi Informasi & Komunikasi (Snipping Tool, Spreadsheet: SUM, AVERAGE, COUNT, IF, sel absolut $A$1 vs relatif), serta Bab 4 Sistem Komputer (CPU: ALU, CU, Register, siklus Fetch-Decode-Execute) & Jaringan Komputer.',
    sources: [
      {
        title: 'Buku Resmi Informatika untuk SMP/MTs Kelas VIII Kurikulum Merdeka',
        publisher: 'Kemendikdasmen · Sistem Informasi Perbukuan Indonesia (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-viii-edisi-revisi',
      },
      {
        title: 'Logika Biner, Sistem Bilangan & Arsitektur CPU Informatika Kelas 8',
        publisher: 'Ikatan Guru Indonesia (IGI)',
        url: 'https://s.igi.or.id/karya/detail/330/burung-komputasi-logika-biner-arsitektur-cpu-informatika-kelas-8-semester-1-814e4c',
      },
    ],
    sections: [
      {
        id: 'inf-1',
        chapterTitle: 'Bab 1 & 2: Berpikir Komputasional, Fungsi & Himpunan',
        summaryPoints: [
          'Berpikir Komputasional (Computational Thinking) adalah proses pemecahan masalah dengan menstrukturkan persoalan secara logis agar solusinya dapat dijalankan oleh manusia maupun komputer.',
          'Tabel 4 Pilar Berpikir Komputasional:\n| Pilar Berpikir Komputasional | Pengertian Resmi Kemendikbud | Ciri-Ciri & Karakteristik | Kata Kunci Soal | Contoh Penerapan Nyata di Sidoarjo |\n| --- | --- | --- | --- | --- |\n| 1. Dekomposisi (Decomposition) | Memecah persoalan besar atau kompleks menjadi bagian-bagian kecil yang mandiri | Masalah besar diurai menjadi sub-masalah sederhana agar mudah diselesaikan bertahap | Membagi tugas, memecah komponen | Panitia pentas seni sekolah membagi tim panggung, konsumsi, dan dokumentasi |\n| 2. Pengenalan Pola (Pattern Recognition) | Menemukan keteraturan, kesamaan, atau pengulangan sifat dari persoalan | Mengidentifikasi tren atau kebiasaan berulang untuk menentukan langkah efisien | Menemukan kemiripan, pola berulang | Memprediksi jam kemacetan jalan raya Porong berdasarkan data hari sebelumnya |\n| 3. Abstraksi (Abstraction) | Menyaring informasi penting dan mengabaikan detail-detail yang tidak relevan | Fokus pada inti informasi yang dibutuhkan, membuang rincian pengganggu | Menyaring detail, mengabaikan warna | Membuat denah rute ke Alun-Alun Sidoarjo hanya menggambar jalan utama tanpa warna cat rumah |\n| 4. Algoritma (Algorithm) | Menyusun langkah-langkah kerja logis dan berurutan untuk menyelesaikan masalah | Instruksi terurut terstruktur langkah demi langkah yang pasti mencapai solusi akhir | Langkah kerja, prosedur urut | Menulis panduan langkah demi langkah cara mengoperasikan robot pembersih sampah |',
          'Tabel Konsep Fungsi & Operasi Himpunan:\n| Konsep Komputasi | Pengertian Matematika & Logika | Ciri-Ciri Karakteristik | Contoh Perhitungan dalam Soal SAS |\n| --- | --- | --- | --- |\n| Fungsi Pemetaan | Hubungan yang memetakan setiap satu masukan (input) ke tepat satu keluaran (output) | Setiap nilai masukan x menghasilkan keluaran unik f(x); tidak mendua | Mesin fungsi f(x) = 3x - 2. Jika x = 4, maka f(4) = 3(4) - 2 = 10 |\n| Fungsi Berantai (Komposisi) | Hasil keluaran fungsi pertama dijadikan masukan untuk fungsi kedua g(f(x)) | Menghitung f(x) terlebih dahulu, lalu nilai hasilnya dimasukkan ke g(y) | f(x) = 3x - 2 dan g(y) = y + 5. Untuk x = 4 → f(4) = 10, lalu g(10) = 10 + 5 = 15 |\n| Irisan Himpunan (A ∩ B) | Anggota yang sama-sama terdapat pada himpunan A dan himpunan B | Mengambil anggota persekutuan yang dimiliki kedua kelompok | A = {Budi, Citra, Dedi, Eka} dan B = {Citra, Eka, Farhan} → A ∩ B = {Citra, Eka} |\n| Gabungan Himpunan (A ∪ B) | Seluruh anggota gabungan dari himpunan A dan himpunan B | Menyatukan semua anggota tanpa ada pengulangan nama kembar | A ∪ B = {Budi, Citra, Dedi, Eka, Farhan, Gita} |',
        ],
        formulasOrRules: [
          'Delapan Elemen Informatika SMP: BK (Berpikir Komputasional), TIK (Teknologi Informasi & Komunikasi), SK (Sistem Komputer), JKI (Jaringan Komputer & Internet), AD (Analisis Data), AP (Algoritma & Pemrograman), DSI (Dampak Sosial Informatika), dan PLB (Praktik Lintas Bidang).',
          'Rumus Fungsi Berantai: Hitung fungsi terdalam f(x) terlebih dahulu hingga keluar nilai angka → masukkan angka hasil ke fungsi terluar g(y).',
        ],
        keyExamples: [
          'Membuat peta rute jalan tanpa menggambar warna cat rumah warga → Pilar Abstraksi.',
          'Membagi tugas kepanitiaan besar menjadi divisi kecil → Pilar Dekomposisi.',
        ],
        thinkingPattern:
          'Kata kunci pilar BK: Membagi tugas besar = Dekomposisi; Melihat kesamaan berulang = Pengenalan Pola; Mengabaikan rincian tidak perlu = Abstraksi; Urutan langkah = Algoritma.',
        speechText:
          'Bab satu dan dua Informatika membahas delapan elemen serta Berpikir Komputasional. Dekomposisi memecah masalah besar, pengenalan pola mencari keteraturan, abstraksi menyaring detail tidak penting, dan algoritma menyusun langkah berurutan. Dalam fungsi matematika, setiap input menghasilkan tepat satu output. Untuk fungsi berantai, hitung fungsi pertama lalu masukkan hasilnya ke fungsi kedua.',
      },
      {
        id: 'inf-2',
        chapterTitle: 'Bab 2 Lanjutan: Sistem Bilangan Digital & Struktur Data (Stack/Queue)',
        summaryPoints: [
          'Komputer memproses data menggunakan sistem bilangan digital berbasis biner, oktal, dan heksadesimal. Struktur data mengatur susunan memori dalam pemrosesan data antrean maupun tumpukan.',
          'Tabel Komparasi 4 Sistem Bilangan Digital Komputer:\n| Sistem Bilangan | Basis (Radiks) | Simbol Digit Resmi | Bobot Posisi dari Kanan (Kelipatan) | Alasan Pemakaian di Komputer & Contoh Konversi |\n| --- | --- | --- | --- | --- |\n| Biner | Basis 2 | 0 dan 1 | 2⁰=1, 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32... | Bahasa mesin (arus listrik ON/OFF). Contoh: 25₁₀ = 11001₂ (16+8+1) |\n| Oktal | Basis 8 | 0, 1, 2, 3, 4, 5, 6, 7 | 8⁰=1, 8¹=8, 8²=64, 8³=512... | Mewakili kelompok 3 bit biner (2³=8). Contoh: 34₈ = (3×8)+(4×1) = 28₁₀ |\n| Desimal | Basis 10 | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 | 10⁰=1, 10¹=10, 10²=100, 10³=1000... | Sistem bilangan manusia sehari-hari berbasis sepuluh jari |\n| Heksadesimal | Basis 16 | 0–9 dan A=10, B=11, C=12, D=13, E=14, F=15 | 16⁰=1, 16¹=16, 16²=256, 16³=4096... | Menulis alamat memori RAM & MAC address (1 hex = tepat 4 bit biner). 2F₁₆ = (2×16)+15 = 47₁₀ |',
          'Tabel Struktur Data Stack (Tumpukan) vs Queue (Antrean):\n| Karakteristik | Stack (Tumpukan Data) | Queue (Antrean Data) |\n| --- | --- | --- |\n| Pengertian Resmi Kemendikbud | Struktur data linear tempat penambahan dan pengambilan elemen dilakukan di satu ujung (puncak) | Struktur data linear tempat data masuk di satu ujung (belakang) dan keluar di ujung lain (depan) |\n| Prinsip Kerja | LIFO (Last In, First Out) — terakhir masuk pertama keluar | FIFO (First In, First Out) — pertama masuk pertama keluar |\n| Operasi Penambahan Data | Push (memasukkan elemen baru ke posisi puncak tumpukan) | Enqueue (memasukkan elemen baru di posisi paling belakang) |\n| Operasi Pengambilan Data | Pop (mengambil dan menghapus elemen dari posisi puncak) | Dequeue (mengambil dan menghapus elemen dari posisi paling depan) |\n| Contoh Nyata Sehari-hari | Tumpukan piring bersih di kantin, tombol Undo di Word, tumpukan buku | Antrean loket tiket museum, antrean kasir, proses antrean cetak printer |',
        ],
        formulasOrRules: [
          'Konversi Desimal ke Basis Lain: Bagi bilangan desimal dengan basis b secara berulang sampai hasil bagi = 0, lalu tuliskan sisa pembagian dari BAWAH ke ATAS.',
          'Konversi Heksadesimal ke Desimal: Ingat nilai huruf A=10, B=11, C=12, D=13, E=14, F=15. Kalikan dengan 16 pangkat posisi.',
        ],
        keyExamples: [
          'Konversi 25₁₀ ke Biner: 25:2=12 sisa 1; 12:2=6 sisa 0; 6:2=3 sisa 0; 3:2=1 sisa 1; 1:2=0 sisa 1 → Dibaca dari bawah = 11001₂.',
          'Stack: Push(10) → Push(20) → Pop() → Push(30) → Posisi puncak adalah 30.',
        ],
        thinkingPattern:
          'Untuk Stack dan Queue, gambarkan langkah demi langkah! Stack mengambil dari atas (terakhir masuk = pertama keluar/LIFO); Queue melayani yang depan (pertama masuk = pertama keluar/FIFO).',
        speechText:
          'Materi sistem bilangan mencakup biner basis dua, oktal basis delapan dari angka nol sampai tujuh, dan heksadesimal basis enam belas dengan huruf A sampai F bernilai sepuluh sampai lima belas. Satu digit heksadesimal mewakili empat bit biner untuk alamat memori RAM. Pada struktur data, Stack bekerja secara Last In First Out dengan perintah Push dan Pop, sedangkan Queue bekerja secara First In First Out dengan Enqueue dan Dequeue.',
      },
      {
        id: 'inf-3',
        chapterTitle: 'Bab 3 & 4: Spreadsheet, Sistem Komputer (CPU), & Jaringan',
        summaryPoints: [
          'Teknologi Informasi & Komunikasi mencakup pengolahan data spreadsheet dan simulasi sains, sedangkan Sistem Komputer mengkaji perangkat keras CPU dan jaringan internet.',
          'Tabel Fungsi Spreadsheet & Perkakas TIK:\n| Perkakas / Fungsi | Pengertian & Sintaks Baku | Ciri Penggunaan | Contoh Formula & Penerapan Soal SAS |\n| --- | --- | --- | --- |\n| SUM | =SUM(rentang_sel) | Menjumlahkan seluruh data angka dalam rentang sel tertentu | =SUM(A1:A10) → menjumlahkan nilai sel A1 sampai A10 |\n| AVERAGE | =AVERAGE(rentang_sel) | Menghitung nilai rata-rata dari kumpulan angka | =AVERAGE(B1:B10) → menghitung rata-rata nilai ujian siswa |\n| COUNT | =COUNT(rentang_sel) | Menghitung banyaknya sel yang berisi data numerik (angka) | =COUNT(C1:C10) → menghitung jumlah siswa yang memiliki nilai |\n| IF (Logika Bersyarat) | =IF(kondisi, nilai_jika_benar, nilai_jika_salah) | Menguji kriteria logika untuk menghasilkan dua keputusan | =IF(D2>=75, "Tuntas", "Remedial") |\n| Sel Absolut ($A$1) | Referensi sel terkunci menggunakan tanda dolar ($) | Alamat sel tidak bergeser saat rumus disalin ke baris/kolom lain | Mengunci sel diskon atau pajak: =$B$1*C2 |\n| Sel Relatif (A1) | Referensi sel bebas tanpa tanda dolar | Alamat sel otomatis menyesuaikan perpindahan baris/kolom | Menghitung harga total tiap baris: =B2*C2 |\n| Snipping Tool | Alat penangkap layar bawaan sistem operasi (Win+Shift+S) | Memotong sebagian area layar tertentu tanpa merekam seluruh desktop | Mengambil cuplikan grafik laporan praktikum IPA |\n| PhET Simulations | Laboratorium maya interaktif berbasis web | Menyimulasikan percobaan fisika/kimia tanpa alat fisik nyata | Simulasi rangkaian listrik dan gelombang di lab komputer |',
          'Tabel Arsitektur CPU & Perangkat Jaringan Komputer:\n| Komponen Sistem Komputer | Pengertian Resmi Kemendikbud | Ciri Tugas Pokok & Siklus | Contoh Perangkat / Komponen Nyata |\n| --- | --- | --- | --- |\n| ALU (Arithmetic Logic Unit) | Unit pengolah hitungan di dalam inti chip prosesor | Menjalankan perhitungan aritmatika (+, -, ×, ÷) dan logika biner (AND, OR, NOT) | Melakukan operasi penjumlahan biner dan perbandingan angka |\n| Control Unit (CU) | Unit pengendali alur kerja di dalam prosesor | Mengatur lalu lintas instruksi dengan siklus Fetch–Decode–Execute | Mengambil instruksi dari RAM dan mengarahkan kerja ALU |\n| Register | Memori internal mikro berkecepatan paling tinggi di dalam CPU | Menyimpan data dan instruksi sementara yang sedang diproses langsung oleh ALU | Tempat penampung bit instruksi saat dieksekusi prosesor |\n| Sistem Operasi (OS) | Perangkat lunak sistem pengelola sumber daya perangkat keras | Menjembatani pengguna, aplikasi, dan perangkat keras komputer | Windows, Linux, Android, macOS |\n| LAN (Local Area Network) | Jaringan komputer lokal berjangkauan terbatas | Menghubungkan puluhan komputer dalam satu ruangan lab atau satu gedung sekolah | Lab komputer sekolah berbagi berkas dan satu printer bersama |\n| Router | Perangkat jaringan penghubung antarjaringan berbeda | Menentukan rute terbaik (routing) paket data dari LAN ke internet global | Menghubungkan jaringan komputer sekolah ke penyedia internet (ISP) |\n| Access Point | Pemancar sinyal jaringan nirkabel (wireless) | Memancarkan gelombang Wi-Fi agar gawai siswa dapat terhubung tanpa kabel | Pemancar Wi-Fi di ruang perpustakaan sekolah |',
        ],
        formulasOrRules: [
          'Siklus Eksekusi CPU (Machine Cycle):\n1. Fetch: Mengambil instruksi program dari memori utama (RAM).\n2. Decode: Menerjemahkan instruksi biner oleh Control Unit (CU).\n3. Execute: Menjalankan operasi hitung atau pemindahan data oleh ALU.\n4. Store: Menyimpan kembali hasil olahan ke register atau memori.',
        ],
        keyExamples: [
          '=IF(E2>=80, "Sangat Baik", "Cukup") → jika nilai E2 minimal 80 maka berpredikat "Sangat Baik".',
          'Komponen CPU yang menghitung perbandingan logika adalah ALU (Arithmetic Logic Unit).',
        ],
        thinkingPattern:
          'Ingat rumus dasar spreadsheet: SUM = jumlah, AVERAGE = rata-rata, IF = logika bersyarat, COUNT = hitung sel angka. Tanda dolar ($) berarti sel absolut terkunci. Pada CPU: ALU = berhitung, CU = pengendali alur, Register = memori tercepat.',
        speechText:
          'Bab tiga dan empat membahas Spreadsheet, Sistem Komputer, dan Jaringan. Rumus SUM untuk menjumlahkan, AVERAGE mencari rata-rata, dan IF untuk logika bersyarat. Tanda dolar mengunci sel absolut. Di dalam CPU, ALU menghitung operasi matematika dan logika, Control Unit mengatur siklus Fetch Decode Execute, dan Register adalah memori internal tercepat. LAN menghubungkan komputer lokal, Router mengarahkan rute paket data, dan Access Point memancarkan sinyal Wi-Fi.',
      },
    ],
  },

  ipa: {
    subjectId: 'ipa',
    curriculumTag: 'Kurikulum Merdeka · IPA Kelas VIII Semester Ganjil',
    overview:
      'Menguasai tiga bab utama Buku Resmi IPA SMP Kelas VIII Kemendikbudristek & modul MGMP Sidoarjo: Bab 1 Pengenalan Sel, Mikroskop, & Organisasi Kehidupan; Bab 2 Struktur dan Fungsi Tubuh Makhluk Hidup (Uji Bahan Makanan: Lugol, Benedict, Biuret, Kertas Buram; Sistem Pencernaan, Peredaran Darah 4 Ruang Jantung, Pernapasan Alveolus, serta 3 Tahap Pembentukan Urine Ginjal); serta Bab 3 Usaha, Energi (Ek = ½mv², Ep = mgh), Daya, dan Pesawat Sederhana (Tuas T-B-K, Katrol, Bidang Miring).',
    sources: [
      {
        title: 'Buku Resmi Ilmu Pengetahuan Alam SMP/MTs Kelas VIII PDF',
        publisher: 'Direktorat SMP Kemendikdasmen',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/nihhetXV2HttiYlpxmUUmEVP4AfunH7s4UhGs4pS.pdf',
      },
      {
        title: 'Rangkuman IPA Kelas 8 Bab 1: Pengenalan Sel dan Mikroskop',
        publisher: 'Portal Edukasi',
        url: 'https://portaledukasi.org/2023/06/22/ipa-kelas-8-bab-1-kurikulum-merdeka/',
      },
      {
        title: 'Usaha, Energi, dan Pesawat Sederhana Kelas 8 Kurikulum Merdeka',
        publisher: 'Ruangguru · Ruangbelajar',
        url: 'https://app.ruangguru.com/ruangbelajar/smp-kelas-8-kurikulum-merdeka/ipa/usaha-energi-dan-pesawat-sederhana-pesawat-sederhana',
      },
    ],
    sections: [
      {
        id: 'ipa-1',
        chapterTitle: 'Bab 1: Pengenalan Sel, Mikroskop, & Organisasi Kehidupan',
        summaryPoints: [
          'Sel adalah unit struktural dan fungsional terkecil dari makhluk hidup. Penemu istilah sel pertama kali adalah Robert Hooke (1665) saat mengamati sayatan gabus pohon ek dengan mikroskop sederhana.',
          'Tabel Bagian Mikroskop Cahaya & Fungsinya:\n| Bagian Mikroskop | Pengertian & Letak Posisi | Fungsi Utama | Cara Pengoperasian yang Benar |\n| --- | --- | --- | --- |\n| Lensa Okuler | Lensa yang berada di bagian paling atas dekat mata pengamat | Memperbesar bayangan dari lensa objektif (perbesaran 5×, 10×, atau 12,5×) | Dilihat langsung dengan satu atau dua mata |\n| Lensa Objektif | Lensa yang terpasang pada revolver di dekat preparat spesimen | Membentuk bayangan nyata, terbalik, dan diperbesar (perbesaran 4×, 10×, 40×, 100×) | Diputar lewat revolver dari perbesaran lemah ke kuat |\n| Makrometer (Pemutar Kasar) | Tombol putar berukuran besar di badan mikroskop | Menaik-turunkan tabung/meja mikroskop secara cepat untuk mencari fokus awal | Diputar perlahan saat lensa objektif perbesaran lemah |\n| Mikrometer (Pemutar Halus) | Tombol putar berukuran kecil di samping makrometer | Menggeser meja preparat secara sangat lambat dan presisi | Diputar untuk mempertajam bayangan yang masih agak buram |\n| Diafragma | Piringan berlubang aneka ukuran di bawah meja preparat | Mengatur intensitas jumlah cahaya yang masuk menuju kondensor | Diputar lubangnya sesuai kebutuhan terang redup preparat |\n| Rumus Perbesaran Total | Perhitungan matematis kekuatan mikroskop | M_total = M_okuler × M_objektif | Okuler 10× dan Objektif 40× → Perbesaran total = 400× |',
          'Tabel Komparasi Sel Tumbuhan vs Sel Hewan & Organisasi Kehidupan:\n| Organel / Tingkatan | Pengertian & Peran Fisiologis | Ciri pada Sel Tumbuhan | Ciri pada Sel Hewan | Contoh Nyata dalam Soal SAS |\n| --- | --- | --- | --- | --- |\n| Dinding Sel | Lapisan terluar dari selulosa yang kuat dan kaku | ADA (bentuk sel tetap dan kaku) | TIDAK ADA (bentuk sel lentur/elastis) | Menyebabkan batang tumbuhan berkayu tegak kokoh |\n| Kloroplas | Organel berklorofil tempat berlangsungnya fotosintesis | ADA (berisi zat hijau daun klorofil) | TIDAK ADA | Menghasilkan glukosa dan oksigen dari cahaya matahari |\n| Vakuola | Kantung membran penyimpan cadangan air dan zat makanan | SATU BERUKURAN SANGAT BESAR (sentral) | KECIL atau TIDAK ADA | Menjaga tekanan turgor sel tumbuhan |\n| Sentriol & Lisosom | Organel pembelahan sel dan pencernaan intraseluler | Umumnya tidak ada pada tumbuhan berbiji | ADA (berperan saat pembelahan sel) | Sentriol mengatur benang gelendong pada hewan |\n| Mitokondria | Organel respirasi seluler penghasil energi kimia | ADA di kedua sel (tumbuhan dan hewan) | ADA di kedua sel | Pusat pembangkit energi seluler (ATP) |\n| Tingkat Organisasi | Hierarki penyusun tubuh makhluk hidup | Sel → Jaringan → Organ → Sistem Organ → Organisme | Sel → Jaringan → Organ → Sistem Organ → Organisme | Xilem (air mineral akar ke daun), Floem (fotosintesis), Otot Jantung (involunter) |',
        ],
        formulasOrRules: [
          'Rumus Perbesaran Mikroskop: M_total = Perbesaran Lensa Okuler × Perbesaran Lensa Objektif.',
          'Hierarki Kehidupan: Sel (unit terkecil) → Jaringan (kumpulan sel sejenis) → Organ (jantung, lambung, daun) → Sistem Organ (pencernaan, peredaran darah) → Organisme (individu utuh).',
        ],
        keyExamples: [
          'Lensa okuler 10× dan lensa objektif 40× → Perbesaran total = 10 × 40 = 400 kali.',
          'Jika bayangan sudah tampak namun masih agak buram, putar Mikrometer (sekrup pemutar halus).',
        ],
        thinkingPattern:
          'Tiga ciri khas pembeda sel tumbuhan: memiliki Dinding Sel (bentuk kaku), memiliki Kloroplas (fotosintesis), dan Vakuola sentral berukuran besar.',
        speechText:
          'Bab satu IPA membahas Pengenalan Sel dan Mikroskop. Robert Hooke menemukan istilah sel pada tahun 1665. Perbesaran total mikroskop adalah okuler dikali objektif, dan mikrometer digunakan untuk mempertajam fokus bayangan. Mitokondria menghasilkan energi ATP. Tiga ciri khas sel tumbuhan adalah memiliki dinding sel kaku, kloroplas untuk fotosintesis, dan vakuola berukuran besar.',
      },
      {
        id: 'ipa-2',
        chapterTitle: 'Bab 2: Struktur dan Fungsi Tubuh Makhluk Hidup',
        summaryPoints: [
          'Tubuh manusia tersusun atas sistem organ yang bekerja terpadu mencerna nutrisi makanan, mengedarkan oksigen, melakukan pernapasan seluler, dan membuang sisa metabolisme beracun.',
          'Tabel Empat Uji Bahan Makanan Resmi Kemendikbud:\n| Reagen / Pereaksi Uji | Target Kandungan Nutrisi | Warna Awal Reagen | Perubahan Warna Positif Reaksi | Contoh Bahan Makanan Positif |\n| --- | --- | --- | --- | --- |\n| Larutan Lugol / Iodin | Amilum (Karbohidrat Zat Tepung) | Cokelat kekuningan transparan | Biru tua, biru kehitaman, atau ungu pekat | Nasi putih, tepung terigu, singkong, kentang, roti tawar |\n| Larutan Benedict (Fehling A+B) | Glukosa (Gula Sederhana Pereduksi) | Biru jernih (wajib dipanaskan) | Merah bata, jingga, atau kuning keruh | Air gula murni, sari buah manis, madu, sirup |\n| Larutan Biuret (NaOH + CuSO₄) | Protein | Biru muda | Ungu cerah atau lembayung | Putih telur, susu murni, tahu, tempe, daging ayam |\n| Uji Kertas Buram / HVS | Lemak dan Minyak | Buram kering | Menjadi transparan (tembus pandang bila disinari) | Minyak goreng, mentega, lemak gajih, kemiri tumbuk |',
          'Tabel 4 Ruang Jantung & Sistem Sirkulasi Darah Manusia:\n| Ruang Jantung / Pembuluh | Pengertian & Letak Anatomi | Ketebalan Dinding | Arah Aliran Darah | Kandungan Gas Dominan |\n| --- | --- | --- | --- | --- |\n| Serambi Kanan (Atrium Dextra) | Ruang jantung bagian atas kanan | Dinding tipis berotot | Menerima darah kotor dari seluruh tubuh via Vena Kava | Kaya Karbon Dioksida (CO₂) |\n| Bilik Kanan (Ventrikel Dexter) | Ruang jantung bagian bawah kanan | Dinding sedang | Memompa darah kotor ke paru-paru via Arteri Pulmonalis | Kaya Karbon Dioksida (CO₂) |\n| Serambi Kiri (Atrium Sinistra) | Ruang jantung bagian atas kiri | Dinding tipis berotot | Menerima darah bersih dari paru-paru via Vena Pulmonalis | Kaya Oksigen (O₂) |\n| Bilik Kiri (Ventrikel Sinister) | Ruang jantung bagian bawah kiri | Dinding PALING TEBAL & KUAT | Memompa darah bersih ke seluruh tubuh via pembuluh Aorta | Kaya Oksigen (O₂) |\n| Arteri Pulmonalis | Pembuluh nadi dari bilik kanan ke paru-paru | Tebal dan elastis | Menuju organ paru-paru | Satu-satunya arteri kaya CO₂ |\n| Vena Pulmonalis | Pembuluh balik dari paru-paru ke serambi kiri | Tipis elastis | Menuju serambi kiri jantung | Satu-satunya vena kaya O₂ |',
          'Tabel Sistem Pernapasan & Tiga Tahap Pembentukan Urine di Ginjal:\n| Sistem / Tahap | Pengertian Fisiologis | Lokasi Organ / Nefron Ginjal | Proses Biologis yang Berlangsung | Hasil Olahan & Karakteristik |\n| --- | --- | --- | --- | --- |\n| Alveolus Paru-paru | Gelembung udara berdinding tipis lembap | Ujung percabangan bronkiolus | Difusi pertukaran gas O₂ masuk ke kapiler dan CO₂ dilepas keluar | Tempat terjadinya pernapasan eksternal |\n| 1. Filtrasi (Penyaringan) | Penyaringan sel darah dan protein besar dari plasma darah | Glomerulus dan Kapsula Bowman | Darah bertekanan tinggi disaring, protein dan sel darah tetap di darah | Urine Primer (mengandung air, glukosa, asam amino, garam, urea) |\n| 2. Reabsorpsi (Penyerapan) | Penyerapan kembali zat berguna yang masih dibutuhkan tubuh | Tubulus Kontortus Proksimal (TKP) | Glukosa murni, asam amino, dan air diserap kembali ke kapiler darah | Urine Sekunder (mengandung air, urea, garam mineral, dan zat warna empedu) |\n| 3. Augmentasi (Pengeluaran) | Pengeluaran zat sisa racun yang tidak dibutuhkan tubuh lagi | Tubulus Kontortus Distalis (TKD) | Penambahan zat sisa urea, amonia, kreatinin, dan kelebihan obat | Urine Sebenarnya (dialirkan ke tubulus kolektivus menuju kandung kemih) |',
        ],
        formulasOrRules: [
          'Urutan Saluran Pencernaan: Mulut (enzim amilase/ptialin memecah amilum jadi maltosa) → Kerongkongan (gerak peristaltik) → Lambung (HCl membunuh kuman, pepsin mencerna protein) → Usus Halus (vili menyerap sari makanan) → Usus Besar (penyerapan air) → Anus.',
          'Urutan Saluran Pernapasan: Rongga Hidung → Faring → Laring → Trakea → Bronkus → Bronkiolus → Alveolus (difusi O₂ dan CO₂).',
          'Urutan Pembentukan Urine: Filtrasi di Glomerulus (Urine Primer) → Reabsorpsi di TKP (Urine Sekunder) → Augmentasi di TKD (Urine Sebenarnya).',
        ],
        keyExamples: [
          'Bahan makanan ditetesi Biuret berubah ungu → mengandung Protein; ditetesi Lugol berubah biru tua → mengandung Amilum.',
          'Pembuluh darah yang mengalirkan darah kaya CO₂ dari bilik kanan jantung ke paru-paru adalah Arteri Pulmonalis.',
        ],
        thinkingPattern:
          'Hafalkan 4 warna uji makanan: Lugol = Amilum (Biru tua); Benedict = Glukosa (Merah bata); Biuret = Protein (Ungu); Kertas = Lemak (Transparan). Ingat 3 tahap urine: F-R-A (Filtrasi-Glomerulus, Reabsorpsi-TKP, Augmentasi-TKD).',
        speechText:
          'Bab dua membahas Struktur dan Fungsi Tubuh Makhluk Hidup. Uji amilum memakai Lugol berwarna biru tua, uji glukosa memakai Benedict berwarna merah bata, uji protein memakai Biuret berwarna ungu, dan uji lemak memakai kertas buram menjadi transparan. Di mulut, amilase memecah amilum jadi maltosa. Arteri pulmonalis membawa darah kaya karbon dioksida ke paru-paru. Ginjal menyaring darah melalui tiga tahap: filtrasi di glomerulus menghasilkan urine primer, reabsorpsi di tubulus proksimal menghasilkan urine sekunder, dan augmentasi di tubulus distalis menghasilkan urine sebenarnya.',
      },
      {
        id: 'ipa-3',
        chapterTitle: 'Bab 3: Usaha, Energi, Daya, & Pesawat Sederhana',
        summaryPoints: [
          'Usaha dalam fisika terjadi apabila gaya resultan yang bekerja menyebabkan benda berpindah tempat. Pesawat sederhana adalah alat mekanis yang mempermudah usaha manusia dengan mengubah besar atau arah gaya.',
          'Tabel Konsep Usaha, Energi Mekanik, dan Daya Fisika:\n| Konsep Fisika | Pengertian Resmi Kemendikbud | Rumus Baku Matematis | Satuan SI | Syarat Keberlakuan & Keterangan |\n| --- | --- | --- | --- | --- |\n| Usaha (W) | Hasil kali antara gaya resultan searah dengan perpindahan benda | W = F_resultan × s | Joule (J = N·m) | Usaha bernilai NOL (W = 0) jika benda tidak berpindah tempat (s = 0), misal dorong tembok |\n| Resultan Gaya Searah | Dua gaya atau lebih yang bekerja mendorong ke arah yang sama | F_total = F₁ + F₂ | Newton (N) | Gaya-gaya yang searah dijumlahkan langsung sebelum dikali perpindahan |\n| Resultan Gaya Berlawanan | Gaya dorong melawan gaya gesek atau tarikan arah berlawanan | F_resultan = F_dorong - F_gesek | Newton (N) | Kurangkan gaya dorong dengan gaya gesek lantai sebelum dikali perpindahan s |\n| Energi Potensial Gravitasi | Energi yang dimiliki benda karena posisi ketinggiannya dari tanah | Ep = m × g × h | Joule (J) | m = massa (kg), g = percepatan gravitasi (10 m/s²), h = ketinggian (meter) |\n| Energi Kinetik | Energi yang dimiliki benda yang sedang bergerak dengan kecepatan v | Ek = ½ × m × v² | Joule (J) | v = kelajuan gerak benda (m/s). Kelajuan dua kali lipat membuat Ek naik 4 kali lipat |\n| Hukum Kekekalan Energi | Energi mekanik total pada sistem tertutup selalu bernilai kekal/tetap | Em = Ep + Ek = Konstan | Joule (J) | Pada PLTA: Energi Potensial air jatuh → Energi Kinetik turbin → Energi Listrik generator |\n| Daya Listrik / Mekanik | Kecepatan laju melakukan usaha per satuan waktu detik | P = W / t | Watt (W = J/s) | W = besar usaha (Joule), t = waktu durasi (sekon/detik) |',
          'Tabel Pengelompokan 3 Golongan Tuas (Pengungkit):\n| Golongan Tuas | Pengertian Posisi | Posisi Elemen di Tengah | Rumus Kesetimbangan & Keuntungan Mekanis | Contoh Alat Nyata Sehari-hari |\n| --- | --- | --- | --- | --- |\n| Tuas Golongan I | Titik tumpu berada di antara beban dan kuasa | TITIK TUMPU DI TENGAH (T) | w × l_b = F × l_k → KM = l_k / l_b | Gunting, tang penjepit kawat, jungkat-jungkit, linggis pencungkil |\n| Tuas Golongan II | Titik beban berada di antara tumpu dan kuasa | TITIK BEBAN DI TENGAH (B) | KM selalu > 1 (l_k selalu lebih panjang dari l_b) | Gerobak dorong roda satu, alat pemecah kemiri, pembuka tutup botol |\n| Tuas Golongan III | Titik kuasa berada di antara tumpu dan beban | TITIK KUASA DI TENGAH (K) | KM selalu < 1 (mengutamakan jangkauan gerak cepat) | Pinset medis, sekop penggali tanah, stapler kertas, penjepit roti, lengan manusia |',
          'Tabel Katrol, Bidang Miring, & Roda Berporos:\n| Jenis Pesawat Sederhana | Pengertian Cara Kerja | Rumus Keuntungan Mekanis (KM) | Rumus Gaya Kuasa (F) | Contoh Penerapan Nyata dalam Soal SAS |\n| --- | --- | --- | --- | --- |\n| Katrol Tetap Tunggal | Katrol yang porosnya terpasang diam di satu tempat | KM = 1 | F = w (gaya sama dengan berat beban) | Menimba air di tiang sumur (mengubah arah tarikan ke bawah) |\n| Katrol Bebas Bergerak | Katrol yang ikut bergerak bersama dengan beban muatan | KM = 2 | F = w / 2 (gaya kuasa menjadi setengah beban) | Mengangkat karung beras di gudang: beban 300 N ditarik gaya 150 N |\n| Katrol Majemuk (Takal) | Gabungan katrol tetap dan bebas dengan n utas tali penopang | KM = n (jumlah tali penopang) | F = w / n | Derek peti kemas pelabuhan: 4 tali penopang beban 2.400 N ditarik 600 N |\n| Bidang Miring | Lintasan miring landai penghubung dua ketinggian berbeda | KM = s / h (panjang papan ÷ tinggi) | F = (w × h) / s = w / KM | Menaikkan drum ke bak truk via papan landai; memanjangkan papan membuat F mengecil |\n| Baji & Ulir Sekrup | Modifikasi penerapan prinsip bidang miring ganda | Sudut baji runcing memperbesar daya belah | KM sebanding kerapatan ulir | Kapak pembelah kayu, pisau dapur, paku, pahat, ulir sekrup kayu |',
        ],
        formulasOrRules: [
          'Hafalan Posisi Tengah Tuas: Singkatan "T-B-K"\n• Golongan I = Tumpu di tengah\n• Golongan II = Beban di tengah\n• Golongan III = Kuasa di tengah',
          'Rumus Bidang Miring: KM = s / h = w / F. Semakin panjang papan (s) dan semakin kecil tinggi (h), keuntungan mekanis makin besar dan gaya dorong makin ringan.',
        ],
        keyExamples: [
          'Peti ditarik gaya 120 N ke kanan, gesek 30 N ke kiri, pindah 4 m → F_res = 120 - 30 = 90 N → W = 90 × 4 = 360 Joule.',
          'Drum w = 600 N dinaikkan papan miring s = 4,5 m ke bak truk h = 1,5 m → KM = 4,5/1,5 = 3; F = 600/3 = 200 Newton.',
        ],
        thinkingPattern:
          'Jika gaya berlawanan arah, kurangkan dulu sebelum dikali jarak perpindahan. Untuk Tuas, ingat singkatan "T-B-K" untuk melihat siapa yang ada di posisi tengah. Untuk Katrol bebas KM = 2, katrol tetap KM = 1.',
        speechText:
          'Bab tiga membahas Usaha, Energi, Daya, dan Pesawat Sederhana. Usaha adalah gaya resultan dikali perpindahan; jika benda tidak bergerak, usahanya nol Joule. Energi potensial dihitung massa kali gravitasi kali tinggi, sedangkan daya adalah usaha dibagi waktu. Pada tuas, ingat singkatan posisi tengah T B K: golongan satu tumpu di tengah, golongan dua beban di tengah, dan golongan tiga kuasa di tengah. Katrol tetap memiliki keuntungan mekanis satu, katrol bebas dua, sedangkan bidang miring panjang papan dibagi tinggi.',
      },
    ],
  },

  ips: {
    subjectId: 'ips',
    curriculumTag: 'Kurikulum Merdeka · IPS Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1 & Bab 2 Buku Resmi IPS SMP Kelas VIII Kemendikbudristek & Kurikulum Sidoarjo: Bab 1 Keragaman Alam Indonesia (Letak Geografis, Letak Astronomis 6°LU–11°LS dan 95°BT–141°BT, 3 Zona Waktu WIB-WITA-WIT, Bahan Tambang Golongan A-B-C, Dinamika Kependudukan, & Bonus Demografi), Bab 2 Keragaman Sosial Budaya (Tingkatan Norma, Lembaga Sosial, Mobilitas Sosial Horizontal/Vertikal/Antargenerasi, & Perdagangan Antarpulau), serta Pengayaan Sejarah Kerajaan Hindu-Buddha & Islam di Nusantara.',
    sources: [
      {
        title: 'Buku Resmi Ilmu Pengetahuan Sosial SMP/MTs Kelas VIII PDF',
        publisher: 'Direktorat SMP Kemendikdasmen',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/aBLt06rdGI4y0KGE8n5rgla2RXmfD4cF1F3mF8BH.pdf',
      },
      {
        title: 'Pengertian dan Contoh Mobilitas Sosial Horizontal serta Vertikal',
        publisher: 'Kumparan',
        url: 'https://kumparan.com/berita-terkini/pengertian-dan-contoh-mobilitas-sosial-horizontal-serta-vertikal-1yqo4ivAxVD',
      },
      {
        title: 'Sejarah Kerajaan Maritim Hindu-Buddha di Nusantara',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/sejarah-kerajaan-maritim-hindu-buddha-kutai-tarumanegara-kalingga',
      },
    ],
    sections: [
      {
        id: 'ips-1',
        chapterTitle: 'Bab 1: Kondisi Geografis, Letak Astronomis, SDA, & Kependudukan',
        summaryPoints: [
          'Indonesia memiliki letak strategis secara geografis di persilangan dua benua dan dua samudra, secara astronomis di daerah tropis, dan secara geologis di pertemuan tiga lempeng tektonik dunia.',
          'Tabel Letak Astronomis & Tiga Zona Waktu Indonesia:\n| Zona Waktu | Selisih terhadap GMT | Garis Bujur Meridian | Wilayah Provinsi yang Dicakup | Contoh Konversi Jam Soal SAS |\n| --- | --- | --- | --- | --- |\n| WIB (Waktu Indonesia Barat) | GMT + 7 Jam | 105° Bujur Timur | Seluruh Pulau Sumatra, Jawa, Madura, Kalimantan Barat, dan Kalimantan Tengah | Jika di Jakarta pukul 08.00 WIB... |\n| WITA (Waktu Indonesia Tengah) | GMT + 8 Jam (Selisih +1 jam dari WIB) | 120° Bujur Timur | Kalimantan Selatan, Kalimantan Timur, Kalimantan Utara, Sulawesi, Bali, NTB, NTT | ...maka di Bali/Makassar pukul 09.00 WITA... |\n| WIT (Waktu Indonesia Timur) | GMT + 9 Jam (Selisih +2 jam dari WIB) | 135° Bujur Timur | Seluruh Kepulauan Maluku, Maluku Utara, dan seluruh Tanah Papua | ...dan di Jayapura Papua pukul 10.00 WIT. |\n| Letak Astronomis Indonesia | 6° LU – 11° LS dan 95° BT – 141° BT | Membentang 46° bujur (3 zona waktu × 15° bujur) | Seluruh kepulauan Indonesia beriklim tropis dengan curah hujan tinggi | Bebas dari suhu beku ekstrem, kaya hutan hujan tropis |',
          'Tabel Klasifikasi Bahan Galian Tambang & Bentuk Piramida Penduduk:\n| Konsep SDA / Demografi | Pengertian Resmi Kemendikbud | Ciri Karakteristik & Golongan | Contoh Komoditas / Profil Wilayah |\n| --- | --- | --- | --- |\n| Tambang Golongan A (Strategis) | Barang tambang vital bagi pertahanan, keamanan, dan kedaulatan ekonomi negara | Dikuasai penuh oleh negara, menjadi sumber energi dan devisa utama nasional | Minyak bumi, gas alam, batu bara, nikel, dan uranium |\n| Tambang Golongan B (Vital) | Barang tambang yang memenuhi hajat hidup orang banyak dan industri | Dikelola negara bersama swasta berizin resmi | Emas, perak, tembaga, bauksit, besi, dan timah |\n| Tambang Golongan C (Industri/Galian) | Bahan galian yang digunakan langsung untuk bahan bangunan dan konstruksi | Banyak diusahakan masyarakat lokal di aliran sungai atau perbukitan | Pasir, batu kali, tanah liat, batu kapur, dan marmer |\n| Piramida Penduduk Ekspansif | Piramida berbentuk limas segitiga dengan dasar lebar | Angka kelahiran tinggi dan kematian menurun; didominasi usia muda (<15 tahun) | Piramida penduduk Indonesia dan negara berkembang |\n| Piramida Penduduk Stasioner | Piramida berbentuk granat lonjong dengan dasar dan tengah seimbang | Angka kelahiran dan kematian seimbang; didominasi penduduk dewasa | Negara maju berkembang stabil (Amerika Serikat, Prancis) |\n| Piramida Penduduk Konstriktif | Piramida berbentuk batu nisan dengan dasar sempit | Angka kelahiran sangat rendah; didominasi penduduk lanjut usia (>65 tahun) | Jepang, Jerman, dan Singapura |\n| Bonus Demografi & IPM | Keunggulan jumlah usia produktif (15–64 tahun) > nonproduktif | IPM mengukur 3 dimensi: Kesehatan (usia hidup), Pendidikan, dan Standar Hidup | Potensi kemajuan ekonomi jika SDM terampil dan terdidik |',
        ],
        formulasOrRules: [
          'Tahapan Kegiatan Pertambangan Berurutan: (1) Prospeksi (penyelidikan umum mencari indikasi awal) → (2) Eksplorasi (pemastian jumlah cadangan dan mutu) → (3) Eksploitasi (penambangan pengambilan bahan) → (4) Pengolahan/Pemurnian.',
          'Pola Angin Muson: Angin Muson Barat (Oktober–April) melewati samudra luas membawa musim hujan; Angin Muson Timur (April–Oktober) dari gurun Australia kering membawa musim kemarau.',
        ],
        keyExamples: [
          'Minyak bumi, batu bara, gas alam, dan nikel → Bahan Galian Golongan A (Strategis).',
          'Pukul 08.00 di Surabaya (WIB) setara dengan pukul 09.00 di Denpasar (WITA) dan pukul 10.00 di Jayapura (WIT).',
        ],
        thinkingPattern:
          'Hafalkan letak astronomis: 6°LU–11°LS dan 95°BT–141°BT. Ingat urutan zona waktu barat ke timur (WIB, WITA, WIT masing-masing beda 1 jam). Tambang strategis pertahanan/energi = Golongan A.',
        speechText:
          'Bab satu IPS membahas Letak Astronomis 6 derajat Lintang Utara sampai 11 derajat Lintang Selatan dan 95 derajat Bujur Timur sampai 141 derajat Bujur Timur, yang membagi Indonesia ke dalam tiga zona waktu WIB, WITA, dan WIT. Minyak bumi, gas alam, batu bara, dan nikel tergolong bahan galian Golongan A strategis. Piramida penduduk Indonesia berbentuk ekspansif dengan dominasi usia muda menuju bonus demografi.',
      },
      {
        id: 'ips-2',
        chapterTitle: 'Bab 2: Norma, Lembaga Sosial, Mobilitas Sosial, & Perdagangan Antarpulau',
        summaryPoints: [
          'Keteraturan masyarakat dijaga oleh tingkatan norma dan lembaga sosial, sedangkan mobilitas sosial menggambarkan dinamika perubahan status individu dalam struktur sosial.',
          'Tabel 4 Tingkatan Norma Sosial (Kekuatan Sanksi dari Ringan ke Berat):\n| Tingkatan Norma | Istilah Sosiologis | Pengertian Resmi Kemendikbud | Ciri Kekuatan Sanksi | Contoh Kasus Nyata di Masyarakat |\n| --- | --- | --- | --- | --- |\n| 1. Cara | Usage | Norma yang mengatur perbuatan individu dengan daya ikat sangat lemah | Hanya mendapat celaan ringan, cemoohan, atau teguran lisan | Bersendawa keras saat makan bersama di meja tamu |\n| 2. Kebiasaan | Folkways | Perbuatan yang dilakukan berulang-ulang dalam bentuk yang sama karena disukai | Mendapat teguran masyarakat atau sindiran halus | Menghormati orang lebih tua dengan mencium tangan, mendahului antrean |\n| 3. Tata Kelakuan | Mores | Aturan yang diterima masyarakat sebagai alat pengawas perilaku moral | Mendapat sanksi pengucilan sosial, rasa malu, atau denda moral | Menyontek saat ujian sekolah, melakukan perundungan teman |\n| 4. Adat Istiadat | Customs | Tata kelakuan yang kekal dan menyatu kuat dengan pola perilaku tradisi | Mendapat sanksi adat berat, penolakan upacara, atau diusir dari desa | Melanggar larangan adat perkawinan satu klan tradisi |\n| Asas Lex Superior | Asas Hukum | Peraturan yang lebih tinggi mengesampingkan peraturan lebih rendah | Peraturan daerah tidak boleh bertentangan dengan undang-undang | Asas utama tertib hierarki hukum nasional |',
          'Tabel Bentuk-Bentuk Mobilitas Sosial Masyarakat:\n| Bentuk Mobilitas Sosial | Pengertian Resmi Kemendikbud | Ciri Karakteristik Perubahan Status | Saluran & Faktor Pendorong / Penghambat | Contoh Kasus Nyata dalam Soal SAS |\n| --- | --- | --- | --- | --- |\n| Mobilitas Horizontal | Perpindahan posisi atau tempat tugas pada tingkatan sosial yang tetap sederajat | Tidak terjadi perubahan derajat, pangkat, atau kelas ekonomi | Rotasi kerja, mutasi tempat dinas | Guru SMP Negeri A dipindah tugas ke SMP Negeri B dengan gaji dan jabatan sama |\n| Mobilitas Vertikal Naik (Social Climbing) | Peningkatan status sosial dari lapisan rendah menuju kedudukan lebih tinggi | Terjadi kenaikan wewenang, penghasilan, dan kehormatan sosial | Saluran utama: Lembaga Pendidikan Formal & keahlian | Anak petani gigih belajar hingga meraih gelar dokter spesialis |\n| Mobilitas Vertikal Turun (Social Sinking) | Penurunan status sosial dari kedudukan tinggi menuju lapisan lebih rendah | Terjadi penurunan jabatan, kehormatan, atau kebangkrutan | Pelanggaran hukum, pemecatan, pensiun | Pejabat yang diberhentikan tidak hormat karena korupsi |\n| Mobilitas Antargenerasi | Perubahan status sosial yang terjadi antara dua generasi (orang tua vs anak) | Membandingkan taraf hidup generasi anak terhadap generasi ayah/ibunya | Pendidikan tinggi anak mengubah nasib keluarga | Ayah seorang buruh becak, anaknya berhasil menjadi direktur perusahaan |\n| Perdagangan Antarpulau | Transaksi jual beli barang antarpenduduk pulau dalam satu negara | Didorong perbedaan faktor produksi dan perbedaan tingkat harga komoditas | Memperluas pilihan barang konsumen & lapangan kerja | Pengiriman beras dari Jawa ke Kalimantan ditukar dengan hasil tambang |',
        ],
        formulasOrRules: [
          'Urutan Tingkatan Norma Sosial dari Sanksi Teringan ke Terberat: Cara (Usage) → Kebiasaan (Folkways) → Tata Kelakuan (Mores) → Adat Istiadat (Customs).',
          'Lembaga Keluarga: Merupakan agen sosialisasi primer pertama bagi anak sejak lahir untuk menanamkan budi pekerti dan ketertiban.',
        ],
        keyExamples: [
          'Anak petani miskin bersekolah hingga menjadi dokter spesialis → Mobilitas Vertikal Naik melalui saluran Lembaga Pendidikan.',
          'Guru dipindah tugas antarsekolah dengan pangkat tetap → Mobilitas Horizontal.',
        ],
        thinkingPattern:
          'Periksa derajat statusnya: jika status/derajatnya tetap sederajat = Horizontal; jika naik atau turun = Vertikal; jika membandingkan orang tua dengan anaknya = Antargenerasi.',
        speechText:
          'Bab dua membahas Norma, Lembaga, Mobilitas Sosial, dan Perdagangan Antarpulau. Empat tingkatan norma dari sanksi paling ringan adalah cara, kebiasaan, tata kelakuan, lalu adat istiadat. Lembaga keluarga adalah tempat sosialisasi primer pertama anak. Perpindahan posisi yang sederajat disebut mobilitas horizontal, sedangkan kenaikan derajat lewat pendidikan disebut mobilitas vertikal naik.',
      },
      {
        id: 'ips-3',
        chapterTitle: 'Bab 3: Sejarah Kerajaan Hindu-Buddha & Islam di Nusantara',
        summaryPoints: [
          'Nusantara memiliki jejak peradaban gemilang yang dipengaruhi kebudayaan Hindu-Buddha sejak abad ke-4 Masehi dan dilanjutkan era kebudayaan Islam sejak abad ke-7 hingga ke-13 Masehi.',
          'Tabel Teori Masuknya Kebudayaan Hindu-Buddha & Islam:\n| Agama & Teori | Tokoh Pencetus Teori | Pengertian & Landasan Bukti Sejarah | Kelebihan / Inti Argumen |\n| --- | --- | --- | --- |\n| Teori Brahmana (Hindu) | J.C. van Leur | Agama Hindu dibawa oleh kaum pendeta Brahmana yang diundang raja Nusantara | Kaum Brahmana yang menguasai kitab suci Weda, bahasa Sanskerta, dan huruf Pallawa |\n| Teori Ksatria (Hindu) | C.C. Berg & Mookerji | Agama Hindu dibawa oleh para prajurit dan bangsawan pelarian perang India | Adanya koloni militer prajurit India di berbagai bandar Nusantara |\n| Teori Waisya (Hindu) | N.J. Krom | Agama Hindu disebarkan oleh kaum pedagang India yang menetap dan menikah | Pedagang mengikuti angin muson dan bergaul lama dengan rakyat lokal |\n| Teori Arus Balik (Hindu) | F.D.K. Bosch | Cendekiawan Nusantara sendiri yang belajar ke India lalu kembali menyebarkannya | Dibuktikan adanya Prasasti Nalanda yang mencatat asrama pelajar Sriwijaya di India |\n| Teori Makkah (Islam) | Buya Hamka | Islam masuk ke Indonesia langsung dari Arab pada abad ke-7 Masehi | Adanya perkampungan pedagang Arab di Barus pesisir barat Sumatra sejak masa Dinasti Umayyah |\n| Teori Gujarat (Islam) | Snouck Hurgronje | Islam masuk dari Gujarat India pada abad ke-13 Masehi | Bukti nisan makam Sultan Malik al-Saleh Samudera Pasai bertarikh 1297 M |\n| Teori Persia (Islam) | Hoesein Djajadiningrat | Islam masuk dari Persia (Iran) | Adanya kesamaan tradisi peringatan 10 Muharram (Asyura) dan perayaan Tabuik |',
          'Tabel 6 Kerajaan Besar Nusantara (Hindu, Buddha, & Islam):\n| Kerajaan Nusantara | Corak Agama & Lokasi | Raja / Tokoh Termasyhur | Peninggalan Sejarah & Peristiwa Penting | Karakteristik Kejayaan |\n| --- | --- | --- | --- | --- |\n| Kutai Martadipura | Hindu tertua (Kalimantan Timur) | Raja Mulawarman | 7 Prasasti Yupa berhuruf Pallawa di tepi Sungai Mahakam | Raja dermawan menyedekahkan 20.000 ekor sapi kepada para Brahmana |\n| Sriwijaya | Buddha Mahayana (Sumatra) | Raja Balaputradewa | Prasasti Kedukan Bukit, Talang Tuo; pusat ilmu Buddha internasional | Kerajaan maritim terbesar yang menguasai jalur dagang Selat Malaka |\n| Majapahit | Hindu-Buddha (Jawa Timur) | Raja Hayam Wuruk & Mahapatih Gajah Mada | Sumpah Palapa (Amukti Palapa) menyatukan Nusantara; Candi Tikus | Masa keemasan persatuan Nusantara abad ke-14 Masehi |\n| Samudera Pasai | Islam pertama di Indonesia (Aceh) | Sultan Malik al-Saleh | Mata uang dirham emas, nisan makam bertarikh 1297 M | Bandar pelabuhan transit lada dan rempah-rempah terkemuka |\n| Demak | Islam pertama di Jawa (Jateng) | Raden Patah & Wali Songo (Sunan Kalijaga) | Masjid Agung Demak dengan arsitektur atap tumpang bersusun tiga | Akulturasi budaya dakwah wayang kulit dan tradisi Sekaten |\n| Gowa-Tallo | Islam di Sulawesi Selatan (Makassar) | Sultan Hasanuddin | Pelabuhan Somba Opu; benteng Fort Rotterdam | Dijuluki "Ayam Jantan dari Timur" karena gigih melawan monopoli VOC Belanda |',
        ],
        formulasOrRules: [
          'Bukti Akulturasi Budaya Islam-Lokal: Atap tumpang bersusun tiga pada Masjid Agung Demak menyerupai meru Hindu; Menara Masjid Kudus yang berbentuk mirip candi Jawa Timur; dakwah Sunan Kalijaga melalui wayang kulit.',
        ],
        keyExamples: [
          'Tujuh buah prasasti Yupa bertuliskan huruf Pallawa → Peninggalan Kerajaan Kutai dengan Raja Mulawarman.',
          'Sumpah Palapa yang diucapkan Mahapatih Gajah Mada bertujuan menyatukan seluruh wilayah Nusantara.',
        ],
        thinkingPattern:
          'Hafalkan tokoh kunci: Hindu tertua = Kutai (Mulawarman & Yupa); Buddha maritim = Sriwijaya (Balaputradewa); Penyatuan Nusantara = Majapahit (Gajah Mada); Islam pertama di Indonesia = Samudera Pasai; Islam pertama di Jawa = Demak; Sultan Hasanuddin = Gowa-Tallo.',
        speechText:
          'Bab tiga membahas Kerajaan Hindu-Buddha dan Islam di Nusantara. Teori Brahmana dikemukakan Van Leur, sedangkan Teori Makkah masuknya Islam dikemukakan Buya Hamka. Kerajaan Kutai adalah kerajaan Hindu tertua dengan tujuh prasasti Yupa, Sriwijaya kerajaan maritim Buddha terbesar di Selat Malaka, dan Majapahit mencapai kejayaan bersama Hayam Wuruk dan Sumpah Palapa Gajah Mada. Kerajaan Samudera Pasai adalah kerajaan Islam pertama di Indonesia, Demak kerajaan Islam pertama di Jawa, dan Sultan Hasanuddin dari Gowa-Tallo dijuluki Ayam Jantan dari Timur.',
      },
    ],
  },

  matematika: {
    subjectId: 'matematika',
    curriculumTag: 'Kurikulum Merdeka · Matematika Kelas VIII Semester Ganjil',
    overview:
      'Menguasai tiga bab pokok Buku Siswa & Buku Panduan Guru Matematika SMP Kelas VIII Kemendikbudristek (Mohammad Tohir, dkk.) serta Modul MGMP Matematika Sidoarjo: Bab 1 Bilangan Berpangkat, Bentuk Akar, & Bentuk Baku (Notasi Ilmiah); Bab 2 Teorema Pythagoras, Uji Kebalikan Segitiga, Tripel Pythagoras, Sudut Istimewa (30°-60°-90° & 45°-45°-90°), serta Rumus Jarak Kartesius; dan Bab 3 Persamaan Linier Satu Variabel (PLSV) serta Pertidaksamaan Linier Satu Variabel (PtLSV).',
    sources: [
      {
        title: 'Buku Siswa Matematika SMP/MTs Kelas VIII Kurikulum Merdeka (Mohammad Tohir, dkk.)',
        publisher: 'Kemendikdasmen · Sistem Informasi Perbukuan Indonesia (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Buku Panduan Guru Matematika SMP/MTs Kelas VIII Kurikulum Merdeka',
        publisher: 'Kemendikdasmen · Pusat Perbukuan Nasional',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Bilangan Berpangkat, Bentuk Akar, & Notasi Ilmiah Kelas 8 Kurikulum Merdeka',
        publisher: 'Portal Edukasi · Modul Pendamping Siswa',
        url: 'https://portaledukasi.org/',
      },
    ],
    sections: [
      {
        id: 'mtk-1',
        chapterTitle: 'Bab 1: Bilangan Berpangkat, Bentuk Akar, & Bentuk Baku',
        summaryPoints: [
          'Bilangan berpangkat bulat positif aⁿ didefinisikan sebagai perkalian berulang bilangan basis a sebanyak n kali. Operasi eksponen mengikuti sifat matematis yang pasti dan konsisten.',
          'Tabel Sifat Operasi Bilangan Berpangkat Bulat & Bentuk Akar:\n| Sifat Eksponen | Pengertian & Kaidah Baku | Rumus Baku Matematika | Ciri Syarat Keberlakuan | Contoh Perhitungan Soal SAS |\n| --- | --- | --- | --- | --- |\n| Perkalian Basis Sama | Pangkat dijumlahkan jika bilangan pokok (basis) bernilai sama | aᵐ × aⁿ = a^(m+n) | Basis a sama; bukan dikalikan pangkatnya! | 3⁴ × 3⁵ = 3^(4+5) = 3⁹ |\n| Pembagian Basis Sama | Pangkat dikurangkan jika basis sama | aᵐ ÷ aⁿ = a^(m-n) | a ≠ 0 | 3⁹ ÷ 3⁶ = 3^(9-6) = 3³ = 27 |\n| Pangkat Dipangkatkan | Eksponen dikalikan satu sama lain | (aᵐ)ⁿ = a^(m×n) | Eksponen bertumpuk | (2³)² = 2^(3×2) = 2⁶ = 64 |\n| Pangkat Perkalian Aljabar | Setiap faktor di dalam kurung dipangkatkan eksponen luar | (k · aᵐbⁿ)ᵖ = kᵖ · a^(m·p) · b^(n·p) | Berlaku untuk konstanta dan variabel | (2a³b²)³ = 2³ · a⁹ · b⁶ = 8a⁹b⁶ |\n| Pangkat Nol | Setiap bilangan bukan nol berpangkat nol bernilai satu | a⁰ = 1 | a ≠ 0; 0⁰ tak terdefinisi | 5⁰ = 1, (-7)⁰ = 1, 100⁰ = 1 |\n| Pangkat Negatif | Pangkat negatif berarti pecahan kebalikan pangkat positif | a⁻ⁿ = 1 / aⁿ | a ≠ 0 | 2⁻² = 1/2² = 1/4; 4⁻¹ = 1/4¹ = 1/4 |\n| Pangkat Pecahan | Eksponen pecahan diubah ke bentuk akar | a^(m/n) = ⁿ√(aᵐ) | a ≥ 0 untuk n genap | 27^(2/3) = (3³)^(2/3) = 3² = 9 |\n| Penjumlahan Bentuk Akar | Penjumlahan hanya berlaku pada akar dengan radikan sejenis | p√c ± q√c = (p ± q)√c | Angka di dalam akar harus sama | √75 + 2√12 - √48 = 5√3 + 4√3 - 4√3 = 5√3 |\n| Merasionalkan Penyebut | Mengalikan pembilang dan penyebut dengan bentuk sekawannya | c / (√a - √b) = [c(√a + √b)] / (a - b) | Menghilangkan tanda akar di penyebut | 12 / (√7 - √3) = [12(√7+√3)] / (7-3) = 3√7 + 3√3 |',
          'Tabel Penulisan Bentuk Baku (Notasi Ilmiah):\n| Kategori Bilangan | Pengertian Standar | Format Rumus Baku | Nilai Pangkat n | Contoh Soal SAS Sidoarjo |\n| --- | --- | --- | --- | --- |\n| Bilangan Sangat Besar (≥ 10) | Penulisan ringkas angka berorde jutaan ke atas | a × 10ⁿ dengan 1 ≤ a < 10 | n bernilai POSITIF (tanda koma digeser ke KIRI) | Jarak Bumi ke Matahari 150.000.000 km = 1,5 × 10⁸ km |\n| Bilangan Desimal Kecil (0 < x < 1) | Penulisan ringkas angka mikroskopis mendekati nol | a × 10⁻ⁿ dengan 1 ≤ a < 10 | n bernilai NEGATIF (tanda koma digeser ke KANAN) | Diameter sel darah merah 0,0000075 meter = 7,5 × 10⁻⁶ meter |',
        ],
        formulasOrRules: [
          'Miskonsepsi Fatal Perkalian: 3⁵ × 3² = 3^(5+2) = 3⁷ = 2.187 (Bukan 3¹⁰!). Jangan pernah mengalikan pangkat saat mengalikan basis yang sama.',
          'Identitas Selisih Kuadrat Akar: (p√m - √n)(p√m + √n) = (p√m)² - (√n)² = p²m - n. Contoh: (3√2 - √6)(3√2 + √6) = 18 - 6 = 12.',
        ],
        keyExamples: [
          'Persamaan Eksponen: 2^(3x - 1) = 32 = 2⁵ ⇒ 3x - 1 = 5 ⇒ 3x = 6 ⇒ x = 2.',
          'Pecahan Pangkat Negatif: 2⁻² + 4⁻¹ = 1/4 + 1/4 = 2/4 = 1/2.',
        ],
        thinkingPattern:
          'Ingat sifat eksponen: kali basis sama = pangkat dijumlahkan; bagi = pangkat dikurangkan; pangkat dipangkatkan = eksponen dikalikan; pangkat nol = 1; pangkat negatif = seper. Untuk bentuk baku, angka a harus antara 1 sampai kurang dari 10.',
        speechText:
          'Bab satu Matematika membahas Bilangan Berpangkat, Bentuk Akar, dan Bentuk Baku. Pangkat nol bernilai satu, dan pangkat negatif berarti seper pangkat positif. Pada perkalian basis sama pangkatnya dijumlahkan, bukan dikalikan. Bentuk baku ditulis a kali sepuluh pangkat n dengan nilai a antara satu sampai kurang dari sepuluh.',
      },
      {
        id: 'mtk-2',
        chapterTitle: 'Bab 2: Teorema Pythagoras & Penerapannya',
        summaryPoints: [
          'Teorema Pythagoras menyatakan bahwa pada setiap segitiga siku-siku, kuadrat panjang hipotenusa (sisi miring di depan sudut 90°) sama dengan jumlah kuadrat panjang dua sisi penyikunya.',
          'Tabel Teorema Pythagoras & Uji Kebalikan Segitiga:\n| Pengujian Segitiga | Pengertian Hubungan Sisi | Rumus Matematis Kuadrat Sisi | Karakteristik Segitiga | Contoh Ukuran Sisi dalam Soal SAS |\n| --- | --- | --- | --- | --- |\n| Segitiga Siku-Siku | Sudut terbesar bernilai tepat 90° | c² = a² + b² (dengan c sisi terpanjang) | Memenuhi Tripel Pythagoras | Sisi 6, 8, 10 cm → 10² = 100 = 6² + 8² (Siku-siku) |\n| Segitiga Lancip | Ketiga sudutnya bernilai kurang dari 90° | c² < a² + b² (kuadrat terpanjang lebih kecil) | Segitiga runcing | Sisi 5, 6, 7 cm → 7² = 49 < 5² + 6² = 61 (Lancip) |\n| Segitiga Tumpul | Salah satu sudutnya lebih besar dari 90° | c² > a² + b² (kuadrat terpanjang lebih besar) | Satu sudut merekah lebar | Sisi 8, 11, 15 cm → 15² = 225 > 8² + 11² = 185 (Tumpul) |\n| Mencari Sisi Miring (c) | Menghitung hipotenusa terpanjang | c = √(a² + b²) | Sisi di depan sudut siku-siku | Alas 9 m, tinggi 12 m → c = √(81+144) = 15 m |\n| Mencari Sisi Siku-Siku (a/b) | Menghitung salah satu sisi penyiku pendek | a = √(c² - b²) atau b = √(c² - a²) | Mengurangkan kuadrat sisi miring | Tangga c = 15 m, jarak dasar b = 9 m → tinggi a = √(225-81) = 12 m |',
          'Tabel Tripel Pythagoras, Segitiga Istimewa, & Koordinat Kartesius:\n| Konsep Geometri | Pengertian & Bentuk Bangun | Rumus / Perbandingan Baku Sisi | Karakteristik Kunci | Contoh Hitungan Soal SAS |\n| --- | --- | --- | --- | --- |\n| Lima Tripel Pythagoras Dasar | Tiga bilangan bulat positif pengisi sisi siku-siku | (3, 4, 5) · (5, 12, 13) · (7, 24, 25) · (8, 15, 17) · (9, 40, 41) | Berlaku untuk semua bilangan kelipatannya (mis. 6-8-10, 10-24-26) | AC = 26 cm, AB = 10 cm → BC = 24 cm (kelipatan 5-12-13) |\n| Segitiga Sudut 30° - 60° - 90° | Segitiga siku-siku khusus dari setengah segitiga sama sisi | Sisi depan 30° : 60° : 90° = 1 : √3 : 2 | Hipotenusa selalu bernilai dua kali lipat sisi depan 30° | Hipotenusa = 16 cm → sisi depan 30° = 8 cm, depan 60° = 8√3 cm |\n| Segitiga Sudut 45° - 45° - 90° | Segitiga siku-siku sama kaki (diagonal persegi) | Sisi kaki : kaki : hipotenusa = 1 : 1 : √2 | Diagonal persegi = s√2 | Diagonal persegi 10√2 cm → sisi s = 10 cm, Luas = 100 cm² |\n| Belah Ketupat | Bangun datar 4 sisi sama panjang dengan diagonal tegak lurus | Sisi s² = (d₁/2)² + (d₂/2)² ; Luas = (d₁ × d₂) ÷ 2 | Membentuk 4 segitiga siku-siku di titik potong tengah | Keliling 68 m (s=17), d₁=16 (½d₁=8) → ½d₂=15 (d₂=30), Luas = 240 m² |\n| Jarak Dua Titik Kartesius | Jarak garis lurus antara titik A(x₁, y₁) dan B(x₂, y₂) | d = √((x₂ - x₁)² + (y₂ - y₁)²) | Penerapan Pythagoras pada koordinat Cartesius | Titik P(-2, 1) dan Q(6, 7) → d = √((6-(-2))² + (7-1)²) = √(64+36) = 10 satuan |',
        ],
        formulasOrRules: [
          'Uji Kebalikan Pythagoras: Selalu kuadratkan sisi terpanjang c terlebih dahulu secara terpisah, lalu bandingkan dengan (a² + b²). Jika c² > a² + b² maka segitiga TUMPUL.',
          'Navigasi Kapal: Bergerak ke Utara lalu ke Timur membentuk sudut siku-siku 90°. Jarak terpendek kapal dari titik awal adalah sisi miring hipotenusa: d = √(Utara² + Timur²).',
        ],
        keyExamples: [
          'Kapal berlayar ke Utara 12 km, lalu ke Timur 9 km → Jarak terpendek = √(12² + 9²) = √225 = 15 km.',
          'Titik P(-2, 1) dan Q(6, 7) → Jarak d = √((8)² + (6)²) = √100 = 10 satuan.',
        ],
        thinkingPattern:
          'Cari sisi di depan sudut siku-siku 90° sebagai hipotenusa terpanjang c. Pada soal persegi, diagonal adalah sisi dikali akar dua (d = s√2). Pada segitiga 30-60-90 derajat, sisi di depan 30 derajat adalah setengah dari hipotenusa.',
        speechText:
          'Bab dua membahas Teorema Pythagoras. Kuadrat sisi miring sama dengan jumlah kuadrat dua sisi penyikunya. Jika kuadrat sisi terpanjang lebih kecil dari jumlah kuadrat dua sisi lain maka segitiga lancip, dan jika lebih besar maka tumpul. Ingat segitiga istimewa tiga puluh enam puluh sembilan puluh berbanding satu banding akar tiga banding dua, dan segitiga empat puluh lima derajat berbanding satu banding satu banding akar dua.',
      },
      {
        id: 'mtk-3',
        chapterTitle: 'Bab 3: Persamaan & Pertidaksamaan Linier Satu Variabel (PLSV & PtLSV)',
        summaryPoints: [
          'PLSV adalah kalimat terbuka bervariabel tunggal derajat 1 yang dihubungkan tanda sama dengan (=). PtLSV menggunakan tanda ketidaksamaan dan himpunan penyelesaiannya dapat digambarkan pada garis bilangan.',
          'Tabel Konsep Baku PLSV vs PtLSV:\n| Aspek Pembeda | Persamaan Linier Satu Variabel (PLSV) | Pertidaksamaan Linier Satu Variabel (PtLSV) |\n| --- | --- | --- |\n| Pengertian Resmi Kemendikbud | Kalimat terbuka yang memuat tepat satu variabel berpangkat satu dengan relasi sama dengan | Kalimat terbuka yang memuat tepat satu variabel berpangkat satu dengan relasi ketidaksamaan |\n| Bentuk Umum Baku | ax + b = c dengan a ≠ 0 dan a, b, c konstanta real | ax + b < c, ax + b > c, ax + b ≤ c, atau ax + b ≥ c (a ≠ 0) |\n| Tanda Hubung Relasi | Tanda sama dengan (=) | Tanda ketidaksamaan: < (kurang dari), > (lebih dari), ≤ (maksimal), ≥ (minimal) |\n| Ciri Khas Penyelesaian | Memiliki tepat satu nilai penyelesaian tunggal x | Memiliki banyak anggota himpunan penyelesaian yang digambarkan pada garis bilangan |\n| Aturan Khusus Perkalian Negatif | Nilai x tetap sama tanda di kedua ruas | ATURAN EMAS: Jika kedua ruas dikali/dibagi BILANGAN NEGATIF, TANDA WAJIB DIBALIK |\n| Contoh Persamaan / Soal SAS | 5x - 7 = 2x + 11 ⇒ 3x = 18 ⇒ x = 6 (nilai 2x + 3 = 15) | 4 - 3x ≥ 19 ⇒ -3x ≥ 15 ⇒ dibagi (-3) tanda dibalik ⇒ x ≤ -5 |',
          'Tabel Kata Kunci Soal Cerita PtLSV & Tanda Garis Bilangan:\n| Kata Kunci Soal Cerita | Simbol PtLSV | Makna Batas Angka | Tanda Titik pada Garis Bilangan | Contoh Kasus Soal SAS Sidoarjo |\n| --- | --- | --- | --- | --- |\n| "Kurang dari" / "di bawah" | < | Nilai batas TIDAK IKUT dalam penyelesaian | Titik KOSONG (○) lingkaran tidak diarsir | Suhu ruangan kurang dari 20°C (x < 20) |\n| "Lebih dari" / "di atas" | > | Nilai batas TIDAK IKUT dalam penyelesaian | Titik KOSONG (○) panah ke kanan | Nilai ulangan harus lebih dari 75 (x > 75) |\n| "Maksimal" / "paling banyak" / "tidak lebih dari" | ≤ | Nilai batas IKUT serta sebagai batas teratas | Titik PENUH / PEJAL (●) lingkaran hitam | Kapasitas lift barang maksimal 600 kg: 65 + 25x ≤ 600 |\n| "Minimal" / "paling sedikit" / "tidak kurang dari" | ≥ | Nilai batas IKUT serta sebagai batas terbawah | Titik PENUH / PEJAL (●) lingkaran hitam | Nilai rata-rata tuntas minimal 80: (76+82+74+x)/4 ≥ 80 ⇒ x ≥ 88 |',
        ],
        formulasOrRules: [
          'Aturan Emas PtLSV (Wajib Diingat!):\nJika mengalikan atau membagi kedua ruas dengan bilangan negatif (-), maka arah tanda pertidaksamaan WAJIB DIBALIK:\n• < berubah menjadi >\n• > berubah menjadi <\n• ≤ berubah menjadi ≥\n• ≥ berubah menjadi ≤',
          'PLSV Pecahan: Kalikan kedua ruas dengan KPK seluruh angka penyebut untuk menghilangkan pecahan sebelum menyederhanakan suku sejenis.',
        ],
        keyExamples: [
          '4 - 3x ≥ 19 ⇒ -3x ≥ 15 ⇒ kedua ruas dibagi -3 tanda dibalik ⇒ x ≤ -5. Himpunan bulat: {..., -7, -6, -5}.',
          'Pecahan: (2x - 1)/3 = (x + 5)/2 ⇒ kalikan KPK 6 ⇒ 2(2x - 1) = 3(x + 5) ⇒ 4x - 2 = 3x + 15 ⇒ x = 17.',
        ],
        thinkingPattern:
          'Periksa apakah soal menanyakan x saja atau nilai ekspresi lanjutan (misal 2x + 3 atau Luas). Pada PtLSV, selalu waspada membalik tanda saat membagi dengan angka negatif (-)! Kata maksimal berarti ≤, minimal berarti ≥.',
        speechText:
          'Bab tiga membahas Persamaan dan Pertidaksamaan Linier Satu Variabel. PLSV memiliki satu variabel berpangkat satu dengan tanda sama dengan. Pada PtLSV kata maksimal berarti kurang dari atau sama dengan, sedangkan minimal berarti lebih dari atau sama dengan. Ingat aturan emas: jika kedua ruas dikali atau dibagi bilangan negatif, arah tanda pertidaksamaan wajib dibalik.',
      },
    ],
  },

  pai: {
    subjectId: 'pai',
    curriculumTag: 'Kurikulum Merdeka · PAI & Budi Pekerti Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–5 Buku Resmi PAI dan Budi Pekerti SMP Kelas VIII Kemendikbudristek & Kurikulum Sidoarjo: Bab 1 Pelestarian Alam & Tajwid Hukum Ra serta Lam Jalalah, Bab 2 Iman kepada Kitab-Kitab Allah & 100 Lembaran Suhuf, Bab 3 Akhlak Terpuji (Jujur As-Sidqu, Amanah, Tasamuh), Bab 4 Fikih Salat Khusus (Salat Gerhana Kusuf/Khusuf, Salat Istiska, dan Salat Jenazah beserta ketentuan kain kafan 3/5 lapis), serta Bab 5 Sejarah Daulah Abbasiyah di Baghdad (750–1258 M) pada Masa Keemasan Islam (Baitul Hikmah, Harun ar-Rasyid, Al-Khawarizmi, Ibnu Sina).',
    sources: [
      {
        title: 'Buku Siswa PAI dan Budi Pekerti SMP/MTs Kelas VIII Kurikulum Merdeka',
        publisher: 'Kemendikdasmen · Sistem Informasi Perbukuan Indonesia (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'PAI Kelas 8 Bab 1: Inspirasi Al-Qur\'an Melestarikan Alam & Tajwid',
        publisher: 'Portal Edukasi',
        url: 'https://portaledukasi.org/2023/06/26/pai-kelas-8-bab-1-kurikulum-merdeka/',
      },
      {
        title: 'Sejarah Peradaban Islam: Masa Kejayaan Daulah Abbasiyah di Baghdad',
        publisher: 'Kompas.com Skola',
        url: 'https://www.kompas.com/skola/read/2023/05/12/100000069/sejarah-peradaban-islam-masa-kejayaan-daulah-abbasiyah',
      },
    ],
    sections: [
      {
        id: 'pai-1',
        chapterTitle: 'Bab 1: Pelestarian Alam & Tajwid (Hukum Ra & Lam Jalalah)',
        summaryPoints: [
          'Al-Qur\'an mengajarkan pelestarian lingkungan hidup dan larangan membuat kerusakan di bumi, sekaligus pedoman membaca Al-Qur\'an secara tartil menggunakan kaidah tajwid yang benar.',
          'Tabel Dalil Al-Qur\'an & Hadis Pelestarian Lingkungan Hidup:\n| Sumber Dalil | Lafaz / Surah & Ayat | Pengertian Resmi & Terjemahan Inti | Pesan Moral & Contoh Pengamalan Siswa |\n| --- | --- | --- | --- |\n| Q.S. ar-Rum (30): 41 | ظَهَرَ الْفَسَادُ فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ | Telah tampak kerusakan di darat dan di laut akibat ulah perbuatan tangan manusia | Manusia dilarang merusak alam; menjaga kebersihan saluran air dan tidak membuang sampah sembarangan |\n| Q.S. Ibrahim (14): 32 | اللّٰهُ الَّذِيْ خَلَقَ السَّمٰوٰتِ وَالْاَرْضَ وَاَنْزَلَ مِنَ السَّمَاۤءِ مَاۤءً | Allah yang menurunkan air hujan dari langit untuk menumbuhkan buah-buahan dan menundukkan bahtera | Bersyukur atas nikmat air bersih dan sarana transportasi air untuk kemaslahatan umat |\n| Q.S. az-Zukhruf (43): 13 | سُبْحٰنَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهٗ مُقْرِنِيْنَ | Maha Suci Allah yang telah menundukkan kendaraan ini bagi kami, padahal kami sebelumnya tidak mampu | Doa adab ketika menaiki kendaraan bermotor atau sarana transportasi darat/laut |\n| Hadis Riwayat Bukhari | مَنْ نَصَبَ شَجَرَةً أَوْ غَرَسَ غَرْسًا... | Setiap muslim yang menanam pohon lalu buahnya dimakan manusia atau binatang | Menanam pohon dan menjaga penghijauan sekolah bernilai pahala sedekah jariyah |',
          'Tabel Hukum Tajwid Lam Jalalah & Huruf Ra (ر):\n| Hukum Tajwid | Pengertian Ilmu Tajwid | Syarat Harakat Huruf Sebelumnya | Ciri Karakter Suara | Contoh Lafaz Al-Qur\'an dalam Soal SAS |\n| --- | --- | --- | --- | --- |\n| Lam Jalalah Tarqiq | Huruf Lam pada lafaz Allah (اللّٰه) dibaca TIPIS | Didahului huruf berharakat KASRAH (bunyi "i") | Mulut tidak membulat, suara tipis mengalir ringan | بِسْمِ اللّٰهِ (Bismillahi), فِي دِينِ اللّٰهِ (Fii diinillahi) |\n| Lam Jalalah Tafkhim | Huruf Lam pada lafaz Allah (اللّٰه) dibaca TEBAL | Didahului huruf berharakat FATHAH (a) atau DHAMMAH (u) | Bibir sedikit membulat, pangkal lidah terangkat tebal | قُلْ هُوَ اللّٰهُ (Qul huwallahu), عَبْدُ اللّٰهِ (\'Abdullahi) |\n| Huruf Ra Tarqiq | Huruf Ra (ر) dibaca TIPIS | Ra berharakat KASRAH, atau waqaf didahului ya sukun | Suara ra tipis bergetar ringan | رِزْقًا (Rizqan), خَبِيْرٌ dibaca khabiir |\n| Huruf Ra Tafkhim | Huruf Ra (ر) dibaca TEBAL | Ra berharakat FATHAH / DHAMMAH, atau sukun didahului a/u | Suara ra bergetar tebal memenuhi rongga mulut | رَبَّنَا (Rabbana), كَفَرُوْا (Kafaruu), قُرْاٰنٌ (Qur\'an) |',
        ],
        formulasOrRules: [
          'Kunci Kilat Lam Jalalah: Cukup lihat harakat satu huruf sebelum tulisan "Allah".\n• Bunyi "i" (Kasrah) → TIPIS (Tarqiq)\n• Bunyi "a" (Fathah) atau "u" (Dhammah) → TEBAL (Tafkhim)',
        ],
        keyExamples: [
          'Lafaz "بِسْمِ اللّٰهِ" (Mim berharakat kasrah) → Lam Jalalah Tarqiq (tipis).',
          'Lafaz "قُلْ هُوَ اللّٰهُ أَحَدٌ" (Wawu berharakat fathah) → Lam Jalalah Tafkhim (tebal).',
        ],
        thinkingPattern:
          'Pada soal Lam Jalalah, perhatikan tanda baris tepat sebelum kata Allah: jika baris bawah (kasrah) pilih Tarqiq/Tipis; jika baris atas (fathah) atau depan (dhammah) pilih Tafkhim/Tebal.',
        speechText:
          'Bab satu PAI membahas Pelestarian Alam dan Tajwid. Surah ar-Rum ayat 41 mengingatkan bahwa kerusakan darat dan laut terjadi akibat ulah manusia, dan menanam pohon bernilai pahala sedekah. Untuk Lam Jalalah, dibaca tipis jika didahului harakat kasrah seperti bismillah, dan dibaca tebal jika didahului fathah atau dhammah seperti huwallahu.',
      },
      {
        id: 'pai-2',
        chapterTitle: 'Bab 2 & 3: Iman kepada Kitab-Kitab Allah & Akhlak Mulia',
        summaryPoints: [
          'Beriman kepada kitab-kitab Allah merupakan rukun iman ke-3. Orang beriman wajib mempraktikkan sifat amanah, jujur dalam perkataan dan perbuatan, serta toleran dalam kehidupan bermasyarakat.',
          'Tabel 4 Kitab Suci Allah & 100 Lembaran Suhuf Resmi Kemendikbud:\n| Nama Kitab / Suhuf | Nabi Penerima Wahyu | Bahasa Asli Resmi Buku Kemendikbud | Ciri Karakteristik & Hubungan Syariat | Dalil Jaminan Keaslian Al-Qur\'an |\n| --- | --- | --- | --- | --- |\n| Kitab Taurat | Nabi Musa a.s. | Bahasa Ibrani | Diturunkan di Bukit Tursina untuk membimbing Bani Israil | Berisi hukum syariat Taurat masa lampau |\n| Kitab Zabur | Nabi Daud a.s. | Bahasa Qibti | Diturunkan kepada raja Bani Israil; memuat puji-pujian dan doa | Mazmur puji-pujian tanpa hukum syariat baru |\n| Kitab Injil | Nabi Isa a.s. | Bahasa Suryani | Memuat ajaran ketauhidan murni, kasih sayang, dan kabar nabi terakhir | Menghapus sebagian hukum berat syariat terdahulu |\n| Kitab Al-Qur\'an | Nabi Muhammad saw. | Bahasa Arab | Kitab suci penyempurna seluruh kitab, berlaku untuk seluruh umat manusia sedunia | Q.S. al-Hijr (15): 9 menjamin kemurnian Al-Qur\'an selamanya |\n| Suhuf Nabi Syits a.s. | Nabi Syits a.s. | Lembaran wahyu terpisah | Memuat ajaran tauhid dan petunjuk hidup awal | Berjumlah 50 suhuf |\n| Suhuf Nabi Idris a.s. | Nabi Idris a.s. | Lembaran wahyu terpisah | Memuat ajaran hikmah, ilmu, dan ketauhidan | Berjumlah 30 suhuf |\n| Suhuf Nabi Ibrahim a.s. | Nabi Ibrahim a.s. | Lembaran wahyu terpisah | Disebutkan dalam Surah an-Najm dan al-A\'la | Berjumlah 10 suhuf |\n| Suhuf Nabi Musa a.s. | Nabi Musa a.s. | Lembaran wahyu sebelum Taurat | Suhuf lembaran sebelum kitab Taurat utuh diturunkan | Berjumlah 10 suhuf (Total = 100 Suhuf) |',
          'Tabel Tiga Sifat Akhlak Terpuji (Mahmudah):\n| Sifat Akhlak Terpuji | Pengertian Resmi Kemendikbud | Ciri Karakteristik Perilaku | Lawan Sifat & Bahayanya | Dalil Al-Qur\'an & Contoh Nyata Remaja |\n| --- | --- | --- | --- | --- |\n| Jujur (As-Sidqu) | Kesesuaian antara niat hati, perkataan lisan, dan tindakan kenyataan | Tidak berdusta, tidak merekayasa data, tidak menyontek saat ujian sekolah | Kidzib (dusta/kebohongan) yang merusak kepercayaan | Q.S. at-Taubah (9): 119 ("...dan hendaklah kamu bersama orang-orang yang jujur/benar") |\n| Amanah | Menyampaikan hak kepada pemiliknya dan dapat dipercaya memegang tanggung jawab | Menjaga titipan barang, disiplin belajar, merawat tubuh sehat (amanah pada diri sendiri) | Khianat (mengingkari amanah) yang merupakan ciri orang munafik | Menjaga kesehatan diri dan mengerjakan tugas kelompok sekolah dengan tanggung jawab |\n| Toleransi (Tasamuh) | Sikap menghargai dan menghormati perbedaan keyakinan tanpa kompromi akidah | Rukun bertetangga beda suku/agama, bekerja sama sosial kemanusiaan tanpa ikut ritual ibadahnya | Fanatisme sempit, diskriminasi, dan intoleransi | Q.S. al-Kafirun: 6 ("Untukmu agamamu, dan untukkulah agamaku") |',
        ],
        formulasOrRules: [
          'Hafalan Jumlah 100 Suhuf: 50 (Nabi Syits) + 30 (Nabi Idris) + 10 (Nabi Ibrahim) + 10 (Nabi Musa).',
          'Sikap terhadap Kitab Terdahulu: Umat Islam wajib meyakini keberadaannya (beriman secara global/ijmali), namun pedoman syariat yang diamalkan hanya Al-Qur\'an karena kitab sebelumnya telah mengalami perubahan oleh tangan manusia.',
        ],
        keyExamples: [
          'Mengerjakan ujian sendiri tanpa menyontek meski pengawas keluar sebentar → Jujur dalam perbuatan nyata.',
          'Bahasa asli kitab Zabur menurut buku Kemendikbud adalah Bahasa Qibti, Injil Bahasa Suryani, Taurat Bahasa Ibrani.',
        ],
        thinkingPattern:
          'Hafalkan pasangan kitab-nabi-bahasa: Taurat-Musa-Ibrani; Zabur-Daud-Qibti; Injil-Isa-Suryani; Al-Qur\'an-Muhammad-Arab. Jumlah suhuf 100 terbagi 50-30-10-10. Dalil jujur: Q.S. at-Taubah: 119.',
        speechText:
          'Bab dua dan tiga membahas Iman kepada Kitab Allah dan Akhlak Mulia. Taurat untuk Nabi Musa berbahasa Ibrani, Zabur untuk Nabi Daud berbahasa Qibti, Injil untuk Nabi Isa berbahasa Suryani, dan Al-Qur\'an untuk Nabi Muhammad saw. dijamin kemurniannya dalam Surah al-Hijr ayat sembilan. Seratus suhuf terbagi 50 untuk Syits, 30 untuk Idris, 10 untuk Ibrahim, dan 10 untuk Musa. Sifat jujur diperintahkan dalam Surah at-Taubah ayat 119.',
      },
      {
        id: 'pai-3',
        chapterTitle: 'Bab 4 & 5: Fikih Salat Khusus & Sejarah Daulah Abbasiyah (750–1258 M)',
        summaryPoints: [
          'Fikih ibadah mengatur salat khusus dalam kondisi gerhana, kemarau, dan kematian muslim. Sejarah peradaban mencatat masa keemasan Daulah Abbasiyah di Baghdad sebagai puncak peradaban ilmu dunia.',
          'Tabel Perbandingan Salat Gerhana, Salat Istiska, dan Salat Jenazah:\n| Jenis Salat Khusus | Hukum Pelaksanaan | Jumlah Rakaat / Takbir | Gerakan Khas & Tata Cara | Ketentuan Khotbah & Doa |\n| --- | --- | --- | --- | --- |\n| Salat Gerhana (Kusuf = Matahari, Khusuf = Bulan) | Sunah Muakkad | 2 rakaat | Memiliki 4 kali berdiri/baca Al-Fatihah, 4 kali rukuk, dan 4 kali sujud | Disertai 2 khotbah SETELAH salam; bacaan salat gerhana bulan dinyaringkan (jahr) |\n| Salat Istiska (Memohon Hujan) | Sunah Muakkad | 2 rakaat berjamaah di tanah lapang | Dikerjakan seperti salat Id dengan takbir tambahan di rakaat 1 dan 2 | Didahului anjuran puasa 4 hari & tobat; khatib membalikkan sorban/selendang saat berdoa |\n| Salat Jenazah | Fardu Kifayah | Berdiri sempurna dengan 4 kali takbir | Dikerjakan TANPA gerakan rukuk, TANPA iktidal, dan TANPA sujud | Takbir 1: Al-Fatihah · Takbir 2: Salawat · Takbir 3: Doa Jenazah · Takbir 4: Doa Penutup |\n| Ketentuan Kain Kafan Jenazah | Sunah Muakkad Syariat | Laki-laki = 3 lapis kain putih; Perempuan = 5 lapis kain putih | Bersih, diutamakan warna putih, diberi wewangian non-alkohol | 3 lapis untuk laki-laki; 5 lapis untuk perempuan (kain basahan, baju kurung, kerudung, 2 kain kafan) |\n| Posisi Berdiri Imam Salat Jenazah | Sunah Rasulullah saw. | Jenazah Laki-laki: Imam sejajar KEPALA | Jenazah Perempuan: Imam sejajar PERUT / PINGGANG | Makmum berdiri berbaris di belakang imam membentuk shaf ganjil (minimal 3 shaf) |',
          'Tabel Sejarah Masa Keemasan Daulah Abbasiyah di Baghdad (750–1258 M):\n| Aspek Peradaban | Pengertian & Fakta Sejarah Resmi Kemendikbud | Tokoh Pemimpin / Ilmuwan Termasyhur | Karya Monumental & Warisan Dunia |\n| --- | --- | --- | --- |\n| Berdirinya Dinasti | Kekhalifahan Islam ketiga menggantikan Dinasti Umayyah pada tahun 750 M | Didirikan oleh Abu Abbas as-Saffah; berpusat di kota Baghdad (Irak) | Membangun kota bundar Baghdad sebagai pusat perdagangan dan peradaban dunia |\n| Puncak Masa Keemasan | Era kemakmuran dan ilmu pengetahuan (The Islamic Golden Age) | Khalifah Harun ar-Rasyid & Khalifah Al-Ma\'mun | Terciptanya stabilitas politik, kesejahteraan rakyat, dan gerakan penerjemahan massal |\n| Lembaga Baitul Hikmah | Perpustakaan raksasa, pusat riset, observatorium, dan akademi penerjemahan di Baghdad | Didirikan Harun ar-Rasyid dan dikembangkan besar-besaran oleh Al-Ma\'mun | Menerjemahkan karya filsafat, astronomi, kedokteran Yunani, Persia, dan India ke bahasa Arab |\n| Tokoh Matematika & Astronomi | Al-Khawarizmi (Bapak Aljabar Dunia) | Menemukan konsep angka nol (0) dan rumus Aljabar | Kitab Al-Jabr wa Al-Muqabala yang menjadi rujukan ilmu hitung komputer modern |\n| Tokoh Kedokteran | Ibnu Sina (Avicenna) | Menemukan penularan penyakit via air dan metode karantina medis | Kitab Al-Qanun fi at-Tibb (The Canon of Medicine), ensiklopedia kedokteran dunia |\n| Tokoh Filsafat & Kimia | Al-Kindi (Filsuf Muslim) & Jabir bin Hayyan (Bapak Kimia) | Merintis metode eksperimen kimia modern | Penyulingan zat, kristalisasi, dan pemikiran filsafat Islam harmonis |',
        ],
        formulasOrRules: [
          'Empat Takbir Salat Jenazah:\n1. Takbir I: Membaca Surah Al-Fatihah\n2. Takbir II: Membaca Salawat atas Nabi Muhammad saw.\n3. Takbir III: Membaca Doa Jenazah ("Allahummaghfir lahu warhamhu...")\n4. Takbir IV: Membaca Doa Penutup ("Allahumma la tahrimna ajrahu...") lalu diakhiri Salam.',
        ],
        keyExamples: [
          'Salat gerhana terdiri atas 2 rakaat dengan 4 kali rukuk dan 4 kali sujud.',
          'Pusat perpustakaan ilmu pada masa keemasan Abbasiyah di Baghdad adalah Baitul Hikmah.',
        ],
        thinkingPattern:
          'Kusuf = gerhana matahari, Khusuf = gerhana bulan. Salat gerhana = 4 rukuk 4 sujud; Istiska = puasa 4 hari + khatib balik sorban; Jenazah = 4 takbir tanpa rukuk/sujud, kain kafan 3 lapis (pria) atau 5 lapis (wanita). Abbasiyah berpusat di Baghdad dengan Baitul Hikmah.',
        speechText:
          'Bab empat dan lima membahas Fikih Salat Khusus dan Daulah Abbasiyah. Salat gerhana matahari kusuf dan gerhana bulan khusuf dikerjakan dua rakaat dengan empat rukuk dan empat sujud. Salat istiska memohon hujan dilakukan di tanah lapang setelah berpuasa empat hari dan khatib membalikkan selendang saat berdoa. Salat jenazah dikerjakan empat takbir berdiri tanpa rukuk dan sujud, dengan kain kafan tiga lapis untuk pria dan lima lapis untuk wanita. Daulah Abbasiyah berpusat di Baghdad dengan masa keemasan di bawah Harun ar-Rasyid, memiliki perpustakaan Baitul Hikmah serta ilmuwan besar Al-Khawarizmi dan Ibnu Sina.',
      },
    ],
  },

  pjok: {
    subjectId: 'pjok',
    curriculumTag: 'Kurikulum Merdeka · PJOK Kelas VIII Semester Ganjil',
    overview:
      'Menguasai empat unit pembelajaran Semester Ganjil Buku Siswa PJOK SMP Kelas VIII Kemendikbudristek: Bab 1 Permainan Invasi (Bola Basket standar FIBA), Bab 2 Permainan Net (Bola Voli standar FIVB), Bab 3 Aktivitas Atletik (Lompat Jauh standar PASI), dan Bab 4 Seni Bela Diri (Pencak Silat standar IPSI & PERSILAT).',
    sources: [
      {
        title: 'Buku Panduan Guru & Siswa PJOK SMP/MTs Kelas VIII Kurikulum Merdeka',
        publisher: 'Kemendikdasmen · Sistem Informasi Perbukuan Indonesia (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Materi PJOK Kelas 8 Semester 1 Kurikulum Merdeka Lengkap',
        publisher: 'Kumparan · Pojok Informasi',
        url: 'https://kumparan.com/pojok-informasi/materi-pjok-kelas-8-semester-1-kurikulum-merdeka-untuk-dipelajari-siswa-28bhb0Xaffe',
      },
    ],
    sections: [
      {
        id: 'pjok-1',
        chapterTitle: 'Bab 1 & 2: Permainan Invasi (Bola Basket) & Permainan Net (Bola Voli)',
        summaryPoints: [
          'Permainan invasi bertujuan menembus daerah pertahanan lawan untuk mencetak poin, sedangkan permainan net dibatasi jaring net di tengah lapangan tanpa kontak fisik langsung antarpemain.',
          'Tabel Teknik Dasar & Peraturan Resmi Bola Basket (FIBA):\n| Teknik / Aturan Basket | Pengertian Resmi Standar FIBA | Ciri Sikap Tubuh & Gerak Fisik | Taktik & Kegunaan di Lapangan |\n| --- | --- | --- | --- |\n| Jumlah Pemain Inti | Aturan baku permainan beregu di lapangan | 5 pemain inti tiap regu di lapangan pertandingan | Mengatur formasi penyerang (guard, forward) dan center |\n| Garis Tembakan 3 Poin | Garis busur melingkar berjarak 6,75 meter dari ring | Tembakan masuk dari LUAR garis bernilai 3 poin | Mencetak angka jarak jauh melewati kepungan lawan |\n| Chest Pass (Operan Dada) | Operan cepat setinggi dada menggunakan dua tangan | Mendorong bola lurus mendatar setinggi dada kawan | Operan cepat dan akurat untuk jarak pendek tanpa halangan |\n| Bounce Pass (Operan Pantul) | Operan pantulan lantai sejauh dua pertiga jarak kawan | Memantulkan bola ke lantai melewati bawah tangan lawan | Sangat efektif melewati penjagaan pemain lawan bertubuh tinggi |\n| Dribbling (Menggiring) | Memantulkan bola ke lantai berulang dengan satu tangan | Mendorong bola memakai ujung jari lentur dan pandangan ke depan | Membawa bola maju mendekati keranjang pertahanan lawan |\n| Intercepting | Keterampilan bertahan memotong jalur operan | Gerakan menyambar bola sebelum sampai ke tangan lawan | Merebut penguasaan bola untuk melancarkan serangan balik |',
          'Tabel Teknik Dasar & Peraturan Resmi Bola Voli (FIVB):\n| Teknik / Aturan Voli | Pengertian Resmi Standar FIVB | Ciri Posisi & Perkenaan Bola | Peran Pemain & Kegunaan Lapangan |\n| --- | --- | --- | --- |\n| Tinggi Net Putra | Standar jaring kategori putra | 2,43 meter dari permukaan lantai lapangan | Menuntut loncatan smash dan blok pemain putra |\n| Tinggi Net Putri | Standar jaring kategori putri | 2,24 meter dari permukaan lantai lapangan | Menyesuaikan jangkauan lompatan atlet putri |\n| Passing Bawah | Teknik menerima bola servis keras atau smash | Perkenaan pada bidang datar lengan bawah di atas pergelangan | Menahan bola rendah dan smash keras agar bola melambung stabil |\n| Passing Atas | Teknik mengoper bola menggunakan ruas jari tangan | Jari terbuka membentuk mangkuk di depan atas dahi | Mengarahkan umpan tinggi akurat kepada pemain penyerang smasher |\n| Servis Atas | Pukulan pembuka dari belakang garis akhir | Bola dilambungkan di atas kepala, dipukul telapak tangan terbuka | Melancarkan serangan awal berkecepatan tinggi ke area kosong lawan |\n| Tosser (Set-Upper) | Pemain pengatur ritme serangan tim | Menguasai teknik passing atas prima dengan umpan matang | Menentukan arah variasi serangan smasher di depan net |',
        ],
        formulasOrRules: [
          'Angka Resmi FIBA: 5 pemain inti; tembakan luar busur 6,75 m = 3 poin; tembakan area dalam = 2 poin; free throw = 1 poin.',
          'Angka Resmi FIVB: Tinggi net Putra = 2,43 m; Tinggi net Putri = 2,24 m.',
        ],
        keyExamples: [
          'Dihadang pemain lawan bertubuh jangkung → lakukan operan pantul (Bounce Pass).',
          'Menerima smash keras lawan di area bawah → gunakan Passing Bawah pada lengan bawah.',
        ],
        thinkingPattern:
          'Ingat angka kunci: Basket = 5 pemain, garis 3 poin 6,75 m; Voli = net putra 2,43 m, putri 2,24 m. Tosser = pengumpan passing atas; operan pantul = Bounce Pass.',
        speechText:
          'Bab satu dan dua membahas Bola Basket dan Bola Voli. Standar FIBA bola basket menurunkan 5 pemain inti dengan garis tiga poin berjarak 6,75 meter. Standar FIVB bola voli menetapkan tinggi net putra 2,43 meter dan putri 2,24 meter. Tosser mengatur umpan passing atas dengan jari di depan dahi, sedangkan passing bawah menggunakan lengan bawah.',
      },
      {
        id: 'pjok-2',
        chapterTitle: 'Bab 3 & 4: Atletik (Lompat Jauh) & Seni Bela Diri (Pencak Silat)',
        summaryPoints: [
          'Atletik adalah "Mother of Sports" yang melatih gerak dasar lari dan lompat. Pencak silat adalah seni bela diri rumpun Melayu Nusantara dengan empat aspek pembinaan (mental spiritual, seni budaya, bela diri, olahraga).',
          'Tabel 4 Tahapan Teknik Lompat Jauh (PASI / World Athletics):\n| Tahapan Lompat Jauh | Pengertian Resmi | Ciri Sikap & Gerakan Tubuh | Aturan Diskualifikasi & Pengukuran Jarak |\n| --- | --- | --- | --- |\n| 1. Awalan (Approach Run) | Lari ancang-ancang dari jarak 30–45 meter | Kecepatan lari bertambah bertahap dan stabil tanpa mengubah langkah | Membangun kecepatan horizontal maksimal sebelum papan |\n| 2. Tolakan (Take-Off) | Pengalihan gerak lari menjadi lompatan vertikal ke atas | Menumpu dengan SATU KAKI TERKUAT tepat di papan tumpuan | Diskualifikasi jika kaki menumpu melebihi garis plastisin batas papan |\n| 3. Melayang (Flight) | Sikap tubuh di udara untuk menahan gravitasi | Gaya Jongkok (kedua lutut ditekuk ke dada) vs Gaya Menggantung (badan melenting, tangan ke atas) | Menjaga keseimbangan agar tidak jatuh melintir di udara |\n| 4. Mendarat (Landing) | Kontak pertama tubuh dengan bak pasir | Kedua kaki mengeper mendarat bersamaan, badan dan lengan CONDONG KE DEPAN | Jarak diukur dari papan ke bekas tubuh PALING DEKAT; jangan jatuh terduduk ke belakang! |',
          'Tabel Teknik Dasar Seni Bela Diri Pencak Silat (IPSI / PERSILAT):\n| Teknik Pencak Silat | Pengertian Resmi IPSI | Arah Gerakan Tubuh | Bagian Perkenaan & Ciri Khas |\n| --- | --- | --- | --- |\n| Kuda-Kuda Tengah | Sikap dasar memperkukuh tumpuan pijakan badan | Kedua kaki dibuka lebar sejajar ke samping, lutut ditekuk | Titik berat badan berada tepat seimbang di tengah badan |\n| Pukulan Bandul (Sengkol) | Serangan tangan lintasan ayunan dari bawah | Siku ditekuk, kepalan tangan mengayun dari bawah ke atas | Mengarah tepat ke sasaran ulu hati atau dagu lawan |\n| Tangkisan Atas | Pembelaan menahan pukulan dari arah atas | Lengan diayunkan dari bawah ke atas sejajar di atas dahi | Melindungi kepala dan wajah dari serangan atas |\n| Tangkisan Dalam vs Luar | Pembelaan menahan pukulan arah dada | Dalam: gerak dari luar ke dalam; Luar: dari dalam ke luar badan | Mengibaskan pukulan lurus lawan agar meleset dari dada |\n| Tendangan Sabit | Serangan kaki dengan lintasan melengkung | Kaki diayun melengkung dari arah samping menyerupai bulan sabit | Perkenaan pada punggung kaki mengarah ke rusuk lawan |\n| Tendangan T | Serangan kaki menyamping lurus | Tubuh pesilat menyamping dan tungkai lurus membentuk huruf T | Perkenaan pada telapak kaki luar, tumit, atau sisi samping telapak kaki |\n| Pola Langkah | Perubahan injakan kaki saat bergerak | Membentuk lintasan lurus, zig-zag, huruf U, segitiga, atau huruf S | Mengatur jarak serangan dan menghindari jebakan kuncian lawan |',
        ],
        formulasOrRules: [
          'Aturan Pengukuran Lompat Jauh: Diukur dari tepi dalam papan tumpuan sampai bekas jatuhan anggota tubuh (kaki/tangan/pantat) yang PALING DEKAT dengan papan tolakan.',
          'Pembeda Tangkisan vs Elakan: Tangkisan menahan serangan lawan dengan kontak langsung; Elakan memindahkan sasaran tanpa menyentuh tubuh lawan.',
        ],
        keyExamples: [
          'Pelompat mendarat condong ke depan agar bagian pantat tidak mengurangi jarak ukur lompatan.',
          'Tendangan dengan lintasan samping membentuk huruf T → Tendangan T.',
        ],
        thinkingPattern:
          'Hafalkan 4 tahap lompat jauh berurutan (Awalan → Tolakan 1 kaki → Melayang → Mendarat condong ke depan). Pukulan bawah ke atas = Bandul; tendangan menyamping huruf T = Tendangan T; kontak langsung = Tangkisan.',
        speechText:
          'Bab tiga dan empat membahas Lompat Jauh dan Pencak Silat. Empat tahapan lompat jauh adalah awalan, tolakan dengan satu kaki terkuat tanpa menginjak garis plastisin, melayang dengan gaya jongkok atau menggantung, serta mendarat condong ke depan karena jarak diukur dari bekas terdekat dengan papan. Pencak silat dinaungi induk IPSI, dengan pukulan bandul dari bawah ke atas, tendangan sabit memakai punggung kaki, dan tendangan T dengan tubuh menyamping.',
      },
    ],
  },

  pkn: {
    subjectId: 'pkn',
    curriculumTag: 'Kurikulum Merdeka · Pendidikan Pancasila Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–3 Buku Resmi Pendidikan Pancasila SMP Kelas VIII Kemendikbudristek & Kurikulum Sidoarjo: Bab 1 Kedudukan dan Fungsi Pancasila (Dasar Negara, Pandangan Hidup Bangsa, Ideologi Terbuka), Bab 2 Konstitusi & UUD NRI Tahun 1945 (Perumusan BPUPKI, Pengesahan PPKI 18 Agustus 1945, Sifat Supel, Pasal 1 ayat 3, Pasal 31, 34, 35, 36), serta Bab 3 Tata Urutan Peraturan Perundang-Undangan Nasional (UU No. 12 Tahun 2011 & UU No. 13 Tahun 2022) dan Lembaga Penguji Uji Materiil (MK & MA).',
    sources: [
      {
        title: 'Buku Siswa Pendidikan Pancasila SMP/MTs Kelas VIII PDF',
        publisher: 'Direktorat SMP Kemendikdasmen',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/gO3NQTV2kseyLCzcXt08dLvOIzbmQd0QRpmfgnQT.pdf',
      },
      {
        title: 'Memahami Kedudukan dan Fungsi Pancasila Kelas 8',
        publisher: 'Ruangguru · Ruangbelajar',
        url: 'https://app.ruangguru.com/ruangbelajar/smp-kelas-8/pkn/memahami-kedudukan-dan-fungsi-pancasila',
      },
      {
        title: 'Makna Tata Urutan Peraturan Perundang-Undangan di Indonesia',
        publisher: 'Kemendikdasmen · Ruang Murid',
        url: 'https://murid.kemendikdasmen.go.id/sumber-belajar/sub-unit/4f0b775b-adba-473b-a921-00e52428d47e/materi/makna-tata-urutan-peraturan-perundang-undangan-di-indonesia-48aeda87-6771-4720-aa41-b9c767217f45',
      },
    ],
    sections: [
      {
        id: 'pkn-1',
        chapterTitle: 'Bab 1: Kedudukan dan Fungsi Pancasila',
        summaryPoints: [
          'Pancasila adalah fondasi moral dan hukum tertinggi bangsa Indonesia yang memandu penyelenggaraan ketatanegaraan sekaligus menjadi penuntun etika pergaulan warga negara.',
          'Tabel Tiga Kedudukan dan Fungsi Utama Pancasila:\n| Kedudukan Pancasila | Pengertian Resmi Kemendikbud | Landasan Yuridis / Filosofis | Karakteristik & Ciri Khas | Contoh Pengamalan Nyata Siswa di Sidoarjo |\n| --- | --- | --- | --- | --- |\n| 1. Dasar Negara Republik Indonesia | Sumber dari segala sumber hukum negara; dasar penyelenggaraan pemerintahan | Pembukaan UUD NRI 1945 alinea ke-4 & Pasal 2 UU No. 12 Tahun 2011 | Seluruh peraturan undang-undang dan kebijakan publik tidak boleh bertentangan dengan nilai Pancasila | DPRD dan Bupati merumuskan Perda Sidoarjo yang berkeadilan sosial bagi warga tambak |\n| 2. Pandangan Hidup Bangsa (Way of Life) | Pedoman, penuntun, dan petunjuk arah bagi sikap dan perilaku warga sehari-hari | Nilai luhur luhur kebudayaan bangsa Indonesia sejak berabad-abad lampau | Menjadi tolok ukur moral dalam bertutur kata, bersikap toleran, dan tolong-menolong | Siswa saling menghormati teman beda agama, piket gotong royong, menolak perundungan di kelas |\n| 3. Ideologi Terbuka Bangsa | Pandangan dunia yang dinamis dan mampu menyesuaikan perkembangan zaman | Nilai dasar bersifat abadi/tetap, namun penjabarannya adaptif terhadap iptek | Menolak faham ekstrem; menyaring budaya asing dengan tetap berakar pada kepribadian bangsa | Menggunakan internet dan media sosial secara bijak untuk memajukan literasi sains dan budaya lokal |\n| Hubungan Pancasila & UUD 1945 | Hubungan fundamental cita hukum dan norma tertulis | Pancasila adalah norma dasar fundamental (Staatsfundamentalnorm) | UUD 1945 merupakan penjabaran konstitusional tertulis tertinggi dari nilai-nilai Pancasila | Pasal-pasal UUD 1945 bersumber langsung dari nilai kelima sila Pancasila |',
        ],
        formulasOrRules: [
          'Tiga Tingkatan Nilai Ideologi Pancasila:\n1. Nilai Dasar: Sifat hakiki kelima sila yang tetap dan tidak boleh diubah (Ketuhanan, Kemanusiaan, Persatuan, Kerakyatan, Keadilan).\n2. Nilai Instrumental: Penjabaran tertulis dalam pasal-pasal UUD 1945, UU, Perda, dan ketetapan lembaga negara.\n3. Nilai Praksis: Perwujudan nyata nilai Pancasila dalam tindakan konkret kehidupan sehari-hari.',
        ],
        keyExamples: [
          'Rapat OSIS mengambil keputusan melalui musyawarah mufakat → Pengamalan Sila ke-4 Pancasila sebagai ideologi berdemokrasi.',
          'Sumber dari segala sumber hukum negara Indonesia adalah Pancasila.',
        ],
        thinkingPattern:
          'Terkait sumber peraturan perundang-undangan = Dasar Negara; terkait sikap perilaku harian = Pandangan Hidup; terkait keterbukaan zaman = Ideologi Terbuka.',
        speechText:
          'Bab satu Pendidikan Pancasila membahas Kedudukan dan Fungsi Pancasila. Sebagai dasar negara, Pancasila tercantum dalam Pembukaan UUD 1945 alinea keempat dan menjadi sumber dari segala sumber hukum. Sebagai pandangan hidup bangsa, Pancasila menuntun sikap hidup sehari-hari seperti gotong royong dan toleransi. Sebagai ideologi terbuka, nilai dasarnya tetap namun penjabarannya adaptif mengikuti perkembangan zaman.',
      },
      {
        id: 'pkn-2',
        chapterTitle: 'Bab 2: Konstitusi & UUD NRI Tahun 1945',
        summaryPoints: [
          'Konstitusi adalah hukum dasar penyelenggaraan negara (tertulis dan tidak tertulis). UUD NRI Tahun 1945 disahkan sehari setelah proklamasi dan menjadi hukum dasar tertulis tertinggi di Indonesia.',
          'Tabel Kronologi Perumusan & Pasal-Pasal Penting UUD NRI 1945:\n| Aspek Konstitusi | Pengertian & Fakta Sejarah Resmi Kemendikbud | Tokoh Perumus / Pengesah | Inti Pasal / Putusan | Contoh Implementasi Nyata |\n| --- | --- | --- | --- | --- |\n| Sidang BPUPKI II (10–17 Juli 1945) | Tahap perumusan naskah rancangan Undang-Undang Dasar | Diketuai Dr. Radjiman; Panitia Kecil diketuai Prof. Dr. Soepomo | Menyusun rancangan batang tubuh pasal-pasal hukum dasar negara | Menyiapkan naskah konstitusi merdeka |\n| Sidang PPKI I (18 Agustus 1945) | Tahap pengesahan resmi konstitusi negara pertama kali | Dipimpin oleh Ir. Soekarno dan Drs. Mohammad Hatta | Mengesahkan UUD 1945, memilih Presiden & Wapres, membentuk Komite Nasional | Lahirnya konstitusi tertulis Republik Indonesia |\n| Sifat Singkat & Supel | Karakteristik konstitusi Indonesia | Singkat memuat aturan pokok; Supel (luwes) dapat mengikuti zaman | Dapat diamandemen oleh MPR sesuai mekanisme Pasal 37 UUD 1945 | Amandemen 4 kali (1999–2002) memperkuat hak asasi |\n| Pasal 1 Ayat (3) | Prinsip kedaulatan negara hukum | "Negara Indonesia adalah negara hukum" | Menolak kekuasaan mutlak raja; semua pejabat tunduk pada hukum | Penegakan hukum tanpa tebang pilih |\n| Pasal 31 UUD 1945 | Hak dan kewajiban pendidikan nasional | "Setiap warga negara berhak mendapat pendidikan..." | Negara wajib membiayai pendidikan dasar minimal 20% APBN | Bantuan Operasional Sekolah (BOS) bagi siswa SMP |\n| Pasal 34 Ayat (1) | Jaminan kesejahteraan sosial | "Fakir miskin dan anak-anak terlantar dipelihara oleh negara" | Perlindungan kelompok rentan dan pelayanan kesehatan sosial | Program beasiswa bagi anak keluarga tidak mampu |\n| Pasal 35 & 36 | Identitas resmi lambang kenegaraan | Pasal 35 = Bendera Merah Putih · Pasal 36 = Bahasa Negara Bahasa Indonesia | Simbol kehormatan dan persatuan kedaulatan bangsa | Pengibaran bendera merah putih saat upacara Senin |',
        ],
        formulasOrRules: [
          'Pembeda Tugas Sejarah: BPUPKI bertugas merumuskan naskah rancangan UUD (Panitia Perancang Soepomo pada Sidang II); PPKI bertugas mengesahkan UUD pada 18 Agustus 1945 sekaligus menetapkan Soekarno-Hatta sebagai Presiden dan Wakil Presiden RI.',
        ],
        keyExamples: [
          'Program beasiswa pendidikan bagi keluarga kurang mampu mencerminkan amanat Pasal 31 dan Pasal 34 UUD NRI 1945.',
          'Pernyataan bahwa negara Indonesia adalah negara hukum tercantum dalam Pasal 1 ayat (3) UUD NRI 1945.',
        ],
        thinkingPattern:
          'Ingat pembuat vs pengesah: Perancang naskah = BPUPKI (Soepomo); Pengesah = PPKI tanggal 18 Agustus 1945. Pasal 31 = pendidikan; Pasal 34 = fakir miskin; Pasal 35 = bendera merah putih.',
        speechText:
          'Bab dua membahas Konstitusi dan UUD 1945. Naskah UUD dirancang pada Sidang Kedua BPUPKI oleh Panitia Kecil pimpinan Profesor Soepomo, lalu disahkan oleh PPKI pada tanggal 18 Agustus 1945 sekaligus memilih Soekarno dan Hatta. UUD 1945 bersifat singkat dan supel. Pasal 1 ayat 3 menegaskan Indonesia negara hukum, Pasal 31 mengatur hak pendidikan, dan Pasal 34 mengatur pemeliharaan fakir miskin.',
      },
      {
        id: 'pkn-3',
        chapterTitle: 'Bab 3: Tata Urutan Peraturan Perundang-Undangan (UU No. 12/2011 & UU 13/2022)',
        summaryPoints: [
          'Peraturan perundang-undangan di Indonesia tersusun secara hierarkis berdasarkan asas "Lex superior derogat legi inferiori", yaitu aturan yang lebih rendah tidak boleh bertentangan dengan aturan yang lebih tinggi.',
          'Tabel Hierarki 7 Tingkat Peraturan Perundang-Undangan Nasional:\n| Peringkat Hierarki | Jenis Peraturan Perundang-Undangan | Lembaga Resmi Pembentuk | Pengertian & Karakteristik Hukum | Lembaga Penguji Uji Materiil (Judicial Review) |\n| --- | --- | --- | --- | --- |\n| Peringkat 1 (Puncak) | UUD NRI Tahun 1945 | Ditetapkan dan diubah oleh MPR | Hukum dasar tertulis tertinggi di Indonesia; rujukan seluruh aturan di bawahnya | Tolok ukur pengujian tertinggi (Staatsfundamentalnorm) |\n| Peringkat 2 | Ketetapan MPR (Tap MPR) | Majelis Permusyawaratan Rakyat (MPR) | Ketetapan MPR yang masih berlaku mengikat ke dalam dan luar | Berada tepat di bawah UUD 1945 |\n| Peringkat 3 | Undang-Undang (UU) / Perppu | UU dibentuk DPR bersama Presiden; Perppu ditetapkan Presiden saat genting | Mengatur kehidupan warga negara; Perppu setara UU saat kegentingan memaksa | Diuji oleh MAHKAMAH KONSTITUSI (MK) terhadap UUD 1945 |\n| Peringkat 4 | Peraturan Pemerintah (PP) | Ditetapkan oleh Presiden | Peraturan untuk menjalankan perintah Undang-Undang sebagaimana mestinya | Diuji oleh MAHKAMAH AGUNG (MA) terhadap Undang-Undang |\n| Peringkat 5 | Peraturan Presiden (Perpres) | Ditetapkan oleh Presiden | Mengatur penyelenggaraan kekuasaan pemerintahan negara | Diuji oleh MAHKAMAH AGUNG (MA) terhadap Undang-Undang |\n| Peringkat 6 | Peraturan Daerah (Perda) Provinsi | Dibentuk DPRD Provinsi bersama Gubernur | Mengatur urusan otonomi daerah provinsi dan tugas pembantuan | Diuji oleh MAHKAMAH AGUNG (MA) terhadap Undang-Undang |\n| Peringkat 7 (Dasar) | Peraturan Daerah (Perda) Kab./Kota | Dibentuk DPRD Kab./Kota bersama Bupati/Wali Kota | Menempati urutan paling bawah; mengatur urusan lokal kabupaten/kota | Diuji oleh MAHKAMAH AGUNG (MA) terhadap Undang-Undang |',
          'Tabel Asas Pembentukan Peraturan Perundang-Undangan yang Baik:\n| Asas Pembentukan Hukum | Pengertian Resmi UU No. 12/2011 | Ciri-Ciri Karakteristik Penerapan | Akibat jika Asas Dilanggar |\n| --- | --- | --- | --- |\n| Asas Kejelasan Rumusan | Pasal 5 huruf f: bahasa hukum harus jelas, lugas, sistematis, dan tepat | Tidak menimbulkan penafsiran ganda (tidak multitafsir) bagi masyarakat dan aparat | Menghindari celah hukum dan kebingungan pelaksanaan di masyarakat |\n| Asas Keterbukaan Publik | Pasal 5 huruf g: proses perumusan transparan dari awal hingga akhir | Publik dan warga berhak memberi masukan (partisipasi bermakna/meaningful participation) | Mencegah pembentukan aturan terselubung yang merugikan rakyat |\n| Asas Kedayagunaan | Peraturan dibuat benar-benar dibutuhkan dan bermanfaat | Mampu menyelesaikan masalah nyata di masyarakat | Tidak menjadi aturan mubazir yang diabaikan warga |\n| Asas Sosialisasi Peraturan | Penyebarluasan naskah hukum segera setelah diundangkan resmi | Menggunakan media massa, lembaran daerah, dan sosialisasi sekolah | Warga sadar hukum dan mematuhi aturan secara sukarela |',
        ],
        formulasOrRules: [
          'Kewenangan Lembaga Penguji Uji Materiil (Judicial Review):\n1. Mahkamah Konstitusi (MK): Berwenang menguji Undang-Undang (UU/Perppu) terhadap UUD NRI 1945.\n2. Mahkamah Agung (MA): Berwenang menguji peraturan di bawah UU (PP, Perpres, Perda Provinsi, Perda Kab./Kota) terhadap Undang-Undang.',
        ],
        keyExamples: [
          'Peraturan Daerah Kabupaten Sidoarjo dibentuk oleh DPRD Kabupaten Sidoarjo dengan persetujuan bersama Bupati Sidoarjo.',
          'Jika ada Undang-Undang yang melanggar hak konstitusional warga negara, lembaga yang berwenang membatalkannya adalah Mahkamah Konstitusi (MK).',
        ],
        thinkingPattern:
          'Hafalkan 7 tingkat hierarki: UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota. Ingat lembaga pengujinya: UU terhadap UUD diuji MK; peraturan di bawah UU diuji MA.',
        speechText:
          'Bab tiga membahas Tata Urutan Peraturan Perundang-undangan menurut Undang-Undang Nomor 12 Tahun 2011. Urutannya dari tertinggi adalah UUD 1945, Ketetapan MPR, Undang-Undang atau Perppu, Peraturan Pemerintah, Peraturan Presiden, Perda Provinsi, dan urutan ketujuh Perda Kabupaten atau Kota. Mahkamah Konstitusi berwenang menguji Undang-Undang terhadap UUD, sedangkan Mahkamah Agung menguji peraturan di bawah Undang-Undang terhadap Undang-Undang.',
      },
    ],
  },

  prakarya: {
    subjectId: 'prakarya',
    curriculumTag: 'Kurikulum Merdeka · Prakarya Kelas VIII Semester Ganjil',
    overview:
      'Menguasai tiga aspek utama Buku Panduan Guru & Buku Siswa Prakarya SMP Kelas VIII Kemendikbudristek beserta Modul Pendamping Siswa Sidoarjo: Bab 1 Kerajinan Bahan Limbah Lunak, Limbah Keras, & Prinsip 3R (termasuk potensi pesisir cangkang kerang Sedati & batang eceng gondok); Bab 2 Rekayasa Teknologi Alat Penjernihan Air Sederhana (Filtrasi Alami, Adsorpsi Arang, & Koagulasi Tawas/Kaporit); serta Bab 3 Pengolahan Bahan Pangan Serealia, Kacang-Kacangan, Umbi, Produk Setengah Jadi, dan Hasil Samping Bernilai Gizi (Bekatul & Ampas Kedelai).',
    sources: [
      {
        title: 'Buku Panduan Guru Prakarya: Kerajinan, Rekayasa, & Pengolahan SMP Kelas VIII',
        publisher: 'Kemendikdasmen · Sistem Informasi Perbukuan Indonesia (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Pengolahan Bahan Pangan Serealia, Kacang-Kacangan, & Umbi Kelas 8',
        publisher: 'Portal Edukasi · Referensi Siswa SMP',
        url: 'https://portaledukasi.org/',
      },
    ],
    sections: [
      {
        id: 'prk-1',
        chapterTitle: 'Bab 1: Kerajinan Bahan Limbah Lunak, Limbah Keras, & Prinsip 3R',
        summaryPoints: [
          'Kerajinan dari bahan limbah mengubah sisa buangan konsumsi atau industri menjadi produk fungsional bernilai estetika dan ekonomis tinggi dengan tetap melestarikan lingkungan alam.',
          'Tabel Klasifikasi 4 Kategori Bahan Limbah Kerajinan:\n| Kategori Bahan Limbah | Pengertian Resmi Kemendikbud | Sifat Fisik & Karakteristik Bahan | Contoh Bahan di Sekitar Kita | Teknik Pengolahan Kerajinan |\n| --- | --- | --- | --- | --- |\n| Limbah Lunak Organik | Sisa bahan hayati makhluk hidup yang banyak mengandung air | Lentur, empuk, berpori, mudah membusuk/terurai oleh tanah secara alami | Kulit jagung, pelepah pisang, jerami padi, kulit bawang, kertas | Pembersihan getah, pengeringan matahari, pewarnaan, anyam, tempel |\n| Limbah Lunak Anorganik | Sisa bahan sintetis buatan pabrik yang bertekstur empuk | Lentur, lentur, tetapi sangat sulit terurai oleh mikroba tanah | Plastik kemasan sachet, styrofoam, karet ban, kain perca sintetis | Jahit tindas perca, anyam bungkus kopi, lipat mika pot bunga |\n| Limbah Keras Organik | Sisa bagian tubuh makhluk hidup yang memiliki struktur pejal padat | Keras, kaku, kokoh, tidak mudah lapuk, berasal dari alam hayati | Cangkang kerang darah/kupang (Sedati Sidoarjo), tempurung kelapa, sisik ikan kakap | Pembersihan bau amis, penghalusan amplas, tempel lem bakar, vernis |\n| Limbah Keras Anorganik | Sisa material buatan industri logam, tambang, atau bahan bangunan | Sangat keras, getas/tajam, tahan air, tidak bisa diurai tanah | Pecahan keramik lantai, botol kaca sirup, kaleng aluminium minuman | Teknik Mozaik (rekat pecahan keramik di bingkai), potong kaleng, patri kaca |',
          'Tabel Prinsip 3R & Lima Syarat Perancangan Benda Kerajinan:\n| Prinsip / Syarat Perancangan | Pengertian Resmi Kemendikbud | Karakteristik & Tujuan | Contoh Nyata Siswa di Sekolah |\n| --- | --- | --- | --- |\n| 1. Reduce (Mengurangi) | Mencegah dan menekan timbulan timbunan sampah baru sejak awal | Menghindari penggunaan barang plastik/kemasan sekali pakai | Membawa tumbler minum isi ulang dan wadah bekal makanan sendiri ke sekolah |\n| 2. Reuse (Memakai Ulang) | Menggunakan kembali barang bekas secara langsung tanpa banyak ubahan | Memperpanjang masa pakai barang untuk fungsi yang sama atau berbeda | Memakai ulang botol kaca sirup untuk wadah minyak goreng dapur |\n| 3. Recycle (Mendaur Ulang) | Mengolah kembali sampah lewat proses pembentukan karya baru bernilai jual | Mengubah limbah menjadi produk kerajinan yang memiliki fungsi baru | Menyusun bungkus kopi menjadi tas belanja; merangkai cangkang kerang jadi bros |\n| Syarat: Utility (Kegunaan) | Benda kerajinan harus memiliki fungsi pakai yang nyata | Praktis, fungsional, dan sesuai kebutuhan pemakai | Wadah tisu anyaman kertas dapat menampung tisu dengan pas |\n| Syarat: Comfortable (Kenyamanan) | Benda kerajinan memberi rasa nyaman dan pas saat digunakan | Ergonomis, tidak mengganggu pergerakan pemakai | Cangkir batok kelapa nyaman digenggam tangan saat minum |\n| Syarat: Flexibility (Keluwesan) | Keserasian harmonis antara bentuk fisik benda dengan fungsinya | Fleksibel dan proporsional bentuk rancangannya | Desain sepatu anyaman pas mengikuti lekuk anatomi telapak kaki |\n| Syarat: Safety (Keamanan) | Produk kerajinan tidak boleh membahayakan pemakai | Bebas dari tepi tajam, racun cat, atau kawat yang mencuat | Mengamplas halus pecahan keramik agar tidak melukai tangan |\n| Syarat: Aesthetic (Keindahan) | Tampilan visual produk yang sedap dipandang mata | Memiliki nilai seni, perpaduan warna harmonis, dan kemasan rapi | Finishing vernis transparan mengilap pada bros cangkang kerang |',
        ],
        formulasOrRules: [
          'Tahapan Pengolahan Awal Bahan Limbah Organik: Pemilahan bahan layak pakai → Pembersihan kotoran/getah → Pengeringan matahari (menurunkan kadar air agar bebas jamur) → Pewarnaan wantex/cat → Pengeringan ulang → Penghalusan & Finishing vernis.',
        ],
        keyExamples: [
          'Pemanfaatan cangkang kerang kupang di Sedati Sidoarjo → Limbah Keras Organik.',
          'Membawa kotak makan sendiri dari rumah untuk mencegah sampah styrofoam → Penerapan prinsip Reduce.',
        ],
        thinkingPattern:
          'Bedakan limbah: Organik = makhluk hidup; Anorganik = pabrik. Lunak = lentur; Keras = padat/kaku. Cangkang kerang dan tempurung kelapa selalu tergolong Limbah Keras Organik.',
        speechText:
          'Bab satu Prakarya membahas Kerajinan Bahan Limbah. Limbah organik berasal dari makhluk hidup yang mudah terurai, sedangkan anorganik dari pabrik. Prinsip 3R meliputi Reduce mengurangi sampah sekali pakai, Reuse memakai ulang, dan Recycle mendaur ulang menjadi produk baru bernilai jual. Syarat perancangan benda kerajinan meliputi kegunaan, kenyamanan, keluwesan, keamanan, dan keindahan.',
      },
      {
        id: 'prk-2',
        chapterTitle: 'Bab 2: Rekayasa Teknologi Alat Penjernihan Air Sederhana',
        summaryPoints: [
          'Rekayasa alat penjernihan air memecahkan masalah krisis air bersih dengan menerapkan prinsip filtrasi fisik dan koagulasi kimiawi sederhana menggunakan bahan yang mudah didapat di lingkungan sekitar.',
          'Tabel Bahan Penjernih Alami vs Kimia Buatan Beserta Fungsinya:\n| Bahan Penjernih Air | Kategori Media | Sifat Fisik Bahan | Fungsi Spesifik dalam Proses Penjernihan Air |\n| --- | --- | --- | --- |\n| Kerikil / Batu Kerikil Bersih | Media Filter Alami | Butiran batu kasar berongga longgar | Membantu proses aerasi (oksigenasi) dan menahan kotoran daun/ranting kasar |\n| Pasir Kuarsa / Pasir Silika | Media Filter Alami | Butiran kristal mineral halus dan bersih | Menyaring partikel padat halus dan endapan lumpur kecokelatan |\n| Serat Ijuk Aren (Hitam) | Media Filter Alami | Serabut hitam ulet dan rapat | Menyaring kotoran serabut halus sekaligus menahan lapisan pasir agar tidak hanyut |\n| Arang Batok Kelapa (Aktif) | Adsorben Alami | Arang karbon berpori-pori mikro luas | Menyerap bau tidak sedap, warna keruh kekuningan, dan zat kimia beracun (adsorpsi) |\n| Tawas (Aluminium Sulfat) | Koagulan Kimiawi | Kristal putih larut air | Menggumpalkan partikel koloid lumpur halus menjadi gumpalan flok yang cepat mengendap |\n| Serbuk Biji Kelor | Koagulan Alami Nabati | Serbuk nabati kaya polielektrolit positif | Penggumpal lumpur alami pengganti tawas yang ramah lingkungan |\n| Kaporit (Kalsium Hipoklorit) | Desinfektan Kimiawi | Serbuk/tablet putih beraroma klorin | Membunuh kuman patogen dan bakteri penyebab penyakit diare di dalam air |',
          'Tabel Syarat Fisik Air Bersih & Prosedur K3 Rekayasa:\n| Parameter Air Bersih | Standar Kesehatan Resmi | Karakteristik Layak Pakai | Prosedur Keselamatan Kerja (K3) Perakitan Alat |\n| --- | --- | --- | --- |\n| Kejernihan Visual | Jernih tembus pandang | Bebas dari partikel lumpur melayang dan kekeruhan | Menggunakan sarung tangan saat memotong pipa PVC atau kawat |\n| Bau | Bebas bau menyengat | Tidak berbau busuk, tidak berbau belerang, tidak berbau amis | Mengarahkan mata pisau cutter menjauhi badan saat memotong galon |\n| Rasa | Tawar murni | Tidak asin, tidak asam, tidak pahit, tidak berasa logam | Bekerja di ruangan berventilasi baik saat menaburkan serbuk tawas |\n| Endapan Kotoran | Bersih tanpa endapan | Bebas dari butiran pasir atau lumpur di dasar wadah | Mencuci bersih seluruh media batu, pasir, dan arang sebelum dipasang |',
        ],
        formulasOrRules: [
          'Urutan Susunan Lapisan Filter Botol/Galon Penjernih Air (dari Atas Aliran Masuk ke Bawah Lubang Keluar):\nAir Keruh Masuk → (1) Kerikil besar → (2) Serat Ijuk → (3) Pasir kuarsa kasar → (4) Arang aktif batok kelapa → (5) Pasir kuarsa halus → (6) Serat Ijuk penahan → Lubang Kran Air Jernih Keluar.',
        ],
        keyExamples: [
          'Air sumur berbau lumpur dan berwarna agak kuning → media alami penyerap bau dan warna adalah arang batok kelapa.',
          'Zat yang berfungsi menggumpalkan lumpur koloid halus agar cepat mengendap adalah Tawas atau Serbuk Biji Kelor.',
        ],
        thinkingPattern:
          'Pasangkan setiap bahan dengan tugas pokoknya: Pasir = saring lumpur halus; Ijuk = penahan pasir tidak hanyut; Arang = serap bau dan warna; Tawas/Kelor = penggumpal kotoran (koagulasi); Kaporit = pembunuh kuman.',
        speechText:
          'Bab dua membahas Rekayasa Alat Penjernihan Air Sederhana. Syarat fisik air bersih adalah jernih, tidak berbau, dan tidak berasa. Pasir kuarsa menyaring lumpur, serat ijuk menahan pasir agar tidak hanyut, arang batok kelapa menyerap bau dan warna secara adsorpsi, tawas atau serbuk biji kelor menggumpalkan partikel kotoran, sedangkan kaporit membunuh kuman patogen.',
      },
      {
        id: 'prk-3',
        chapterTitle: 'Bab 3: Pengolahan Pangan Serealia, Kacang-Kacangan, Umbi, & Hasil Samping',
        summaryPoints: [
          'Pengolahan bahan pangan nabati memadukan potensi kekayaan lokal serealia, kacang-kacangan, dan umbi menjadi produk pangan setengah jadi maupun makanan siap konsumsi yang kaya gizi dan bernilai jual.',
          'Tabel Pengelompokan 3 Bahan Pangan Nabati Sumber Energi:\n| Golongan Pangan Nabati | Pengertian Botani Resmi Kemendikbud | Kandungan Gizi Utama | Karakteristik Fisik & Contoh Bahan Pangan | Contoh Olahan Khas Sidoarjo & Nusantara |\n| --- | --- | --- | --- | --- |\n| Serealia (Padi-padian) | Tumbuhan suku rumput-rumputan (Gramineae) penghasil bulir biji berpati | Kaya karbohidrat kompleks, serat pangan, vitamin B1 | Bulir biji kering berkulit ari; contoh: beras, jagung manis, gandum, sorgum | Nasi tumpeng, bubur jagung, tepung beras kue basah |\n| Kacang-Kacangan | Tanaman famili Fabaceae penghasil biji polong kaya nutrisi | Kaya protein nabati, zat besi, serat, lemak tak jenuh sehat | Biji di dalam polong kulit keras; contoh: kedelai, kacang hijau, kacang tanah | Sari kedelai, bubur kacang hijau, rempeyek kacang |\n| Umbi-Umbian | Organ tumbuhan yang mengalami pembengkakan di dalam tanah penyimpan cadangan makanan | Kaya pati karbohidrat, vitamin C, kalium, dan antosianin | Umbi akar atau batang basah; contoh: singkong, ubi jalar ungu, talas, kentang | Getuk singkong, ubi jalar kukus, keripik kentang balado |\n| Produk Pangan Setengah Jadi | Bahan mentah yang diolah melalui pengeringan menjadi bahan baku awet | Mengurangi kadar air bahan baku hingga batas aman mikroba | Masa simpan jauh lebih awet, mudah dikemas, luwes diolah | Tepung tapioka singkong, tepung maizena jagung, gaplek, kerupuk mentah |',
          'Tabel Pemanfaatan Hasil Samping & Teknik Dasar Memasak:\n| Hasil Samping / Teknik Memasak | Pengertian Resmi Kemendikbud | Ciri-Ciri Karakteristik Nutrisi | Keunggulan Pengolahan | Contoh Produk Olahan Pangan Jadi |\n| --- | --- | --- | --- | --- |\n| Bekatul (Dedak Halus) | Lapisan kulit ari beras (aleuron) sisa proses penggilingan padi | Kaya vitamin B kompleks, serat pangan, dan antioksidan | Mencegah penyakit beri-beri dan memperlancar pencernaan | Kue kering bangket bekatul, biskuit gizi, bubur bekatul |\n| Ampas Kedelai (Ampas Tahu) | Sisa perasan bubur kedelai pada industri pembuatan tahu/susu kedelai | Masih mengandung protein nabati dan serat pangan tinggi | Ekonomis, menekan limbah pabrik tahu di Sidoarjo | Tempe Gembus hasil fermentasi ragi Rhizopus, kerupuk ampas |\n| Kulit Singkong Bagian Dalam | Lapisan kulit singkong putih bersih di bawah kulit cokelat | Mengandung karbohidrat dan serat jika dicuci bersih | Tekstur renyah setelah digoreng | Keripik kulit singkong bumbu gurih pedas |\n| Steaming (Mengukus) | Teknik pengolahan panas basah memakai uap air mendidih tertutup | Suhu uap panas mematangkan bahan tanpa merendam air | Menjaga vitamin larut air dan warna alami umbi agar tidak terbuang | Mengukus ubi jalar ungu dan singkong keju |\n| Boiling (Merebus) | Memasak bahan dalam cairan mendidih (100°C) hingga terendam | Cairan air kaldu atau santan mematangkan bahan lunak | Melarutkan bumbu rempah ke dalam kuah masakan | Merebus kacang hijau dan sayur asam |\n| Baking (Memanggang) | Teknik pengolahan panas kering memakai udara panas di oven | Tanpa minyak dan tanpa air mendidih; suhu kering merata | Menghasilkan tekstur renyah garing pada kue kering | Memanggang kue bangket bekatul di oven |\n| Deep Frying | Menggoreng bahan terendam sempurna dalam minyak panas | Suhu minyak 160°C–180°C mematangkan cepat | Permukaan makanan renyah garing kecokelatan | Menggoreng kerupuk bandeng dan keripik singkong |',
        ],
        formulasOrRules: [
          'Teknik Pengolahan Panas Basah (Moist Heat): Melibatkan cairan (Boiling merebus, Steaming mengukus, Simmering merebus api kecil, Poaching).\n• Teknik Pengolahan Panas Kering (Dry Heat): Tanpa air (Baking memanggang oven, Deep Frying goreng minyak banyak, Sauteing menumis).',
          'Syarat Label Kemasan Pangan: Nama produk, daftar komposisi bahan, berat bersih (netto), nama produsen, nomor izin edar P-IRT/BPOM, dan tanggal kedaluwarsa (expired date).',
        ],
        keyExamples: [
          'Mengukus ubi jalar ungu agar empuk tanpa membuang vitamin → Teknik Steaming.',
          'Hasil samping penggilingan padi kaya vitamin B1 → Bekatul (diolah jadi kue bangket).',
        ],
        thinkingPattern:
          'Padi/Jagung/Gandum = Serealia; Kedelai/Kacang Hijau = Kacang-kacangan; Singkong/Ubi = Umbi. Kulit ari beras = Bekatul; Ampas perasan tahu = Tempe Gembus. Kukus menjaga gizi = Steaming; Oven kering = Baking.',
        speechText:
          'Bab tiga Prakarya membahas Pengolahan Bahan Pangan Serealia, Kacang-kacangan, dan Umbi. Serealia berasal dari suku rumput-rumputan kaya karbohidrat, kacang-kacangan sumber protein nabati, dan umbi menyimpan cadangan makanan di tanah. Hasil samping bergizi meliputi bekatul dari penggilingan padi dan ampas kedelai menjadi tempe gembus. Mengukus menjaga vitamin larut air, sedangkan memanggang kue kering menggunakan panas oven tanpa minyak.',
      },
    ],
  },

  'seni-budaya': {
    subjectId: 'seni-budaya',
    curriculumTag: 'Kurikulum Merdeka · Seni Budaya (Seni Rupa, Musik, & Tari) Kelas VIII',
    overview:
      'Menguasai unit pembelajaran terpadu Buku Panduan Guru Seni Budaya SMP Kelas VIII Kemendikbudristek (Seni Rupa: Rasjoyo & Ahmad Mutohar; Seni Musik & Tari) serta kearifan lokal Sidoarjo: Bab 1 Seni Rupa Gambar Perspektif 1 & 2 Titik Hilang, Skala Grid, dan Ilustrasi; Bab 2 Seni Rupa Terapan Desain Poster, Ragam Hias Nusantara (termasuk Batik Jetis Sidoarjo), dan Mock-Up Kemasan 3D; serta Bab 3 Apresiasi Musik Daerah (Slendro-Pelog, Alat Musik Idiofon/Membranofon/Kordofon/Aerofon) dan Seni Tari Tradisi (Tari Remo Jawa Timur & Tari Banjar Kemuning Sidoarjo).',
    sources: [
      {
        title: 'Buku Panduan Guru Seni Rupa SMP Kelas VIII Kurikulum Merdeka (Rasjoyo & Ahmad Mutohar)',
        publisher: 'Kemendikdasmen · Sistem Informasi Perbukuan Indonesia (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Ragam Hias Nusantara, Batik Jetis, & Tari Banjar Kemuning Sidoarjo',
        publisher: 'Portal Edukasi · Kajian Seni Budaya Daerah',
        url: 'https://portaledukasi.org/',
      },
    ],
    sections: [
      {
        id: 'sbd-1',
        chapterTitle: 'Bab 1: Seni Rupa — Perspektif, Skala Grid, & Ilustrasi',
        summaryPoints: [
          'Menggambar perspektif adalah teknik melukiskan objek tiga dimensi pada bidang datar dua dimensi sesuai dengan apa yang ditangkap oleh mata pengamat dari sudut pandang tertentu.',
          'Tabel Hukum Perspektif & Sudut Pandang Pengamat:\n| Jenis Perspektif / Sudut | Pengertian Resmi Buku Kemendikbud | Posisi Garis Horizon & Titik Hilang | Ciri Visual Objek | Contoh Objek Gambar dalam Soal SAS |\n| --- | --- | --- | --- | --- |\n| Perspektif 1 Titik Hilang | Menggambar objek yang salah satu bidang datarnya sejajar lurus dengan mata pengamat | Memiliki 1 titik hilang (vanishing point) di tengah garis horizon | Seluruh garis sejajar objek bertemu di satu titik pusat kejauhan | Lorong koridor kelas sekolah, rel kereta api lurus, jalan tol panjang |\n| Perspektif 2 Titik Hilang | Menggambar objek yang dilihat dari salah satu sudut miringnya | Memiliki 2 titik hilang (kiri dan kanan) pada garis horizon | Terlihat dua sisi dinding bangunan yang menyudut miring ke kiri dan kanan | Sudut gedung sekolah, pojok rumah tampak dari halaman luar |\n| Sudut Pandang Mata Normal | Sudut pandang wajar setinggi pandangan mata manusia berdiri | Garis horizon sejajar rata-rata ketinggian mata (±1,5 meter) | Benda tampak proporsional alami seperti pandangan harian biasa | Pemandangan deretan meja kelas dari posisi berdiri siswa |\n| Sudut Pandang Mata Burung | Pengamat berada di posisi jauh lebih tinggi dari objek (Bird Eye View) | Garis horizon berada di atas objek; pengamat memandang ke bawah | Bagian atap dan puncak objek tampak dominan melebar | Denah kawasan sekolah atau kota dari atas menara tinggi |\n| Sudut Pandang Mata Katak | Pengamat berada di posisi sangat rendah dekat tanah (Frog Eye View) | Garis horizon berada di bawah objek; pengamat memandang ke atas | Benda tampak menjulang sangat tinggi, megah, dan kokoh berwibawa | Menggambar tugu monumen atau gedung pencakar langit dari bawah kaki |',
          'Tabel Teknik Grid, Dusel, & Unsur Prinsip Seni Rupa:\n| Unsur / Teknik Seni Rupa | Pengertian Resmi Kemendikbud | Ciri Karakteristik & Rumus Pengerjaan | Contoh Penerapan Nyata dalam Soal SAS |\n| --- | --- | --- | --- |\n| Skala Grid | Teknik memperbesar atau memperkecil gambar menggunakan jaring-jaring kotak | Rumus: Ukuran kertas baru = (panjang asli × n) × (lebar asli × n); Sisi kotak baru = kotak awal × n | Gambar 18×12 cm grid 2 cm diperbesar 2× → kertas baru 36×24 cm dengan kotak grid 4 cm |\n| Teknik Dusel | Teknik arsir gosok menggunakan pensil lunak (2B–6B) yang digosok kapas/tisu | Menghasilkan gradasi bayangan halus dan volume objek tampak bervolume bulat nyata | Mengarsir bentuk bola atau wajah manusia |\n| Tekstur Semu (Maya) | Kesan raba permukaan benda antara penglihatan dan perabaan berbeda | Tampak kasar atau bergelombang oleh mata, tetapi saat diraba kertas kanvasnya tetap halus rata | Lukisan dinding batu bata ekspos pada kanvas halus |\n| Keseimbangan Asimetris | Menata unsur rupa berbeda ukuran namun tetap seimbang bobot visualnya | Mengatur objek besar di satu sisi diimbangi beberapa objek kecil di sisi lainnya | Komposisi gambar vas bunga besar diimbangi beberapa buah apel di meja |\n| Ilustrasi Karikatur | Gambar sindiran jenaka dengan melebih-lebihkan ciri khas fisik tokoh | Menampilkan kepala tokoh berukuran besar dengan badan kecil secara humoris | Gambar kritik sosial hemat listrik di majalah dinding sekolah |',
        ],
        formulasOrRules: [
          'Rumus Skala Grid Pembesaran: Kalikan ukuran panjang gambar, lebar gambar, DAN panjang sisi kotak grid dengan faktor skala pengali n yang sama.',
          'Garis Horizon (Cakrawala): Merupakan garis mendatar imajiner yang selalu sejajar dengan ketinggian mata pengamat.',
        ],
        keyExamples: [
          'Gambar berukuran 18 cm × 12 cm dengan grid 2 cm diperbesar 2 kali → Kertas baru berukuran 36 cm × 24 cm dengan kotak grid 4 cm.',
          'Menggambar gedung dari sudut pojok halaman sekolah → Perspektif 2 Titik Hilang.',
        ],
        thinkingPattern:
          'Objek menghadap bidang datar lurus = 1 Titik Hilang; objek menghadap sudut pojok = 2 Titik Hilang. Dilihat dari ketinggian = Mata Burung; dilihat dari bawah = Mata Katak. Pada soal Grid, jangan lupa mengalikan sisi kotak gridnya juga!',
        speechText:
          'Bab satu Seni Budaya membahas Menggambar Perspektif. Garis horizon sejajar mata pengamat sebagai letak titik hilang. Perspektif satu titik hilang dipakai untuk objek sejajar lurus seperti koridor kelas, sedangkan dua titik hilang untuk sudut gedung miring. Pada teknik grid, pembesaran dua kali melipatgandakan panjang, lebar, dan ukuran kotak gridnya sekaligus.',
      },
      {
        id: 'sbd-2',
        chapterTitle: 'Bab 2: Seni Rupa Terapan — Poster, Ragam Hias Nusantara, & Mock-Up',
        summaryPoints: [
          'Seni rupa terapan mengutamakan nilai fungsi praktis tanpa meninggalkan estetika, mencakup komunikasi visual poster, motif ornamen daerah, dan purwarupa kemasan mock-up produk.',
          'Tabel 4 Kategori Motif Ragam Hias (Ornamen) Nusantara:\n| Kategori Ragam Hias | Pengertian Resmi Kemendikbud | Ciri-Ciri Karakteristik Motif Visual | Teknik Pengerjaan Motif | Contoh Motif Nusantara & Daerah Sidoarjo |\n| --- | --- | --- | --- | --- |\n| 1. Motif Flora (Vegetal) | Ornamen yang bersumber dari keindahan bentuk tumbuhan alam | Menggambarkan daun sulur, kuncup bunga mekar, ranting melengkung | Stilisasi (menggayakan bentuk alami menjadi artistik tanpa menghilangkan ciri aslinya) | Motif daun pakis, sulur kembang teratai, motif Kembang Tebu Sidoarjo |\n| 2. Motif Fauna (Animal) | Ornamen yang bersumber dari keindahan bentuk hewan | Menggambarkan burung cendrawasih, rusa, gajah, ikan, atau udang | Deformasi (mengubah bentuk secara proporsional estetis) | Motif Garuda, Burung Hong, motif Ikan Bandeng & Udang khas Sidoarjo |\n| 3. Motif Geometris | Ornamen yang dikembangkan dari bentuk-bentuk ilmu ukur bangun datar | Memiliki pola berulang teratur: garis lengkung, segitiga, lingkaran, silang | Pengulangan simetris, pola cermin, dan modul teratur | Motif Kawung (irisan buah kolang-kaling), Tumpal (segitiga), Meander (pilin T), Swastika |\n| 4. Motif Figuratif | Ornamen yang bersumber dari bentuk figuratif manusia | Meniru bentuk wajah, tubuh manusia, atau tokoh pewayangan | Penyederhanaan garis kontur dan stilisasi wayang | Relief figuratif manusia pada ukiran suku Asmat Papua dan wayang Jawa |',
          'Tabel Desain Poster, Mock-Up Kemasan, & Batik Tulis Jetis Sidoarjo:\n| Karya Seni Rupa Terapan | Pengertian Resmi Kemendikbud | Ciri Karakteristik & Unsur Desain | Alat Bahan & Tahapan Kerja | Contoh Nyata dalam Soal SAS |\n| --- | --- | --- | --- | --- |\n| Desain Poster | Media publikasi visual berisi teks dan gambar di ruang publik | Memakai jenis huruf Sans-Serif (tegas tanpa kait), hierarki visual kontras | Menentukan tema → merumuskan teks pendek → menyusun komposisi gambar mencolok | Poster hemat air di kantin sekolah dengan judul ukuran paling besar |\n| Hierarki Visual Poster | Penataan tingkat kepentingan visual teks dalam desain | Judul dibuat jauh lebih besar dan tebal dibanding teks penjelasan | Memandu mata pembaca membaca pesan paling penting terlebih dahulu | Judul terbaca dari jarak 5 meter, subjudul terbaca dari jarak 2 meter |\n| Mock-Up Produk 3D | Model tiruan atau purwarupa 3 dimensi berskala nyata dari kemasan | Memiliki panjang, lebar, tinggi, dan volume fisik nyata sebelum cetak massal | Merancang pola jaring-jaring karton → menerapkan desain tipografi → merakit kemasan 3D | Purwarupa kemasan kotak kardus kue bolu bandeng sebelum dicetak ribuan lembar |\n| Batik Tulis Jetis Sidoarjo | Seni kriya tekstil tradisional khas Kabupaten Sidoarjo di Kelurahan Lemahputro | Menggunakan teknik rintang warna memakai lilin malam panas dan canting tembaga | Kain mori putih, canting, wajan kecil, lilin malam, pewarna napthol/alami | Motif batik pesisir Sidoarjo: Udang-Bandeng, Beras Wutah, Sekardangan |',
        ],
        formulasOrRules: [
          'Teknik Stilisasi: Menggayakan objek alam (bunga, daun, hewan) menjadi motif ornamen dekoratif tanpa menghilangkan identitas asli bentuknya.',
          'Fungsi Lilin Malam pada Batik Tulis: Berfungsi sebagai perintang warna (menutup pori-pori serat kain agar tidak terkena larutan pewarna).',
        ],
        keyExamples: [
          'Motif Kawung, Tumpal, dan Meander → Kelompok Ragam Hias Geometris.',
          'Pusat kerajinan batik tulis khas Kabupaten Sidoarjo dengan motif Udang-Bandeng → Kampung Batik Jetis.',
        ],
        thinkingPattern:
          'Menggayakan bentuk alam tanpa hilangkan ciri = Stilisasi; model tiruan 3 dimensi kemasan sebelum produksi = Mock-Up; motif kawung/tumpal = Geometris; batik khas Sidoarjo = Kampung Jetis motif Udang Bandeng.',
        speechText:
          'Bab dua membahas Poster, Ragam Hias, dan Mock Up. Desain poster mengutamakan tipografi tegas tanpa kait dengan hierarki visual. Ragam hias nusantara terbagi flora, fauna, figuratif, dan geometris seperti kawung dan tumpal lewat teknik stilisasi. Kabupaten Sidoarjo terkenal dengan Kampung Batik Jetis bermotif Udang Bandeng. Mock up adalah purwarupa tiga dimensi kemasan produk sebelum diproduksi massal.',
      },
      {
        id: 'sbd-3',
        chapterTitle: 'Bab 3: Apresiasi Musik Daerah & Seni Tari Tradisi',
        summaryPoints: [
          'Kesenian musik dan tari tradisional mengekspresikan nilai estetika dan karakter kedaerahan melalui laras nada gamelan, sumber bunyi instrumen, dan gerak raga bermakna.',
          'Tabel Tangga Nada Musik Tradisional & 4 Klasifikasi Sumber Bunyi:\n| Klasifikasi Musik / Sumber Bunyi | Pengertian Resmi Kemendikbud | Sumber Getaran Bunyi Utama | Karakteristik Suara & Nada | Contoh Alat Musik Tradisional Nusantara |\n| --- | --- | --- | --- | --- |\n| Laras Slendro | Tangga nada pentatonis Jawa bersistem 5 nada per oktaf | Memiliki interval nada berjarak relatif sama (1-2-3-5-6) | Berkarakter gembira, riang, lincah, semangat, dan terbuka | Gamelan pengiring tembang dolanan Jawa Timur, Rek Ayo Rek |\n| Laras Pelog | Tangga nada pentatonis Jawa bersistem 7 nada per oktaf | Memiliki interval nada berselisih besar dan kecil (1-2-3-4-5-6-7) | Berkarakter tenang, khidmat, syahdu, agung, dan menenteramkan | Gamelan klenengan upacara keraton, gending ladrang |\n| 1. Idiofon | Alat musik yang sumber suaranya berasal dari badan alat itu sendiri | Seluruh badan alat musik bergetar saat dipukul atau digoyang | Suara denting logam atau resonansi bambu murni | Saron, Bonang, Gong, Angklung, Kolintang, Talempong |\n| 2. Membranofon | Alat musik yang sumber suaranya berasal dari selaput membran | Membran tipis kulit sapi/kambing atau mika bergetar saat dipukul | Suara dentum ritmis bass dan ketukan tempo tari | Kendang (Gendang), Rebana, Tifa Papua, Bedug mushaf |\n| 3. Kordofon | Alat musik yang sumber suaranya berasal dari getaran dawai/senar | Senar atau kawat bergetar saat dipetik, digesek, atau ditekan | Suara melodis harmonis dawai mengalun panjang | Sasando Rote NTT (petik), Siter Jawa (petik), Rebab (gesek), Kecapi |\n| 4. Aerofon | Alat musik yang sumber suaranya berasal dari hembusan kolom udara | Udara di dalam rongga instrumen bergetar saat ditiup | Suara desah tiupan melodis tinggi meliuk | Suling bambu, Saluang Minangkabau, Serunai, Terompet Reog |',
          'Tabel Unsur Pokok Tari & Seni Tari Tradisi Jawa Timur / Sidoarjo:\n| Unsur Tari / Jenis Tarian | Pengertian Resmi Kemendikbud | Ciri Karakteristik Gerak & Properti | Makna Filosofis & Nilai Budaya | Contoh dalam Seni Pertunjukan |\n| --- | --- | --- | --- | --- |\n| Wiraga (Raga) | Keterampilan teknik gerak fisik tubuh penari | Kelenturan sendi, ketegasan sikap tubuh, dan ketepatan posisi kaki | Penguasaan hafalan gerak raga dari kepala hingga ujung kaki | Gerak mendhak, sabetan sampur, dan langkah kaki penari |\n| Wirama (Irama) | Ketepatan gerak penari mengikuti tempo irama musik pengiring | Keserasian ketukan gendang pengiring dengan perubahan gerak | Tari tidak boleh mendahului atau tertinggal dari irama musik | Gerak kaki serempak mengikuti ketukan kendang gamelan |\n| Wirasa (Penghayatan Rasa) | Kemampuan penari menjiwai karakter tarian lewat ekspresi wajah | Pandangan mata (seledet), senyuman, mimik sedih, atau gagah | Menyampaikan pesan batin tarian kepada para penonton | Ekspresi penari yang gagah tegas saat memerankan prajurit |\n| Tari Remo (Jawa Timur) | Tarian selamat datang menyambut tamu kehormatan | Gerak kaki menghentak bertenaga, memakai lonceng gongseng di kaki | Melambangkan jiwa ksatria, keberanian, dan keterbukaan rakyat Jatim | Kibasan sampur selendang dan gemerincing gongseng pergelangan kaki |\n| Tari Banjar Kemuning (Sidoarjo) | Tari kreasi tradisi khas pesisir Desa Banjar Kemuning Sedati Sidoarjo | Gerak lincah dinamis memakai properti selendang dan tampah beras | Karya Agustinus Heri Sugianto; mengisahkan ketangguhan istri nelayan | Menggambarkan doa dan ketegaran istri menanti suami pulang melaut |',
        ],
        formulasOrRules: [
          'Tiga Unsur Pokok Seni Tari Tradisi: Wiraga (kualitas raga fisik), Wirama (ketepatan irama ketukan musik), dan Wirasa (penjiwaan ekspresi rasa).',
          'Klasifikasi Ansambel Musik: Ansambel Sejenis (memainkan instrumen seragam bersama, misal ansambel angklung); Ansambel Campuran (memadukan instrumen melodis, ritmis, dan harmonis secara bersama).',
        ],
        keyExamples: [
          'Kendang dan Saron berturut-turut tergolong alat musik Membranofon (membran kulit) dan Idiofon (badan logam bergetar).',
          'Tari khas Sidoarjo dari pesisir Sedati yang mengisahkan ketangguhan istri nelayan adalah Tari Banjar Kemuning.',
        ],
        thinkingPattern:
          'Hafalkan 4 sumber bunyi musik: Idiofon = badan alat (saron/angklung), Membran = kulit (kendang), Kordo = senar (kecapi/sasando), Aero = tiup udara (suling). Laras Slendro = riang 5 nada, Pelog = tenang 7 nada. Tiga unsur tari = Wiraga, Wirama, Wirasa. Tari Sidoarjo = Banjar Kemuning (istri nelayan Sedati).',
        speechText:
          'Bab tiga membahas Seni Musik Daerah dan Seni Tari Tradisi. Tangga nada Slendro berkarakter riang dengan lima nada, sedangkan Pelog berkarakter tenang dengan tujuh nada. Saron dan angklung adalah idiofon, kendang membranofon, kecapi dan sasando kordofon, serta suling aerofon. Tiga unsur pokok tari adalah wiraga, wirama, dan wirasa. Tari Remo menyambut tamu dengan gongseng kaki, sedangkan Tari Banjar Kemuning dari Sedati Sidoarjo menggambarkan ketangguhan dan doa istri nelayan.',
      },
    ],
  },
};
