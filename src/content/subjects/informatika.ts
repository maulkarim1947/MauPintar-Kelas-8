import type { QuestionItem } from '../questions';

export const INFORMATIKA_QUESTIONS: QuestionItem[] = [
  {
    number: 1,
    question:
      'Panitia pentas seni SMP di Sidoarjo membagi tugas besar acara menjadi beberapa tim kecil, yaitu tim panggung, tim konsumsi, tim perlengkapan, dan tim dokumentasi agar pekerjaan lebih mudah dikelola. Penerapan pilar berpikir komputasional pada kegiatan tersebut adalah ....',
    options: {
      A: 'Abstraksi, yaitu menyaring detail yang tidak penting',
      B: 'Dekomposisi, yaitu memecah masalah besar menjadi bagian kecil',
      C: 'Pengenalan pola, yaitu mencari kesamaan antar kejadian',
      D: 'Algoritma, yaitu menyusun langkah kerja secara berurutan',
    },
    correctKey: 'B',
    explanation:
      'Dekomposisi adalah keterampilan memecah persoalan besar atau kompleks menjadi sub-masalah kecil yang lebih mudah diselesaikan.',
  },
  {
    number: 2,
    question:
      'Saat membuat peta rute perjalanan dari sekolah menuju Alun-Alun Sidoarjo, Rafa hanya menggambar jalan utama serta persimpangan penting tanpa menggambar warna cat rumah warga di pinggir jalan. Pilar berpikir komputasional yang diterapkan Rafa adalah ....',
    options: {
      A: 'Dekomposisi, yaitu membagi masalah menjadi bagian kecil',
      B: 'Algoritma, yaitu menyusun urutan instruksi yang sistematis',
      C: 'Abstraksi, yaitu menyaring informasi inti dan mengabaikan detail tidak relevan',
      D: 'Pengenalan pola, yaitu menemukan keteraturan dari data yang ada',
    },
    correctKey: 'C',
    explanation:
      'Abstraksi berfokus mengambil informasi yang relevan (jalan utama dan persimpangan) dan membuang detail yang tidak diperlukan (warna cat rumah).',
  },
  {
    number: 3,
    question:
      'Dalam kurikulum Informatika SMP, terdapat delapan elemen utama pembelajaran. Elemen yang membahas cara kerja perangkat keras, perangkat lunak, pengalamatan memori, serta unit pemroses pusat (CPU) adalah ....',
    options: {
      A: 'Dampak Sosial Informatika (DSI)',
      B: 'Analisis Data (AD)',
      C: 'Praktik Lintas Bidang (PLB)',
      D: 'Sistem Komputer (SK)',
    },
    correctKey: 'D',
    explanation:
      'Elemen Sistem Komputer (SK) mempelajari perangkat keras (hardware), perangkat lunak (software), pengalamatan memori, serta cara kerja CPU.',
  },
  {
    number: 4,
    question:
      'Sebuah mesin pengolah angka bekerja mengikuti aturan fungsi f(x) = 3x - 2, lalu hasilnya diteruskan ke mesin kedua g(y) = y + 5. Jika nilai masukan awal adalah x = 4, keluaran akhir dari mesin kedua adalah ....',
    options: {
      A: '15',
      B: '10',
      C: '12',
      D: '9',
    },
    correctKey: 'A',
    explanation:
      'Hitung fungsi pertama dahulu: f(4) = 3(4) - 2 = 12 - 2 = 10. Selanjutnya hasil y = 10 dimasukkan ke fungsi kedua: g(10) = 10 + 5 = 15.',
  },
  {
    number: 5,
    question:
      'Dalam konsep fungsi pada berpikir komputasional, hubungan antara masukan (input), proses, dan keluaran (output) memiliki aturan baku, yaitu ....',
    options: {
      A: 'Satu input dapat menghasilkan banyak output berbeda sekaligus',
      B: 'Setiap satu input dipetakan menghasilkan tepat satu output',
      C: 'Output dapat muncul begitu saja tanpa ada proses pengolahan',
      D: 'Input selalu diabaikan oleh mesin ketika menghasilkan output',
    },
    correctKey: 'B',
    explanation:
      'Secara matematis dan komputasional, fungsi memetakan setiap satu masukan (input) ke tepat satu keluaran (output).',
  },
  {
    number: 6,
    question:
      'Diketahui himpunan siswa anggota klub robotika A = {Budi, Citra, Dedi, Eka} dan klub pemrograman B = {Citra, Eka, Farhan, Gita}. Anggota himpunan hasil operasi irisan (A ∩ B) adalah ....',
    options: {
      A: '{Budi, Dedi}',
      B: '{Farhan, Gita}',
      C: '{Citra, Eka}',
      D: '{Budi, Citra, Dedi, Eka, Farhan, Gita}',
    },
    correctKey: 'C',
    explanation:
      'Irisan dua himpunan (A ∩ B) memuat anggota yang sama-sama berada di himpunan A dan himpunan B, yaitu Citra dan Eka.',
  },
  {
    number: 7,
    question:
      'Pada ilustrasi timbangan digital di buku Informatika kelas VIII, tersedia keping beban biner bernilai seperti pada tabel berikut (masing-masing maksimal satu keping):\n\n| Bobot Keping | 16 gram | 8 gram | 4 gram | 2 gram | 1 gram |\n| --- | --- | --- | --- | --- | --- |\n| Nilai Digit Biner | ? | ? | ? | ? | ? |\n\nJika benda yang ditimbang bermassa 21 gram, susunan bilangan biner 5 bit dari kiri ke kanan (16-8-4-2-1) adalah ....',
    options: {
      A: '11001₂',
      B: '10011₂',
      C: '10110₂',
      D: '10101₂',
    },
    correctKey: 'D',
    explanation:
      'Nilai 21 terbentuk dari penjumlahan 16 + 4 + 1 = (1×16) + (0×8) + (1×4) + (0×2) + (1×1), sehingga susunan binernya adalah 10101₂.',
  },
  {
    number: 8,
    question:
      'Bilangan desimal 25 jika dikonversi menjadi bilangan biner (basis 2) dengan cara membagi dua secara berulang dan membaca sisa pembagian dari bawah ke atas akan menghasilkan ....',
    options: {
      A: '11001₂',
      B: '10011₂',
      C: '11010₂',
      D: '10101₂',
    },
    correctKey: 'A',
    explanation:
      '25 ÷ 2 = 12 sisa 1; 12 ÷ 2 = 6 sisa 0; 6 ÷ 2 = 3 sisa 0; 3 ÷ 2 = 1 sisa 1; 1 ÷ 2 = 0 sisa 1. Dibaca dari bawah ke atas menjadi 11001₂.',
  },
  {
    number: 9,
    question:
      'Dalam ilustrasi pengiriman paket logam mulia menggunakan tas pada buku Informatika, setiap tas berisi maksimal 7 batang logam berukuran 1 gram, 8 gram, atau 64 gram. Sistem bilangan yang diwakili oleh ilustrasi tas tersebut adalah ....',
    options: {
      A: 'Sistem bilangan biner (basis 2)',
      B: 'Sistem bilangan oktal (basis 8)',
      C: 'Sistem bilangan desimal (basis 10)',
      D: 'Sistem bilangan heksadesimal (basis 16)',
    },
    correctKey: 'B',
    explanation:
      'Setiap posisi menampung digit 0 hingga 7 (maksimal 7 batang) dengan bobot kelipatan pangkat 8 (1, 8, 64), yang mewakili sistem bilangan oktal (basis 8).',
  },
  {
    number: 10,
    question:
      'Bilangan oktal 34₈ dalam basis 8 jika dikonversi menjadi bilangan desimal (basis 10) bernilai ....',
    options: {
      A: '34₁₀',
      B: '24₁₀',
      C: '28₁₀',
      D: '32₁₀',
    },
    correctKey: 'C',
    explanation:
      '34₈ = (3 × 8¹) + (4 × 8⁰) = (3 × 8) + (4 × 1) = 24 + 4 = 28₁₀.',
  },
  {
    number: 11,
    question:
      'Bilangan desimal 45₁₀ jika diubah menjadi bilangan oktal (basis 8) melalui pembagian berulang dengan 8 akan menghasilkan ....',
    options: {
      A: '45₈',
      B: '65₈',
      C: '53₈',
      D: '55₈',
    },
    correctKey: 'D',
    explanation:
      '45 ÷ 8 = 5 sisa 5; 5 ÷ 8 = 0 sisa 5. Sisa dibaca dari bawah ke atas menghasilkan 55₈.',
  },
  {
    number: 12,
    question:
      'Di dapur kantin sekolah, petugas menumpuk piring bersih secara vertikal satu di atas yang lain. Piring yang paling terakhir diletakkan di bagian paling atas akan menjadi piring pertama yang diambil pembeli. Prinsip struktur data tersebut adalah ....',
    options: {
      A: 'Stack (tumpukan) dengan prinsip LIFO',
      B: 'Queue (antrean) dengan prinsip FIFO',
      C: 'Array dengan pengaksesan indeks acak',
      D: 'Tree dengan struktur cabang akar dan daun',
    },
    correctKey: 'A',
    explanation:
      'Tumpukan piring menerapkan prinsip Stack: LIFO (Last In, First Out — elemen terakhir masuk adalah yang pertama keluar).',
  },
  {
    number: 13,
    question:
      'Dalam struktur data Stack (tumpukan), perintah untuk menambahkan data baru ke posisi paling atas tumpukan disebut Push, sedangkan perintah untuk mengambil data dari puncak tumpukan disebut ....',
    options: {
      A: 'Enqueue',
      B: 'Pop',
      C: 'Dequeue',
      D: 'Paste',
    },
    correctKey: 'B',
    explanation:
      'Operasi menambahkan data ke puncak Stack adalah Push, sedangkan mengambil data dari puncak Stack disebut Pop.',
  },
  {
    number: 14,
    question:
      'Antrean pembelian tiket masuk museum mengikuti prinsip FIFO (First In, First Out), yakni pengunjung yang datang lebih awal akan dilayani lebih dahulu. Pada struktur data Queue, proses masuknya data baru dari bagian belakang antrean disebut ....',
    options: {
      A: 'Dequeue',
      B: 'Push',
      C: 'Enqueue',
      D: 'Pop',
    },
    correctKey: 'C',
    explanation:
      'Pada Queue (antrean), memasukkan data dari belakang disebut Enqueue, sedangkan mengeluarkan data dari depan disebut Dequeue.',
  },
  {
    number: 15,
    question:
      'Perhatikan tabel jejak operasi pada sebuah tumpukan (Stack) yang mula-mula kosong:\n\n| Langkah | Operasi | Isi Stack (bawah → atas) |\n| --- | --- | --- |\n| 1 | Push(10) | [10] |\n| 2 | Push(20) | [10, 20] |\n| 3 | Pop() | [10] |\n| 4 | Push(30) | [10, 30] |\n| 5 | Push(40) | [10, 30, 40] |\n| 6 | Pop() | ? |\n\nData yang berada di posisi paling atas (puncak) tumpukan setelah langkah ke-6 selesai adalah ....',
    options: {
      A: '40',
      B: '20',
      C: '10',
      D: '30',
    },
    correctKey: 'D',
    explanation:
      'Pada langkah ke-5 isi stack adalah [10, 30, 40]. Saat langkah ke-6 Pop() dijalankan, elemen teratas (40) diambil sehingga tersisa [10, 30] dengan angka 30 di posisi puncak.',
  },
  {
    number: 16,
    question:
      'Saat menyusun laporan praktikum di aplikasi pengolah kata, Rina ingin menangkap sebagian area grafik tertentu di layar monitor tanpa merekam seluruh tampilan desktop. Alat bantu tangkap layar yang paling tepat digunakan Rina adalah ....',
    options: {
      A: 'Snipping Tool (Win + Shift + S)',
      B: 'Print Screen seluruh layar monitor',
      C: 'Pintasan Ctrl + X untuk memotong teks',
      D: 'Pintasan Ctrl + V untuk menempelkan gambar',
    },
    correctKey: 'A',
    explanation:
      'Snipping Tool memungkinkan pengguna memilih dan menangkap sebagian area tertentu pada layar komputer.',
  },
  {
    number: 17,
    question:
      'Dalam aplikasi perkantoran, kotak utama tempat mengetikkan data atau rumus pada perangkat lunak pengolah lembar kerja (spreadsheet) yang terbentuk dari pertemuan baris dan kolom disebut ....',
    options: {
      A: 'Slide presentasi',
      B: 'Sel (Cell)',
      C: 'Paragraf dokumen',
      D: 'Animasi transisi',
    },
    correctKey: 'B',
    explanation:
      'Pertemuan antara satu kolom (huruf) dan satu baris (angka) pada spreadsheet disebut sel (cell).',
  },
  {
    number: 18,
    question:
      'Untuk melakukan simulasi percobaan rangkaian listrik dan gelombang secara interaktif melalui komputer tanpa harus merakit komponen fisik di laboratorium sekolah, siswa dapat memanfaatkan laboratorium maya seperti ....',
    options: {
      A: 'Windows File Explorer',
      B: 'Microsoft Paint',
      C: 'PhET Interactive Simulations',
      D: 'Adobe Acrobat Reader',
    },
    correctKey: 'C',
    explanation:
      'PhET Interactive Simulations merupakan laboratorium maya interaktif yang dibahas pada Bab 3 TIK buku Informatika Kelas VIII.',
  },
  {
    number: 19,
    question:
      'Perangkat keras komputer seperti scanner, mikrofon, dan webcam dikelompokkan ke dalam jenis perangkat masukan (input device) karena berfungsi untuk ....',
    options: {
      A: 'Menampilkan hasil gambar ke layar monitor',
      B: 'Menyimpan berkas secara permanen di disk',
      C: 'Menghitung operasi aritmatika dan logika biner',
      D: 'Memasukkan data atau sinyal dari luar ke dalam sistem komputer',
    },
    correctKey: 'D',
    explanation:
      'Perangkat input bertugas menangkap data fisik (gambar pindaian, suara, video) dan memasukkannya ke komputer untuk diproses.',
  },
  {
    number: 20,
    question:
      'Kelompok perangkat lunak berikut ini yang termasuk Sistem Operasi (Operating System) sebagai pengelola utama sumber daya perangkat keras komputer adalah ....',
    options: {
      A: 'Windows, Linux, dan Android',
      B: 'Python, Scratch, dan Java',
      C: 'Microsoft Word, Excel, dan Canva',
      D: 'Google Chrome, Mozilla Firefox, dan Microsoft Edge',
    },
    correctKey: 'A',
    explanation:
      'Windows, Linux, dan Android adalah sistem operasi (operating system), sedangkan Word/Excel adalah aplikasi perkantoran dan Python/Java adalah bahasa pemrograman.',
  },
  {
    number: 21,
    question:
      'Dalam sistem pengalamatan memori komputer, digunakan sistem bilangan heksadesimal (basis 16) yang memakai angka 0 sampai 9 serta huruf A sampai F. Nilai desimal dari huruf C dan F secara berurutan adalah ....',
    options: {
      A: '10 dan 14',
      B: '12 dan 15',
      C: '11 dan 13',
      D: '13 dan 16',
    },
    correctKey: 'B',
    explanation:
      'Pada sistem bilangan heksadesimal: A=10, B=11, C=12, D=13, E=14, dan F=15.',
  },
  {
    number: 22,
    question:
      'Alamat memori komputer tertulis dalam bilangan heksadesimal 2F₁₆ (basis 16). Jika dikonversi ke dalam bilangan desimal (basis 10), nilai alamat tersebut adalah ....',
    options: {
      A: '37₁₀',
      B: '42₁₀',
      C: '47₁₀',
      D: '51₁₀',
    },
    correctKey: 'C',
    explanation:
      '2F₁₆ = (2 × 16¹) + (15 × 16⁰) = 32 + 15 = 47₁₀.',
  },
  {
    number: 23,
    question:
      'Alasan utama sistem bilangan heksadesimal sering digunakan untuk menuliskan alamat memori RAM maupun MAC address perangkat jaringan adalah ....',
    options: {
      A: 'Hanya menggunakan angka nol dan satu saja',
      B: 'Nilainya selalu sama persis dengan bilangan desimal',
      C: 'Tidak memerlukan proses pengkodean di dalam prosesor',
      D: 'Satu digit heksadesimal mewakili tepat empat bit biner (2⁴ = 16)',
    },
    correctKey: 'D',
    explanation:
      'Karena 16 = 2⁴, setiap 1 digit heksadesimal dapat mewakili tepat 4 bit biner sehingga penulisan alamat biner yang panjang menjadi jauh lebih ringkas.',
  },
  {
    number: 24,
    question:
      'Perhatikan tabel bagian utama di dalam Central Processing Unit (CPU) berikut:\n\n| Komponen CPU | Fungsi Utama |\n| --- | --- |\n| .... | Melakukan operasi perhitungan matematika dan perbandingan logika (AND, OR, NOT) |\n| Control Unit (CU) | Mengatur lalu lintas instruksi dengan siklus Fetch-Decode-Execute |\n| Register | Memori internal berkecepatan sangat tinggi di dalam chip CPU |\n\nNama komponen yang tepat untuk mengisi baris pertama pada tabel adalah ....',
    options: {
      A: 'Arithmetic Logic Unit (ALU)',
      B: 'Harddisk Drive (HDD)',
      C: 'Power Supply Unit (PSU)',
      D: 'Random Access Memory (RAM)',
    },
    correctKey: 'A',
    explanation:
      'ALU (Arithmetic Logic Unit) adalah unit di dalam CPU yang bertugas menghitung operasi aritmatika dan operasi logika.',
  },
  {
    number: 25,
    question:
      'Bagian di dalam CPU yang berfungsi mengatur dan mengendalikan lalu lintas instruksi serta aliran data antar komponen komputer selama siklus Fetch-Decode-Execute adalah ....',
    options: {
      A: 'Arithmetic Logic Unit (ALU)',
      B: 'Control Unit (CU)',
      C: 'Random Access Memory (RAM)',
      D: 'Power Supply Unit (PSU)',
    },
    correctKey: 'B',
    explanation:
      'Control Unit (Unit Kendali) bertindak sebagai pengatur alur instruksi dan pengendali kerja komponen di dalam CPU.',
  },
  {
    number: 26,
    question:
      'Memori internal berkecepatan sangat tinggi yang berada langsung di dalam chip CPU untuk menyimpan data sementara yang sedang diproses oleh ALU disebut ....',
    options: {
      A: 'Flashdisk USB eksternal',
      B: 'Optical disc (CD/DVD)',
      C: 'Register di dalam chip CPU',
      D: 'Cloud storage di internet',
    },
    correctKey: 'C',
    explanation:
      'Register merupakan memori berukuran kecil berkecepatan paling tinggi yang terletak langsung di dalam chip CPU.',
  },
  {
    number: 27,
    question:
      'Laboratorium komputer SMP di Sidoarjo menghubungkan 30 unit komputer siswa dan 1 mesin pencetak (printer) dalam satu ruangan agar dapat berbagi berkas dengan cepat. Jenis jaringan komputer tersebut adalah ....',
    options: {
      A: 'Internet global antarbenua',
      B: 'Bluetooth jarak dekat antar gawai pribadi',
      C: 'Jaringan satelit komunikasi luar angkasa',
      D: 'Local Area Network (LAN)',
    },
    correctKey: 'D',
    explanation:
      'Jaringan yang mencakup area lokal terbatas seperti satu ruangan laboratorium atau satu gedung sekolah disebut Local Area Network (LAN).',
  },
  {
    number: 28,
    question:
      'Jaringan komunikasi global yang menghubungkan jutaan jaringan komputer di seluruh dunia menggunakan protokol komunikasi standar agar perangkat dapat saling bertukar informasi disebut ....',
    options: {
      A: 'Internet dengan protokol standar TCP/IP',
      B: 'Intranet khusus satu ruang kelas saja',
      C: 'Local Area Network (LAN) kabel lokal',
      D: 'Personal Area Network (PAN) nirkabel pribadi',
    },
    correctKey: 'A',
    explanation:
      'Internet merupakan jaringan komputer berskala global yang saling terhubung menggunakan protokol standar TCP/IP.',
  },
  {
    number: 29,
    question:
      'Perangkat jaringan komputer yang bertugas menghubungkan dua atau lebih jaringan yang berbeda (misalnya jaringan lokal sekolah dengan jaringan internet) serta menentukan rute terbaik pengiriman paket data adalah ....',
    options: {
      A: 'Switch penghubung komputer dalam satu LAN',
      B: 'Router pengarah rute paket antarjaringan',
      C: 'Kabel UTP penghantar sinyal listrik',
      D: 'Monitor penampil antarmuka pengguna',
    },
    correctKey: 'B',
    explanation:
      'Router berfungsi menghubungkan jaringan yang berbeda dan menentukan jalur (routing) pengiriman paket data.',
  },
  {
    number: 30,
    question:
      'Jika sebuah jaringan lokal (LAN) menggunakan media transmisi nirkabel gelombang radio sehingga laptop dan gawai siswa dapat terhubung tanpa kabel jaringan, perangkat pemancar sinyal yang digunakan adalah ....',
    options: {
      A: 'Scanner pemindai dokumen kertas',
      B: 'Proyektor penampil gambar ke layar',
      C: 'Access Point pemancar sinyal Wi-Fi',
      D: 'Speaker pengeras keluaran suara',
    },
    correctKey: 'C',
    explanation:
      'Access Point berfungsi memancarkan gelombang sinyal Wi-Fi agar perangkat nirkabel dapat terhubung ke jaringan lokal.',
  },
];
