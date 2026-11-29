import type { SubjectStudyMaterial } from '../types';

export const STUDY_MATERIALS: Record<string, SubjectStudyMaterial> = {
  'bahasa-indonesia': {
    subjectId: 'bahasa-indonesia',
    curriculumTag: 'Kurikulum Merdeka · Kelas VIII Semester Ganjil',
    overview:
      'Menguasai tiga jenis teks utama semester ganjil: Laporan Hasil Observasi (LHO), Iklan-Slogan-Poster, serta Artikel Ilmiah Populer beserta kaidah ejaan (EYD V), struktur paragraf, fakta-opini, dan teknik pengumpulan data.',
    sources: [
      {
        title: 'Buku Teks Resmi Kurikulum Merdeka Bahasa Indonesia SMP/MTs',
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
          'Teks LHO bertujuan melaporkan informasi suatu objek (hewan, tumbuhan, tempat, fenomena alam/sosial) secara apa adanya berdasarkan pengamatan langsung.',
          'Sifat wajib LHO: Objektif (tidak memihak), Faktual (berdasarkan data nyata yang dapat dibuktikan), Sistematis, dan bebas dari opini pribadi penulis.',
          'Struktur baku Teks LHO: (1) Pernyataan Umum / Definisi Umum (memperkenalkan objek secara umum memakai kata kopula "adalah", "merupakan", "ialah"), (2) Deskripsi Bagian (merinci ciri fisik, ukuran, bagian-bagian objek), dan (3) Deskripsi Manfaat / Simpulan (menjelaskan kegunaan objek, bersifat opsional).',
          'Jenis data dalam LHO: Data Kuantitatif (berupa angka/ukuran terukur, contoh: berat 4,2 kg, panjang 15 cm) dan Data Kualitatif (berupa mutu, sifat, warna, atau bentuk, contoh: berbulu halus kecokelatan).',
        ],
        formulasOrRules: [
          'Paragraf Deskripsi: melukiskan ciri fisik objek secara rinci sehingga pembaca seolah melihat langsung; Paragraf Eksposisi: memaparkan fakta, data, atau proses.',
          'Letak Gagasan Utama: Paragraf Deduktif (kalimat utama di awal paragraf), Paragraf Induktif (kalimat utama menyimpulkan di akhir paragraf).',
          'Kaidah EYD V: kata bahasa asing (online, gadget) dan bahasa daerah (gedhang, udeng) yang belum masuk KBBI dicetak miring; tanda koma (,) wajib dipakai sebelum konjungsi pertentangan "tetapi" dan "melainkan"; tanda titik dua (:) dipakai pada akhir pernyataan lengkap yang diikuti perincian.',
        ],
        keyExamples: [
          'Kalimat fakta LHO: "Sepeda motor memiliki dua roda berdiameter 17 inci dengan mesin 110 cc." (Benar/Objektif).',
          'Bukan fakta LHO: "Sepeda motor itu warnanya paling keren dan istimewa." (Opini subjektif -> Salah).',
        ],
        thinkingPattern:
          'Saat membaca soal LHO, cek dulu apakah kalimat berisi fakta terukur atau perasaan pribadi ("paling bagus/indah" = opini, hindari!). Perhatikan juga posisi kalimat utama (awal = deduktif, akhir = induktif) serta cetak miring kata asing/daerah.',
        speechText:
          'Bab satu Bahasa Indonesia membahas Teks Laporan Hasil Observasi. Teks LHO wajib objektif dan faktual tanpa opini pribadi. Strukturnya terdiri dari pernyataan umum dengan kata adalah atau merupakan, deskripsi bagian yang merinci fisik objek, dan deskripsi manfaat. Ingat kaidah EYD: kata asing atau bahasa daerah dicetak miring, tanda koma wajib sebelum tetapi, dan titik dua sebelum perincian.',
      },
      {
        id: 'bind-2',
        chapterTitle: 'Bab 2: Teks Iklan, Slogan, dan Poster',
        summaryPoints: [
          'Iklan adalah teks persuasi yang memadukan kata, gambar, gerak, dan/atau suara untuk membujuk khalayak agar membeli produk, memakai jasa, atau mengikuti anjuran.',
          'Pembagian iklan menurut tujuannya: Iklan Komersial (bertujuan komersial/mencari keuntungan dari jual-beli barang atau jasa, diskon, promo) dan Iklan Nonkomersial / Layanan Masyarakat (bertujuan edukasi sosial, kesehatan, lingkungan, atau kepedulian warga tanpa mencari laba).',
          'Slogan adalah perkataan atau kalimat pendek yang menarik, padat makna, dan mudah diingat sebagai semboyan atau prinsip tanpa harus disertai gambar besar.',
          'Poster adalah plakat berisi perpaduan gambar/ilustrasi visual mencolok dan kata-kata singkat yang dipajang di tempat umum, papan pengumuman, atau mading.',
        ],
        formulasOrRules: [
          'Kalimat Persuasif: berisi ajakan halus dan membangkitkan minat, ditandai kata "Yuk", "Mari", "Ayo", "Segera rasakan".',
          'Kalimat Imperatif: berisi perintah, instruksi, atau larangan tegas, ditandai kata dasar berpartikel "-lah", kata "Jangan", "Harap", "Wajib", serta tanda seru (!).',
          'Ciri bahasa iklan efektif: singkat, jelas, jujur (tidak menyesatkan), menarik perhatian sasaran konsumen, dan memiliki kalimat fakta + opini keunggulan produk.',
        ],
        keyExamples: [
          'Slogan: "Sekolah Bersih, Belajar Nyaman, Prestasi Gemilang!" (fokus pada kekuatan kata ringkas).',
          'Iklan Nonkomersial: "Ayo Hemat Air Bersih Mulai Hari Ini demi Masa Depan Sidoarjo!"',
        ],
        thinkingPattern:
          'Bedakan ketiganya dari elemen dominannya: perpaduan gambar visual + teks untuk ditempel = Poster; hanya rangkaian kata pendek penuh makna = Slogan; penawaran promo/jasa berbayar = Iklan Komersial; ajakan sosial tanpa jualan = Iklan Nonkomersial.',
        speechText:
          'Bab dua membahas Iklan, Slogan, dan Poster. Poster memadukan gambar mencolok dan tulisan singkat di tempat umum. Slogan mengutamakan kekuatan kata pendek yang mudah diingat. Iklan komersial menawarkan barang atau jasa untuk keuntungan, sedangkan iklan nonkomersial mengajak kepedulian sosial. Kalimat persuasif memakai kata yuk atau mari, sedangkan kalimat imperatif memakai akhiran lah atau kata jangan.',
      },
      {
        id: 'bind-3',
        chapterTitle: 'Bab 3: Artikel Ilmiah Populer',
        summaryPoints: [
          'Artikel ilmiah populer adalah karya tulis yang mengandung gagasan ilmu pengetahuan berbasis fakta dan riset, tetapi ditulis dengan bahasa ringan, santai, komunikatif, dan mudah dipahami masyarakat umum di media massa.',
          'Ciri Fakta: peristiwa nyata, terukur, memuat angka/tanggal/bukti empiris, dan dapat diverifikasi kebenarannya oleh siapa saja.',
          'Ciri Opini: berupa pendapat, saran, harapan, atau penilaian subjektif penulis; biasanya ditandai kata "sebaiknya", "menurut", "seharusnya", "paling", "mungkin", atau "diduga".',
          'Tiga teknik pengumpulan data: (1) Wawancara (tanya jawab langsung dengan narasumber; siapkan daftar pertanyaan, alat rekam/catatan, dan sapaan santun), (2) Kuesioner / Angket (daftar pertanyaan tertulis untuk banyak responden sekaligus), dan (3) Studi Pustaka / Membaca Tulisan Lain (mencari referensi dari buku, jurnal, atau situs terpercaya).',
        ],
        formulasOrRules: [
          'Kalimat Perbandingan: membandingkan dua hal secara langsung dan setara, ditandai kata "lebih ... daripada", "berbeda dengan", atau "sama seperti".',
          'Kalimat Analogi: membandingkan dua hal berbeda kategori berdasarkan kemiripan sifat secara kiasan, ditandai kata "ibarat", "bagaikan", "laksana", atau "seumpama".',
          'Relasi Makna Kata: Sinonim (makna sama/mirip, contoh: peserta didik = siswa, inklusif = terbuka) dan Antonim (makna berlawanan, contoh: inklusif >< eksklusif, pro >< kontra).',
        ],
        keyExamples: [
          'Perbandingan: "Perpustakaan sekolah baru lebih luas dan terang daripada ruang baca lama."',
          'Analogi: "Membaca buku setiap hari ibarat mengisi bahan bakar bagi otak sebelum berangkat sekolah."',
        ],
        thinkingPattern:
          'Untuk membedakan perbandingan dan analogi, cari kata hubungnya: "lebih ... daripada" berarti perbandingan langsung; "ibarat/bagaikan/laksana" berarti analogi kiasan. Untuk opini, cari kata penilaian subjektif seperti "sebaiknya" atau "paling".',
        speechText:
          'Bab tiga membahas Artikel Ilmiah Populer, yaitu tulisan ilmu pengetahuan dengan bahasa yang ringan dan komunikatif. Bedakan fakta yang didukung bukti nyata dengan opini yang memakai kata sebaiknya atau menurut. Kenali teknik pengumpulan data: wawancara, kuesioner untuk banyak responden, dan studi pustaka. Bedakan juga kalimat perbandingan dengan kata lebih daripada, serta kalimat analogi dengan kata kiasan ibarat atau bagaikan.',
      },
    ],
  },

  'bahasa-inggris': {
    subjectId: 'bahasa-inggris',
    curriculumTag: 'Kurikulum Merdeka · Grade 8 Odd Semester',
    overview:
      'Mastering Grade 8 essential English texts and grammar: Short Messages, Asking & Giving Opinion, Shopping Lists with Countable/Uncountable Nouns & Quantifiers, Procedure Text (including Udeng Pacul Gowang), and Greeting Cards.',
    sources: [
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
        chapterTitle: 'Unit 1: Short Messages & Asking/Giving Opinion',
        summaryPoints: [
          'Short Message (pesan singkat) is a brief written note or digital message sent when we cannot meet someone in person. Structure: Receiver (To/Dear...), Body (purpose: remind, inform, invite, apologize, postpone), and Sender (closing signature at the bottom).',
          'Common contractions: "I\'ll" = I will (promise or future plan); "Don\'t" = Do not (reminder/prohibition); "We\'re" = We are.',
          'Asking for Opinion expressions: "What do you think about...?", "How do you feel about...?", "What is your opinion on...?"',
        ],
        formulasOrRules: [
          'Giving Opinion: "In my opinion...", "I think (that)...", "Personally, I believe..."',
          'Expressing Agreement: "I totally agree with you because...", "That\'s a great idea."',
          'Expressing Hesitation/Doubt: "I\'m not sure about that...", "I have doubts about..." | Polite Disagreement: "I don\'t think that idea works", "I see your point, however..."',
        ],
        keyExamples: [
          'Purpose clues in Short Message: "Don\'t forget to bring..." -> To remind; "The practice is postponed until Friday" -> To inform about a schedule change.',
        ],
        thinkingPattern:
          'Always check the opening line ("To / Dear") to find the receiver, the closing name at the bottom for the sender, and key verbs like "remind", "postpone", or "invite" to answer "What is the purpose of the text?".',
        speechText:
          'Unit one covers Short Messages and Asking or Giving Opinion. In a short message, the top line shows the receiver and the bottom name is the sender. Look for clue verbs such as remind or postpone to determine the purpose. When expressing opinions, use phrases like In my opinion or I think, use I agree to agree, and use I am not sure to express hesitation.',
      },
      {
        id: 'bing-2',
        chapterTitle: 'Unit 2: Shopping List, Countable/Uncountable Nouns & Quantifiers',
        summaryPoints: [
          'Countable Nouns can be counted directly with numbers and have singular/plural forms (eggs, carrots, tomatoes, loaves, bottles). Note: 1 dozen = 12 items.',
          'Uncountable Nouns cannot be counted individually and have no plural -s form (sugar, flour, cooking oil, butter, milk, water, garlic, salt, rice).',
          'Partitives / Containers turn uncountable items into countable units: a loaf of bread, a jar of jam, a bar of chocolate, a bottle of oil, a bunch of spinach/bananas, a sachet of shampoo.',
        ],
        formulasOrRules: [
          'Quantifier Questions: "How many + plural countable noun" ("How many bottles of water?") vs "How much + uncountable noun" ("How much flour do we need?").',
          'Positive (+) sentences use "some" / "a few" (countable) / "a little" (uncountable). Negative (-) and Question (?) sentences use "any" ("We don\'t have any milk/garlic left").',
          'Existence: "There are" + plural countable ("There are three carrots"); "There is / There isn\'t" + singular or uncountable ("There isn\'t any butter").',
        ],
        keyExamples: [
          '"How much sugar do you need?" -> Uncountable (sugar), so use "much".',
          '"She doesn\'t have any cooking oil." -> Negative sentence, so use "any", not "some".',
        ],
        thinkingPattern:
          'Before choosing much/many or some/any, ask two fast questions: (1) Can the noun be counted one-by-one? (2) Is the sentence positive (+), negative (-), or a question (?)?',
        speechText:
          'Unit two covers Shopping Lists, Countable and Uncountable Nouns, and Quantifiers. Use How many for plural countable nouns such as carrots or bottles, and How much for uncountable nouns such as flour, sugar, or milk. Remember that a dozen means twelve items. Use some in positive statements and any in negative sentences or questions.',
      },
      {
        id: 'bing-3',
        chapterTitle: 'Unit 3: Procedure Text & Greeting Cards',
        summaryPoints: [
          'Procedure Text explains sequential steps to make, operate, or do something (e.g., How to Make Udeng Pacul Gowang, traditional Sidoarjo headwear symbolizing hard work and humility).',
          'Generic Structure of Procedure Text: (1) Goal / Aim (title starting with "How to..."), (2) Materials / Ingredients / Tools, and (3) Steps / Methods.',
          'Language Features of Procedure Text: Simple Present Tense, Imperative Verbs at the start of steps (Fold, Cut, Tie, Mix, Pour — always base verb V1), and Sequence Markers (First, Second, Next, Then, Finally).',
          'Greeting Card Generic Structure: Receiver ("Dear..."), Body (purpose + wish/hope, e.g., "May God bless you", "Get well soon"), and Sender ("From... / Sincerely...").',
        ],
        formulasOrRules: [
          'Types of Greeting Cards: Congratulations Card (winning competition, graduation), Get Well Card (someone is sick/hospitalized: "Wish you a speedy recovery"), Appreciation / Mother\'s Day / Teacher\'s Day Card, and Condolence Card.',
          'Imperative Rule: Never add -ing or -ed to command verbs at the start of a procedure step ("Fold the cloth neatly", NOT "Folding the cloth").',
        ],
        keyExamples: [
          'Procedure step: "First, fold the square batik cloth into a triangle. Next, tie the ends firmly."',
          'Greeting card wish: "Congratulations on winning the Sidoarjo Science Olympiad! We are proud of you."',
        ],
        thinkingPattern:
          'In Procedure Text questions, check that instruction verbs use bare infinitive (V1) and match sequence order (First -> Next -> Finally). In Greeting Card questions, match the occasion with the right expression of wish or sympathy.',
        speechText:
          'Unit three covers Procedure Text and Greeting Cards. A procedure text consists of Goal, Materials, and Steps written with imperative base verbs such as fold, cut, and tie, together with sequence words like First, Next, and Finally. A greeting card includes Receiver, Body containing wishes or congratulations, and Sender.',
      },
    ],
  },

  'bahasa-jawa': {
    subjectId: 'bahasa-jawa',
    curriculumTag: 'Mulok Provinsi Jawa Timur · Kelas VIII Semester Ganjil',
    overview:
      'Nyinaoni Teks Pawarta (Ariwarti/Kalawarti, 5W+1H), Ukara Tanduk lan Tanggap, Tembang Macapat Pangkur lan Tembung Garba, sarta Wewaton Panulisan Aksara Jawa Ejaan Sriwedari (Panjingan, Pa Cerek, Nga Lelet, Keret, Angka Jawa, Na ketemu Ca/Ja).',
    sources: [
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
      {
        title: 'Watak dan Aturan Tembang Pangkur',
        publisher: 'Roboguru · Ruangguru',
        url: 'https://roboguru.ruangguru.com/forum/kepiye-watake-tembang-pangkur-iku-_FRM-J72M0TMI',
      },
    ],
    sections: [
      {
        id: 'bjw-1',
        chapterTitle: 'Bab 1: Teks Pawarta & Ukara Tanduk–Tanggap',
        summaryPoints: [
          'Pawarta yaiku kabar utawa informasi ngenani kedadeyan anyar kang nyata. Adhedhasar wektu terbite: Ariwarti (koran terbit saben dina) lan Kalawarti (majalah/tabloid terbit mingguan utawa wulanan).',
          'Sifat pawarta kang becik: Aktual (isih anyar), Faktual (adhedhasar kasunyatan, dudu hoaks), Objektif (ora mihak), lan narik kawigaten.',
          'Paragraf kapisan kang ngemot inti sari pawarta diarani Teras Pawarta (Lead). Unsur 5W+1H: Apa (What), Sapa (Who), Kapan (When), Ing Ngendi (Where), Geneya/Kena Apa (Why — sebab), lan Kepriye (How — proses).',
        ],
        formulasOrRules: [
          'Ukara Tanduk (Kalimat Aktif): wasesane (predikat) migunakake ater-ater anuswara (m-, n-, ny-, ng-), jejere dadi paraga kang nindakake pakaryan. Tuladha: "Ibu nyapu latar", "Adhik maca buku".',
          'Ukara Tanggap (Kalimat Pasif): wasesane migunakake ater-ater di-, ka-, utawa seselan -in- ("tinulis", "sinambung"), jejere dadi sasaran pakaryan. Tuladha: "Latar disapu ibu", "Buku diwaca adhik".',
        ],
        keyExamples: [
          'Tanduk -> Tanggap: "Rina nulis layang" (Tanduk) -> "Layang ditulis Rina" (Tanggap).',
          '"Geneya banjir bisa dumadi?" -> pitakonan unsur Why (sebab kedadeyan).',
        ],
        thinkingPattern:
          'Yen ngowahi ukara tanduk dadi ukara tanggap, pindhahen lesan (objek) menyang ngarep dadi jejer, banjur gantinen ater-ater anuswara (ny-/n-/m-/ng-) dadi di-!',
        speechText:
          'Bab siji Basa Jawa ngrembug Pawarta lan Ukara Tanduk Tanggap. Koran kang terbit saben dina diarani ariwarti, dene kalawarti terbit mingguan utawa wulanan. Teras pawarta dumunung ing paragraf kapisan. Ukara tanduk migunakake ater-ater anuswara kaya nyapu lan maca, dene ukara tanggap migunakake di utawa seselan in kaya disapu lan tinulis.',
      },
      {
        id: 'bjw-2',
        chapterTitle: 'Bab 2: Tembang Macapat Pangkur & Tembung Garba',
        summaryPoints: [
          'Paugeran Tembang Macapat ana telu: Guru Gatra (cacahing larik/baris saben sapada), Guru Wilangan (cacahing wanda/suku kata saben sagatra), lan Guru Lagu (tibaning swara vokal ing pungkasaning gatra).',
          'Tembang Pangkur asale saka tembung "mungkur" (ngadohi hawa nepsu kadonyan), watake sereng, gagah, tegas, lan mantep, cocog kanggo pitutur luhur lan piwulang urip (kayata ing Serat Wulangreh).',
          'Nggancarake tembang yaiku ngowahi tembang (puisi Jawa) dadi wujud gancaran (prosa/karangan bebas) kanthi tetep njaga maknane.',
        ],
        formulasOrRules: [
          'Paugeran baku Tembang Pangkur: 7 gatra sapada kanthi Guru Wilangan & Guru Lagu = 8a, 11i, 8u, 7a, 12u, 8a, 8i.',
          'Tembung Garba (sandi): nggabungake rong tembung kanthi nyuda cacahe wanda supaya pas guru wilangane. Tuladha penting: prapta + ing = prapteng; nara + endra = narendra; ratu + agung = ratwagung; lagya + antuk = lagyantuk; sira + ing = sireng.',
        ],
        keyExamples: [
          'Gatra "Mingkar-mingkuring angkara" = 8 wanda, pungkasan vokal "a" (8a).',
          'Tembung garba "prapteng" tegese teka ing (prapta + ing).',
        ],
        thinkingPattern:
          'Apalna angka paugeran Tembang Pangkur: 8a - 11i - 8u - 7a - 12u - 8a - 8i. Kanggo tembung garba, pecahen vokal gabungan (e, o, wa) dadi rong tembung asal!',
        speechText:
          'Bab loro ngrembug Tembang Macapat Pangkur lan Tembung Garba. Tembang Pangkur nduweni pitung gatra saben sapada kanthi paugeran wolu a, sewelas i, wolu u, pitu a, rolas u, wolu a, wolu i. Watake sereng, gagah, lan mantep. Tembung garba iku gabungan rong tembung, kayata prapteng saka prapta lan ing, narendra saka nara lan endra, sarta ratwagung saka ratu lan agung.',
      },
      {
        id: 'bjw-3',
        chapterTitle: 'Bab 3: Wewaton Aksara Jawa (Ejaan Sriwedari)',
        summaryPoints: [
          'Panjingan wa (꧀ꦮ) lan panjingan la (꧀ꦭ) diraketake ing sangisore aksara sigeg kanggo nulis konsonan rangkap (swara = ꦱ꧀ꦮꦫ, klapa = ꦏ꧀ꦭꦥ, slendhang = ꦱ꧀ꦭꦺꦟ꧀ꦝꦁ).',
          'Aturan Pepet kanggo Ra lan La: Aksara Ra (ꦫ) lan La (ꦭ) ora kena diwenehi sandhangan pepet! Uni "re" wajib nganggo Pa Cerek (ꦉ) lan uni "le" wajib nganggo Nga Lelet (ꦊ).',
          'Yen ana konsonan rangkap + pepet (tuladha: "sregep", "kreteg"), gunakake sandhangan wyanjana Keret (ꦽ) -> ꦱꦽꦒꦼꦥ꧀. Yen uni "le" ana ing mburi aksara sigeg (tuladha: "mangan lemper"), gunakake pasangan La + pepet (꧀ꦭꦼ).',
        ],
        formulasOrRules: [
          'Pa Cerek (ꦉ): rega (ꦉꦒ), resik (ꦉꦱꦶꦏ꧀), reresik (ꦉꦉꦱꦶꦏ꧀). Nga Lelet (ꦊ): lemah (ꦊꦩꦃ), lelara (ꦊꦭꦫ), lemari (ꦊꦩꦫꦶ).',
          'Aksara Na (ꦤ) sigeg ketemu pasangan Ca (ꦕ) utawa Ja (ꦗ) ing satembung wajib malih dadi Nya (ꦚ): kanca = ꦏꦚ꧀ꦕ, panci = ꦥꦚ꧀ꦕꦶ, banjir = ꦧꦚ꧀ꦗꦶꦂ, janji = ꦗꦚ꧀ꦗꦶ.',
          'Angka Jawa (꧐=0, ꧑=1, ꧒=2, ꧓=3, ꧔=4, ꧕=5, ꧖=6, ꧗=7, ꧘=8, ꧙=9) wajib diapit Pada Pangkat (꧇...꧇) supaya ora ketuker karo aksara carakan.',
        ],
        keyExamples: [
          'Kelas 8 -> ꦏꦼꦭꦱ꧀꧇꧘꧇ | Taun 2026 -> ꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇.',
          'Banjir -> ꦧꦚ꧀ꦗꦶꦂ (nganggo aksara Nya sigeg + pasangan Ja, dudu Na sigeg + Ja!).',
        ],
        thinkingPattern:
          'Priksa telung aturan emas aksara Jawa sadurunge milih jawaban: (1) Aja nganti milih ra/la dipepet, pilih Pa Cerek/Nga Lelet; (2) Na ketemu Ca/Ja malih dadi Nya; (3) Angka Jawa kudu diapit Pada Pangkat (꧇...꧇).',
        speechText:
          'Bab telu ngrembug wewaton panulisan Aksara Jawa. Aksara ra lan la ora kena dipepet, nanging kudu diganti Pa Cerek kanggo uni re lan Nga Lelet kanggo uni le, dene konsonan rangkap kaya sregep nganggo sandhangan Keret. Yen aksara na sigeg ketemu pasangan ca utawa ja ing satembung, wajib malih dadi aksara nya kayata ing tembung kanca lan banjir. Saben nulis angka Jawa uga wajib diapit pada pangkat.',
      },
    ],
  },

  btq: {
    subjectId: 'btq',
    curriculumTag: 'Kurikulum Muatan Lokal BTQ · Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Makharijul Huruf (17 tempat keluar huruf dalam 5 area utama), Hukum Bacaan Mad (Mad Thabi\'i & macam-macam Mad Far\'i beserta harakatnya), serta Ilmu Imla\' dan kaidah penulisan Mushaf Rasm Utsmani.',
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
        chapterTitle: 'Bab 1: Makharijul Huruf (17 Makhraj dalam 5 Area)',
        summaryPoints: [
          'Menurut Imam Ibnu al-Jazari, tempat keluar huruf hijaiyah terbagi menjadi 17 makhraj yang dirangkum ke dalam 5 area utama (Al-Makharij Al-\'Ammah): (1) Al-Jauf (rongga mulut & tenggorokan: 3 huruf mad ا و ي), (2) Al-Halq (tenggorokan: ء هـ ع ح غ خ), (3) Al-Lisan (lidah: 10 makhraj, 18 huruf), (4) Asy-Syafatain (kedua bibir: ف ب م و), dan (5) Al-Khaisyum (pangkal hidung: bunyi dengung/ghunnah).',
          'Kelompok Al-Halq (tenggorokan): Pangkal tenggorokan (ء هـ), Tengah tenggorokan (ع ح), Ujung tenggorokan (غ خ).',
          'Huruf Lidah penting: Dzalqiyah (ل ن ر) dari ujung lidah menempel gusi/langit-langit atas; Nath\'iyah (ط د ت) dari ujung lidah menempel pangkal gigi seri atas bagian dalam; Litsawiyah (ظ ذ ث) dari ujung lidah menyentuh ujung gigi seri atas.',
        ],
        formulasOrRules: [
          'Asaliyah / Huruf Shafir (ص س ز): ujung lidah paling runcing sejajar gigi seri bawah menghasilkan suara desis. Huruf Shad (ص) bersifat tebal (isti\'la) dengan pangkal lidah terangkat.',
          'Syafawiyah / Asy-Syafatain (ف ب م و): bibir. Fa (ف) dari perut bibir bawah bertemu ujung gigi seri atas; Ba (ب) dan Mim (م) merapatkan kedua bibir; Wawu (و) memonyongkan kedua bibir tanpa merapat penuh.',
          'Hafalkan 4 kelompok lidah depan: Dzalqiyah = ل ن ر | Nath\'iyah = ط د ت | Litsawiyah = ظ ذ ث | Asaliyah (Shafir) = ص س ز.',
        ],
        keyExamples: [
          'Perbedaan Nath\'iyah vs Litsawiyah: Tha-Dal-Ta (pangkal gigi atas bagian dalam) vs Zha-Dzal-Tsa (ujung gigi seri atas).',
        ],
        thinkingPattern:
          'Uji langsung di mulut saat lupa: ucapkan huruf dengan sukun sebelumnya (misal "ath" vs "ats") untuk merasakan apakah lidah menyentuh pangkal gigi (Nath\'iyah) atau ujung gigi (Litsawiyah).',
        speechText:
          'Bab satu BTQ membahas Makharijul Huruf. Ada tujuh belas makhraj dalam lima area utama: Al-Jauf rongga mulut untuk huruf mad, Al-Halq tenggorokan, Al-Lisan lidah, Asy-Syafatain dua bibir, dan Al-Khaisyum pangkal hidung. Pada lidah, hafalkan empat kelompok penting: Dzalqiyah yaitu lam nun ra, Nath\'iyah yaitu tha dal ta di pangkal gigi, Litsawiyah yaitu zha dzal tsa di ujung gigi, dan Asaliyah atau Shafir yaitu shad sin zay yang berdesis.',
      },
      {
        id: 'btq-2',
        chapterTitle: 'Bab 2: Hukum Bacaan Mad Thabi\'i & Mad Far\'i',
        summaryPoints: [
          'Mad Thabi\'i (Mad Asli): panjang 2 harakat (1 alif), terjadi bila fathah diikuti alif (قَالَ), dhammah diikuti wawu sukun (يَقُوْلُ), atau kasrah diikuti ya sukun (قِيْلَ) tanpa bertemu hamzah atau sukun.',
          'Mad Far\'i (Mad Cabang): ada 13 macam, terjadi karena huruf mad bertemu sebab tertentu (hamzah, sukun, atau tasydid).',
          'Mad Wajib Muttasil: mad bertemu hamzah dalam SATU kata (4–5 harakat, contoh: جَاۤءَ) vs Mad Jaiz Munfasil: mad bertemu hamzah di DUA kata terpisah (2, 4, atau 5 harakat, contoh: يٰٓاَيُّهَا).',
          'Mad \'Aridh Lissukun (mad sebelum huruf terakhir yang disukunkan karena waqaf: 2/4/6 harakat) | Mad Iwad (tanwin fathah ًـ dibaca fathah 2 harakat saat waqaf, contoh: عَلِيْمًا -> \'alimaa) | Mad Badal (hamzah bertemu mad: 2 harakat, contoh: اٰمَنُوْا).',
        ],
        formulasOrRules: [
          'Mad Lazim Mutsaqqal Kilmi (6 harakat): mad bertemu huruf bertasydid dalam satu kata (contoh: وَلَا الضَّالِّيْنَ).',
          'Mad Lazim Mukhaffaf Kilmi (6 harakat): mad bertemu sukun asli dalam satu kata tanpa tasydid; hanya ada satu lafaz di Al-Qur\'an, yakni اٰلْـٰٔنَ (Q.S. Yunus: 51 & 91).',
          'Mad Lazim Harfi (pada fawatihus suwar): (a) Mutsaqqal Harfi = ejaan 3 huruf dengan idgham (Lam pada الٓمٓ, 6 harakat), (b) Mukhaffaf Harfi = ejaan 3 huruf tanpa idgham (قٓ, نٓ, صٓ, 6 harakat), (c) Kelompok huruf حَيٌّ طَهُرَ (حٰمٓ, يٰسٓ, طٰهٰ) = 2 harakat.',
        ],
        keyExamples: [
          'وَلَا الضَّالِّيْنَ -> ada tasydid setelah mad dalam satu kata -> Mad Lazim Mutsaqqal Kilmi (6 harakat).',
          'اٰلْـٰٔنَ -> satu-satunya Mad Lazim Mukhaffaf Kilmi di seluruh Al-Qur\'an.',
        ],
        thinkingPattern:
          'Cek penyebab panjangnya: bertemu hamzah (1 kata = Wajib Muttasil, 2 kata = Jaiz Munfasil); bertemu tasydid = Mutsaqqal (berat); bertemu sukun = Mukhaffaf (ringan); dalam kata = Kilmi; di huruf pembuka surah = Harfi.',
        speechText:
          'Bab dua membahas Hukum Mad. Mad Thabi\'i panjangnya dua harakat. Mad Far\'i terdiri dari tiga belas macam. Mad Wajib Muttasil terjadi dalam satu kata, sedangkan Mad Jaiz Munfasil dalam dua kata. Mad Lazim Mutsaqqal Kilmi bertemu tasydid dibaca enam harakat seperti walad dhallin, sedangkan satu-satunya Mad Lazim Mukhaffaf Kilmi adalah lafaz al-ana. Pada pembuka surah, huruf hayyun thahura dibaca dua harakat.',
      },
      {
        id: 'btq-3',
        chapterTitle: 'Bab 3: Ilmu Imla\' & Kaidah Penulisan Mushaf (Rasm Utsmani)',
        summaryPoints: [
          'Ilmu Imla\' mempelajari kaidah penulisan huruf dan kata Arab yang benar agar terhindar dari kesalahan tulis yang dapat mengubah makna.',
          'Standar penulisan mushaf Al-Qur\'an di seluruh dunia adalah Rasm Utsmani, yang dibukukan pada masa Khalifah Utsman bin Affan r.a. dengan ketua panitia Zaid bin Tsabit r.a.',
          'Empat metode pembelajaran Imla\': (1) Imla\' Manqul (menyalin langsung dari tulisan/teks yang ada), (2) Imla\' Mandzur (melihat tulisan lalu menyalin setelah tulisan ditutup/dihilangkan), (3) Imla\' Istima\'i (mendengarkan dikte lisan guru lalu menulis), dan (4) Imla\' Ikhtibari (ujian/tes evaluasi menulis tanpa contoh).',
        ],
        formulasOrRules: [
          'Enam huruf hijaiyah yang TIDAK dapat disambung ke kiri (dengan huruf sesudahnya): ا د ذ ر ز و (Alif, Dal, Dzal, Ra, Zay, Wawu).',
          'Huruf yang penulisannya memotong turun ke bawah garis dasar: ج ح خ ر ز س (dan sebagian huruf ekor seperti ص ض ق ن ي).',
          'Ta Marbuthah (ة) berbunyi "ha" sukun saat waqaf (contoh: رَحْمَةٌ -> rahmah), sedangkan Ta Maftuhah (ت) tetap berbunyi "ta" saat waqaf.',
          'Alif Lam Qamariyah bertanda sukun di atas huruf Lam dan dibaca jelas (الْقَمَرُ); Alif Lam Syamsiyah bertanda tasydid pada huruf setelah Lam dan Lam tidak dibaca (الشَّمْسُ).',
        ],
        keyExamples: [
          'Guru mendikte ayat secara lisan tanpa teks -> metode Imla\' Istima\'i.',
          'Kata الرَّسُوْلُ (ada huruf ra bertasydid) -> Alif Lam Syamsiyah.',
        ],
        thinkingPattern:
          'Ingat 4 kata kunci metode Imla\': Manqul = menyalin; Mandzur = melihat lalu ditutup; Istima\'i = mendengar dikte; Ikhtibari = ujian evaluasi. Hafalkan juga 6 huruf putus kiri: ا د ذ ر ز و.',
        speechText:
          'Bab tiga membahas Ilmu Imla dan Rasm Utsmani. Mushaf Al-Qur\'an distandarkan pada masa Khalifah Utsman bin Affan dengan ketua panitia Zaid bin Tsabit. Empat metode imla adalah Manqul dengan menyalin, Mandzur dengan melihat lalu menulis setelah ditutup, Istima\'i dengan mendengar dikte lisan, dan Ikhtibari untuk evaluasi ujian. Hafalkan enam huruf yang tidak bisa disambung dengan huruf sesudahnya, yaitu alif, dal, dzal, ra, zay, dan wawu.',
      },
    ],
  },

  informatika: {
    subjectId: 'informatika',
    curriculumTag: 'Kurikulum Merdeka · Informatika Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Berpikir Komputasional (4 pilar, fungsi berantai, himpunan, konversi sistem bilangan biner-oktal-heksadesimal, Stack & Queue), Perkakas TIK & Lab Maya PhET, Sistem Komputer (CPU: ALU, CU, Register), dan Jaringan Komputer.',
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
        chapterTitle: 'Bab 1: Berpikir Komputasional, Fungsi, & Himpunan',
        summaryPoints: [
          'Empat pilar Berpikir Komputasional: (1) Dekomposisi (memecah persoalan besar menjadi sub-bagian kecil yang mudah dikelola), (2) Pengenalan Pola (mencari kesamaan/keteraturan data), (3) Abstraksi (menyaring inti penting dan membuang detail yang tidak relevan), dan (4) Algoritma (urutan langkah logis sistematis).',
          'Konsep Fungsi (Input → Proses → Output): setiap satu masukan (input) dipetakan menghasilkan tepat satu keluaran (output). Pada fungsi berantai g(f(x)), hitung f(x) lebih dulu lalu hasilnya menjadi input bagi g(y).',
          'Konsep Himpunan: Irisan (A ∩ B = anggota yang ada di A dan juga di B), Gabungan (A ∪ B = seluruh anggota A dan B).',
        ],
        formulasOrRules: [
          '8 Elemen Informatika: BK (Berpikir Komputasional), TIK, SK (Sistem Komputer), JKI (Jaringan Komputer & Internet), AD (Analisis Data), AP (Algoritma & Pemrograman), DSI (Dampak Sosial Informatika), PLB (Praktik Lintas Bidang).',
          'Cara hitung fungsi berantai g(f(x)): substitusi x ke f(x) dahulu -> dapat hasil y -> masukkan y ke g(y).',
        ],
        keyExamples: [
          'Contoh fungsi berantai: f(x) = 3x - 2 dan g(y) = y + 5. Untuk x = 4: f(4) = 3(4) - 2 = 10, lalu g(10) = 10 + 5 = 15.',
          'Contoh irisan: A = {Budi, Citra, Dedi, Eka} dan B = {Citra, Eka, Fani} -> A ∩ B = {Citra, Eka}.',
        ],
        thinkingPattern:
          'Cari kata kuncinya: membagi tugas besar = Dekomposisi; menyaring detail peta tanpa warna rumah = Abstraksi; langkah terurut = Algoritma.',
        speechText:
          'Bab satu Informatika membahas Berpikir Komputasional. Dekomposisi memecah masalah besar menjadi bagian kecil, sedangkan abstraksi menyaring informasi penting dan membuang detail yang tidak perlu. Dalam fungsi berantai g dari f x, hitung dulu f x lalu masukkan hasilnya ke fungsi g. Sementara irisan himpunan mengambil anggota yang sama-sama ada di kedua himpunan.',
      },
      {
        id: 'inf-2',
        chapterTitle: 'Bab 2: Sistem Bilangan (Biner, Oktal, Heksadesimal) & Struktur Data',
        summaryPoints: [
          'Biner (Basis 2): hanya memakai angka 0 dan 1 dengan bobot posisi ... 16 - 8 - 4 - 2 - 1.',
          'Oktal (Basis 8): memakai digit 0 sampai 7 dengan bobot posisi ... 64 - 8 - 1 (sering diilustrasikan tas berisi maksimal 7 batang logam seberat 1g, 8g, 64g).',
          'Heksadesimal (Basis 16): memakai 0–9 dan huruf A=10, B=11, C=12, D=13, E=14, F=15. Dipakai pada alamat memori RAM & MAC address karena 1 digit heksadesimal mewakili tepat 4 bit biner.',
          'Struktur Data Stack (Tumpukan): prinsip LIFO (Last In, First Out — terakhir masuk pertama keluar, seperti tumpukan piring). Perintah: Push (tambah ke atas), Pop (ambil dari atas).',
          'Struktur Data Queue (Antrean): prinsip FIFO (First In, First Out — pertama masuk pertama keluar, seperti antrean kasir). Perintah: Enqueue (masuk dari belakang), Dequeue (keluar dari depan).',
        ],
        formulasOrRules: [
          'Desimal -> Basis b: bagi bilangan desimal dengan b berulang-ulang hingga hasil bagi = 0, lalu baca sisa pembagian dari BAWAH ke ATAS.',
          'Basis b -> Desimal: kalikan setiap digit dengan bⁿ sesuai posisinya dari kanan (n = 0, 1, 2, ...), lalu jumlahkan.',
        ],
        keyExamples: [
          '25₁₀ -> Biner: 25:2=12 sisa 1, 12:2=6 sisa 0, 6:2=3 sisa 0, 3:2=1 sisa 1, 1:2=0 sisa 1 -> 11001₂.',
          '34₈ -> Desimal: (3 × 8¹) + (4 × 8⁰) = 24 + 4 = 28₁₀. | 45₁₀ -> Oktal: 45:8 = 5 sisa 5 -> 55₈.',
          '2F₁₆ -> Desimal: (2 × 16) + 15 = 32 + 15 = 47₁₀.',
        ],
        thinkingPattern:
          'Untuk soal Stack/Queue, gambar tumpukan atau barisnya langkah demi langkah! Untuk Stack ambil dari ujung yang baru masuk (atas); untuk Queue keluarkan dari ujung yang masuk paling awal (depan).',
        speechText:
          'Bab dua membahas Sistem Bilangan dan Struktur Data. Biner berbasis dua, oktal berbasis delapan memakai digit nol sampai tujuh, dan heksadesimal berbasis enam belas di mana huruf A sampai F bernilai sepuluh sampai lima belas. Untuk mengubah desimal ke biner atau oktal, bagi berulang lalu baca sisanya dari bawah ke atas. Pada struktur data, Stack bersifat Last In First Out dengan Push dan Pop, sedangkan Queue bersifat First In First Out dengan Enqueue dan Dequeue.',
      },
      {
        id: 'inf-3',
        chapterTitle: 'Bab 3: Perkakas TIK, Sistem Komputer (CPU), & Jaringan',
        summaryPoints: [
          'Perkakas TIK: Snipping Tool (mengambil tangkapan sebagian layar / screenshot), Sel / Cell (pertemuan baris dan kolom pada spreadsheet), PhET Interactive Simulations (laboratorium maya untuk simulasi fisika/sains interaktif).',
          'Perangkat Keras: Perangkat Masukan / Input (keyboard, mouse, scanner, mikrofon, webcam) vs Perangkat Keluaran / Output (monitor, printer, speaker). Sistem Operasi (OS) seperti Windows, Linux, dan Android mengelola perangkat keras & aplikasi.',
          'Arsitektur CPU (Prosesor): (1) ALU (Arithmetic Logic Unit) menghitung operasi matematika (+, -, ×, ÷) dan logika (AND, OR, NOT), (2) CU (Control Unit) mengendalikan lalu lintas instruksi dengan siklus Fetch-Decode-Execute, dan (3) Register sebagai memori super cepat di dalam chip CPU.',
          'Jaringan Komputer: LAN (Local Area Network, cakupan ruangan/gedung sekolah), Internet (jaringan global memakai protokol TCP/IP), Router (menghubungkan jaringan berbeda & menentukan rute paket data), dan Access Point (memancarkan sinyal Wi-Fi nirkabel).',
        ],
        formulasOrRules: [
          'Siklus kerja CPU: Fetch (ambil instruksi dari memori) → Decode (terjemahkan instruksi oleh CU) → Execute (jalankan oleh ALU/komponen).',
        ],
        keyExamples: [
          'Scanner, mikrofon, webcam = Perangkat Input | Router = penentu jalur antar jaringan | Access Point = pemancar Wi-Fi.',
        ],
        thinkingPattern:
          'Hafalkan 3 peran utama di CPU: ALU = berhitung & logika, Control Unit = pengendali instruksi, Register = penyimpanan tercepat di dalam chip prosesor.',
        speechText:
          'Bab tiga membahas Perkakas TIK, Sistem Komputer, dan Jaringan. Snipping Tool berguna menangkap sebagian layar, dan PhET merupakan laboratorium maya sains. Di dalam CPU, ALU melakukan operasi hitung dan logika, Control Unit mengendalikan siklus Fetch Decode Execute, dan Register adalah memori tercepat di dalam chip CPU. Pada jaringan, LAN mencakup area lokal seperti sekolah, Router mengatur rute antar jaringan, dan Access Point memancarkan sinyal Wi-Fi.',
      },
    ],
  },

  ipa: {
    subjectId: 'ipa',
    curriculumTag: 'Kurikulum Merdeka · IPA Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Bab Pengenalan Sel & Mikroskop, Struktur dan Fungsi Tubuh Makhluk Hidup (Pencernaan, Peredaran Darah, Pernapasan, Ekskresi), serta Usaha, Energi, Daya, dan Pesawat Sederhana (Tuas, Katrol, Bidang Miring).',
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
        title: 'Mengenal Jenis dan Struktur Sel pada Makhluk Hidup',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/mengenal-jenis-dan-struktur-sel-pada-makhluk-hidup',
      },
      {
        title: 'Usaha, Energi, dan Pesawat Sederhana Kelas 8 Kurikulum Merdeka',
        publisher: 'Ruangguru · Ruangbelajar',
        url: 'https://app.ruangguru.com/ruangbelajar/smp-kelas-8-kurikulum-merdeka/ipa/usaha-energi-dan-pesawat-sederhana-pesawat-sederhana',
      },
      {
        title: 'Penerapan dan Manfaat Prinsip Bidang Miring Kelas 8',
        publisher: 'Ruangguru Blog',
        url: 'https://www.ruangguru.com/blog/ipa-kelas-8-penerapan-dan-manfaat-prinsip-bidang-miring',
      },
    ],
    sections: [
      {
        id: 'ipa-1',
        chapterTitle: 'Bab 1: Pengenalan Sel, Mikroskop, & Organisasi Kehidupan',
        summaryPoints: [
          'Robert Hooke (1665) pertama kali menemukan dan menamai "sel" (cellula) saat mengamati sayatan gabus. Sel adalah unit struktural dan fungsional terkecil makhluk hidup.',
          'Bagian Mikroskop: Lensa Okuler (dekat mata), Lensa Objektif (dekat objek), Makrometer (pemutar kasar untuk mencari bayangan awal), Mikrometer (pemutar halus untuk mempertajam fokus bayangan), Diafragma (mengatur banyaknya cahaya).',
          'Organel penting: Mitokondria (respirasi sel penghasil energi ATP), Ribosom (sintesis protein), Nukleus (inti sel pengendali aktivitas).',
          'Pembeda Sel Tumbuhan vs Sel Hewan: Sel tumbuhan punya Dinding Sel (bentuk kaku tetap), Kloroplas (fotosintesis), dan Vakuola berukuran besar yang TIDAK dimiliki sel hewan.',
          'Sel Punca (Stem Cells): sel yang belum terspesialisasi dan mampu memperbarui diri serta berdiferensiasi menjadi berbagai jenis sel khusus di kedokteran.',
        ],
        formulasOrRules: [
          'Perbesaran Total Mikroskop = Perbesaran Lensa Okuler × Perbesaran Lensa Objektif.',
          'Urutan Organisasi Kehidupan: Sel → Jaringan → Organ → Sistem Organ → Organisme.',
          'Jaringan penting: Xilem (mengangkut air & garam mineral dari akar ke daun), Floem (mengangkut hasil fotosintesis dari daun); Otot Jantung (bercabang, bekerja tidak sadar/involunter, tidak mudah lelah).',
        ],
        keyExamples: [
          'Okuler 10× dan Objektif 40× -> Perbesaran total = 10 × 40 = 400×.',
          'Bayangan sudah terlihat tetapi masih buram -> putar Mikrometer (pemutar halus).',
        ],
        thinkingPattern:
          'Hafalkan rumus perbesaran total (Okuler × Objektif), tugas Mikrometer (memfokuskan halus), dan tiga ciri khas sel tumbuhan: Dinding Sel, Kloroplas, Vakuola besar.',
        speechText:
          'Bab satu IPA membahas Sel dan Mikroskop. Robert Hooke adalah ilmuwan penemu istilah sel. Perbesaran total mikroskop adalah perbesaran okuler dikali objektif, dan mikrometer dipakai untuk mempertajam fokus bayangan. Mitokondria menghasilkan energi ATP, sedangkan sel tumbuhan memiliki dinding sel, kloroplas, serta vakuola besar. Urutan organisasi kehidupan dimulai dari sel, jaringan, organ, sistem organ, hingga organisme.',
      },
      {
        id: 'ipa-2',
        chapterTitle: 'Bab 2: Sistem Organ Tubuh Manusia',
        summaryPoints: [
          'Sistem Pencernaan: Di rongga mulut, enzim amilase (ptialin) dalam air liur memecah amilum/zat tepung menjadi gula maltosa. Di lambung, HCl membunuh kuman dan pepsin memecah protein. Penyerapan sari makanan berlangsung di Usus Halus melalui jonjot usus (vili) yang memperluas bidang penyerapan.',
          'Sistem Peredaran Darah: Jantung memiliki 4 ruang (serambi & bilik kanan/kiri). Arteri pulmonalis membawa darah kaya CO₂ dari bilik kanan jantung menuju paru-paru.',
          'Sistem Pernapasan: Urutan jalur udara = Hidung → Faring → Laring → Trakea → Bronkus → Bronkiolus → Alveolus. Pertukaran O₂ dan CO₂ terjadi secara difusi di dinding tipis Alveolus.',
          'Sistem Ekskresi: Ginjal menyaring darah (filtrasi, reabsorpsi, augmentasi) untuk membuang sisa metabolisme berupa urine yang mengandung air, garam, dan urea.',
        ],
        formulasOrRules: [
          'Prinsip enzim mulut: Amilum + Enzim Amilase → Maltosa (rasa manis saat mengunyah nasi lama).',
          'Pembuluh darah ke paru-paru (miskin O₂, kaya CO₂) = Arteri Pulmonalis; kembali ke jantung (kaya O₂) = Vena Pulmonalis.',
        ],
        keyExamples: [
          'Mengapa usus halus memiliki banyak lipatan vili? Untuk memperluas permukaan penyerapan sari-sari makanan.',
        ],
        thinkingPattern:
          'Ingat pasangan kunci organ–fungsi: Amilase = cerna karbohidrat di mulut; Vili Usus Halus = serap sari makanan; Arteri Pulmonalis = bawa CO₂ ke paru-paru; Alveolus = difusi gas O₂/CO₂; Ginjal = saring darah hasilkan urine.',
        speechText:
          'Bab dua membahas Sistem Organ Tubuh Manusia. Di mulut, enzim amilase memecah amilum menjadi maltosa, lalu sari makanan diserap oleh jonjot atau vili di usus halus. Pada peredaran darah, arteri pulmonalis mengalirkan darah kaya karbon dioksida dari bilik kanan jantung ke paru-paru. Pertukaran oksigen dan karbon dioksida terjadi di alveolus secara difusi, dan ginjal bertugas menyaring darah menjadi urine.',
      },
      {
        id: 'ipa-3',
        chapterTitle: 'Bab 3: Usaha, Energi, Daya, & Pesawat Sederhana',
        summaryPoints: [
          'Usaha (W) dalam fisika hanya bernilai jika benda mengalami perpindahan (s > 0). Jika mendorong tembok sekuat tenaga namun tembok tidak bergeser (s = 0), maka Usaha W = 0 Joule.',
          'Perubahan Energi PLTA/Kincir Air: Energi Potensial air di ketinggian → Energi Kinetik aliran air memutar turbin → Energi Listrik.',
          'Tiga Golongan Tuas (Pengungkit) — ingat singkatan posisi tengah "T-B-K": Golongan I (Titik Tumpu di tengah: gunting, linggis, jungkat-jungkit, tang), Golongan II (Beban di tengah: gerobak dorong roda satu, pemecah kemiri, pembuka tutup botol), Golongan III (Kuasa di tengah: pinset, sekop, stapler, lengan manusia).',
        ],
        formulasOrRules: [
          'Usaha: $W = F_{total} \\times s$ (gaya searah dijumlahkan, gaya berlawanan dikurangkan!). Satuan: Joule.',
          'Energi Potensial: $E_p = m \\times g \\times h$ (Joule). | Daya: $P = W / t$ (Watt).',
          'Tuas/Pengungkit: $w \\times l_b = F \\times l_k \\Rightarrow F = (w \\times l_b) / l_k$. Keuntungan Mekanis $KM = l_k / l_b$.',
          'Katrol: Tetap $KM = 1$ ($F = w$); Bebas $KM = 2$ ($F = w/2$); Majemuk dengan $n$ tali penopang $KM = n$ ($F = w/n$).',
          'Bidang Miring (termasuk tangga, jalan gunung, baji, kapak, pisau, sekrup): $KM = s / h = w / F \\Rightarrow F = (w \\times h) / s$. Makin landai/panjang papan ($s$), makin kecil gaya kuasa ($F$).',
        ],
        keyExamples: [
          'Gaya 120 N ke kanan, gesek 40 N ke kiri -> $F_{res} = 120 - 40 = 80$ N. Jika pindah 5 m, $W = 80 \\times 5 = 400$ J.',
          'Kelapa $m = 2$ kg, $g = 10$ m/s², $h = 10$ m -> $E_p = 2 \\times 10 \\times 10 = 200$ J.',
          'Usaha 6.000 J dalam 20 s -> Daya $P = 6000 / 20 = 300$ Watt.',
        ],
        thinkingPattern:
          'Untuk gaya berlawanan arah, kurangkan dulu baru kali perpindahan. Untuk Tuas ingat "T-B-K" untuk bagian yang ada di tengah. Untuk Katrol hitung tali penopangnya, dan pada Bidang Miring gunakan perbandingan panjang papan dibagi tinggi ($s / h$).',
        speechText:
          'Bab tiga membahas Usaha, Energi, dan Pesawat Sederhana. Usaha adalah gaya resultan dikali perpindahan; jika tidak berpindah maka usaha sama dengan nol. Energi potensial sama dengan massa kali gravitasi kali tinggi, dan daya adalah usaha dibagi waktu. Pada tuas, ingat singkatan posisi tengah T B K: golongan satu tumpu di tengah, golongan dua beban di tengah, dan golongan tiga kuasa di tengah. Katrol tetap memiliki keuntungan mekanis satu, katrol bebas dua, sedangkan bidang miring panjang papan dibagi tinggi.',
      },
    ],
  },

  ips: {
    subjectId: 'ips',
    curriculumTag: 'Kurikulum Merdeka · IPS Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Kondisi Geografis & Geologis Indonesia, Pengelolaan SDA & Bonus Demografi (IPM), Norma & Mobilitas Sosial, Perdagangan Antarpulau, serta Sejarah Kerajaan Hindu-Buddha dan Islam di Nusantara.',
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
        chapterTitle: 'Bab 1: Kondisi Alam, SDA, & Kependudukan',
        summaryPoints: [
          'Letak geografis Indonesia (antara Benua Asia & Australia serta Samudra Hindia & Pasifik) menjadikannya jalur pelayaran dan perdagangan dunia serta dipengaruhi Angin Muson Barat (Oktober–April, membawa banyak uap air -> musim hujan) dan Muson Timur (April–Oktober -> kemarau).',
          'Pertemuan 3 lempeng tektonik besar (Indo-Australia, Eurasia, Pasifik) membentuk banyak gunung berapi aktif yang menghasilkan tanah vulkanik subur untuk pertanian.',
          'Cuaca vs Iklim: Cuaca = keadaan udara sesaat di wilayah sempit; Iklim = rata-rata keadaan cuaca dalam jangka panjang (puluhan tahun) di wilayah luas.',
          'Pengelolaan Hutan & Tambang: Hutan Konservasi (Cagar Alam & Suaka Margasatwa) berfungsi melestarikan flora, fauna, dan ekosistem. Tahapan tambang: Prospeksi (pencarian awal) → Eksplorasi (penyelidikan cadangan) → Eksploitasi (penambangan) → Pengolahan (pemurnian). Bahan galian Golongan A (strategis bagi pertahanan/ekonomi negara): minyak bumi, gas alam, batu bara, nikel.',
        ],
        formulasOrRules: [
          '3 Dimensi Utama Indeks Pembangunan Manusia (IPM): Kesehatan (umur panjang & hidup sehat), Pendidikan (lama sekolah), dan Standar Hidup Layak (pendapatan per kapita).',
          'Bonus Demografi: kondisi saat jumlah penduduk usia produktif (15–64 tahun) jauh lebih besar daripada usia nonproduktif. Piramida Penduduk Ekspansif (limas berdasar lebar) menandakan angka kelahiran tinggi & dominasi penduduk muda.',
          '3 Faktor Dinamika Penduduk: Kelahiran (natalitas), Kematian (mortalitas), dan Perpindahan (migrasi).',
        ],
        keyExamples: [
          'Daerah pesisir pantai seperti Sidoarjo cocok untuk pengembangan tambak bandeng, udang, dan garam.',
        ],
        thinkingPattern:
          'Ingat akronim tambang "P-E-E-P" (Prospeksi, Eksplorasi, Eksploitasi, Pengolahan) dan 3 pilar IPM: Sehat, Terdidik, Sejahtera.',
        speechText:
          'Bab satu IPS membahas Kondisi Alam, Sumber Daya Alam, dan Kependudukan. Angin muson barat pada Oktober sampai April membawa musim hujan. Urutan pertambangan adalah prospeksi, eksplorasi, eksploitasi, lalu pengolahan. Minyak bumi, batu bara, gas alam, dan nikel tergolong bahan galian strategis golongan A. Tiga dimensi IPM adalah kesehatan, pendidikan, dan standar hidup layak.',
      },
      {
        id: 'ips-2',
        chapterTitle: 'Bab 2: Norma, Lembaga Sosial, Mobilitas Sosial, & Ekonomi',
        summaryPoints: [
          'Tingkatan Norma dari sanksi paling ringan ke berat: Cara (Usage, teguran ringan seperti cara makan) → Kebiasaan (Folkways, kebiasaan berulang seperti memberi salam) → Tata Kelakuan (Mores, aturan moral/agama) → Adat Istiadat (Customs, sanksi adat tegas).',
          'Lembaga Sosial: Lembaga Keluarga berperan memberi sosialisasi primer pertama sejak lahir; Lembaga Politik/Hukum bertugas merumuskan undang-undang dan menegakkan ketertiban.',
          'Mobilitas Sosial: Mobilitas Horizontal = perpindahan posisi/tempat kerja pada tingkatan yang sederajat (contoh: guru SMP A pindah mengajar ke SMP B dengan pangkat tetap). Mobilitas Vertikal Naik = status naik (contoh: anak petani menempuh sarjana lalu menjadi dokter). Faktor penghambat struktural: kemiskinan & diskriminasi.',
          'Perdagangan Antarpulau didorong oleh perbedaan faktor produksi & harga antarwilayah; manfaat utamanya menyediakan beragam alternatif pilihan barang bagi konsumen di daerah non-penghasil.',
        ],
        formulasOrRules: [
          'Kunci kerukunan dalam masyarakat majemuk (beragam suku, agama, budaya): sikap toleransi, saling menghargai, dan empati.',
        ],
        keyExamples: [
          'Pak Budi pindah dari SMP Negeri A menjadi guru mata pelajaran yang sama di SMP Negeri B -> Mobilitas Horizontal.',
        ],
        thinkingPattern:
          'Untuk membedakan jenis mobilitas, cek apakah derajat jabatannya berubah atau tetap: naik/turun = Vertikal; berpindah tempat dengan derajat yang sama = Horizontal.',
        speechText:
          'Bab dua membahas Norma, Lembaga, dan Mobilitas Sosial. Urutan norma dari paling ringan ke paling berat adalah cara, kebiasaan, tata kelakuan, lalu adat istiadat. Lembaga keluarga memberikan sosialisasi primer pertama bagi anak. Perpindahan posisi yang sederajat disebut mobilitas horizontal, sedangkan pendidikan tinggi menjadi saluran utama mobilitas vertikal naik.',
      },
      {
        id: 'ips-3',
        chapterTitle: 'Bab 3: Sejarah Kerajaan Hindu-Buddha & Islam di Nusantara',
        summaryPoints: [
          'Teori Hindu-Buddha: Teori Brahmana (J.C. van Leur) menekankan peran kaum pendeta karena menguasai kitab suci Weda dan huruf Pallawa/bahasa Sanskerta; Teori Arus Balik (F.D.K. Bosch) menekankan peran pemuda Nusantara belajar ke India lalu kembali menyebarkannya.',
          'Kerajaan Hindu-Buddha utama: Kerajaan Kutai (Kalimantan Timur, Raja Mulawarman, bukti 7 Prasasti Yupa = kerajaan Hindu tertua), Kerajaan Sriwijaya (Sumatra, kerajaan maritim Buddha terbesar di Asia Tenggara), Kerajaan Majapahit (mencapai puncak kejayaan pada masa Hayam Wuruk dengan Patih Gajah Mada lewat Sumpah Palapa).',
          'Masuknya Islam: Teori Makkah (didukung Buya Hamka & J.C. van Leur) berpendapat Islam masuk langsung dari Arab abad ke-7 M. Salah satu media dakwah budaya Sunan Kalijaga di Jawa adalah pertunjukan wayang kulit.',
          'Kerajaan Islam utama: Samudera Pasai (Aceh, Sultan Malik al-Saleh = kerajaan Islam pertama di Indonesia abad ke-13), Demak (didirikan Raden Patah = kerajaan Islam pertama di Jawa), dan Gowa-Tallo di Makassar (Sultan Hasanuddin dijuluki "Ayam Jantan dari Timur" karena gigih melawan monopoli VOC).',
        ],
        formulasOrRules: [
          'Wujud akulturasi arsitektur Islam dan budaya lokal: atap tumpang bersusun pada Masjid Agung Demak dan Menara Masjid Kudus yang menyerupai candi.',
        ],
        keyExamples: [
          'Bukti tertua Kerajaan Kutai = 7 Prasasti Yupa bertuliskan huruf Pallawa dan bahasa Sanskerta.',
        ],
        thinkingPattern:
          'Bedakan pelopornya: Hindu tertua = Kutai (Yupa); Buddha maritim = Sriwijaya; Islam pertama di Indonesia = Samudera Pasai; Islam pertama di Jawa = Demak; Ayam Jantan dari Timur = Sultan Hasanuddin.',
        speechText:
          'Bab tiga membahas Kerajaan Hindu-Buddha dan Islam di Nusantara. Teori Brahmana dikemukakan van Leur karena kaum pendeta menguasai bahasa Sanskerta dan aksara Pallawa. Kerajaan Kutai dengan bukti tujuh prasasti Yupa adalah kerajaan Hindu tertua, Sriwijaya adalah kerajaan maritim Buddha terbesar, dan Majapahit berjaya bersama Sumpah Palapa Gajah Mada. Kerajaan Islam pertama di Indonesia adalah Samudera Pasai, di Jawa adalah Demak, dan atap tumpang masjid kuno menjadi bukti akulturasi budaya.',
      },
    ],
  },

  pai: {
    subjectId: 'pai',
    curriculumTag: 'Kurikulum Merdeka · PAI & Budi Pekerti Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Pelestarian Alam dalam Al-Qur\'an & Tajwid Hukum Ra serta Lam Jalalah, Iman kepada Kitab-Kitab Allah & 100 Suhuf, Akhlak Terpuji (Jujur, Amanah, Tasamuh), serta Fikih Salat Gerhana, Salat Istiska, dan Salat Jenazah.',
    sources: [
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
        chapterTitle: 'Bab 1: Pelestarian Alam & Tajwid Ra serta Lam Jalalah',
        summaryPoints: [
          'Q.S. ar-Rum (30): 41 menegaskan kerusakan di darat dan laut terjadi akibat ulah tangan manusia sendiri sebagai peringatan agar manusia kembali ke jalan yang benar.',
          'Q.S. Ibrahim (14): 32 menjelaskan nikmat Allah berupa hujan yang menumbuhkan buah-buahan serta bahtera (kapal) yang berlayar di lautan untuk kemaslahatan manusia.',
          'Q.S. az-Zukhruf (43): 13 memuat doa naik kendaraan darat/laut agar selamat dan bersyukur atas nikmat menundukkan kendaraan.',
          'Hadis Riwayat Bukhari: setiap muslim yang menanam pohon atau tanaman lalu buahnya dimakan manusia, burung, atau hewan lain, maka baginya bernilai sedekah jariyah.',
        ],
        formulasOrRules: [
          'Hukum Bacaan Ra (ر): dibaca Tafkhim (tebal) jika berharakat fathah/dhammah atau sukun didahului fathah/dhammah; dibaca Tarqiq (tipis) jika berharakat kasrah atau waqaf didahului ya sukun (contoh: خَبِيْرٌ).',
          'Hukum Bacaan Lam Jalalah (ل pada lafaz الله): dibaca Tarqiq (tipis) jika didahului huruf berharakat kasrah (contoh: بِسْمِ اللّٰهِ, فِي دِينِ اللّٰهِ); dibaca Tafkhim (tebal) jika didahului fathah atau dhammah (contoh: قُلْ هُوَ اللّٰهُ, عَبْدُ اللّٰهِ).',
        ],
        keyExamples: [
          'بِسْمِ اللّٰهِ -> sebelum Allah huruf Mim berharakat kasrah (mi) -> Lam Jalalah Tarqiq (tipis).',
          'عَبْدُ اللّٰهِ -> sebelum Allah huruf Dal berharakat dhammah (du) -> Lam Jalalah Tafkhim (tebal).',
        ],
        thinkingPattern:
          'Pada soal Lam Jalalah, fokus cukup ke harakat tepat sebelum kata "Allah": bunyi "i" (kasrah) = Tipis (Tarqiq); bunyi "a/u" (fathah/dhammah) = Tebal (Tafkhim).',
        speechText:
          'Bab satu PAI membahas Pelestarian Alam dan Tajwid. Surah ar-Rum ayat empat puluh satu menegaskan kerusakan darat dan laut disebabkan ulah manusia, Surah Ibrahim ayat tiga puluh dua membahas hujan dan kapal di lautan, dan Surah az-Zukhruf ayat tiga belas memuat doa naik kendaraan. Untuk tajwid, Lam Jalalah dibaca tipis jika didahului harakat kasrah seperti bismillah, dan dibaca tebal jika didahului fathah atau dhammah seperti qul huwallahu.',
      },
      {
        id: 'pai-2',
        chapterTitle: 'Bab 2: Iman kepada Kitab-Kitab Allah & Akhlak Mulia',
        summaryPoints: [
          'Iman kepada Kitab-Kitab Allah adalah Rukun Iman ke-3. Empat kitab utama: Taurat (Nabi Musa a.s., bahasa Ibrani), Zabur (Nabi Daud a.s., bahasa Qibti), Injil (Nabi Isa a.s., bahasa Suryani), dan Al-Qur\'an (Nabi Muhammad saw., bahasa Arab, dijaga keasliannya oleh Allah dalam Q.S. al-Hijr: 9).',
          'Selain 4 kitab, Allah menurunkan 100 Suhuf (lembaran wahyu terpisah): Nabi Syits (50 suhuf), Nabi Idris (30 suhuf), Nabi Ibrahim (10 suhuf), dan Nabi Musa (10 suhuf).',
          'Sikap terhadap kitab suci terdahulu: wajib mengimani keberadaannya sebagai wahyu Allah di masanya, namun tidak mengamalkan syariatnya karena telah disempurnakan oleh Al-Qur\'an.',
          'Akhlak Mulia: Tasamuh (toleransi, saling menghormati & bekerja sama sosial tanpa mencampuradukkan akidah/ibadah), Amanah (terpercaya kepada Allah, sesama manusia, dan diri sendiri seperti menjaga kesehatan), dan Jujur / As-Sidqu (kesesuaian hati, lisan, perbuatan; dalilnya Q.S. at-Taubah: 119). Lawan jujur adalah Kidzib (dusta).',
        ],
        formulasOrRules: [
          'Hafalkan distribusi 100 Suhuf: 50 (Syits) + 30 (Idris) + 10 (Ibrahim) + 10 (Musa).',
          'Pasangan lawan akhlak: Jujur (As-Sidqu) >< Kidzib (Dusta) | Amanah (Terpercaya) >< Khianat (Ingkar).',
        ],
        keyExamples: [
          'Menjaga pola tidur, makan sehat, dan disiplin belajar -> wujud Amanah terhadap diri sendiri.',
        ],
        thinkingPattern:
          'Ingat urutan kitab & nabi (Taurat-Musa, Zabur-Daud, Injil-Isa, Al-Qur\'an-Muhammad) serta angka suhuf "50-30-10-10". Dalam toleransi beragama, muamalah/kerja sama sosial boleh, ibadah tetap sesuai akidah masing-masing.',
        speechText:
          'Bab dua membahas Iman kepada Kitab Allah dan Akhlak Mulia. Iman kepada kitab adalah rukun iman ketiga. Taurat diturunkan kepada Nabi Musa dalam bahasa Ibrani, Zabur kepada Nabi Daud, Injil kepada Nabi Isa, dan Al-Qur\'an kepada Nabi Muhammad yang kemurniannya dijamin Surah al-Hijr ayat sembilan. Total seratus suhuf terbagi lima puluh untuk Syits, tiga puluh untuk Idris, sepuluh untuk Ibrahim, dan sepuluh untuk Musa. Jujur artinya as-sidqu yang lawannya adalah kidzib atau dusta.',
      },
      {
        id: 'pai-3',
        chapterTitle: 'Bab 3: Salat Gerhana, Salat Istiska, & Salat Jenazah',
        summaryPoints: [
          'Salat Gerhana (Sunah Muakkad): Kusuf (gerhana matahari, bacaan pelan/sir) dan Khusuf (gerhana bulan, bacaan nyaring/jahr). Dilakukan 2 rakaat dengan masing-masing 2 kali berdiri (Al-Fatihah & surah), 2 kali rukuk, dan 2 kali sujud (total 4 rukuk dan 4 sujud), lalu ditutup 2 khotbah setelah salam.',
          'Salat Istiska (Sunah Muakkad memohon hujan saat kemarau panjang): dikerjakan berjamaah di tanah lapang, didahului puasa 4 hari, bertaubat/memperbanyak istigfar, dan bersedekah. Saat khotbah berdoa, khatib membalikkan sorban/selendang sebagai simbol permohonan perubahan kondisi.',
          'Salat Jenazah (Fardu Kifayah): dilakukan berdiri 4 kali takbir TANPA rukuk dan TANPA sujud. Posisi imam: sejajar kepala bila jenazah laki-laki, sejajar perut/pinggang bila jenazah perempuan.',
          'Dalil perintah bertakwa dengan sebenar-benarnya takwa dan tidak mati kecuali dalam keadaan Islam: Q.S. Ali Imran: 102.',
        ],
        formulasOrRules: [
          'Urutan 4 Takbir Salat Jenazah: (1) Al-Fatihah, (2) Salawat Nabi Muhammad saw., (3) Doa khusus jenazah ("Allahummagfirlahu warhamhu wa \'afihi wa\'fu \'anhu" untuk laki-laki / "-ha" untuk perempuan), (4) Doa penutup ("Allahumma la tahrimna ajrahu...") lalu Salam.',
          'Perbandingan cepat: Gerhana = 2 rakaat (4 rukuk, 4 sujud); Istiska = mirip Salat Id (takbir 7 & 5) di tanah lapang; Jenazah = 4 takbir tanpa rukuk & sujud.',
        ],
        keyExamples: [
          'Khatib membaca banyak istigfar dan membalikkan selendang pada khotbah -> ciri khas Salat Istiska.',
        ],
        thinkingPattern:
          'Hafalkan angka ciri khasnya: Gerhana = 4 rukuk 4 sujud; Istiska = puasa 4 hari + balik sorban; Jenazah = fardu kifayah, 4 takbir tanpa rukuk/sujud, urutan Fatihah-Salawat-Doa Jenazah-Doa Penutup.',
        speechText:
          'Bab tiga membahas Salat Gerhana, Salat Istiska, dan Salat Jenazah. Salat gerhana matahari disebut kusuf dan gerhana bulan disebut khusuf, dikerjakan dua rakaat dengan empat rukuk dan empat sujud lalu dua khotbah. Salat istiska memohon hujan dilakukan di tanah lapang setelah berpuasa empat hari dan memperbanyak istigfar, serta khatib membalikkan selendang saat berdoa. Salat jenazah hukumnya fardu kifayah, dikerjakan empat takbir tanpa rukuk dan sujud.',
      },
    ],
  },

  pjok: {
    subjectId: 'pjok',
    curriculumTag: 'Kurikulum Merdeka · PJOK Kelas VIII Semester Ganjil',
    overview:
      'Menguasai peraturan resmi & teknik dasar Permainan Invasi (Bola Basket FIBA), Permainan Net (Bola Voli FIVB), Atletik (Lompat Jauh PASI), serta Bela Diri Pencak Silat (IPSI/PERSILAT).',
    sources: [
      {
        title: 'Materi PJOK Kelas 8 Semester 1 Kurikulum Merdeka Lengkap (Basket, Voli, Lompat Jauh, Pencak Silat)',
        publisher: 'Kumparan · Pojok Informasi',
        url: 'https://kumparan.com/pojok-informasi/materi-pjok-kelas-8-semester-1-kurikulum-merdeka-untuk-dipelajari-siswa-28bhb0Xaffe',
      },
    ],
    sections: [
      {
        id: 'pjok-1',
        chapterTitle: 'Bab 1: Bola Basket (Permainan Invasi) & Bola Voli (Permainan Net)',
        summaryPoints: [
          'Bola Basket termasuk permainan invasi (memasuki wilayah lawan untuk mencetak poin). Standar FIBA: 5 pemain inti per regu; tembakan masuk dari luar garis busur 6,75 meter bernilai 3 poin.',
          'Teknik Operan & Menggiring Basket: Chest Pass (operan tolakan dua tangan di depan dada untuk jarak pendek & cepat), Bounce Pass (operan pantul ke lantai untuk melewati penjagaan lawan bertubuh tinggi), Dribbling (mendorong bola ke lantai dengan jari-jari lentur sambil pandangan ke depan), Intercepting (memotong jalur operan lawan).',
          'Bola Voli termasuk permainan net (dibatasi net tanpa kontak fisik langsung, bersama bulu tangkis & tenis meja). Standar tinggi net FIVB: Putra 2,43 m dan Putri 2,24 m.',
          'Teknik Dasar Voli: Passing Bawah (perkenaan bola pada lengan bawah di atas pergelangan tangan, kedua lutut ditekuk), Passing Atas (jari-jari terbuka membentuk mangkuk di depan dahi untuk mengumpan), Servis Atas (pukulan pembuka dari belakang garis akhir dengan telapak tangan terbuka di atas kepala), Tosser / Setter (pengumpan utama pengatur serangan).',
        ],
        formulasOrRules: [
          'Angka wajib diingat: Basket = 5 pemain inti, garis 3 poin 6,75 m; Voli = net putra 2,43 m, net putri 2,24 m.',
        ],
        keyExamples: [
          'Dihadang pemain lawan bertubuh jangkung -> oper bola menggunakan Bounce Pass (pantul bawah).',
        ],
        thinkingPattern:
          'Bedakan teknik berdasarkan kondisi: menerima smash keras di bawah = Passing Bawah; mengumpan melambung di atas kepala = Passing Atas; operan cepat datar = Chest Pass; melewati lawan tinggi = Bounce Pass.',
        speechText:
          'Bab satu PJOK membahas Bola Basket dan Bola Voli. Bola basket termasuk permainan invasi dengan lima pemain inti per regu dan garis tiga poin enam koma tujuh lima meter. Gunakan chest pass untuk operan cepat setinggi dada dan bounce pass untuk melewati lawan tinggi. Pada bola voli, tinggi net putra dua koma empat tiga meter dan putri dua koma dua empat meter, dengan tosser sebagai pengatur serangan dan pengumpan utama.',
      },
      {
        id: 'pjok-2',
        chapterTitle: 'Bab 2: Atletik (Lompat Jauh) & Bela Diri Pencak Silat',
        summaryPoints: [
          'Atletik dijuluki "Mother of Sports" (induk olahraga) meliputi jalan, lari, lompat, dan lempar. Induk organisasi atletik Indonesia: PASI (Persatuan Atletik Seluruh Indonesia).',
          'Empat tahapan Lompat Jauh: (1) Awalan (lari cepat terkontrol), (2) Tolakan / Take-off (menumpu dengan 1 kaki terkuat tanpa melewati batas papan tolakan), (3) Melayang di udara (Gaya Jongkok/Tuck = menekuk kedua lutut ke dada; Gaya Menggantung/Hang = tubuh melenting ke belakang lengan ke atas), dan (4) Mendarat (kedua kaki mengeper dan jatuhkan badan ke depan!).',
          'Pencak Silat adalah seni bela diri tradisional Melayu Nusantara; induk nasional IPSI, induk internasional PERSILAT. Empat aspek pembinaan pencak silat: mental spiritual, seni budaya, bela diri, dan olahraga.',
        ],
        formulasOrRules: [
          'Aturan ukur Lompat Jauh: jarak dihitung dari tepi papan tolakan bagian depan ke bekas jatuhan anggota tubuh PALING DEKAT dengan papan tolakan (karena itu badan wajib dijatuhkan ke depan saat mendarat!).',
          'Teknik Pencak Silat: Kuda-kuda tengah (kedua kaki dibuka lebar sejajar, lutut ditekuk, berat seimbang di tengah); Pola Langkah (perubahan injakan kaki: lurus, zig-zag, U, S, segitiga); Pukulan Bandul/Sengkol (ayunan dari bawah ke atas ke ulu hati/dagu); Tangkisan (menahan serangan dengan kontak langsung; tangkisan atas melindungi kepala); Tendangan Sabit (lintasan melengkung memakai punggung kaki); Tendangan T (tubuh menyamping membentuk huruf T dengan telapak/tumit).',
        ],
        keyExamples: [
          'Mengapa pelompat menjatuhkan badan ke depan saat mendarat di bak pasir? Agar tangan atau pantat tidak menyentuh pasir di belakang bekas kaki sehingga hasil lompatan tidak berkurang.',
        ],
        thinkingPattern:
          'Bedakan jenis serangan pencak silat dari arah dan perkenaannya: pukulan dari bawah = Bandul; tendangan melengkung punggung kaki = Sabit; badan menyamping seperti huruf T = Tendangan T; kontak langsung menahan serangan = Tangkisan.',
        speechText:
          'Bab dua membahas Lompat Jauh dan Pencak Silat. Induk organisasi atletik Indonesia adalah PASI. Tahapan lompat jauh yaitu awalan, tolakan satu kaki terkuat, melayang dengan gaya jongkok atau menggantung, dan mendarat condong ke depan karena jarak diukur dari bekas terdekat papan tolakan. Pada pencak silat, induk nasionalnya IPSI dan internasional PERSILAT. Pukulan bandul mengayun dari bawah ke atas, tangkisan menahan serangan dengan kontak langsung, dan tendangan sabit berlintasan melengkung memakai punggung kaki.',
      },
    ],
  },

  pkn: {
    subjectId: 'pkn',
    curriculumTag: 'Kurikulum Merdeka · Pendidikan Pancasila Kelas VIII Semester Ganjil',
    overview:
      'Menguasai Kedudukan & Fungsi Pancasila, Sejarah Perancangan & Sifat UUD NRI Tahun 1945, serta Tata Urutan Peraturan Perundang-Undangan Nasional (UU No. 12 Tahun 2011) dan Lembaga Pengujinya (MK & MA).',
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
          'Pancasila sebagai Dasar Negara: tercantum secara resmi dan sah di dalam Pembukaan UUD NRI Tahun 1945 alinea ke-4. Pancasila berkedudukan sebagai sumber dari segala sumber hukum negara sehingga tidak satu pun peraturan boleh bertentangan dengannya.',
          'Pancasila sebagai Pandangan Hidup Bangsa (Way of Life): menjadi pedoman sikap, perilaku, dan petunjuk arah dalam kehidupan sehari-hari di keluarga, sekolah, dan masyarakat (toleransi, piket kelas bersama, anti-perundungan, musyawarah).',
          'Pancasila sebagai Ideologi Terbuka: nilai-nilai dasarnya bersifat tetap dan tidak berubah, namun penjabarannya dinamis dan adaptif mengikuti perkembangan zaman serta kemajuan iptek tanpa meninggalkan jati diri bangsa.',
        ],
        formulasOrRules: [
          'Hubungan Pancasila dengan UUD NRI Tahun 1945: Pancasila adalah sumber nilai dan cita hukum tertinggi (filosofische grondslag), sedangkan UUD NRI Tahun 1945 adalah penjabaran konstitusional tertulisnya.',
        ],
        keyExamples: [
          'Rapat OSIS memberi kesempatan semua anggota berpendapat lalu mengambil mufakat -> pengamalan sila ke-4 dalam pandangan hidup.',
        ],
        thinkingPattern:
          'Bedakan fungsi Pancasila dalam soal cerita: menyangkut hukum/peraturan negara = Dasar Negara; menyangkut sikap harian warga/siswa = Pandangan Hidup; menyangkut keterbukaan zaman = Ideologi Terbuka.',
        speechText:
          'Bab satu Pendidikan Pancasila membahas Kedudukan dan Fungsi Pancasila. Sebagai dasar negara, Pancasila tercantum dalam Pembukaan UUD 1945 alinea keempat dan menjadi sumber dari segala sumber hukum. Sebagai pandangan hidup, Pancasila menuntun sikap sehari-hari seperti toleransi dan musyawarah. Sebagai ideologi terbuka, nilai dasarnya tetap namun penjabarannya mampu menyesuaikan perkembangan zaman.',
      },
      {
        id: 'pkn-2',
        chapterTitle: 'Bab 2: Konstitusi & UUD NRI Tahun 1945',
        summaryPoints: [
          'Konstitusi adalah hukum dasar (tertulis maupun tidak tertulis) yang menjadi pedoman pokok penyelenggaraan negara, pembatas kekuasaan pemerintah agar tidak sewenang-wenang, sekaligus penjamin hak asasi warga negara.',
          'Perancangan UUD 1945: dibahas pada Sidang II BPUPKI (10–17 Juli 1945, ketua BPUPKI Dr. K.R.T. Radjiman Wedyodiningrat) oleh Panitia Kecil Perancang UUD yang diketuai Prof. Dr. Mr. Soepomo.',
          'Pengesahan UUD 1945: resmi disahkan oleh PPKI pada tanggal 18 Agustus 1945, sekaligus memilih Ir. Soekarno sebagai Presiden dan Drs. Moh. Hatta sebagai Wakil Presiden RI pertama secara aklamasi.',
          'Sifat UUD 1945: singkat dan supel (luwes, hanya memuat aturan-aturan pokok yang dapat disesuaikan dengan perkembangan zaman melalui mekanisme amandemen oleh MPR).',
        ],
        formulasOrRules: [
          'Pasal penting UUD 1945: Pasal 1 ayat (3) = Indonesia negara hukum; Pasal 31 = hak warga negara mendapat pendidikan & kewajiban pemerintah membiayai pendidikan dasar; Pasal 34 = fakir miskin dan anak terlantar dipelihara oleh negara.',
        ],
        keyExamples: [
          'Siswa kurang mampu berhak menerima program beasiswa/BOS sekolah -> wujud jaminan konstitusi Pasal 31 UUD NRI Tahun 1945.',
        ],
        thinkingPattern:
          'Hafalkan pembeda BPUPKI vs PPKI: BPUPKI merancang (Sidang II, panitia kecil diketuai Soepomo); PPKI mengesahkan UUD pada 18 Agustus 1945 dan memilih Presiden-Wakil Presiden.',
        speechText:
          'Bab dua membahas Konstitusi dan UUD 1945. Naskah rancangan UUD disusun pada Sidang Kedua BPUPKI oleh panitia kecil yang diketuai Profesor Soepomo, kemudian disahkan oleh PPKI pada delapan belas Agustus seribu sembilan ratus empat puluh lima sekaligus memilih Soekarno dan Hatta. UUD 1945 bersifat singkat dan supel serta merupakan hukum dasar tertulis tertinggi. Pasal tiga puluh satu menjamin hak pendidikan warga negara.',
      },
      {
        id: 'pkn-3',
        chapterTitle: 'Bab 3: Tata Urutan Peraturan Perundang-Undangan (UU No. 12/2011)',
        summaryPoints: [
          'Asas "Lex superior derogat legi inferiori": peraturan yang kedudukannya lebih rendah tidak boleh bertentangan dengan peraturan yang lebih tinggi.',
          'Tata Urutan (Hierarki) menurut Pasal 7 Ayat (1) UU Nomor 12 Tahun 2011 dari tertinggi ke terendah: (1) UUD NRI Tahun 1945, (2) Ketetapan MPR, (3) Undang-Undang (UU) / Peraturan Pemerintah Pengganti Undang-Undang (Perppu), (4) Peraturan Pemerintah (PP), (5) Peraturan Presiden (Perpres), (6) Peraturan Daerah (Perda) Provinsi, dan (7) Peraturan Daerah (Perda) Kabupaten/Kota.',
          'Jenis peraturan khusus: Perppu ditetapkan Presiden dalam keadaan kegentingan yang memaksa (derajatnya setara UU dan wajib diajukan ke DPR). PP dibuat Presiden untuk menjalankan UU sebagaimana mestinya. Perda Kabupaten Sidoarjo dibentuk oleh DPRD Kabupaten Sidoarjo bersama Bupati.',
        ],
        formulasOrRules: [
          'Lembaga Penguji Peraturan (Judicial Review): Mahkamah Konstitusi (MK) berwenang menguji Undang-Undang (UU) terhadap UUD 1945; Mahkamah Agung (MA) berwenang menguji peraturan di bawah UU (PP, Perpres, Perda) terhadap UU.',
          'Asas pembentukan peraturan yang baik: Kejelasan Rumusan (bahasa jelas, mudah dimengerti, tidak multitafsir), Keterbukaan (transparan diketahui masyarakat), dan tahapan Sosialisasi agar warga mengetahui dan menaati aturan.',
        ],
        keyExamples: [
          'Perda tidak boleh bertentangan dengan UU di atasnya -> asas lex superior derogat legi inferiori.',
          'Menguji apakah sebuah Peraturan Presiden bertentangan dengan UU -> kewenangan Mahkamah Agung (MA).',
        ],
        thinkingPattern:
          'Hafalkan 7 tingkat hierarki UU No. 12/2011 secara berurutan, dan bedakan pengadilannya: UU vs UUD = Mahkamah Konstitusi (MK); Di bawah UU (PP/Perpres/Perda) vs UU = Mahkamah Agung (MA).',
        speechText:
          'Bab tiga membahas Tata Urutan Peraturan Perundang-undangan berdasarkan Undang-Undang Nomor dua belas Tahun dua ribu sebelas. Urutannya dari tertinggi adalah UUD 1945, Ketetapan MPR, Undang-Undang atau Perppu, Peraturan Pemerintah, Peraturan Presiden, Perda Provinsi, lalu Perda Kabupaten atau Kota. Peraturan lebih rendah tidak boleh bertentangan dengan yang lebih tinggi. Mahkamah Konstitusi menguji Undang-Undang terhadap UUD, sedangkan Mahkamah Agung menguji peraturan di bawah Undang-Undang.',
      },
    ],
  },
};
