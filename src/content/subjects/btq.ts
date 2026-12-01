import type { QuestionItem } from '../questions';

export const BTQ_QUESTIONS: QuestionItem[] = [
  {
    number: 1,
    question:
      'Dalam ilmu tajwid menurut Imam Ibnu al-Jazari, tempat keluarnya huruf hijaiyah berjumlah 17 makhraj yang dikelompokkan menjadi 5 area utama. Area makhraj yang menjadi tempat keluarnya tiga huruf mad (ا و ي) adalah ....',
    options: {
      A: 'Al-Halq (tenggorokan)',
      B: 'Al-Jauf (rongga mulut dan tenggorokan)',
      C: 'Asy-Syafatain (kedua bibir)',
      D: 'Al-Khaisyum (pangkal hidung)',
    },
    correctKey: 'B',
    explanation:
      'Al-Jauf merupakan rongga mulut dan tenggorokan yang menjadi makhraj bagi tiga huruf mad, yakni Alif, Wawu mad, dan Ya mad.',
  },
  {
    number: 2,
    question:
      'Ketika melafalkan huruf Lam (ل), Nun (ن), dan Ra (ر), ujung lidah menempel pada langit-langit atas bagian depan atau gusi atas. Kelompok ketiga huruf tersebut dalam makharijul huruf disebut ....',
    options: {
      A: 'Huruf Nath\'iyah',
      B: 'Huruf Litsawiyah',
      C: 'Huruf Dzalqiyah',
      D: 'Huruf Syafawiyah',
    },
    correctKey: 'C',
    explanation:
      'Huruf Dzalqiyah (ل ن ر) dilafalkan dari ujung lidah yang menempel pada gusi atau langit-langit atas bagian depan.',
  },
  {
    number: 3,
    question:
      'Ahmad berlatih melafalkan huruf Tha (ط), Dal (د), dan Ta (ت) dengan menempelkan ujung lidah pada pangkal gigi seri atas bagian dalam. Kelompok huruf yang dilafalkan Ahmad tersebut adalah ....',
    options: {
      A: 'Huruf Dzalqiyah',
      B: 'Huruf Asaliyah',
      C: 'Huruf Halqiyah',
      D: 'Huruf Nath\'iyah',
    },
    correctKey: 'D',
    explanation:
      'Huruf Nath\'iyah (ط د ت) keluar dari ujung lidah yang menempel pada pangkal gigi seri atas bagian dalam.',
  },
  {
    number: 4,
    question:
      'Saat membaca Surah al-Fatihah dan surah pendek, Fatimah memperhatikan cara pengucapan huruf Zha (ظ), Dzal (ذ), dan Tsa (ث) dengan ujung lidah menyentuh ujung gigi seri atas. Ketiga huruf ini tergolong ....',
    options: {
      A: 'Huruf Litsawiyah',
      B: 'Huruf Nath\'iyah',
      C: 'Huruf Dzalqiyah',
      D: 'Huruf Syafawiyah',
    },
    correctKey: 'A',
    explanation:
      'Huruf Litsawiyah (ظ ذ ث) keluar dari ujung lidah yang menyentuh ujung gigi seri atas.',
  },
  {
    number: 5,
    question:
      'Perhatikan tabel perbandingan dua kelompok makhraj lidah berikut:\n\n| Kelompok Makhraj | Huruf Anggota | Posisi Ujung Lidah |\n| --- | --- | --- |\n| Nath\'iyah | ط د ت | Menempel pada .... |\n| Litsawiyah | ظ ذ ث | Menyentuh .... |\n\nPasangan posisi ujung lidah yang tepat untuk melengkapi tabel secara berurutan adalah ....',
    options: {
      A: 'Gigi geraham dan langit-langit belakang',
      B: 'Pangkal gigi seri atas dan ujung gigi seri atas',
      C: 'Pangkal lidah dan rongga hidung',
      D: 'Bibir bawah dan langit-langit tengah',
    },
    correctKey: 'B',
    explanation:
      'Huruf Nath\'iyah (ط د ت) diucapkan dengan menempelkan ujung lidah pada pangkal gigi seri atas, sedangkan huruf Litsawiyah (ظ ذ ث) pada ujung gigi seri atas.',
  },
  {
    number: 6,
    question:
      'Bacaan mad yang dibaca panjang 2 harakat (1 alif) karena terdapat alif setelah fathah, wawu sukun setelah dhammah, atau ya sukun setelah kasrah tanpa bertemu hamzah, sukun, atau tasydid disebut ....',
    options: {
      A: 'Mad Wajib Muttasil',
      B: 'Mad Lazim Mutsaqqal Kilmi',
      C: 'Mad Asli atau Mad Thabi\'i',
      D: 'Mad \'Aridh Lissukun',
    },
    correctKey: 'C',
    explanation:
      'Mad Asli atau Mad Thabi\'i dibaca panjang 2 harakat (1 alif) dan menjadi dasar terbentuknya seluruh bacaan mad cabang.',
  },
  {
    number: 7,
    question:
      'Dalam skema pembagian ilmu tajwid pada modul BTQ kelas VIII, cabang mad yang panjang bacaannya melebihi 2 harakat karena sebab tertentu (Mad Far\'i) dibagi menjadi ....',
    options: {
      A: 'Lima macam hukum mad',
      B: 'Tujuh macam hukum mad',
      C: 'Sepuluh macam hukum mad',
      D: 'Tiga belas macam hukum mad',
    },
    correctKey: 'D',
    explanation:
      'Sesuai skema tajwid pada modul ajar BTQ kelas VIII, hukum bacaan Mad Far\'i terdiri atas 13 macam.',
  },
  {
    number: 8,
    question:
      'Pada lafaz "وَلَا الضَّالِّيْنَ" dalam Surah al-Fatihah ayat ke-7, terdapat huruf mad yang bertemu dengan huruf bertasydid dalam satu kata sehingga wajib dibaca 6 harakat. Hukum bacaan tersebut adalah ....',
    options: {
      A: 'Mad Lazim Mutsaqqal Kilmi',
      B: 'Mad Lazim Mukhaffaf Kilmi',
      C: 'Mad Lazim Mutsaqqal Harfi',
      D: 'Mad Jaiz Munfasil',
    },
    correctKey: 'A',
    explanation:
      'Pada lafaz "وَلَا الضَّالِّيْنَ", huruf mad alif bertemu huruf Lam bertasydid dalam satu kata sehingga hukumnya Mad Lazim Mutsaqqal Kilmi (6 harakat).',
  },
  {
    number: 9,
    question:
      'Di dalam seluruh mushaf Al-Qur\'an, hanya terdapat satu contoh lafaz Mad Lazim Mukhaffaf Kilmi (mad bertemu sukun asli tanpa tasydid dalam satu kata) yang termuat dalam Surah Yunus ayat 51 dan 91, yaitu lafaz ....',
    options: {
      A: 'الصَّاخَّةُ',
      B: 'اٰلْـٰٔنَ',
      C: 'الٓمٓ',
      D: 'الرَّحِيْمُ',
    },
    correctKey: 'B',
    explanation:
      'Lafaz "اٰلْـٰٔنَ" (Q.S. Yunus: 51 & 91) merupakan satu-satunya contoh Mad Lazim Mukhaffaf Kilmi di dalam Al-Qur\'an dan dibaca 6 harakat.',
  },
  {
    number: 10,
    question:
      'Huruf-huruf pembuka surah (fawatihus suwar) yang ejaannya terdiri atas tiga huruf hijaiyah dengan huruf mad di tengah dan diidghamkan ke huruf sesudahnya, seperti huruf Lam pada "الٓمٓ", termasuk hukum ....',
    options: {
      A: 'Mad Lazim Mukhaffaf Harfi (6 harakat tanpa idgham)',
      B: 'Mad Lazim Mukhaffaf Kilmi (6 harakat dalam kata)',
      C: 'Mad Lazim Mutsaqqal Harfi (6 harakat dengan idgham)',
      D: 'Mad Shilah Qashirah (2 harakat pada ha dhamir)',
    },
    correctKey: 'C',
    explanation:
      'Huruf Lam pada "الٓمٓ" dibaca "Laam-miim" (diidghamkan ke Mim), sehingga menjadi Mad Lazim Mutsaqqal Harfi dengan panjang 6 harakat.',
  },
  {
    number: 11,
    question:
      'Pada huruf-huruf pembuka surah (fawatihus suwar) yang terhimpun dalam ungkapan "حَيٌّ طَهُرَ" (seperti huruf Ha pada "حٰمٓ", Ya pada "يٰسٓ", serta Tha dan Ha pada "طٰهٰ"), panjang bacaannya adalah ....',
    options: {
      A: 'Enam harakat dengan suara diberatkan',
      B: 'Lima harakat karena bertemu hamzah',
      C: 'Empat harakat ketika dibaca waqaf',
      D: 'Dua harakat sebagaimana Mad Thabi\'i',
    },
    correctKey: 'D',
    explanation:
      'Kelima huruf pembuka surah dalam ungkapan "حَيٌّ طَهُرَ" (ح ي ط هـ ر) dieja dua huruf (misalnya "Haa", "Yaa", "Thaa", "Haa", "Raa") sehingga dibaca sepanjang 2 harakat (Mad Thabi\'i Harfi), berbeda dengan huruf Mim pada "حٰمٓ" atau Sin pada "يٰسٓ" yang dibaca 6 harakat.',
  },
  {
    number: 12,
    question:
      'Perhatikan tabel perbandingan dua hukum mad berikut:\n\n| Jenis Mad | Contoh Lafaz | Letak Huruf Mad dan Hamzah |\n| --- | --- | --- |\n| Mad Wajib Muttasil | جَاۤءَ | .... |\n| Mad Jaiz Munfasil | يٰٓاَيُّهَا | .... |\n\nPerbedaan mendasar kedua hukum mad pada tabel tersebut terletak pada ....',
    options: {
      A: 'Mad Wajib Muttasil dalam satu kata, sedangkan Mad Jaiz Munfasil dalam dua kata terpisah',
      B: 'Mad Wajib Muttasil di awal surah, sedangkan Mad Jaiz Munfasil di akhir ayat',
      C: 'Mad Wajib Muttasil bertemu tasydid, sedangkan Mad Jaiz Munfasil bertemu sukun',
      D: 'Mad Wajib Muttasil dibaca washal, sedangkan Mad Jaiz Munfasil hanya saat waqaf',
    },
    correctKey: 'A',
    explanation:
      'Muttasil berarti bersambung (mad dan hamzah berada dalam satu kata, 4–5 harakat), sedangkan Munfasil berarti terpisah (mad dan hamzah berada di dua kata berbeda, 2/4/5 harakat).',
  },
  {
    number: 13,
    question:
      'Keterampilan menulis huruf, kata, dan kalimat bahasa Arab dengan benar sesuai kaidah khat dan rasm agar terhindar dari kesalahan bacaan maupun perubahan makna disebut ....',
    options: {
      A: 'Ilmu Tajwid',
      B: 'Ilmu Imla\'',
      C: 'Ilmu Nahwu',
      D: 'Ilmu Sharaf',
    },
    correctKey: 'B',
    explanation:
      'Ilmu Imla\' adalah ilmu yang mempelajari kaidah penulisan huruf dan kata bahasa Arab secara benar.',
  },
  {
    number: 14,
    question:
      'Pada awal pembelajaran menulis Arab, guru menuliskan ayat pendek di papan tulis lalu siswa menyalinnya ke buku tulis sambil melihat langsung tulisan di papan. Metode imla\' tersebut dinamakan ....',
    options: {
      A: 'Imla\' Mandzur (melihat lalu ditutup)',
      B: 'Imla\' Istima\'i (mendengar dikte lisan)',
      C: 'Imla\' Manqul (menyalin langsung tulisan yang ada)',
      D: 'Imla\' Ikhtibari (ujian evaluasi akhir)',
    },
    correctKey: 'C',
    explanation:
      'Imla\' Manqul adalah metode menulis Arab dengan cara menyalin langsung teks atau tulisan yang dilihat.',
  },
  {
    number: 15,
    question:
      'Guru memperlihatkan sebuah kalimat Arab di kartu, siswa diminta mengamati susunan huruf dan harakatnya, lalu kartu ditutup dan siswa menuliskannya kembali dari ingatan. Metode tersebut adalah ....',
    options: {
      A: 'Imla\' Manqul',
      B: 'Imla\' Istima\'i',
      C: 'Imla\' Ikhtibari',
      D: 'Imla\' Mandzur',
    },
    correctKey: 'D',
    explanation:
      'Imla\' Mandzur dilakukan dengan melihat tulisan terlebih dahulu, lalu tulisan ditutup dan siswa menuliskannya kembali dari ingatan.',
  },
  {
    number: 16,
    question:
      'Perhatikan tabel empat metode pembelajaran Imla\' berikut:\n\n| Metode Imla\' | Pelaksanaan Guru | Aktivitas Siswa |\n| --- | --- | --- |\n| Manqul | Menulis di papan | Menyalin langsung sambil melihat |\n| Mandzur | Memperlihatkan lalu menutup teks | Menulis setelah teks ditutup |\n| .... | Membacakan ayat secara lisan tanpa teks | Menulis berdasarkan apa yang didengar |\n| Ikhtibari | Mengadakan evaluasi akhir | Menulis tanpa contoh untuk penilaian |\n\nNama metode yang tepat untuk mengisi baris kosong pada tabel adalah ....',
    options: {
      A: 'Imla\' Istima\'i',
      B: 'Imla\' Kitabi',
      C: 'Imla\' Ibtida\'i',
      D: 'Imla\' Rasm',
    },
    correctKey: 'A',
    explanation:
      'Imla\' Istima\'i berasal dari kata istima\' (mendengarkan), yaitu siswa menulis huruf/kata Arab berdasarkan dikte lisan yang dibacakan guru.',
  },
  {
    number: 17,
    question:
      'Dalam kaidah penulisan huruf hijaiyah bersambung, terdapat enam huruf yang hanya dapat disambung dengan huruf sebelumnya (kanan) dan tidak dapat disambung dengan huruf sesudahnya (kiri), yaitu ....',
    options: {
      A: 'ب ت ث ن ي س',
      B: 'ا د ذ ر ز و',
      C: 'ج ح خ ع غ ف',
      D: 'ص ض ط ظ ك ل',
    },
    correctKey: 'B',
    explanation:
      'Enam huruf hijaiyah yang tidak bisa disambung dengan huruf sesudahnya (ke kiri) adalah ا د ذ ر ز و.',
  },
  {
    number: 18,
    question:
      'Perbedaan pelafalan antara Ta Marbuthah (ة) dengan Ta Maftuhah (ت) ketika dibaca berhenti (waqaf) secara berurutan adalah ....',
    options: {
      A: 'Berbunyi sin (س) dan tetap shad (ص)',
      B: 'Berbunyi mim (م) dan tetap nun (ن)',
      C: 'Berbunyi ha (هـ) sukun dan tetap berbunyi ta (ت)',
      D: 'Berbunyi wawu (و) dan tetap berbunyi ya (ي)',
    },
    correctKey: 'C',
    explanation:
      'Saat waqaf, Ta Marbuthah (ة) dibaca berbunyi "ha" sukun (contoh: رَحْمَةٌ → rahmah), sedangkan Ta Maftuhah (ت) tetap dibaca "ta".',
  },
  {
    number: 19,
    question:
      'Standar penulisan mushaf Al-Qur\'an yang digunakan umat Islam di seluruh dunia dibukukan pada masa pemerintahan Khalifah Utsman bin Affan r.a. dengan ketua panitia Zaid bin Tsabit r.a., yang dikenal dengan nama ....',
    options: {
      A: 'Rasm Imla\'i',
      B: 'Rasm Kufi',
      C: 'Rasm Naskhi',
      D: 'Rasm Utsmani',
    },
    correctKey: 'D',
    explanation:
      'Standar penulisan mushaf Al-Qur\'an hasil kodifikasi masa Khalifah Utsman bin Affan r.a. disebut Rasm Utsmani.',
  },
  {
    number: 20,
    question:
      'Dalam penulisan Alif Lam (ال), tanda sukun ditulis jelas di atas huruf Lam pada Alif Lam Qamariyah seperti "الْقَمَرُ", sedangkan pada Alif Lam Syamsiyah seperti "الشَّمْسُ" ditandai dengan ....',
    options: {
      A: 'Tasydid pada huruf sesudah huruf Lam',
      B: 'Sukun ganda di atas huruf Alif',
      C: 'Tanwin kasrah di akhir kata benda',
      D: 'Hamzah washal di bagian tengah kata',
    },
    correctKey: 'A',
    explanation:
      'Ciri penulisan Alif Lam Syamsiyah adalah terdapat tanda tasydid (syaddah) pada huruf setelah Lam dan huruf Lam tidak berharakat sukun.',
  },
  {
    number: 21,
    question:
      'Kelompok huruf hijaiyah yang keluar dari ujung lidah yang paling runcing dan sejajar dengan dinding dalam gigi seri bawah disebut ....',
    options: {
      A: 'Huruf Syafawiyah',
      B: 'Huruf Asaliyah',
      C: 'Huruf Dzalqiyah',
      D: 'Huruf Nath\'iyah',
    },
    correctKey: 'B',
    explanation:
      'Huruf Asaliyah keluar dari ujung lidah paling runcing (asalatul lisan) yang sejajar dengan gigi seri bawah.',
  },
  {
    number: 22,
    question:
      'Anggota huruf Asaliyah terdiri atas tiga huruf yaitu Shad (ص), Sin (س), dan Zay (ز). Ketiga huruf tersebut juga dijuluki Huruf Shafir karena saat dilafalkan menghasilkan ....',
    options: {
      A: 'Suara dengung lembut di pangkal hidung (ghunnah)',
      B: 'Suara pantulan membalik ketika bertanda sukun (qalqalah)',
      C: 'Suara desis atau siulan yang keluar di antara gigi seri',
      D: 'Suara getaran berulang pada ujung lidah seperti huruf Ra (takrir)',
    },
    correctKey: 'C',
    explanation:
      'Huruf ص س ز disebut Huruf Shafir karena sifat bunyinya berdesis atau menyerupai siulan yang mengalir tajam.',
  },
  {
    number: 23,
    question:
      'Huruf-huruf yang tempat keluarnya berasal dari pertemuan kedua bibir atau perut bibir bawah dengan ujung gigi seri atas dikelompokkan ke dalam ....',
    options: {
      A: 'Huruf Asaliyah (ujung lidah & gusi)',
      B: 'Huruf Litsawiyah (ujung lidah & gigi)',
      C: 'Huruf Halqiyah (tenggorokan dalam)',
      D: 'Huruf Syafawiyah (Asy-Syafatain)',
    },
    correctKey: 'D',
    explanation:
      'Syafawiyah atau Asy-Syafatain adalah kelompok makhraj pada kedua bibir (ف ب م و).',
  },
  {
    number: 24,
    question:
      'Keempat huruf Syafawiyah terdiri atas Fa (ف), Ba (ب), Mim (م), dan Wawu (و). Huruf Syafawiyah yang keluar dari perut bibir bawah yang menempel pada ujung gigi seri atas adalah ....',
    options: {
      A: 'Huruf Fa (ف)',
      B: 'Huruf Ba (ب)',
      C: 'Huruf Mim (م)',
      D: 'Huruf Wawu (و)',
    },
    correctKey: 'A',
    explanation:
      'Huruf Fa (ف) diucapkan dengan menempelkan perut bibir bawah pada ujung gigi seri atas.',
  },
  {
    number: 25,
    question:
      'Perbedaan cara pelafalan huruf Wawu berharakat atau huruf lin (wawu ghairu maddiyah) pada kelompok Syafawiyah dibandingkan dengan huruf Ba (ب) dan Mim (م) adalah ....',
    options: {
      A: 'Kedua bibir dirapatkan sangat kuat sebelum membuka',
      B: 'Kedua bibir dimonyongkan atau membulat tanpa merapat penuh',
      C: 'Ujung lidah ditempelkan ke gusi seri bagian atas',
      D: 'Pangkal lidah diangkat menekan langit-langit lunak',
    },
    correctKey: 'B',
    explanation:
      'Huruf Ba dan Mim diucapkan dengan merapatkan kedua bibir, sedangkan huruf Wawu bukan mad (berharakat atau lin) diucapkan dengan memonyongkan kedua bibir tanpa menutup rapat.',
  },
  {
    number: 26,
    question:
      'Dalam kaidah penulisan Khat Naskhi pada buku bergaris, kelompok huruf hijaiyah berikut ini yang seluruh anggotanya ditulis dengan sebagian badan turun memotong ke bawah garis adalah ....',
    options: {
      A: 'ا ب ت ث د ذ',
      B: 'ط ظ ف ك هـ ا',
      C: 'ج ح خ ر ز س',
      D: 'ب ت ث ط ظ ك',
    },
    correctKey: 'C',
    explanation:
      'Dalam kaidah penulisan Khat Naskhi, huruf ج ح خ ر ز س memiliki bagian lengkung atau ekor huruf yang ditulis turun melewati garis dasar buku.',
  },
  {
    number: 27,
    question:
      'Metode imla\' yang dilaksanakan guru pada akhir semester untuk menguji dan mengevaluasi penguasaan kaidah penulisan Arab siswa setelah berlatih disebut ....',
    options: {
      A: 'Imla\' Manqul',
      B: 'Imla\' Mandzur',
      C: 'Imla\' Istima\'i',
      D: 'Imla\' Ikhtibari',
    },
    correctKey: 'D',
    explanation:
      'Imla\' Ikhtibari (dari kata ikhtibar/ujian) bertujuan mengevaluasi kemampuan menulis Arab siswa secara mandiri tanpa melihat contoh.',
  },
  {
    number: 28,
    question:
      'Lafaz pembuka surah "قٓ" dan "نٓ" termasuk ke dalam hukum Mad Lazim Mukhaffaf Harfi yang ejaannya terdiri atas tiga huruf tanpa idgham, sehingga dibaca panjang ....',
    options: {
      A: 'Enam harakat tanpa suara idgham',
      B: 'Dua harakat seperti mad badal',
      C: 'Empat harakat apabila dibaca sambung',
      D: 'Satu harakat tanpa pemanjangan suara',
    },
    correctKey: 'A',
    explanation:
      'Huruf قٓ ("Qaaf") dan نٓ ("Nuun") dieja tiga huruf dengan huruf mad di tengah tanpa diidghamkan sehingga dibaca 6 harakat (Mad Lazim Mukhaffaf Harfi).',
  },
  {
    number: 29,
    question:
      'Dalam pembagian huruf Asaliyah (ص س ز), huruf Shad (ص) memiliki ciri khusus yang membedakannya dari huruf Sin (س), yaitu ....',
    options: {
      A: 'Bersifat tipis (tarqiq) dan keluar dari dua bibir',
      B: 'Bersifat tebal (isti\'la) dengan lidah melengkung ke langit-langit',
      C: 'Keluar dari pangkal tenggorokan bagian paling bawah',
      D: 'Tidak mengeluarkan suara desis sedikit pun saat sukun',
    },
    correctKey: 'B',
    explanation:
      'Baik ص maupun س sama-sama berdesis (shafir), tetapi Shad (ص) bersifat isti\'la (pangkal lidah terangkat sehingga bunyi tebal) dan ithbaq (lidah melengkung), sedangkan Sin (س) bersifat tipis.',
  },
  {
    number: 30,
    question:
      'Pasangan nama kelompok makhraj dan tiga huruf anggotanya berikut ini yang seluruhnya tepat sesuai ilmu tajwid adalah ....',
    options: {
      A: 'Nath\'iyah: ظ ذ ث',
      B: 'Litsawiyah: ط د ت',
      C: 'Dzalqiyah: ل ن ر',
      D: 'Asaliyah: ف ب م',
    },
    correctKey: 'C',
    explanation:
      'Pasangan makhraj yang benar: Dzalqiyah (ل ن ر), Nath\'iyah (ط د ت), Litsawiyah (ظ ذ ث), dan Asaliyah (ص س ز).',
  },
];
