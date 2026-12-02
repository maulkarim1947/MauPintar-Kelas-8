import type { SubjectStudyMaterial } from '../types';

export const STUDY_MATERIALS: Record<string, SubjectStudyMaterial> = {
  'bahasa-indonesia': {
    subjectId: 'bahasa-indonesia',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Bahasa Indonesia Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, Erlangga, Ruangguru, Zenius): Teks LHO, Kaidah EYD V, Iklan–Slogan–Poster, dan Artikel Ilmiah Populer.',
    sources: [
      {
        title: 'Buku Siswa Bahasa Indonesia SMP/MTs Kelas VIII Edisi Revisi (Elly Delfia & Maya Lestari Gusfitri)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Cara Membuat Teks Laporan Hasil Observasi & Kaidah Kebahasaannya',
        publisher: 'Ruangguru Blog & Buku Pendamping Erlangga',
        url: 'https://www.ruangguru.com/blog/cara-membuat-teks-laporan-hasil-observasi-dan-kaidah-kebahasaannya',
      },
      {
        title: 'Pengertian Artikel Ilmiah Populer, Iklan, Slogan, dan Poster',
        publisher: 'Kompas Skola & Zenius Blog',
        url: 'https://www.kompas.com/skola/read/2023/11/08/033000569/pengertian-artikel-ilmiah-populer-dan-ciri-cirinya',
      },
    ],
    sections: [
      {
        id: 'bind-1',
        chapterTitle: 'Bab 1A: Pengertian, Ciri-Ciri & Struktur Teks LHO',
        summaryPoints: [
          '**Tabel 1A: Konsep Inti, Ciri-Ciri, Struktur & Data Teks LHO**\n| Konsep | Pengertian & Perbedaan | Ciri-Ciri & Struktur Baku | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Teks LHO | Paparan fakta pengamatan langsung. | **Ciri-ciri:**<br>1. Faktual sesuai pengamatan<br>2. Objektif bebas opini pribadi<br>3. Sistematis dan lengkap | Laporan pengamatan mangga tanpa pujian pribadi |\n| Struktur LHO | Susunan utuh teks laporan (3 bagian). | **Struktur:**<br>1. Pernyataan Umum (definisi)<br>2. Deskripsi Bagian (rincian fisik)<br>3. Deskripsi Manfaat (kegunaan) | "Lele adalah ikan..." (Umum);<br>"Daun lidah buaya pelembap..." (Manfaat) |\n| Data Observasi | Bukti pengamatan (2 jenis data). | **Perbedaan:**<br>1. Kuantitatif: angka terukur<br>2. Kualitatif: deskripsi mutu/sifat | Ekor 32 cm (kuantitatif) vs daun hijau runcing (kualitatif) |',
        ],
        formulasOrRules: [
          'LHO = 100% Fakta tanpa opini. Susun: Topik → Observasi → Kerangka → Sunting EYD V.',
        ],
        keyExamples: [
          '"Sepeda motor beroda dua diameter 17 inci." → Data Kuantitatif.',
        ],
        thinkingPattern:
          '"adalah/merupakan" di awal = Pernyataan Umum; ukuran fisik = Deskripsi Bagian; guna = Manfaat.',
        speechText:
          'Bab satu A membahas Teks Laporan Hasil Observasi. Cirinya faktual, objektif, dan sistematis. Strukturnya pernyataan umum, deskripsi bagian, dan deskripsi manfaat. Data kuantitatif memakai angka, sedangkan kualitatif mendeskripsikan mutu.',
      },
      {
        id: 'bind-2',
        chapterTitle: 'Bab 1B: Kaidah Bahasa LHO, Jenis Paragraf & EYD V',
        summaryPoints: [
          '**Tabel 1B: Kaidah Kebahasaan LHO, Paragraf & Ejaan EYD V**\n| Kaidah | Pengertian & Perbedaan | Ciri Penanda & Aturan | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Definisi vs Deskripsi | **Perbedaan:**<br>1. Definisi: batasan arti umum<br>2. Deskripsi: gambaran fisik objek | **Ciri-ciri:**<br>1. Definisi: adalah, ialah, merupakan<br>2. Deskripsi: panca indra & ukuran | Definisi: "Bambu ialah..."<br>Deskripsi: "Tinggi 2,4 m" |\n| Deduktif vs Induktif | **Perbedaan:**<br>1. Deduktif: kalimat utama di awal<br>2. Induktif: kalimat utama di akhir | **Ciri-ciri:**<br>1. Deduktif: umum ke khusus<br>2. Induktif: khusus ke simpulan | Simpulan di kalimat penutup = Induktif |\n| Eksposisi vs Deskripsi | **Perbedaan:**<br>1. Eksposisi: papar info/data/fungsi<br>2. Deskripsi: lukis wujud fisik | **Ciri-ciri:**<br>1. Eksposisi berdasar kajian fakta<br>2. Deskripsi seolah pembaca melihat | Fungsi bakau (eksposisi) vs bentuk akar (deskripsi) |\n| Kaidah EYD V | Pedoman huruf miring & tanda baca. | **Aturan:**<br>1. Kata asing/daerah: cetak miring<br>2. Koma sebelum tetapi/melainkan<br>3. Titik dua sebelum perincian | *online*, *gedhang*; "..., tetapi..."; "...berikut: buku, pensil." |',
        ],
        formulasOrRules: [
          'EYD V: Miring istilah asing · Koma sebelum "tetapi" · Titik dua sebelum perincian.',
        ],
        keyExamples: [
          '"Menyiapkan alat berikut: buku, penggaris, dan pensil." → Titik dua tepat.',
        ],
        thinkingPattern:
          'Awal = Deduktif, Akhir = Induktif; cek koma sebelum "tetapi" & miring kata asing.',
        speechText:
          'Bab satu B membahas kaidah LHO. Definisi memakai adalah atau merupakan, deskripsi melukiskan fisik. Deduktif di awal, induktif di akhir. EYD lima mewajibkan miring istilah asing, koma sebelum tetapi, dan titik dua sebelum perincian.',
      },
      {
        id: 'bind-3',
        chapterTitle: 'Bab 2: Iklan, Slogan, Poster & Kaidah Persuasif–Imperatif',
        summaryPoints: [
          '**Tabel 2: Perbedaan Iklan, Slogan, Poster & Jenis Kalimat**\n| Materi | Pengertian Resmi | Ciri-Ciri & Unsur Wajib | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Iklan, Slogan, Poster | **Perbedaan:**<br>1. Iklan: bujuk beli produk/jasa<br>2. Slogan: kalimat pendek berirama<br>3. Poster: plakat gambar di umum | **Ciri khas:**<br>1. Iklan: produk, harga, kontak<br>2. Slogan: padat mudah diingat<br>3. Poster: gambar-warna kontras | Slogan: "Sekolah Sehat, Generasi Hebat"<br>Poster mading sekolah |\n| Jenis Iklan | **Pembagian:**<br>1. Komersial: raih laba bisnis<br>2. Nonkomersial: layanan publik | **Ciri-ciri:**<br>1. Komersial tonjolkan diskon<br>2. Nonkomersial ajak peduli sosial | Komersial: "Diskon 25%!"<br>Layanan: "Hemat Air!" |\n| Persuasif vs Imperatif | **Perbedaan:**<br>1. Persuasif: ajakan sukarela<br>2. Imperatif: perintah/larangan | **Ciri-ciri:**<br>1. Persuasif: "Yuk", "Mari", "Ayo"<br>2. Imperatif: "-lah", "Jangan" (!) | Persuasif: "Yuk baca!"<br>Imperatif: "Buanglah!" |',
        ],
        formulasOrRules: [
          'Unsur Iklan: Produk, Keunggulan, Harga, Kontak. Poster: Topik → Kalimat → Gambar.',
        ],
        keyExamples: [
          '"Mari donor darah!" = Persuasif; "Jangan buang sampah!" = Imperatif.',
        ],
        thinkingPattern:
          'Kalimat berirama = Slogan; Gambar tempel = Poster; Yuk/Mari = Persuasif; -lah/Jangan = Imperatif.',
        speechText:
          'Bab dua membahas Iklan, Slogan, dan Poster. Iklan komersial mencari laba, nonkomersial layanan sosial. Slogan kalimat pendek mudah diingat, poster plakat bergambar mencolok. Persuasif memakai yuk atau mari, imperatif memakai akhiran lah atau kata jangan.',
      },
      {
        id: 'bind-4',
        chapterTitle: 'Bab 3: Artikel Ilmiah Populer, Fakta–Opini & Data',
        summaryPoints: [
          '**Tabel 3: Artikel Ilmiah Populer, Fakta–Opini, Gaya Bahasa & Data**\n| Konsep | Pengertian & Perbedaan | Ciri-Ciri & Penanda | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Artikel Ilmiah Populer | Tulisan ilmu bahasa ringan. | **Ciri-ciri:**<br>1. Fakta riset nyata & objektif<br>2. Bahasa komunikatif tak kaku<br>3. Judul–Awal–Isi–Penutup | Artikel majalah remaja bahaya kurang tidur |\n| Fakta vs Opini | **Perbedaan:**<br>1. Fakta: nyata bisa dibuktikan<br>2. Opini: pendapat pribadi | **Ciri-ciri:**<br>1. Fakta: angka, data, tanggal<br>2. Opini: sebaiknya, menurut | Fakta: "40% sisa pangan."<br>Opini: "Sebaiknya sarapan." |\n| Perbandingan vs Analogi | **Perbedaan:**<br>1. Perbandingan: 2 hal setara<br>2. Analogi: kias 2 hal berbeda | **Ciri-ciri:**<br>1. Perbandingan: "lebih...daripada"<br>2. Analogi: "ibarat", "bagaikan" | "Buku lebih tenang daripada gawai" vs "Otak ibarat CPU" |\n| Data & Makna Kata | Teknik riset & relasi kata. | **Cara Kumpul Data:**<br>1. Wawancara (lisan) · 2. Kuesioner (angket)<br>3. Studi pustaka (baca referensi) | Sinonim siswa = peserta didik;<br>Antonim inklusif = eksklusif |',
        ],
        formulasOrRules: [
          '"daripada" = Perbandingan · "ibarat/bagaikan" = Analogi · Angka = Fakta · "sebaiknya" = Opini.',
        ],
        keyExamples: [
          'Kumpulkan pendapat siswa tertulis sekaligus = Kuesioner (angket).',
        ],
        thinkingPattern:
          'Sejenis ("daripada") = Perbandingan; Beda jenis ("ibarat") = Analogi; Angket tertulis = Kuesioner.',
        speechText:
          'Bab tiga membahas Artikel Ilmiah Populer. Cirinya berdasarkan riset dengan bahasa komunikatif. Fakta memuat angka nyata, opini memakai kata sebaiknya atau menurut. Perbandingan memakai lebih daripada, analogi memakai ibarat atau bagaikan. Data dikumpulkan lewat wawancara, kuesioner, dan studi pustaka.',
      },
    ],
  },

  'bahasa-inggris': {
    subjectId: 'bahasa-inggris',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · English Grade 8 · TA 2026/2027',
    overview:
      'Grade 8 CP Fase D & ATP Sem 1 (English for Nusantara, Erlangga, Ruangguru, Zenius): Recount & Simple Past, Narrative & Past Continuous, Short Message–Quantifiers, Procedure & Greeting Card.',
    sources: [
      {
        title: 'Buku Siswa English for Nusantara SMP/MTs Kelas VIII (Ika Lestari Damayanti, dkk.)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Perbedaan Countable Noun dan Uncountable Noun Beserta Quantifiers',
        publisher: 'Ruangguru Blog & Buku Pendamping Erlangga',
        url: 'https://www.ruangguru.com/blog/countable-noun-dan-uncountable-noun',
      },
      {
        title: 'Simple Past, Narrative, Recount, Greeting Card & Procedure Text Kelas 8',
        publisher: 'Ruangguru Blog & Zenius Blog',
        url: 'https://www.ruangguru.com/blog/mengenal-greeting-card-dan-contohnya',
      },
    ],
    sections: [
      {
        id: 'bing-1',
        chapterTitle: 'Ch. 1: Celebrating Independence Day (Recount & Simple Past)',
        summaryPoints: [
          '**Table 1: Recount Text Structure & Simple Past Tense Rules**\n| Topic | Definition & Purpose | Structure / Grammar Rules | Exam Examples |\n| --- | --- | --- | --- |\n| Recount Text | Text retelling real past events in order. | **Structure:**<br>1. Orientation (who, when, where)<br>2. Record of Events (ordered events)<br>3. Reorientation (personal closing) | Independence Day games story at school |\n| Simple Past (Verbal) | Completed actions in the past time. | **Rules:**<br>1. (+) S + V2 (-ed / irregular)<br>2. (-) S + did not (didn\'t) + V1<br>3. (?) Did + S + V1? | (+) We joined sack race.<br>(-) He didn\'t win.<br>(?) Did you watch? |\n| Nominal & Connectors | Past states & sequence time words. | **Rules:**<br>1. I/He/She/It + was; You/We/They + were<br>2. Time order: First, Then, Finally | "The parade was lively."<br>"First, we lined up..." |',
        ],
        formulasOrRules: [
          'Simple Past Trap: After "didn\'t" or "Did", ALWAYS return verb to base V1, never V2!',
        ],
        keyExamples: [
          '"She didn\'t bring her flag" (NOT brought); "First... Finally..." marks Recount order.',
        ],
        thinkingPattern:
          'Recount = real past story (Orientation–Events–Reorientation); negative always uses "didn\'t + V1".',
        speechText:
          'Chapter one covers Recount Text and Simple Past Tense. Recount retells real past events through Orientation, Record of Events, and Reorientation. Positive verbs use Verb two, while negative and question forms return to Verb one after didn\'t or Did.',
      },
      {
        id: 'bing-2',
        chapterTitle: 'Ch. 2: Kindness Begins With Me (Narrative, Past Cont. & Opinions)',
        summaryPoints: [
          '**Table 2: Narrative Text, Past Continuous & Opinion Expressions**\n| Topic | Definition & Purpose | Structure / Key Patterns | Exam Examples |\n| --- | --- | --- | --- |\n| Narrative Text | Imaginative story teaching moral values. | **Structure:**<br>1. Orientation (characters & setting)<br>2. Complication (problem/conflict)<br>3. Resolution (problem solved)<br>4. Coda (moral lesson) | Ugly Duckling / Elephant & Friends (kindness) |\n| Past Continuous | Action in progress at a past moment. | **Rules:**<br>1. S + was/were + V-ing<br>2. Paired with "when/while" + Simple Past | "I was reading when the bell rang." |\n| Opinion Expressions | Asking, giving, or doubting opinions. | **Types:**<br>1. Ask: What do you think / How do you feel?<br>2. Give: In my opinion / I think...<br>3. Doubt: I\'m not sure / I disagree | "In my opinion, trees help us."<br>"I\'m not sure about banning straws." |',
        ],
        formulasOrRules: [
          'Narrative vs Recount: Narrative has Complication & Moral Value; Recount tells real ordered events.',
        ],
        keyExamples: [
          '"How do you feel about the trip?" = Ask opinion; "I\'m not sure" = Doubt/hesitation.',
        ],
        thinkingPattern:
          'Conflict = Complication; Moral = Coda; Ongoing past = was/were + V-ing; Doubt = "I\'m not sure".',
        speechText:
          'Chapter two covers Narrative Text, Past Continuous, and Opinions. Narrative includes Orientation, Complication, Resolution, and Coda. Past Continuous uses was or were plus Verb-ing. Opinions include asking, giving, agreeing, and expressing doubt.',
      },
      {
        id: 'bing-3',
        chapterTitle: 'Ch. 3A: Short Messages, Shopping Lists & Quantifiers',
        summaryPoints: [
          '**Table 3: Short Message Elements, Noun Types & Quantifiers**\n| Topic | Definition & Purpose | Rules & Key Markers | Exam Examples |\n| --- | --- | --- | --- |\n| Short Messages | Brief text to inform or remind. | **Elements:**<br>1. Top: Receiver ("To:/Hi...")<br>2. Body: remind / postponed (moved)<br>3. Promise: S + will ("I\'ll") + V1<br>4. Bottom: Sender name | "Hi Dika, moved... I\'ll come. — Citra" |\n| Countable vs Uncountable | **Differences:**<br>1. Countable: 1-2-3 (-s/-es)<br>2. Uncountable: mass/liquid | **Rules:**<br>1. Countable: "How many" / "There are"<br>2. Uncountable: "How much" / "There is"<br>3. 1 dozen = 12 items | Countable: eggs<br>Uncountable: oil, flour |\n| Some, Any & Partitives | Quantifiers & container units. | **Rules:**<br>1. Some: positive (+) ONLY<br>2. Any: (-) & questions (?) ONLY<br>3. Partitives: a [unit] of [noun] | "Some sugar."<br>"Any eggs?"<br>a loaf of bread |',
        ],
        formulasOrRules: [
          '(+) = some · (-)/(?) = any · Countable = How many / There are · Uncountable = How much / There is.',
        ],
        keyExamples: [
          '"How many bottles of milk? We don\'t have any." Flour, sugar, butter, eggs → bake cake.',
        ],
        thinkingPattern:
          'Top = Receiver, Bottom = Sender; check (+) vs (-)/(?) before choosing "some" or "any".',
        speechText:
          'Chapter three A covers Short Messages and Quantifiers. Short messages show receiver at the top, purpose and will future promise in the middle, and sender at the bottom. Use How many with countable nouns, How much with uncountable nouns, some in positives, and any in negatives or questions.',
      },
      {
        id: 'bing-4',
        chapterTitle: 'Ch. 3B: Procedure Text (Udeng Pacul Gowang) & Greeting Cards',
        summaryPoints: [
          '**Table 4: Procedure Text Structure & Greeting Card Functions**\n| Topic | Definition & Cultural Value | Structure & Key Rules | Sidoarjo & SAS Examples |\n| --- | --- | --- | --- |\n| Procedure Text | Ordered steps to make things. | **Structure:**<br>1. Goal ("How to Make...")<br>2. Materials (items + quantities)<br>3. Steps (V1 imperative + order) | "First, fold..."<br>"Finally, let dry." |\n| Udeng Pacul Gowang | Sidoarjo batik headwear. | **Meaning:**<br>1. Pacul shape = hard work<br>2. Downward tip = humility | Batik cloth, hardboard, scissors, glue |\n| Greeting Cards | Card for wishes or congrats. | **Structure & Types:**<br>1. Receiver ("Dear...") → Body → Sender<br>2. Win = Congrats; Sick = Get well soon | "Dear Grandma... Bless you... Love, Sarah" |',
        ],
        formulasOrRules: [
          'Procedure Steps MUST start with Base Verb (V1: Fold, Cut), never V-ing. "Finally" = last step.',
        ],
        keyExamples: [
          '"May God bless you with happiness" = sincere wish; Sick friend → "Get well soon!"',
        ],
        thinkingPattern:
          'Procedure = Goal + Materials + Steps (V1). Greeting card = Dear [Receiver] → Wish → [Sender].',
        speechText:
          'Chapter three B covers Procedure Text and Greeting Cards. Procedure text uses Goal, Materials, and imperative Steps starting with Verb one. Udeng Pacul Gowang from Sidoarjo symbolizes hard work and humility. Greeting cards include Receiver, Body with a wish, and Sender.',
      },
    ],
  },

  'bahasa-jawa': {
    subjectId: 'bahasa-jawa',
    curriculumTag: 'Mulok Provinsi Jawa Timur & Arahan Disdikbud Kab. Sidoarjo · TA 2026/2027',
    overview:
      'Ringkasan CP/ATP Mulok Jawa Timur (Kirtya Basa VIII, Modul Sidoarjo, Javanologi UNS): Pawarta & Ukara Tanduk–Tanggap, Macapat Pangkur, Basa Rinengga, sarta Aksara Jawa Sriwedari.',
    sources: [
      {
        title: 'Buku Kirtya Basa Kanggo SMP/MTs Kelas VIII (Kurikulum Muatan Lokal Jawa Timur)',
        publisher: 'Dinas Pendidikan Provinsi Jawa Timur & Modul Kab. Sidoarjo',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Tembang Macapat Pangkur: Paugeran, Watak, dan Maknanya',
        publisher: 'Pusat Studi Javanologi UNS',
        url: 'https://javanologi.uns.ac.id/2023/03/21/tembang-macapat-pangkur/',
      },
      {
        title: 'Pedoman Ejaan Aksara Jawa Wewaton Sriwedari & Ukara Tanduk-Tanggap',
        publisher: 'Ruangguru Blog & Kajian Bahasa Jawa Jatim',
        url: 'https://www.ruangguru.com/blog',
      },
    ],
    sections: [
      {
        id: 'bjw-1',
        chapterTitle: 'Bab 1: Pawarta, Ariwarti–Kalawarti & Ukara Tanduk–Tanggap',
        summaryPoints: [
          '**Tabel 1: Pawarta, Media Cithak, 5W+1H & Ukara Tanduk–Tanggap**\n| Materi | Pangerten & Bedane | Ciri-Ciri & Aturan Baku | Tuladha Soal SAS |\n| --- | --- | --- | --- |\n| Pawarta & 5W+1H | Cathetan prastawa nyata kang diwartakake. | **Ciri & Struktur:**<br>1. Faktual, objektif (tanpa opini), aktual<br>2. Irah-irahan → Teras (paragraf 1) → Surasa<br>3. Geneya (Why) = sebab; Kepriye = proses | "Udan deres saengga ambruk" → Geneya (Why) |\n| Ariwarti vs Kalawarti | **Bedane Media:**<br>1. Ariwarti: terbit saben dina<br>2. Kalawarti: terbit berkala (minggon) | **Ciri-ciri:**<br>1. Ariwarti = koran harian<br>2. Kalawarti = majalah basa Jawa | Ariwarti: Jawa Pos, Surya;<br>Kalawarti: Jaya Baya |\n| Ukara Tanduk vs Tanggap | **Bedane Ukara:**<br>1. Tanduk (Aktif): jejer nindakake kerja<br>2. Tanggap (Pasif): jejer dadi sasaran | **Titikan Wasesa:**<br>1. Tanduk: anuswara (m-, n-, ny-, ng-)<br>2. Tanggap: di-, dak-, kok-, seselan -in- | Tanduk: "Ibu nyapu latar"<br>Tanggap: "Buku diwaca adhik" |',
        ],
        formulasOrRules: [
          'Tanduk → Tanggap: Lesan dadi Jejer · Anuswara (maca/tulis) ganti di- (diwaca) utawa -in- (tinulis).',
        ],
        keyExamples: [
          '"Adhik maca buku" → Tanggap: "Buku diwaca adhik"; "tinulis" = seselan -in- (Tanggap).',
        ],
        thinkingPattern:
          'Ariwarti = saben dina; Teras = paragraf awal; m-/n-/ny-/ng- = Tanduk; di-/dak-/kok-/-in- = Tanggap.',
        speechText:
          'Bab siji ngrembug Pawarta lan Ukara Tanduk Tanggap. Pawarta wajib faktual, objektif, lan aktual. Ariwarti terbit saben dina lan kalawarti berkala. Ukara tanduk nganggo anuswara m, n, ny, ng, dene tanggap nganggo di, dak, kok, utawa seselan in.',
      },
      {
        id: 'bjw-2',
        chapterTitle: 'Bab 2A: Tembang Macapat Pangkur & Teknik Nggancarake',
        summaryPoints: [
          '**Tabel 2A: Paugeran Pangkur, Watak, Isi & Nggancarake Tembang**\n| Materi Pangkur | Pangerten Resmi | Paugeran / Aturan Baku | Tuladha Soal SAS |\n| --- | --- | --- | --- |\n| Paugeran Pangkur | 3 aturan baku tembang (Serat Wulangreh). | **Paugeran:**<br>1. Guru Gatra: 7 larik saben sapada<br>2. Guru Wilangan: 8, 11, 8, 7, 12, 8, 8<br>3. Guru Lagu: a, i, u, a, u, a, i | Gabungan: 8a, 11i, 8u, 7a, 12u, 8a, 8i |\n| Watak & Pitutur | Sipat tembang lan amanat Serat Wulangreh. | **Ciri-ciri:**<br>1. Watak: sereng, gagah, pitutur luhur<br>2. Piwulang: nyingkiri hawa nepsu ala | Karya Sri Susuhunan Pakubuwana IV |\n| Nggancarake | Ngowahi tembang dadi prosa gancaran. | **Aturan:**<br>1. Owahi wangun pupuh dadi paragraf<br>2. Ora kena ngowahi makna asline | Nggancarake = parafrase supaya gampang dipahami |',
        ],
        formulasOrRules: [
          'Apalan Mutlak Pangkur: 7 gatra = 8a – 11i – 8u – 7a – 12u – 8a – 8i · Watak: sereng & pitutur.',
        ],
        keyExamples: [
          'Nggancarake = ngowahi tembang macapat dadi prosa gancaran tanpa ngowahi maknane.',
        ],
        thinkingPattern:
          'Apalna angka Pangkur 8a-11i-8u-7a-12u-8a-8i; gatra kaping 5 mesthi 12u; gancaran = prosa.',
        speechText:
          'Bab loro A ngrembug Tembang Pangkur. Paugerane pitung gatra yaiku 8a, 11i, 8u, 7a, 12u, 8a, 8i kanthi watak sereng gagah pitutur luhur. Nggancarake tegese ngowahi tembang dadi prosa tanpa ngowahi maknane.',
      },
      {
        id: 'bjw-3',
        chapterTitle: 'Bab 2B: Basa Rinengga (Tembung Garba, Entar & Saroja)',
        summaryPoints: [
          '**Tabel 2B: Jenis Basa Rinengga kanggo Kaendahan Teks Jawa**\n| Jenis Tembung | Pangerten & Fungsi | Ciri-Ciri & Aturan | Tuladha Wajib SAS |\n| --- | --- | --- | --- |\n| Tembung Garba | Gabungan 2 tembung dadi 1 ngurangi wanda. | **Rumus Sandhi:**<br>1. prapteng = prapta + ing (teka ing)<br>2. narendra = nara + endra (ratu)<br>3. ratwagung = ratu + agung | "narendra" asale saka nara + endra |\n| Tembung Entar | Tembung kang nduweni teges kiasan. | **Ciri-ciri:**<br>1. Ora kena ditegesi lugas/harfiah<br>2. Nggambarake watak kanthi alus | Dawa tangane = seneng nyolong;<br>Lurus lakune = jujur |\n| Tembung Saroja | Rong tembung padha tegese digandheng. | **Ciri-ciri:**<br>1. Nguatake makna bebarengan<br>2. Lumrah kanggo muji utawa crita | Adi luhung, gagah prakosa, mukti wibawa |',
        ],
        formulasOrRules: [
          'Garba = cekak wanda (prapteng, narendra) · Entar = kiasan (dawa tangane) · Saroja = padha tegese (adi luhung).',
        ],
        keyExamples: [
          'prapteng = prapta + ing; dawa tangane = Entar; gagah prakosa = Saroja.',
        ],
        thinkingPattern:
          'Digabung cekak = Garba; Teges kiasan = Entar; Rong tembung padha tegese = Saroja.',
        speechText:
          'Bab loro B ngrembug Basa Rinengga. Tembung garba nggabung rong tembung kaya prapteng saka prapta ing lan narendra saka nara endra. Tembung entar teges kiasan kaya dawa tangane, dene saroja nggandheng rong tembung padha tegese kaya gagah prakosa.',
      },
      {
        id: 'bjw-4',
        chapterTitle: 'Bab 3: Wewaton Panulisan Aksara Jawa (Ejaan Sriwedari)',
        summaryPoints: [
          '**Tabel 3: Kaidah Baku Aksara Jawa Wewaton Sriwedari**\n| Kaidah Sriwedari | Aksara / Sandhangan | Aturan Baku Penulisan | Tuladha Soal SAS |\n| --- | --- | --- | --- |\n| Ganten "re" / "le" | ꦉ (Pa Cerek)<br>ꦊ (Nga Lelet)<br>꧀ꦭꦼ (Pas. La Pepet) | **Aturan:**<br>1. Ra (ꦫ) ora kena dipepet → ganti ꦉ<br>2. La (ꦭ) ora kena dipepet → ganti ꦊ<br>3. Yen mati sigeg → nganggo ꧀ꦭꦼ | rega (ꦉꦒ), reresik (ꦉꦉꦱꦶꦏ꧀), lemah (ꦊꦩꦃ), mangan lemper |\n| Wyanjana & Panjingan | ꦽ (Keret) · ꦿ (Cakra)<br>ꦾ (Pengkal) · ꧀ꦮ/꧀ꦭ | **Aturan:**<br>1. Keret (ꦽ): konsonan rangkap + "re"<br>2. Cakra (ꦿ) = +ra · Pengkal (ꦾ) = +ya<br>3. Panjingan ꧀ꦮ/꧀ꦭ = +wa/+la | sregep (ꦱꦽꦒꦼꦥ꧀), krama (ꦏꦿꦩ), swara (ꦱ꧀ꦮꦫ), klapa (ꦏ꧀ꦭꦥ) |\n| Na + Ca/Ja & Angka | ꦚ꧀ꦕ (nya+ca) · ꦚ꧀ꦗ<br>꧐–꧙ diapit ꧇ ... ꧇ | **Aturan:**<br>1. Na mati ketemu Ca/Ja → malih Nya (ꦚ)<br>2. Angka Jawa wajib diapit ꧇...꧇ | kanca (ꦏꦚ꧀ꦕ), banjir (ꦧꦚ꧀ꦗꦶꦂ);<br>Taun 2026 (꧇꧒꧐꧒꧖꧇) |',
        ],
        formulasOrRules: [
          '3 Jebakan Sriwedari: "re/le" = ꦉ/ꦊ (aja ꦫꦼ/ꦭꦼ) · Na+Ca/Ja = ꦚ꧀ꦕ/ꦚ꧀ꦗ · Angka diapit ꧇...꧇.',
        ],
        keyExamples: [
          'Dwipurwa: "reresik" = ꦉꦉꦱꦶꦏ꧀; "lelara" = ꦊꦭꦫ; "banjir" = ꦧꦚ꧀ꦗꦶꦂ.',
        ],
        thinkingPattern:
          'Aja milih Ra/La dipepet; kanca/panci/banjir nganggo Nya (ꦚ); angka diapit pada pangkat.',
        speechText:
          'Bab telu ngrembug Wewaton Sriwedari. Ra lan La ora kena dipepet nanging ganti Pa Cerek lan Nga Lelet, dene sregep nganggo Keret. Na ketemu Ca utawa Ja malih dadi Nya kaya kanca lan banjir. Angka Jawa wajib diapit pada pangkat.',
      },
    ],
  },

  btq: {
    subjectId: 'btq',
    curriculumTag: 'Mulok Wajib BTQ Disdikbud Kab. Sidoarjo · Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP/ATP Mulok BTQ Sidoarjo 2026/2027 (Modul BTQ, Kemenag RI, Detik Edu/Hikmah): 5 Area Makharijul Huruf, Mad Thabi\'i & 13 Mad Far\'i, serta Ilmu Imla\' & Rasm Utsmani.',
    sources: [
      {
        title: 'Modul Muatan Lokal BTQ Kelas VIII Kab. Sidoarjo & Pedoman Tajwid Kemenag RI',
        publisher: 'MGMP BTQ Sidoarjo & Kemenag RI',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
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
    ],
    sections: [
      {
        id: 'btq-1',
        chapterTitle: 'Bab 1: Makharijul Huruf (5 Area Utama & Rincian Huruf)',
        summaryPoints: [
          '**Tabel 1: 5 Area Makhraj Ibnu al-Jazari, Sub-Area & Ciri Suara**\n| Area Makhraj | Pengertian & Letak | Pembagian & Huruf Anggota | Ciri Suara & Contoh |\n| --- | --- | --- | --- |\n| Al-Jauf & Al-Halq | Rongga mulut & tenggorokan. | **Pembagian:**<br>1. Al-Jauf (rongga): ا و ي (mad)<br>2. Aqshal Halq (pangkal): ء هـ<br>3. Wasathul (tengah): ع ح · Adnal: غ خ | Al-Jauf bebas; Al-Halq lewat tekak |\n| Al-Lisan (Ujung Lidah) | Ujung lidah temu gusi/gigi. | **Pembagian:**<br>1. Dzalqiyah (ل ن ر): gusi atas<br>2. Nath\'iyah (ط د ت): PANGKAL gigi atas<br>3. Litsawiyah (ظ ذ ث): UJUNG gigi atas<br>4. Asaliyah (ص س ز): gigi bawah | Ra bergetar; Asaliyah desis; Shad tebal |\n| Syafatain & Khaisyum | Dua bibir & rongga hidung. | **Perbedaan:**<br>1. ف: bibir bawah + gigi atas<br>2. ب م: bibir rapat · و: monyong<br>3. Khaisyum: dengung ghunnah | Ghunnah Nun/Mim tasydid dengung hidung |',
        ],
        formulasOrRules: [
          'Ujung Lidah: Dzalqiyah (ل ن ر) · Nath\'iyah (ط د ت = pangkal) · Litsawiyah (ظ ذ ث = ujung) · Asaliyah (ص س ز = desis).',
        ],
        keyExamples: [
          'ف = bibir bawah + gigi atas; و = bibir memonyong; ص = Asaliyah tebal (isti\'la).',
        ],
        thinkingPattern:
          'Nath\'iyah (ط د ت) pangkal gigi atas, Litsawiyah (ظ ذ ث) ujung gigi atas, Asaliyah (ص س ز) desis.',
        speechText:
          'Bab satu BTQ membahas Makharijul Huruf lima area. Al-Jauf di rongga mulut, Al-Halq di tenggorokan. Di ujung lidah ada Dzalqiyah lam nun ra, Nath\'iyah tha dal ta pangkal gigi, Litsawiyah zha dzal tsa ujung gigi, dan Asaliyah shad sin zay berdesis. Bibir untuk fa, ba, mim, wawu, dan Al-Khaisyum untuk dengung.',
      },
      {
        id: 'btq-2',
        chapterTitle: 'Bab 2A: Mad Thabi\'i & Cabang Mad Far\'i (Hamzah & Waqaf)',
        summaryPoints: [
          '**Tabel 2A: Mad Thabi\'i & Cabang Mad Far\'i (Pertemuan Hamzah/Waqaf)**\n| Nama Mad | Pengertian & Perbedaan | Syarat & Panjang Harakat | Contoh Lafaz SAS |\n| --- | --- | --- | --- |\n| Mad Thabi\'i (Asli) | Pemanjangan alami 2 harakat. | **Syarat:** Fathah+ا · Kasrah+يْ · Dhammah+وْ | قَالَ · قِيْلَ · يَقُوْلُ |\n| Muttasil vs Munfasil | **Perbedaan:**<br>1. Wajib Muttasil: mad+ء 1 KATA<br>2. Jaiz Munfasil: mad+ء 2 KATA | **Panjang:**<br>1. Wajib Muttasil: 4–5 harakat<br>2. Jaiz Munfasil: 2, 4, 5 harakat | Wajib: جَاۤءَ, السَّمَاۤءُ<br>Jaiz: يٰٓاَيُّهَا |\n| Aridh, Iwadh, Badal | Mad waqaf atau ganti hamzah. | **Panjang:**<br>1. Aridh: +waqaf (2/4/6) · Iwadh: fathatain (2)<br>2. Badal: ganti hamzah sukun (2) | Aridh: يَعْلَمُوْنَ<br>Iwadh: عَلِيْمًا حَكِيْمًا |\n| Shilah, Lin, Tamkin | Ha dhamir, وْ/يْ & tasydid ya. | **Aturan:**<br>1. Shilah Qashirah (2) vs Thawilah (4–5)<br>2. Lin: fathah+وْ/يْ (2/4/6) · Tamkin: يِّ+يْ (2) | Shilah: لَهٗ · بِهٖۤ اَنَّ<br>Lin: خَوْفٍ · حُيِّيْتُمْ |',
        ],
        formulasOrRules: [
          '13 Mad Far\'i muncul sebab hamzah, sukun, atau tasydid. Muttasil = 1 kata; Munfasil = 2 kata.',
        ],
        keyExamples: [
          'جَاۤءَ = Wajib Muttasil (4–5 harakat); يٰٓاَيُّهَا = Jaiz Munfasil; اٰمَنُوْا = Badal.',
        ],
        thinkingPattern:
          '1 kata = Muttasil, 2 kata = Munfasil; Fathatain waqaf = Iwadh; Fathah+wawu/ya sukun waqaf = Lin.',
        speechText:
          'Bab dua A membahas Mad Thabi\'i dua harakat dan cabang Mad Far\'i. Wajib Muttasil bertemu hamzah satu kata, Jaiz Munfasil di dua kata. Aridh lissukun saat waqaf, Iwadh fathatain waqaf, Badal ganti hamzah, serta Shilah, Lin, dan Tamkin.',
      },
      {
        id: 'btq-3',
        chapterTitle: 'Bab 2B: Mad Lazim (Kilmi–Harfi) & Fawatihus Suwar',
        summaryPoints: [
          '**Tabel 2B: Hukum Mad Lazim (6 Harakat) & Huruf Pembuka Surah**\n| Nama Mad | Pengertian & Perbedaan | Syarat & Panjang Baca | Contoh Lafaz SAS |\n| --- | --- | --- | --- |\n| Lazim Kilmi | **Perbedaan:**<br>1. Mutsaqqal: +TASYDID 1 kata<br>2. Mukhaffaf: +SUKUN tak tasydid | **Panjang:**<br>1. Keduanya wajib 6 harakat<br>2. Mukhaffaf hanya di Q.S. Yunus | Mutsaqqal: وَلَا الضَّالِّيْنَ<br>Mukhaffaf: اٰلْـٰٔنَ |\n| Lazim Harfi | **Perbedaan:**<br>1. Mutsaqqal: 3 huruf + IDGHAM<br>2. Mukhaffaf: 3 huruf TANPA idgham | **Panjang:**<br>1. Huruf نَقَصَ عَسَلُكُمْ<br>2. Wajib dibaca 6 harakat | Mutsaqqal: الٓمٓ<br>Mukhaffaf: قٓ, نٓ |\n| Harfi Thabi\'i | Huruf pembuka ejaan 2 huruf. | **Ciri-ciri:**<br>1. Huruf حَيٌّ طَهُرَ (ح ي ط هـ ر)<br>2. Dibaca ringan 2 harakat | حٰمٓ · طٰهٰ |',
        ],
        formulasOrRules: [
          'Fawatihus Suwar: حَيٌّ طَهُرَ = 2 harakat · نَقَصَ عَسَلُكُمْ = 6 harakat.',
        ],
        keyExamples: [
          'وَلَا الضَّالِّيْنَ = Mutsaqqal Kilmi; اٰلْـٰٔنَ = Mukhaffaf Kilmi; قٓ/نٓ = Mukhaffaf Harfi.',
        ],
        thinkingPattern:
          'Tasydid di kata = Mutsaqqal Kilmi; اٰلْـٰٔنَ = Mukhaffaf Kilmi; Hayyun Thahura = 2 harakat.',
        speechText:
          'Bab dua B membahas Mad Lazim enam harakat. Mutsaqqal Kilmi bertemu tasydid, Mukhaffaf Kilmi lafaz al-ana. Mutsaqqal Harfi ber-idgham seperti lam pada alif lam mim, Mukhaffaf Harfi seperti qaf dan nun enam harakat, sedangkan hayyun thahura dua harakat.',
      },
      {
        id: 'btq-4',
        chapterTitle: 'Bab 3: Ilmu Imla\', Rasm Utsmani, Bentuk Ta & Alif Lam',
        summaryPoints: [
          '**Tabel 3: Metode Imla\', Rasm Utsmani, Khat Naskhi, Ta & Alif Lam**\n| Konsep | Pengertian & Perbedaan | Ciri & Aturan Baku | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Imla\' & Rasm | Kaidah tulis & standar mushaf. | **Ciri-ciri:**<br>1. Imla\' cegah salah harakat<br>2. Rasm dibakukan Utsman r.a. | Standar penulisan mushaf Al-Qur\'an |\n| 4 Metode Imla\' | Tahapan latihan tulis Arab. | **Pembagian:**<br>1. Manqul: salin · 2. Mandzur: tutup<br>3. Istima\'i: dikte · 4. Ikhtibari: ujian | Tes akhir semester tulis = Ikhtibari |\n| Putus Kiri & Tembus | Sambung & ekor Khat Naskhi. | **Aturan:**<br>1. 6 putus kiri: ا د ذ ر ز و<br>2. Tembus: ج ح خ ر ز س ش ص ض ع غ ق ل م ن ي | Tembus bawah: ج ح خ ر ز س |\n| Ta & Alif Lam | **Perbedaan:**<br>1. ة waqaf "h"; ت tetap "t"<br>2. Qamariyah sukun; Syamsiyah tasydid | **Ciri-ciri:**<br>1. رَحْمَةٌ → rahmah; بِنْتٌ → bint<br>2. Qamariyah: الْ · Syamsiyah: tasydid | الْقَمَرُ (Qamariyah)<br>الشَّمْسُ (Syamsiyah) |',
        ],
        formulasOrRules: [
          '6 Putus Kiri: ا د ذ ر ز و · Ta Marbuthah (ة) waqaf "h" · Syamsiyah tasydid.',
        ],
        keyExamples: [
          'Menulis dari dikte guru = Imla\' Istima\'i; Evaluasi akhir semester = Ikhtibari.',
        ],
        thinkingPattern:
          'Manqul=salin, Mandzur=lihat tutup, Istima\'i=dikte, Ikhtibari=ujian; 6 putus kiri=ا د ذ ر ز و.',
        speechText:
          'Bab tiga membahas Ilmu Imla dan Rasm Utsmani. Empat metodenya: Manqul menyalin, Mandzur melihat lalu tutup, Istima\'i dikte lisan, dan Ikhtibari ujian akhir. Enam huruf putus kiri adalah alif, dal, dzal, ra, zay, wawu. Ta marbuthah saat waqaf berbunyi ha sukun, dan Alif Lam Syamsiyah ditandai tasydid.',
      },
    ],
  },

  informatika: {
    subjectId: 'informatika',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Informatika Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, Erlangga, IGI, Ruangguru, Zenius): 8 Elemen & Analisis Data, 4 Pilar BK–Fungsi–Himpunan, Bilangan Digital–Stack/Queue, TIK–CPU–Jaringan.',
    sources: [
      {
        title: 'Buku Resmi Informatika untuk SMP/MTs Kelas VIII Edisi Revisi (Bambang Subeno, Iman Budiman, Des Erita Fenti)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-viii-edisi-revisi',
      },
      {
        title: 'Logika Biner, Sistem Bilangan & Arsitektur CPU Informatika Kelas 8',
        publisher: 'Ikatan Guru Indonesia (IGI) & Buku Pendamping Erlangga',
        url: 'https://s.igi.or.id/karya/detail/330/burung-komputasi-logika-biner-arsitektur-cpu-informatika-kelas-8-semester-1-814e4c',
      },
      {
        title: 'Materi Berpikir Komputasional, Himpunan, & Jaringan Komputer SMP',
        publisher: 'Ruangguru Blog & Zenius Blog',
        url: 'https://www.zenius.net/blog',
      },
    ],
    sections: [
      {
        id: 'inf-1',
        chapterTitle: 'Bab 1: 8 Elemen Informatika & Analisis Data (Spreadsheet)',
        summaryPoints: [
          '**Tabel 1: Elemen Informatika & Teknik Analisis Data Edisi Revisi**\n| Konsep | Pengertian & Ruang Lingkup | Ciri-Ciri & Rumus Kunci | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| 8 Elemen Informatika | Pilar keilmuan informatika SMP. | **Pembagian:**<br>1. BK (Komputasional) & TIK<br>2. SK (Sistem Komp.) & JKI (Jaringan)<br>3. AD (Analisis Data) & AP (Algoritma)<br>4. DSI (Dampak Sosial) & PLB | Kajian prosesor, RAM, dan OS = elemen Sistem Komputer (SK) |\n| Analisis Data & Sel | Mengolah tabel pada lembar kerja. | **Ciri & Fungsi:**<br>1. Sel: pertemuan baris dan kolom<br>2. VLOOKUP/HLOOKUP: cari data tabel<br>3. SUMIF/COUNTIF: ringkas bersyarat<br>4. Grafik: visualisasi tren data | Kotak perpotongan kolom-baris = Sel |\n| Filter & Sortir Data | Menyaring baris data sesuai kriteria. | **Tahapan:**<br>1. Pilih rentang sel (Range)<br>2. Aktifkan Filter atau Sortir<br>3. Tarik simpulan visualisasi | Menyaring nilai siswa ≥ 80 dari tabel kelas VIII |',
        ],
        formulasOrRules: [
          'Spreadsheet: Sel = Baris × Kolom · VLOOKUP = cari tabel · SUMIF = jumlahkan sesuai syarat.',
        ],
        keyExamples: [
          'Elemen yang mengkaji perangkat keras (CPU/RAM) dan OS = Sistem Komputer (SK).',
        ],
        thinkingPattern:
          'Cari tabel = VLOOKUP, Ringkas syarat = SUMIF, Kotak baris×kolom = Sel, Hardware+OS = SK.',
        speechText:
          'Bab satu membahas delapan elemen Informatika dan Analisis Data. Sistem Komputer mengkaji perangkat keras dan OS. Pada spreadsheet, sel pertemuan baris dan kolom, VLOOKUP mencari data, SUMIF meringkas bersyarat, dan grafik memvisualisasikan tren.',
      },
      {
        id: 'inf-2',
        chapterTitle: 'Bab 2A: Berpikir Komputasional (4 Pilar), Fungsi & Himpunan',
        summaryPoints: [
          '**Tabel 2A: 4 Pilar Berpikir Komputasional, Fungsi & Himpunan**\n| Konsep | Pengertian Resmi | Ciri & Aturan Baku | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| 4 Pilar BK | Pendekatan sistematis pecahkan masalah. | **Pembagian:**<br>1. Dekomposisi: pecah masalah besar<br>2. Pola: temukan keteraturan berulang<br>3. Abstraksi: buang detail tak perlu<br>4. Algoritma: langkah urut logis | Bagi tim panitia = Dekomposisi;<br>Denah tanpa warna = Abstraksi |\n| Fungsi Pemetaan | Relasi tepat 1 output per input. | **Aturan:**<br>1. Input tak boleh bercabang dua<br>2. Berantai g(f(x)): hitung f(x) dulu | f(x)=3x-2, g(y)=y+5; x=4 → f(4)=10 → g(10)=15 |\n| Operasi Himpunan | Olah kumpulan objek berdasar anggota. | **Perbedaan:**<br>1. Irisan (A ∩ B): anggota kembar<br>2. Gabungan (A ∪ B): seluruh anggota | A={Budi,Citra,Eka}, B={Citra,Eka,Farhan} → A∩B={Citra,Eka} |',
        ],
        formulasOrRules: [
          'Pecah = Dekomposisi · Buang detail = Abstraksi · Fungsi berantai: kerjakan fungsi DALAM dulu.',
        ],
        keyExamples: [
          'Membuat denah ke Alun-alun tanpa warna cat rumah warga = Abstraksi.',
        ],
        thinkingPattern:
          'Pecah = Dekomposisi, tren = Pola, saring inti = Abstraksi, urut = Algoritma, kembar = Irisan ∩.',
        speechText:
          'Bab dua A membahas empat pilar Berpikir Komputasional yaitu dekomposisi, pola, abstraksi, dan algoritma. Setiap input fungsi memetakan tepat satu output, dan irisan himpunan mengambil anggota yang sama.',
      },
      {
        id: 'inf-3',
        chapterTitle: 'Bab 2B: Sistem Bilangan Digital & Struktur Data (Stack/Queue)',
        summaryPoints: [
          '**Tabel 2B: Bilangan Biner–Oktal–Heksa & Struktur Data Stack–Queue**\n| Konsep | Basis / Prinsip Kerja | Aturan Konversi & Operasi | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Biner & Oktal | **Perbedaan:**<br>1. Biner: basis 2 (digit 0, 1)<br>2. Oktal: basis 8 (digit 0–7) | **Bobot Nilai:**<br>1. Biner kanan: 1, 2, 4, 8, 16, 32<br>2. Oktal kanan: 1, 8, 64<br>3. Desimal → bagi basis, baca sisa BAWAH↑ | 25₁₀ = 11001₂;<br>34₈ = 28₁₀;<br>45₁₀ = 55₈ |\n| Heksadesimal | Sistem basis 16 (alamat RAM/MAC). | **Aturan:**<br>1. Digit 0–9 dan A=10..C=12..F=15<br>2. 1 digit heksa = tepat 4 bit biner | 2F₁₆ = (2×16)+15 = 47₁₀ |\n| Stack vs Queue | **Perbedaan:**<br>1. Stack: LIFO (Last In First Out)<br>2. Queue: FIFO (First In First Out) | **Operasi:**<br>1. Stack: Push (masuk), Pop (keluar atas)<br>2. Queue: Enqueue (belakang), Dequeue | Push(10), Push(20), Pop(), Push(30) → puncak = 30 |\n',
        ],
        formulasOrRules: [
          '1 digit Heksa = 4 bit Biner (C=12, F=15). Stack = LIFO (Push/Pop); Queue = FIFO (Enqueue/Dequeue).',
        ],
        keyExamples: [
          '45₁₀ ke Oktal: 45 ÷ 8 = 5 sisa 5 → 55₈. Tumpukan piring = Stack LIFO.',
        ],
        thinkingPattern:
          'Biner = 0/1, Oktal = 0–7, Heksa = A..F (C=12, F=15). LIFO = Stack, FIFO = Queue.',
        speechText:
          'Bab dua B membahas biner basis dua, oktal basis delapan, dan heksadesimal basis enam belas dengan C dua belas dan F lima belas. Stack memakai prinsip LIFO lewat Push dan Pop, sedangkan Queue memakai FIFO lewat Enqueue dan Dequeue.',
      },
      {
        id: 'inf-4',
        chapterTitle: 'Bab 3–5: TIK, Sistem Komputer (CPU), Jaringan & Jejak Digital',
        summaryPoints: [
          '**Tabel 3: TIK, Arsitektur CPU, Jaringan Komputer & Jejak Digital**\n| Komponen | Pengertian Resmi | Ciri & Fungsi Utama | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| TIK & Input | Tangkap layar, lab virtual & masukan. | **Fungsi:**<br>1. Snipping Tool (Win+Shift+S): cuplik layar<br>2. PhET: simulasi lab IPA virtual<br>3. Input: ubah sinyal luar jadi digital | Scanner, mikrofon, webcam = perangkat input |\n| OS & CPU | Pengelola hardware & otak pemroses. | **3 Inti CPU & Siklus:**<br>1. ALU: operasi hitung & logika<br>2. CU: pengatur lalu lintas instruksi<br>3. Register: memori tercepat di CPU<br>4. Siklus: Fetch → Decode → Execute | Windows, Linux, Android = OS;<br>ALU hitung, CU atur |\n| Jaringan & Etika | Skala konektivitas & jejak online. | **Perbedaan & Etika:**<br>1. LAN: 1 gedung · Internet: global TCP/IP<br>2. Router: rute jaringan · AP: pancar Wi-Fi<br>3. Jejak digital: jaga privasi & cek hoaks | 30 PC+printer di lab = LAN;<br>Router sambung Internet |',
        ],
        formulasOrRules: [
          '3 Inti CPU: ALU (hitung), CU (atur), Register (tercepat). Router = pengarah rute; AP = Wi-Fi.',
        ],
        keyExamples: [
          'Ambil cuplikan grafik praktikum di layar sebagian = Snipping Tool (Win+Shift+S).',
        ],
        thinkingPattern:
          'Hitung = ALU, Atur = CU, Tercepat = Register; Lokal = LAN, Rute = Router, Wi-Fi = Access Point.',
        speechText:
          'Bab tiga hingga lima membahas TIK, Sistem Komputer, Jaringan, dan Jejak Digital. Snipping Tool menangkap sebagian layar, PhET simulasi sains, dan scanner adalah perangkat input. CPU memiliki ALU, Control Unit, dan Register. LAN mencakup satu gedung, Router mengarahkan jaringan, Access Point memancarkan Wi-Fi.',
      },
    ],
  },

  ipa: {
    subjectId: 'ipa',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · IPA Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, Erlangga, Ruangguru, Zenius): Sel–Mikroskop, Nutrisi–4 Uji Makanan–Pencernaan, Sirkulasi–Napas–Ekskresi, Usaha–Energi–Pesawat.',
    sources: [
      {
        title: 'Buku Resmi IPA SMP/MTs Kelas VIII Edisi Revisi (Okky Fajar Tri Maryana, Victoriani Inabuy, Cece Sutia, dkk.)',
        publisher: 'Direktorat SMP Kemendikdasmen · SIBI',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/nihhetXV2HttiYlpxmUUmEVP4AfunH7s4UhGs4pS.pdf',
      },
      {
        title: 'Usaha, Energi, dan Pesawat Sederhana Kelas 8 Kurikulum Merdeka',
        publisher: 'Ruangguru · Ruangbelajar & Buku Erlangga',
        url: 'https://app.ruangguru.com/ruangbelajar/smp-kelas-8-kurikulum-merdeka/ipa/usaha-energi-dan-pesawat-sederhana-pesawat-sederhana',
      },
      {
        title: 'Struktur Sel, Pencernaan, Peredaran Darah, Pernapasan & Ekskresi SMP',
        publisher: 'Zenius Blog (zenius.net/blog)',
        url: 'https://www.zenius.net/blog',
      },
    ],
    sections: [
      {
        id: 'ipa-1',
        chapterTitle: 'Bab 1: Sel, Mikroskop, Organel & Organisasi Kehidupan',
        summaryPoints: [
          '**Tabel 1: Sel, Mikroskop, Perbedaan Sel & Organisasi Kehidupan**\n| Konsep | Pengertian & Perbedaan | Ciri / Fungsi / Rumus Baku | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Teori Sel & Mikroskop | Unit terkecil makhluk (Hooke 1665). | **Bagian & Rumus:**<br>1. M_total = M_okuler × M_objektif<br>2. Makrometer: fokus kasar<br>3. Mikrometer: pertajam bayangan buram | Okuler 10× & objektif 40× = 400×;<br>Buram → Mikrometer |\n| Sel Tumbuhan vs Hewan | **Perbedaan Utama:**<br>1. Tumbuhan: dinding sel, kloroplas, vakuola<br>2. Hewan: sentriol & lisosom | **Organel Utama:**<br>1. Nukleus: pusat kendali genetik<br>2. Mitokondria: respirasi hasilkan ATP<br>3. Ribosom: sintesis protein | Mitokondria = pembangkit energi ATP sel |\n| Sel Punca & Jaringan | Sel awal & tingkatan struktur hidup. | **Urutan & Jaringan:**<br>1. Sel→Jaringan→Organ→Sistem→Organisme<br>2. Xilem: angkut air akar ke daun<br>3. Floem: edar hasil fotosintesis | Sel Punca untuk terapi regenerasi jaringan |\n',
        ],
        formulasOrRules: [
          'M_total = M_okuler × M_objektif. Pembeda mutlak sel tumbuhan: Dinding sel, Kloroplas, Vakuola besar.',
        ],
        keyExamples: [
          'Bayangan agak buram → putar Mikrometer; Pengangkut air akar ke daun = Xilem.',
        ],
        thinkingPattern:
          'Hooke = 1665; ATP = Mitokondria; Buram = Mikrometer; Tumbuhan = Dinding sel + Kloroplas + Vakuola.',
        speechText:
          'Bab satu IPA membahas Sel dan Mikroskop. Robert Hooke menamai sel pada 1665. Perbesaran total okuler kali objektif, dan mikrometer mempertajam bayangan. Mitokondria menghasilkan ATP, nukleus pusat kendali, dan ribosom pembuat protein. Sel tumbuhan punya dinding sel, kloroplas, dan vakuola besar.',
      },
      {
        id: 'ipa-2',
        chapterTitle: 'Bab 2A: Nutrisi, 4 Uji Makanan & Sistem Pencernaan',
        summaryPoints: [
          '**Tabel 2A: Reagen Uji Makanan & Organ + Enzim Pencernaan**\n| Topik / Organ | Pengertian & Target Uji | Reaksi Warna / Enzim & Fungsi | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| 4 Uji Zat Makanan | Identifikasi gizi bahan makanan di lab. | **Perubahan Warna:**<br>1. Lugol (Amilum): BIRU TUA / hitam<br>2. Benedict (Glukosa): MERAH BATA<br>3. Biuret (Protein): UNGU / lembayung<br>4. Kertas Buram (Lemak): TRANSPARAN | Nasi + Lugol = biru tua;<br>Putih telur + Biuret = ungu |\n| Mulut & Lambung | Cerna mekanis & kimiawi awal. | **Enzim & Zat:**<br>1. Mulut (Amilase): amilum → maltosa<br>2. Lambung (HCl): bunuh kuman<br>3. Lambung (Pepsin): protein → pepton<br>4. Lambung (Renin): endap kasein susu | Kunyah nasi terasa manis karena enzim Amilase |\n| Usus Halus & Besar | Serap sari & atur air sisa cerna. | **Fungsi:**<br>1. Usus Halus (Vili): Tripsin, Amilase, Lipase<br>2. Usus Besar: serap air & E. coli | Vili perluas bidang serap nutrisi ke darah |',
        ],
        formulasOrRules: [
          '4 Uji: Lugol=Biru Tua (Amilum) · Benedict=Merah Bata (Glukosa) · Biuret=Ungu (Protein) · Kertas=Transparan.',
        ],
        keyExamples: [
          'Enzim mulut pemecah karbohidrat = Amilase; Penyerap sari makanan = Vili usus halus.',
        ],
        thinkingPattern:
          'Biru=Lugol, Merah bata=Benedict, Ungu=Biuret, Bening=Lemak; Lambung=HCl/Pepsin/Renin.',
        speechText:
          'Bab dua A membahas Nutrisi dan Pencernaan. Uji Lugol berwarna biru tua untuk amilum, Benedict merah bata untuk glukosa, Biuret ungu untuk protein, dan kertas buram transparan untuk lemak. Mulut memakai amilase, lambung memakai HCl, pepsin, renin, usus halus menyerap sari lewat vili, dan usus besar menyerap air.',
      },
      {
        id: 'ipa-3',
        chapterTitle: 'Bab 2B: Sistem Peredaran Darah, Pernapasan & Ekskresi',
        summaryPoints: [
          '**Tabel 2B: Jantung–Darah, Mekanisme Pernapasan & 4 Organ Ekskresi**\n| Sistem Organ | Pengertian & Komponen | Mekanisme / Perbedaan Utama | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Peredaran Darah | Jantung (4 ruang), pembuluh, darah. | **Aturan & Komponen:**<br>1. Kecil: Jantung → Paru → Jantung<br>2. Arteri Pulmonalis: nadi kaya CO₂<br>3. Eritrosit (O₂), Leukosit, Trombosit | Arteri pulmonalis bawa CO₂ ke paru |\n| Pernapasan | Hidung ke Alveolus & 2 napas. | **Ciri & Perbedaan:**<br>1. Alveolus: difusi O₂ & CO₂<br>2. Napas Dada: otot rusuk<br>3. Napas Perut: diafragma datar | Tukar O₂ & CO₂ di Alveolus |\n| 4 Organ Ekskresi | Buang zat sisa metabolisme. | **Organ & Zat Sisa:**<br>1. Ginjal: urine (urea, garam)<br>2. Paru: gas CO₂ & uap H₂O<br>3. Kulit: keringat · Hati: empedu | Ginjal hasilkan urine berurea |',
        ],
        formulasOrRules: [
          'Saluran Napas: Hidung → Faring → Laring → Trakea → Bronkus → Bronkiolus → Alveolus. Ekskresi: Ginjal-Paru-Kulit-Hati.',
        ],
        keyExamples: [
          'Pembuluh nadi kaya CO₂ = Arteri Pulmonalis; Organ penghasil urine = Ginjal.',
        ],
        thinkingPattern:
          'CO₂ ke paru = Arteri Pulmonalis; Tukar gas = Alveolus; Diafragma = Napas Perut; Urea = Ginjal.',
        speechText:
          'Bab dua B membahas Peredaran Darah, Pernapasan, dan Ekskresi. Arteri pulmonalis membawa darah kaya karbon dioksida ke paru. Eritrosit mengangkut oksigen, leukosit melawan kuman, trombosit membekukan darah. Difusi terjadi di alveolus, dan empat organ ekskresi adalah ginjal, paru, kulit, serta hati.',
      },
      {
        id: 'ipa-4',
        chapterTitle: 'Bab 3: Usaha, Energi, Daya & Pesawat Sederhana',
        summaryPoints: [
          '**Tabel 3: Rumus Usaha–Energi–Daya & 4 Jenis Pesawat Sederhana**\n| Konsep / Alat | Pengertian Resmi | Rumus & Pembagian Golongan | Contoh Hitungan / Alat SAS |\n| --- | --- | --- | --- |\n| Usaha, Energi, Daya | Kerja gaya & daya lakukan kerja. | **Rumus Baku:**<br>1. W = F_res × s (s=0 → W=0)<br>2. Ep = m·g·h · Ek = ½·m·v²<br>3. Daya: P = W / t (Watt) | Dorong tembok = 0 J;<br>m=2, h=10 → Ep=200 J;<br>W=6000 J, 20 s → 300 W |\n| Tuas / Pengungkit | Batang putar (w·l_b = F·l_k). | **3 Golongan (T-B-K tengah):**<br>1. Gol. I: TUMPU (gunting, linggis)<br>2. Gol. II: BEBAN (gerobak dorong)<br>3. Gol. III: KUASA (pinset, sekop) | Beban 400 N, l_b=0,5, l_k=2 → F=100 N |\n| Katrol, Miring, Roda | Ubah arah atau perkecil kuasa. | **Keuntungan Mekanis:**<br>1. Tetap=1 · Bebas=2 · Majemuk=n tali<br>2. Miring: KM=s/h · Baji & Roda gir | 4 tali, 2400 N → F=600 N;<br>s=4,5, h=1,5, 600 N → 200 N |',
        ],
        formulasOrRules: [
          'Tengah Tuas "T-B-K": I=Tumpu, II=Beban, III=Kuasa. Katrol: Tetap=1, Bebas=2, Majemuk=jumlah tali.',
        ],
        keyExamples: [
          'Dua anak dorong searah (40+20 N) pindah 5 m → W = 60 × 5 = 300 J; Perpanjang bidang miring = perkecil F.',
        ],
        thinkingPattern:
          'Tembok tak geser (s=0) → W=0 J! Gaya berlawanan dikurang; cek tengah Tuas pakai T-B-K.',
        speechText:
          'Bab tiga membahas Usaha, Energi, Daya, dan Pesawat Sederhana. Usaha sama dengan gaya resultan kali perpindahan, daya usaha dibagi waktu, energi potensial m kali g kali h, dan energi kinetik setengah m v kuadrat. Tuas memakai kode T B K untuk titik tengahnya, dan katrol majemuk KM-nya sebanyak jumlah tali.',
      },
    ],
  },

  ips: {
    subjectId: 'ips',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · IPS Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, Erlangga, Ruangguru, Zenius): Alam–Tambang, Maritim–Penduduk–IPM, Norma–Lembaga–Mobilitas, serta Hindu-Buddha & Islam.',
    sources: [
      {
        title: 'Buku Resmi IPS SMP/MTs Kelas VIII Edisi Revisi (Supardi, M. Nursa\'ban, dkk.)',
        publisher: 'Direktorat SMP Kemendikdasmen · SIBI',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/aBLt06rdGI4y0KGE8n5rgla2RXmfD4cF1F3mF8BH.pdf',
      },
      {
        title: 'Mobilitas Sosial: Pengertian, Bentuk, Saluran & Faktor Penghambat',
        publisher: 'Ruangguru Blog, Kumparan & Buku Erlangga',
        url: 'https://kumparan.com/berita-terkini/pengertian-dan-contoh-mobilitas-sosial-horizontal-serta-vertikal-1yqo4ivAxVD',
      },
      {
        title: 'Dinamika Kependudukan, Keragaman Alam & Sejarah Nusantara',
        publisher: 'Zenius Blog (zenius.net/blog)',
        url: 'https://www.zenius.net/blog',
      },
    ],
    sections: [
      {
        id: 'ips-1',
        chapterTitle: 'Tema 1A: Letak Indonesia, Iklim, Hutan & Pertambangan',
        summaryPoints: [
          '**Tabel 1A: Letak Geografis–Geologis, Cuaca–Iklim, Hutan & Tambang**\n| Materi | Pengertian & Perbedaan | Ciri-Ciri & Klasifikasi | Contoh / Fakta SAS |\n| --- | --- | --- | --- |\n| Letak & Angin Muson | 6°LU–11°LS, 95°BT–141°BT & 3 lempeng. | **Pengaruh:**<br>1. 3 Lempeng (Indo-Aus, Eurasia, Pasifik)<br>2. Muson Barat = musim hujan<br>3. Muson Timur = musim kemarau | 3 lempeng bentuk tanah vulkanik subur & gunung api |\n| Cuaca vs Iklim & Hutan | **Perbedaan Cuaca vs Iklim:**<br>1. Cuaca: sesaat & wilayah sempit<br>2. Iklim: rata-rata lama & luas | **3 Jenis Hutan:**<br>1. Lindung: cegah erosi & serap air<br>2. Konservasi: cagar alam/suaka<br>3. Produksi: hasil kayu/rotan | Hujan lokal sore = cuaca;<br>Lestari flora-fauna = Konservasi |\n| Tambang & Golongan | Tahap eksplorasi hingga pengolahan. | **4 Tahap & Golongan:**<br>1. Prospeksi→Eksplorasi→Eksploitasi→Olah<br>2. Gol. A (Strategis): minyak, gas, batu bara<br>3. Gol. B (Vital) & Gol. C (Industri) | Gol. A dikuasai negara demi hajat hidup rakyat |\n',
        ],
        formulasOrRules: [
          'Tambang: Prospeksi → Eksplorasi → Eksploitasi → Pengolahan. Gol. A (Strategis): Minyak, Gas, Batu Bara, Nikel.',
        ],
        keyExamples: [
          'Muson Barat membawa uap air Samudra Hindia sebabkan musim hujan di Indonesia.',
        ],
        thinkingPattern:
          'Sesaat sempit = Cuaca; Lama luas = Iklim; Hayati = Konservasi; P-E-E-P = Tambang; Gol A = Strategis.',
        speechText:
          'Tema satu A IPS membahas letak Indonesia di pertemuan tiga lempeng dan angin muson barat pembawa hujan. Cuaca sesaat di wilayah sempit, iklim jangka panjang wilayah luas. Hutan terdiri dari lindung, konservasi, dan produksi. Tahapan tambang berurutan prospeksi, eksplorasi, eksploitasi, pengolahan.',
      },
      {
        id: 'ips-2',
        chapterTitle: 'Tema 1B: Sumber Daya Maritim, Kualitas SDM & Dinamika Penduduk',
        summaryPoints: [
          '**Tabel 1B: Maritim Sidoarjo, Kualitas SDM (IPM) & Piramida Penduduk**\n| Materi | Pengertian Resmi | Ciri-Ciri & Dimensi | Contoh / Fakta SAS |\n| --- | --- | --- | --- |\n| Maritim Sidoarjo | Pemanfaatan laut & tambak pantai landai. | **Ciri & Produk:**<br>1. Perikanan tangkap & budi daya payau<br>2. Tambak garam penguapan air laut<br>3. Ekowisata bahari & pelabuhan | Pesisir timur Sidoarjo hasilkan bandeng, udang, garam |\n| IPM & Dinamika | Kualitas SDM & pengubah jumlah jiwa. | **3 Dimensi IPM & Faktor:**<br>1. IPM: Kesehatan, Pendidikan, Hidup Layak<br>2. Penduduk: Natalitas (lahir), Mortalitas (mati), Migrasi | Lahir, mati, dan pindah ubah jumlah penduduk |\n| 3 Piramida Penduduk | Grafik komposisi umur & usia produktif. | **Perbedaan Piramida:**<br>1. Ekspansif (muda): alas lebar (RI)<br>2. Stasioner (tetap): seimbang<br>3. Konstruktif (tua): muda sedikit | Bonus Demografi: usia 15–64 th mendominasi |',
        ],
        formulasOrRules: [
          '3 Dimensi IPM: Kesehatan + Pendidikan + Hidup Layak. Faktor Penduduk: Natalitas, Mortalitas, Migrasi.',
        ],
        keyExamples: [
          'Piramida penduduk Indonesia berbentuk Ekspansif (alas lebar, penduduk muda banyak).',
        ],
        thinkingPattern:
          'Pesisir Sidoarjo = bandeng/udang/garam; IPM = Sehat-Didik-Layak; RI = Piramida Ekspansif.',
        speechText:
          'Tema satu B membahas sumber daya maritim pesisir Sidoarjo penghasil bandeng, udang, dan garam. Tiga dimensi IPM adalah kesehatan, pendidikan, dan hidup layak. Dinamika penduduk dipengaruhi natalitas, mortalitas, dan migrasi. Piramida Indonesia ekspansif menuju bonus demografi.',
      },
      {
        id: 'ips-3',
        chapterTitle: 'Tema 2: Norma, Lembaga Sosial, Mobilitas & Perdagangan',
        summaryPoints: [
          '**Tabel 2: 4 Norma, Lembaga Sosial, Mobilitas & Perdagangan Antarpulau**\n| Konsep | Pengertian & Perbedaan | Ciri, Saluran & Faktor | Contoh Kasus SAS |\n| --- | --- | --- | --- |\n| 4 Tingkatan Norma | Aturan berdasar berat sanksi. | **Urutan Ringan → Berat:**<br>1. Cara (Usage): teguran ringan<br>2. Kebiasaan (Folkways): diulang<br>3. Tata Kelakuan (Mores): tegas<br>4. Adat Istiadat (Customs): berat | 5 Lembaga: Keluarga, Agama, Ekonomi, Didik, Politik (UU) |\n| Mobilitas Sosial | **Perbedaan:**<br>1. Horizontal: derajat SAMA<br>2. Vertikal: ubah lapisan atas/bawah | **Saluran & Penghambat:**<br>1. Saluran utama: Pendidikan<br>2. Penghambat: miskin & diskriminasi | Guru pindah sama = Horizontal;<br>Anak tani dokter = Naik |\n| Majemuk & Dagang | Integrasi & dagang antarpulau. | **Pendorong & Modal:**<br>1. Majemuk: toleransi & Bhinneka<br>2. Dagang: beda produksi & harga | Cegah konflik SARA;<br>Tambah variasi barang |',
        ],
        formulasOrRules: [
          'Norma: Cara → Kebiasaan → Tata Kelakuan → Adat. Buat UU = Lembaga Politik; Agen I = Keluarga.',
        ],
        keyExamples: [
          'Anak petani sukses kuliah jadi dokter = Mobilitas Vertikal Naik lewat Pendidikan.',
        ],
        thinkingPattern:
          'Derajat sama = Horizontal; Naik/turun = Vertikal; Penghambat = miskin & diskriminasi.',
        speechText:
          'Tema dua membahas empat tingkatan norma dari cara hingga adat istiadat. Lembaga keluarga agen sosialisasi pertama, sedangkan politik pembuat undang-undang. Mobilitas horizontal tidak mengubah derajat, mobilitas vertikal naik lewat pendidikan, dan perdagangan antarpulau didorong perbedaan produksi serta harga.',
      },
      {
        id: 'ips-4',
        chapterTitle: 'Tema 3: Sejarah Kerajaan Hindu-Buddha, Islam & Akulturasi',
        summaryPoints: [
          '**Tabel 3: Teori Masuk, Kerajaan Besar & Akulturasi Budaya**\n| Teori / Kerajaan | Tokoh / Lokasi | Ciri Kejayaan & Bukti Sejarah | Fakta Wajib SAS |\n| --- | --- | --- | --- |\n| Hindu-Buddha | 4 Teori & 3 kerajaan besar. | **Ciri & Bukti:**<br>1. Brahmana (van Leur): Sanskerta<br>2. Kutai: Mulawarman, 7 Yupa<br>3. Sriwijaya: maritim Buddha<br>4. Majapahit: Hayam Wuruk | Gajah Mada satukan Nusantara (Sumpah Palapa) |\n| Masuknya Islam | 3 Teori (Gujarat, Makkah, Persia). | **Ciri & Bukti:**<br>1. Makkah (Buya Hamka): abad 7 M<br>2. Samudera Pasai: Islam I RI<br>3. Demak: Raden Patah & Kalijaga<br>4. Gowa-Tallo: Sultan Hasanuddin | Hasanuddin = "Ayam Jantan dari Timur" |\n| Akulturasi Budaya | Paduan lokal & Islam tanpa hilang ciri. | **Contoh Bukti:**<br>1. Atap tumpang 3 Masjid Demak<br>2. Menara Masjid Kudus mirip candi | Seni lokal lestari di arsitektur ibadah |',
        ],
        formulasOrRules: [
          'Kutai = Hindu I (7 Yupa) · Sriwijaya = Buddha · Majapahit = Palapa · Pasai = Islam I RI · Demak = Islam I Jawa.',
        ],
        keyExamples: [
          'Atap tumpang 3 Masjid Demak & Menara Kudus merupakan wujud akulturasi budaya.',
        ],
        thinkingPattern:
          'Van Leur = Brahmana; Hamka = Makkah; Kalijaga = wayang; Hasanuddin = Ayam Jantan dari Timur.',
        speechText:
          'Tema tiga membahas kerajaan Hindu-Buddha dan Islam. Teori Brahmana oleh van Leur, Makkah oleh Buya Hamka. Kutai kerajaan Hindu tertua dengan tujuh Yupa, Sriwijaya maritim Buddha, Majapahit bersatu lewat Sumpah Palapa. Pasai Islam pertama RI, Demak di Jawa dengan Sunan Kalijaga, Sultan Hasanuddin dijuluki Ayam Jantan dari Timur, serta Masjid Demak contoh akulturasi.',
      },
    ],
  },

  matematika: {
    subjectId: 'matematika',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Matematika Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, Erlangga, Ruangguru, Zenius): Eksponen–Akar–Baku, Pythagoras, PLSV–PtLSV, serta Aljabar–SPLDV–Fungsi Linear.',
    sources: [
      {
        title: 'Buku Siswa Matematika SMP/MTs Kelas VIII (Mohammad Tohir, Abdur Rahman As\'ari, dkk.)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Bilangan Berpangkat, Bentuk Akar, Pythagoras, SPLDV & Gradien Garis Lurus',
        publisher: 'Ruangguru Blog & Buku Pendamping Erlangga',
        url: 'https://www.ruangguru.com/blog',
      },
      {
        title: 'Teorema Pythagoras, Fungsi Linear & Sistem Persamaan Linear SMP',
        publisher: 'Zenius Blog (zenius.net/blog)',
        url: 'https://www.zenius.net/blog',
      },
    ],
    sections: [
      {
        id: 'mtk-1',
        chapterTitle: 'Bab 1: Bilangan Berpangkat, Bentuk Akar & Bentuk Baku',
        summaryPoints: [
          '**Tabel 1: Sifat Eksponen, Operasi Akar, Rasionalisasi & Notasi Ilmiah**\n| Konsep | Rumus Baku Matematika | Aturan / Ciri Wajib | Contoh Penyelesaian SAS |\n| --- | --- | --- | --- |\n| Pangkat Nol/Negatif/Pecahan | a⁰ = 1 · a⁻ⁿ = 1/aⁿ<br>a^(m/n) = (ⁿ√a)ᵐ | **Aturan:**<br>1. Pangkat nol selalu bernilai 1<br>2. Pangkat negatif jadi pecahan 1/aⁿ<br>3. (-a)² = +a² (genap positif) | 2⁵ + (-3)² - 5⁰ = 40;<br>2⁻² + 4⁻¹ = 1/2;<br>27^(2/3) + 16^(3/4) = 17 |\n| Kali, Bagi & Persamaan | aᵐ×aⁿ = a^(m+n)<br>aᵐ÷aⁿ = a^(m-n)<br>(aᵐ)ⁿ = a^(m·n) | **Aturan:**<br>1. Kali basis sama: JUMLAHKAN pangkat<br>2. Bagi: KURANG · Kurung: KALIKAN<br>3. a^f(x) = aⁿ ⇒ f(x) = n | 3⁵ × 3² = 3⁷;<br>(2a³b²)³÷(4a⁵b⁴) = 2a⁴b²;<br>2^(3x-1)=32 ⇒ x = 2 |\n| Akar & Rasionalisasi | p√c ± q√c = (p±q)√c<br>(a-b)(a+b) = a² - b² | **Langkah:**<br>1. Sederhanakan akar agar sejenis<br>2. Rasionalkan: kali sekawan lawan | √75+2√12-√48 = 5√3;<br>12/(√7-√3) = 3√7 + 3√3 |\n| Bentuk Baku | a × 10ⁿ (1 ≤ a < 10) | **Aturan:**<br>1. ≥10 → n POSITIF · <1 → n NEGATIF | 0,0000075 m = 7,5 × 10⁻⁶ m |',
        ],
        formulasOrRules: [
          'Jebakan: 3⁵ × 3² = 3⁷ (pangkat dijumlah, JANGAN dikali jadi 3¹⁰!). Bentuk Baku: 1 ≤ a < 10.',
        ],
        keyExamples: [
          '(3√2-√6)(3√2+√6) = 12; 12/(√7-√3) = [12(√7+√3)]/4 = 3√7 + 3√3.',
        ],
        thinkingPattern:
          'Kali = tambah pangkat, Bagi = kurang, Kurung = kali; penyebut akar dikali sekawan lawan.',
        speechText:
          'Bab satu Matematika membahas Eksponen, Bentuk Akar, dan Bentuk Baku. Pangkat nol bernilai satu, pangkat negatif jadi seper, kali pangkat dijumlah, bagi dikurang. Penyebut akar dirasionalkan dengan sekawan lawan tanda, dan bentuk baku memakai a antara satu sampai kurang dari sepuluh.',
      },
      {
        id: 'mtk-2',
        chapterTitle: 'Bab 2: Teorema Pythagoras, Tripel, Sudut Istimewa & Jarak',
        summaryPoints: [
          '**Tabel 2: Pythagoras, Uji Segitiga, Tripel, Sudut Istimewa & Jarak 2 Titik**\n| Konsep Geometri | Rumus Baku | Ciri & Aturan Penggunaan | Contoh Hitungan SAS |\n| --- | --- | --- | --- |\n| Pythagoras | c² = a² + b²<br>a = √(c² - b²) | **Ciri-ciri:**<br>1. c = hipotenusa (depan sudut 90°)<br>2. Utara-Timur / tangga miring jadi c | Siku Q: PR²=PQ²+QR²;<br>Utara 12, Timur 9 → 15 km |\n| Jenis Segitiga & Tripel | Bandingkan c² vs a²+b² | **Klasifikasi:**<br>1. c² = a²+b² (Siku) · < (Lancip) · > (Tumpul)<br>2. Tripel: 3-4-5 · 5-12-13 · 7-24-25 · 8-15-17 | 8, 11, 15 → 225 > 185 (Tumpul);<br>AC=26, AB=10 → BC=24 |\n| Sudut & Belah Ketupat | 30°:60°:90° = 1:√3:2<br>45°:45°:90° = 1:1:√2 | **Aturan:**<br>1. Depan 30° = ½ × miring; Diag = s√2<br>2. Belah ketupat: s²=(½d₁)²+(½d₂)² | Miring 16 → 8 & 8√3;<br>Diag 10√2 → L=100;<br>K=68, d₁=16 → L=240 |\n| Jarak 2 Titik | d = √((x₂-x₁)²+(y₂-y₁)²) | Kuadratkan selisih x dan y lalu akar | P(-2,1) & Q(6,7) → 10 |',
        ],
        formulasOrRules: [
          'Hafal 5 Tripel + Kelipatannya: 3-4-5 | 5-12-13 | 7-24-25 | 8-15-17 | 9-40-41.',
        ],
        keyExamples: [
          'Diagonal persegi 10√2 cm → sisi = 10 cm → Luas = 100 cm².',
        ],
        thinkingPattern:
          'c selalu sisi terpanjang depan 90°; hafal tripel Pythagoras untuk hitung cepat dalam 5 detik.',
        speechText:
          'Bab dua membahas Teorema Pythagoras. Kuadrat sisi miring sama dengan jumlah kuadrat sisi siku. Jika c kuadrat lebih besar maka tumpul, lebih kecil lancip. Hafalkan tripel 3-4-5, 5-12-13, 7-24-25, dan 8-15-17 serta perbandingan sudut 30-60-90 satu banding akar tiga banding dua.',
      },
      {
        id: 'mtk-3',
        chapterTitle: 'Bab 3: Persamaan & Pertidaksamaan Linier Satu Variabel',
        summaryPoints: [
          '**Tabel 3: PLSV, PtLSV, Garis Bilangan & Pemodelan Soal Cerita**\n| Konsep Aljabar | Bentuk & Rumus | Ciri & Aturan Wajib | Contoh Penyelesaian SAS |\n| --- | --- | --- | --- |\n| Ciri & Hitung PLSV | ax + b = c (a ≠ 0) | **Ciri-ciri:**<br>1. 1 variabel, pangkat 1, tanda (=)<br>2. Pecahan: kali semua suku KPK penyebut<br>3. Cek tanya akhir (misal 2x+3 / Luas) | 2x+5=11 (PLSV);<br>5x-7=2x+11 ⇒ x=6 ⇒ 2x+3=15 |\n| Aturan Emas PtLSV | Tanda <, >, ≤, ≥ | **Aturan Wajib:**<br>1. Tambah/kurang kedua ruas: tanda TETAP<br>2. Kali/bagi MINUS (-): TANDA DIBALIK! | 4-3x ≥ 19 ⇒ -3x ≥ 15 ⇒ x ≤ -5 |\n| Garis & Soal Cerita | ○ (< / >) vs ● (≤ / ≥) | **Kode Kata & Titik:**<br>1. ○ (kosong) = tak ikut · ● = ikut<br>2. Maksimal = ≤ · Minimal = ≥ | Lift ≤600: 65+25x ≤ 600;<br>Rata² 4 tes ≥80 ⇒ x ≥ 88 |',
        ],
        formulasOrRules: [
          'ATURAN EMAS PtLSV: Kali atau bagi kedua ruas dengan MINUS (-) WAJIB MEMBALIK TANDA!',
        ],
        keyExamples: [
          'Ibu = 3×Rina, selisih 24 th → 3R-R=24 → R=12 → 5 tahun lagi = 17 tahun.',
        ],
        thinkingPattern:
          'Waspada koefisien x bertanda minus di PtLSV: begitu membagi angka negatif, langsung balik tanda!',
        speechText:
          'Bab tiga membahas PLSV dan PtLSV. PLSV punya satu variabel berpangkat satu dan pecahan diselesaikan dengan KPK penyebut. Pada PtLSV, maksimal memakai kurang dari sama dengan, minimal lebih dari sama dengan, dan membagi bilangan negatif wajib membalik tanda.',
      },
      {
        id: 'mtk-4',
        chapterTitle: 'Bab 4 (Pengayaan CP & ATP): Bentuk Aljabar, SPLDV & Fungsi Linear',
        summaryPoints: [
          '**Tabel 4: Operasi Aljabar, SPLDV & Fungsi Linear / Gradien Garis Lurus**\n| Materi ATP Sem 1 | Rumus & Bentuk Umum | Metode & Aturan Penyelesaian | Contoh Ringkas ATP |\n| --- | --- | --- | --- |\n| Bentuk Aljabar | Suku sejenis variabel sama | **Operasi:**<br>1. Tambah/kurang hanya suku sejenis<br>2. Distributif: a(b+c) = ab + ac | 3(2x-y)+4y = 6x + y |\n| SPLDV (2 Variabel) | a₁x + b₁y = c₁<br>a₂x + b₂y = c₂ | **3 Metode:**<br>1. Eliminasi: samakan lalu kurangi<br>2. Substitusi: masukkan 1 variabel<br>3. Campuran (Eliminasi → Substitusi) | x+y=10, x-y=2 ⇒ x=6, y=4 |\n| Fungsi Linear & Gradien | y = mx + c<br>m = (y₂ - y₁)/(x₂ - x₁) | **Sifat Gradien (m):**<br>1. Sejajar: m₁ = m₂<br>2. Tegak lurus: m₁ × m₂ = -1 | Titik (1,2)&(3,6) ⇒ m = 2;<br>y - y₁ = m(x - x₁) |',
        ],
        formulasOrRules: [
          'Gradien (m): Sejajar → m₁ = m₂ · Tegak lurus → m₁ × m₂ = -1 · SPLDV tercepat pakai Metode Campuran.',
        ],
        keyExamples: [
          '2 buku + 1 pensil = 12rb, 1 buku + 1 pensil = 7rb → eliminasi pensil dapat buku = 5rb.',
        ],
        thinkingPattern:
          'SPLDV: samakan koefisien lalu eliminasi; Gradien Ax+By=C adalah m = -A/B.',
        speechText:
          'Bab empat sebagai pengayaan CP dan ATP membahas Bentuk Aljabar, SPLDV, serta Fungsi Linear. Aljabar menggabungkan suku sejenis. SPLDV diselesaikan dengan eliminasi dan substitusi. Pada fungsi linear, dua garis sejajar bergradien sama, sedangkan tegak lurus hasil kali gradiennya minus satu.',
      },
    ],
  },

  pai: {
    subjectId: 'pai',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · PAI & Budi Pekerti Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, Erlangga, Kompas, Detik Hikmah): Pelestarian Alam & Tajwid Ra–Lam, Kitab Allah & Suhuf, Akhlak Mulia, Salat Khusus & Daulah Abbasiyah.',
    sources: [
      {
        title: 'Buku Siswa PAI dan Budi Pekerti SMP Kelas VIII Edisi Revisi (Tatik Pudjiani & Bagus Mustakim)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Sejarah Peradaban Islam: Masa Kejayaan Daulah Abbasiyah di Baghdad',
        publisher: 'Kompas.com Skola & Buku Pendamping Erlangga',
        url: 'https://www.kompas.com/skola/read/2023/05/12/100000069/sejarah-peradaban-islam-masa-kejayaan-daulah-abbasiyah',
      },
      {
        title: 'Hukum Bacaan Tajwid Ra & Lam Jalalah serta Salat Sunah Khusus',
        publisher: 'Ruangguru Blog & Detik Hikmah',
        url: 'https://www.detik.com/hikmah/khazanah/d-6627702/15-hukum-bacaan-mad-dalam-ilmu-tajwid-beserta-contohnya',
      },
    ],
    sections: [
      {
        id: 'pai-1',
        chapterTitle: 'Bab 1: Pelestarian Alam & Hukum Tajwid (Ra & Lam Jalalah)',
        summaryPoints: [
          '**Tabel 1: Dalil Pelestarian Alam & Kaidah Bacaan Ra serta Lam Jalalah**\n| Dalil / Tajwid | Isi Pokok & Pengertian | Aturan / Ciri Bacaan | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Dalil Alam | Jaga bumi & doa naik. | **4 Dalil Wajib:**<br>1. Q.S. ar-Rum: 41 → ulah manusia<br>2. Q.S. Ibrahim: 32 → hujan & bahtera<br>3. Q.S. az-Zukhruf: 13 → doa naik<br>4. H.R. Bukhari → tanam = sedekah | Subhanalladzi sakhkhara lana... = kendaraan |\n| Hukum Ra (ر) | **Perbedaan:**<br>1. Tarqiq: baca TIPIS<br>2. Tafkhim: baca TEBAL | **Syarat Baca:**<br>1. Tarqiq: kasrah / waqaf + يْ<br>2. Tafkhim: fathah/dhammah | Tarqiq: رِزْقًا, خَبِيْرٌ<br>Tafkhim: رَبَّنَا, قُرْاٰنٌ |\n| Lam Jalalah | **Perbedaan:**<br>1. Tarqiq: lafaz Allah TIPIS<br>2. Tafkhim: lafaz Allah TEBAL | **Harakat Sebelum Lafaz:**<br>1. Tarqiq: didahului KASRAH ("i")<br>2. Tafkhim: FATHAH/DHAMMAH | Tarqiq: بِسْمِ اللّٰهِ<br>Tafkhim: قُلْ هُوَ اللّٰهُ |',
        ],
        formulasOrRules: [
          'Tajwid: Kasrah ("i") = Tipis (Tarqiq) · Fathah/dhammah ("a/u") = Tebal (Tafkhim).',
        ],
        keyExamples: [
          'Doa kendaraan = Q.S. az-Zukhruf: 13; Tanam pohon = sedekah (H.R. Bukhari).',
        ],
        thinkingPattern:
          'Ar-Rum 41 = rusak alam, Ibrahim 32 = hujan, Az-Zukhruf 13 = kendaraan; Kasrah = Tarqiq.',
        speechText:
          'Bab satu PAI membahas Pelestarian Alam dan Tajwid. Ar-Rum 41 tentang kerusakan alam, Ibrahim 32 hujan dan bahtera, az-Zukhruf 13 doa kendaraan, hadis Bukhari sedekah menanam pohon. Ra dan Lam Jalalah dibaca tipis tarqiq setelah kasrah, dan tebal tafkhim setelah fathah atau dhammah.',
      },
      {
        id: 'pai-2',
        chapterTitle: 'Bab 2: Iman kepada Kitab-Kitab Allah & 100 Suhuf',
        summaryPoints: [
          '**Tabel 2: 4 Kitab Suci Allah, Perbedaan Suhuf & Rincian Penerima**\n| Konsep / Kitab | Pengertian & Nabi | Bahasa, Ciri & Isi Pokok | Dalil / Fakta SAS |\n| --- | --- | --- | --- |\n| Kitab vs Suhuf | Iman ke-3 wahyu Allah. | **Perbedaan:**<br>1. Kitab: dibukukan utuh & lengkap<br>2. Suhuf: lembaran terpisah | Kitab lama diyakini tanpa diamalkan |\n| 4 Kitab Suci | Wahyu 4 nabi utama. | **Nabi & Bahasa Resmi:**<br>1. Taurat: Musa (IBRANI, Tursina)<br>2. Zabur: Daud (QIBTI, mazmur)<br>3. Injil: Isa (SURYANI, kasih)<br>4. Al-Qur\'an: Muhammad (ARAB) | Keaslian Al-Qur\'an di Q.S. al-Hijr (15): 9 |\n| 100 Suhuf | Lembaran 4 nabi pilihan. | **Rincian Jumlah:**<br>1. Syits = 50 · 2. Idris = 30<br>3. Ibrahim = 10 · 4. Musa = 10 | Nabi Idris a.s. menerima 30 suhuf |',
        ],
        formulasOrRules: [
          'Taurat (Ibrani) · Zabur (Qibti) · Injil (Suryani) · Al-Qur\'an (Arab). Suhuf = 50-30-10-10.',
        ],
        keyExamples: [
          'Zabur berbahasa Qibti tanpa syariat baru; Al-Qur\'an dijaga keasliannya di Q.S. al-Hijr: 9.',
        ],
        thinkingPattern:
          'Bahasa: Taurat=Ibrani, Zabur=Qibti, Injil=Suryani, Al-Qur\'an=Arab; Suhuf Idris = 30.',
        speechText:
          'Bab dua membahas Iman kepada Kitab Allah sebagai rukun iman ketiga. Kitab dibukukan lengkap, suhuf berupa lembaran. Taurat bahasa Ibrani, Zabur Qibti, Injil Suryani, Al-Qur\'an Arab dijamin Surah al-Hijr ayat 9. Seratus suhuf terbagi Syits 50, Idris 30, Ibrahim 10, Musa 10.',
      },
      {
        id: 'pai-3',
        chapterTitle: 'Bab 3: Akhlak Terpuji (Jujur, Amanah & Tasamuh)',
        summaryPoints: [
          '**Tabel 3: Akhlak Mulia As-Sidqu, Amanah, Menepati Janji & Tasamuh**\n| Akhlak Mulia | Pengertian & Lawan | Ciri-Ciri & Ruang Lingkup | Dalil & Contoh SAS |\n| --- | --- | --- | --- |\n| Jujur (As-Sidqu) | Niat, ucapan & perbuatan sesuai fakta.<br>Lawan: **Kidzib**. | **3 Bentuk Jujur:**<br>1. Jujur dalam niat (ikhlas)<br>2. Jujur lisan · 3. Jujur perbuatan | Q.S. at-Taubah: 119;<br>Tidak menyontek saat ujian |\n| Amanah & Janji | Terpercaya menjaga titipan & janji. | **3 Ruang Lingkup Amanah:**<br>1. Kepada Allah (salat/ibadah)<br>2. Diri sendiri (kesehatan/belajar)<br>3. Sesama manusia (jaga titipan) | Menjaga kesehatan & giat belajar = Amanah diri |\n| Toleransi (Tasamuh) | Saling menghargai antarumat manusia. | **Batas Syariat:**<br>1. Kerja sama sosial diizinkan<br>2. Dilarang campur aduk akidah ibadah | Q.S. al-Kafirun: bagiku agamaku, bagimu agamamu |',
        ],
        formulasOrRules: [
          'Lawan Jujur = Kidzib · Dalil Jujur = Q.S. at-Taubah: 119 · Toleransi = Q.S. al-Kafirun.',
        ],
        keyExamples: [
          'Menjaga kesehatan fisik & rajin belajar merupakan wujud Amanah terhadap diri sendiri.',
        ],
        thinkingPattern:
          'Kidzib = dusta; Kesehatan = Amanah diri; Tasamuh = kerja sama sosial tanpa campur akidah.',
        speechText:
          'Bab tiga membahas Akhlak Mulia. Jujur atau as-sidqu lawannya kidzib sesuai Surah at-Taubah ayat 119. Amanah mencakup kepada Allah, diri sendiri seperti menjaga kesehatan, dan sesama. Tasamuh dilakukan dalam kerja sama sosial tanpa mencampur akidah sesuai Surah al-Kafirun.',
      },
      {
        id: 'pai-4',
        chapterTitle: 'Bab 4 & 5: Fikih Salat Khusus & Daulah Abbasiyah',
        summaryPoints: [
          '**Tabel 4: Fikih Salat Gerhana–Istiska–Jenazah & Kejayaan Abbasiyah**\n| Topik Ibadah / SPI | Hukum & Pusat / Masa | Tata Cara / Tokoh Utama | Ketentuan / Karya SAS |\n| --- | --- | --- | --- |\n| Gerhana (Kusuf/Khusuf) | Sunah Muakkad (Surya/Bulan). | **Tata Cara:**<br>1. 2 rakaat: 4 rukuk & 4 sujud<br>2. 2 khotbah SETELAH salam<br>3. Khusuf bacaan jahr (nyaring) | Tiap rakaat baca Fatihah 2× |\n| Salat Istiska | Sunah Muakkad di lapangan. | **Tata Cara:**<br>1. Puasa 4 hari & banyak istigfar<br>2. 2 rakaat + balik sorban doa | Mohon hujan saat kemarau |\n| Salat Jenazah | Fardu Kifayah (4 takbir). | **Tata Cara:**<br>1. Berdiri TANPA rukuk & sujud<br>2. Imam sejajar KEPALA pria<br>3. Fatihah·Salawat·Doa·Salam | Doa mayit di takbir ke-3 |\n| Daulah Abbasiyah | Baghdad (750–1258 M). | **Khalifah & Ilmuwan:**<br>1. Harun ar-Rasyid & Al-Ma\'mun<br>2. Al-Khawarizmi · Ibnu Sina | Baitul Hikmah pusat ilmu dunia |',
        ],
        formulasOrRules: [
          'Gerhana = 4 rukuk 4 sujud · Istiska = puasa 4 hari + balik sorban · Jenazah = 4 takbir tanpa rukuk/sujud.',
        ],
        keyExamples: [
          'Doa jenazah di takbir ke-3; Pusat ilmu Daulah Abbasiyah = Baitul Hikmah di Baghdad.',
        ],
        thinkingPattern:
          'Gerhana = 4 rukuk 4 sujud; Istiska = puasa 4 hari; Jenazah = Fardu Kifayah; Abbasiyah = Baghdad.',
        speechText:
          'Bab empat dan lima membahas Fikih Salat Khusus dan Daulah Abbasiyah. Salat gerhana dua rakaat dengan empat rukuk, empat sujud, dan khotbah usai salam. Istiska setelah puasa empat hari dan membalik sorban. Salat jenazah fardu kifayah empat takbir tanpa rukuk sujud. Abbasiyah berpusat di Baghdad dengan Baitul Hikmah.',
      },
    ],
  },

  pjok: {
    subjectId: 'pjok',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · PJOK Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, Erlangga, Kumparan): Invasi Basket FIBA, Net Voli FIVB & Bulu Tangkis, Lompat Jauh PASI & Kebugaran, serta Pencak Silat.',
    sources: [
      {
        title: 'Buku Panduan Guru PJOK SMP/MTs Kelas VIII Edisi Revisi (Muhajir & Agus Gunawan)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Materi PJOK Kelas 8 Semester 1 Kurikulum Merdeka Lengkap',
        publisher: 'Kumparan · Pojok Informasi & Buku Erlangga',
        url: 'https://kumparan.com/pojok-informasi/materi-pjok-kelas-8-semester-1-kurikulum-merdeka-untuk-dipelajari-siswa-28bhb0Xaffe',
      },
      {
        title: 'Teknik Dasar Bola Basket (FIBA), Bola Voli (FIVB), Lompat Jauh & Pencak Silat',
        publisher: 'Ruangguru Blog & Pedoman PASI/IPSI',
        url: 'https://www.ruangguru.com/blog',
      },
    ],
    sections: [
      {
        id: 'pjok-1',
        chapterTitle: 'Bab 1: Permainan Invasi (Bola Basket Standar FIBA)',
        summaryPoints: [
          '**Tabel 1: Peraturan & Teknik Dasar Permainan Invasi Bola Basket**\n| Teknik / Aturan | Pengertian & Ukuran Baku | Ciri Gerakan & Sikap Tubuh | Fungsi & Soal SAS |\n| --- | --- | --- | --- |\n| Invasi & Ukuran | Beregu tembus pertahanan lawan. | **Aturan FIBA:**<br>1. 5 pemain inti per regu di lapangan<br>2. Garis 3 poin jarak 6,75 m dari ring | Tembak luar busur 6,75 m = 3 poin |\n| 3 Jenis Operan | Mengumpan bola akurat ke rekan. | **Perbedaan & Fungsi:**<br>1. Chest Pass: lurus setinggi dada<br>2. Bounce Pass: pantul lantai 2/3 jarak<br>3. Overhead Pass: atas kepala jarak jauh | Lawan tinggi di depan → gunakan Bounce Pass |\n| Dribbling, Pivot, Intercept | Kuasai bola & rebut operan lawan. | **Ciri Gerak:**<br>1. Dribbling: dorong jari, pandang depan<br>2. Pivot: putar badan 1 kaki poros<br>3. Intercepting: potong jalur operan | Rebut bola tanpa pelanggaran = Intercepting |',
        ],
        formulasOrRules: [
          'Basket FIBA: 5 pemain inti · Garis 3 poin = 6,75 m · Lawan tinggi = Bounce Pass.',
        ],
        keyExamples: [
          'Memotong umpan lawan di tengah lintasan operan disebut teknik Intercepting.',
        ],
        thinkingPattern:
          'Basket = Invasi, 5 pemain, 6,75 m; Dada = Chest pass, Pantul = Bounce pass, Potong = Intercept.',
        speechText:
          'Bab satu membahas Bola Basket sebagai permainan invasi lima pemain dengan garis tiga poin enam koma tujuh lima meter. Chest pass setinggi dada, bounce pass memantul melewati lawan tinggi, overhead pass atas kepala, pivot bertumpu satu kaki, dan intercepting memotong jalur operan.',
      },
      {
        id: 'pjok-2',
        chapterTitle: 'Bab 2: Permainan Net (Bola Voli FIVB & Bulu Tangkis)',
        summaryPoints: [
          '**Tabel 2: Permainan Net Bola Voli (FIVB) & Bulu Tangkis (PBSI)**\n| Cabang / Teknik | Pengertian & Ukuran Baku | Ciri Gerakan & Sikap Tubuh | Fungsi & Soal SAS |\n| --- | --- | --- | --- |\n| Net & Ukuran Voli | Dibatasi jaring tanpa kontak fisik. | **Ukuran Net FIVB:**<br>1. Tinggi net Putra = 2,43 meter<br>2. Tinggi net Putri = 2,24 meter<br>3. Jumlah pemain = 6 orang/regu | Contoh lain: Bulu tangkis & tenis meja |\n| Passing Bawah & Atas | Terima smash & beri umpan serang. | **Perbedaan:**<br>1. Bawah: lengan rapat kena lengan bawah<br>2. Atas: jari mangkuk di depan atas dahi | Pengumpan utama = Tosser pakai passing atas |\n| Servis & Bulu Tangkis | Pukulan pembuka & variasi pukulan net. | **Jenis Pukulan:**<br>1. Servis Atas: lambung atas kepala, pukul kuat<br>2. Bulu Tangkis: Lob (jauh), Dropshot (dekat net), Smash | Servis atas = serangan pembuka keras ke lawan |',
        ],
        formulasOrRules: [
          'Tinggi Net Voli: Putra = 2,43 m · Putri = 2,24 m · Tosser = Pengumpan pakai Passing Atas.',
        ],
        keyExamples: [
          'Perkenaan passing bawah = lengan bawah (antara pergelangan tangan & siku).',
        ],
        thinkingPattern:
          'Putra 2,43 m vs Putri 2,24 m; Terima smash = Passing bawah; Umpan Tosser = Passing atas.',
        speechText:
          'Bab dua membahas Permainan Net yaitu Bola Voli dan Bulu Tangkis. Tinggi net voli putra dua koma empat tiga meter dan putri dua koma dua empat meter. Passing bawah mengenai lengan bawah, sedangkan tosser mengumpan dengan passing atas. Bulu tangkis mencakup servis, lob, dropshot, dan smash.',
      },
      {
        id: 'pjok-3',
        chapterTitle: 'Bab 3: Atletik (Lompat Jauh PASI) & Kebugaran Jasmani',
        summaryPoints: [
          '**Tabel 3: Tahapan–Gaya Lompat Jauh & Komponen Kebugaran Jasmani**\n| Cabang / Materi | Pengertian & Induk | Ciri Gerakan & Aturan Baku | Soal SAS & ATP |\n| --- | --- | --- | --- |\n| 4 Tahap Lompat Jauh | "Mother of Sports" (**PASI**). | **4 Tahap Berurutan:**<br>1. Awalan: lari cepat ke papan<br>2. Tolakan: 1 KAKI tak injak batas<br>3. Melayang: imbang di udara<br>4. Mendarat: CONDONG DEPAN | Injak batas = batal;<br>Ukur bekas TERDEKAT |\n| 3 Gaya Melayang | Posisi badan saat melayang. | **Perbedaan Gaya:**<br>1. Jongkok: lutut tekuk ke dada<br>2. Menggantung: badan melenting<br>3. Berjalan (*Walking in Air*) | Jongkok = lutut dada;<br>Gantung = melenting |\n| Kebugaran Jasmani | Tahan kerja tanpa lelah berat. | **5 Komponen Utama:**<br>1. Daya tahan jantung (lari)<br>2. Otot (push-up/sit-up)<br>3. Kelentukan · 4. Cepat · 5. Lincah | *Shuttle run* = lincah |',
        ],
        formulasOrRules: [
          'Lompat Jauh: Awalan → Tolakan (1 kaki) → Melayang → Mendarat (condong depan, ukur terdekat).',
        ],
        keyExamples: [
          'Saat mendarat badan wajib condong ke depan agar tidak jatuh ke belakang.',
        ],
        thinkingPattern:
          'Induk = PASI; Tolakan 1 kaki; Lutut ke dada = Jongkok; Mendarat condong ke depan.',
        speechText:
          'Bab tiga membahas Lompat Jauh PASI dan Kebugaran Jasmani. Empat tahap lompat jauh adalah awalan, tolakan satu kaki, melayang gaya jongkok, menggantung, atau berjalan di udara, serta mendarat condong ke depan. Kebugaran jasmani meliputi daya tahan, kekuatan, kelentukan, kecepatan, dan kelincahan.',
      },
      {
        id: 'pjok-4',
        chapterTitle: 'Bab 4: Seni Bela Diri Pencak Silat (IPSI / PERSILAT)',
        summaryPoints: [
          '**Tabel 4: 4 Aspek, Kuda-Kuda, Pola Langkah & Teknik Serang–Bela Silat**\n| Teknik Silat | Pengertian & Induk | Ciri Gerakan & Sikap Tubuh | Sasaran & Soal SAS |\n| --- | --- | --- | --- |\n| Aspek & Kuda-Kuda | Bela diri RI (IPSI/PERSILAT). | **4 Aspek & Kuda-Kuda:**<br>1. Mental, Seni, Bela, Olahraga<br>2. Tengah: buka lebar, lutut tekuk | Olahraga = prestasi & bugar |\n| Pukulan & Tendangan | Serangan tangan & kaki. | **Perbedaan Gerak:**<br>1. Bandul: ayun BAWAH ke atas<br>2. Sabit: punggung kaki lengkung<br>3. Tendangan T: samping lurus | Bandul = ulu hati/dagu;<br>Sabit = pinggang/rusuk |\n| Tangkisan & Langkah | Bela kontak & geser kaki. | **Ciri-ciri:**<br>1. Tangkisan atas: ayun atas dahi<br>2. Elakan: hindar TANPA kontak<br>3. Pola: lurus, zig-zag, S, segitiga | Tangkisan = kontak;<br>Langkah = atur jarak |',
        ],
        formulasOrRules: [
          'Induk Silat: IPSI (RI) & PERSILAT (Dunia). Kontak = Tangkisan · Tanpa kontak = Elakan.',
        ],
        keyExamples: [
          'Ayun dari bawah ke ulu hati = Pukulan Bandul; Melengkung = Tendangan Sabit.',
        ],
        thinkingPattern:
          '4 Aspek = Mental-Seni-Beladiri-Olahraga; Ayun bawah = Bandul; Melengkung = Sabit; Kontak = Tangkisan.',
        speechText:
          'Bab empat membahas Pencak Silat di bawah IPSI dan PERSILAT dengan empat aspeknya. Kuda-kuda tengah menumpu berat seimbang. Pukulan bandul mengayun dari bawah, tendangan sabit melengkung, tendangan T menyamping, tangkisan menahan dengan kontak, dan elakan menghindar tanpa kontak.',
      },
    ],
  },

  pkn: {
    subjectId: 'pkn',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Pendidikan Pancasila Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, BPIP, Erlangga, Ruangguru, Zenius): Kedudukan Pancasila, BPUPKI–PPKI & UUD 1945, serta Hierarki Peraturan UU 12/2011.',
    sources: [
      {
        title: 'Buku Siswa Pendidikan Pancasila SMP/MTs Kelas VIII Edisi Revisi (Tudi Setiawan, Tia Setiawati, Muhammad Sapei, Prayogo)',
        publisher: 'Direktorat SMP Kemendikdasmen · SIBI & BPIP',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/gO3NQTV2kseyLCzcXt08dLvOIzbmQd0QRpmfgnQT.pdf',
      },
      {
        title: 'Kedudukan Pancasila, Konstitusi UUD 1945 & Peraturan Perundang-Undangan',
        publisher: 'Ruangguru Blog & Buku Pendamping Erlangga',
        url: 'https://www.ruangguru.com/blog',
      },
      {
        title: 'Sejarah Perumusan Pancasila, BPUPKI, PPKI & Konstitusi Negara',
        publisher: 'Zenius Blog (zenius.net/blog)',
        url: 'https://www.zenius.net/blog',
      },
    ],
    sections: [
      {
        id: 'pkn-1',
        chapterTitle: 'Bab 1: Kedudukan Pancasila & Ideologi Terbuka',
        summaryPoints: [
          '**Tabel 1: Kedudukan, Fungsi & Dimensi Ideologi Terbuka Pancasila**\n| Kedudukan Pancasila | Pengertian Resmi | Ciri-Ciri & Dimensi | Contoh Pengamalan SAS |\n| --- | --- | --- | --- |\n| Dasar Negara RI | Sumber dari segala sumber hukum negara. | **Ciri-ciri:**<br>1. Dimuat di Pembukaan UUD alinea 4<br>2. Semua aturan tak boleh melanggarnya | Membentuk UU & Perda sesuai sila Pancasila |\n| Pandangan Hidup | Pedoman sikap hidup harian bangsa. | **Ciri-ciri:**<br>1. Pemersatu beragam suku & agama<br>2. Tuntun perilaku (*way of life*) | Gotong royong & rukun berteman beda suku/agama |\n| Ideologi Terbuka | Sistem nilai dinamis & cita hukum UUD. | **3 Dimensi Ideologi:**<br>1. Nilai Dasar (tetap, tak berubah)<br>2. Nilai Instrumental (UU/PP)<br>3. Nilai Praksis (praktik nyata) | Musyawarah OSIS demokratis;<br>Pasal UUD jabarkan Pancasila |',
        ],
        formulasOrRules: [
          'Dasar Negara = hukum/aturan · Pandangan Hidup = sikap harian · 3 Dimensi = Dasar, Instrumental, Praksis.',
        ],
        keyExamples: [
          'Pembukaan UUD 1945 alinea ke-4 memuat rumusan resmi Pancasila Dasar Negara.',
        ],
        thinkingPattern:
          'Aturan hukum = Dasar Negara; Sikap harian = Pandangan Hidup; 3 Dimensi = Dasar, Instrumental, Praksis.',
        speechText:
          'Bab satu membahas Kedudukan Pancasila. Sebagai dasar negara di Pembukaan UUD 1945 alinea keempat, Pancasila sumber segala hukum. Sebagai pandangan hidup, menuntun sikap harian. Sebagai ideologi terbuka, memiliki nilai dasar, instrumental, dan praksis.',
      },
      {
        id: 'pkn-2',
        chapterTitle: 'Bab 2A: Konstitusi, BPUPKI & Pengesahan UUD 1945 oleh PPKI',
        summaryPoints: [
          '**Tabel 2A: Jenis Konstitusi & Sejarah Perancangan–Pengesahan UUD 1945**\n| Topik Sejarah | Pengertian & Peran Lembaga | Ciri & Putusan Penting | Fakta Wajib SAS |\n| --- | --- | --- | --- |\n| Konstitusi Negara | Hukum dasar penyelenggaraan negara. | **Pembagian:**<br>1. Tertulis (UUD NRI Tahun 1945)<br>2. Tidak Tertulis (Konvensi negara) | Membatasi kekuasaan & menjamin hak warga |\n| BPUPKI vs PPKI | **Perbedaan Peran:**<br>1. BPUPKI: perancang naskah awal UUD<br>2. PPKI: pengesah resmi UUD 1945 | **Tokoh & Tanggal:**<br>1. BPUPKI Sidang II: Panitia Kecil Prof. Soepomo<br>2. PPKI (18 Agt 1945): sahkan UUD & pilih Presiden | PPKI tetapkan Ir. Soekarno & Drs. Moh. Hatta |',
        ],
        formulasOrRules: [
          'Jangan Tertukar: Perancang UUD = BPUPKI (Soepomo) · Pengesah 18 Agustus 1945 = PPKI.',
        ],
        keyExamples: [
          'Sidang PPKI 18 Agustus 1945 mengesahkan UUD 1945 serta memilih Soekarno–Hatta.',
        ],
        thinkingPattern:
          'BPUPKI (Soepomo) = merancang; PPKI 18 Agt 1945 = mengesahkan UUD & memilih Soekarno-Hatta.',
        speechText:
          'Bab dua A membahas Konstitusi tertulis dan tidak tertulis. Naskah UUD 1945 dirancang oleh BPUPKI panitia kecil Profesor Soepomo dan disahkan secara resmi oleh PPKI pada 18 Agustus 1945 sekaligus memilih Soekarno dan Hatta.',
      },
      {
        id: 'pkn-3',
        chapterTitle: 'Bab 2B: Sifat, Amandemen, Pasal 31/34 & Tata Tertib',
        summaryPoints: [
          '**Tabel 2B: Sifat UUD 1945, Pasal Kesejahteraan & Kepatuhan Tata Tertib**\n| Materi UUD | Pengertian Resmi | Ciri, Sifat & Tujuan | Contoh Penerapan SAS |\n| --- | --- | --- | --- |\n| Sifat & Amandemen | Hukum dasar tertulis paling tinggi RI. | **Sifat Utama:**<br>1. Singkat: memuat aturan pokok saja<br>2. Supel: luwes ikut zaman lewat amandemen | Amandemen sesuaikan zaman tanpa rusak pokok |\n| Pasal 31, 34 & Tata Tertib | Jaminan pendidikan, sosial & tertib. | **Pasal & Tujuan:**<br>1. Pasal 31: hak pendidikan warga<br>2. Pasal 34: negara pelihara fakir miskin<br>3. Tata tertib: aman, damai, adil | Beasiswa siswa kurang mampu;<br>Hadir tepat waktu berseragam rapi |',
        ],
        formulasOrRules: [
          'Sifat UUD 1945 = Singkat & Supel (luwes diamandemen) · Pasal 31 = Pendidikan · Pasal 34 = Fakir Miskin.',
        ],
        keyExamples: [
          'Sifat supel UUD 1945 berarti luwes mampu menyesuaikan perkembangan zaman.',
        ],
        thinkingPattern:
          'Supel = luwes lewat amandemen; Pasal 31 = pendidikan, Pasal 34 = fakir miskin; tertib = damai adil.',
        speechText:
          'Bab dua B membahas sifat UUD 1945 yang singkat dan supel atau luwes menghadapi zaman melalui amandemen. Pasal 31 menjamin hak pendidikan, Pasal 34 memelihara fakir miskin, dan tata tertib mewujudkan kehidupan tertib serta adil.',
      },
      {
        id: 'pkn-4',
        chapterTitle: 'Bab 3: Tata Urutan Peraturan Perundang-Undangan (UU No. 12/2011)',
        summaryPoints: [
          '**Tabel 3: Hierarki 7 Peraturan, Uji Materiil, Asas & Tahapan**\n| Materi Hukum | Pengertian & Dasar | Urutan / Lembaga / Asas | Contoh Penerapan SAS |\n| --- | --- | --- | --- |\n| Hierarki 7 Peraturan | Tata urutan hukum Pasal 7 UU 12/2011. | **Urutan Atas → Bawah:**<br>1. UUD 1945 · 2. Tap MPR · 3. UU/Perppu<br>4. PP · 5. Perpres · 6. Perda Prov<br>7. Perda Kabupaten / Kota | *Lex superior*: aturan rendah tak boleh lawan aturan tinggi |\n| Uji Materiil & Daerah | Uji kesesuaian & pembentuk Perda. | **Perbedaan Kewenangan:**<br>1. Uji UU terhadap UUD → MK<br>2. Uji PP/Perpres/Perda → MA<br>3. Perda Sidoarjo: DPRD Kab. + Bupati | Perda lawan UU diuji MA;<br>UU lawan UUD diuji MK |\n| Asas & Kepatuhan | Prinsip susun aturan & taat hukum. | **Asas & Tahap:**<br>1. Keterbukaan: transparan publik<br>2. Kejelasan rumusan: tak multitafsir<br>3. Sosialisasi wajib usai pengesahan | Warga patuh aturan atas kesadaran hukum diri sendiri |',
        ],
        formulasOrRules: [
          '7 Tingkat: UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota. Uji UU = MK; Bawah UU = MA.',
        ],
        keyExamples: [
          'Genting memaksa → Presiden tetapkan Perppu; Pelaksana UU → Peraturan Pemerintah (PP).',
        ],
        thinkingPattern:
          'Uji UU = MK; Uji PP/Perpres/Perda = MA; Terbawah = Perda Kab/Kota; Genting = Perppu.',
        speechText:
          'Bab tiga membahas Tata Urutan Peraturan UU 12 Tahun 2011 dari UUD 1945 hingga Perda Kabupaten atau Kota berdasar asas lex superior. MK menguji Undang-Undang terhadap UUD, sedangkan MA menguji peraturan di bawah Undang-Undang.',
      },
    ],
  },

  prakarya: {
    subjectId: 'prakarya',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Prakarya Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, Erlangga, Ruangguru, Zenius): Kerajinan Limbah & 3R, Rekayasa Penjernihan Air, Serealia–Kacang–Umbi, serta Hasil Samping & Masak.',
    sources: [
      {
        title: 'Buku Panduan Guru Prakarya: Kerajinan, Rekayasa & Pengolahan SMP Kelas VIII Edisi Revisi (Dewi Sri Handayani Nusantara, Vina Dwiyanti, dkk.)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Kerajinan Bahan Limbah 3R, Penjernihan Air, & Serealia-Umbi Kelas 8',
        publisher: 'Ruangguru Blog, Erlangga & Modul Kearifan Lokal Sidoarjo',
        url: 'https://www.ruangguru.com/blog',
      },
      {
        title: 'Materi Pengolahan Pangan Nabati, Hasil Samping & Teknik Masak SMP',
        publisher: 'Zenius Blog & Kompas Skola',
        url: 'https://www.zenius.net/blog',
      },
    ],
    sections: [
      {
        id: 'prk-1',
        chapterTitle: 'Bab 1: Kerajinan Bahan Limbah & Prinsip 3R',
        summaryPoints: [
          '**Tabel 1: Jenis Bahan Limbah, Prinsip 3R, Tahapan & Syarat Karya**\n| Materi | Pengertian & Perbedaan | Ciri, Tahapan & Syarat Baku | Kearifan Sidoarjo & SAS |\n| --- | --- | --- | --- |\n| Organik vs Anorganik | **Perbedaan Asal:**<br>1. Organik: sisa makhluk mudah urai<br>2. Anorganik: limbah pabrik sulit urai | **Pembagian Sifat:**<br>1. Organik Lunak: eceng gondok, jagung<br>2. Organik Keras: kerang, tempurung<br>3. Anorganik: plastik sachet / keramik | Kerang Sedati Sidoarjo = keras organik;<br>Pecahan keramik = Mozaik |\n| Prinsip 3R | Tiga pilar kelola sampah lestari. | **Perbedaan 3R:**<br>1. Reduce: kurangi sampah sejak awal<br>2. Reuse: pakai ulang tanpa ubah bentuk<br>3. Recycle: daur ulang jadi produk baru | Bawa tumbler = Reduce;<br>Botol bekas jadi pot = Recycle |\n| Tahap, Syarat, Vernis | Olah bahan, ergonomis & pelapisan. | **Tahap & 5 Syarat:**<br>1. Pilah → Bersih → Kering → Warna<br>2. Guna, Nyaman, Luwes, Aman, Indah<br>3. Vernis: kilap & cegah jamur | Kemasan mika berlabel lindungi karya & tarik pembeli |',
        ],
        formulasOrRules: [
          'Cangkang kerang = Keras Organik · Plastik = Lunak Anorganik · Bawa tumbler = Reduce.',
        ],
        keyExamples: [
          'Tempel pecahan keramik di vas = Teknik Mozaik; Vernis = kilap estetis & anti jamur.',
        ],
        thinkingPattern:
          'Makhluk hidup = Organik, Pabrik = Anorganik; Kurangi awal = Reduce, Daur baru = Recycle.',
        speechText:
          'Bab satu membahas Kerajinan Limbah dan 3R. Limbah organik berasal dari makhluk hidup seperti eceng gondok lunak dan cangkang kerang Sedati keras organik. Reduce mencegah sampah seperti membawa tumbler, reuse memakai ulang, dan recycle mendaur ulang menjadi karya baru.',
      },
      {
        id: 'prk-2',
        chapterTitle: 'Bab 2: Rekayasa Alat Penjernihan Air Sederhana',
        summaryPoints: [
          '**Tabel 2: Syarat Air Bersih, Metode, Media Filter & K3 Perakitan**\n| Materi | Pengertian & Metode | Ciri & Fungsi Spesifik Bahan | Penerapan & Soal SAS |\n| --- | --- | --- | --- |\n| Syarat & Metode | Kelayakan air & kerja penjernihan. | **Syarat & Metode:**<br>1. Fisik: jernih, tak berbau, tak berasa<br>2. Filtrasi: saring partikel padat<br>3. Sedimentasi: endap (Koagulasi = gumpal) | Air bersih bebas endapan lumpur & bau menyengat |\n| Media Alami & Buatan | Bahan saring, adsorben & koagulan. | **Fungsi 5 Bahan:**<br>1. Kerikil & Pasir: saring kotoran<br>2. Ijuk aren: tahan pasir agar tak hanyut<br>3. Arang batok: serap bau, warna, racun<br>4. Tawas/Kelor: gumpalkan lumpur<br>5. Kaporit: desinfektan bunuh kuman | Biji kelor = koagulan hayati alami;<br>Arang = serap bau (adsorpsi) |\n| Uji Coba & K3 | Evaluasi fungsi alat & keselamatan. | **Aturan Wajib:**<br>1. Usai rakit wajib uji aliran & kejernihan<br>2. Potong PVC pakai sarung tangan | Sayat menjauhi badan cegah luka iris |',
        ],
        formulasOrRules: [
          '5 Bahan: Pasir=saring · Ijuk=tahan pasir · Arang=bau/warna · Tawas/Kelor=gumpalkan · Kaporit=bunuh kuman.',
        ],
        keyExamples: [
          'Setelah perakitan alat penjernih selesai, tahap selanjutnya = uji coba & evaluasi.',
        ],
        thinkingPattern:
          'Ijuk = tahan pasir; Arang = serap bau; Tawas/Kelor = gumpal lumpur; Kaporit = bunuh kuman.',
        speechText:
          'Bab dua membahas Rekayasa Penjernihan Air. Syarat fisik air jernih, tidak berbau, dan tidak berasa dengan metode filtrasi serta sedimentasi. Pasir menyaring, ijuk menahan pasir, arang menyerap bau, tawas atau biji kelor menggumpalkan lumpur, dan kaporit membunuh kuman.',
      },
      {
        id: 'prk-3',
        chapterTitle: 'Bab 3A: Serealia, Kacang-Kacangan, Umbi & Bahan Setengah Jadi',
        summaryPoints: [
          '**Tabel 3A: 3 Golongan Pangan Nabati & Keunggulan Bahan Setengah Jadi**\n| Materi | Pengertian & Gizi | Ciri & Manfaat Utama | Contoh Produk & Soal SAS |\n| --- | --- | --- | --- |\n| Serealia, Kacang, Umbi | 3 golongan sumber pati & protein. | **Perbedaan:**<br>1. Serealia: rumput berpati (energi)<br>2. Kacang: polong kaya PROTEIN & serat<br>3. Umbi: organ tanah penyimpan pati | Serealia: padi, jagung, gandum;<br>Kacang: kedelai, kacang hijau;<br>Umbi: singkong, talas |\n| Bahan Setengah Jadi | Olahan baku siap masak (tepung/pipih). | **Keunggulan:**<br>1. Memperpanjang daya simpan produk<br>2. Luwes diolah jadi aneka pangan<br>3. Hemat ruang simpan & distribusi | Tepung tapioka, tepung beras + bandeng Sidoarjo |',
        ],
        formulasOrRules: [
          'Kacang = Protein nabati · Serealia/Umbi = Karbohidrat · Setengah jadi = perpanjang daya simpan.',
        ],
        keyExamples: [
          'Mengolah singkong menjadi tepung tapioka bertujuan memperpanjang daya simpan & nilai jual.',
        ],
        thinkingPattern:
          'Padi = Serealia, Kedelai = Protein kacang, Singkong = Umbi; Setengah jadi = tahan lama.',
        speechText:
          'Bab tiga A membahas Serealia, Kacang, dan Umbi. Serealia dan umbi sumber energi karbohidrat, sedangkan kacang-kacangan kaya protein nabati. Olahan setengah jadi seperti tepung memperpanjang daya simpan dan mempermudah pengolahan lanjutan.',
      },
      {
        id: 'prk-4',
        chapterTitle: 'Bab 3B: Hasil Samping Pangan, Teknik Masak & Pengemasan',
        summaryPoints: [
          '**Tabel 3B: Pemanfaatan Hasil Samping, Teknik Panas Masak & Kemasan**\n| Materi | Pengertian Resmi | Ciri & Fungsi Teknik | Contoh Produk & Soal SAS |\n| --- | --- | --- | --- |\n| Hasil Samping Pangan | Sisa proses pangan masih bergizi. | **Contoh Wajib:**<br>1. Bekatul: serbuk kulit ari giling padi<br>2. Ampas kedelai: sisa tahu → Tempe Gembus | Kue kering bekatul & keripik kulit singkong |\n| Teknik Masak & Kemas | Panas basah vs kering & bungkus. | **Perbedaan Teknik:**<br>1. Moist Heat: Steaming (kukus jaga gizi)<br>2. Dry Heat: Baking (oven tanpa minyak)<br>3. Standing Pouch kedap udara + label | Kukus ubi = Steaming;<br>Kue bekatul oven = Baking |',
        ],
        formulasOrRules: [
          'Bekatul = kulit ari padi · Tempe gembus = ampas kedelai · Kukus = Steaming · Oven = Baking.',
        ],
        keyExamples: [
          'Kue bekatul renyah tanpa minyak goreng dimasak dengan teknik Baking (memanggang).',
        ],
        thinkingPattern:
          'Kulit ari = Bekatul, Ampas tahu = Tempe gembus; Kukus = Steaming, Oven = Baking.',
        speechText:
          'Bab tiga B membahas Hasil Samping, Teknik Masak, dan Kemasan. Bekatul adalah kulit ari padi, dan ampas tahu diolah menjadi tempe gembus. Mengukus adalah steaming untuk menjaga gizi, sedangkan memanggang di oven adalah baking.',
      },
    ],
  },

  'seni-budaya': {
    subjectId: 'seni-budaya',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Seni Budaya Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan CP Fase D & ATP Sem 1 (Kemendikdasmen, Erlangga, Ruangguru, Sidoarjo): Perspektif–Grid–Tekstur, Poster–Ragam Hias–Batik Jetis–Mock Up, Musik Daerah, dan Tari Tradisi.',
    sources: [
      {
        title: 'Buku Panduan Guru Seni Rupa, Musik & Tari SMP Kelas VIII Edisi Revisi (Rasjoyo, Ahmad Mutohar, dkk.)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Gambar Perspektif, Ragam Hias, Musik Daerah & Seni Tari Nusantara',
        publisher: 'Ruangguru Blog, Zenius Blog & Buku Erlangga',
        url: 'https://www.ruangguru.com/blog',
      },
      {
        title: 'Kajian Budaya Daerah Kab. Sidoarjo: Kampung Batik Jetis & Tari Banjar Kemuning',
        publisher: 'Modul Seni Budaya Kab. Sidoarjo & Dinas Pendidikan Jatim',
        url: 'https://www.zenius.net/blog',
      },
    ],
    sections: [
      {
        id: 'sbd-1',
        chapterTitle: 'Bab 1: Seni Rupa — Perspektif, Skala Grid, Tekstur & Ilustrasi',
        summaryPoints: [
          '**Tabel 1: Hukum Perspektif, Sudut Pandang, Grid & Teknik Seni Rupa**\n| Konsep | Pengertian Resmi | Ciri Visual & Rumus Baku | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Perspektif & Sudut | Gambar 3D di bidang datar sesuai mata. | **Perbedaan & Sudut:**<br>1. 1 Titik: bidang sejajar (lorong lurus)<br>2. 2 Titik: sudut miring (2 dinding)<br>3. Mata Katak (bawah) vs Burung (atas) | Garis sejajar mata = Horizon;<br>Sudut halaman = 2 titik hilang |\n| Tekstur & Warna | Unsur raba, komposisi & suhu warna. | **Ciri-ciri:**<br>1. Tekstur Semu: tampak kasar tapi halus<br>2. Asimetris: 1 besar imbang banyak kecil<br>3. Warna Hangat: merah, jingga, kuning | Kulit kayu di kanvas = Semu;<br>Kendi vs apel = Asimetris |\n| Grid, Dusel, Karikatur | Perbesaran kotak, gosok & sindir lucu. | **Aturan & Teknik:**<br>1. Grid n×: Panjang×n, Lebar×n, kotak×n<br>2. Dusel: gosok arsir kapas/tisu<br>3. Karikatur: kepala besar sindir lucu | 18×12 cm grid 2 cm kali 2× → 36×24 cm grid 4 cm |',
        ],
        formulasOrRules: [
          'Grid n kali: kalikan Panjang, Lebar, DAN sisi kotak dengan n! Warna Hangat = Merah, Jingga, Kuning.',
        ],
        keyExamples: [
          'Gambar tugu dari bawah = Mata Katak; Gosok arsir pensil 4B pakai kapas = Teknik Dusel.',
        ],
        thinkingPattern:
          'Lorong = 1 titik, Sudut = 2 titik; Bawah = Mata Katak; Grid ×2 = kalikan semua termasuk sisi kotak!',
        speechText:
          'Bab satu Seni Budaya membahas Perspektif dan Seni Rupa. Lorong lurus memakai satu titik hilang, sudut gedung dua titik hilang, dan dari bawah disebut mata katak. Tekstur semu tampak kasar tetapi halus diraba. Teknik grid mengalikan semua ukuran termasuk kotak, dusel menggosok arsir, dan warna hangat merah, jingga, kuning.',
      },
      {
        id: 'sbd-2',
        chapterTitle: 'Bab 2: Desain Poster, Ragam Hias, Batik Jetis & Mock-Up 3D',
        summaryPoints: [
          '**Tabel 2: Poster, Ragam Hias Nusantara, Batik Sidoarjo & Mock-Up 3D**\n| Karya / Teknik | Pengertian Resmi | Ciri, Jenis & Tahapan | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Poster & Tipografi | Media visual teks mudah dibaca jauh. | **Prinsip:**<br>1. Hierarki: judul dicetak paling besar<br>2. Sans-Serif: huruf bersih tanpa kait | Judul "AYO JAGA KEBERSIHAN!" terbaca jelas dari jauh |\n| Ragam Hias & Stilisasi | Ornamen hias (Flora, Fauna, Geometris). | **Ciri & Teknik:**<br>1. Geometris: bangun datar (Kawung, Tumpal)<br>2. Stilisasi: gayakan alam tak hilang ciri | Menggayakan udang & bandeng jadi batik = Stilisasi |\n| Batik Jetis & Mock-Up | Batik Sidoarjo & purwarupa kemasan 3D. | **Ciri & Tahap Mock-Up:**<br>1. Batik Jetis: Udang-Bandeng, lilin malam<br>2. Karya 3D: panjang, lebar, tinggi, volume<br>3. Mock-up: pola → grafis → potong → rakit | Uji kemasan Bandeng = Mock-Up;<br>Patung, vas = karya 3D |',
        ],
        formulasOrRules: [
          'Tahap Mock-Up: Pola jaring → Grafis → Potong → Rakit. Malam batik = perintang warna kain.',
        ],
        keyExamples: [
          'Kawung, Tumpal, Pilin = Ragam Hias Geometris; Batik Sidoarjo = Kampung Batik Jetis.',
        ],
        thinkingPattern:
          'Judul besar = Hierarki; Tanpa kait = Sans-Serif; Kawung = Geometris; Jetis = Sidoarjo.',
        speechText:
          'Bab dua membahas Poster, Ragam Hias, dan Mock-up. Poster memakai hierarki visual dan huruf Sans-Serif tanpa kait. Ragam hias geometris mencakup kawung dan tumpal, stilisasi menggayakan bentuk alam. Kampung Batik Jetis Sidoarjo bermotif udang-bandeng memakai malam, dan mock-up adalah purwarupa kemasan tiga dimensi.',
      },
      {
        id: 'sbd-3',
        chapterTitle: 'Bab 3A: Apresiasi Seni Musik Daerah Nusantara',
        summaryPoints: [
          '**Tabel 3A: Tangga Nada Pentatonis, Sumber Bunyi & Ansambel Musik**\n| Unsur Musik | Pengertian & Klasifikasi | Ciri Karakter / Jenis Alat | Contoh Alat & Lagu SAS |\n| --- | --- | --- | --- |\n| Slendro vs Pelog | Dua laras pentatonis gamelan Jawa. | **Perbedaan:**<br>1. Slendro (5 nada): gembira, lincah<br>2. Pelog (7 nada): syahdu, tenang | Pengiring tembang dolanan dan klenengan Jawa |\n| 4 Sumber Bunyi | Klasifikasi alat berdasar sumber getar. | **Pembagian:**<br>1. Idiofon: badan alat (Saron, Angklung)<br>2. Membranofon: kulit (Kendang)<br>3. Kordofon: senar (Sasando)<br>4. Aerofon: tiupan udara (Suling) | Kendang, Saron, Suling = Membran, Idio, Aero |\n| Ansambel & Lagu | Sajian berkelompok & lagu Jatim. | **Perbedaan & Pesan:**<br>1. Sejenis: 1 jenis alat (20 angklung)<br>2. Campuran: kendang+siter+suling<br>3. "Rek Ayo Rek": ajakan ramah bersama | "Rek Ayo Rek" berdialek Suroboyoan riang |',
        ],
        formulasOrRules: [
          'Sumber Bunyi: Idio = badan · Membran = kulit · Kordo = senar · Aero = udara. Slendro = riang · Pelog = tenang.',
        ],
        keyExamples: [
          '20 pemain angklung saja = Ansambel Sejenis; Kendang+siter+suling = Campuran.',
        ],
        thinkingPattern:
          'Idio=badan, Membran=kulit, Kordo=dawai, Aero=tiup; Slendro=gembira, Pelog=syahdu.',
        speechText:
          'Bab tiga A membahas Seni Musik Daerah. Slendro gembira lincah dan Pelog syahdu tenang. Empat sumber bunyi adalah idiofon saron dan angklung, membranofon kendang, kordofon sasando, dan aerofon suling. Ansambel sejenis memakai satu jenis alat, campuran beragam alat, dan lagu Rek Ayo Rek mengajak keramahtamahan.',
      },
      {
        id: 'sbd-4',
        chapterTitle: 'Bab 3B: Seni Tari Tradisi Jawa Timur & Kabupaten Sidoarjo',
        summaryPoints: [
          '**Tabel 3B: Unsur Tari, Pola Lantai, Tari Rakyat, Remo & Banjar Kemuning**\n| Unsur / Tarian | Pengertian Resmi | Ciri & Makna Gerakan | Contoh & Soal SAS |\n| --- | --- | --- | --- |\n| Unsur & Pola Lantai | Elemen mutu tari & lintasan panggung. | **Unsur & Pola:**<br>1. Wiraga (gerak), Wirama (tempo), Wirasa<br>2. Pola Lurus: kesan tegas, kokoh, tertib<br>3. Pola Lengkung: kesan lembut dinamis | Gerak selaras kendang = Wirama;<br>Tari pahlawan = Garis Lurus |\n| Rakyat, Remo & Kemuning | Tari tradisi Jatim & ikon Sidoarjo. | **Ciri & Makna:**<br>1. Tari Rakyat: tumbuh bebas di desa<br>2. Tari Remo: hentak kaki gongseng & sampur<br>3. Banjar Kemuning: doa istri nelayan | Tari Banjar Kemuning (Sedati) kebanggaan Sidoarjo |',
        ],
        formulasOrRules: [
          '3 Unsur: Wiraga (gerak) · Wirama (tempo) · Wirasa (rasa). Pola garis lurus = kokoh, tegas, tertib.',
        ],
        keyExamples: [
          'Tari Banjar Kemuning (Sedati, Sidoarjo) melambangkan ketangguhan & doa istri nelayan.',
        ],
        thinkingPattern:
          'Wirama = tempo musik; Garis lurus = tegas kokoh; Remo = gongseng kaki; Banjar Kemuning = Sedati.',
        speechText:
          'Bab tiga B membahas Seni Tari Tradisi. Tiga unsur tari adalah wiraga, wirama ketepatan irama, dan wirasa. Pola lantai garis lurus memberi kesan tegas dan kokoh. Tari rakyat tumbuh bebas di masyarakat, Tari Remo berciri gongseng kaki, dan Tari Banjar Kemuning dari Sedati Sidoarjo melambangkan ketangguhan istri nelayan.',
      },
    ],
  },
};
