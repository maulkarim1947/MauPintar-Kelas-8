import type { SubjectStudyMaterial } from '../types';

export const STUDY_MATERIALS: Record<string, SubjectStudyMaterial> = {
  'bahasa-indonesia': {
    subjectId: 'bahasa-indonesia',
    curriculumTag: 'Kurikulum Merdeka · Bahasa Indonesia Kelas VIII Semester Ganjil',
    overview:
      'Menguasai tiga bab utama semester ganjil sesuai Buku Siswa Kemendikbudristek: Bab 1 Menulis Teks Laporan Hasil Observasi (LHO), Bab 2 Membuat Iklan, Slogan, dan Poster, serta Bab 3 Menulis Artikel Ilmiah Populer beserta kaidah EYD V, paragraf deduktif-induktif, fakta-opini, dan teknik pengumpulan data.',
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
        chapterTitle: 'Bab 1: Teks Laporan Hasil Observasi (LHO)',
        summaryPoints: [
          'Teks LHO melaporkan informasi tentang suatu objek (hewan, tumbuhan, tempat, kendaraan, atau fenomena) secara apa adanya berdasarkan hasil pengamatan langsung.',
          'Sifat wajib teks LHO: Objektif (tidak memihak), Faktual (sesuai kenyataan dan dapat dibuktikan), Sistematis, dan bebas dari penilaian subjektif atau opini pribadi penulis.',
          'Struktur baku Teks LHO:\n| Bagian Struktur | Fungsi Utama | Penanda Kebahasaan |\n| --- | --- | --- |\n| 1. Pembuka (Definisi Umum) | Memperkenalkan objek secara umum | Kopula: adalah, merupakan, ialah |\n| 2. Isi (Deskripsi Bagian) | Merinci ciri fisik, ukuran, dan bagian objek | Kata sifat, angka ukuran, rincian |\n| 3. Penutup (Simpulan/Manfaat) | Menjelaskan manfaat objek (bersifat opsional) | Kata fungsi, guna, manfaat |',
          'Jenis data observasi: Data Kuantitatif (berupa angka atau ukuran terukur, misalnya tinggi 2,4 meter dan berat 4,2 kg) dan Data Kualitatif (berupa mutu, sifat, warna, atau bentuk, misalnya berdaun hijau tua).',
        ],
        formulasOrRules: [
          'Paragraf Deskripsi melukiskan ciri fisik objek secara rinci sehingga pembaca seolah melihat langsung; Paragraf Eksposisi memaparkan data, fakta, atau proses secara informatif.',
          'Letak gagasan utama: Paragraf Deduktif memiliki kalimat utama di awal paragraf, sedangkan Paragraf Induktif memiliki kalimat utama berupa simpulan di akhir paragraf.',
          'Kaidah EYD V: kata bahasa asing (online) dan bahasa daerah (gedhang) yang belum diserap baku dalam KBBI dicetak miring; tanda koma (,) wajib sebelum konjungsi pertentangan "tetapi" dan "melainkan"; tanda titik dua (:) digunakan pada akhir pernyataan lengkap yang diikuti perincian.',
        ],
        keyExamples: [
          'Kalimat fakta LHO: "Sepeda motor memiliki dua roda berdiameter 17 inci dengan kapasitas mesin 110 cc." (Objektif & Terukur).',
          'Bukan fakta LHO: "Pohon mangga kakek pasti paling istimewa dibandingkan pohon lain." (Opini subjektif).',
        ],
        thinkingPattern:
          'Saat menjawab soal LHO, periksa apakah kalimat berisi fakta terukur atau perasaan pribadi ("paling bagus/istimewa" = opini, hindari!). Perhatikan juga letak kalimat utama (awal = deduktif, akhir = induktif) serta kaidah cetak miring kata asing atau daerah.',
        speechText:
          'Bab satu Bahasa Indonesia membahas Teks Laporan Hasil Observasi. Teks LHO wajib objektif dan faktual tanpa opini pribadi. Strukturnya terdiri atas pernyataan umum dengan kopula adalah atau merupakan, deskripsi bagian yang merinci ciri fisik, serta deskripsi manfaat yang bersifat opsional. Ingat kaidah EYD V: kata asing dan bahasa daerah dicetak miring, tanda koma wajib sebelum kata tetapi, dan titik dua dipakai sesudah pernyataan lengkap sebelum perincian.',
      },
      {
        id: 'bind-2',
        chapterTitle: 'Bab 2: Teks Iklan, Slogan, dan Poster',
        summaryPoints: [
          'Iklan adalah teks persuasi yang memadukan unsur kata, gambar, gerak, dan/atau suara untuk membujuk khalayak agar membeli produk, menggunakan jasa, atau mengikuti imbauan.',
          'Perbandingan Iklan, Slogan, dan Poster:\n| Jenis Media | Unsur Dominan | Tujuan & Tempat Pemasangan |\n| --- | --- | --- |\n| Iklan Komersial | Kata, gambar, suara/gerak | Menawarkan produk/jasa untuk memperoleh keuntungan |\n| Iklan Nonkomersial | Kata, gambar, pesan sosial | Mengajak kepedulian sosial, kesehatan, atau lingkungan |\n| Slogan | Rangkaian kata singkat & padat | Menyampaikan semboyan atau prinsip tanpa gambar besar |\n| Poster | Gambar visual mencolok + kata singkat | Dipajang di dinding, mading, atau tempat umum |',
          'Langkah menyusun poster: menentukan tujuan dan sasaran pembaca, merumuskan inti pesan dengan bahasa singkat dan jelas, lalu menata tata letak gambar dan tulisan secara menarik.',
        ],
        formulasOrRules: [
          'Kalimat Persuasif berisi ajakan halus yang membangkitkan minat, ditandai kata "Yuk", "Mari", atau "Ayo".',
          'Kalimat Imperatif berisi perintah, instruksi, atau larangan tegas, ditandai kata berpartikel "-lah" ("Buanglah!"), kata larangan ("Jangan!"), serta diakhiri tanda seru (!).',
          'Ciri bahasa iklan efektif: singkat, jujur (tidak menyesatkan), menarik sasaran konsumen, serta memadukan fakta dan keunggulan produk.',
        ],
        keyExamples: [
          'Slogan: "Sekolah Sehat, Generasi Hebat, Masa Depan Kuat." (fokus kekuatan kata singkat).',
          'Imperatif larangan: "Jangan bermain gawai terlalu larut malam!"',
        ],
        thinkingPattern:
          'Bedakan ketiganya dari bentuk tampilannya: gambar dominan + teks untuk ditempel = Poster; kalimat pendek penuh semangat tanpa gambar = Slogan; penawaran barang/diskon = Iklan Komersial; ajakan hemat energi/sosial = Iklan Nonkomersial.',
        speechText:
          'Bab dua membahas Iklan, Slogan, dan Poster. Poster memadukan gambar mencolok dan tulisan singkat di tempat umum. Slogan mengutamakan kekuatan kata pendek yang mudah diingat. Iklan komersial menawarkan barang atau jasa untuk keuntungan, sedangkan iklan nonkomersial mengajak kepedulian sosial. Kalimat persuasif memakai kata yuk atau mari, sedangkan kalimat imperatif memakai partikel lah atau kata larangan jangan.',
      },
      {
        id: 'bind-3',
        chapterTitle: 'Bab 3: Artikel Ilmiah Populer',
        summaryPoints: [
          'Artikel ilmiah populer adalah karya tulis yang mengandung gagasan ilmu pengetahuan berbasis data dan riset, tetapi ditulis dengan bahasa ringan, santai, dan komunikatif bagi pembaca media massa.',
          'Perbedaan Fakta vs Opini: Fakta berupa peristiwa nyata, terukur, memuat angka/bukti empiris, dan dapat diverifikasi. Opini berupa pendapat, saran, atau penilaian yang sering ditandai kata "sebaiknya", "menurut", "seharusnya", "paling", atau "mungkin".',
          'Tiga cara pengumpulan data: (1) Wawancara (tanya jawab langsung dengan narasumber; wajib menyiapkan daftar pertanyaan, alat rekam/catatan, dan sapaan santun), (2) Kuesioner/Angket (lembar pertanyaan tertulis untuk banyak responden), dan (3) Membaca tulisan orang lain / Studi Pustaka (mengutip buku, jurnal, atau sumber terpercaya).',
        ],
        formulasOrRules: [
          'Kalimat Perbandingan membandingkan dua hal secara langsung dan setara menggunakan kata "lebih ... daripada", "berbeda dengan", atau "sama seperti".',
          'Kalimat Analogi membandingkan dua hal berbeda kategori berdasarkan kemiripan sifat secara kiasan menggunakan kata "ibarat", "bagaikan", "laksana", atau "seumpama".',
          'Relasi Makna Kata: Sinonim (persamaan makna, misalnya peserta didik = siswa) dan Antonim (lawan makna, misalnya inklusif >< eksklusif).',
        ],
        keyExamples: [
          'Perbandingan: "Membaca buku cetak memberikan ketenangan lebih mendalam daripada sekadar menggulir layar ponsel."',
          'Analogi: "Jaringan pembuluh darah di tubuh manusia ibarat jalan raya yang menyalurkan pasokan ke seluruh kota."',
        ],
        thinkingPattern:
          'Untuk membedakan perbandingan dan analogi, perhatikan kata hubungnya: "lebih ... daripada" berarti perbandingan langsung; "ibarat/bagaikan" berarti analogi kiasan. Untuk kalimat opini, cari kata saran atau penilaian seperti "sebaiknya" dan "menurut".',
        speechText:
          'Bab tiga membahas Artikel Ilmiah Populer, yaitu tulisan ilmu pengetahuan dengan bahasa ringan dan komunikatif. Bedakan fakta yang didukung bukti nyata dengan opini yang ditandai kata sebaiknya atau menurut. Kenali tiga teknik pengumpulan data: wawancara, kuesioner, dan membaca tulisan orang lain atau studi pustaka. Bedakan kalimat perbandingan dengan kata lebih daripada, serta kalimat analogi dengan kata kiasan ibarat atau bagaikan.',
      },
    ],
  },

  'bahasa-inggris': {
    subjectId: 'bahasa-inggris',
    curriculumTag: 'Kurikulum Merdeka · English Grade 8 Odd Semester',
    overview:
      'Mastering Grade 8 essential English texts and grammar aligned with Kurikulum Merdeka & Sidoarjo teaching modules: Short Messages, Asking & Giving Opinion, Shopping Lists (Countable/Uncountable Nouns & Quantifiers), Procedure Text (including Sidoarjo local wisdom Udeng Pacul Gowang), and Greeting Cards.',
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
        title: 'Procedure Text: Pengertian, Struktur, dan Unsur Kebahasaan',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/aspek-procedure-text-dan-contohnya',
      },
    ],
    sections: [
      {
        id: 'bing-1',
        chapterTitle: 'Unit 1: Short Messages & Asking / Giving Opinion',
        summaryPoints: [
          'A Short Message is a brief written note or digital message sent when we cannot meet someone in person. Structure: Receiver ("To / Dear..."), Body (purpose: remind, inform, invite, postpone, apologize), and Sender (closing signature at the end).',
          'Modal "will" (contraction "I\'ll") expresses a future plan or promise ("I\'ll be home soon").',
          'Asking & Giving Opinion:\n| Function | Common Expressions |\n| --- | --- |\n| Asking Opinion | "What do you think about...?", "How do you feel about...?" |\n| Giving Opinion | "In my opinion...", "I think (that)..." |\n| Agreeing | "I agree with you because...", "That is a great idea." |\n| Hesitating / Doubting | "I\'m not sure about that..." |\n| Polite Disagreeing | "I don\'t think that idea works." |',
        ],
        formulasOrRules: [
          'Always distinguish Receiver (addressed at the top: "To: Mom", "Hi Dika") from Sender (signed at the bottom: "Love, Tari", "— Citra").',
          'Purpose clue verbs: "don\'t forget to..." → to remind; "is postponed until..." → to inform about schedule changes.',
        ],
        keyExamples: [
          '"Hi Dika, don\'t forget to bring our group poster tomorrow!" → Purpose: To remind Dika to bring the poster.',
          '"I\'m not sure about that because some drinks still need straws." → Expressing hesitation or doubt.',
        ],
        thinkingPattern:
          'Check the top line for the receiver, the closing signature for the sender, and clue verbs such as "remind", "postpone", or "agree" to determine the communicative purpose.',
        speechText:
          'Unit one covers Short Messages and Asking or Giving Opinion. In a short message, the top line indicates the receiver and the bottom name is the sender. Look for key verbs such as remind or postpone to determine the purpose. When sharing viewpoints, use In my opinion or I think, use I agree to show agreement, and use I am not sure to express hesitation.',
      },
      {
        id: 'bing-2',
        chapterTitle: 'Unit 2: Shopping List, Countable/Uncountable Nouns & Quantifiers',
        summaryPoints: [
          'Countable Nouns can be counted with numbers and take singular/plural forms (eggs, carrots, bottles, loaves). Note: 1 dozen = 12 items.',
          'Uncountable Nouns cannot be counted individually and do not take plural -s (sugar, flour, cooking oil, butter, milk, garlic, salt, rice).',
          'Quantifiers & Existence Rules:\n| Grammar Item | Countable Plural | Uncountable |\n| --- | --- | --- |\n| Quantity Question | How many ...? ("How many bottles?") | How much ...? ("How much flour?") |\n| Positive (+) | some / several / a few | some / a little |\n| Negative (-) & Question (?) | any | any |\n| Existence | There are ... / There aren\'t any ... | There is ... / There isn\'t any ... |',
        ],
        formulasOrRules: [
          'Partitive Containers turn uncountable goods into countable units: a loaf of bread, a jar of jam, a bar of chocolate, a bottle of oil, a bunch of spinach/bananas.',
          'Never pair "much" with plural countable nouns or "many" with uncountable nouns.',
        ],
        keyExamples: [
          '"How much flour do we need?" (Uncountable → much).',
          '"We don\'t have any garlic left." (Negative sentence → any).',
        ],
        thinkingPattern:
          'Check two things first: (1) Can the noun be counted 1, 2, 3? (2) Is the sentence positive (+), negative (-), or a question (?)?',
        speechText:
          'Unit two covers Shopping Lists, Countable and Uncountable Nouns, and Quantifiers. Use How many for plural countable nouns like bottles or carrots, and How much for uncountable nouns like flour, sugar, or butter. Remember that one dozen equals twelve items. Use some in positive statements and any in negative sentences or questions.',
      },
      {
        id: 'bing-3',
        chapterTitle: 'Unit 3: Procedure Text & Greeting Cards',
        summaryPoints: [
          'Procedure Text explains sequential steps to make, do, or operate something (e.g., "How to Make Udeng Pacul Gowang", traditional Sidoarjo batik headwear symbolizing hard work and humility).',
          'Generic Structure of Procedure Text: (1) Goal / Aim (title starting with "How to..."), (2) Materials / Tools, and (3) Steps / Methods.',
          'Language Features of Procedure Text: Simple Present Tense, Imperative Verbs using bare infinitive V1 (Prepare, Fold, Cut, Glue, Tie), and Sequence Connectors (First, Second, Next, Then, After that, Finally).',
          'Greeting Card Structure: Receiver ("Dear Grandma"), Body (occasion + wish/prayer, e.g., "May God bless you", "Get well soon"), and Sender ("Love, Your Granddaughter").',
        ],
        formulasOrRules: [
          'Types of Greeting Cards: Congratulations Card (winning a contest/graduation), Get Well Card (someone is sick: "Get well soon"), Appreciation Card (Mother\'s/Teacher\'s Day), and Condolence Card.',
          'Imperative Grammar: Start instructions directly with base verb V1 ("Fold the cloth neatly"), NOT "Folding" or "Folded".',
        ],
        keyExamples: [
          '"First, fold the batik cloth neatly into a triangle." → Imperative sentence starting with base verb "fold".',
          '"Congratulations on winning the speech contest!" → Congratulations Card.',
        ],
        thinkingPattern:
          'In Procedure Text questions, ensure command verbs use base verb V1 and match the sequence marker (First → Next → Finally). In Greeting Card questions, match the social situation to the appropriate wish.',
        speechText:
          'Unit three covers Procedure Text and Greeting Cards. A procedure text has Goal, Materials or Tools, and Steps written with imperative base verbs such as fold, cut, and tie alongside sequence words like First, Next, and Finally. A greeting card consists of Receiver, Body with a wish or prayer, and Sender.',
      },
    ],
  },

  'bahasa-jawa': {
    subjectId: 'bahasa-jawa',
    curriculumTag: 'Mulok Provinsi Jawa Timur & Modul Sidoarjo · Kelas VIII Semester Ganjil',
    overview:
      'Nyinaoni materi pepak Basa Jawa Kelas VIII Semester Ganjil miturut Modul Kabupaten Sidoarjo lan buku Kirtya Basa: Teks Pawarta (Ariwarti/Kalawarti, 5W+1H), Ukara Tanduk lan Tanggap, Tembang Macapat Pangkur lan Tembung Garba, Wewaton Aksara Jawa Ejaan Sriwedari, sarta Teks Cerkak lan Unggah-Ungguh Basa.',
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
          'Pawarta yaiku kabar utawa informasi ngenani kedadeyan anyar kang nyata. Adhedhasar wektu terbite: Ariwarti (koran/layang kabar terbit saben dina) lan Kalawarti (majalah/tabloid terbit mingguan utawa wulanan).',
          'Titikane pawarta kang becik: Aktual (isih anyar), Faktual (adhedhasar kasunyatan nyata), Objektif (ora mihak), lan narik kawigaten.',
          'Paragraf kapisan kang ngemot inti sari pawarta diarani Teras Pawarta (Lead). Unsur 5W+1H: Apa (What), Sapa (Who), Kapan (When), Ing Ngendi (Where), Geneya/Kena Apa (Why — jalaran/sebab), lan Kepriye (How — proses).',
        ],
        formulasOrRules: [
          'Ukara Tanduk (Kalimat Aktif): wasesane migunakake ater-ater anuswara (m-, n-, ny-, ng-), jejere dadi paraga kang nindakake pakaryan. Tuladha: "Ibu nyapu latar", "Adhik maca buku".',
          'Ukara Tanggap (Kalimat Pasif): wasesane migunakake ater-ater di-, dak-, kok-, ka-, utawa seselan -in- ("tinulis"), jejere dadi sasaran pakaryan. Tuladha: "Latar disapu ibu", "Buku diwaca adhik".',
        ],
        keyExamples: [
          'Tanduk → Tanggap: "Adhik maca buku crita rakyat" → "Buku crita rakyat diwaca adhik".',
          '"Wingi sore udan deres nrajang Porong saengga wit-witan ambruk." → nuduhake unsur Geneya (Why / sebab).',
        ],
        thinkingPattern:
          'Yen ngowahi ukara tanduk dadi tanggap, pindhahen lesan (objek) menyang ngarep dadi jejer, banjur gantinen ater-ater anuswara (ny-/n-/m-/ng-) dadi ater-ater di-!',
        speechText:
          'Bab siji Basa Jawa ngrembug Pawarta lan Ukara Tanduk Tanggap. Ariwarti terbit saben dina, dene kalawarti terbit mingguan utawa wulanan. Teras pawarta dumunung ing paragraf kapisan. Ukara tanduk migunakake ater-ater anuswara kaya nyapu lan maca, dene ukara tanggap migunakake di utawa seselan in kaya disapu lan tinulis.',
      },
      {
        id: 'bjw-2',
        chapterTitle: 'Bab 2: Tembang Macapat Pangkur & Tembung Garba',
        summaryPoints: [
          'Paugeran Tembang Macapat ana telu: Guru Gatra (cacahing larik saben sapada), Guru Wilangan (cacahing wanda/suku kata saben sagatra), lan Guru Lagu (tibaning swara vokal ing pungkasaning gatra).',
          'Tembang Pangkur asale saka tembung "mungkur" (ngadohi hawa nepsu kadonyan). Watake sereng, gagah, tegas, lan mantep, cocog kanggo medharake pitutur luhur (kayata ing Serat Wulangreh).',
          'Nggancarake tembang yaiku ngowahi wujud teks tembang (puisi Jawa) dadi wujud gancaran (prosa) tanpa ngowahi maknane.',
        ],
        formulasOrRules: [
          'Paugeran baku Tembang Pangkur: 7 gatra saben sapada kanthi Guru Wilangan lan Guru Lagu = 8a, 11i, 8u, 7a, 12u, 8a, 8i.',
          'Tembung Garba (sandi): nggabungake rong tembung kanthi nyuda cacahe wanda:\n| Tembung Garba | Tembung Asal | Tegese |\n| --- | --- | --- |\n| prapteng | prapta + ing | teka ing |\n| narendra | nara + endra | ratu agung |\n| ratwagung | ratu + agung | ratu kang agung |\n| lagyantuk | lagya + antuk | lagi oleh |\n| sireng | sira + ing | kowe ing |',
        ],
        keyExamples: [
          'Gatra "Mingkar-mingkuring angkara" = 8 wanda, pungkasan vokal "a" (8a).',
        ],
        thinkingPattern:
          'Apalna angka paugeran Tembang Pangkur: 8a - 11i - 8u - 7a - 12u - 8a - 8i. Kanggo nggoleki tembung asal saka tembung garba, pecahen swara gabungane (e, o, wa) dadi rong tembung!',
        speechText:
          'Bab loro ngrembug Tembang Macapat Pangkur lan Tembung Garba. Tembang Pangkur dumadi saka pitung gatra saben sapada kanthi paugeran wolu a, sewelas i, wolu u, pitu a, rolas u, wolu a, wolu i. Watake sereng, gagah, lan mantep. Tembung garba iku gabungan rong tembung kaya prapteng saka prapta lan ing, narendra saka nara lan endra, sarta ratwagung saka ratu lan agung.',
      },
      {
        id: 'bjw-3',
        chapterTitle: 'Bab 3: Wewaton Panulisan Aksara Jawa (Ejaan Sriwedari)',
        summaryPoints: [
          'Panjingan wa (꧀ꦮ) lan panjingan la (꧀ꦭ) diraketake ing sangisore aksara sigeg kanggo nulis konsonan rangkap (swara = ꦱ꧀ꦮꦫ, klapa = ꦏ꧀ꦭꦥ).',
          'Aturan Pepet tumrap Ra lan La: Aksara Ra (ꦫ) lan La (ꦭ) ora kena diwenehi sandhangan pepet! Uni "re" wajib ditulis Pa Cerek (ꦉ) lan uni "le" wajib ditulis Nga Lelet (ꦊ).',
          'Yen ana konsonan rangkap + pepet (tuladha: "sregep"), gunakake sandhangan wyanjana Keret (ꦽ) → ꦱꦽꦒꦼꦥ꧀. Dene yen uni "le" dumunung ing mburi aksara sigeg (tuladha: "mangan lemper"), gunakake pasangan La diwenehi pepet (꧀ꦭꦼ).',
        ],
        formulasOrRules: [
          'Ringkesan Wewaton Sriwedari:\n| Kaidah | Wujud Aksara | Tuladha Tembung |\n| --- | --- | --- |\n| Pa Cerek (re) | ꦉ | rega (ꦉꦒ), resik (ꦉꦱꦶꦏ꧀), reresik (ꦉꦉꦱꦶꦏ꧀) |\n| Nga Lelet (le) | ꦊ | lemah (ꦊꦩꦃ), lelara (ꦊꦭꦫ) |\n| Keret (konsonan + re) | ꦽ | sregep (ꦱꦽꦒꦼꦥ꧀) |\n| Na sigeg + Ca / Ja | ꦚ꧀ꦕ / ꦚ꧀ꦗ | kanca (ꦏꦚ꧀ꦕ), panci (ꦥꦚ꧀ꦕꦶ), banjir (ꦧꦚ꧀ꦗꦶꦂ) |\n| Angka Jawa + Pada Pangkat | ꧇꧐–꧙꧇ | Kelas 8 (ꦏꦼꦭꦱ꧀꧇꧘꧇), Taun 2026 (ꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇) |',
          'Angka Jawa: 0=꧐, 1=꧑, 2=꧒, 3=꧓, 4=꧔, 5=꧕, 6=꧖, 7=꧗, 8=꧘, 9=꧙ (wajib diapit Pada Pangkat ꧇...꧇).',
        ],
        keyExamples: [
          'Banjir = ꦧꦚ꧀ꦗꦶꦂ (nganggo aksara Nya sigeg + pasangan Ja, dudu Na sigeg!).',
        ],
        thinkingPattern:
          'Priksa telung aturan emas aksara Jawa sadurunge milih jawaban: (1) Aja milih ra/la dipepet, pilih Pa Cerek/Nga Lelet; (2) Na sigeg ketemu Ca/Ja malih dadi Nya; (3) Angka Jawa kudu diapit Pada Pangkat (꧇...꧇).',
        speechText:
          'Bab telu ngrembug wewaton panulisan Aksara Jawa. Aksara ra lan la ora kena dipepet, nanging kudu diganti Pa Cerek kanggo uni re lan Nga Lelet kanggo uni le, dene konsonan rangkap kaya sregep nganggo sandhangan Keret. Aksara na sigeg ketemu pasangan ca utawa ja ing satembung wajib malih dadi aksara nya kaya ing tembung kanca, panci, lan banjir. Saben nulis angka Jawa wajib diapit pada pangkat.',
      },
      {
        id: 'bjw-4',
        chapterTitle: 'Bab 4: Teks Cerkak, Unggah-Ungguh Basa, & Kawruh Basa (Kirtya Basa)',
        summaryPoints: [
          'Cerkak (Crita Cekak) yaiku karya sastra gancaran kang nyritakake prastawa kanthi ringkes lan padhet. Unsur intrinsike: Tema, Paraga lan Watak, Alur (maju/mundur/campuran), Latar (papan, wektu, swasana), Sudut Pandang, lan Amanat.',
          'Unggah-ungguh Basa Jawa: Ngoko Lugu (kanggo kanca sapantaran sing raket), Ngoko Alus (ngoko dicampur krama inggil tumrap wong sing diajeni), Krama Lugu (kanggo wong sing durung pati tepung), lan Krama Alus / Krama Inggil (kanggo wong luwih tuwa, guru, utawa wong tuwa).',
          'Kawruh Basa: Paribasan (unen-unen ajeg tegese wantah), Bebasan (unen-unen mawa teges entar ngemu surasa pepindhan kahanan), lan Saloka (unen-unen mawa teges entar kang ngemu surasa pepindhan wong/paraga).',
        ],
        formulasOrRules: [
          'Tuladha Undha-Usuk Tembung: Mangan (Ngoko) → Nedha (Krama Lugu) → Dhahar (Krama Inggil tumrap wong liya sing diajeni); Turu → Tilem → Sare; Lunga → Kesah → Tindak.',
        ],
        keyExamples: [
          'Matura marang Bapak Guru nganggo Krama Alus: "Pak, kula nyuwun pirsa babagan tugas aksara Jawa."',
        ],
        thinkingPattern:
          'Ing soal unggah-ungguh basa, gatekna sapa sing ngomong lan marang sapa: tumrap awak dhewe cukup nganggo krama lugu/andhap asor, tumrap wong sing diajeni (guru/wong tuwa) gunakake krama inggil.',
        speechText:
          'Bab papat ngrembug Cerkak, Unggah-ungguh Basa, lan Kawruh Basa miturut buku Kirtya Basa. Unsur intrinsik cerkak dumadi saka tema, paraga, alur, latar, sudut pandang, lan amanat. Kanggo ngajeni wong tuwa utawa guru gunakake basa Krama Alus lan tembung krama inggil kaya dhahar, sare, lan tindak, dene kanggo awak dhewe cukup tembung andhap asor.',
      },
    ],
  },

  btq: {
    subjectId: 'btq',
    curriculumTag: 'Kurikulum Muatan Lokal BTQ Sidoarjo · Kelas VIII Semester Ganjil',
    overview:
      'Menguasai materi pokok BTQ Kelas VIII sesuai modul muatan lokal Kabupaten Sidoarjo: Bab 1 Makharijul Huruf (17 tempat keluar huruf dalam 5 area utama), Bab 2 Hukum Bacaan Mad (Mad Thabi\'i & 13 macam Mad Far\'i beserta harakatnya), serta Bab 3 Ilmu Imla\' dan Kaidah Penulisan Mushaf Rasm Utsmani.',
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
        chapterTitle: 'Bab 1: Makharijul Huruf (17 Makhraj dalam 5 Area Utama)',
        summaryPoints: [
          'Menurut Imam Ibnu al-Jazari, makharijul huruf berjumlah 17 makhraj yang dirangkum menjadi 5 area utama (Al-Makharij Al-\'Ammah): (1) Al-Jauf (rongga mulut & tenggorokan: 3 huruf mad ا و ي), (2) Al-Halq (tenggorokan: ء هـ ع ح غ خ), (3) Al-Lisan (lidah: 10 makhraj untuk 18 huruf), (4) Asy-Syafatain (kedua bibir: ف ب م و), dan (5) Al-Khaisyum (pangkal hidung: bunyi dengung/ghunnah).',
          'Pembagian kelompok makhraj penting:\n| Kelompok Makhraj | Posisi Keluar Suara | Huruf Anggota |\n| --- | --- | --- |\n| Dzalqiyah | Ujung lidah menempel gusi/langit atas depan | ل ن ر |\n| Nath\'iyah | Ujung lidah menempel pangkal gigi seri atas bagian dalam | ط د ت |\n| Litsawiyah | Ujung lidah menyentuh ujung gigi seri atas | ظ ذ ث |\n| Asaliyah (Shafir) | Ujung lidah runcing sejajar gigi seri bawah (berdesis) | ص س ز |\n| Syafawiyah | Kedua bibir / perut bibir bawah ke ujung gigi seri atas (ف) | ف ب م و |',
        ],
        formulasOrRules: [
          'Ciri khusus Asaliyah / Shafir (ص س ز): menghasilkan suara desis/siulan. Huruf Shad (ص) bersifat tebal (isti\'la) dan lidah melengkung ke langit-langit (ithbaq), berbeda dengan Sin (س) yang tipis.',
          'Pelafalan Syafawiyah: Fa (ف) dari perut bibir bawah menyentuh ujung gigi seri atas; Ba (ب) dan Mim (م) merapatkan kedua bibir; Wawu ghairu maddiyah (و) memonyongkan/membulatkan kedua bibir tanpa merapat penuh.',
        ],
        keyExamples: [
          'Perbedaan Nath\'iyah vs Litsawiyah: ط د ت di pangkal gigi seri atas, sedangkan ظ ذ ث di ujung gigi seri atas.',
        ],
        thinkingPattern:
          'Uji langsung di mulut dengan memberi sukun (misalnya "ath" vs "ats") untuk merasakan apakah ujung lidah menempel di pangkal gigi (Nath\'iyah) atau menyentuh ujung gigi seri atas (Litsawiyah).',
        speechText:
          'Bab satu BTQ membahas Makharijul Huruf. Terdapat tujuh belas makhraj dalam lima area utama: Al-Jauf rongga mulut untuk tiga huruf mad, Al-Halq tenggorokan, Al-Lisan lidah, Asy-Syafatain dua bibir, dan Al-Khaisyum pangkal hidung. Pada lidah, hafalkan empat kelompok utama: Dzalqiyah yaitu lam nun ra, Nath\'iyah yaitu tha dal ta di pangkal gigi, Litsawiyah yaitu zha dzal tsa di ujung gigi, dan Asaliyah atau Shafir yaitu shad sin zay yang berdesis.',
      },
      {
        id: 'btq-2',
        chapterTitle: 'Bab 2: Hukum Bacaan Mad Thabi\'i & Mad Far\'i',
        summaryPoints: [
          'Mad Thabi\'i (Mad Asli) dibaca panjang 2 harakat (1 alif), terjadi bila fathah diikuti alif (قَالَ), dhammah diikuti wawu sukun (يَقُوْلُ), atau kasrah diikuti ya sukun (قِيْلَ) tanpa bertemu hamzah, sukun, atau tasydid.',
          'Menurut skema modul BTQ kelas VIII, Mad Far\'i (cabang mad karena bertemu sebab hamzah, sukun, atau tasydid) terdiri atas 13 macam.',
          'Tabel Ringkas Hukum Bacaan Mad:\n| Nama Hukum Mad | Ciri / Penyebab | Panjang Bacaan | Contoh |\n| --- | --- | --- | --- |\n| Mad Thabi\'i | Tidak bertemu hamzah/sukun/tasydid | 2 harakat | قَالَ |\n| Mad Wajib Muttasil | Mad + hamzah dalam SATU kata | 4–5 harakat | جَاۤءَ |\n| Mad Jaiz Munfasil | Mad + hamzah di DUA kata terpisah | 2, 4, atau 5 harakat | يٰٓاَيُّهَا |\n| Mad Lazim Mutsaqqal Kilmi | Mad + tasydid dalam satu kata | 6 harakat | وَلَا الضَّالِّيْنَ |\n| Mad Lazim Mukhaffaf Kilmi | Mad + sukun asli dalam satu kata | 6 harakat | اٰلْـٰٔنَ (Yunus: 51, 91) |\n| Mad Lazim Harfi (Mukhaffaf/Mutsaqqal) | Huruf fawatihus suwar 3 huruf ejaan | 6 harakat | الٓمٓ, قٓ, نٓ, صٓ |\n| Mad Harfi (حَيٌّ طَهُرَ) | Huruf fawatihus suwar 2 huruf ejaan | 2 harakat | ح pada حٰمٓ, ي pada يٰسٓ, ط هـ pada طٰهٰ |',
        ],
        formulasOrRules: [
          'Mad Lazim Mutsaqqal Harfi: huruf pembuka surah yang dieja 3 huruf dan diidghamkan ke huruf berikutnya (seperti Lam pada الٓمٓ), dibaca 6 harakat.',
          'Mad Lazim Mukhaffaf Harfi: huruf pembuka surah yang dieja 3 huruf tanpa idgham (قٓ, نٓ, صٓ), dibaca 6 harakat.',
          'Huruf-huruf dalam ungkapan "حَيٌّ طَهُرَ" (ح ي ط هـ ر) pada pembuka surah dieja dua huruf sehingga dibaca sepanjang 2 harakat seperti mad thabi\'i (berbeda dengan مٓ pada حٰمٓ atau سٓ pada يٰسٓ yang dibaca 6 harakat).',
        ],
        keyExamples: [
          'وَلَا الضَّالِّيْنَ → ada tasydid setelah mad dalam satu kata → Mad Lazim Mutsaqqal Kilmi (6 harakat).',
          'اٰلْـٰٔنَ → satu-satunya contoh Mad Lazim Mukhaffaf Kilmi di dalam Al-Qur\'an.',
        ],
        thinkingPattern:
          'Cek sebab pemanjangannya: bertemu hamzah (1 kata = Wajib Muttasil, 2 kata = Jaiz Munfasil); bertemu tasydid = Mutsaqqal; bertemu sukun tanpa tasydid = Mukhaffaf; di huruf pembuka surah = Harfi.',
        speechText:
          'Bab dua membahas Hukum Bacaan Mad. Mad Thabi\'i panjangnya dua harakat. Mad Far\'i dalam modul BTQ terdiri atas tiga belas macam. Mad Wajib Muttasil terjadi dalam satu kata, sedangkan Mad Jaiz Munfasil dalam dua kata terpisah. Mad Lazim Mutsaqqal Kilmi bertemu tasydid dibaca enam harakat seperti walad dhallin, dan satu-satunya Mad Lazim Mukhaffaf Kilmi adalah lafaz al-ana. Huruf hayyun thahura di awal surah dibaca dua harakat.',
      },
      {
        id: 'btq-3',
        chapterTitle: 'Bab 3: Ilmu Imla\' & Kaidah Penulisan Mushaf (Rasm Utsmani)',
        summaryPoints: [
          'Ilmu Imla\' mempelajari kaidah penulisan huruf, kata, dan kalimat bahasa Arab secara tepat agar terhindar dari kesalahan bacaan maupun perubahan makna.',
          'Standar penulisan mushaf Al-Qur\'an di seluruh dunia adalah Rasm Utsmani, yang dibukukan pada masa Khalifah Utsman bin Affan r.a. dengan ketua panitia Zaid bin Tsabit r.a.',
          'Empat metode pembelajaran Imla\':\n| Metode Imla\' | Cara Pelaksanaan |\n| --- | --- |\n| Imla\' Manqul | Menyalin langsung dari teks Arab yang terlihat di buku/papan tulis |\n| Imla\' Mandzur | Mengamati teks sebentar, teks ditutup, lalu menulis dari ingatan |\n| Imla\' Istima\'i | Mendengarkan dikte lisan guru secara saksama lalu menuliskannya |\n| Imla\' Ikhtibari | Ujian atau tes evaluasi kemampuan menulis tanpa contoh teks |',
        ],
        formulasOrRules: [
          'Enam huruf hijaiyah yang TIDAK dapat disambung dengan huruf sesudahnya (ke kiri): ا د ذ ر ز و (Alif, Dal, Dzal, Ra, Zay, Wawu).',
          'Huruf hijaiyah yang sebagian badannya ditulis memotong turun ke bawah garis dasar buku: ج ح خ ر ز س (serta huruf berekor lainnya).',
          'Ta Marbuthah (ة) berbunyi "ha" sukun saat waqaf (رَحْمَةٌ → rahmah), sedangkan Ta Maftuhah (ت) tetap berbunyi "ta" saat waqaf.',
          'Alif Lam Qamariyah bertanda sukun di atas huruf Lam (الْقَمَرُ), sedangkan Alif Lam Syamsiyah ditandai tasydid pada huruf sesudah Lam (الشَّمْسُ).',
        ],
        keyExamples: [
          'Guru mendiktekan ayat tanpa memperlihatkan tulisan → metode Imla\' Istima\'i.',
        ],
        thinkingPattern:
          'Ingat 4 kata kunci metode Imla\': Manqul = menyalin; Mandzur = melihat lalu ditutup; Istima\'i = mendikte/mendengar; Ikhtibari = ujian evaluasi. Hafalkan pula 6 huruf putus kiri: ا د ذ ر ز و.',
        speechText:
          'Bab tiga membahas Ilmu Imla dan Rasm Utsmani. Standar penulisan mushaf Al-Qur\'an adalah Rasm Utsmani yang dibukukan pada masa Khalifah Utsman bin Affan dengan ketua panitia Zaid bin Tsabit. Empat metode imla yaitu Manqul dengan menyalin, Mandzur dengan melihat lalu menutup teks, Istima\'i dengan mendengar dikte lisan, dan Ikhtibari untuk evaluasi ujian. Hafalkan enam huruf yang tidak dapat disambung dengan huruf sesudahnya: alif, dal, dzal, ra, zay, dan wawu.',
      },
    ],
  },

  informatika: {
    subjectId: 'informatika',
    curriculumTag: 'Kurikulum Merdeka · Informatika Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–4 Buku Resmi Informatika SMP/MTs Kelas VIII Kemendikbudristek & modul ajar Sidoarjo: Berpikir Komputasional (4 pilar, fungsi berantai, himpunan, konversi bilangan biner-oktal-heksadesimal, Stack & Queue), Teknologi Informasi & Komunikasi (Snipping Tool, Spreadsheet, Lab Maya PhET), Sistem Komputer (Hardware/Software, CPU: ALU, CU, Register), serta pengantar Jaringan Komputer.',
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
        chapterTitle: 'Bab 1 & 2: Informatika, Berpikir Komputasional, Fungsi & Himpunan',
        summaryPoints: [
          'Delapan elemen Informatika SMP: BK (Berpikir Komputasional), TIK, SK (Sistem Komputer), JKI (Jaringan Komputer & Internet), AD (Analisis Data), AP (Algoritma & Pemrograman), DSI (Dampak Sosial Informatika), dan PLB (Praktik Lintas Bidang).',
          'Empat pilar Berpikir Komputasional: (1) Dekomposisi (memecah masalah besar menjadi bagian-bagian kecil), (2) Pengenalan Pola (menemukan kesamaan/keteraturan), (3) Abstraksi (menyaring informasi inti dan mengabaikan detail tidak relevan), dan (4) Algoritma (urutan langkah logis sistematis).',
          'Konsep Fungsi (Input → Proses → Output): setiap satu masukan (input) dipetakan menghasilkan tepat satu keluaran (output). Pada fungsi berantai g(f(x)), hitung f(x) lebih dulu lalu hasilnya dimasukkan ke fungsi g(y).',
          'Operasi Himpunan: Irisan (A ∩ B = anggota yang sama-sama terdapat di himpunan A dan B) dan Gabungan (A ∪ B = seluruh anggota A dan B).',
        ],
        formulasOrRules: [
          'Urutan hitung fungsi komposisi g(f(x)): substitusi x ke f(x) → peroleh nilai y → substitusi y ke g(y).',
        ],
        keyExamples: [
          'Fungsi berantai: f(x) = 3x - 2 dan g(y) = y + 5 untuk x = 4 → f(4) = 10, lalu g(10) = 15.',
          'A = {Budi, Citra, Dedi, Eka} dan B = {Citra, Eka, Farhan, Gita} → A ∩ B = {Citra, Eka}.',
        ],
        thinkingPattern:
          'Kenali kata kunci 4 pilar: membagi tugas besar = Dekomposisi; menyaring detail peta tanpa warna rumah = Abstraksi; langkah terurut = Algoritma; pola berulang = Pengenalan Pola.',
        speechText:
          'Bab satu dan dua Informatika membahas delapan elemen Informatika serta Berpikir Komputasional. Dekomposisi memecah masalah besar menjadi bagian kecil, sedangkan abstraksi menyaring informasi penting dan membuang detail yang tidak relevan. Dalam fungsi, setiap satu input menghasilkan tepat satu output; untuk fungsi berantai g dari f x, hitung lebih dulu f x lalu masukkan ke fungsi g.',
      },
      {
        id: 'inf-2',
        chapterTitle: 'Bab 2 Lanjutan: Sistem Bilangan & Struktur Data (Stack/Queue)',
        summaryPoints: [
          'Perbandingan Sistem Bilangan Digital:\n| Sistem Bilangan | Basis | Simbol Digit | Bobot Posisi dari Kanan |\n| --- | --- | --- | --- |\n| Biner | 2 | 0, 1 | 1, 2, 4, 8, 16, 32, ... |\n| Oktal | 8 | 0, 1, 2, 3, 4, 5, 6, 7 | 1, 8, 64, 512, ... |\n| Desimal | 10 | 0 sampai 9 | 1, 10, 100, 1000, ... |\n| Heksadesimal | 16 | 0–9 dan A=10, B=11, C=12, D=13, E=14, F=15 | 1, 16, 256, ... |',
          'Sistem bilangan heksadesimal digunakan untuk menuliskan alamat memori RAM dan MAC address karena 1 digit heksadesimal mewakili tepat 4 bit biner (2⁴ = 16).',
          'Struktur Data Stack (Tumpukan): prinsip LIFO (Last In, First Out — terakhir masuk pertama keluar, seperti tumpukan piring). Operasi: Push (menambah ke puncak) dan Pop (mengambil dari puncak).',
          'Struktur Data Queue (Antrean): prinsip FIFO (First In, First Out — pertama masuk pertama keluar, seperti antrean tiket). Operasi: Enqueue (masuk dari belakang) dan Dequeue (keluar dari depan).',
        ],
        formulasOrRules: [
          'Konversi Desimal → Basis b: bagi bilangan desimal dengan b berulang-ulang sampai hasil bagi = 0, lalu baca sisa pembagian dari BAWAH ke ATAS.',
          'Konversi Basis b → Desimal: kalikan setiap digit dengan bⁿ sesuai posisi dari kanan (n = 0, 1, 2, ...), lalu jumlahkan.',
        ],
        keyExamples: [
          '25₁₀ → Biner: 25:2=12(1), 12:2=6(0), 6:2=3(0), 3:2=1(1), 1:2=0(1) → 11001₂.',
          '34₈ → Desimal: (3 × 8¹) + (4 × 8⁰) = 24 + 4 = 28₁₀. | 2F₁₆ → (2 × 16) + 15 = 47₁₀.',
        ],
        thinkingPattern:
          'Untuk soal Stack dan Queue, tuliskan isi daftar langkah demi langkah! Stack mengambil dari ujung paling belakang/atas (terakhir masuk), sedangkan Queue mengeluarkan dari ujung depan (paling awal masuk).',
        speechText:
          'Materi sistem bilangan mencakup biner basis dua, oktal basis delapan memakai digit nol sampai tujuh, dan heksadesimal basis enam belas dengan huruf A sampai F bernilai sepuluh sampai lima belas. Satu digit heksadesimal mewakili empat bit biner. Untuk struktur data, Stack bersifat Last In First Out dengan perintah Push dan Pop, sedangkan Queue bersifat First In First Out dengan Enqueue dan Dequeue.',
      },
      {
        id: 'inf-3',
        chapterTitle: 'Bab 3 & 4: Perkakas TIK, Sistem Komputer (CPU), & Jaringan Komputer',
        summaryPoints: [
          'Perkakas TIK: Snipping Tool (menangkap sebagian area layar / screenshot), Sel atau Cell (pertemuan baris dan kolom pada spreadsheet), dan PhET Interactive Simulations (laboratorium maya interaktif untuk percobaan fisika dan sains).',
          'Komponen Sistem Komputer: Perangkat masukan / input (scanner, mikrofon, webcam, keyboard, mouse) memasukkan data ke komputer; Sistem Operasi (Windows, Linux, Android) mengelola seluruh sumber daya perangkat keras dan perangkat lunak.',
          'Arsitektur CPU (Central Processing Unit):\n| Komponen CPU | Tugas Utama |\n| --- | --- |\n| ALU (Arithmetic Logic Unit) | Operasi hitung aritmatika (+, -, ×, ÷) & logika (AND, OR, NOT) |\n| Control Unit (CU) | Mengatur lalu lintas instruksi dengan siklus Fetch–Decode–Execute |\n| Register | Memori internal berkecepatan sangat tinggi di dalam chip CPU |',
          'Jaringan Komputer: LAN (Local Area Network, jaringan lokal satu ruangan atau gedung sekolah), Internet (jaringan global memakai protokol TCP/IP), Router (menghubungkan jaringan berbeda dan menentukan rute paket data), dan Access Point (pemancar sinyal Wi-Fi nirkabel).',
        ],
        formulasOrRules: [
          'Siklus eksekusi CPU: Fetch (mengambil instruksi dari memori) → Decode (menerjemahkan instruksi oleh CU) → Execute (menjalankan instruksi oleh ALU).',
        ],
        keyExamples: [
          'Menangkap sebagian grafik di layar laporan → gunakan Snipping Tool (Win+Shift+S).',
        ],
        thinkingPattern:
          'Ingat peran tiga komponen inti CPU: ALU = berhitung dan logika, Control Unit = pengendali instruksi, Register = penyimpanan tercepat di dalam chip prosesor.',
        speechText:
          'Bab tiga dan empat membahas Perkakas TIK, Sistem Komputer, dan Jaringan. Snipping Tool berguna menangkap sebagian layar, dan PhET adalah laboratorium maya. Di dalam CPU, ALU menjalankan operasi aritmatika dan logika, Control Unit mengendalikan siklus Fetch Decode Execute, dan Register adalah memori internal tercepat. Pada jaringan, LAN mencakup area lokal, Router menghubungkan jaringan berbeda, dan Access Point memancarkan sinyal Wi-Fi.',
      },
    ],
  },

  ipa: {
    subjectId: 'ipa',
    curriculumTag: 'Kurikulum Merdeka · IPA Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–3 Buku Resmi IPA SMP/MTs Kelas VIII Kemendikbudristek: Bab 1 Pengenalan Sel & Mikroskop, Bab 2 Struktur dan Fungsi Tubuh Makhluk Hidup (Pencernaan, Peredaran Darah, Pernapasan, Ekskresi), serta Bab 3 Usaha, Energi, Daya, dan Pesawat Sederhana (Tuas, Katrol, Bidang Miring).',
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
          'Robert Hooke (1665) pertama kali menemukan dan menamai "sel" (cellula) saat mengamati sayatan gabus pohon ek dengan mikroskop sederhana.',
          'Bagian Mikroskop: Lensa Okuler (dekat mata), Lensa Objektif (dekat preparat), Makrometer (pemutar kasar untuk mencari bayangan awal), Mikrometer (pemutar halus untuk mempertajam fokus bayangan), dan Diafragma (mengatur intensitas cahaya).',
          'Organel penting: Mitokondria (tempat respirasi seluler penghasil energi ATP), Ribosom (sintesis protein), Nukleus (inti sel pengendali aktivitas sel).',
          'Perbedaan Sel Tumbuhan vs Sel Hewan:\n| Bagian Sel | Sel Tumbuhan | Sel Hewan |\n| --- | --- | --- |\n| Dinding Sel | Ada (bentuk kaku dan tetap) | Tidak ada |\n| Kloroplas | Ada (untuk fotosintesis) | Tidak ada |\n| Vakuola | Berukuran sangat besar | Kecil / tidak ada |\n| Sentriol & Lisosom | Umumnya tidak ada | Ada |',
          'Sel Punca (Stem Cells): sel yang belum terspesialisasi dan mampu memperbarui diri serta berdiferensiasi menjadi sel khusus di bidang kedokteran.',
        ],
        formulasOrRules: [
          'Perbesaran Total Mikroskop: M_total = M_okuler × M_objektif.',
          'Urutan Organisasi Kehidupan: Sel → Jaringan → Organ → Sistem Organ → Organisme.',
          'Jaringan penting: Xilem (mengangkut air & garam mineral dari akar ke daun), Floem (mengangkut hasil fotosintesis dari daun ke seluruh tubuh tumbuhan), dan Otot Jantung (serabut bercabang, bekerja tidak sadar/involunter, tidak mudah lelah).',
        ],
        keyExamples: [
          'Lensa okuler 10× dan lensa objektif 40× → Perbesaran total = 10 × 40 = 400×.',
          'Bayangan sudah ditemukan tetapi masih agak buram → putar Mikrometer (sekrup pemutar halus).',
        ],
        thinkingPattern:
          'Hafalkan rumus perbesaran total (Okuler × Objektif), fungsi Mikrometer (memfokuskan halus), serta 3 ciri khas sel tumbuhan: Dinding Sel, Kloroplas, dan Vakuola Besar.',
        speechText:
          'Bab satu IPA membahas Pengenalan Sel dan Mikroskop. Robert Hooke adalah penemu istilah sel pada tahun seribu enam ratus enam puluh lima. Perbesaran total mikroskop adalah perbesaran lensa okuler dikali objektif, dan mikrometer dipakai mempertajam fokus bayangan. Mitokondria menghasilkan energi ATP, sedangkan tiga ciri khas sel tumbuhan adalah dinding sel, kloroplas, dan vakuola besar.',
      },
      {
        id: 'ipa-2',
        chapterTitle: 'Bab 2: Struktur dan Fungsi Tubuh Makhluk Hidup',
        summaryPoints: [
          'Sistem Pencernaan: Di mulut, enzim amilase (ptialin) dalam air liur memecah amilum (zat tepung) menjadi gula maltosa. Di lambung, asam klorida (HCl) membunuh kuman dan pepsin menguraikan protein. Penyerapan sari makanan berlangsung optimal di Usus Halus melalui jonjot usus (vili).',
          'Sistem Peredaran Darah: Arteri pulmonalis mengalirkan darah kaya CO₂ dari bilik kanan jantung menuju paru-paru; Vena pulmonalis mengalirkan darah kaya O₂ kembali ke serambi kiri jantung; Vena kava membawa darah miskin oksigen dari seluruh tubuh menuju serambi kanan.',
          'Sistem Pernapasan: Urutan saluran napas = Hidung → Faring → Laring → Trakea → Bronkus → Bronkiolus → Alveolus. Pertukaran gas O₂ dan CO₂ berlangsung secara difusi melalui dinding tipis Alveolus.',
          'Sistem Ekskresi: Ginjal menyaring darah untuk mengeluarkan urine yang mengandung air, garam mineral, dan urea.',
        ],
        formulasOrRules: [
          'Ringkasan Pasangan Organ & Fungsi:\n| Sistem | Organ / Enzim | Fungsi Utama |\n| --- | --- | --- |\n| Pencernaan | Amilase (Mulut) | Memecah amilum (zat tepung) menjadi maltosa |\n| Pencernaan | Vili Usus Halus | Memperluas bidang penyerapan sari makanan |\n| Peredaran Darah | Arteri Pulmonalis | Mengalirkan darah kaya CO₂ ke paru-paru |\n| Pernapasan | Alveolus | Pertukaran difusi O₂ dan CO₂ |\n| Ekskresi | Ginjal | Menyaring darah dan mengekskresikan urine (urea) |',
        ],
        keyExamples: [
          'Mengunyah nasi putih cukup lama terasa agak manis → kerja enzim amilase memecah amilum menjadi maltosa.',
        ],
        thinkingPattern:
          'Pasangkan setiap sistem dengan kata kuncinya: Mulut = Amilase; Usus Halus = Vili penyerap sari makanan; Arteri Pulmonalis = bawa CO₂ ke paru-paru; Alveolus = difusi O₂ dan CO₂; Ginjal = ekskresi urine.',
        speechText:
          'Bab dua membahas Struktur dan Fungsi Tubuh Makhluk Hidup. Di mulut, enzim amilase memecah amilum menjadi maltosa, lalu sari makanan diserap oleh jonjot vili di usus halus. Pada peredaran darah, arteri pulmonalis membawa darah kaya karbon dioksida dari bilik kanan jantung ke paru-paru. Pertukaran gas oksigen dan karbon dioksida terjadi di alveolus secara difusi, sedangkan ginjal menyaring darah menjadi urine.',
      },
      {
        id: 'ipa-3',
        chapterTitle: 'Bab 3: Usaha, Energi, Daya, & Pesawat Sederhana',
        summaryPoints: [
          'Usaha (W) hanya bernilai jika gaya menyebabkan perpindahan (s > 0). Jika mendorong lemari atau tembok tetapi benda tidak bergeser (s = 0), maka Usaha W = 0 Joule.',
          'Perubahan Energi pada PLTA / kincir air: Energi Potensial air di ketinggian → Energi Kinetik memutar turbin → Energi Listrik.',
          'Pengelompokan 3 Golongan Tuas (ingat posisi tengah "T-B-K"):\n| Golongan Tuas | Posisi di Tengah | Contoh Alat |\n| --- | --- | --- |\n| Golongan I | Titik Tumpu | Linggis, gunting, tang, jungkat-jungkit |\n| Golongan II | Beban | Gerobak dorong roda satu, pemecah kemiri, pembuka tutup botol |\n| Golongan III | Kuasa | Pinset, sekop, stapler, lengan manusia |',
        ],
        formulasOrRules: [
          'Usaha: W = F_resultan × s (gaya searah dijumlahkan; gaya berlawanan dikurangkan!). Satuan: Joule (J).',
          'Energi Potensial Gravitasi: Eₚ = m × g × h (Joule). | Daya: P = W / t (Watt).',
          'Tuas / Pengungkit: w × l_b = F × l_k ⇒ F = (w × l_b) / l_k. Keuntungan Mekanis KM = l_k / l_b.',
          'Katrol: Katrol tetap KM = 1 (F = w); Katrol bebas KM = 2 (F = w/2); Katrol majemuk n tali penopang KM = n (F = w/n).',
          'Bidang Miring (juga kapak, pisau, baji, sekrup): KM = s / h = w / F ⇒ F = (w × h) / s. Memperpanjang papan (s) membuat lintasan lebih landai dan memperkecil gaya kuasa (F).',
        ],
        keyExamples: [
          'Gaya 120 N ke kanan, gesek 30 N ke kiri, pindah 4 m → F_resultan = 120 - 30 = 90 N → W = 90 × 4 = 360 J.',
          'Drum w = 600 N, tinggi h = 1,5 m, panjang papan s = 4,5 m → KM = 4,5 / 1,5 = 3; F = 600 / 3 = 200 N.',
        ],
        thinkingPattern:
          'Jika dua gaya berlawanan arah, kurangkan dulu sebelum dikalikan perpindahan. Untuk Tuas ingat singkatan posisi tengah "T-B-K". Untuk Bidang Miring ingat KM = panjang papan (s) dibagi tinggi (h).',
        speechText:
          'Bab tiga membahas Usaha, Energi, Daya, dan Pesawat Sederhana. Usaha adalah gaya resultan dikali perpindahan; jika benda tidak berpindah, usahanya nol Joule. Energi potensial adalah massa kali gravitasi kali tinggi, dan daya adalah usaha dibagi waktu. Pada tuas, ingat singkatan posisi tengah T B K: golongan satu tumpu di tengah, golongan dua beban di tengah, dan golongan tiga kuasa di tengah. Katrol tetap memiliki keuntungan mekanis satu, katrol bebas dua, sedangkan bidang miring panjang papan dibagi tinggi.',
      },
    ],
  },

  ips: {
    subjectId: 'ips',
    curriculumTag: 'Kurikulum Merdeka · IPS Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1 & Bab 2 Buku Resmi IPS SMP/MTs Kelas VIII Kemendikbudristek beserta materi pengayaan kerajaan Nusantara: Kondisi Geografis & Geologis Indonesia, Pengelolaan SDA & Bonus Demografi (IPM), Norma & Mobilitas Sosial, Perdagangan Antarpulau, serta Sejarah Kerajaan Hindu-Buddha dan Islam di Nusantara.',
    sources: [
      {
        title: 'Buku Resmi Ilmu Pengetahuan Sosial SMP/MTs Kelas VIII PDF',
        publisher: 'Direktorat SMP Kemendikdasmen',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/aBLt06rdGI4y0KGE8n5rgla2RXmfD4cF1F3mF8BH.pdf',
      },
      {
        title: 'Pengertian dan Contoh Mobilitas Sosial Horizontal serta Vertikal',
        publisher: 'Kumparan',
        url: 'https://kumparan.com/berita-terkini/pengertian-dan-contoh-mobilitas-horizontal-serta-vertikal-1yqo4ivAxVD',
      },
      {
        title: 'Sejarah Kerajaan Maritim Hindu-Buddha di Nusantara',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/sejarah-kerajaan-maritim-hindu-buddha-kutai-tarumanegara-kalingga',
      },
      {
        title: 'Kehidupan Masyarakat di Masa Kerajaan Islam di Indonesia',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/kehidupan-masyarakat-di-masa-kerajaan-islam',
      },
    ],
    sections: [
      {
        id: 'ips-1',
        chapterTitle: 'Bab 1: Kondisi Geografis, Pengelolaan SDA, & Dinamika Penduduk',
        summaryPoints: [
          'Letak geografis Indonesia (antara Benua Asia dan Benua Australia serta Samudra Hindia dan Samudra Pasifik) menyebabkan berhembusnya Angin Muson Barat (Oktober–April, membawa banyak uap air sehingga terjadi musim hujan) dan Angin Muson Timur (April–Oktober, menyebabkan musim kemarau).',
          'Pertemuan tiga lempeng tektonik besar (Indo-Australia, Eurasia, Pasifik) menghasilkan banyak gunung berapi aktif yang menyuburkan tanah pertanian melalui abu vulkanik.',
          'Cuaca vs Iklim: Cuaca adalah keadaan atmosfer sesaat di wilayah sempit, sedangkan Iklim adalah rata-rata keadaan cuaca dalam jangka waktu panjang (±30 tahun) di wilayah luas.',
          'Pengelolaan Hutan & Tambang: Hutan Konservasi (Cagar Alam & Suaka Margasatwa) melestarikan flora dan fauna. Tahapan pertambangan berurutan: Prospeksi → Eksplorasi → Eksploitasi → Pengolahan. Bahan galian Golongan A (strategis bagi pertahanan & ekonomi negara): minyak bumi, gas alam, batu bara, dan nikel.',
        ],
        formulasOrRules: [
          'Tiga dimensi dasar Indeks Pembangunan Manusia (IPM): Kesehatan (umur panjang & hidup sehat), Pendidikan (pengetahuan), dan Standar Hidup Layak.',
          'Dinamika penduduk dipengaruhi oleh Kelahiran (natalitas), Kematian (mortalitas), dan Perpindahan penduduk (migrasi).',
          'Tiga Bentuk Piramida Penduduk:\n| Bentuk Piramida | Ciri Demografis | Makna |\n| --- | --- | --- |\n| Ekspansif (Limas) | Dasar lebar, kelahiran tinggi | Dominasi penduduk usia muda (seperti Indonesia) |\n| Stasioner (Granat) | Jumlah kelahiran & kematian seimbang | Dominasi penduduk usia dewasa |\n| Konstriktif (Batu Nisan) | Dasar sempit, kelahiran sangat rendah | Dominasi penduduk usia tua |',
          'Bonus Demografi: kondisi saat jumlah penduduk usia produktif (15–64 tahun) lebih besar daripada usia nonproduktif.',
        ],
        keyExamples: [
          'Wilayah pesisir Kabupaten Sidoarjo berpotensi besar untuk budidaya tambak bandeng, udang, dan pembuatan garam.',
        ],
        thinkingPattern:
          'Ingat urutan tambang P-E-E-P (Prospeksi, Eksplorasi, Eksploitasi, Pengolahan) dan 3 bentuk piramida: Ekspansif (muda), Stasioner (dewasa), Konstriktif (tua — hati-hati jangan tertukar dengan "konstruktif").',
        speechText:
          'Bab satu IPS membahas Kondisi Alam, Sumber Daya Alam, dan Dinamika Penduduk. Angin muson barat pada bulan Oktober sampai April membawa musim hujan. Urutan tahapan pertambangan adalah prospeksi, eksplorasi, eksploitasi, dan pengolahan. Minyak bumi, batu bara, gas alam, dan nikel tergolong bahan galian Golongan A strategis. Piramida penduduk dibedakan menjadi ekspansif untuk penduduk muda, stasioner untuk penduduk dewasa, dan konstriktif untuk penduduk tua.',
      },
      {
        id: 'ips-2',
        chapterTitle: 'Bab 2: Norma, Lembaga Sosial, Mobilitas Sosial, & Perdagangan Antarpulau',
        summaryPoints: [
          'Tingkatan Norma Sosial dari sanksi paling ringan ke berat: Cara (Usage) → Kebiasaan (Folkways) → Tata Kelakuan (Mores) → Adat Istiadat (Customs).',
          'Peran Lembaga Sosial: Lembaga Keluarga memberikan sosialisasi primer pertama sejak lahir; Lembaga Politik dan Hukum merumuskan undang-undang serta menegakkan ketertiban hukum.',
          'Mobilitas Sosial: Mobilitas Horizontal adalah perpindahan posisi atau tempat tugas pada tingkatan sosial yang sederajat (contoh: guru dipindah ke SMP lain dengan pangkat dan penghasilan tetap). Mobilitas Vertikal Naik adalah peningkatan status sosial (saluran utamanya: lembaga pendidikan formal). Penghambat struktural utamanya adalah kemiskinan dan diskriminasi sosial.',
          'Perdagangan Antarpulau didorong oleh perbedaan faktor produksi dan perbedaan harga antarwilayah; manfaat utamanya bagi konsumen adalah menyediakan beragam alternatif barang pemuas kebutuhan.',
        ],
        formulasOrRules: [
          'Modal utama menjaga persatuan dalam masyarakat majemuk (multikultural): mengembangkan sikap toleransi, empati, dan semangat Bhinneka Tunggal Ika.',
        ],
        keyExamples: [
          'Anak petani menempuh pendidikan tinggi hingga menjadi dokter spesialis → Mobilitas Vertikal Naik melalui saluran pendidikan.',
        ],
        thinkingPattern:
          'Saat menganalisis mobilitas sosial, cek apakah derajat statusnya berubah atau tetap: naik/turun = Vertikal; pindah tempat kerja dengan jabatan sederajat = Horizontal.',
        speechText:
          'Bab dua membahas Norma, Lembaga, Mobilitas Sosial, dan Perdagangan Antarpulau. Urutan norma dari sanksi teringan ke terberat adalah cara, kebiasaan, tata kelakuan, lalu adat istiadat. Lembaga keluarga memberi sosialisasi primer pertama bagi anak. Perpindahan posisi yang sederajat disebut mobilitas horizontal, sedangkan pendidikan menjadi saluran utama mobilitas vertikal naik.',
      },
      {
        id: 'ips-3',
        chapterTitle: 'Bab 3: Sejarah Kerajaan Hindu-Buddha & Islam di Nusantara',
        summaryPoints: [
          'Teori Masuknya Hindu-Buddha: Teori Brahmana (J.C. van Leur) menekankan peran kaum pendeta yang menguasai kitab suci Weda dan huruf Pallawa/bahasa Sanskerta; Teori Arus Balik (F.D.K. Bosch) menekankan peran cendekiawan Nusantara belajar ke India lalu kembali menyebarkannya.',
          'Teori Masuknya Islam: Teori Makkah (Buya Hamka — Islam masuk langsung dari Arab abad ke-7 M), Teori Gujarat (Snouck Hurgronje), Teori Persia (Hoesein Djajadiningrat), dan Teori Cina (Sumanto Al Qurtuby).',
          'Kerajaan Utama di Nusantara:\n| Kerajaan | Corak | Tokoh & Bukti Peninggalan Penting |\n| --- | --- | --- |\n| Kutai (Kalimantan Timur) | Hindu (tertua) | Raja Mulawarman · 7 Prasasti Yupa berhuruf Pallawa |\n| Sriwijaya (Sumatra) | Buddha (maritim) | Raja Balaputradewa · Menguasai Selat Malaka |\n| Majapahit (Jawa Timur) | Hindu-Buddha | Raja Hayam Wuruk & Patih Gajah Mada (Sumpah Palapa) |\n| Samudera Pasai (Aceh) | Islam pertama di RI | Sultan Malik al-Saleh (abad ke-13 M) |\n| Demak (Jawa Tengah) | Islam pertama di Jawa | Raden Patah & Wali Songo (Masjid Agung Demak) |\n| Gowa-Tallo (Makassar) | Islam di Sulawesi | Sultan Hasanuddin ("Ayam Jantan dari Timur") |',
        ],
        formulasOrRules: [
          'Akulturasi budaya Islam dan tradisi lokal tampak pada atap tumpang bersusun Masjid Agung Demak, Menara Masjid Kudus yang menyerupai candi, dan dakwah wayang kulit oleh Sunan Kalijaga.',
        ],
        keyExamples: [
          'Sultan Hasanuddin dijuluki "Ayam Jantan dari Timur" karena keberaniannya melawan monopoli VOC.',
        ],
        thinkingPattern:
          'Hafalkan pelopor setiap zaman: Hindu tertua = Kutai (Yupa); Buddha maritim = Sriwijaya; Islam pertama di Indonesia = Samudera Pasai; Islam pertama di Jawa = Demak; Teori Makkah = Buya Hamka; Teori Brahmana = J.C. van Leur.',
        speechText:
          'Bab tiga membahas Kerajaan Hindu-Buddha dan Islam di Nusantara. Teori Brahmana dikemukakan J.C. van Leur, sedangkan Teori Makkah masuknya Islam dikemukakan Buya Hamka. Kerajaan Kutai dengan tujuh prasasti Yupa adalah kerajaan Hindu tertua, Sriwijaya adalah kerajaan maritim Buddha terbesar, dan Majapahit mencapai kejayaan bersama Hayam Wuruk dan Sumpah Palapa Gajah Mada. Kerajaan Islam pertama di Indonesia adalah Samudera Pasai, di Jawa adalah Demak, dan atap tumpang masjid kuno menjadi bukti akulturasi budaya.',
      },
    ],
  },

  matematika: {
    subjectId: 'matematika',
    curriculumTag: 'Kurikulum Merdeka · Matematika Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–3 Buku Siswa & Buku Panduan Guru Matematika SMP/MTs Kelas VIII Kemendikbudristek (Mohammad Tohir, dkk.) serta Modul MGMP Sidoarjo: Bab 1 Bilangan Berpangkat, Bentuk Akar, dan Penulisan Bentuk Baku; Bab 2 Teorema Pythagoras, Jenis Segitiga, Tripel, Sudut Istimewa, dan Rumus Jarak Kartesius; serta Bab 3 Persamaan Linier (PLSV) dan Pertidaksamaan Linier Satu Variabel (PtLSV).',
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
      {
        title: 'Teorema Pythagoras, Tripel, & Segitiga Istimewa Kelas 8',
        publisher: 'Ruangguru Blog · Referensi Matematika SMP',
        url: 'https://www.ruangguru.com/blog/',
      },
    ],
    sections: [
      {
        id: 'mtk-1',
        chapterTitle: 'Bab 1: Bilangan Berpangkat, Bentuk Akar, & Bentuk Baku',
        summaryPoints: [
          'Bilangan berpangkat bulat positif aⁿ berarti perkalian berulang bilangan pokok (basis) a sebanyak n faktor. Untuk a ≠ 0 berlaku pangkat nol a⁰ = 1 dan pangkat negatif a⁻ⁿ = 1/aⁿ.',
          'Sifat Operasi Bilangan Berpangkat Bulat:\n| Sifat Eksponen | Rumus Baku | Contoh Penerapan |\n| --- | --- | --- |\n| Perkalian basis sama | aᵐ × aⁿ = a^(m+n) | 3⁴ × 3⁵ = 3⁹ |\n| Pembagian basis sama | aᵐ ÷ aⁿ = a^(m-n) | 3⁹ ÷ 3⁶ = 3³ = 27 |\n| Pangkat dipangkatkan | (aᵐ)ⁿ = a^(m×n) | (2³)² = 2⁶ = 64 |\n| Pangkat nol & negatif | a⁰ = 1 ; a⁻ⁿ = 1/aⁿ | 5⁰ = 1 ; 2⁻² = 1/4 |',
          'Bentuk Akar & Pangkat Pecahan: a^(m/n) = ⁿ√(aᵐ). Penjumlahan dan pengurangan bentuk akar hanya dapat dilakukan pada akar sejenis: p√c ± q√c = (p ± q)√c (contoh: √75 = √(25×3) = 5√3).',
          'Penulisan Bentuk Baku (Notasi Ilmiah): dinyatakan sebagai a × 10ⁿ dengan 1 ≤ a < 10 dan n bilangan bulat. Bilangan sangat besar (≥ 10) memakai n positif (geser koma ke kiri); bilangan desimal kecil (0 < x < 1) memakai n negatif (geser koma ke kanan).',
        ],
        formulasOrRules: [
          'Pangkat perkalian aljabar: (k · aᵐbⁿ)ᵖ = kᵖ · a^(m×p) · b^(n×p).',
          'Perkalian selisih kuadrat bentuk akar: (a - b)(a + b) = a² - b², sehingga (p√m - √n)(p√m + √n) = p²m - n.',
          'Merasionalkan penyebut: kalikan pembilang & penyebut dengan sekawannya. Sekawan dari (√a - √b) adalah (√a + √b): c / (√a - √b) = [c(√a + √b)] / (a - b).',
        ],
        keyExamples: [
          'Persamaan eksponen: 2^(3x - 1) = 32 = 2⁵ ⇒ 3x - 1 = 5 ⇒ x = 2. | Pangkat pecahan: 27^(2/3) = (3³)^(2/3) = 3² = 9.',
          'Notasi ilmiah: 0,0000075 m → koma digeser ke kanan 6 angka menjadi 7,5 × 10⁻⁶ m.',
        ],
        thinkingPattern:
          'Waspadai jebakan paling sering: saat mengalikan basis sama (aᵐ × aⁿ), pangkatnya DIJUMLAHKAN bukan dikali! Untuk merasionalkan penyebut (√a - √b), kalikan dengan sekawan bertanda lawan (√a + √b).',
        speechText:
          'Bab satu Matematika membahas Bilangan Berpangkat, Bentuk Akar, dan Bentuk Baku. Setiap bilangan bukan nol berpangkat nol sama dengan satu, dan pangkat negatif berarti seper pangkat positif. Pada perkalian basis sama pangkat dijumlahkan, pada pembagian pangkat dikurangkan, dan pada pangkat dipangkatkan eksponennya dikalikan. Bentuk baku ditulis a kali sepuluh pangkat n dengan a antara satu sampai kurang dari sepuluh.',
      },
      {
        id: 'mtk-2',
        chapterTitle: 'Bab 2: Teorema Pythagoras & Penerapannya',
        summaryPoints: [
          'Pada segitiga siku-siku, kuadrat panjang sisi miring (hipotenusa, selalu berada di depan sudut siku-siku 90°) sama dengan jumlah kuadrat dua sisi penyikunya. Contoh pada △PQR siku-siku di Q: PR² = PQ² + QR².',
          'Kebalikan Teorema Pythagoras (uji sisi terpanjang c terhadap sisi a dan b) & Segitiga Istimewa:\n| Pengujian / Sudut | Syarat Hubungan Sisi | Jenis / Perbandingan Sisi |\n| --- | --- | --- |\n| Siku-siku | c² = a² + b² | Membentuk sudut 90° (Tripel Pythagoras) |\n| Lancip / Tumpul | c² < a² + b² (Lancip) ; c² > a² + b² (Tumpul) | Tentukan sisi terpanjang c terlebih dahulu |\n| Sudut 45° - 45° - 90° | Siku-siku sama kaki / diagonal persegi | Perbandingan sisi = 1 : 1 : √2 |\n| Sudut 30° - 60° - 90° | Segitiga siku-siku sudut khusus | Sisi depan 30° : 60° : 90° = 1 : √3 : 2 |',
          'Tripel Pythagoras utama (berlaku pula kelipatannya): (3, 4, 5), (5, 12, 13), (7, 24, 25), (8, 15, 17), dan (9, 40, 41).',
          'Rumus Jarak Dua Titik Koordinat Kartesius A(x₁, y₁) dan B(x₂, y₂): d = √((x₂ - x₁)² + (y₂ - y₁)²).',
        ],
        formulasOrRules: [
          'Mencari sisi miring (terpanjang): c = √(a² + b²). Mencari sisi siku-siku (lebih pendek): a = √(c² - b²).',
          'Belah ketupat: 4 sisi sama panjang (s = Keliling ÷ 4), diagonal berpotongan tegak lurus di tengah membentuk 4 segitiga siku-siku dengan sisi miring s, sehingga s² = (d₁/2)² + (d₂/2)² dan Luas = (d₁ × d₂) ÷ 2.',
        ],
        keyExamples: [
          'Sisi 8 cm, 11 cm, 15 cm → 15² = 225 > 8² + 11² = 185 ⇒ Segitiga Tumpul.',
          'Kapal ke Utara 12 km lalu Timur 9 km → Jarak = √(12² + 9²) = √225 = 15 km.',
        ],
        thinkingPattern:
          'Jangan terkecoh huruf! Identifikasi sudut siku-sikunya lebih dulu: sisi di seberang sudut siku-siku adalah hipotenusa (terpanjang). Untuk persegi berdiagonal d = s√2, sisi langsung diperoleh tanpa √ lagi.',
        speechText:
          'Bab dua membahas Teorema Pythagoras. Kuadrat hipotenusa atau sisi di depan sudut siku-siku sama dengan jumlah kuadrat kedua sisi penyikunya. Jika kuadrat sisi terpanjang lebih kecil dari jumlah kuadrat dua sisi lain maka segitiga lancip, sedangkan jika lebih besar maka segitiga tumpul. Ingat perbandingan segitiga istimewa tiga puluh, enam puluh, sembilan puluh derajat adalah satu banding akar tiga banding dua, dan empat puluh lima derajat adalah satu banding satu banding akar dua.',
      },
      {
        id: 'mtk-3',
        chapterTitle: 'Bab 3: Persamaan & Pertidaksamaan Linier Satu Variabel (PLSV & PtLSV)',
        summaryPoints: [
          'Persamaan Linier Satu Variabel (PLSV) adalah kalimat terbuka dengan tanda sama dengan (=), memuat tepat satu jenis variabel berpangkat 1 (bentuk umum ax + b = c dengan a ≠ 0). Persamaan bervariabel x² (kuadrat) atau bervariabel lebih dari satu (a dan b) BUKAN PLSV.',
          'Pertidaksamaan Linier Satu Variabel (PtLSV) memakai tanda ketidaksamaan dan grafik garis bilangan:\n| Kata Kunci Soal Cerita | Simbol PtLSV | Titik pada Garis Bilangan |\n| --- | --- | --- |\n| Kurang dari / di bawah | < | Titik kosong (○), nilai batas tidak ikut |\n| Lebih dari / di atas | > | Titik kosong (○), nilai batas tidak ikut |\n| Maksimal / paling banyak / tidak lebih dari | ≤ | Titik penuh/pejal (●), nilai batas ikut |\n| Minimal / paling sedikit / tidak kurang dari | ≥ | Titik penuh/pejal (●), nilai batas ikut |',
          'Penyelesaian PLSV pecahan: kalikan kedua ruas dengan KPK seluruh penyebut untuk menghilangkan pecahan, lalu kumpulkan suku bervariabel di satu ruas dan konstanta di ruas lain.',
        ],
        formulasOrRules: [
          'ATURAN EMAS PtLSV: Jika kedua ruas pertidaksamaan dikali atau dibagi dengan BILANGAN NEGATIF, maka tanda pertidaksamaan WAJIB DIBALIK (< menjadi >, ≤ menjadi ≥, dan sebaliknya).',
          'Aplikasi Geometri & Rata-rata: Keliling persegi panjang K = 2(p + l) ⇒ p + l = K ÷ 2; Rata-rata n ulangan ≥ T ⇒ (jumlah semua nilai) ÷ n ≥ T.',
        ],
        keyExamples: [
          '4 - 3x ≥ 19 ⇒ -3x ≥ 15 ⇒ dibagi (-3) tanda dibalik ⇒ x ≤ -5.',
          'PLSV 5x - 7 = 2x + 11 ⇒ 3x = 18 ⇒ x = 6; periksa pertanyaan akhir (misal nilai 2x + 3 = 15).',
        ],
        thinkingPattern:
          'Periksa dua hal penting saat menyelesaikan PLSV/PtLSV: (1) Apakah soal menanyakan nilai x saja atau ekspresi lanjutan seperti 2x + 3 atau Luas? (2) Pada PtLSV, selalu balik tanda ketidaksamaan saat membagi dengan koefisien negatif!',
        speechText:
          'Bab tiga membahas Persamaan dan Pertidaksamaan Linier Satu Variabel. PLSV hanya memiliki satu variabel berpangkat satu dengan tanda sama dengan. Pada PtLSV, kata maksimal atau tidak lebih dari berarti kurang dari atau sama dengan, sedangkan minimal berarti lebih dari atau sama dengan. Ingat aturan emas: jika kedua ruas dikali atau dibagi bilangan negatif, tanda pertidaksamaan wajib dibalik.',
      },
    ],
  },

  pai: {
    subjectId: 'pai',
    curriculumTag: 'Kurikulum Merdeka · PAI & Budi Pekerti Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–5 Buku Resmi PAI dan Budi Pekerti SMP/MTs Kelas VIII Kemendikbudristek: Bab 1 Pelestarian Alam & Tajwid Hukum Ra serta Lam Jalalah, Bab 2 Iman kepada Kitab-Kitab Allah & 100 Suhuf, Bab 3 Akhlak Mulia (Jujur, Amanah, Tasamuh), serta Bab 4 Fikih Salat Gerhana, Salat Istiska, dan Salat Jenazah.',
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
        title: 'PAI Kelas 8 Bab 2: Meyakini Kitab-Kitab Allah dan Menjadi Generasi Toleran',
        publisher: 'Portal Edukasi',
        url: 'https://portaledukasi.org/2023/06/27/pai-kelas-8-bab-2-kurikulum-merdeka/',
      },
      {
        title: 'PAI Kelas 8 Bab 4: Salat Gerhana, Salat Istiska, dan Salat Jenazah',
        publisher: 'Portal Edukasi',
        url: 'https://portaledukasi.org/2023/08/09/pai-kelas-8-bab-4-kurikulum-merdeka/',
      },
    ],
    sections: [
      {
        id: 'pai-1',
        chapterTitle: 'Bab 1: Pelestarian Alam & Tajwid (Hukum Ra & Lam Jalalah)',
        summaryPoints: [
          'Q.S. ar-Rum (30): 41 menegaskan telah tampak kerusakan di darat dan di laut akibat ulah tangan manusia sendiri, sebagai peringatan agar manusia kembali ke jalan yang benar.',
          'Q.S. Ibrahim (14): 32 menjelaskan Allah menurunkan hujan untuk menumbuhkan buah-buahan serta menundukkan bahtera (kapal) yang berlayar di lautan bagi kemaslahatan manusia.',
          'Q.S. az-Zukhruf (43): 13 memuat doa ketika menaiki kendaraan: "Subhanalladzi sakhkhara lana hadza wa ma kunna lahu muqrinin."',
          'Hadis Riwayat Bukhari: setiap muslim yang menanam pohon atau tanaman lalu buahnya dimakan manusia, burung, atau binatang lain, bernilai sedekah bagi penanamnya.',
        ],
        formulasOrRules: [
          'Hukum Bacaan Ra (ر): dibaca Tafkhim (tebal) jika berharakat fathah/dhammah atau sukun didahului fathah/dhammah; dibaca Tarqiq (tipis) jika berharakat kasrah atau dibaca waqaf didahului ya sukun (contoh: خَبِيْرٌ).',
          'Hukum Lam Jalalah (ل pada lafaz اللّٰه):\n| Hukum Bacaan | Syarat Harakat Sebelum Lafaz اللّٰه | Contoh |\n| --- | --- | --- |\n| Tarqiq (Tipis) | Didahului harakat kasrah | بِسْمِ اللّٰهِ, فِي دِينِ اللّٰهِ |\n| Tafkhim (Tebal) | Didahului harakat fathah atau dhammah | قُلْ هُوَ اللّٰهُ أَحَدٌ, عَبْدُ اللّٰهِ |',
        ],
        keyExamples: [
          'Lafaz بِسْمِ اللّٰهِ (Mim berharakat kasrah sebelum Allah) → Lam Jalalah Tarqiq (tipis).',
        ],
        thinkingPattern:
          'Pada soal Lam Jalalah, cukup lihat harakat huruf tepat sebelum kata "Allah": bunyi "i" (kasrah) = Tipis (Tarqiq); bunyi "a/u" (fathah/dhammah) = Tebal (Tafkhim).',
        speechText:
          'Bab satu PAI membahas Pelestarian Alam dan Tajwid. Surah ar-Rum ayat empat puluh satu menegaskan kerusakan di darat dan laut terjadi karena ulah tangan manusia. Surah Ibrahim ayat tiga puluh dua membahas hujan dan kapal di lautan, sedangkan Surah az-Zukhruf ayat tiga belas memuat doa naik kendaraan. Untuk Lam Jalalah, dibaca tipis jika didahului kasrah seperti bismillah dan dibaca tebal jika didahului fathah atau dhammah.',
      },
      {
        id: 'pai-2',
        chapterTitle: 'Bab 2 & 3: Iman kepada Kitab-Kitab Allah & Akhlak Mulia',
        summaryPoints: [
          'Iman kepada Kitab-Kitab Allah merupakan Rukun Iman ke-3. Umat Islam wajib meyakini keberadaan kitab suci terdahulu sebelum mengalami perubahan, tetapi syariat yang wajib diamalkan hanya Al-Qur\'an karena dijaga kemurniannya oleh Allah dalam Q.S. al-Hijr: 9.',
          'Daftar 4 Kitab Suci Utama:\n| Nama Kitab | Nabi Penerima | Bahasa (Buku PAI Kemendikbud) |\n| --- | --- | --- |\n| Taurat | Nabi Musa a.s. | Bahasa Ibrani |\n| Zabur | Nabi Daud a.s. | Bahasa Qibti |\n| Injil | Nabi Isa a.s. | Bahasa Suryani |\n| Al-Qur\'an | Nabi Muhammad saw. | Bahasa Arab |',
          'Total 100 Suhuf (lembaran wahyu terpisah): Nabi Syits (50 suhuf), Nabi Idris (30 suhuf), Nabi Ibrahim (10 suhuf), dan Nabi Musa (10 suhuf).',
          'Akhlak Mulia: Tasamuh (toleransi, bekerja sama sosial tanpa mencampuradukkan akidah dan ibadah), Amanah (terpercaya kepada Allah, sesama manusia, dan diri sendiri seperti menjaga kesehatan dan belajar), serta Jujur / As-Sidqu (dalilnya Q.S. at-Taubah: 119; lawan jujur adalah Kidzib / dusta).',
        ],
        formulasOrRules: [
          'Hafalkan pembagian 100 Suhuf: 50 (Syits) + 30 (Idris) + 10 (Ibrahim) + 10 (Musa).',
          'Dalil Al-Qur\'an perintah bertakwa dan bersama orang-orang jujur (shadiqin): Q.S. at-Taubah ayat 119.',
        ],
        keyExamples: [
          'Tidak menyontek saat ujian meski pengawas keluar sebentar → jujur dalam perbuatan nyata.',
        ],
        thinkingPattern:
          'Hafalkan pasangan kitab–nabi–bahasa serta pembagian suhuf 50-30-10-10. Perhatikan pula perbedaan ayat: jaminan keaslian Al-Qur\'an = Q.S. al-Hijr: 9; perintah bersama orang jujur = Q.S. at-Taubah: 119.',
        speechText:
          'Bab dua dan tiga membahas Iman kepada Kitab Allah dan Akhlak Mulia. Iman kepada kitab adalah rukun iman ketiga. Taurat untuk Nabi Musa berbahasa Ibrani, Zabur untuk Nabi Daud berbahasa Qibti, Injil untuk Nabi Isa berbahasa Suryani, dan Al-Qur\'an untuk Nabi Muhammad dijamin kemurniannya dalam Surah al-Hijr ayat sembilan. Seratus suhuf terbagi lima puluh untuk Syits, tiga puluh untuk Idris, sepuluh untuk Ibrahim, dan sepuluh untuk Musa. Dalil jujur adalah Surah at-Taubah ayat seratus sembilan belas.',
      },
      {
        id: 'pai-3',
        chapterTitle: 'Bab 4: Fikih Salat Gerhana, Salat Istiska, & Salat Jenazah',
        summaryPoints: [
          'Perbandingan Tiga Salat Penting:\n| Jenis Salat | Hukum | Ketentuan Utama Pelaksanaan |\n| --- | --- | --- |\n| Salat Gerhana (Kusuf = Matahari, Khusuf = Bulan) | Sunah Muakkad | 2 rakaat, 4 kali rukuk, 4 kali sujud, ditutup 2 khotbah setelah salam (bacaan Khusuf = jahr/nyaring) |\n| Salat Istiska (Memohon Hujan) | Sunah Muakkad | Berjamaah di tanah lapang, didahului puasa 4 hari (3 hari sebelum + hari H) & istigfar; khatib membalikkan sorban/selendang |\n| Salat Jenazah | Fardu Kifayah | Berdiri 4 kali takbir TANPA rukuk dan TANPA sujud |\n',
          'Posisi Imam Salat Jenazah: sejajar bagian kepala apabila jenazah laki-laki, dan sejajar bagian perut atau pinggang apabila jenazah perempuan.',
        ],
        formulasOrRules: [
          'Urutan 4 Takbir Salat Jenazah: (1) Surah Al-Fatihah, (2) Salawat Nabi Muhammad saw., (3) Doa khusus jenazah ("Allahummagfirlahu warhamhu wa \'afihi wa\'fu \'anhu" untuk laki-laki), (4) Doa penutup ("Allahumma la tahrimna ajrahu...") lalu Salam.',
        ],
        keyExamples: [
          'Doa "Allahummagfirlahu warhamhu..." dibaca tepat setelah takbir ketiga salat jenazah.',
        ],
        thinkingPattern:
          'Bedakan dari ciri gerakan dan urutannya: Gerhana = 4 rukuk 4 sujud + 2 khotbah setelah salam; Istiska = puasa 4 hari + balik sorban; Jenazah = 4 takbir tanpa rukuk/sujud.',
        speechText:
          'Bab empat membahas Salat Gerhana, Salat Istiska, dan Salat Jenazah. Salat gerhana matahari disebut kusuf dan gerhana bulan disebut khusuf, dikerjakan dua rakaat dengan empat rukuk dan empat sujud lalu dua khotbah setelah salam. Salat istiska memohon hujan dilakukan di tanah lapang setelah berpuasa empat hari dan memperbanyak istigfar, serta khatib membalikkan selendang saat berdoa. Salat jenazah hukumnya fardu kifayah, dikerjakan empat takbir tanpa rukuk dan sujud.',
      },
    ],
  },

  pjok: {
    subjectId: 'pjok',
    curriculumTag: 'Kurikulum Merdeka · PJOK Kelas VIII Semester Ganjil',
    overview:
      'Menguasai empat unit utama Semester Ganjil sesuai Buku Siswa PJOK SMP/MTs Kelas VIII Kemendikbudristek: Bab 1 Permainan Invasi (Bola Basket FIBA), Bab 2 Permainan Net (Bola Voli FIVB), Bab 3 Atletik (Lompat Jauh PASI), dan Bab 4 Bela Diri (Pencak Silat IPSI/PERSILAT).',
    sources: [
      {
        title: 'Buku Panduan Guru & Siswa PJOK SMP/MTs Kelas VIII Kurikulum Merdeka',
        publisher: 'Kemendikdasmen · Sistem Informasi Perbukuan Indonesia (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Materi PJOK Kelas 8 Semester 1 Kurikulum Merdeka Lengkap (Basket, Voli, Lompat Jauh, Pencak Silat)',
        publisher: 'Kumparan · Pojok Informasi',
        url: 'https://kumparan.com/pojok-informasi/materi-pjok-kelas-8-semester-1-kurikulum-merdeka-untuk-dipelajari-siswa-28bhb0Xaffe',
      },
    ],
    sections: [
      {
        id: 'pjok-1',
        chapterTitle: 'Bab 1: Permainan Invasi (Bola Basket)',
        summaryPoints: [
          'Bola basket (bersama sepak bola) tergolong permainan invasi (invasion games), yakni permainan beregu yang bertujuan memasuki wilayah pertahanan lawan untuk mencetak poin sekaligus menjaga pertahanan sendiri.',
          'Standar resmi FIBA: 5 pemain inti per regu di lapangan; tembakan masuk dari luar garis busur berjarak 6,75 meter bernilai 3 poin.',
          'Teknik Operan & Menggiring: Chest Pass (operan tolakan dua tangan di depan dada untuk jarak pendek yang cepat dan akurat), Bounce Pass (operan pantul ke lantai sejauh dua pertiga jarak untuk melewati penjagaan lawan bertubuh tinggi), Dribbling (mendorong bola ke lantai dengan ujung jari lentur dan pandangan ke depan), serta Intercepting (memotong jalur operan atau menghalangi pergerakan lawan).',
        ],
        formulasOrRules: [
          'Angka penting Bola Basket FIBA: 5 pemain inti per regu; garis tembakan 3 angka = 6,75 meter.',
        ],
        keyExamples: [
          'Dihadang pemain lawan bertubuh jangkung → gunakan operan pantul (Bounce Pass).',
        ],
        thinkingPattern:
          'Pilih teknik operan sesuai situasi di lapangan: cepat mendatar jarak pendek = Chest Pass; melewati lawan tinggi = Bounce Pass; memotong operan lawan = Intercepting.',
        speechText:
          'Bab satu PJOK membahas Bola Basket sebagai permainan invasi. Standar FIBA menurunkan lima pemain inti per regu dan tembakan dari luar garis enam koma tujuh lima meter bernilai tiga poin. Gunakan chest pass untuk operan cepat setinggi dada, bounce pass dengan pantulan lantai untuk melewati lawan tinggi, dribbling memakai ujung jari dengan pandangan ke depan, serta intercepting untuk memotong jalur operan lawan.',
      },
      {
        id: 'pjok-2',
        chapterTitle: 'Bab 2: Permainan Net (Bola Voli)',
        summaryPoints: [
          'Bola voli, bulu tangkis, dan tenis meja termasuk permainan net (net games) karena dibatasi jaring di tengah lapangan tanpa kontak fisik langsung antar pemain.',
          'Standar tinggi net resmi FIVB: kategori Putra = 2,43 meter dan kategori Putri = 2,24 meter.',
          'Teknik Dasar & Peran Pemain: Passing Bawah (perkenaan tepat di lengan bagian bawah di atas pergelangan tangan dengan kedua lutut ditekuk untuk menahan smash), Passing Atas (jari terbuka membentuk mangkuk di depan atas dahi), Servis Atas (pukulan pembuka dari belakang garis akhir dengan telapak tangan terbuka di atas kepala), dan Tosser / Set-Upper (pengumpan utama pengatur serangan).',
        ],
        formulasOrRules: [
          'Tinggi Net Resmi FIVB:\n| Kategori | Tinggi Net Resmi |\n| --- | --- |\n| Putra | 2,43 meter |\n| Putri | 2,24 meter |',
        ],
        keyExamples: [
          'Menerima smash keras lawan di bagian bawah → gunakan Passing Bawah dengan perkenaan pada lengan bawah.',
        ],
        thinkingPattern:
          'Ingat pasangan posisi dan teknik voli: pengatur umpan = Tosser; menahan bola rendah/keras = Passing Bawah di lengan bawah; mengumpan tinggi = Passing Atas jari membentuk mangkuk di depan dahi.',
        speechText:
          'Bab dua membahas Bola Voli sebagai permainan net. Tinggi net resmi FIVB untuk putra adalah dua koma empat tiga meter dan putri dua koma dua empat meter. Tosser bertugas memberi umpan tinggi kepada smasher. Passing bawah mengenai lengan bawah di atas pergelangan tangan, sedangkan passing atas menggunakan jari terbuka membentuk mangkuk di depan dahi.',
      },
      {
        id: 'pjok-3',
        chapterTitle: 'Bab 3: Aktivitas Atletik (Lompat Jauh)',
        summaryPoints: [
          'Atletik dijuluki "Mother of Sports" karena meliputi gerak dasar alami manusia: jalan, lari, lompat, dan lempar. Induk organisasi atletik di Indonesia adalah PASI (Persatuan Atletik Seluruh Indonesia).',
          'Empat tahapan berurutan Lompat Jauh: (1) Awalan (lari cepat terkontrol), (2) Tolakan / Take-off (menumpu menggunakan 1 kaki terkuat tepat di papan tumpuan tanpa melewati batas garis papan), (3) Melayang di udara, dan (4) Mendarat (kedua kaki mengeper lalu jatuhkan badan dan lengan ke depan).',
          'Gaya Melayang: Gaya Jongkok / Tuck Style (menekuk kedua lutut rapat ke depan dada seperti berjongkok) dan Gaya Menggantung / Hang Style (badan melenting ke belakang dengan kedua lengan terangkat ke atas).',
        ],
        formulasOrRules: [
          'Aturan Pengukuran Lompat Jauh: jarak diukur dari tepi depan papan tolakan hingga bekas jatuhan anggota tubuh PALING DEKAT dengan papan tolakan (sehingga badan wajib dijatuhkan ke depan saat mendarat, bukan terduduk ke belakang).',
        ],
        keyExamples: [
          'Pelompat menjatuhkan badan ke depan saat mendarat agar bagian tubuh di belakang tumit tidak mengurangi hasil pengukuran.',
        ],
        thinkingPattern:
          'Hafalkan 4 urutan gerak (Awalan → Tolakan 1 kaki → Melayang → Mendarat ke depan) serta pembeda gaya: lutut ke dada = Jongkok; badan melenting lengan ke atas = Menggantung.',
        speechText:
          'Bab tiga membahas Atletik nomor Lompat Jauh. Induk atletik Indonesia adalah PASI. Empat tahap lompat jauh adalah awalan, tolakan satu kaki terkuat tanpa melewati batas papan, melayang dengan gaya jongkok atau gaya menggantung, serta mendarat condong ke depan karena jarak diukur dari bekas tubuh paling dekat dengan papan tolakan.',
      },
      {
        id: 'pjok-4',
        chapterTitle: 'Bab 4: Seni Bela Diri (Pencak Silat)',
        summaryPoints: [
          'Pencak Silat adalah bela diri tradisional rumpun Melayu Nusantara. Induk organisasi nasional adalah IPSI dan induk internasional adalah PERSILAT. Empat aspek pembinaannya meliputi aspek mental spiritual, seni budaya, bela diri, dan olahraga.',
          'Kuda-kuda & Pola Langkah: Kuda-kuda adalah posisi menapak kaki untuk memperkukuh tumpuan tubuh (Kuda-kuda tengah: kedua kaki dibuka lebar sejajar, lutut ditekuk, titik berat seimbang di tengah). Pola langkah mengatur perubahan injakan kaki membentuk lintasan lurus, zig-zag, U, S, segitiga, atau segi empat.',
          'Teknik Serangan & Pembelaan:\n| Nama Teknik | Arah Gerakan / Perkenaan |\n| --- | --- |\n| Pukulan Bandul (Sengkol) | Ayunan kepalan dari bawah ke atas mengarah ke ulu hati atau dagu |\n| Tangkisan | Pembelaan dengan kontak langsung menahan serangan lawan |\n| Tangkisan Atas | Mengayunkan lengan dari bawah ke atas melindungi kepala |\n| Tangkisan Dalam vs Luar | Dalam: dari luar ke dalam badan · Luar: dari dalam ke luar badan |\n| Tendangan Sabit | Lintasan melengkung dari samping memakai punggung kaki |\n| Tendangan T | Posisi tubuh menyamping membentuk huruf T memakai telapak kaki luar/tumit |',
        ],
        formulasOrRules: [
          'Perbedaan Tangkisan vs Elakan: Tangkisan menahan serangan dengan kontak langsung; Elakan memindahkan sasaran tanpa menyentuh serangan lawan.',
        ],
        keyExamples: [
          'Melindungi kepala dari serangan atas → Tangkisan Atas.',
        ],
        thinkingPattern:
          'Identifikasi teknik pencak silat dari arah dan bagian perkenaannya: pukulan bawah ke atas = Bandul; tendangan melengkung punggung kaki = Sabit; badan menyamping lurus = Tendangan T; tangkisan dari luar ke dalam = Tangkisan Dalam.',
        speechText:
          'Bab empat membahas Pencak Silat dengan induk nasional IPSI dan internasional PERSILAT. Empat aspek pencak silat meliputi mental spiritual, seni budaya, bela diri, dan olahraga. Pukulan bandul mengayun dari bawah ke atas ke arah ulu hati atau dagu. Tangkisan dilakukan dengan kontak langsung: tangkisan dalam bergerak dari luar ke dalam badan, sedangkan tangkisan luar dari dalam ke luar. Tendangan sabit melengkung memakai punggung kaki, dan tendangan T membentuk huruf T dengan tubuh menyamping.',
      },
    ],
  },

  pkn: {
    subjectId: 'pkn',
    curriculumTag: 'Kurikulum Merdeka · Pendidikan Pancasila Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–3 Buku Siswa Pendidikan Pancasila SMP/MTs Kelas VIII Kemendikbudristek: Bab 1 Kedudukan dan Fungsi Pancasila, Bab 2 Bentuk dan Kedaulatan Negara / Konstitusi & UUD NRI Tahun 1945, serta Bab 3 Tata Urutan Peraturan Perundang-Undangan Nasional (UU No. 12 Tahun 2011) dan Lembaga Pengujinya (MK & MA).',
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
          'Pancasila sebagai Dasar Negara: tercantum secara resmi dalam Pembukaan UUD NRI Tahun 1945 alinea ke-4 dan berkedudukan sebagai sumber dari segala sumber hukum negara sehingga seluruh peraturan tidak boleh bertentangan dengannya.',
          'Pancasila sebagai Pandangan Hidup Bangsa (Way of Life): berfungsi sebagai penuntun sikap dan perilaku sehari-hari masyarakat Indonesia, seperti toleransi antarumat, gotong royong piket kelas, serta menolak perundungan.',
          'Pancasila sebagai Ideologi Terbuka: nilai-nilai dasarnya bersifat tetap dan tidak berubah, tetapi penjabarannya bersifat dinamis serta adaptif mengikuti perkembangan zaman dan kemajuan ilmu pengetahuan.',
        ],
        formulasOrRules: [
          'Hubungan Pancasila dan UUD NRI Tahun 1945: Pancasila adalah sumber nilai dan cita hukum tertinggi, sedangkan UUD NRI Tahun 1945 merupakan penjabaran konstitusional tertulisnya.',
        ],
        keyExamples: [
          'Rapat OSIS memberi kesempatan semua anggota berpendapat secara santun dan memutus lewat musyawarah mufakat → pengamalan ideologi Pancasila dalam berorganisasi demokratis.',
        ],
        thinkingPattern:
          'Bedakan fungsi Pancasila sesuai konteks soal: terkait sumber hukum/peraturan negara = Dasar Negara; terkait sikap pergaulan harian = Pandangan Hidup; terkait adaptasi perkembangan zaman = Ideologi Terbuka.',
        speechText:
          'Bab satu Pendidikan Pancasila membahas Kedudukan dan Fungsi Pancasila. Sebagai dasar negara, Pancasila tercantum dalam Pembukaan UUD 1945 alinea keempat dan menjadi sumber dari segala sumber hukum. Sebagai pandangan hidup, Pancasila menuntun sikap sehari-hari seperti toleransi dan gotong royong. Sebagai ideologi terbuka, nilai dasarnya tetap namun penjabarannya adaptif mengikuti perkembangan zaman.',
      },
      {
        id: 'pkn-2',
        chapterTitle: 'Bab 2: Konstitusi & UUD NRI Tahun 1945',
        summaryPoints: [
          'Konstitusi adalah hukum dasar (baik tertulis maupun tidak tertulis) yang menjadi pedoman penyelenggaraan negara, pembatas kekuasaan pemerintah, serta penjamin hak asasi warga negara.',
          'Perumusan Naskah UUD: dibahas pada Sidang Kedua BPUPKI tanggal 10–17 Juli 1945 (ketua BPUPKI Dr. K.R.T. Radjiman Wedyodiningrat) oleh Panitia Kecil Perancang UUD yang diketuai Prof. Dr. Mr. Soepomo.',
          'Pengesahan UUD 1945: resmi ditetapkan oleh PPKI pada tanggal 18 Agustus 1945, sekaligus memilih Ir. Soekarno sebagai Presiden dan Drs. Mohammad Hatta sebagai Wakil Presiden RI pertama.',
          'Sifat UUD NRI Tahun 1945: singkat dan supel (luwes, hanya memuat aturan pokok dan dapat disesuaikan perkembangan zaman melalui mekanisme amandemen oleh MPR sesuai Pasal 37).',
        ],
        formulasOrRules: [
          'Pasal penting UUD NRI Tahun 1945:\n| Pasal | Pokok Pengaturan |\n| --- | --- |\n| Pasal 1 ayat (3) | Negara Indonesia adalah negara hukum |\n| Pasal 31 | Hak warga negara mendapat pendidikan & kewajiban pembiayaan pendidikan dasar |\n| Pasal 34 | Fakir miskin dan anak-anak terlantar dipelihara oleh negara |\n| Pasal 35 & Pasal 36 | Pasal 35 = Bendera Negara Merah Putih · Pasal 36 = Bahasa Negara Bahasa Indonesia |',
        ],
        keyExamples: [
          'Program bantuan pendidikan bagi siswa kurang mampu mencerminkan amanat Pasal 31 dan Pasal 34 UUD NRI Tahun 1945.',
        ],
        thinkingPattern:
          'Bedakan tugas BPUPKI dan PPKI: BPUPKI merancang UUD (panitia kecil Soepomo pada Sidang II); PPKI mengesahkan UUD pada 18 Agustus 1945 sekaligus memilih Soekarno-Hatta.',
        speechText:
          'Bab dua membahas Konstitusi dan UUD 1945. Rancangan UUD disusun pada Sidang Kedua BPUPKI yang diketuai Radjiman Wedyodiningrat melalui panitia kecil pimpinan Profesor Soepomo. UUD 1945 disahkan PPKI pada delapan belas Agustus seribu sembilan ratus empat puluh lima sekaligus memilih Soekarno dan Hatta. UUD bersifat singkat dan supel sebagai hukum dasar tertulis tertinggi.',
      },
      {
        id: 'pkn-3',
        chapterTitle: 'Bab 3: Tata Urutan Peraturan Perundang-Undangan (UU No. 12 Tahun 2011)',
        summaryPoints: [
          'Asas "Lex superior derogat legi inferiori": peraturan perundang-undangan yang lebih rendah tidak boleh bertentangan dengan peraturan yang lebih tinggi di atasnya.',
          'Hierarki Peraturan menurut Pasal 7 Ayat (1) UU Nomor 12 Tahun 2011:\n| Urutan | Jenis Peraturan Perundang-Undangan | Keterangan / Penguji Jika Bermasalah |\n| --- | --- | --- |\n| 1 | UUD NRI Tahun 1945 | Hukum dasar tertulis tertinggi |\n| 2 | Ketetapan MPR (Tap MPR) | Ketetapan Majelis Permusyawaratan Rakyat |\n| 3 | Undang-Undang (UU) / Perppu | Perppu ditetapkan Presiden saat kegentingan memaksa · Diuji oleh MK |\n| 4 | Peraturan Pemerintah (PP) | Ditetapkan Presiden untuk menjalankan UU · Diuji oleh MA |\n| 5 | Peraturan Presiden (Perpres) | Diuji oleh Mahkamah Agung (MA) |\n| 6 | Peraturan Daerah (Perda) Provinsi | Dibentuk DPRD Provinsi & Gubernur · Diuji oleh MA |\n| 7 | Peraturan Daerah (Perda) Kab./Kota | Dibentuk DPRD Kab./Kota & Bupati/Wali Kota · Diuji oleh MA |',
          'Asas pembentukan peraturan yang baik meliputi Asas Kejelasan Rumusan (bahasa hukum jelas dan tidak multitafsir), Asas Keterbukaan (proses pembentukan transparan bagi masyarakat), serta tahapan Sosialisasi agar warga mengetahui dan mematuhinya secara sadar.',
        ],
        formulasOrRules: [
          'Kewenangan Uji Materiil (Judicial Review): Mahkamah Konstitusi (MK) menguji UU terhadap UUD NRI Tahun 1945; Mahkamah Agung (MA) menguji peraturan di bawah UU (PP, Perpres, Perda) terhadap UU.',
        ],
        keyExamples: [
          'Perda Kabupaten Sidoarjo dibentuk oleh DPRD Kabupaten Sidoarjo dengan persetujuan bersama Bupati Sidoarjo.',
        ],
        thinkingPattern:
          'Hafalkan 7 tingkat hierarki UU No. 12/2011 secara urut dan bedakan lembaga pengujinya: UU terhadap UUD = Mahkamah Konstitusi (MK); PP/Perpres/Perda terhadap UU = Mahkamah Agung (MA).',
        speechText:
          'Bab tiga membahas Tata Urutan Peraturan Perundang-undangan menurut Undang-Undang Nomor dua belas Tahun dua ribu sebelas. Urutannya dari tertinggi adalah UUD 1945, Ketetapan MPR, Undang-Undang atau Perppu, Peraturan Pemerintah, Peraturan Presiden, Perda Provinsi, dan Perda Kabupaten atau Kota. Mahkamah Konstitusi menguji Undang-Undang terhadap UUD, sedangkan Mahkamah Agung menguji peraturan di bawah Undang-Undang terhadap Undang-Undang.',
      },
    ],
  },
};
