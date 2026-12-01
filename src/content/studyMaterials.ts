import type { SubjectStudyMaterial } from '../types';

export const STUDY_MATERIALS: Record<string, SubjectStudyMaterial> = {
  'bahasa-indonesia': {
    subjectId: 'bahasa-indonesia',
    curriculumTag: 'Kurikulum Merdeka · Bahasa Indonesia Kelas VIII Semester Ganjil',
    overview:
      'Menguasai tiga bab utama semester ganjil sesuai Buku Siswa Kemendikbudristek: Bab 1 Menulis Teks Laporan Hasil Observasi (LHO), Bab 2 Membuat Iklan, Slogan, dan Poster, serta Bab 3 Menulis Artikel Ilmiah Populer beserta kaidah EYD V, paragraf deduktif-induktif, fakta-opini, kalimat perbandingan, analogi, dan teknik pengumpulan data.',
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
          'Teks LHO melaporkan informasi tentang suatu objek (hewan, tumbuhan, tempat, kendaraan, atau fenomena alam) secara apa adanya berdasarkan hasil pengamatan langsung di lapangan.',
          'Sifat wajib teks LHO: Objektif (tidak memihak), Faktual (sesuai kenyataan empiris dan dapat dibuktikan kebenarannya), Sistematis, dan bebas dari unsur opini atau prasangka pribadi penulis.',
          'Struktur baku Teks LHO:\n| Bagian Struktur | Fungsi Utama | Penanda Kebahasaan |\n| --- | --- | --- |\n| 1. Pernyataan Umum (Definisi) | Memperkenalkan objek secara umum | Kopula: adalah, merupakan, ialah |\n| 2. Deskripsi Bagian | Merinci ciri fisik, ukuran, dan bagian objek | Kata sifat, angka ukuran, rincian |\n| 3. Deskripsi Manfaat | Menjelaskan kegunaan objek (bersifat opsional) | Kata fungsi, guna, manfaat |',
          'Jenis data observasi: Data Kuantitatif (berupa angka atau ukuran terukur, misal tinggi 2,4 meter, suhu 32°C) dan Data Kualitatif (berupa mutu, sifat, warna, atau bentuk, misal berdaun hijau tua).',
        ],
        formulasOrRules: [
          'Paragraf Deskripsi melukiskan ciri fisik objek secara rinci sehingga pembaca seolah melihat langsung; Paragraf Eksposisi memaparkan data, fakta, atau proses secara informatif.',
          'Letak gagasan utama: Paragraf Deduktif memiliki kalimat utama di awal paragraf, sedangkan Paragraf Induktif memiliki kalimat utama berupa simpulan di akhir paragraf.',
          'Kaidah EYD V: kata bahasa asing (online) dan bahasa daerah (gedhang) yang belum diserap baku dalam KBBI dicetak miring; tanda koma (,) wajib sebelum konjungsi pertentangan "tetapi" dan "melainkan"; tanda titik dua (:) digunakan pada akhir pernyataan lengkap yang diikuti perincian.',
        ],
        keyExamples: [
          'Kalimat fakta LHO: "Sepeda motor memiliki dua roda berdiameter 17 inci dengan kapasitas mesin 110 cc." (Objektif & Terukur).',
          'Bukan fakta LHO: "Pohon mangga kakek di Sidoarjo pasti paling istimewa dibandingkan pohon lain." (Opini subjektif).',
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
          'Iklan adalah teks persuasi yang memadukan unsur kata, gambar, gerak, dan/atau suara untuk membujuk khalayak agar membeli produk, menggunakan jasa, atau mengikuti imbauan sosial.',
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
      'Mastering Grade 8 essential English texts, grammar, and tenses aligned with Kurikulum Merdeka & Sidoarjo teaching modules: Short Messages, Asking & Giving Opinion, Shopping Lists (Countable/Uncountable Nouns & Quantifiers), Procedure Text (including Sidoarjo local wisdom Udeng Pacul Gowang), Greeting Cards, and Simple Past Tense / Recount & Narrative Texts.',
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
        chapterTitle: 'Unit 1: Short Messages & Simple Past Tense (Recount Text)',
        summaryPoints: [
          'A Short Message is a brief written note or digital message sent when we cannot meet someone in person. Structure: Receiver ("To / Dear..."), Body (purpose: remind, inform, invite, postpone, apologize), and Sender (closing signature at the end).',
          'Simple Past Tense expresses activities, events, or situations that happened and finished in the past. Time markers: yesterday, last night, two days ago, in 2023.',
          'Asking & Giving Opinion:\n| Function | Common Expressions |\n| --- | --- |\n| Asking Opinion | "What do you think about...?", "How do you feel about...?" |\n| Giving Opinion | "In my opinion...", "I think (that)..." |\n| Agreeing | "I agree with you because...", "That is a great idea." |\n| Hesitating / Doubting | "I\'m not sure about that..." |\n| Polite Disagreeing | "I don\'t think that idea works." |',
        ],
        formulasOrRules: [
          'Simple Past Tense Formulas:\n| Sentence Type | Formula / Structure | Example |\n| --- | --- | --- |\n| Verbal (+) | Subject + Verb 2 (V2) + Object | "We visited Mpu Tantular Museum yesterday." |\n| Verbal (-) | Subject + did + not + Verb 1 (V1) | "We did not (didn\'t) visit the museum." |\n| Verbal (?) | Did + Subject + Verb 1 (V1) + ? | "Did you visit the museum yesterday?" |\n| Nominal (+) | Subject + was/were + Adjective/Noun | "I was happy when I won the race." |',
          'Regular Verbs add -ed/-d (visit → visited, clean → cleaned), while Irregular Verbs change completely (go → went, buy → bought, see → saw, win → won).',
        ],
        keyExamples: [
          '"Yesterday morning, Galang and his friends participated in the Independence Day parade in Sidoarjo." (Simple Past Tense verbal sentence with V2 "participated").',
          '"Hi Dika, don\'t forget to bring our group poster tomorrow!" → Purpose: To remind Dika.',
        ],
        thinkingPattern:
          'When spotting a past event question, check for past time markers (yesterday, last night) and ensure Verb 2 (V2) is used in positive sentences, while "did" is used for negative and interrogative forms.',
        speechText:
          'Unit one covers Short Messages, Asking and Giving Opinion, and Simple Past Tense. Simple Past Tense uses Verb 2 for positive sentences and did or didn’t plus Verb 1 for negative and interrogative sentences with past time markers like yesterday or last night.',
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
      'Menguasai Bab 1–4 Buku Resmi Informatika SMP/MTs Kelas VIII Kemendikbudristek & modul ajar Sidoarjo: Berpikir Komputasional (4 pilar, fungsi berantai, himpunan, konversi bilangan biner-oktal-heksadesimal, Stack & Queue), Teknologi Informasi & Komunikasi (Snipping Tool, Spreadsheet: SUM, AVERAGE, IF, COUNT, absolut $A$1 vs relatif), Sistem Komputer (Hardware/Software, CPU: ALU, CU, Register), serta Jaringan Komputer & Keamanan Digital.',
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
        chapterTitle: 'Bab 3 & 4: Perkakas TIK, Spreadsheet, Sistem Komputer & Jaringan',
        summaryPoints: [
          'Perkakas TIK & Spreadsheet:\n| Fungsi Spreadsheet | Sintaks Rumus / Perintah | Kegunaan Utama |\n| --- | --- | --- |\n| SUM | =SUM(A1:A10) | Menjumlahkan rentang sel angka |\n| AVERAGE | =AVERAGE(B1:B10) | Menghitung rata-rata nilai |\n| COUNT | =COUNT(C1:C10) | Menghitung jumlah sel berisi angka |\n| IF | =IF(D1>75,"Lulus","Remedial") | Menguji kondisi logika bersyarat |\n| Referensi Sel | $A$1 vs A1 | $A$1 adalah sel absolut (tetap saat disalin), A1 relatif |',
          'Komponen Sistem Komputer: Perangkat masukan / input (scanner, mikrofon, webcam, keyboard, mouse); Sistem Operasi (Windows, Linux, Android) mengelola seluruh sumber daya perangkat keras dan perangkat lunak.',
          'Arsitektur CPU (Central Processing Unit): ALU (Arithmetic Logic Unit: hitung & logika), Control Unit (CU: siklus Fetch-Decode-Execute), dan Register (memori internal tercepat).',
          'Jaringan Komputer: LAN (Local Area Network), Internet (TCP/IP), Router (pengarah rute), dan Access Point (pemancar Wi-Fi).',
        ],
        formulasOrRules: [
          'Siklus eksekusi CPU: Fetch (ambil instruksi) → Decode (terjemahkan oleh CU) → Execute (jalankan oleh ALU).',
        ],
        keyExamples: [
          '=IF(E2>=80,"Sangat Baik","Cukup") → jika nilai sel E2 minimal 80 bernilai Sangat Baik, selain itu Cukup.',
        ],
        thinkingPattern:
          'Ingat rumus dasar spreadsheet: SUM untuk jumlah, AVERAGE untuk rata-rata, IF untuk kondisi logika. Tanda dolar ($) menandakan sel absolut yang tidak berubah saat rumus disalin.',
        speechText:
          'Bab tiga dan empat membahas Perkakas TIK, Spreadsheet, Sistem Komputer, dan Jaringan. Rumus SUM menjumlahkan data, AVERAGE mencari rata-rata, dan IF menguji kondisi logika. Di dalam CPU, ALU menghitung dan memproses logika, Control Unit mengendalikan siklus eksekusi, dan Register adalah memori tercepat. LAN mencakup jaringan lokal, Router mengatur rute data, dan Access Point memancarkan Wi-Fi.',
      },
    ],
  },

  ipa: {
    subjectId: 'ipa',
    curriculumTag: 'Kurikulum Merdeka · IPA Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–3 Buku Resmi IPA SMP/MTs Kelas VIII Kemendikbudristek: Bab 1 Pengenalan Sel & Mikroskop, Bab 2 Struktur dan Fungsi Tubuh Makhluk Hidup (Uji Bahan Makanan: Lugol/Iodin, Benedict, Biuret, Kertas Buram; 4 Ruang Jantung & Peredaran Darah; Sistem Pernapasan & 3 Tahap Pembentukan Urine), serta Bab 3 Usaha, Energi (Ek = ½mv², Kekekalan Energi Mekanik), Daya, dan Pesawat Sederhana (Tuas T-B-K, Katrol, Bidang Miring).',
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
          'Bagian Mikroskop: Lensa Okuler (dekat mata), Lensa Objektif (dekat preparat), Makrometer (pemutar kasar mencari fokus awal), Mikrometer (pemutar halus mempertajam fokus), dan Diafragma (mengatur intensitas cahaya).',
          'Organel penting: Mitokondria (respirasi seluler penghasil ATP), Ribosom (sintesis protein), Nukleus (inti sel pengendali aktivitas).',
          'Perbedaan Sel Tumbuhan vs Sel Hewan:\n| Bagian Sel | Sel Tumbuhan | Sel Hewan |\n| --- | --- | --- |\n| Dinding Sel | Ada (kaku dari selulosa) | Tidak ada |\n| Kloroplas | Ada (untuk fotosintesis) | Tidak ada |\n| Vakuola | Besar (sentral) | Kecil / tidak ada |\n| Sentriol & Lisosom | Umumnya tidak ada | Ada |',
        ],
        formulasOrRules: [
          'Perbesaran Total Mikroskop: M_total = M_okuler × M_objektif.',
          'Urutan Organisasi Kehidupan: Sel → Jaringan → Organ → Sistem Organ → Organisme.',
          'Jaringan tumbuhan: Xilem (mengangkut air & mineral dari akar ke daun), Floem (mengangkut hasil fotosintesis).',
        ],
        keyExamples: [
          'Lensa okuler 10× dan objektif 40× → Perbesaran total = 10 × 40 = 400×.',
        ],
        thinkingPattern:
          'Hafalkan rumus perbesaran total (Okuler × Objektif), fungsi Mikrometer (memfokuskan halus), serta 3 ciri sel tumbuhan: Dinding Sel, Kloroplas, dan Vakuola Besar.',
        speechText:
          'Bab satu IPA membahas Sel dan Mikroskop. Perbesaran total mikroskop adalah okuler kali objektif. Mitokondria menghasilkan ATP, dan tiga ciri khas sel tumbuhan adalah dinding sel, kloroplas, serta vakuola besar.',
      },
      {
        id: 'ipa-2',
        chapterTitle: 'Bab 2: Struktur dan Fungsi Tubuh Makhluk Hidup (Pencernaan, Darah, Pernapasan, Ekskresi)',
        summaryPoints: [
          'Uji Bahan Makanan:\n| Reagen / Pereaksi | Target Zat Makanan | Perubahan Warna Positif |\n| --- | --- | --- |\n| Lugol / Iodin | Amilum (Zat Tepung) | Biru tua / kehitaman |\n| Benedict / Fehling A+B | Glukosa / Gula | Merah bata / jingga |\n| Biuret (NaOH + CuSO₄) | Protein | Ungu / lembayung |\n| Kertas Buram | Lemak / Minyak | Noda transparan / tembus cahaya |',
          'Sistem Pencernaan & Sirkulasi: Amilase di mulut memecah amilum jadi maltosa; pepsin & HCl di lambung mencerna protein; vili usus halus menyerap sari makanan. Jantung manusia memiliki 4 ruang (2 serambi, 2 bilik). Arteri pulmonalis bawa darah kaya CO₂ ke paru-paru; Vena pulmonalis bawa darah kaya O₂ ke jantung.',
          'Sistem Pernapasan & Ekskresi: O₂ dan CO₂ bertukar secara difusi di Alveolus. Ginjal menyaring darah melalui 3 tahap (Filtrasi di glomerulus, Reabsorpsi di tubulus kontortus proksimal, Augmentasi di tubulus distalis) menghasilkan urine.',
        ],
        formulasOrRules: [
          'Urutan saluran napas: Hidung → Faring → Laring → Trakea → Bronkus → Bronkiolus → Alveolus.',
        ],
        keyExamples: [
          'Bahan makanan ditetesi larutan Biuret berubah warna menjadi ungu → makanan tersebut mengandung protein.',
        ],
        thinkingPattern:
          'Hafalkan 4 reagen uji makanan (Lugol = Amilum/Biru tua; Benedict = Glukosa/Merah bata; Biuret = Protein/Ungu; Kertas Buram = Lemak/Transparan).',
        speechText:
          'Bab dua membahas Struktur dan Tubuh Makhluk Hidup. Uji amilum memakai Lugol berwana biru tua, uji glukosa memakai Benedict berwarna merah bata, uji protein memakai Biuret berwarna ungu, dan uji lemak memakai kertas buram. Jantung memiliki empat ruang, dan ginjal menyaring darah melalui filtrasi, reabsorpsi, serta augmentasi.',
      },
      {
        id: 'ipa-3',
        chapterTitle: 'Bab 3: Usaha, Energi, Daya, & Pesawat Sederhana',
        summaryPoints: [
          'Usaha (W) bernilai nol jika gaya tidak menyebabkan perpindahan (s = 0). Energi Kinetik berhubungan dengan gerak kecepatan: Ek = ½mv².',
          'Pengelompokan 3 Golongan Tuas (ingat posisi tengah "T-B-K"):\n| Golongan Tuas | Posisi di Tengah | Contoh Alat |\n| --- | --- | --- |\n| Golongan I | Titik Tumpu | Gunting, tang, jungkat-jungkit, linggis |\n| Golongan II | Beban | Gerobak dorong roda satu, pemecah kemiri |\n| Golongan III | Kuasa | Pinset, sekop, stapler, lengan manusia |',
        ],
        formulasOrRules: [
          'Usaha: W = F × s. | Energi Kinetik: Ek = ½mv². | Energi Potensial: Ep = m·g·h. | Daya: P = W / t.',
          'Bidang Miring & Katrol: KM bidang miring = s / h = w / F. Katrol tetap KM = 1, katrol bebas KM = 2, katrol majemuk KM = jumlah tali penopang (n).',
        ],
        keyExamples: [
          'Drum berat 600 N didorong lewat papan sepanjang 4,5 m setinggi 1,5 m → KM = 4,5/1,5 = 3; F = 600/3 = 200 N.',
        ],
        thinkingPattern:
          'Untuk tuas, ingat singkatan T-B-K (Gol 1: Tumpu tengah; Gol 2: Beban tengah; Gol 3: Kuasa tengah). Untuk bidang miring, KM = panjang papan (s) dibagi tinggi (h).',
        speechText:
          'Bab tiga IPA membahas Usaha, Energi, Daya, dan Pesawat Sederhana. Usaha adalah gaya dikali perpindahan. Energi kinetik dirumuskan setengah massa kali kecepatan kuadrat. Ingat singkatan T-B-K untuk tuas, dan keuntungan mekanis bidang miring adalah panjang papan dibagi tinggi.',
      },
    ],
  },

  ips: {
    subjectId: 'ips',
    curriculumTag: 'Kurikulum Merdeka · IPS Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1 & Bab 2 Buku Resmi IPS SMP/MTs Kelas VIII Kemendikbudristek: Kondisi Geografis Indonesia (Letak Astronomis: 6°LU–11°LS, 95°BT–141°BT & 3 Zona Waktu WIB, WITA, WIT), Pengelolaan SDA & Tambang Golongan A/B/C, Dinamika Penduduk & IPM, Norma & Mobilitas Sosial Antargenerasi, Perdagangan Antarpulau, serta Sejarah Kerajaan Hindu-Buddha & Islam di Nusantara.',
    sources: [
      {
        title: 'Buku Resmi Ilmu Pengetahuan Sosial SMP/MTs Kelas VIII PDF',
        publisher: 'Direktorat SMP Kemendikdasmen',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/aBLt06rdGI4y0KGE8n5rgla2RXmfD4cF1F3mF8BH.pdf',
      },
      {
        title: 'Pengertian dan Contoh Mobilitas Sosial Horizontal serta Vertikal',
        publisher: 'Kumparan',
        url: 'https://kumparan.com/berita-terkini/pengertian-dan-dan-contoh-mobilitas-sosial-horizontal-serta-vertikal-1yqo4ivAxVD',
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
          'Letak astronomis Indonesia: 6°LU–11°LS dan 95°BT–141°BT, yang membagi wilayah Indonesia ke dalam 3 zona waktu: WIB (GMT+7), WITA (GMT+8), dan WIT (GMT+9) dengan selisih waktu masing-masing 1 jam.',
          'Letak geografis di antara dua benua dan dua samudra menyebabkan angin muson barat (musim hujan) dan angin muson timur (musim kemarau). Pertemuan 3 lempeng tektonik menghasilkan tanah vulkanik subur.',
          'Tambang & Kependudukan: Barang tambang Golongan A (strategis untuk pertahanan negara) meliputi minyak bumi, gas alam, batu bara, dan nikel. Indeks Pembangunan Manusia (IPM) diukur dari kesehatan, pendidikan, dan standar hidup.',
        ],
        formulasOrRules: [
          'Tahapan pertambangan: Prospeksi → Eksplorasi → Eksploitasi → Pengolahan.',
          'Tiga bentuk piramida penduduk: Ekspansif (muda), Stasioner (dewasa), Konstriktif (tua).',
        ],
        keyExamples: [
          'Pukul 08.00 WIB di Jakarta setara dengan pukul 09.00 WITA di Bali dan pukul 10.00 WIT di Papua.',
        ],
        thinkingPattern:
          'Hafalkan letak astronomis (6°LU–11°LS, 95°BT–141°BT) dan 3 zona waktu Indonesia (WIB, WITA, WIT berselisih 1 jam). Tambang strategis militer/ekonomi = Golongan A.',
        speechText:
          'Bab satu IPS membahas Letak Astronomis 6 derajat Lintang Utara sampai 11 derajat Lintang Selatan dan 95 derajat Bujur Timur sampai 141 derajat Bujur Timur. Indonesia terbagi dalam tiga zona waktu WIB, WITA, dan WIT. Minyak bumi dan batu bara tergolong bahan galian Golongan A.',
      },
      {
        id: 'ips-2',
        chapterTitle: 'Bab 2: Norma, Lembaga Sosial, Mobilitas Sosial, & Perdagangan Antarpulau',
        summaryPoints: [
          'Tingkatan Norma Sosial: Cara (Usage) → Kebiasaan (Folkways) → Tata Kelakuan (Mores) → Adat Istiadat (Customs).',
          'Mobilitas Sosial: Mobilitas Horizontal (perpindahan sederajat, mis. guru pindah sekolah pangkat tetap), Mobilitas Vertikal Naik (peningkatan status, saluran utamanya pendidikan), dan Mobilitas Antargenerasi (perubahan status antara orang tua dan anak).',
          'Perdagangan Antarpulau didorong oleh perbedaan faktor produksi dan perbedaan harga antarwilayah.',
        ],
        formulasOrRules: [
          'Saluran utama mobilitas vertikal naik: lembaga pendidikan formal, organisasi politik, ekonomi, dan perkawinan.',
        ],
        keyExamples: [
          'Anak seorang petani berhasil lulus sarjana lalu menjadi pejabat pemerintah → Mobilitas Antargenerasi Naik.',
        ],
        thinkingPattern:
          'Perhatikan perubahan status sosial: jika derajat jabatan/status berubah naik atau turun = Vertikal; jika sederajat = Horizontal; jika membandingkan orang tua dan anak = Antargenerasi.',
        speechText:
          'Bab dua membahas norma dari cara hingga adat istiadat. Mobilitas sosial dibedakan menjadi horizontal yang sederajat, vertikal naik turun, serta mobilitas antargenerasi antara orang tua dan anak.',
      },
      {
        id: 'ips-3',
        chapterTitle: 'Bab 3: Sejarah Kerajaan Hindu-Buddha & Islam di Nusantara',
        summaryPoints: [
          'Teori Masuknya Hindu-Buddha: Teori Brahmana (J.C. van Leur) dan Teori Arus Balik (F.D.K. Bosch). Teori Masuknya Islam: Teori Makkah (Buya Hamka, abad ke-7 M), Teori Gujarat, dan Teori Persia.',
          'Kerajaan Penting Nusantara:\n| Kerajaan | Corak | Tokoh & Bukti Peninggalan |\n| --- | --- | --- |\n| Kutai | Hindu | Raja Mulawarman · 7 Prasasti Yupa |\n| Sriwijaya | Buddha | Raja Balaputradewa · Pusat maritim |\n| Majapahit | Hindu-Buddha | Hayam Wuruk & Gajah Mada (Sumpah Palapa) |\n| Samudera Pasai | Islam | Sultan Malik al-Saleh (Kerajaan Islam pertama) |\n| Demak | Islam | Raden Patah & Wali Songo (Atap tumpang masjid) |\n| Gowa-Tallo | Islam | Sultan Hasanuddin ("Ayam Jantan dari Timur") |',
        ],
        formulasOrRules: [
          'Akulturasi budaya Islam-lokal tampak pada arsitektur masjid beratap tumpang bersusun dan menara mirip candi.',
        ],
        keyExamples: [
          'Tujuh prasasti Yupa berhuruf Pallawa → Kerajaan Kutai Martadipura (Kalimantan Timur).',
        ],
        thinkingPattern:
          'Hafalkan tokoh utama kerajaan: Kutai = Mulawarman (Yupa); Sriwijaya = Balaputradewa; Majapahit = Hayam Wuruk & Gajah Mada; Samudera Pasai = Malik al-Saleh; Demak = Raden Patah; Gowa-Tallo = Sultan Hasanuddin.',
        speechText:
          'Bab tiga membahas Kerajaan Hindu-Buddha dan Islam. Teori Brahmana oleh Van Leur, Teori Makkah oleh Buya Hamka. Kutai adalah kerajaan Hindu tertua dengan prasasti Yupa, Samudera Pasai kerajaan Islam pertama, dan Sultan Hasanuddin dijuluki Ayam Jantan dari Timur.',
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
    ],
    sections: [
      {
        id: 'mtk-1',
        chapterTitle: 'Bab 1: Bilangan Berpangkat, Bentuk Akar, & Bentuk Baku',
        summaryPoints: [
          'Bilangan berpangkat bulat positif aⁿ berarti perkalian berulang basis a sebanyak n faktor. Pangkat nol a⁰ = 1 dan pangkat negatif a⁻ⁿ = 1/aⁿ (a ≠ 0).',
          'Sifat Operasi Eksponen:\n| Sifat Eksponen | Rumus Baku | Contoh Penerapan |\n| --- | --- | --- |\n| Perkalian basis sama | aᵐ × aⁿ = a^(m+n) | 3⁴ × 3⁵ = 3⁹ |\n| Pembagian basis sama | aᵐ ÷ aⁿ = a^(m-n) | 3⁹ ÷ 3⁶ = 3³ = 27 |\n| Pangkat dipangkatkan | (aᵐ)ⁿ = a^(m×n) | (2³)² = 2⁶ = 64 |',
          'Bentuk Baku (Notasi Ilmiah): a × 10ⁿ dengan 1 ≤ a < 10 dan n bilangan bulat (bilangan besar pangkat positif, desimal kecil pangkat negatif).',
        ],
        formulasOrRules: [
          'Merasionalkan penyebut: c / (√a - √b) = [c(√a + √b)] / (a - b).',
        ],
        keyExamples: [
          'Notasi ilmiah: 0,0000075 → 7,5 × 10⁻⁶.',
        ],
        thinkingPattern:
          'Saat mengalikan basis sama (aᵐ × aⁿ), pangkatnya DIJUMLAHKAN bukan dikali! Untuk merasionalkan penyebut berbentuk akar, kalikan dengan sekawannya.',
        speechText:
          'Bab satu Matematika membahas Bilangan Berpangkat, Bentuk Akar, dan Bentuk Baku. Pangkat nol bernilai satu, perkalian basis sama pangkatnya dijumlahkan, dan bentuk baku ditulis a kali sepuluh pangkat n.',
      },
      {
        id: 'mtk-2',
        chapterTitle: 'Bab 2: Teorema Pythagoras & Penerapannya',
        summaryPoints: [
          'Pada segitiga siku-siku, kuadrat sisi miring (hipotenusa) sama dengan jumlah kuadrat dua sisi penyikunya: c² = a² + b².',
          'Kebalikan Teorema Pythagoras: c² < a² + b² (Segitiga Lancip) ; c² > a² + b² (Segitiga Tumpul).',
          'Tripel Pythagoras utama: (3, 4, 5), (5, 12, 13), (7, 24, 25), (8, 15, 17), (9, 40, 41).',
        ],
        formulasOrRules: [
          'Rumus Jarak Dua Titik Kartesius: d = √((x₂ - x₁)² + (y₂ - y₁)₂).',
          'Segitiga istimewa 30°-60°-90° = 1 : √3 : 2; sudut 45°-45°-90° = 1 : 1 : √2.',
        ],
        keyExamples: [
          'Sisi 8, 11, 15 → 15² = 225 > 8² + 11² (185) → Segitiga Tumpul.',
        ],
        thinkingPattern:
          'Identifikasi sisi miring (di seberang sudut siku-siku 90°) sebagai sisi terpanjang c. Gunakan c = √(a² + b²) atau a = √(c² - b²).',
        speechText:
          'Bab dua membahas Teorema Pythagoras. Kuadrat hipotenusa sama dengan jumlah kuadrat dua sisi penyikunya. Segitiga istimewa tiga puluh enam puluh sembilan puluh berbanding satu banding akar tiga banding dua.',
      },
      {
        id: 'mtk-3',
        chapterTitle: 'Bab 3: Persamaan & Pertidaksamaan Linier Satu Variabel (PLSV & PtLSV)',
        summaryPoints: [
          'Persamaan Linier Satu Variabel (PLSV) adalah kalimat terbuka dengan tanda "=" dan memuat satu variabel berpangkat 1 (bentuk umum ax + b = c).',
          'Pertidaksamaan Linier Satu Variabel (PtLSV) memakai tanda ketidaksamaan (<, >, ≤, ≥). ATURAN EMAS: Jika kedua ruas dikali/dibagi BILANGAN NEGATIF, tanda pertidaksamaan WAJIB DIBALIK.',
        ],
        formulasOrRules: [
          'Aturan PtLSV: -3x ≥ 15 ⇒ dibagi (-3) menjadi x ≤ -5 (tanda dibalik).',
        ],
        keyExamples: [
          '5x - 7 = 2x + 11 ⇒ 3x = 18 ⇒ x = 6.',
        ],
        thinkingPattern:
          'Periksa apakah soal menanyakan nilai x saja atau ekspresi lanjutan (misal 2x + 3). Pada PtLSV, selalu balik tanda saat membagi dengan bilangan negatif!',
        speechText:
          'Bab tiga membahas Persamaan dan Pertidaksamaan Linier Satu Variabel. Ingat aturan emas PtLSV: jika kedua ruas dikali atau dibagi bilangan negatif, tanda pertidaksamaan wajib dibalik.',
      },
    ],
  },

  pai: {
    subjectId: 'pai',
    curriculumTag: 'Kurikulum Merdeka · PAI & Budi Pekerti Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–5 Buku Resmi PAI dan Budi Pekerti SMP/MTs Kelas VIII Kemendikbudristek: Bab 1 Pelestarian Alam & Tajwid Hukum Ra serta Lam Jalalah, Bab 2 Iman kepada Kitab-Kitab Allah & 100 Suhuf, Bab 3 Akhlak Mulia (Jujur, Amanah, Tasamuh), Bab 4 Salat Gerhana, Istiska, & Salat Jenazah (Kain kafan laki-laki 3 lapis, perempuan 5 lapis), serta Bab 5 Sejarah Daulah Abbasiyah (750–1258 M, Baghdad, Baitul Hikmah, Harun ar-Rasyid, Al-Ma\'mun, Al-Khawarizmi, Ibnu Sina).',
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
          'Q.S. ar-Rum (30): 41 menegaskan telah tampak kerusakan di darat dan di laut akibat ulah tangan manusia. Q.S. Ibrahim (14): 32 menjelaskan Allah menurunkan hujan dan menundukkan kapal di lautan.',
          'Hukum Lam Jalalah (ل pada Allah): Tarqiq (tipis) jika didahului kasrah (بِسْمِ اللّٰهِ); Tafkhim (tebal) jika didahului fathah/dhammah (قُلْ هُوَ اللّٰهُ). Hukum Ra (ر): Tafkhim (tebal) jika berharakat fathah/dhammah; Tarqiq (tipis) jika berharakat kasrah atau waqaf didahului ya sukun.',
        ],
        formulasOrRules: [
          'Lam Jalalah tipis (Tarqiq) diawali kasrah; tebal (Tafkhim) diawali fathah atau dhammah.',
        ],
        keyExamples: [
          'بِسْمِ اللّٰهِ → Mim berharakat kasrah sebelum Allah → Lam Jalalah Tarqiq (tipis).',
        ],
        thinkingPattern:
          'Pada soal Lam Jalalah, lihat harakat huruf tepat sebelum kata "Allah": bunyi "i" = Tipis; bunyi "a/u" = Tebal.',
        speechText:
          'Bab satu PAI membahas Pelestarian Alam dan Tajwid. Surah ar-Rum ayat 41 mengingatkan kerusakan alam akibat ulah manusia. Lam Jalalah dibaca tipis jika didahului kasrah dan tebal jika didahului fathah atau dhammah.',
      },
      {
        id: 'pai-2',
        chapterTitle: 'Bab 2 & 3: Iman kepada Kitab-Kitab Allah & Akhlak Mulia',
        summaryPoints: [
          'Empat Kitab Utama: Taurat (Nabi Musa a.s., Ibrani), Zabur (Nabi Daud a.s., Qibti), Injil (Nabi Isa a.s., Suryani), dan Al-Qur\'an (Nabi Muhammad saw., Arab, dijamin murni Q.S. al-Hijr: 9). Total 100 Suhuf: Syits (50), Idris (30), Ibrahim (10), Musa (10).',
          'Akhlak Mulia: Tasamuh (toleransi sosial tanpa mencampuradukkan akidah), Amanah (terpercaya pada diri, sesama, dan Allah), serta Jujur / As-Sidqu (dalilnya Q.S. at-Taubah: 119).',
        ],
        formulasOrRules: [
          'Suhuf 100: 50 (Syits) + 30 (Idris) + 10 (Ibrahim) + 10 (Musa).',
        ],
        keyExamples: [
          'Tidak menyontek saat ujian → jujur dalam perbuatan nyata.',
        ],
        thinkingPattern:
          'Hafalkan pasangan kitab–nabi–bahasa serta pembagian suhuf 50-30-10-10.',
        speechText:
          'Bab dua dan tiga membahas Iman kepada Kitab dan Akhlak Mulia. Taurat untuk Musa, Zabur untuk Daud, Injil untuk Isa, dan Al-Qur\'an untuk Muhammad saw. Seratus suhuf terbagi 50, 30, 10, dan 10.',
      },
      {
        id: 'pai-3',
        chapterTitle: 'Bab 4 & 5: Fikih Salat Khusus & Sejarah Daulah Abbasiyah (750–1258 M)',
        summaryPoints: [
          'Fikih Salat Khusus:\n| Jenis Salat | Hukum | Ketentuan Utama |\n| --- | --- | --- |\n| Salat Gerhana (Kusuf/Khusuf) | Sunah Muakkad | 2 rakaat, 4 kali rukuk, 4 sujud, 2 khotbah setelah salam |\n| Salat Istiska (Minta Hujan) | Sunah Muakkad | Berjamaah di lapangan, puasa 4 hari, khatib balik sorban/selendang |\n| Salat Jenazah | Fardu Kifayah | Berdiri 4 kali takbir TANPA rukuk & TANPA sujud |\n| Kain Kafan Jenazah | Syariat Islam | Laki-laki 3 lapis, perempuan 5 lapis |',
          'Sejarah Daulah Abbasiyah (750–1258 M): Kekhalifahan ketiga pusat di Baghdad yang didirikan oleh Abu Abbas as-Saffah. Masa keemasan (Islamic Golden Age) dipimpin Harun ar-Rasyid & Al-Ma\'mun dengan perpustakaan raksasa Baitul Hikmah, serta ilmuwan termasyhur seperti Al-Khawarizmi (Bapak Aljabar) dan Ibnu Sina (Avicenna, Kedokteran).',
        ],
        formulasOrRules: [
          'Urutan 4 Takbir Salat Jenazah: (1) Al-Fatihah, (2) Salawat Nabi, (3) Doa khusus jenazah, (4) Doa penutup lalu salam.',
        ],
        keyExamples: [
          'Pusat peradaban Islam dan Baitul Hikmah pada masa keemasan Abbasiyah terletak di kota Baghdad.',
        ],
        thinkingPattern:
          'Untuk salat jenazah ingat 4 takbir tanpa rukuk/sujud dengan kain kafan 3 lapis (pria) atau 5 lapis (wanita). Untuk sejarah, Daulah Abbasiyah berpusat di Baghdad dengan tokoh ilmuwan Al-Khawarizmi dan Ibnu Sina.',
        speechText:
          'Bab empat dan lima membahas Fikih Salat dan Sejarah Daulah Abbasiyah. Salat jenazah dikerjakan empat takbir tanpa rukuk dan sujud dengan kain kafan tiga lapis untuk laki-laki dan lima lapis untuk perempuan. Daulah Abbasiyah mencapai masa keemasan di Baghdad dengan Baitul Hikmah serta ilmuwan Al-Khawarizmi dan Ibnu Sina.',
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
        title: 'Materi PJOK Kelas 8 Semester 1 Kurikulum Merdeka Lengkap',
        publisher: 'Kumparan · Pojok Informasi',
        url: 'https://kumparan.com/pojok-informasi/materi-pjok-kelas-8-semester-1-kurikulum-merdeka-untuk-dipelajari-siswa-28bhb0Xaffe',
      },
    ],
    sections: [
      {
        id: 'pjok-1',
        chapterTitle: 'Bab 1 & 2: Permainan Invasi (Basket) & Permainan Net (Voli)',
        summaryPoints:
          [
            'Bola Basket (Invasi): Standar FIBA menurunkan 5 pemain inti per regu. Operan dada = Chest Pass, operan pantul = Bounce Pass. Tembakan dari luar garis 6,75 meter bernilai 3 poin.',
            'Bola Voli (Net): Tinggi net resmi FIVB Putra = 2,43 meter dan Putri = 2,24 meter. Passing bawah mengenai lengan bawah di atas pergelangan tangan, passing atas menggunakan jari terbuka membentuk mangkuk.',
          ],
        formulasOrRules: [
          'Tinggi net voli resmi FIVB: Putra 2,43 m · Putri 2,24 m.',
        ],
        keyExamples: [
          'Menahan smash keras lawan di bagian bawah → Passing Bawah di lengan bawah.',
        ],
        thinkingPattern:
          'Bedakan jenis permainan: beregu masuk daerah lawan = Invasi (Basket); dibatasi net tanpa kontak fisik = Net (Voli).',
        speechText:
          'Bab satu dan dua PJOK membahas Bola Basket dan Bola Voli. Basket FIBA lima pemain dengan garis tiga poin enam koma tujuh lima meter. Voli FIVB tinggi net putra dua koma empat tiga meter dan putri dua koma dua empat meter.',
      },
      {
        id: 'pjok-2',
        chapterTitle: 'Bab 3 & 4: Atletik (Lompat Jauh) & Seni Bela Diri (Pencak Silat)',
        summaryPoints: [
          'Lompat Jauh (PASI): 4 tahapan berurutan yaitu Awalan, Tolakan (1 kaki terkuat), Melayang (Gaya Jongkok / Menggantung), dan Mendarat ke depan (karena jarak diukur dari bekas tubuh terdekat dengan papan).',
          'Pencak Silat (IPSI/PERSILAT): Induk nasional IPSI. Pukulan bandul mengayun dari bawah ke atas; tangkisan dalam dari luar ke badan; tendangan sabit melengkung; tendangan T menyamping membentuk huruf T.',
        ],
        formulasOrRules: [
          'Pengukuran lompat jauh: dari tepi depan papan tolakan hingga bekas jatuhan terdekat.',
        ],
        keyExamples: [
          'Melindungi kepala dari serangan atas → Tangkisan Atas.',
        ],
        thinkingPattern:
          'Hafalkan 4 tahap lompat jauh (Awalan → Tolakan 1 kaki → Melayang → Mendarat ke depan) serta jurus pencak silat (Pukulan bandul dari bawah ke atas, tendangan T menyamping).',
        speechText:
          'Bab tiga dan empat membahas Lompat Jauh dan Pencak Silat. Empat tahap lompat jauh adalah awalan, tolakan satu kaki, melayang, dan mendarat ke depan. Pencak silat memiliki induk IPSI dengan teknik pukulan bandul dan tendangan T.',
      },
    ],
  },

  pkn: {
    subjectId: 'pkn',
    curriculumTag: 'Kurikulum Merdeka · Pendidikan Pancasila Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab 1–3 Buku Siswa Pendidikan Pancasila SMP/MTs Kelas VIII Kemendikbudristek: Bab 1 Kedudukan & Fungsi Pancasila, Bab 2 Konstitusi & UUD NRI Tahun 1945 (Sistematika amandemen, Pasal 1 ayat 3, Pasal 31, 34, 35, 36), serta Bab 3 Tata Urutan Peraturan Perundang-Undangan Nasional (UU No. 12 Tahun 2011 & UU No. 13 Tahun 2022) beserta Lembaga Pengujinya (MK & MA).',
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
          'Pancasila sebagai Dasar Negara: tercantum dalam Pembukaan UUD NRI 1945 alinea ke-4 dan menjadi sumber dari segala sumber hukum negara.',
          'Pancasila sebagai Pandangan Hidup Bangsa (Way of Life): menuntun sikap dan perilaku sehari-hari rakyat Indonesia seperti gotong royong dan toleransi.',
          'Pancasila sebagai Ideologi Terbuka: nilai dasarnya tetap, tetapi penjabarannya adaptif mengikuti perkembangan zaman dan kemajuan ilmu pengetahuan.',
        ],
        formulasOrRules: [
          'Hubungan Pancasila & UUD 1945: Pancasila adalah sumber nilai dan cita hukum tertinggi, sedangkan UUD 1945 merupakan penjabaran konstitusional tertulisnya.',
        ],
        keyExamples: [
          'Rapat OSIS memutuskan mufakat secara demokratis → pengamalan ideologi Pancasila.',
        ],
        thinkingPattern:
          'Terkait sumber hukum = Dasar Negara; terkait sikap harian = Pandangan Hidup; terkait adaptasi zaman = Ideologi Terbuka.',
        speechText:
          'Bab satu Pendidikan Pancasila membahas Kedudukan dan Fungsi Pancasila sebagai dasar negara, pandangan hidup bangsa, serta ideologi terbuka yang adaptif mengikuti perkembangan zaman.',
      },
      {
        id: 'pkn-2',
        chapterTitle: 'Bab 2: Konstitusi & UUD NRI Tahun 1945',
        summaryPoints: [
          'Konstitusi adalah hukum dasar yang menjadi pedoman penyelenggaraan negara, pembatas kekuasaan, dan penjamin hak warga negara. Rancangan UUD disusun BPUPKI (panitia kecil Soepomo) dan disahkan PPKI pada 18 Agustus 1945.',
          'Pasal penting UUD NRI 1945: Pasal 1 ayat (3) negara hukum; Pasal 31 pendidikan; Pasal 34 fakir miskin dipelihara negara; Pasal 35 Bendera Merah Putih; Pasal 36 Bahasa Indonesia.',
        ],
        formulasOrRules: [
          'UUD 1945 bersifat singkat dan supel, serta dapat diamandemen oleh MPR sesuai Pasal 37.',
        ],
        keyExamples: [
          'Program bantuan pendidikan bagi siswa kurang mampu → amanat Pasal 31 & 34 UUD 1945.',
        ],
        thinkingPattern:
          'BPUPKI merancang UUD (Sidang II); PPKI mengesahkan UUD pada 18 Agustus 1945 sekaligus memilih Soekarno-Hatta.',
        speechText:
          'Bab dua membahas Konstitusi dan UUD 1945 yang dirancang BPUPKI dan disahkan PPKI pada delapan belas Agustus 1945, memuat pasal-pasal penting pendidikan dan kesejahteraan sosial.',
      },
      {
        id: 'pkn-3',
        chapterTitle: 'Bab 3: Tata Urutan Peraturan Perundang-Undangan (UU No. 12/2011 & UU 13/2022)',
        summaryPoints: [
          'Asas "Lex superior derogat legi inferiori": peraturan lebih rendah tidak boleh bertentangan dengan peraturan lebih tinggi.',
          'Hierarki UU No. 12 Tahun 2011 (diperbarui UU No. 13 Tahun 2022):\n| Urutan | Jenis Peraturan | Penguji Jika Bermasalah |\n| --- | --- | --- |\n| 1 | UUD NRI Tahun 1945 | Hukum dasar tertulis tertinggi |\n| 2 | Ketetapan MPR (Tap MPR) | Majelis Permusyawaratan Rakyat |\n| 3 | Undang-Undang (UU) / Perppu | Diuji oleh Mahkamah Konstitusi (MK) |\n| 4 | Peraturan Pemerintah (PP) | Diuji oleh Mahkamah Agung (MA) |\n| 5 | Peraturan Presiden (Perpres) | Diuji oleh Mahkamah Agung (MA) |\n| 6 | Peraturan Daerah Provinsi | Diuji oleh Mahkamah Agung (MA) |\n| 7 | Peraturan Daerah Kab./Kota | Diuji oleh Mahkamah Agung (MA) |',
        ],
        formulasOrRules: [
          'Judicial Review: MK menguji UU terhadap UUD 1945; MA menguji peraturan di bawah UU (PP, Perpres, Perda) terhadap UU.',
        ],
        keyExamples: [
          'Perda Kabupaten Sidoarjo dibentuk oleh DPRD Kabupaten Sidoarjo dan Bupati Sidoarjo.',
        ],
        thinkingPattern:
          'Hafalkan 7 tingkat hierarki secara urut: UU terhadap UUD diuji MK; PP/Perpres/Perda diuji MA.',
        speechText:
          'Bab tiga membahas Tata Urutan Peraturan Perundang-undangan menurut Undang-Undang Nomor 12 Tahun 2011. Dari UUD 1945 hingga Perda Kabupaten, dengan Mahkamah Konstitusi menguji UU dan Mahkamah Agung menguji peraturan di bawah UU.',
      },
    ],
  },

  prakarya: {
    subjectId: 'prakarya',
    curriculumTag: 'Kurikulum Merdeka · Prakarya Kelas VIII Semester Ganjil',
    overview:
      'Menguasai tiga aspek inti Buku Panduan Guru & Buku Siswa Prakarya SMP/MTs Kelas VIII Kemendikbudristek beserta Modul Pendamping Siswa Sidoarjo: Bab 1 Kerajinan Limbah Lunak/Keras & Prinsip 3R (serta olahan kerang pesisir & eceng gondok); Bab 2 Rekayasa Alat Penjernihan Air Sederhana (Filtrasi & Koagulasi Tawas/Kaporit); serta Bab 3 Pengolahan Serealia, Kacang-Kacangan, Umbi, Produk Setengah Jadi, dan Hasil Samping (Bekatul & Ampas Kedelai).',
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
          'Klasifikasi Bahan Limbah: Limbah Lunak Organik (kulit jagung, pelepah pisang), Limbah Lunak Anorganik (plastik kemasan, kain perca), Limbah Keras Organik (cangkang kerang pesisir Sidoarjo, tempurung kelapa), dan Limbah Keras Anorganik (pecahan keramik, kaleng).',
          'Prinsip 3R: Reduce (mengurangi sampah), Reuse (memakai ulang), dan Recycle (mendaur ulang). Potensi lokal Kabupaten Sidoarjo: pemanfaatan cangkang kerang Sedati dan batang eceng gondok kering.',
        ],
        formulasOrRules: [
          'Lima syarat perancangan kerajinan: Kegunaan (Utility), Kenyamanan (Comfortable), Keluwesan (Flexibility), Keamanan (Safety), dan Keindahan (Aesthetic).',
        ],
        keyExamples: [
          'Membawa botol minum isi ulang ke sekolah = Reduce.',
          'Menyusun keping pecahan keramik pada bingkai = Teknik Mozaik.',
        ],
        thinkingPattern:
          'Limbah Organik = makhluk hidup; Anorganik = pabrik. Lunak = lentur; Keras = kaku. Cangkang kerang selalu termasuk Limbah Keras Organik.',
        speechText:
          'Bab satu Prakarya membahas Kerajinan Limbah. Limbah organik mudah terurai, anorganik buatan pabrik. Prinsip 3R meliputi Reduce, Reuse, dan Recycle. Syarat perancangan meliputi kegunaan, kenyamanan, keluwesan, keamanan, dan keindahan.',
      },
      {
        id: 'prk-2',
        chapterTitle: 'Bab 2: Rekayasa Teknologi Alat Penjernihan Air Sederhana',
        summaryPoints: [
          'Syarat fisik air bersih: jernih tidak keruh, tidak berbau, tidak berasa, bebas endapan lumpur. Metode utama: Penyaringan (Filtrasi) dan Pengendapan (Koagulasi).',
          'Peran Media Filter: Pasir kuarsa menyaring lumpur halus; ijuk menahan pasir; arang batok kelapa menyerap bau dan warna secara adsorpsi; tawas menggumpalkan endapan; kaporit membunuh kuman.',
        ],
        formulasOrRules: [
          'Urutan lapisan filter air dari atas ke bawah: Kerikil besar → Ijuk → Pasir kuarsa → Arang aktif → Ijuk → Pasir halus.',
        ],
        keyExamples: [
          'Air berbau & keruh kekuningan diserap memakai arang aktif / batok kelapa.',
        ],
        thinkingPattern:
          'Pasangkan bahan dengan tugasnya: Pasir = saring lumpur; Ijuk = penahan pasir; Arang = serap bau/warna; Tawas = penggumpal; Kaporit = pembunuh kuman.',
        speechText:
          'Bab dua membahas Rekayasa Alat Penjernihan Air. Pasir kuarsa menyaring lumpur, ijuk menahan pasir, arang menyerap bau secara adsorpsi, tawas menggumpalkan kotoran, dan kaporit membunuh kuman patogen.',
      },
      {
        id: 'prk-3',
        chapterTitle: 'Bab 3: Pengolahan Serealia, Kacang-Kacangan, Umbi, & Hasil Samping',
        summaryPoints: [
          'Pengelompokan Nabati: Serealia (padi, jagung, gandum penghasil pati), Kacang-kacangan (kedelai, kacang hijau sumber protein nabati), dan Umbi-umbian (singkong, ubi jalar, kentang).',
          'Hasil Samping Bernilai Gizi: Bekatul (kulit ari beras kaya vitamin B1 → kue bangket) dan Ampas Kedelai (sisa tahu → tempe gembus). Teknik memasak: Steaming (mengukus menjaga vitamin) dan Baking (memanggang oven kering).',
        ],
        formulasOrRules: [
          'Teknik Panas Basah (Moist Heat): Boiling, Steaming. Teknik Panas Kering (Dry Heat): Baking, Deep Frying.',
        ],
        keyExamples: [
          'Mengukus ubi jalar ungu agar empuk sekaligus menjaga vitamin → Steaming.',
        ],
        thinkingPattern:
          'Padi/Jagung = Serealia; Kulit ari padi = Bekatul; Sisa sari kedelai = Ampas tahu menjadi Tempe Gembus; Kukus menjaga gizi = Steaming.',
        speechText:
          'Bab tiga Prakarya membahas Pengolahan Pangan Serealia, Kacang-kacangan, dan Umbi. Bekatul dari penggilingan padi dan ampas kedelai menjadi tempe gembus adalah hasil samping bergizi. Mengukus menjaga vitamin, sedangkan memanggang memakai oven kering.',
      },
    ],
  },

  'seni-budaya': {
    subjectId: 'seni-budaya',
    curriculumTag: 'Kurikulum Merdeka · Seni Budaya (Seni Rupa, Musik, & Tari) Kelas VIII',
    overview:
      'Menguasai Unit pembelajaran resmi Buku Panduan Guru Kemendikbudristek Kelas VIII: Bab 1 Menggambar Perspektif 1 & 2 Titik Hilang, Skala Grid, dan Ilustrasi; Bab 2 Desain Poster, Ragam Hias Nusantara (termasuk Batik Jetis Sidoarjo), dan Mock-Up Kemasan; serta Bab 3 Apresiasi Musik Daerah (Slendro-Pelog, Alat Musik Idiofon/Membranofon/Kordofon/Aerofon) dan Tari Tradisi (Tari Remo & Tari Banjar Kemuning Sidoarjo).',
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
          'Hukum Perspektif: Garis Horizon adalah garis mendatar sejajar mata pengamat; Titik Hilang adalah titik temu garis proyeksi pada garis horizon.',
          'Jenis Perspektif: 1 Titik Hilang (objek sejajar lurus, mis. koridor kelas) dan 2 Titik Hilang (objek dilihat dari sudut miring, mis. sudut gedung).',
          'Skala Grid & Dusel: Teknik grid memperbesar gambar dengan mengalikan ukuran kotak; dusel menghasilkan gradasi halus menggunakan kapas/tisu pada pensil lunak.',
        ],
        formulasOrRules: [
          'Rumus Skala Grid (perbesaran n kali): Ukuran baru = (panjang asli × n) × (lebar asli × n), sisi kotak baru = sisi kotak awal × n.',
        ],
        keyExamples: [
          'Gambar 18×12 cm grid 2 cm diperbesar 2× → kertas 36×24 cm grid 4 cm.',
        ],
        thinkingPattern:
          'Objek sejajar lurus = 1 titik hilang; objek menghadap pojok bangunan = 2 titik hilang. Pada soal Grid, kalikan ukuran gambar dan sisi kotaknya sekaligus.',
        speechText:
          'Bab satu Seni Budaya membahas Menggambar Perspektif. Perspektif satu titik hilang untuk objek sejajar koridor, dua titik hilang untuk sudut bangunan. Teknik grid memperbesar ukuran gambar dan kotak grid secara proporsional.',
      },
      {
        id: 'sbd-2',
        chapterTitle: 'Bab 2: Seni Rupa Terapan — Poster, Ragam Hias, & Mock-Up Kemasan',
        summaryPoints: [
          'Desain Poster: memadukan tipografi Sans-Serif tegas dan ilustrasi mencolok dengan hierarki visual. Ragam Hias Nusantara: Flora, Fauna, Geometris (kawung, tumpal), dan Figuratif melalui teknik Stilisasi (menggayakan bentuk alam).',
          'Batik Tulis Kampung Jetis Sidoarjo: motif khas pesisir Udang-Bandeng, Beras Wutah, dan Kembang Tebu. Mock-Up: purwarupa tiruan 3 dimensi kemasan sebelum dicetak massal.',
        ],
        formulasOrRules: [
          'Mock-Up adalah purwarupa kemasan 3D berskala nyata dari jaring-jaring karton.',
        ],
        keyExamples: [
          'Motif Kawung, Tumpal, dan Meander → Ragam Hias Geometris.',
          'Kampung Batik Jetis Sidoarjo → Motif Udang-Bandeng.',
        ],
        thinkingPattern:
          'Menggayakan bentuk alam tanpa hilangkan ciri asli = Stilisasi; purwarupa 3D kemasan = Mock-Up; sentra batik Sidoarjo bermotif Udang-Bandeng = Kampung Jetis.',
        speechText:
          'Bab dua membahas Poster, Ragam Hias, dan Mock Up. Ragam hias meliputi flora, fauna, dan geometris melalui stilisasi. Kabupaten Sidoarjo terkenal dengan Kampung Batik Jetis bermotif Udang Bandeng. Mock up adalah purwarupa tiga dimensi kemasan.',
      },
      {
        id: 'sbd-3',
        chapterTitle: 'Bab 3: Apresiasi Musik Daerah & Seni Tari Tradisi',
        summaryPoints: [
          'Tangga Nada Pentatonis: Laras Slendro (riang, gembira) dan Laras Pelog (tenang, khidmat). Sumber Bunyi Alat Musik:\n| Kelompok Bunyi | Sumber Getaran Utama | Contoh Alat Musik |\n| --- | --- | --- |\n| Idiofon | Badan alat musik bergetar | Angklung, Saron, Gong |\n| Membranofon | Selaput / kulit hewan | Kendang, Rebana, Tifa |\n| Kordofon | Senar / dawai dipetik/gesek | Sasando, Kecapi, Siter |\n| Aerofon | Kolom udara ditiup | Suling bambu, Serunai |',
          'Unsur Tari: Wiraga (raga), Wirama (irama), dan Wirasa (rasa). Tari Jawa Timur: Tari Remo (gongseng kaki) dan Tari Banjar Kemuning Sidoarjo (karya Agustinus Heri Sugianto, mengisahkan ketangguhan istri nelayan Sedati).',
        ],
        formulasOrRules: [
          'Empat sumber bunyi musik: Idiofon, Membranofon, Kordofon, Aerofon. Tiga unsur tari: Wiraga, Wirama, Wirasa.',
        ],
        keyExamples: [
          'Kendang dan Saron → berturut-turut Membranofon dan Idiofon.',
        ],
        thinkingPattern:
          'Hafalkan 4 sumber bunyi musik, 3 unsur tari, serta dua ikon Jawa Timur/Sidoarjo: Tari Remo (gongseng) dan Tari Banjar Kemuning (istri nelayan Sedati).',
        speechText:
          'Bab tiga membahas Seni Musik dan Seni Tari. Tangga nada Slendro berkarakter riang, Pelog tenang. Saron adalah idiofon, kendang membranofon, kecapi kordofon, suling aerofon. Unsur tari meliputi wiraga, wirama, wirasa. Tari Remo dan Tari Banjar Kemuning dari Sidoarjo.',
      },
    ],
  },
};
