import type { SubjectStudyMaterial } from '../types';

export const STUDY_MATERIALS: Record<string, SubjectStudyMaterial> = {
  'bahasa-indonesia': {
    subjectId: 'bahasa-indonesia',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Bahasa Indonesia Kelas VIII · TA 2026/2027',
    overview:
      'Ringkasan inti siap hafal sesuai Buku Siswa Bahasa Indonesia Kelas VIII Edisi Revisi Kemendikdasmen & Arahan Sidoarjo 2026/2027: Teks LHO, Iklan-Slogan-Poster, serta Artikel Ilmiah Populer.',
    sources: [
      {
        title: 'Buku Siswa Bahasa Indonesia SMP/MTs Kelas VIII Edisi Revisi (Elly Delfia & Maya Lestari Gusfitri)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Cara Membuat Teks Laporan Hasil Observasi & Kaidah Kebahasaannya',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/cara-membuat-teks-laporan-hasil-observasi-dan-kaidah-kebahasaannya',
      },
      {
        title: 'Teks Persuasi & Kaidah Iklan, Slogan, Poster serta Artikel Ilmiah Populer',
        publisher: 'Zenius Blog & Kompas Skola',
        url: 'https://www.kompas.com/skola/read/2023/11/08/033000569/pengertian-artikel-ilmiah-populer-dan-ciri-cirinya',
      },
    ],
    sections: [
      {
        id: 'bind-1',
        chapterTitle: 'Bab 1: Teks Laporan Hasil Observasi (LHO)',
        summaryPoints: [
          '**Tabel 1: Struktur & Ciri Teks LHO (Buku Kemendikbud)**\n| Bagian / Konsep | Pengertian Resmi | Ciri-Ciri & Penanda | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Teks LHO | Paparan fakta pengamatan objek | Objektif, bebas opini pribadi | Pengamatan mangga tanpa pujian |\n| Pernyataan Umum | Pembuka definisi & klasifikasi | Paragraf 1; kopula: adalah, merupakan | "Lele adalah ikan air tawar..." |\n| Deskripsi Bagian | Perincian ciri fisik & habitat | Faktual, memuat ukuran/fisik | "Batang 2,4 m, daun hijau tua." |\n| Deskripsi Manfaat | Penutup kegunaan objek (opsional) | Penanda: bermanfaat, berguna | "Lidah buaya pelembap kulit." |\n| Kuantitatif vs Kualitatif | Jenis data pengamatan objek | Angka terukur vs deskripsi mutu | Ekor 32 cm vs daun hijau runcing |\n| Deduktif vs Induktif | Letak kalimat utama paragraf | Awal paragraf vs akhir paragraf | Simpulan di akhir = Induktif |\n| Deskripsi vs Eksposisi | Tujuan penyajian paragraf | Lukis fisik vs papar data/fungsi | Ciri daun vs fungsi pohon bakau |\n| Kaidah EYD V | Huruf miring & tanda baca baku | Asing=miring; koma sblm "tetapi"; ":" rinci | *online*, *gedhang*; "..., tetapi..."; "...berikut: buku, pensil." |',
        ],
        formulasOrRules: [
          'LHO = 100% Fakta; tolak kata subjektif ("paling istimewa"). Urutan: topik → observasi → kerangka → sunting EYD V.',
        ],
        keyExamples: [
          '"Sepeda motor beroda dua berdiameter 17 inci." (Fakta); "Menyiapkan: buku, penggaris, dan pensil."',
        ],
        thinkingPattern:
          'Definisi "adalah" = Pernyataan Umum; rincian fisik = Deskripsi Bagian; kegunaan = Manfaat; inti akhir = Induktif.',
        speechText:
          'Bab satu Teks LHO memaparkan fakta objektif tanpa opini. Strukturnya pernyataan umum dengan kopula adalah, deskripsi bagian merinci fisik dan angka kuantitatif, serta deskripsi manfaat opsional. Paragraf deduktif kalimat utamanya di awal, induktif di akhir. Istilah asing dan daerah dicetak miring, tanda koma dipakai sebelum tetapi, dan titik dua sebelum perincian.',
      },
      {
        id: 'bind-2',
        chapterTitle: 'Bab 2: Iklan, Slogan, dan Poster',
        summaryPoints: [
          '**Tabel 2: Perbedaan Iklan, Slogan, Poster & Kaidah Bahasa**\n| Jenis / Kaidah | Pengertian Resmi | Ciri-Ciri Utama | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Iklan Komersial | Bujukan agar khalayak membeli produk | Unggul produk, diskon, cari laba | "Sepatu Lari, Diskon 25%!" |\n| Iklan Nonkomersial | Ajakan layanan kepedulian publik | Tanpa laba; isu sosial/lingkungan | "Matikan Lampu, Hemat Energi!" |\n| Unsur Informasi Iklan | Kelengkapan pesan iklan efektif | Produk, keunggulan, sasaran, kontak | Harga, manfaat, cara pesan jelas |\n| Slogan | Rangkaian kata pendek mudah diingat | Padat makna, berirama, tanpa gambar | "Sekolah Sehat, Generasi Hebat." |\n| Poster | Plakat gambar & kata di tempat umum | Gambar dominan, warna kontras | Poster kurangi plastik di mading |\n| Kalimat Persuasif | Kalimat ajakan halus & sukarela | Kata ajakan: "Yuk", "Mari", "Ayo" | "Yuk, baca 15 menit tiap hari!" |\n| Kalimat Imperatif | Kalimat perintah atau larangan tegas | "-lah" (perintah) / "Jangan" + (!) | "Buanglah sampah!" / "Jangan..." |',
        ],
        formulasOrRules: [
          'Tahap poster: topik → sasaran → pesan singkat → tata letak gambar & huruf kontras.',
        ],
        keyExamples: [
          '"Mari donor darah!" → Persuasif; "Buanglah sampah pada tempatnya!" → Imperatif perintah.',
        ],
        thinkingPattern:
          'Hanya kata pendek = Slogan; gambar tempel = Poster; cari laba = Komersial; "Yuk/Mari" = Persuasif; "-lah/Jangan + !" = Imperatif.',
        speechText:
          'Bab dua membahas Iklan, Slogan, dan Poster. Iklan komersial menjual barang demi laba, iklan nonkomersial mengajak kepedulian sosial, slogan berupa kalimat pendek mudah diingat, dan poster memadukan gambar mencolok dengan teks singkat. Kalimat persuasif memakai kata yuk atau mari, sedangkan imperatif memakai partikel lah atau kata jangan dengan tanda seru.',
      },
      {
        id: 'bind-3',
        chapterTitle: 'Bab 3: Artikel Ilmiah Populer',
        summaryPoints: [
          '**Tabel 3: Fakta, Opini, Perbandingan, Analogi & Pengumpulan Data**\n| Konsep | Pengertian Resmi | Ciri-Ciri Penanda | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Artikel Ilmiah Populer | Tulisan berisi ilmu pengetahuan dengan bahasa ringan | Berdasarkan fakta riset, komunikatif untuk umum | Artikel majalah remaja tentang manfaat tidur cukup |\n| Fakta | Pernyataan peristiwa nyata yang dapat dibuktikan | Memuat angka, data resmi, tanggal, objektif | "Sampah makanan menyumbang 40% sampah rumah tangga." |\n| Opini | Pandangan atau penilaian subjektif penulis | Kata: sebaiknya, menurut pendapat, mungkin, paling | "Menurut pakar, sarapan sangat baik..." / "Sebaiknya..." |\n| Kalimat Perbandingan | Membandingkan dua hal setara secara langsung | Kata hubung: "lebih ... daripada", berbeda dengan | "Buku cetak lebih tenang daripada menggulir ponsel." |\n| Kalimat Analogi | Membandingkan dua hal berbeda secara kiasan | Kata kias: "ibarat", "bagaikan", "laksana" | "Pembuluh darah ibarat jalan raya pengantar pasokan." |\n| Sinonim & Antonim | Hubungan makna kata | Sinonim = sama arti; Antonim = lawan arti | Sinonim peserta didik = siswa; Antonim inklusif = eksklusif |\n| 1. Wawancara | Tanya jawab lisan langsung dengan narasumber | Susun daftar tanya, rekam, bersikap santun | Menanya ahli tata kota soal ruang terbuka hijau |\n| 2. Kuesioner (Angket) | Daftar pertanyaan tertulis untuk banyak responden | Diisi serentak responden (tertutup/terbuka) | Survei kebiasaan sarapan seluruh siswa kelas VIII |\n| 3. Studi Pustaka | Membaca buku, jurnal, atau tulisan orang lain | Mengutip data rujukan resmi secara jujur | Membaca jurnal riset pengolahan limbah cair |',
        ],
        formulasOrRules: [
          'Perbandingan = dua objek setara ("lebih ... daripada"); Analogi = dua objek beda jenis secara kias ("ibarat / bagaikan").',
          'Fakta = angka terukur & bukti nyata; Opini = kata dugaan/saran ("sebaiknya", "menurut", "paling").',
        ],
        keyExamples: [
          '"Kopi lokal lebih harum daripada minuman botol." → Perbandingan; "Otak bagaikan prosesor." → Analogi.',
          'Mengumpulkan data banyak siswa secara tertulis sekaligus → Kuesioner (angket).',
        ],
        thinkingPattern:
          'Cari kata kunci: "daripada" = Perbandingan; "ibarat/bagaikan" = Analogi; angka data = Fakta; "sebaiknya/menurut" = Opini; tanya lisan = Wawancara; angket tertulis = Kuesioner.',
        speechText:
          'Bab tiga membahas Artikel Ilmiah Populer yang menyajikan fakta ilmiah dengan bahasa komunikatif. Fakta memuat angka bukti nyata, sedangkan opini memakai kata sebaiknya atau menurut. Perbandingan memakai kata lebih daripada, sedangkan analogi memakai kiasan ibarat atau bagaikan. Data dikumpulkan lewat wawancara, kuesioner tertulis, dan membaca tulisan orang lain.',
      },
    ],
  },

  'bahasa-inggris': {
    subjectId: 'bahasa-inggris',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · English Grade 8 · TA 2026/2027',
    overview:
      'One-breath study tables aligned with English for Nusantara Grade 8 (Kemendikdasmen) & Sidoarjo 2026/2027 Guidelines: Short Messages & Opinions, Past/Recount & Shopping Lists, Procedure Text (Udeng Pacul Gowang), and Greeting Cards.',
    sources: [
      {
        title: 'Buku Siswa English for Nusantara SMP/MTs Kelas VIII (Ika Lestari Damayanti, dkk.)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Perbedaan Countable Noun dan Uncountable Noun Beserta Quantifiers',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/countable-noun-dan-uncountable-noun',
      },
      {
        title: 'Mengenal Greeting Card & Procedure Text Bahasa Inggris Kelas 8',
        publisher: 'Ruangguru Blog & Zenius Blog',
        url: 'https://www.ruangguru.com/blog/mengenal-greeting-card-dan-contohnya',
      },
    ],
    sections: [
      {
        id: 'bing-1',
        chapterTitle: 'Unit 1: Short Messages, Opinions & Future Promise',
        summaryPoints: [
          '**Table 1: Short Message Elements & Interpersonal Expressions**\n| Concept / Phrase | Definition & Purpose | Key Markers | Exam Examples |\n| --- | --- | --- | --- |\n| Receiver & Sender | Addressee (top) & writer (bottom) | "To:/Hi" = receiver; "—/Love," = sender | "Hi Dika... — Citra" |\n| Message Purpose | Core communicative aim | "don\'t forget" = remind; "postponed" = moved | "Practice postponed until Friday" |\n| Future Promise | Plan or immediate promise | Subject + will ("I\'ll") + Verb 1 | "I\'ll be home soon" (promise) |\n| Asking Opinion | Asking someone\'s viewpoint | "What do you think...?" / "How do you feel...?" | "How do you feel about the trip?" |\n| Giving Opinion | Stating personal opinion | "In my opinion..." / "I think..." | "In my opinion, trees are great." |\n| Agreement | Supporting idea with reason | "I agree with you because..." | "I agree because songs are fun." |\n| Disagreement | Polite refusal of an idea | "I don\'t think that idea works..." | "I don\'t think that idea works." |\n| Hesitation / Doubt | Expressing uncertainty | "I\'m not sure about that..." | "I\'m not sure about banning straws." |',
        ],
        formulasOrRules: [
          'Top = Receiver, Bottom = Sender; "don\'t forget" = remind; "postponed" = rescheduled; "I\'ll" + V1 = promise.',
        ],
        keyExamples: [
          '"Hi Dika, don\'t forget our poster!" → Purpose: To remind Dika; "postponed" = moved.',
        ],
        thinkingPattern:
          'Top line = Receiver, bottom name = Sender. Check "don\'t forget" (remind), "postponed" (moved), "I\'ll" (promise), "I\'m not sure" (doubt).',
        speechText:
          'Unit one covers Short Messages and Opinions. Top line is the receiver and bottom name is the sender. Words like don\'t forget mean to remind, postponed means rescheduled, and I will shows a future promise. Use What do you think to ask opinion, I agree to support, and I am not sure for hesitation.',
      },
      {
        id: 'bing-2',
        chapterTitle: 'Unit 2: Shopping Lists, Nouns, Quantifiers & Past Events',
        summaryPoints: [
          '**Table 2: Countable/Uncountable Nouns, Quantifiers & Simple Past**\n| Grammar Focus | Definition & Rule | Key Markers | Exam Examples |\n| --- | --- | --- | --- |\n| Countable Nouns | Counted 1, 2, 3...; takes -s/-es | "How many...?" / "There are" | eggs (1 dozen = 12), carrots, bottles |\n| Uncountable Nouns | Liquids, powders; no plural -s | "How much...?" / "There is" | cooking oil, flour, sugar, butter, garlic |\n| Quantifier: Some | Indefinite positive amount | ONLY positive (+) sentences | "We need some sugar and carrots." |\n| Quantifier: Any | Zero or questioned amount | ONLY negative (-) & questions (?) | "There aren\'t any..." / "don\'t have any garlic" |\n| Partitives (Units) | Containers for mass nouns | a [unit] of [noun] | a loaf of bread, bunch of spinach, jar of jam |\n| Past, Recount & Narrative | Ch. 1–2 English for Nusantara | V2 (-ed/irregular); Orientation–Events–Reorientation | "We joined sack race; moral value = kindness" |',
        ],
        formulasOrRules: [
          'Countable = How many / There are; Uncountable = How much / There is; (+) = some; (-)/(?) = any; 1 dozen = 12.',
        ],
        keyExamples: [
          '"How many bottles of milk? We don\'t have any." Flour, sugar, butter, eggs = bake a cake.',
        ],
        thinkingPattern:
          'Check two things: (1) Can it be counted 1-2-3? Yes = How many/There are; No = How much/There is. (2) Negative or Question? Always pick "any"!',
        speechText:
          'Unit two covers Shopping Lists, Nouns, and Quantifiers. Use How many and There are for countable nouns like eggs or bottles, and How much and There is for uncountable nouns like flour or cooking oil. One dozen equals twelve items. Use some in positive sentences and any in negative sentences or questions.',
      },
      {
        id: 'bing-3',
        chapterTitle: 'Unit 3: Procedure Text (Udeng Pacul Gowang) & Greeting Cards',
        summaryPoints: [
          '**Table 3: Procedure Text Structure & Greeting Card Types**\n| Topic / Element | Official Definition | Key Features & Grammar | Sidoarjo & SAS Examples |\n| --- | --- | --- | --- |\n| Procedure: Goal | Purpose of making/doing something | Title: "How to Make..." | "How to Make Udeng Pacul Gowang" (explain steps) |\n| Procedure: Materials | List of items & tools needed | Noun list with quantities | Batik cloth, hardboard, scissors, glue, thread |\n| Procedure: Steps | Ordered instructions to finish goal | Imperative Verb 1 + Sequence words | "First, fold the cloth..." / "Finally, let dry." |\n| Udeng Pacul Gowang | Traditional Sidoarjo batik headwear | Cultural local wisdom icon | Shape symbolizes hard work (pacul) and humility |\n| Card: Receiver | Person addressed by the card | Top line: "Dear [Name]," | "Dear Grandma," (Grandma = receiver) |\n| Card: Body & Wish | Occasion plus sincere prayer/hope | Phrases: "May God bless...", "Get well soon" | "May God bless you" = sincere hope/prayer |\n| Card: Sender | Person who sends the card | Bottom signature line | "Love, Your Granddaughter" |\n| Card Occasions | Matching situation to wish | Win = Congratulations; Sick = Get well soon | 1st place = Congratulations; Fever = Get well soon |',
        ],
        formulasOrRules: [
          'Procedure Imperative Rule: Always start steps with Base Verb (V1) like "Fold", "Cut", "Glue"; "Finally" marks the last step.',
          'Greeting Card Triad: Receiver (Top: Dear...) → Body (Occasion + Wish/Prayer) → Sender (Bottom).',
        ],
        keyExamples: [
          '"First, fold the batik cloth..." → Imperative sentence using base verb "fold".',
          'Friend absent with fever → "Get well soon and take plenty of rest!"',
        ],
        thinkingPattern:
          'Procedure steps always start with V1 (no -ing/-ed) and end with "Finally". Greeting card: Top = Receiver, Prayer ("May God...") = Wish, Bottom = Sender.',
        speechText:
          'Unit three covers Procedure Text and Greeting Cards. Procedure text has Goal, Materials, and Steps using base imperative verbs like fold and sequence connectors ending with Finally. Udeng Pacul Gowang symbolizes hard work and humility. Greeting cards contain Receiver at the top, Body with a wish or prayer, and Sender at the bottom.',
      },
    ],
  },

  'bahasa-jawa': {
    subjectId: 'bahasa-jawa',
    curriculumTag: 'Mulok Provinsi Jawa Timur & Arahan Disdikbud Kab. Sidoarjo · TA 2026/2027',
    overview:
      'Ringkesan cekak gampang diapal miturut Buku Kirtya Basa & Modul Disdikbud Kab. Sidoarjo 2026/2027: Pawarta & Ukara Tanduk-Tanggap, Tembang Macapat Pangkur & Tembung Garba, sarta Wewaton Aksara Jawa Sriwedari.',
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
        chapterTitle: 'Bab 1: Teks Pawarta & Ukara Tanduk–Tanggap',
        summaryPoints: [
          '**Tabel 1: Struktur Pawarta & Paramasastra Ukara Tanduk–Tanggap**\n| Konsep / Jinis | Pangerten Baku | Ciri-Ciri & Titikan | Tuladha Soal SAS |\n| --- | --- | --- | --- |\n| Ariwarti vs Kalawarti | Jinis media cithak pawarta | Ariwarti = terbit saben dina; Kalawarti = berkala | Ariwarti = koran Jawa Pos/Surya |\n| Sifat Pawarta | Syarat penulisan pawarta resmi | Faktual lan objektif miturut kasunyatan | Pawarta banjir tanpa opini pribadi |\n| Teras Pawarta (Lead) | Paragraf kapisan inti pawarta | Ringkesan pokok prastawa ing wiwitan wacan | Paragraf 1 ringkesan prastawa |\n| Unsur 5W+1H | Unsur pambangun pawarta jangkep | Geneya (Why) = jalaran/sebab; Kepriye = proses | "Udan deres saengga ambruk" → Geneya |\n| Ukara Tanduk (Aktif) | Jejer nindakake pakaryan marang lesan | Wasesa nganggo ater-ater anuswara (m-, n-, ny-, ng-) | "Ibu nyapu latar saben esuk." |\n| Ukara Tanggap (Pasif) | Jejer dadi sasaran pakaryan | Wasesa nganggo ater-ater di-, dak-, kok-, utawa seselan -in- | "Buku diwaca adhik." / "tinulis" (tulis + -in-) |',
        ],
        formulasOrRules: [
          'Ngowahi Tanduk dadi Tanggap: Lesan pindah ngarep dadi Jejer → Ater-ater anuswara (maca/nyapu) diganti di- (diwaca/disapu) utawa -in- (tinulis).',
        ],
        keyExamples: [
          '"Adhik maca buku crita rakyat" → Tanggap: "Buku crita rakyat diwaca adhik".',
          '"Serat punika tinulis pujangga" → Ukara tanggap seselan -in-.',
        ],
        thinkingPattern:
          'Deleng wasesane: m-/n-/ny-/ng- = Tanduk; di-/dak-/kok-/-in- = Tanggap. Koran harian = Ariwarti; paragraf awal = Teras pawarta.',
        speechText:
          'Bab siji Basa Jawa ngrembug Pawarta lan Ukara Tanduk Tanggap. Ariwarti terbit saben dina lan pawarta wajib faktual objektif. Teras pawarta ana ing paragraf wiwitan. Ukara tanduk nganggo ater-ater anuswara kaya nyapu lan maca, dene ukara tanggap nganggo di, dak, kok, utawa seselan in kaya tinulis.',
      },
      {
        id: 'bjw-2',
        chapterTitle: 'Bab 2: Tembang Macapat Pangkur & Tembung Garba',
        summaryPoints: [
          '**Tabel 2: Paugeran Tembang Pangkur & Tembung Garba (Sandi Wanda)**\n| Paugeran / Tembung | Pangerten Baku | Ketentuan / Owahing Wanda | Tuladha Soal SAS |\n| --- | --- | --- | --- |\n| Guru Gatra | Cacahing larik saben sapada (bait) | Pangkur nduweni 7 gatra | 7 larik saben sapada |\n| Guru Wilangan | Cacahing wanda (suku kata) sagatra | Pangkur: 8, 11, 8, 7, 12, 8, 8 | Gatra 1 = 8 wanda |\n| Guru Lagu | Tibaning swara vokal pungkasan gatra | Pangkur: a, i, u, a, u, a, i | Gabungan: 8a, 11i, 8u, 7a, 12u, 8a, 8i |\n| Watak Pangkur | Rasa pangrasa tembang Pangkur | Sereng, gagah, mantep, pitutur luhur | Piwulang Serat Wulangreh |\n| Nggancarake Tembang | Parafrase tembang dadi prosa | Ngowahi puisi dadi gancaran tanpa ngowahi makna | Supaya gampang dimangerteni |\n| Garba: prapteng | Gabungan rong tembung ngurangi wanda | prapta + ing (a + i → e) | Tegese: teka ing / tiba di |\n| Garba: narendra | Gabungan rong tembung kawi | nara + endra (a + e → e) | Tegese: ratu utawa raja |\n| Garba: ratwagung | Gabungan rong tembung kawi | ratu + agung (u + a → wa) | Tegese: ratu kang agung |',
        ],
        formulasOrRules: [
          'Apalan Mutlak Pangkur: 7 gatra = 8a – 11i – 8u – 7a – 12u – 8a – 8i.',
          'Tembung Garba: prapteng = prapta + ing; narendra = nara + endra; ratwagung = ratu + agung.',
        ],
        keyExamples: [
          'Nggancarake tembang = ngowahi tembang macapat dadi wujud gancaran/prosa.',
          'Tembung "narendra" asale saka nara + endra.',
        ],
        thinkingPattern:
          'Apalna angka Pangkur 8a-11i-8u-7a-12u-8a-8i lan telung tembung garba wajib: prapteng (prapta+ing), narendra (nara+endra), ratwagung (ratu+agung).',
        speechText:
          'Bab loro ngrembug Tembang Pangkur lan Tembung Garba. Paugeran Pangkur yaiku pitung gatra: 8a, 11i, 8u, 7a, 12u, 8a, 8i. Nggancarake yaiku ngowahi tembang dadi prosa. Tembung garba prapteng saka prapta lan ing, narendra saka nara lan endra, lan ratwagung saka ratu lan agung.',
      },
      {
        id: 'bjw-3',
        chapterTitle: 'Bab 3: Wewaton Panulisan Aksara Jawa (Ejaan Sriwedari)',
        summaryPoints: [
          '**Tabel 3: Wewaton Khusus Aksara Jawa Sriwedari**\n| Kaidah Sriwedari | Aksara / Sandhangan | Aturan Baku | Tuladha Panulisan SAS |\n| --- | --- | --- | --- |\n| Pa Cerek ("re") | ꦉ | Aksara Ra (ꦫ) ora kena dipepet; wajib ganti Pa Cerek | rega (ꦉꦒ), resik (ꦉꦱꦶꦏ꧀), reresik (ꦉꦉꦱꦶꦏ꧀) |\n| Nga Lelet ("le") | ꦊ | Aksara La (ꦭ) ora kena dipepet; wajib ganti Nga Lelet | lemah (ꦊꦩꦃ), lelara (ꦊꦭꦫ) |\n| Pasangan La Pepet | ꧀ꦭꦼ | Nga lelet ora duwe pasangan; yen ing mburi sigeg nganggo ꧀ꦭꦼ | mangan lemper (ꦩꦔꦤ꧀ꦭꦼꦩ꧀ꦥꦼꦂ) |\n| Sandhangan Keret | ꦽ | Kanggo seselan konsonan rangkap + swara "re" | sregep (ꦱꦽꦒꦼꦥ꧀) |\n| Panjingan Wa & La | ꧀ꦮ / ꧀ꦭ | Pasangan kanggo konsonan rangkap w/l ing satembung | swara (ꦱ꧀ꦮꦫ), klapa (ꦏ꧀ꦭꦥ) |\n| Na sigeg + Ca / Ja | ꦚ꧀ꦕ / ꦚ꧀ꦗ | Na mati ketemu Ca/Ja ing satembung malih dadi Nya (ꦚ) | kanca (ꦏꦚ꧀ꦕ), panci (ꦥꦚ꧀ꦕꦶ), banjir (ꦧꦚ꧀ꦗꦶꦂ) |\n| Angka Jawa & Pada Pangkat | ꧐–꧙ (꧇...꧇) | 0=꧐,1=꧑,2=꧒,3=꧓,4=꧔,5=꧕,6=꧖,7=꧗,8=꧘,9=꧙; wajib diapit ꧇...꧇ | Kelas 8 (ꦏꦼꦭꦱ꧀꧇꧘꧇), Taun 2026 (ꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇) |',
        ],
        formulasOrRules: [
          'Telo aturan emas Sriwedari: (1) "re/le" nganggo ꦉ/ꦊ (dudu ꦫꦼ/ꦭꦼ); (2) Na + Ca/Ja = ꦚ꧀ꦕ/ꦚ꧀ꦗ; (3) Angka wajib diapit ꧇...꧇.',
        ],
        keyExamples: [
          'Dwipurwa: "reresik" = ꦉꦉꦱꦶꦏ꧀; "lelara" = ꦊꦭꦫ.',
          '"Kelas 8" = ꦏꦼꦭꦱ꧀꧇꧘꧇; "banjir" = ꦧꦚ꧀ꦗꦶꦂ.',
        ],
        thinkingPattern:
          'Priksa 3 jebakan aksara: aja pilih ra/la dipepet, kanca/panci/banjir mesthi nganggo Nya (ꦚ), lan angka Jawa wajib diapit pada pangkat (꧇...꧇).',
        speechText:
          'Bab telu ngrembug Wewaton Sriwedari. Ra lan La ora kena dipepet nanging nganggo Pa Cerek kanggo re lan Nga Lelet kanggo le, dene sregep nganggo Keret. Na sigeg ketemu Ca utawa Ja malih dadi Nya kaya kanca, panci, lan banjir. Angka Jawa wajib diapit pada pangkat.',
      },
    ],
  },

  btq: {
    subjectId: 'btq',
    curriculumTag: 'Mulok Wajib BTQ Disdikbud Kab. Sidoarjo · Kelas VIII · TA 2026/2027',
    overview:
      'Tabel hafalan cepat BTQ Kelas VIII sesuai Modul Muatan Lokal Kab. Sidoarjo 2026/2027 & Pedoman Tajwid Kemenag RI: 5 Area Makharijul Huruf, Hukum Bacaan Mad, serta Ilmu Imla\' & Rasm Utsmani.',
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
        chapterTitle: 'Bab 1: Makharijul Huruf (5 Area & Kelompok Lidah/Bibir)',
        summaryPoints: [
          '**Tabel 1: 5 Area Makhraj & 4 Kelompok Ujung Lidah (Ibnu al-Jazari)**\n| Makhraj / Kelompok | Pengertian & Letak Anatomi | Huruf Anggota | Ciri Suara & Contoh |\n| --- | --- | --- | --- |\n| Al-Jauf | Rongga mulut dan tenggorokan | ا, و, ي (huruf mad) | Suara bebas mengalir (2 harakat) |\n| Al-Halq | Tenggorokan (pangkal, tengah, ujung) | ء هـ · ع ح · غ خ | Keluar dari pita suara hingga tekak |\n| Dzalqiyah (Lidah) | Ujung lidah ke gusi/langit depan | ل, ن, ر (Lam, Nun, Ra) | Ringan lancar; Ra bergetar (takrir) |\n| Nath\'iyah (Lidah) | Ujung lidah ke PANGKAL gigi seri atas | ط, د, ت (Tha, Dal, Ta) | Menyentuh kulit langit keras pangkal gigi |\n| Litsawiyah (Lidah) | Ujung lidah ke UJUNG gigi seri atas | ظ, ذ, ث (Zha, Dzal, Tsa) | Ujung lidah sedikit menjepit gigi seri atas |\n| Asaliyah / Shafir | Ujung lidah runcing sejajar gigi seri bawah | ص, س, ز (Shad, Sin, Zay) | Desis/siulan tajam; Shad tebal (isti\'la) |\n| Syafawiyah (Bibir) | Pertemuan bibir atau bibir bawah-gigi atas | ف, ب, م, و | ف = bibir bawah+gigi atas; ب م = rapat; و = memonyong |\n| Al-Khaisyum | Pangkal rongga hidung | Suara dengung (ghunnah) | Dengung Nun/Mim bertasydid & ikhfa |',
        ],
        formulasOrRules: [
          'Hafal 4 Kelompok Lidah: Dzalqiyah (ل ن ر) · Nath\'iyah (ط د ت = pangkal gigi) · Litsawiyah (ظ ذ ث = ujung gigi) · Asaliyah (ص س ز = desis/shafir).',
        ],
        keyExamples: [
          'Huruf ف (Fa) = perut bibir bawah menyentuh ujung gigi seri atas; و = bibir memonyong membulat.',
          'Huruf ص (Shad) = Asaliyah bersifat tebal (isti\'la) melengkung ke langit-langit.',
        ],
        thinkingPattern:
          'Bedakan pangkal vs ujung: Nath\'iyah (ط د ت) = pangkal gigi atas; Litsawiyah (ظ ذ ث) = ujung gigi atas; Asaliyah (ص س ز) = suara desis shafir.',
        speechText:
          'Bab satu BTQ membahas Makharijul Huruf. Imam Ibnu al-Jazari membagi lima area: Al-Jauf rongga mulut, Al-Halq tenggorokan, Al-Lisan lidah, Asy-Syafatain dua bibir, dan Al-Khaisyum pangkal hidung. Di lidah ada Dzalqiyah lam nun ra, Nath\'iyah tha dal ta di pangkal gigi, Litsawiyah zha dzal tsa di ujung gigi, dan Asaliyah shad sin zay berdesis shafir. Pada bibir, Fa menyentuh gigi atas dan Wawu memonyong.',
      },
      {
        id: 'btq-2',
        chapterTitle: 'Bab 2: Hukum Bacaan Mad Thabi\'i & 13 Mad Far\'i',
        summaryPoints: [
          '**Tabel 2: Hukum Bacaan Mad & Panjang Harakatnya**\n| Nama Mad | Sebab Terjadinya | Panjang Harakat | Contoh Lafaz Soal SAS |\n| --- | --- | --- | --- |\n| Mad Thabi\'i (Asli) | Fathah+ا, Kasrah+يْ, Dhammah+وْ tanpa sebab | 2 harakat (1 alif) | قَالَ, قِيْلَ, يَقُوْلُ |\n| Mad Far\'i (13 macam) | Mad Asli bertemu hamzah, sukun, atau tasydid | > 2 harakat (cabang) | Terdiri atas 13 hukum cabang mad |\n| Mad Wajib Muttasil | Mad Asli + hamzah dalam SATU kata | 4–5 harakat | جَاۤءَ, السَّمَاۤءُ |\n| Mad Jaiz Munfasil | Mad Asli + hamzah di DUA kata terpisah | 2, 4, atau 5 harakat | يٰٓاَيُّهَا, بِمَاۤ اُنْزِلَ |\n| Mad Lazim Mutsaqqal Kilmi | Mad Asli + huruf bertasydid dalam satu kata | 6 harakat | وَلَا الضَّالِّيْنَ |\n| Mad Lazim Mukhaffaf Kilmi | Mad Asli + sukun asli tanpa tasydid | 6 harakat | اٰلْـٰٔنَ (satu-satunya di Q.S. Yunus) |\n| Mad Lazim Mutsaqqal Harfi | Huruf pembuka dieja 3 huruf + idgham | 6 harakat | Lam pada الٓمٓ |\n| Mad Lazim Mukhaffaf Harfi | Huruf pembuka dieja 3 huruf tanpa idgham | 6 harakat | قٓ (Qaaf), نٓ (Nuun) |\n| Mad Harfi (حَيٌّ طَهُرَ) | Huruf pembuka ejaan 2 huruf (ح ي ط هـ ر) | 2 harakat | ح pada حٰمٓ, ط dan هـ pada طٰهٰ |',
        ],
        formulasOrRules: [
          'Pembuka surah (Fawatihus suwar): حَيٌّ طَهُرَ (ح ي ط هـ ر) = 2 harakat; نَقَصَ عَسَلُكُمْ = 6 harakat.',
        ],
        keyExamples: [
          'وَلَا الضَّالِّيْنَ = Mad Lazim Mutsaqqal Kilmi (6 harakat); اٰلْـٰٔنَ = Mad Lazim Mukhaffaf Kilmi.',
          'قٓ dan نٓ = Mad Lazim Mukhaffaf Harfi (6 harakat tanpa idgham).',
        ],
        thinkingPattern:
          'Cek pembuka: Hayyun thahura = 2 harakat; Muttasil = 1 kata vs Munfasil = 2 kata; Tasydid = Mutsaqqal Kilmi; اٰلْـٰٔنَ = Mukhaffaf Kilmi.',
        speechText:
          'Bab dua membahas Mad Thabi\'i dua harakat dan tiga belas macam Mad Far\'i. Muttasil satu kata, Munfasil dua kata terpisah. Mad Lazim Mutsaqqal Kilmi bertemu tasydid enam harakat seperti walad dhallin, dan satu-satunya Mukhaffaf Kilmi adalah al-ana. Huruf pembuka hayyun thahura dua harakat, sedangkan qaf dan nun enam harakat tanpa idgham.',
      },
      {
        id: 'btq-3',
        chapterTitle: 'Bab 3: Ilmu Imla\' & Kaidah Mushaf Rasm Utsmani',
        summaryPoints: [
          '**Tabel 3: Metode Imla\' & Kaidah Penulisan Khat/Rasm Utsmani**\n| Konsep / Metode | Pengertian Resmi | Ciri & Aturan Baku | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Ilmu Imla\' | Kaidah menulis huruf/kalimat Arab dengan benar | Mencegah kesalahan bentuk & harakat | Standar mushaf: Rasm Utsmani (Khalifah Utsman) |\n| Imla\' Manqul | Menyalin langsung teks Arab yang terlihat | Guru menulis di papan, siswa menyalin | Melatih tangan pemula |\n| Imla\' Mandzur | Melihat teks sebentar lalu ditulis dari ingatan | Kartu diamati, ditutup, lalu ditulis | Melatih daya ingat visual & harakat |\n| Imla\' Istima\'i | Menulis dari dikte lisan tanpa melihat teks | Guru mendikte, siswa mendengar lalu tulis | Melatih ketajaman pendengaran makhraj |\n| Imla\' Ikhtibari | Tes evaluasi menulis Arab akhir semester | Siswa menulis mandiri tanpa bantuan | Ujian penguasaan kaidah imla\' |\n| 6 Huruf Putus Kiri | Huruf yang tidak bisa menyambung ke kiri | Hanya sambung dari kanan, putus ke kiri | ا د ذ ر ز و |\n| Huruf Tembus Garis | Huruf Khat Naskhi yang turun ke bawah garis | Bagian ekor melengkung di bawah garis buku | ج ح خ ر ز س ش ص ض ع غ ق ل م ن ي |\n| Ta Marbuthah vs Maftuhah | Pelafalan dua bentuk Ta saat berhenti (waqaf) | ة berbunyi "ha" sukun; ت tetap bunyi "ta" | رَحْمَةٌ → rahmah; بِنْتٌ → bint |\n| Alif Lam (ال) | Qamariyah vs Syamsiyah | Qamariyah = sukun di Lam (الْ); Syamsiyah = tasydid setelah Lam | الْقَمَرُ vs الشَّمْسُ |',
        ],
        formulasOrRules: [
          '6 Huruf Putus Kiri: ا د ذ ر ز و. Ta Marbuthah (ة) waqaf dibaca "h"; Alif Lam Syamsiyah bertasydid.',
        ],
        keyExamples: [
          'Tes akhir semester menulis Arab mandiri → Imla\' Ikhtibari.',
          'Kelompok huruf semuanya tembus garis bawah: ج ح خ ر ز س.',
        ],
        thinkingPattern:
          '4 Imla\': Manqul = salin; Mandzur = lihat tutup; Istima\'i = dengar dikte; Ikhtibari = ujian akhir. 6 huruf putus kiri = ا د ذ ر ز و.',
        speechText:
          'Bab tiga membahas Ilmu Imla dan Rasm Utsmani dari masa Khalifah Utsman. Empat metode imla adalah Manqul menyalin, Mandzur melihat lalu ditutup, Istima\'i mendengar dikte, dan Ikhtibari ujian akhir. Enam huruf putus kiri adalah alif, dal, dzal, ra, zay, wawu. Ta marbuthah saat waqaf berbunyi ha sukun, dan Alif Lam Syamsiyah ditandai tasydid setelah lam.',
      },
    ],
  },

  informatika: {
    subjectId: 'informatika',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Informatika Kelas VIII · TA 2026/2027',
    overview:
      'Tabel hafalan cepat Informatika Kelas VIII sesuai Buku Resmi Edisi Revisi Kemendikdasmen & Sidoarjo 2026/2027: Analisis Data, 4 Pilar Berpikir Komputasional, Biner-Oktal-Heksa, Stack/Queue, Jejak Digital, CPU & Jaringan.',
    sources: [
      {
        title: 'Buku Resmi Informatika untuk SMP/MTs Kelas VIII Edisi Revisi (Bambang Subeno, Iman Budiman, Des Erita Fenti)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-viii-edisi-revisi',
      },
      {
        title: 'Logika Biner, Sistem Bilangan & Arsitektur CPU Informatika Kelas 8',
        publisher: 'Ikatan Guru Indonesia (IGI)',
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
        chapterTitle: 'Bab 1 & 2: Elemen Informatika, Berpikir Komputasional, Fungsi & Himpunan',
        summaryPoints: [
          '**Tabel 1: 4 Pilar Berpikir Komputasional, Fungsi & Himpunan**\n| Konsep | Pengertian Resmi Kemendikbud | Ciri & Rumus Baku | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Dekomposisi | Memecah masalah besar jadi bagian kecil | Pembagian tim/sub-masalah terpisah | Panitia pensi dibagi tim panggung, konsumsi, dok |\n| Pengenalan Pola | Menemukan keteraturan atau kesamaan berulang | Mengamati tren berulang | Prediksi jam macet Porong dari pola harian |\n| Abstraksi | Menyaring informasi inti, buang detail tak perlu | Fokus hal penting saja | Denah ke Alun-alun tanpa gambar warna rumah |\n| Algoritma | Menyusun langkah kerja logis dan berurutan | Prosedur terurut mencapai solusi | Langkah urut menjalankan robot |\n| Elemen Sistem Komputer (SK) | Elemen tentang cara kerja perangkat keras & OS | Mengatur CPU, memori, input-output | Mempelajari prosesor, RAM, dan OS |\n| Fungsi Pemetaan | Memetakan 1 input ke tepat 1 output | Setiap masukan punya 1 hasil unik | f(x)=3x-2, g(y)=y+5; x=4 → f(4)=10 → g(10)=15 |\n| Irisan Himpunan (A ∩ B) | Anggota yang sama-sama ada di A dan B | Ambil anggota persekutuan saja | A={Budi,Citra,Dedi,Eka}, B={Citra,Eka,Farhan} → {Citra,Eka} |',
        ],
        formulasOrRules: [
          'Fungsi Berantai g(f(x)): Hitung f(x) lebih dulu → hasilnya masukkan ke g(y).',
        ],
        keyExamples: [
          'Denah tanpa warna cat rumah = Abstraksi; Membagi kepanitiaan = Dekomposisi.',
        ],
        thinkingPattern:
          'Pecah tugas = Dekomposisi; Buang detail tak perlu = Abstraksi; Fungsi = 1 input tepat 1 output; Irisan ∩ = anggota kembar.',
        speechText:
          'Bab satu dan dua membahas Berpikir Komputasional, Fungsi, dan Himpunan. Dekomposisi memecah masalah besar, abstraksi menyaring detail tak relevan, dan elemen Sistem Komputer membahas perangkat keras serta sistem operasi. Setiap input fungsi menghasilkan tepat satu output, dan irisan himpunan mengambil anggota yang sama.',
      },
      {
        id: 'inf-2',
        chapterTitle: 'Bab 2 Lanjutan: Bilangan Biner, Oktal, Heksadesimal & Stack/Queue',
        summaryPoints: [
          '**Tabel 2: Sistem Bilangan Digital & Struktur Data Stack/Queue**\n| Konsep | Basis / Prinsip | Aturan & Operasi Kunci | Contoh Konversi / Jejak SAS |\n| --- | --- | --- | --- |\n| Biner | Basis 2 (digit 0 & 1) | Bobot dari kanan: 1, 2, 4, 8, 16, 32 | 25₁₀ = 11001₂; keping 16+4+1 = 10101₂ |\n| Oktal | Basis 8 (digit 0–7) | Bobot dari kanan: 1, 8, 64 (kasus tas maks 8) | 34₈ = (3×8)+4 = 28₁₀; 45₁₀ = 55₈ |\n| Heksadesimal | Basis 16 (0–9, A=10..F=15) | C=12, F=15; 1 digit hex = tepat 4 bit biner | 2F₁₆ = (2×16)+15 = 47₁₀ (alamat RAM/MAC) |\n| Stack (Tumpukan) | LIFO (Last In, First Out) | Masuk puncak = Push; Ambil puncak = Pop | Push(10), Push(20), Pop(), Push(30) → puncak = 30 |\n| Queue (Antrean) | FIFO (First In, First Out) | Masuk belakang = Enqueue; Keluar depan = Dequeue | Antrean loket tiket museum memakai Enqueue |',
        ],
        formulasOrRules: [
          'Konversi Desimal → Biner/Oktal: Bagi berulang dengan basisnya, tulis sisa dari BAWAH ke ATAS.',
          '1 digit Heksadesimal = tepat 4 bit Biner (2⁴ = 16); A=10, B=11, C=12, D=13, E=14, F=15.',
        ],
        keyExamples: [
          '45₁₀ ÷ 8 = 5 sisa 5 → 55₈; 2F₁₆ = (2×16)+15 = 47₁₀.',
          'Stack bekerja LIFO (piring bertumpuk); Queue bekerja FIFO (antrean tiket).',
        ],
        thinkingPattern:
          'Stack = LIFO (Push masuk atas, Pop ambil atas); Queue = FIFO (Enqueue masuk belakang). Hexa ingat C=12, F=15, dan 1 digit = 4 bit biner.',
        speechText:
          'Materi bilangan mencakup biner basis dua, oktal basis delapan untuk nol sampai tujuh, dan heksadesimal basis enam belas dimana C bernilai 12 dan F bernilai 15. Satu digit heksadesimal mewakili empat bit biner. Stack bekerja secara LIFO dengan Push dan Pop, sedangkan Queue secara FIFO dengan Enqueue dan Dequeue.',
      },
      {
        id: 'inf-3',
        chapterTitle: 'Bab 1, 4 & 5 Edisi Revisi: Analisis Data, Jejak Digital, CPU & Jaringan',
        summaryPoints: [
          '**Tabel 3: Analisis Data, Jejak Digital, Perangkat Keras CPU & Jaringan**\n| Komponen / Konsep | Pengertian & Fungsi Resmi | Ciri & Aturan Kerja | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Analisis Data & Sel | Cari, ringkas, visualisasi data di spreadsheet | Sel = baris×kolom; VLOOKUP, SUMIF, grafik | Pencarian/peringkasan tabel nilai siswa |\n| Jejak Digital & Snipping | Rekam aktivitas online & tangkap layar | Jaga privasi/etika; Snipping = Win+Shift+S | Cuplikan grafik praktikum & saring hoaks |\n| PhET & Perangkat Input | Lab virtual sains & pengirim data ke PC | Simulasi aman; input ubah sinyal ke digital | PhET uji listrik; scanner, mik, webcam |\n| Sistem Operasi (OS) | Pengelola utama sumber daya hardware | Jembatan aplikasi dan perangkat keras | Windows, Linux, dan Android |\n| ALU, CU & Register | Tiga inti utama pemrosesan dalam CPU | ALU = hitung/logika; CU = atur; Register = tercepat | Fetch–Decode–Execute di inti prosesor |\n| LAN & Internet | Cakupan skala jaringan komputer | LAN = lokal 1 gedung; Internet = global TCP/IP | Lab 30 PC+1 printer = LAN; global = Internet |\n| Router & Access Point | Perangkat penghubung & pemancar jaringan | Router = pengarah rute antarjaringan; AP = Wi-Fi | Router hubungkan LAN-Internet; AP pancar Wi-Fi |',
        ],
        formulasOrRules: [
          'Tiga inti CPU: ALU = berhitung/logika, CU = pengatur lalu lintas, Register = memori tercepat dalam CPU.',
        ],
        keyExamples: [
          'Menghubungkan 30 komputer + 1 printer di lab sekolah = LAN.',
          'Menghubungkan dua jaringan berbeda & mengarahkan rute paket = Router.',
        ],
        thinkingPattern:
          'CPU: hitung = ALU, atur instruksi = CU, simpan tercepat = Register. Jaringan: lokal = LAN, global = Internet TCP/IP, pilih rute = Router, Wi-Fi = Access Point.',
        speechText:
          'Bab tiga dan empat membahas TIK, CPU, dan Jaringan. Snipping Tool dengan Win Shift S menangkap sebagian layar, Sel tempat mengetik di spreadsheet, dan PhET untuk simulasi sains. Scanner, mikrofon, dan webcam adalah perangkat input. Di CPU, ALU berhitung, Control Unit mengatur instruksi, dan Register memori tercepat. LAN jaringan lokal, Router mengarahkan rute antarjaringan, dan Access Point memancarkan Wi-Fi.',
      },
    ],
  },

  ipa: {
    subjectId: 'ipa',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · IPA Kelas VIII · TA 2026/2027',
    overview:
      'Tabel hafalan cepat IPA Kelas VIII sesuai Buku Resmi Edisi Revisi Kemendikdasmen & Arahan Sidoarjo 2026/2027: Pengenalan Sel Fase D, Sistem Pencernaan-Peredaran-Pernapasan-Ekskresi, serta Usaha, Energi & Pesawat Sederhana.',
    sources: [
      {
        title: 'Buku Resmi IPA SMP/MTs Kelas VIII Edisi Revisi (Okky Fajar Tri Maryana, Victoriani Inabuy, Cece Sutia, dkk.)',
        publisher: 'Direktorat SMP Kemendikdasmen · SIBI',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/nihhetXV2HttiYlpxmUUmEVP4AfunH7s4UhGs4pS.pdf',
      },
      {
        title: 'Usaha, Energi, dan Pesawat Sederhana Kelas 8 Kurikulum Merdeka',
        publisher: 'Ruangguru · Ruangbelajar',
        url: 'https://app.ruangguru.com/ruangbelajar/smp-kelas-8-kurikulum-merdeka/ipa/usaha-energi-dan-pesawat-sederhana-pesawat-sederhana',
      },
      {
        title: 'Sistem Pencernaan, Peredaran Darah, Pernapasan & Ekskresi Manusia SMP',
        publisher: 'Zenius Blog (zenius.net/blog)',
        url: 'https://www.zenius.net/blog',
      },
    ],
    sections: [
      {
        id: 'ipa-1',
        chapterTitle: 'Bab 1: Sel, Mikroskop & Organisasi Kehidupan',
        summaryPoints: [
          '**Tabel 1: Sel, Mikroskop, Jaringan & Organisasi Kehidupan**\n| Konsep / Bagian | Pengertian Kemendikbud | Ciri / Rumus Kunci | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Penemu Sel (1665) | Pengamat gabus pohon ek | Lihat ruang kecil (cellula) | Robert Hooke |\n| Perbesaran Mikroskop | Gabungan okuler × objektif | M_total = M_okuler × M_obj | Okuler 10× & objektif 40× = 400× |\n| Mikrometer | Pemutar halus badan mikroskop | Pertajam bayangan buram | Putar saat bayangan agak buram |\n| Mitokondria | Organel bermembran rangkap | Respirasi hasilkan energi ATP | Pembangkit energi sel |\n| Sel Tumbuhan | Sel berkloroplas & dinding kaku | Punya dinding sel, kloroplas, vakuola besar | Hewan tak punya dinding & kloroplas |\n| Sel Punca (Stem Cell) | Sel awal belum terspesialisasi | Mampu perbanyak diri & jadi sel lain | Terapi regenerasi jaringan rusak |\n| Organisasi & Jaringan | Hierarki penyusun makhluk | Sel→Jaringan→Organ→Sistem→Organisme | Xilem = air ke daun; jantung = bercabang |',
        ],
        formulasOrRules: [
          'M_total = M_okuler × M_objektif. Pembeda sel tumbuhan: Dinding sel, Kloroplas, Vakuola besar.',
        ],
        keyExamples: [
          'Buram → putar Mikrometer; Sel belum terspesialisasi = Sel Punca; Xilem angkut air akar ke daun.',
        ],
        thinkingPattern:
          'Hooke = gabus 1665; Buram = Mikrometer; ATP = Mitokondria; Tumbuhan = Dinding sel + Kloroplas + Vakuola besar; Air akar ke daun = Xilem.',
        speechText:
          'Bab satu IPA membahas Sel dan Mikroskop. Robert Hooke menemukan istilah sel pada 1665. Perbesaran total adalah okuler kali objektif, dan mikrometer mempertajam bayangan buram. Mitokondria menghasilkan energi ATP. Sel tumbuhan memiliki dinding sel, kloroplas, dan vakuola besar. Sel punca adalah sel belum terspesialisasi. Urutan kehidupan: sel, jaringan, organ, sistem organ, organisme.',
      },
      {
        id: 'ipa-2',
        chapterTitle: 'Bab 2: Uji Makanan & Sistem Organ Manusia',
        summaryPoints: [
          '**Tabel 2: 4 Reagen Uji Makanan & Sistem Organ Manusia**\n| Topik / Reagen | Fungsi / Target | Perubahan / Mekanisme | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Lugol / Iodin | Uji Amilum (pati) | Berubah BIRU TUA / hitam | Nasi/kentang jadi biru tua |\n| Benedict (Fehling) | Uji Glukosa (gula) | Dipanaskan jadi MERAH BATA | Madu/air gula merah bata |\n| Biuret | Uji Protein | Berubah UNGU / lembayung | Putih telur/tahu jadi ungu |\n| Kertas Buram | Uji Lemak | Jadi TRANSPARAN bening | Minyak goreng buat buram bening |\n| Mulut (Amilase) | Cerna kimiawi karbohidrat | Amilase ubah amilum jadi maltosa | Kunyah nasi lama terasa manis |\n| Usus Halus (Vili) | Serap sari makanan | Jonjot vili perluas bidang serap | Tempat serap nutrisi ke darah |\n| Arteri Pulmonalis | Nadi dari bilik kanan | Bawa darah kaya CO₂ ke paru-paru | Satu-satunya nadi darah CO₂ |\n| Alveolus & Ekskresi | Tukar gas & buang zat sisa | Alveolus tukar O₂/CO₂; Ginjal = urine (urea) | Paru=CO₂, Kulit=keringat, Hati=empedu |',
        ],
        formulasOrRules: [
          'Lugol=Amilum (Biru tua); Benedict=Glukosa (Merah bata); Biuret=Protein (Ungu); Kertas=Lemak (Transparan).',
        ],
        keyExamples: [
          'Nasi manis = amilase; Tukar O₂/CO₂ = alveolus; Ginjal keluarkan urine berisi urea.',
        ],
        thinkingPattern:
          'Urutkan singkat: Nasi manis = Amilase; Serap sari = Usus halus (vili); Darah ke paru = Arteri Pulmonalis; Tukar gas = Alveolus; Ginjal = Urine/urea.',
        speechText:
          'Bab dua membahas Uji Makanan dan Sistem Organ. Uji Lugol untuk amilum berwarna biru tua, Benedict untuk glukosa merah bata, Biuret untuk protein ungu, dan kertas buram untuk lemak transparan. Di mulut, enzim amilase memecah amilum jadi manis, usus halus menyerap sari lewat vili, arteri pulmonalis membawa darah kaya karbon dioksida ke paru-paru, alveolus menukar gas, dan ginjal mengeluarkan urine berisi urea.',
      },
      {
        id: 'ipa-3',
        chapterTitle: 'Bab 3: Usaha, Energi, Daya, & Pesawat Sederhana',
        summaryPoints: [
          '**Tabel 3: Rumus Usaha, Energi, Daya & Pesawat Sederhana**\n| Konsep / Alat | Pengertian Resmi | Rumus Baku & Syarat | Contoh Hitungan / Alat SAS |\n| --- | --- | --- | --- |\n| Usaha (W) | Gaya resultan dikali perpindahan searah | W = F_res × s (s = 0 → W = 0 Joule) | Dorong tembok W = 0; (120-30)×4 = 360 J |\n| Energi Potensial & Kinetik | Energi posisi ketinggian & energi gerak | Ep = m × g × h · Ek = ½ × m × v² | Kelapa 2 kg, h=10 → Ep=200 J; PLTA ubah Ep→Ek→Listrik |\n| Daya (P) | Kecepatan melakukan usaha per detik | P = W / t (Satuan: Watt) | W = 6.000 J dalam 20 s → P = 300 Watt |\n| Tuas Golongan I | Titik TUMPU di tengah (T-B-K) | w × l_b = F × l_k ; KM = l_k / l_b | Linggis, gunting; 400×0,5 = F×2 → F = 100 N |\n| Tuas Golongan II | Titik BEBAN di tengah (T-B-K) | KM > 1 (beban dekat tumpu) | Gerobak dorong roda satu, pemecah kemiri |\n| Tuas Golongan III | Titik KUASA di tengah (T-B-K) | KM < 1 (tangan/kuasa di tengah) | Pinset medis, sekop penggali tanah |\n| Katrol Tetap / Bebas | Katrol diam vs katrol ikut bergerak | Tetap: KM = 1 (F=w); Bebas: KM = 2 (F=w/2) | Tetap beban 150 N → F=150 N; Bebas 300 N → F=150 N |\n| Katrol Majemuk | Gabungan katrol dengan n tali penopang | KM = n tali ; F = w / n | 4 tali angkat 2.400 N → F = 600 N |\n| Bidang Miring, Baji & Roda | Lintasan landai, baji & roda berporos | KM = s / h ; F = w / KM | s=4,5 m, h=1,5 m, w=600 N → F=200 N; kapak, gir sepeda |',
        ],
        formulasOrRules: [
          'Hafal Posisi Tengah Tuas "T-B-K": I = Tumpu, II = Beban, III = Kuasa. Rumus Tuas: w × l_b = F × l_k.',
          'Katrol Tetap KM=1, Bebas KM=2, Majemuk KM=jumlah tali; Bidang Miring KM = s / h.',
        ],
        keyExamples: [
          'Dua anak dorong searah (40 N + 20 N) pindah 5 m → W = 60 × 5 = 300 J.',
          'Memperkecil gaya dorong bidang miring → perpanjang papannya agar lebih landai.',
        ],
        thinkingPattern:
          'Jika tembok tidak bergerak (s=0), usaha langsung 0 J! Gaya berlawanan dikurangkan dulu. Tuas selalu ingat T-B-K untuk cek elemen di tengah.',
        speechText:
          'Bab tiga membahas Usaha, Energi, Daya, dan Pesawat Sederhana. Usaha adalah gaya resultan kali perpindahan; jika tidak berpindah usahanya nol Joule. Energi potensial sama dengan m kali g kali h, dan daya adalah usaha dibagi waktu. Tuas mengikuti urutan T B K: golongan satu tumpu di tengah, golongan dua beban di tengah, dan golongan tiga kuasa di tengah. Katrol tetap keuntungan mekanis satu, bebas dua, majemuk sebanyak tali, dan bidang miring panjang dibagi tinggi.',
      },
    ],
  },

  ips: {
    subjectId: 'ips',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · IPS Kelas VIII · TA 2026/2027',
    overview:
      'Tabel hafalan cepat IPS Kelas VIII sesuai Buku Resmi Edisi Revisi Kemendikdasmen & Arahan Sidoarjo 2026/2027: Keragaman Alam & Kependudukan, Norma & Mobilitas Sosial, serta Kerajaan Hindu-Buddha & Islam.',
    sources: [
      {
        title: 'Buku Resmi IPS SMP/MTs Kelas VIII Edisi Revisi (Supardi, M. Nursa\'ban, dkk.)',
        publisher: 'Direktorat SMP Kemendikdasmen · SIBI',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/aBLt06rdGI4y0KGE8n5rgla2RXmfD4cF1F3mF8BH.pdf',
      },
      {
        title: 'Mobilitas Sosial: Pengertian, Bentuk, Saluran & Faktor Penghambat',
        publisher: 'Ruangguru Blog & Kumparan',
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
        chapterTitle: 'Bab 1: Keragaman Alam, SDA Tambang, & Dinamika Kependudukan',
        summaryPoints: [
          '**Tabel 1: Alam, Tambang & Dinamika Kependudukan Indonesia**\n| Konsep | Pengertian Resmi | Ciri & Klasifikasi | Contoh / Fakta SAS |\n| --- | --- | --- | --- |\n| Letak & Angin Muson | 6°LU–11°LS, 95°BT–141°BT · Muson | Muson Barat = hujan; Timur = kemarau | 3 lempeng: Indo-Australia, Eurasia, Pasifik |\n| Cuaca vs Iklim | Kondisi atmosfer berdasar waktu & luas | Sesaat wilayah sempit vs rata-rata lama & luas | Hujan sesaat vs iklim tropis |\n| Hutan Konservasi | Kawasan pelestarian flora & fauna | Cagar alam, suaka, taman nasional | Lindungi keanekaragaman hayati |\n| Tambang & Gol. A | Prospeksi → Eksplorasi → Eksploitasi → Olah | Gol. A strategis dikuasai negara | Minyak bumi, gas, batu bara, nikel |\n| Pesisir Sidoarjo | Pemanfaatan pantai landai pesisir timur | Tambak air payau & penguapan laut | Bandeng, udang, dan garam |\n| IPM & Dinamika | 3 dimensi IPM & faktor ubah penduduk | Kesehatan, Pendidikan, Hidup Layak | Lahir (natalitas), mati, migrasi |\n| Piramida & Bonus | Piramida Indonesia & rasio usia produktif | Ekspansif (alas lebar, muda dominan) | Bonus demografi (produktif dominan) |',
        ],
        formulasOrRules: [
          'Tambang: Prospeksi → Eksplorasi → Eksploitasi → Pengolahan. 3 Faktor Penduduk: Natalitas, Mortalitas, Migrasi.',
        ],
        keyExamples: [
          'Minyak, gas, batu bara, nikel → Gol. A (Strategis); Piramida Indonesia = Ekspansif.',
        ],
        thinkingPattern:
          'Muson Barat = Hujan; 3 Lempeng = vulkanik subur; Tambang = P-E-E-P; Gol A = strategis; Indonesia = Ekspansif.',
        speechText:
          'Bab satu IPS membahas Alam dan Penduduk. Angin muson barat membawa musim hujan, dan pertemuan tiga lempeng membentuk tanah vulkanik subur. Cuaca berlangsung sesaat di wilayah sempit, iklim rata-rata jangka panjang. Hutan konservasi melindungi flora fauna. Urutan tambang: prospeksi, eksplorasi, eksploitasi, pengolahan, dengan Golongan A mencakup minyak, gas, batu bara, dan nikel. Piramida penduduk Indonesia berbentuk ekspansif menuju bonus demografi.',
      },
      {
        id: 'ips-2',
        chapterTitle: 'Bab 2: Norma, Lembaga Sosial, Mobilitas & Perdagangan Antarpulau',
        summaryPoints: [
          '**Tabel 2: Norma, Lembaga Sosial, Mobilitas & Perdagangan Antarpulau**\n| Konsep | Pengertian Resmi | Ciri & Sanksi / Saluran | Contoh Kasus SAS |\n| --- | --- | --- | --- |\n| 4 Tingkatan Norma | Urutan sanksi ringan ke berat | Cara → Kebiasaan → Tata Kelakuan → Adat Istiadat | Usage, Folkways, Mores, Customs |\n| Lembaga Sosial | Keluarga (primer) & Politik (UU) | Keluarga = sosialisasi pertama; Politik = buat UU | UU lindung hutan = lembaga politik |\n| Mobilitas Horizontal | Pindah posisi pada derajat sederajat | Pangkat dan gaji tetap sama | Guru pindah ke SMP lain tetap sama |\n| Mobilitas Vertikal Naik | Kenaikan status ke lapisan tinggi | Saluran: Pendidikan; Penghambat: miskin/diskriminasi | Anak petani kuliah jadi dokter |\n| Perdagangan Antarpulau | Jual beli antarpulau satu negara | Pendorong: beda produksi & harga; Manfaat: variasi barang | Sediakan beragam pemuas kebutuhan |\n| Masyarakat Majemuk | Modal sosial cegah konflik SARA | Pegang teguh Bhinneka Tunggal Ika | Toleransi, empati, saling hormat |',
        ],
        formulasOrRules: [
          '4 Norma: Cara → Kebiasaan → Tata Kelakuan → Adat Istiadat. Horizontal = sederajat; Vertikal = naik/turun.',
        ],
        keyExamples: [
          'Anak petani jadi dokter → Vertikal Naik lewat Pendidikan; Pendorong dagang = beda produksi & harga.',
        ],
        thinkingPattern:
          'Pangkat tetap = Horizontal; Naik derajat = Vertikal Naik (lewat sekolah); Penghambat = kemiskinan & diskriminasi.',
        speechText:
          'Bab dua membahas Norma, Lembaga, Mobilitas, dan Perdagangan. Empat tingkatan norma dari teringan adalah cara, kebiasaan, tata kelakuan, dan adat istiadat. Lembaga keluarga agen sosialisasi pertama, sedangkan lembaga politik membuat undang-undang. Mobilitas horizontal tidak mengubah derajat, sedangkan mobilitas vertikal naik ditempuh lewat pendidikan formal dan dihambat oleh kemiskinan serta diskriminasi.',
      },
      {
        id: 'ips-3',
        chapterTitle: 'Bab 3: Sejarah Kerajaan Hindu-Buddha & Islam Nusantara',
        summaryPoints: [
          '**Tabel 3: Teori Masuk & Kerajaan Besar Hindu-Buddha serta Islam**\n| Teori / Kerajaan | Tokoh / Lokasi | Bukti & Ciri Kejayaan | Fakta Wajib SAS |\n| --- | --- | --- | --- |\n| Teori Brahmana (Hindu) | J.C. van Leur | Pendeta Brahmana kuasai Sanskerta & Pallawa | Memimpin upacara pentahbisan raja |\n| Kerajaan Kutai | Kaltim · Raja Mulawarman | Kerajaan Hindu tertua (abad ke-4 M) | Peninggalan 7 Prasasti Yupa huruf Pallawa |\n| Kerajaan Sriwijaya | Sumatra · Balaputradewa | Kerajaan maritim Buddha terbesar | Menguasai Selat Malaka & pusat studi Buddha |\n| Kerajaan Majapahit | Jatim · Hayam Wuruk | Mahapatih Gajah Mada | Sumpah Palapa menyatukan Nusantara |\n| Teori Makkah (Islam) | Buya Hamka | Islam langsung dari Arab abad ke-7 M | Bukti perkampungan Arab di pesisir Sumatra |\n| Kerajaan Samudera Pasai | Aceh · Sultan Malik al-Saleh | Kerajaan Islam pertama di Indonesia (abad 13) | Pelabuhan lada & koin dirham emas |\n| Kerajaan Demak | Jateng · Raden Patah | Kerajaan Islam pertama di Jawa; Wali Songo | Dakwah wayang kulit oleh Sunan Kalijaga |\n| Kerajaan Gowa-Tallo | Makassar · Sultan Hasanuddin | Gigih melawan monopoli VOC Belanda | Dijuluki "Ayam Jantan dari Timur" |\n| Akulturasi Budaya | Perpaduan arsitektur lokal & Islam | Fungsi masjid tanpa menghilangkan seni lokal | Atap tumpang 3 Demak & Menara Kudus mirip candi |',
        ],
        formulasOrRules: [
          'Hafal 1 Napas: Hindu tertua = Kutai (Mulawarman/Yupa); Buddha maritim = Sriwijaya; Sumpah Palapa = Majapahit; Islam pertama Indonesia = Samudera Pasai; Jawa = Demak.',
        ],
        keyExamples: [
          'Tujuh prasasti Yupa = Kerajaan Kutai; Sumpah Palapa = Gajah Mada Majapahit.',
          'Atap tumpang 3 Masjid Demak & Menara Kudus = Akulturasi budaya.',
        ],
        thinkingPattern:
          'Cocokkan tokoh: Van Leur = Brahmana; Buya Hamka = Makkah; Sunan Kalijaga = wayang; Sultan Hasanuddin = Ayam Jantan dari Timur lawan VOC.',
        speechText:
          'Bab tiga membahas Kerajaan Hindu-Buddha dan Islam. Teori Brahmana oleh van Leur dan Teori Makkah oleh Buya Hamka. Kutai kerajaan Hindu tertua dengan tujuh prasasti Yupa, Sriwijaya maritim Buddha di Sumatra, Majapahit bersatu lewat Sumpah Palapa Gajah Mada. Samudera Pasai Islam pertama di Indonesia, Demak pertama di Jawa dengan dakwah wayang Sunan Kalijaga, dan Sultan Hasanuddin dari Gowa-Tallo dijuluki Ayam Jantan dari Timur.',
      },
    ],
  },

  matematika: {
    subjectId: 'matematika',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Matematika Kelas VIII · TA 2026/2027',
    overview:
      'Tabel rumus siap hafal sesuai Buku Siswa Matematika Kelas VIII Kemendikdasmen & Arahan Sidoarjo 2026/2027: Bilangan Berpangkat-Akar-Baku, Teorema Pythagoras, serta PLSV & PtLSV.',
    sources: [
      {
        title: 'Buku Siswa Matematika SMP/MTs Kelas VIII (Mohammad Tohir, Abdur Rahman As\'ari, dkk.)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Bilangan Berpangkat, Bentuk Akar, & Teorema Pythagoras Kelas 8',
        publisher: 'Ruangguru Blog (ruangguru.com/blog)',
        url: 'https://www.ruangguru.com/blog',
      },
      {
        title: 'Sejarah & Pembuktian Teorema Pythagoras serta Persamaan Linear',
        publisher: 'Zenius Blog (zenius.net/blog)',
        url: 'https://www.zenius.net/blog',
      },
    ],
    sections: [
      {
        id: 'mtk-1',
        chapterTitle: 'Bab 1: Bilangan Berpangkat, Bentuk Akar, & Bentuk Baku',
        summaryPoints: [
          '**Tabel 1: Sifat Eksponen, Bentuk Akar & Notasi Ilmiah**\n| Materi / Sifat | Rumus Baku Matematika | Aturan / Syarat Wajib | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Pangkat Nol & Negatif | a⁰ = 1 (a ≠ 0) · (-a)² = +a² · a⁻ⁿ = 1/aⁿ | Nol selalu 1; pangkat negatif jadi pecahan | 2⁵ + (-3)² - 5⁰ = 32+9-1 = 40; 2⁻² + 4⁻¹ = 1/2 |\n| Perkalian Basis Sama | aᵐ × aⁿ = a^(m+n) | Pangkat DIJUMLAHKAN (bukan dikali!) | 3⁵ × 3² = 3⁷ (bukan 3¹⁰) |\n| Pembagian & Tumpuk | aᵐ ÷ aⁿ = a^(m-n) · (aᵐ)ⁿ = a^(m·n) | Bagi = kurang pangkat; Tumpuk = kali pangkat | (3⁴×3⁵)÷3⁶ = 3³ = 27; (2a³b²)³÷(4a⁵b⁴) = 2a⁴b² |\n| Persamaan Eksponen | a^f(x) = aⁿ ⇒ f(x) = n | Samakan bilangan basis kiri dan kanan dulu | 2^(3x-1) = 32 = 2⁵ ⇒ 3x-1 = 5 ⇒ x = 2 |\n| Pangkat Pecahan | a^(m/n) = (ⁿ√a)ᵐ | Ubah basis ke bilangan berpangkat n | 27^(2/3) + 16^(3/4) = 3² + 2³ = 9+8 = 17 |\n| Penjumlahan Akar | p√c ± q√c = (p ± q)√c | Sederhanakan angka dalam akar agar sejenis | √75 + 2√12 - √48 = 5√3+4√3-4√3 = 5√3 |\n| Kali Sekawan & Rasional | (a - b)(a + b) = a² - b² | Kalikan pembilang & penyebut dengan sekawan | (3√2-√6)(3√2+√6)=12; 12/(√7-√3)=3√7+3√3 |\n| Bentuk Baku (Notasi) | a × 10ⁿ (1 ≤ a < 10) | Besar ≥10 → n (+); Desimal <1 → n (-) | 0,0000075 m = 7,5 × 10⁻⁶ m |',
        ],
        formulasOrRules: [
          'Jebakan Terbesar: 3⁵ × 3² = 3⁷ (dijumlahkan, JANGAN dikalikan jadi 3¹⁰!).',
          'Bentuk Baku: Angka depan WAJIB 1 ≤ a < 10; koma geser ke kanan pangkat negatif.',
        ],
        keyExamples: [
          '(2a³b²)³ ÷ (4a⁵b⁴) = (8a⁹b⁶) ÷ (4a⁵b⁴) = 2a⁴b².',
          '12 / (√7 - √3) = [12(√7+√3)] / (7-3) = 3√7 + 3√3.',
        ],
        thinkingPattern:
          'Kali = tambah pangkat, Bagi = kurang, Kurung = kali. Untuk merasionalkan pecahan akar, kalikan atas bawah dengan tanda lawan di penyebut.',
        speechText:
          'Bab satu Matematika membahas Eksponen, Akar, dan Bentuk Baku. Pangkat nol bernilai satu, pangkat negatif menjadi seper pangkat positif. Pada perkalian basis sama pangkat dijumlahkan, jangan dikalikan. Merasionalkan penyebut memakai sekawan lawan tanda, dan bentuk baku a kali sepuluh pangkat n dengan a antara satu sampai kurang dari sepuluh.',
      },
      {
        id: 'mtk-2',
        chapterTitle: 'Bab 2: Teorema Pythagoras & Penerapannya',
        summaryPoints: [
          '**Tabel 2: Pythagoras, Uji Segitiga, Tripel, Sudut Istimewa & Jarak**\n| Konsep Geometri | Rumus Baku & Perbandingan | Ciri & Penggunaan | Contoh Hitungan SAS |\n| --- | --- | --- | --- |\n| Teorema Pythagoras | c² = a² + b² (c = hipotenusa depan 90°) | Kuadrat sisi miring = jumlah kuadrat sisi siku | Siku di Q (PQR) ⇒ PR² = PQ² + QR² |\n| Sisi Siku / Tangga / Kapal | a = √(c² - b²) · c = √(a² + b²) | Utara-Timur = siku-siku (c); Tangga miring = c | Utara 12, Timur 9 → 15 km; Tangga 15, alas 9 → 12 m |\n| Uji Jenis Segitiga | Bandingkan c² (sisi terpanjang) vs a²+b² | c² = a²+b² (Siku); c² < a²+b² (Lancip); c² > a²+b² (Tumpul) | Sisi 8, 11, 15 → 15²=225 > 185 ⇒ Tumpul |\n| 5 Tripel Pythagoras | (3,4,5) · (5,12,13) · (7,24,25) · (8,15,17) · (9,40,41) | Berlaku untuk semua kelipatannya (6-8-10, dll) | AC=26, AB=10 (kelipatan 5-12-13) → BC=24 |\n| Sudut 30°–60°–90° | Depan 30° : 60° : 90° = 1 : √3 : 2 | Sisi depan 30° = ½ × hipotenusa | Hipotenusa 16 cm → sisi 8 cm & 8√3 cm |\n| Sudut 45°–45°–90° | Sisi : Sisi : Diagonal = 1 : 1 : √2 | Diagonal persegi = s√2; Luas = s² | Diagonal 10√2 cm → s=10 cm → Luas=100 cm² |\n| Belah Ketupat | s² = (½d₁)² + (½d₂)² ; Luas = ½ × d₁ × d₂ | Keliling 4s → cari ½d₂ pakai tripel Pythagoras | K=68 (s=17), d₁=16 (8) → ½d₂=15 (d₂=30), L=240 |\n| Jarak 2 Titik Kartesius | d = √((x₂ - x₁)² + (y₂ - y₁)²) | Selisih x dan y dikuadratkan lalu diakarkan | P(-2,1) & Q(6,7) → √(8²+6²) = 10 satuan |',
        ],
        formulasOrRules: [
          'Hafal 5 Tripel: 3-4-5 | 5-12-13 | 7-24-25 | 8-15-17 | 9-40-41. Sudut 30°-60°-90° = 1 : √3 : 2.',
        ],
        keyExamples: [
          'Diagonal persegi 10√2 cm → sisi s = 10 cm → Luas = 10 × 10 = 100 cm².',
          'Sisi 8, 11, 15 cm → 225 > 64+121 (185) → Segitiga Tumpul.',
        ],
        thinkingPattern:
          'Selalu pastikan c adalah sisi paling panjang/depan 90°. Pakai tripel Pythagoras 3-4-5, 5-12-13, 8-15-17 agar hitung cepat tanpa akar panjang!',
        speechText:
          'Bab dua membahas Teorema Pythagoras. Sisi terpanjang c di depan sudut siku-siku memenuhi c kuadrat sama dengan a kuadrat tambah b kuadrat. Jika c kuadrat lebih besar maka segitiga tumpul, jika lebih kecil lancip. Hafalkan tripel 3-4-5, 5-12-13, 7-24-25, dan 8-15-17. Sudut 30-60-90 berbanding satu banding akar tiga banding dua, dan jarak dua titik adalah akar selisih x kuadrat ditambah selisih y kuadrat.',
      },
      {
        id: 'mtk-3',
        chapterTitle: 'Bab 3: Persamaan & Pertidaksamaan Linier Satu Variabel (PLSV & PtLSV)',
        summaryPoints: [
          '**Tabel 3: PLSV, PtLSV, Soal Cerita & Garis Bilangan**\n| Konsep Aljabar | Bentuk / Rumus Baku | Ciri & Aturan Wajib | Contoh Penyelesaian SAS |\n| --- | --- | --- | --- |\n| Ciri PLSV | ax + b = c (a ≠ 0) | Hanya 1 jenis variabel, pangkat 1, tanda (=) | 2x+5=11 (PLSV); x²-4=0 & 3a-2b=8 (Bukan) |\n| PLSV & Pecahan | Kalikan KPK penyebut semua suku | Pisah variabel & konstanta; cek apa yang ditanya! | 5x-7=2x+11 ⇒ x=6 ⇒ 2x+3=15; (2x-1)/3=(x+5)/2 ⇒ x=17 |\n| Soal Cerita Persegi/Umur | Modelkan ukuran ke persamaan x | Keliling = 2(p+l); selisih umur = kurangkan | 2((3x+2)+(2x-1))=42 ⇒ x=4 ⇒ L=14×7=98 m² |\n| Aturan Emas PtLSV | Tanda <, >, ≤, ≥ | Bagi/kali BILANGAN NEGATIF → BALIK TANDA! | 4-3x ≥ 19 ⇒ -3x ≥ 15 ⇒ x ≤ -5 {..,-7,-6,-5} |\n| Titik Garis Bilangan | Titik Kosong (○) vs Penuh (●) | < / > = ○ (batas tak ikut); ≤ / ≥ = ● (ikut) | 2(x-3)<5x+6 ⇒ -3x<12 ⇒ x > -4 (○ ke kanan) |\n| Kata Kunci Soal Cerita | Maksimal (≤) vs Minimal (≥) | Maksimal = tidak lebih dari; Minimal = rata-rata ≥ | Lift ≤600: 65+25x ≤ 600; Rata² ≥80 ⇒ x ≥ 88 |',
        ],
        formulasOrRules: [
          'ATURAN EMAS PtLSV: Kali atau bagi kedua ruas dengan MINUS (-) → TANDA WAJIB DIBALIK (< jadi >, ≥ jadi ≤)!',
          '< / > pakai titik KOSONG (○); ≤ / ≥ pakai titik PENUH (●).',
        ],
        keyExamples: [
          'Ibu = 3×Rina, selisih 24 tahun → 3R - R = 24 → R = 12 (sekarang) → 5 tahun lagi = 17 tahun.',
          'Rata-rata 4 ulangan ≥ 80: (76 + 82 + 74 + x)/4 ≥ 80 ⇒ 232 + x ≥ 320 ⇒ x ≥ 88.',
        ],
        thinkingPattern:
          'Cek apakah soal minta nilai x atau nilai lain (seperti 2x+3 atau Luas). Di PtLSV, setiap membagi dengan koefisien minus langsung balik arah tandanya!',
        speechText:
          'Bab tiga membahas PLSV dan PtLSV. PLSV punya satu variabel berpangkat satu dengan tanda sama dengan, dan pecahan dikali KPK penyebutnya. Pada PtLSV, kata maksimal berarti kurang dari atau sama dengan, sedangkan minimal lebih dari atau sama dengan. Ingat aturan emas: membagi atau mengali dengan bilangan negatif wajib membalik tanda pertidaksamaan.',
      },
    ],
  },

  pai: {
    subjectId: 'pai',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · PAI & Budi Pekerti Kelas VIII · TA 2026/2027',
    overview:
      'Tabel hafalan cepat PAI & Budi Pekerti Kelas VIII sesuai Buku Resmi Kemendikdasmen & Arahan Sidoarjo 2026/2027: Pelestarian Alam & Tajwid, Kitab Allah & Akhlak Mulia, Salat Khusus & Daulah Abbasiyah.',
    sources: [
      {
        title: 'Buku Siswa PAI dan Budi Pekerti SMP Kelas VIII Edisi Revisi (Tatik Pudjiani & Bagus Mustakim)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Sejarah Peradaban Islam: Masa Kejayaan Daulah Abbasiyah di Baghdad',
        publisher: 'Kompas.com Skola',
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
        chapterTitle: 'Bab 1: Pelestarian Alam & Tajwid (Ra & Lam Jalalah)',
        summaryPoints: [
          '**Tabel 1: Dalil Pelestarian Alam & Hukum Tajwid Ra / Lam Jalalah**\n| Dalil / Tajwid | Bunyi / Aturan Baku | Isi Pokok / Syarat Baca | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Q.S. ar-Rum: 41 | Kerusakan darat & laut akibat ulah manusia | Larangan merusak keseimbangan alam | Jaga sungai & cegah limbah |\n| Q.S. Ibrahim: 32 | Turun hujan, buah & bahtera di lautan | Syukur nikmat air & transportasi laut | Rezeki buah & kapal berlayar |\n| Q.S. az-Zukhruf: 13 | "Subhanalladzi sakhkhara lana hadza..." | Doa adab naik kendaraan | Dibaca saat naik motor/kapal |\n| H.R. Bukhari | Pohon berbuah dimakan makhluk | Bernilai pahala SEDEKAH penanamnya | Penghijauan sekolah = sedekah |\n| Ra Tarqiq | Ra (ر) dibaca TIPIS ringan | Berharakat KASRAH / waqaf setelah يْ | رِزْقًا, خَبِيْرٌ |\n| Ra Tafkhim | Ra (ر) dibaca TEBAL penuh | Fathah/dhammah atau sukun setelah a/u | رَبَّنَا, كَفَرُوْا, قُرْاٰنٌ |\n| Lam Jalalah Tarqiq | Lam lafaz اللّٰه dibaca TIPIS | Huruf sebelumnya berharakat KASRAH | بِسْمِ اللّٰهِ, فِي دِينِ اللّٰهِ |\n| Lam Jalalah Tafkhim | Lam lafaz اللّٰه dibaca TEBAL | Huruf sebelumnya FATHAH / DHAMMAH | قُلْ هُوَ اللّٰهُ, عَبْدُ اللّٰهِ |',
        ],
        formulasOrRules: [
          'Lam Jalalah: sebelum lafaz Allah kasrah ("i") = Tipis (Tarqiq); fathah/dhammah ("a/u") = Tebal (Tafkhim).',
        ],
        keyExamples: [
          'Doa naik kendaraan = Q.S. az-Zukhruf: 13; بِسْمِ اللّٰهِ = Tarqiq; قُلْ هُوَ اللّٰهُ = Tafkhim.',
        ],
        thinkingPattern:
          'Ar-Rum 41 = kerusakan alam; Ibrahim 32 = hujan/bahtera; Az-Zukhruf 13 = doa kendaraan. Kasrah = Tipis (Tarqiq).',
        speechText:
          'Bab satu PAI membahas Pelestarian Alam dan Tajwid. Surah ar-Rum 41 melarang merusak alam, Ibrahim 32 tentang hujan dan bahtera, az-Zukhruf 13 doa naik kendaraan, dan hadis Bukhari menyebut menanam pohon bernilai sedekah. Ra dan Lam Jalalah dibaca tipis tarqiq jika didahului kasrah, serta tebal tafkhim jika didahului fathah atau dhammah.',
      },
      {
        id: 'pai-2',
        chapterTitle: 'Bab 2: Iman kepada Kitab-Kitab Allah & Suhuf',
        summaryPoints: [
          '**Tabel 2: 4 Kitab Suci Allah & 100 Lembaran Suhuf**\n| Kitab / Suhuf | Nabi Penerima | Bahasa & Ciri Utama | Dalil / Fakta Wajib SAS |\n| --- | --- | --- | --- |\n| Iman Kitab Allah | Rukun Iman ke-3 | Meyakini wahyu suci dari Allah | Kitab lama diyakini tanpa diamalkan syariatnya |\n| Kitab Taurat | Nabi Musa a.s. | Bahasa IBRANI (untuk Bani Israil) | Diturunkan di Bukit Tursina |\n| Kitab Zabur | Nabi Daud a.s. | Bahasa QIBTI (mazmur doa & pujian) | Tidak berisi syariat hukum baru |\n| Kitab Injil | Nabi Isa a.s. | Bahasa SURYANI (tauhid & kasih) | Menghapus sebagian hukum Taurat |\n| Kitab Al-Qur\'an | Nabi Muhammad saw. | Bahasa ARAB (penyempurna kitab) | Keaslian dijamin Q.S. al-Hijr (15): 9 |\n| 100 Suhuf | Syits, Idris, Ibrahim, Musa | Syits=50, Idris=30, Ibrahim=10, Musa=10 | Nabi Idris menerima 30 lembaran suhuf |',
        ],
        formulasOrRules: [
          'Taurat (Musa-Ibrani) · Zabur (Daud-Qibti) · Injil (Isa-Suryani) · Al-Qur\'an (Muhammad-Arab). Suhuf: 50-30-10-10.',
        ],
        keyExamples: [
          'Keaslian Al-Qur\'an: Q.S. al-Hijr: 9; Zabur berbahasa Qibti; Nabi Idris menerima 30 suhuf.',
        ],
        thinkingPattern:
          'Rukun Iman ke-3 = Kitab Allah. Zabur = Qibti, Injil = Suryani. Suhuf Idris = 30.',
        speechText:
          'Bab dua membahas Iman kepada Kitab Allah sebagai rukun iman ketiga. Taurat untuk Musa berbahasa Ibrani, Zabur untuk Daud berbahasa Qibti, Injil untuk Isa berbahasa Suryani, dan Al-Qur\'an dijamin keasliannya dalam Surah al-Hijr ayat sembilan. Seratus suhuf terbagi Syits 50, Idris 30, Ibrahim 10, dan Musa 10.',
      },
      {
        id: 'pai-3',
        chapterTitle: 'Bab 3: Akhlak Terpuji (Jujur, Amanah & Tasamuh)',
        summaryPoints: [
          '**Tabel 3: Perilaku Jujur, Amanah & Toleransi (Tasamuh)**\n| Akhlak Mulia | Lawan / Pengertian | Ciri Utama & Dalil | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Jujur (As-Sidqu) | Lawan: Kidzib (dusta) | Lurus niat, ucapan, perbuatan; Q.S. at-Taubah: 119 | Tidak menyontek saat ujian |\n| Amanah | Dapat dipercaya | Jaga hak Allah (salat), diri (sehat), sesama | Menjaga kesehatan = amanah diri |\n| Toleransi (Tasamuh) | Saling menghargai beda | Kerja sama sosial tanpa campur akidah ibadah | Q.S. al-Kafirun: bagiku agamaku |',
        ],
        formulasOrRules: [
          'Lawan Jujur = Kidzib; Dalil jujur = Q.S. at-Taubah: 119; Toleransi = Q.S. al-Kafirun (tanpa campur ibadah).',
        ],
        keyExamples: [
          'Menjaga kesehatan tubuh & belajar giat adalah bentuk Amanah terhadap diri sendiri.',
        ],
        thinkingPattern:
          'Jujur = As-Sidqu (lawan Kidzib); Menjaga kesehatan = Amanah pada diri; Tasamuh = kerja sama sosial tanpa ikut ibadah.',
        speechText:
          'Bab tiga membahas Akhlak Mulia. Lawan jujur adalah kidzib, dan dalil jujur ada di Surah at-Taubah ayat 119. Menjaga kesehatan adalah amanah pada diri sendiri, sedangkan tasamuh adalah toleransi sosial tanpa mencampur akidah ibadah.',
      },
      {
        id: 'pai-4',
        chapterTitle: 'Bab 4 & 5: Fikih Salat Khusus & Daulah Abbasiyah',
        summaryPoints: [
          '**Tabel 4: Fikih Salat Khusus & Peradaban Daulah Abbasiyah**\n| Topik / Ibadah | Hukum / Pusat | Tata Cara / Tokoh Utama | Ketentuan Bacaan / Karya SAS |\n| --- | --- | --- | --- |\n| Salat Gerhana (Kusuf/Khusuf) | Sunah Muakkad · 2 rakaat | 4 kali rukuk & 4 kali sujud dalam 2 rakaat | 2 khotbah SETELAH salam; Khusuf dibaca jahr |\n| Salat Istiska (Minta Hujan) | Sunah Muakkad · 2 rakaat | Berjamaah di tanah lapang seperti salat Id | Puasa 4 hari & istigfar; balik selendang saat doa |\n| Salat Jenazah | Fardu Kifayah · 4 Takbir | Berdiri TANPA rukuk/sujud; sejajar KEPALA pria | 1. Fatihah · 2. Salawat · 3. Doa Jenazah · 4. Penutup+Salam |\n| Daulah Abbasiyah (750 M) | Pusat di Baghdad (Irak) | Harun ar-Rasyid, Al-Ma\'mun, Al-Khawarizmi, Ibnu Sina | Baitul Hikmah (perpustakaan), Aljabar, Al-Qanun kedokteran |',
        ],
        formulasOrRules: [
          'Gerhana = 2 rakaat (4 rukuk, 4 sujud, khotbah setelah salam); Istiska = puasa 4 hari + balik selendang; Jenazah = 4 takbir tanpa rukuk/sujud.',
        ],
        keyExamples: [
          'Imam sejajar kepala jenazah pria; Doa jenazah di takbir ke-3; Abbasiyah berpusat di Baghdad (Baitul Hikmah).',
        ],
        thinkingPattern:
          'Gerhana = 4 rukuk 4 sujud; Istiska = puasa 4 hari + balik sorban; Jenazah = Fardu Kifayah, 4 takbir; Abbasiyah = Baghdad & Baitul Hikmah.',
        speechText:
          'Bab empat dan lima membahas Fikih Salat Khusus dan Daulah Abbasiyah. Salat gerhana dikerjakan dua rakaat dengan empat rukuk dan empat sujud serta dua khotbah setelah salam. Salat istiska dilakukan di tanah lapang setelah puasa empat hari dan membalik selendang. Salat jenazah fardu kifayah, empat takbir tanpa rukuk dan sujud. Daulah Abbasiyah berpusat di Baghdad dengan Baitul Hikmah, Al-Khawarizmi, dan Ibnu Sina.',
      },
    ],
  },

  pjok: {
    subjectId: 'pjok',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · PJOK Kelas VIII · TA 2026/2027',
    overview:
      'Tabel hafalan cepat PJOK Kelas VIII sesuai Buku Resmi Kemendikdasmen & Arahan Sidoarjo 2026/2027: Bola Basket (FIBA), Bola Voli (FIVB), Lompat Jauh (PASI), dan Pencak Silat (IPSI).',
    sources: [
      {
        title: 'Buku Panduan Guru PJOK SMP/MTs Kelas VIII Edisi Revisi (Muhajir & Agus Gunawan)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Materi PJOK Kelas 8 Semester 1 Kurikulum Merdeka Lengkap',
        publisher: 'Kumparan · Pojok Informasi',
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
        chapterTitle: 'Bab 1 & 2: Permainan Invasi (Bola Basket) & Net (Bola Voli)',
        summaryPoints: [
          '**Tabel 1: Peraturan & Teknik Dasar Bola Basket (FIBA) & Bola Voli (FIVB)**\n| Cabang / Teknik | Pengertian Resmi & Ukuran Baku | Sikap Tubuh & Gerak Kunci | Fungsi / Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Permainan Invasi | Menembus area pertahanan lawan cetak angka | Tim menyerang & bertahan langsung | Bola basket (5 pemain inti tiap regu FIBA) |\n| Garis 3 Poin Basket | Busur berjarak 6,75 meter dari ring | Tembakan masuk dari luar busur = 3 poin | Tembakan jarak jauh bernilai 3 poin |\n| Chest Pass | Operan lurus setinggi dada 2 tangan | Dorong bola mendatar ke dada teman | Operan cepat jarak dekat bebas halangan |\n| Bounce Pass | Operan pantul lantai 2/3 jarak kawan | Pantulkan bola melewati bawah tangan lawan | Efektif melewati penjaga bertubuh tinggi |\n| Dribbling & Intercept | Giring bola & memotong operan lawan | Dribbling: jari lentur pandang ke depan; Intercept: potong jalur operan | Merebut penguasaan bola tanpa pelanggaran |\n| Permainan Net (Voli) | Dibatasi jaring tanpa kontak fisik | Tinggi net Putra = 2,43 m; Putri = 2,24 m | Voli, bulu tangkis, tenis meja |\n| Passing Bawah Voli | Menahan servis keras atau smash | Kedua lengan dirapatkan, perkenaan di lengan bawah | Antara pergelangan tangan dan siku |\n| Passing Atas & Tosser | Pengumpan smasher (Set-Upper) | Jari terbuka membentuk mangkuk di depan atas dahi | Tosser memberi umpan tinggi akurat |\n| Servis Atas Voli | Pukulan pembuka dari belakang garis akhir | Lambung di atas kepala, pukul telapak terbuka | Serangan awal keras ke area lawan |',
        ],
        formulasOrRules: [
          'Angka Baku: Basket = 5 pemain, garis 3 poin 6,75 m; Voli = Net Putra 2,43 m, Net Putri 2,24 m.',
        ],
        keyExamples: [
          'Dihadang lawan bertubuh tinggi → Bounce pass; Potong operan = Intercepting.',
          'Pengumpan bola voli = Tosser/Set-Upper; Passing atas = jari mangkuk depan atas dahi.',
        ],
        thinkingPattern:
          'Angka wajib: Basket 5 pemain & 6,75 m; Voli Putra 2,43 m & Putri 2,24 m. Lawan tinggi = Bounce pass; Terima smash = Passing bawah lengan bawah.',
        speechText:
          'Bab satu dan dua membahas Basket dan Voli. Bola basket permainan invasi lima pemain dengan garis tiga poin enam koma tujuh lima meter. Bounce pass melewati lawan tinggi, chest pass setinggi dada, dan intercept memotong operan. Bola voli permainan net tanpa kontak fisik dengan tinggi net putra dua koma empat tiga meter dan putri dua koma dua empat meter. Tosser mengumpan dengan passing atas di depan atas dahi.',
      },
      {
        id: 'pjok-2',
        chapterTitle: 'Bab 3 & 4: Atletik (Lompat Jauh PASI) & Pencak Silat (IPSI)',
        summaryPoints: [
          '**Tabel 2: Tahapan Lompat Jauh & Teknik Dasar Pencak Silat**\n| Cabang / Teknik | Pengertian & Induk Organisasi | Ciri Gerakan & Sikap Tubuh | Aturan / Sasaran SAS |\n| --- | --- | --- | --- |\n| Atletik & PASI | "Mother of Sports" (Jalan, lari, lompat, lempar) | Induk nasional: PASI (Indonesia) | Gerak dasar segala cabang olahraga |\n| 4 Tahap Lompat Jauh | Awalan → Tolakan → Melayang → Mendarat | Tolakan = 1 KAKI terkuat tanpa lewati batas papan | Diskualifikasi jika menginjak garis plastisin |\n| Gaya Melayang | Gaya Jongkok vs Menggantung (Hang) | Jongkok = lutut tekuk ke dada; Menggantung = badan melenting tangan ke atas | Menjaga keseimbangan sebelum mendarat |\n| Teknik Mendarat | Kontak pasir bak lompat jauh | Badan & lengan CONDONG KE DEPAN agar tak jatuh ke belakang | Jarak diukur dari bekas tubuh PALING DEKAT papan |\n| Pencak Silat & Aspek | Bela diri Melayu (IPSI / PERSILAT) | 4 aspek: Mental spiritual, Seni budaya, Bela diri, Olahraga | Aspek olahraga = prestasi & kebugaran |\n| Kuda-Kuda Tengah | Dasar tumpuan kekuatan kedua kaki | Buka kaki lebar sejajar samping, lutut ditekuk | Titik berat seimbang di tengah badan |\n| Pukulan Bandul | Pukulan sengkol ayunan dari bawah ke atas | Siku ditekuk mengayun dari bawah | Mengarah ke ulu hati atau dagu lawan |\n| Tangkisan Kontak | Pembelaan kontak langsung menahan serangan | Tangkisan atas: ayun lengan dari bawah ke atas dahi | Melindungi kepala dari serangan atas |\n| Tendangan Sabit & T | Serangan kaki melengkung vs menyamping | Sabit = punggung kaki melengkung; T = tubuh menyamping kaki lurus huruf T | Pola langkah (lurus, zig-zag, S) atur jarak serang |',
        ],
        formulasOrRules: [
          'Lompat Jauh: Awalan → Tolakan (1 kaki) → Melayang → Mendarat (condong depan; ukur dari bekas TERDEKAT papan).',
          'Induk Organisasi: Atletik = PASI; Pencak Silat = IPSI (nasional) & PERSILAT (dunia).',
        ],
        keyExamples: [
          'Melayang lutut ditekuk ke dada = Gaya Jongkok; Badan melenting tangan ke atas = Gaya Menggantung.',
          'Ayunan pukulan dari bawah ke ulu hati = Pukulan Bandul; Menahan kontak langsung = Tangkisan.',
        ],
        thinkingPattern:
          'Lompat jauh mendarat wajib condong ke depan karena diukur dari bekas terdekat papan. Silat: kontak = Tangkisan, dari bawah = Bandul, punggung kaki melengkung = Sabit.',
        speechText:
          'Bab tiga dan empat membahas Lompat Jauh dan Pencak Silat. Atletik dinaungi PASI. Empat tahap lompat jauh adalah awalan, tolakan satu kaki tanpa melewati batas papan, melayang gaya jongkok atau menggantung, dan mendarat condong ke depan karena diukur dari bekas terdekat papan. Pencak silat dinaungi IPSI dan PERSILAT dengan kuda-kuda tengah, pukulan bandul dari bawah, tendangan sabit, tendangan T, serta pola langkah.',
      },
    ],
  },

  pkn: {
    subjectId: 'pkn',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Pendidikan Pancasila Kelas VIII · TA 2026/2027',
    overview:
      'Tabel hafalan cepat Pendidikan Pancasila Kelas VIII sesuai Buku Resmi Edisi Revisi Kemendikdasmen & Arahan Sidoarjo 2026/2027: Kedudukan Pancasila, Pedoman Negaraku UUD 1945, dan Peraturan di Negaraku.',
    sources: [
      {
        title: 'Buku Siswa Pendidikan Pancasila SMP/MTs Kelas VIII Edisi Revisi (Tudi Setiawan, Tia Setiawati, Muhammad Sapei, Prayogo)',
        publisher: 'Direktorat SMP Kemendikdasmen · SIBI & BPIP',
        url: 'https://ditsmp.kemendikdasmen.go.id/storage/books/gO3NQTV2kseyLCzcXt08dLvOIzbmQd0QRpmfgnQT.pdf',
      },
      {
        title: 'Kedudukan Pancasila, Konstitusi UUD 1945 & Peraturan Perundang-Undangan',
        publisher: 'Ruangguru Blog (ruangguru.com/blog)',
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
        chapterTitle: 'Bab 1: Kedudukan dan Fungsi Pancasila',
        summaryPoints: [
          '**Tabel 1: Kedudukan Pancasila & Hubungannya dengan UUD 1945**\n| Kedudukan Pancasila | Pengertian Resmi Kemendikbud | Ciri & Makna Yuridis | Contoh Pengamalan SAS |\n| --- | --- | --- | --- |\n| Dasar Negara RI | Sumber dari segala sumber hukum negara | Tercantum di Pembukaan UUD 1945 alinea ke-4 | Semua peraturan dilarang bertentangan dengan Pancasila |\n| Pandangan Hidup Bangsa | Pedoman & penuntun sikap perilaku harian | Way of life pemersatu keberagaman warga | Gotong royong dan rukun dengan teman beda suku/agama |\n| Ideologi Terbuka | Nilai dasar tetap, penjabaran adaptif zaman | 3 dimensi: Nilai Dasar, Instrumental, Praksis | Rapat OSIS musyawarah secara demokratis |\n| Hubungan dengan UUD 1945 | Pancasila = sumber nilai & cita hukum | UUD NRI 1945 = penjabaran tertulisnya | Pasal-pasal UUD 1945 bersumber pada sila Pancasila |',
        ],
        formulasOrRules: [
          'Dasar Negara = hukum & peraturan (alinea 4 Pembukaan); Pandangan Hidup = perilaku harian; Ideologi Terbuka = nilai dasar tetap, penjabaran adaptif.',
        ],
        keyExamples: [
          'Pembukaan UUD 1945 alinea ke-4 memuat Pancasila sebagai Dasar Negara.',
          'Siswa rukun berteman beda suku/agama di sekolah = Pancasila sebagai Pandangan Hidup Bangsa.',
        ],
        thinkingPattern:
          'Bedakan: aturan/hukum = Dasar Negara; sikap sehari-hari = Pandangan Hidup; musyawarah & ikuti zaman = Ideologi Terbuka.',
        speechText:
          'Bab satu membahas Kedudukan Pancasila. Sebagai dasar negara di Pembukaan UUD 1945 alinea keempat, Pancasila sumber segala hukum. Sebagai pandangan hidup bangsa, menuntun perilaku sehari-hari. Sebagai ideologi terbuka, nilai dasarnya tetap namun penjabarannya adaptif zaman. Pancasila adalah cita hukum yang dijabarkan tertulis di UUD 1945.',
      },
      {
        id: 'pkn-2',
        chapterTitle: 'Bab 2: Konstitusi & Sejarah Pengesahan UUD NRI 1945',
        summaryPoints: [
          '**Tabel 2: Konstitusi, Perumus-Pengesah, & Pasal Pokok UUD 1945**\n| Topik / Pasal | Pengertian & Fakta Resmi | Ciri / Tokoh / Putusan | Contoh Penerapan SAS |\n| --- | --- | --- | --- |\n| Konstitusi Negara | Hukum dasar penyelenggaraan negara | Mencakup hukum tertulis & tidak tertulis | Membatasi kekuasaan dan jamin hak warga |\n| BPUPKI (Sidang II) | Perancang naskah awal UUD 1945 | Ketua BPUPKI: Dr. Radjiman · Panitia Kecil: Prof. Soepomo | Merumuskan batang tubuh rancangan UUD |\n| PPKI (18 Agustus 1945) | Pengesah resmi UUD NRI 1945 | Mengesahkan UUD 1945 & memilih Soekarno-Hatta | Penetapan konstitusi & Presiden-Wapres RI |\n| Sifat & Kedudukan UUD | Singkat, supel, & hukum dasar tertinggi | Supel = luwes ikut zaman lewat amandemen | Hukum dasar tertulis paling tinggi di Indonesia |\n| Pasal 31 & 34 UUD 1945 | Hak pendidikan & jaminan fakir miskin | Pasal 31 = pendidikan · Pasal 34 = fakir miskin | Program beasiswa bagi anak kurang mampu |\n| Tata Tertib Sekolah | Aturan tertulis & tak tertulis sekolah | Tujuan: ketertiban, keamanan, kedamaian, keadilan | Hadir tepat waktu & memakai seragam sesuai aturan |',
        ],
        formulasOrRules: [
          'Perumus UUD = BPUPKI (Radjiman & Panitia Kecil Prof. Soepomo); Pengesah = PPKI tanggal 18 Agustus 1945.',
        ],
        keyExamples: [
          'Sifat supel UUD 1945 = luwes dapat menyesuaikan perkembangan zaman lewat perubahan/amandemen.',
          'Bantuan sekolah bagi siswa tak mampu = wujud Pasal 31 dan Pasal 34 UUD 1945.',
        ],
        thinkingPattern:
          'Jangan tertukar: Perancang = BPUPKI (Soepomo); Pengesah 18 Agustus 1945 = PPKI (plus pilih Soekarno-Hatta). Pasal 31 pendidikan, 34 fakir miskin.',
        speechText:
          'Bab dua membahas Konstitusi dan UUD 1945. Konstitusi adalah hukum dasar tertulis maupun tidak tertulis. Naskah UUD dirumuskan BPUPKI pimpinan Radjiman dan Panitia Kecil Prof. Soepomo, lalu disahkan PPKI pada 18 Agustus 1945 sekaligus menetapkan Soekarno dan Hatta. UUD 1945 bersifat singkat dan supel, serta Pasal 31 dan 34 menjamin pendidikan dan fakir miskin.',
      },
      {
        id: 'pkn-3',
        chapterTitle: 'Bab 3: Tata Urutan Peraturan Perundang-Undangan (UU No. 12/2011)',
        summaryPoints: [
          '**Tabel 3: Hierarki 7 Peraturan, Asas Hukum, & Uji Materiil**\n| Peringkat / Asas | Nama Peraturan / Lembaga | Pembentuk & Ketentuan Baku | Pengujian / Contoh SAS |\n| --- | --- | --- | --- |\n| Asas Lex Superior | Lex superior derogat legi inferiori | Peraturan rendah DILARANG bertentangan dengan yang tinggi | Dasar hukum: UU No. 12 Tahun 2011 |\n| 1–3 Hierarki Atas | 1. UUD 1945 · 2. Tap MPR · 3. UU / Perppu | Perppu ditetapkan Presiden saat kegentingan memaksa | UU diuji oleh MAHKAMAH KONSTITUSI (MK) |\n| 4–5 Peraturan Pusat | 4. Peraturan Pemerintah (PP) · 5. Perpres | PP ditetapkan Presiden untuk menjalankan UU | Diuji oleh MAHKAMAH AGUNG (MA) terhadap UU |\n| 6–7 Peraturan Daerah | 6. Perda Provinsi · 7. Perda Kab./Kota (terbawah) | Perda Kab. Sidoarjo: DPRD Kab. + Bupati Sidoarjo | Diuji oleh MAHKAMAH AGUNG (MA) terhadap UU |\n| Asas Pembentukan & Tahap | Keterbukaan, Kejelasan Rumusan, Sosialisasi | Transparan diketahui warga; bahasa jelas tidak multitafsir | Setelah disahkan wajib sosialisasi ke warga; taat karena sadar diri |',
        ],
        formulasOrRules: [
          'Urutan 7 Tingkat: UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota.',
          'Uji Materiil: UU terhadap UUD → MK; Peraturan di bawah UU (PP/Perpres/Perda) → MA.',
        ],
        keyExamples: [
          'Keadaan darurat/genting memaksa → Presiden menetapkan Perppu.',
          'Perda bertentangan dengan UU diuji Mahkamah Agung (MA); UU bertentangan UUD diuji MK.',
        ],
        thinkingPattern:
          'Urutan 7 wajib hafal! Uji UU = MK; Uji di bawah UU = MA. Darurat = Perppu; Jalankan UU = PP; Terbawah = Perda Kab/Kota.',
        speechText:
          'Bab tiga membahas Tata Urutan Peraturan menurut Undang-Undang Nomor 12 Tahun 2011 berdasarkan asas lex superior. Urutan dari atas adalah UUD 1945, Tap MPR, Undang-Undang atau Perppu saat darurat, Peraturan Pemerintah pelaksana undang-undang, Perpres, Perda Provinsi, dan terbawah Perda Kabupaten atau Kota. Mahkamah Konstitusi menguji Undang-Undang, sedangkan Mahkamah Agung menguji peraturan di bawahnya.',
      },
    ],
  },

  prakarya: {
    subjectId: 'prakarya',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Prakarya Kelas VIII · TA 2026/2027',
    overview:
      'Tabel hafalan cepat Prakarya Kelas VIII sesuai Buku Resmi Edisi Revisi Kemendikdasmen & Kearifan Lokal Sidoarjo 2026/2027: Kerajinan Limbah & 3R, Rekayasa Penjernihan Air, dan Pengolahan Serealia-Kacang-Umbi.',
    sources: [
      {
        title: 'Buku Panduan Guru Prakarya: Kerajinan, Rekayasa & Pengolahan SMP Kelas VIII Edisi Revisi (Dewi Sri Handayani Nusantara, Vina Dwiyanti, dkk.)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Kerajinan Bahan Limbah 3R, Penjernihan Air, & Serealia-Umbi Kelas 8',
        publisher: 'Ruangguru Blog & Modul Kearifan Lokal Sidoarjo',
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
          '**Tabel 1: Kategori Bahan Limbah, Prinsip 3R, & Teknik Pengolahan**\n| Kategori / Prinsip | Pengertian Resmi Kemendikbud | Sifat Bahan & Tahapan | Contoh Nyata & Kearifan Sidoarjo |\n| --- | --- | --- | --- |\n| Limbah Organik | Sisa makhluk hidup mudah terurai alami | Lunak (kulit jagung, eceng gondok); Keras (cangkang kerang) | Kerang Sedati Sidoarjo = keras organik; eceng gondok = tas/sandal |\n| Limbah Anorganik | Sisa buatan pabrik sulit terurai tanah | Lunak (plastik sachet, perca, styrofoam); Keras (keramik, kaca) | Pecahan keramik ditempel dengan teknik MOZAik |\n| 3R: Reduce & Recycle | Reduce = cegah/tekan sampah sejak awal; Recycle = daur ulang | Bawa tumbler/kotak bekal = Reduce; olah botol jadi pot = Recycle | Reuse = pakai ulang barang secara langsung |\n| Tahapan & Syarat | Pemilahan → pembersihan → pengeringan → pewarnaan | Syarat kerajinan: guna, nyaman, luwes, aman, indah | Anyaman kertas diselip rapi = aman & nyaman |\n| Finishing & Kemasan | Pelapisan akhir vernis & kotak pelindung | Vernis = kilap estetis & cegah jamur; Kemasan = lindungi & tarik minat | Kotak mika berlabel rapi untuk bros kerang |',
        ],
        formulasOrRules: [
          'Cangkang kerang & tempurung = Limbah Keras Organik; Bungkus plastik & styrofoam = Limbah Lunak Anorganik.',
        ],
        keyExamples: [
          'Bawa tumbler kurangi sampah = Reduce; Oles vernis pada cangkang = kilap & cegah jamur.',
        ],
        thinkingPattern:
          'Makhluk hidup = Organik, Pabrik = Anorganik. Cangkang kerang Sedati = Keras Organik. Bawa tumbler = Reduce, daur jadi barang baru = Recycle.',
        speechText:
          'Bab satu Prakarya membahas Kerajinan Limbah dan prinsip 3R. Limbah organik berasal dari makhluk hidup yang mudah terurai, seperti eceng gondok lunak untuk tas dan cangkang kerang Sedati Sidoarjo sebagai limbah keras organik. Pecahan keramik diolah dengan teknik mozaik. Reduce mencegah sampah seperti membawa tumbler, dan recycle mendaur ulang menjadi karya baru. Vernis mencegah jamur, dan kemasan melindungi produk.',
      },
      {
        id: 'prk-2',
        chapterTitle: 'Bab 2: Rekayasa Alat Penjernihan Air Sederhana',
        summaryPoints: [
          '**Tabel 2: Syarat Air Bersih, Bahan Penjernih, & K3 Perakitan**\n| Media / Tahapan | Kategori & Sifat | Fungsi Spesifik Penjernihan | Penerapan & Soal SAS |\n| --- | --- | --- | --- |\n| Syarat Fisik Air Bersih | Parameter kelayakan air konsumsi | Jernih tak keruh, tidak berbau, dan tidak berasa | Bebas endapan lumpur & bau menyengat |\n| Filtrasi vs Sedimentasi | Dua metode utama penjernihan | Filtrasi = penyaringan padat; Sedimentasi = pengendapan | Koagulasi = penggumpalan koloid lumpur halus |\n| Serat Ijuk Aren | Media filter serabut hitam rapat | Menyaring serabut & MENAHAN PASIR agar tak hanyut | Dipasang di bawah/antara lapisan pasir kuarsa |\n| Arang Batok Kelapa | Adsorben karbon berpori mikro | MENYERAP BAU tak sedap, warna keruh & racun (adsorpsi) | Mengatasi air sumur bau lumpur & kuning |\n| Tawas & Biji Kelor | Koagulan kimia vs hayati ramah lingkungan | Menggumpalkan lumpur halus (koloid) cepat mengendap | Serbuk biji kelor pengganti tawas alami |\n| Kaporit | Desinfektan kimia berklorin | Membunuh kuman & bakteri penyebab penyakit | Beda dengan tawas: kaporit pembunuh kuman |\n| Uji Coba & K3 | Tahap akhir perakitan & keselamatan | Setelah rakit wajib uji aliran air & evaluasi kejernihan | Potong PVC/botol pakai sarung tangan, sayat menjauhi badan |',
        ],
        formulasOrRules: [
          'Pasir = saring lumpur · Ijuk = tahan pasir · Arang = serap bau/warna · Tawas/Biji Kelor = gumpal kotoran · Kaporit = bunuh kuman.',
        ],
        keyExamples: [
          'Setelah selesai merakit botol filter air, langkah selanjutnya adalah uji coba aliran dan evaluasi kejernihan.',
        ],
        thinkingPattern:
          'Hafal 4 tugas bahan: Arang = bau/warna; Ijuk = tahan pasir; Tawas/Kelor = koagulasi gumpal lumpur; Kaporit = bunuh bakteri.',
        speechText:
          'Bab dua membahas Rekayasa Penjernihan Air. Syarat air bersih adalah jernih, tidak berbau, dan tidak berasa. Metodenya meliputi filtrasi penyaringan dan sedimentasi pengendapan. Serat ijuk menahan pasir agar tidak hanyut, arang batok kelapa menyerap bau dan warna, tawas atau serbuk biji kelor menggumpalkan koloid lumpur, dan kaporit membunuh kuman. Gunakan sarung tangan saat memotong dan lakukan uji coba setelah merakit.',
      },
      {
        id: 'prk-3',
        chapterTitle: 'Bab 3: Pengolahan Pangan Serealia, Kacang-Kacangan & Umbi',
        summaryPoints: [
          '**Tabel 3: Bahan Pangan Nabati, Hasil Samping, Teknik Masak & Kemasan**\n| Golongan / Teknik | Pengertian & Kandungan Gizi | Ciri & Manfaat Olahan | Contoh Produk & Soal SAS |\n| --- | --- | --- | --- |\n| Serealia | Tumbuhan rumput penghasil biji berpati | Sumber energi karbohidrat utama | Padi/beras, jagung, gandum, sorgum |\n| Kacang-Kacangan | Biji polong kaya nutrisi pembangun | Kaya PROTEIN nabati, serat & lemak tak jenuh sehat | Kedelai, kacang hijau, kacang tanah |\n| Umbi-Umbian | Pembengkakan organ tanah penyimpan pati | Kaya karbohidrat; diolah setengah jadi agar awet | Singkong, ubi jalar, talas, kentang |\n| Olahan Setengah Jadi | Bahan mentah dikeringkan jadi tepung/kerupuk | Memperpanjang daya simpan & luwes diolah | Tepung tapioka, tepung beras + bandeng Sidoarjo |\n| Hasil Samping Pangan | Sisa produksi pangan bernilai gizi tinggi | Kulit ari padi = Bekatul; Sisa perasan tahu = Ampas kedelai | Bekatul → kue kering; Ampas kedelai → Tempe gembus |\n| Teknik Panas Basah vs Kering | Steaming (kukus uap tertutup) vs Baking (oven kering) | Steaming jaga vitamin ubi; Baking bikin kue renyah tanpa minyak | Kukus ubi ungu = Steaming; kue bekatul = Baking |\n| Kemasan Standing Pouch | Kemasan kedap udara berlabel lengkap | Jaga kerenyahan & beri informasi komposisi/izin konsumen | Keripik kulit singkong dalam pouch kedap udara |',
        ],
        formulasOrRules: [
          'Serealia = rumput berpati · Kacang = protein nabati · Umbi = organ tanah · Bekatul = kulit ari padi · Tempe gembus = ampas kedelai.',
        ],
        keyExamples: [
          'Mengolah singkong menjadi tepung setengah jadi bertujuan memperpanjang daya simpan.',
          'Kue bekatul renyah tanpa minyak goreng menggunakan teknik memanggang (baking) di oven.',
        ],
        thinkingPattern:
          'Padi/jagung = Serealia; Kedelai = Protein kacang; Singkong = Umbi; Kulit ari beras = Bekatul; Ampas tahu = Tempe gembus; Uap = Steaming; Oven = Baking.',
        speechText:
          'Bab tiga membahas Pengolahan Serealia, Kacang-kacangan, dan Umbi. Serealia dari suku rumput sumber energi, kacang-kacangan kaya protein nabati, dan umbi organ tanah penyimpan pati seperti singkong dan ubi jalar. Produk setengah jadi memperpanjang daya simpan. Hasil samping seperti bekatul dari kulit ari padi dan ampas kedelai diolah jadi tempe gembus. Mengukus disebut steaming, dan memanggang di oven disebut baking.',
      },
    ],
  },

  'seni-budaya': {
    subjectId: 'seni-budaya',
    curriculumTag: 'Kurikulum Merdeka Edisi Revisi · Seni Budaya Kelas VIII · TA 2026/2027',
    overview:
      'Tabel hafalan cepat Seni Budaya Kelas VIII sesuai Buku Resmi Edisi Revisi Kemendikdasmen & Budaya Jawa Timur/Sidoarjo 2026/2027: Perspektif-Grid-Ilustrasi, Poster-Ragam Hias-Batik Jetis-Mock Up, serta Musik & Tari Daerah.',
    sources: [
      {
        title: 'Buku Panduan Guru Seni Rupa, Musik & Tari SMP Kelas VIII Edisi Revisi (Rasjoyo, Ahmad Mutohar, dkk.)',
        publisher: 'Kemendikdasmen · SIBI (buku.kemendikdasmen.go.id/katalog)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Gambar Perspektif, Ragam Hias, Musik Daerah & Seni Tari Nusantara',
        publisher: 'Ruangguru Blog & Zenius Blog',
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
          '**Tabel 1: Hukum Perspektif, Skala Grid, Teknik Arsir & Unsur Rupa**\n| Konsep Seni Rupa | Pengertian Resmi Kemendikbud | Ciri Visual & Rumus Baku | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Garis Horizon & Titik Hilang | Garis mendatar sejajar mata & titik temu jauh | Makin jauh tiang makin kecil bertemu di 1 titik | Garis cakrawala = horizon; titik temu = vanishing point |\n| Perspektif 1 vs 2 Titik Hilang | Bidang sejajar (1 titik) vs sudut miring (2 titik) | Lorong kelas = 1 titik hilang; sudut gedung = 2 titik hilang | Posisi sudut halaman melihat 2 dinding = 2 titik hilang |\n| Sudut Mata Katak vs Burung | Pengamat rendah di bawah vs tinggi di atas | Mata Katak (bawah horizon) tampak megah; Mata Burung tampak atap | Gambar tugu dari bawah = sudut pandang mata katak |\n| Tekstur Semu & Asimetris | Kesan raba beda dari penglihatan & komposisi tak sama | Tekstur semu: terlihat kasar tapi halus diraba; Asimetris = besar diimbangi banyak kecil | Lukisan kayu di kanvas halus; kendi diimbangi apel |\n| Skala Grid | Memperbesar gambar dengan jaring kotak | Ukuran kertas & sisi grid SEMUA dikali skala n | 18×12 cm grid 2 cm diperbesar 2× → 36×24 cm grid 4 cm |\n| Karikatur, Dusel & Warna Hangat | Ilustrasi sindiran, arsir gosok, & warna hangat | Karikatur = kepala besar lucu; Dusel = gosok kapas/tisu; Warna hangat = merah, jingga, kuning | Suasana senja hangat = merah, jingga, kuning keemasan |',
        ],
        formulasOrRules: [
          'Skala Grid n kali: Panjang × n, Lebar × n, DAN ukuran sisi kotak grid × n! Warna Hangat = Merah, Jingga, Kuning.',
        ],
        keyExamples: [
          'Menggambar gedung dari sudut sehingga tampak dua sisi dinding → Perspektif 2 Titik Hilang.',
          'Menggosok arsiran pensil 4B dengan kapas/kertas gulung → Teknik Dusel.',
        ],
        thinkingPattern:
          'Koridor lurus = 1 titik, Sudut gedung = 2 titik; Dari bawah = Mata Katak; Grid kali 2 jangan lupa sisi kotaknya juga dikali 2!',
        speechText:
          'Bab satu Seni Budaya membahas Perspektif dan Seni Rupa. Garis horizon sejajar mata, dan titik hilang tempat garis sejajar bertemu. Lorong lurus memakai satu titik hilang, sudut gedung memakai dua titik hilang, dan pandangan dari bawah disebut sudut pandang mata katak. Teknik grid mengalikan panjang, lebar, dan ukuran kotak dengan skala sama. Dusel menghaluskan arsir dengan gosokan, karikatur gambar sindiran, dan warna hangat adalah merah, jingga, kuning.',
      },
      {
        id: 'sbd-2',
        chapterTitle: 'Bab 2: Poster, Ragam Hias Nusantara, Batik Jetis & Mock-Up 3D',
        summaryPoints: [
          '**Tabel 2: Desain Poster, Ragam Hias, Batik Sidoarjo & Mock-Up 3D**\n| Karya / Teknik | Pengertian Resmi Kemendikbud | Ciri & Prinsip Utama | Contoh Soal SAS |\n| --- | --- | --- | --- |\n| Desain Poster & Sans-Serif | Media visual teks-gambar cepat terbaca jauh | Judul besar tebal = Hierarki Visual; huruf Sans-Serif bersih tanpa kait | Judul "AYO JAGA KEBERSIHAN!" terbaca dari jauh |\n| Ragam Hias Geometris | Ornamen dari pola bangun datar berulang | Pola teratur lingkaran, segitiga, pilin | Motif Kawung, pilin berganda, dan tumpal |\n| Teknik Stilisasi | Menggayakan bentuk alam jadi ornamen indah | Mengubah artistik tanpa hilangkan ciri asli bentuknya | Menggayakan udang & bandeng jadi pola batik |\n| Batik Tulis Jetis Sidoarjo | Sentra batik legendaris Sidoarjo & lilin malam | Motif pesisir Udang-Bandeng, Beras Wutah; malam = perintang warna | Lilin malam tutup pori kain agar tak terkena pewarna |\n| Mock-Up & Karya 3D | Purwarupa 3D kemasan & benda bervolume | Punya panjang, lebar, tinggi, volume; urut: jaring-jaring → grafis → potong → rakit | Uji kemasan dus Bandeng Asap; patung, vas, mock-up = 3D |',
        ],
        formulasOrRules: [
          'Urutan Mock-Up: Buat jaring-jaring pola → desain grafis → potong → rakit. Lilin malam berfungsi merintangi warna kain.',
        ],
        keyExamples: [
          'Motif Kawung, pilin, tumpal = Ragam Hias Geometris; Kampung Batik khas Sidoarjo = Kampung Batik Jetis.',
        ],
        thinkingPattern:
          'Judul terbesar = Hierarki visual; Huruf tanpa kait = Sans-Serif; Kawung/tumpal = Geometris; Purwarupa kemasan = Mock-up; Batik Sidoarjo = Jetis.',
        speechText:
          'Bab dua membahas Poster, Ragam Hias, dan Mock-up. Poster memakai huruf Sans-Serif tanpa kait dengan hierarki visual agar judul terbaca paling jelas. Ragam hias geometris mencakup motif kawung dan tumpal, dengan teknik stilisasi yang menggayakan bentuk alam tanpa menghilangkan cirinya. Sentra batik Sidoarjo adalah Kampung Batik Jetis motif Udang-Bandeng memakai lilin malam sebagai perintang warna. Mock-up adalah purwarupa kemasan tiga dimensi.',
      },
      {
        id: 'sbd-3',
        chapterTitle: 'Bab 3: Apresiasi Musik Daerah & Seni Tari Tradisi',
        summaryPoints: [
          '**Tabel 3: Tangga Nada, Sumber Bunyi Musik, & Tari Jawa Timur/Sidoarjo**\n| Unsur Musik / Tari | Pengertian & Klasifikasi | Ciri Karakter / Sumber Bunyi | Contoh Alat / Tarian SAS |\n| --- | --- | --- | --- |\n| Laras Slendro vs Pelog | Tangga nada pentatonis gamelan Jawa | Slendro (5 nada) = gembira lincah; Pelog (7 nada) = syahdu tenang | Pengiring tembang dolanan & klenengan |\n| 4 Sumber Bunyi Musik | Idiofon, Membranofon, Kordofon, Aerofon | Idio=badan (Saron/Angklung); Membran=kulit (Kendang); Kordo=dawai (Sasando); Aero=tiup (Suling) | Kendang, Saron, Suling = Membranofon, Idiofon, Aerofon |\n| Ansambel Sejenis vs Campuran | Permainan musik bersama dalam kelompok | Sejenis = 1 jenis instrumen sama; Campuran = aneka instrumen | 20 angklung = sejenis; kendang+siter+suling = campuran |\n| Lagu "Rek Ayo Rek" | Lagu daerah Jawa Timur dialek Suroboyoan | Irama riang berpesan kebersamaan, ramah, ajakan bergaul positif | Ikon lagu pergaulan remaja Jawa Timur |\n| Unsur Tari & Pola Lantai | Wiraga, Wirama, Wirasa & Pola Garis Lurus | Wirama = ketepatan gerak pada tempo musik; Garis lurus = kesan tegas, kokoh, kuat, tertib | Pola vertikal/horizontal/diagonal untuk tari kepahlawanan |\n| Tari Rakyat, Remo & Banjar Kemuning | Jenis tarian tradisi Jawa Timur & Sidoarjo | Tari rakyat = tumbuh di pedesaan/pesisir bebas; Remo = hentakan gongseng kaki & sampur; Banjar Kemuning = kreasi Sedati Sidoarjo | Banjar Kemuning = ketangguhan & doa istri nelayan pesisir Sidoarjo |',
        ],
        formulasOrRules: [
          'Sumber Bunyi: Idio = badan alat; Membran = kulit; Kordo = senar; Aero = udara. Slendro = gembira, Pelog = tenang.',
        ],
        keyExamples: [
          'Gerak tari sesuai ketukan kendang = Wirama; Pola lantai garis lurus = kesan tegas, kokoh, tertib.',
          'Tari Banjar Kemuning (Sedati, Sidoarjo) menggambarkan ketangguhan istri nelayan pesisir.',
        ],
        thinkingPattern:
          'Idio=badan, Membran=kulit, Aero=tiup; Slendro=riang, Pelog=tenang; Wirama=irama; Garis lurus=tegas kokoh; Banjar Kemuning=istri nelayan Sidoarjo.',
        speechText:
          'Bab tiga membahas Musik Daerah dan Seni Tari. Laras Slendro berkarakter gembira dan Pelog berkarakter syahdu tenang. Sumber bunyi terdiri atas idiofon seperti angklung, membranofon seperti kendang, kordofon seperti sasando, dan aerofon seperti suling. Lagu Rek Ayo Rek mengajarkan keramahtamahan. Dalam tari, wirama adalah ketepatan gerak mengikuti irama, pola garis lurus memberi kesan kokoh tegas, Tari Remo berlonceng gongseng, dan Tari Banjar Kemuning dari Sedati Sidoarjo melambangkan ketangguhan istri nelayan.',
      },
    ],
  },
};
