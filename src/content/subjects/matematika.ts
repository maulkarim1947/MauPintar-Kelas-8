import type { QuestionItem } from '../questions';

export const MATEMATIKA_QUESTIONS: QuestionItem[] = [
  {
    number: 1,
    question:
      'Hasil dari operasi hitung bilangan berpangkat 2⁵ + (-3)² - 5⁰ adalah ....',
    options: {
      A: '42',
      B: '40',
      C: '36',
      D: '22',
    },
    correctKey: 'B',
    explanation:
      'Hitung masing-masing suku sesuai definisi perpangkatan Kemendikbudristek: 2⁵ = 32, (-3)² = (-3) × (-3) = 9, dan 5⁰ = 1 (setiap bilangan bukan nol berpangkat 0 bernilai 1). Maka 32 + 9 - 1 = 40.',
  },
  {
    number: 2,
    question:
      'Nilai sederhana dari (3⁴ × 3⁵) ÷ 3⁶ adalah ....',
    options: {
      A: '9',
      B: '81',
      C: '18',
      D: '27',
    },
    correctKey: 'D',
    explanation:
      'Gunakan sifat perkalian dan pembagian bilangan berpangkat dengan basis sama: 3⁴ × 3⁵ = 3^(4+5) = 3⁹, lalu 3⁹ ÷ 3⁶ = 3^(9-6) = 3³ = 3 × 3 × 3 = 27.',
  },
  {
    number: 3,
    question:
      'Hasil dari 2⁻² + 4⁻¹ dalam bentuk pecahan paling sederhana adalah ....',
    options: {
      A: '1/2',
      B: '1/6',
      C: '3/4',
      D: '1/8',
    },
    correctKey: 'A',
    explanation:
      'Berdasarkan sifat pangkat bulat negatif a⁻ⁿ = 1/aⁿ: 2⁻² = 1/2² = 1/4 dan 4⁻¹ = 1/4¹ = 1/4. Jadi 1/4 + 1/4 = 2/4 = 1/2.',
  },
  {
    number: 4,
    question:
      'Bentuk paling sederhana dari (2a³b²)³ ÷ (4a⁵b⁴) adalah ....',
    options: {
      A: '4a⁴b²',
      B: '2a²b²',
      C: '2a⁴b²',
      D: '8a⁴b²',
    },
    correctKey: 'C',
    explanation:
      'Pangkatkan setiap faktor di dalam kurung: (2a³b²)³ = 2³ · a^(3×3) · b^(2×3) = 8a⁹b⁶. Selanjutnya dibagi 4a⁵b⁴: (8 ÷ 4) · a^(9-5) · b^(6-4) = 2a⁴b².',
  },
  {
    number: 5,
    question:
      'Diketahui persamaan bilangan berpangkat 2^(3x - 1) = 32. Nilai x yang memenuhi persamaan tersebut adalah ....',
    options: {
      A: '3',
      B: '2',
      C: '4',
      D: '1',
    },
    correctKey: 'B',
    explanation:
      'Samakan basis kedua ruas terlebih dahulu: 32 = 2⁵, sehingga 2^(3x - 1) = 2⁵. Karena basisnya sudah sama (2), samakan pangkatnya: 3x - 1 = 5 ⇒ 3x = 6 ⇒ x = 2.',
  },
  {
    number: 6,
    question:
      'Perhatikan tabel pengujian sifat-sifat bilangan berpangkat berikut:\n\n| No | Pernyataan Operasi Eksponen | Hasil Pengujian |\n| --- | --- | --- |\n| (1) | (2³)² = 2⁶ | 64 |\n| (2) | 3⁵ × 3² = 3¹⁰ | 59.049 |\n| (3) | (-7)⁰ = 1 | 1 |\n| (4) | 5⁻² = 1/25 | 0,04 |\n\nBerdasarkan tabel di atas, pernyataan yang SALAH karena terjadi miskonsepsi penerapan sifat pangkat terdapat pada nomor ....',
    options: {
      A: 'Nomor (2), seharusnya pangkatnya dijumlahkan menjadi 3⁷',
      B: 'Nomor (1), seharusnya pangkatnya dijumlahkan menjadi 2⁵',
      C: 'Nomor (3), seharusnya bilangan negatif pangkat nol bernilai -1',
      D: 'Nomor (4), seharusnya pangkat negatif menghasilkan bilangan -25',
    },
    correctKey: 'A',
    explanation:
      'Pada perkalian bilangan berpangkat dengan basis sama berlaku aᵐ × aⁿ = a^(m+n), bukan dikalikan. Maka 3⁵ × 3² seharusnya 3^(5+2) = 3⁷ = 2.187, bukan 3¹⁰.',
  },
  {
    number: 7,
    question:
      'Hasil dari 27^(2/3) + 16^(3/4) adalah ....',
    options: {
      A: '15',
      B: '25',
      C: '19',
      D: '17',
    },
    correctKey: 'D',
    explanation:
      'Ubah bilangan pokok ke bentuk pangkat agar penyebut pecahan dapat disederhanakan: 27^(2/3) = (3³)^(2/3) = 3² = 9, dan 16^(3/4) = (2⁴)^(3/4) = 2³ = 8. Jadi 9 + 8 = 17.',
  },
  {
    number: 8,
    question:
      'Hasil dari √75 + 2√12 - √48 adalah ....',
    options: {
      A: '3√3',
      B: '6√3',
      C: '5√3',
      D: '7√3',
    },
    correctKey: 'C',
    explanation:
      'Sederhanakan tiap bentuk akar ke kelipatan bilangan kuadrat: √75 = √(25×3) = 5√3; 2√12 = 2√(4×3) = 2(2√3) = 4√3; √48 = √(16×3) = 4√3. Sehingga 5√3 + 4√3 - 4√3 = 5√3.',
  },
  {
    number: 9,
    question:
      'Hasil dari perkalian bentuk akar (3√2 - √6)(3√2 + √6) adalah ....',
    options: {
      A: '12',
      B: '24',
      C: '6√3',
      D: '18 - √6',
    },
    correctKey: 'A',
    explanation:
      'Gunakan identitas selisih kuadrat (a - b)(a + b) = a² - b²: (3√2)² - (√6)² = (9 × 2) - 6 = 18 - 6 = 12.',
  },
  {
    number: 10,
    question:
      'Bentuk rasional dari pecahan 12 / (√7 - √3) adalah ....',
    options: {
      A: '4(√7 + √3)',
      B: '3√7 - 3√3',
      C: '2(√7 + √3)',
      D: '3√7 + 3√3',
    },
    correctKey: 'D',
    explanation:
      'Kalikan pembilang dan penyebut dengan sekawan penyebut, yaitu (√7 + √3): [12(√7 + √3)] / [(√7)² - (√3)²] = [12(√7 + √3)] / (7 - 3) = [12(√7 + √3)] / 4 = 3(√7 + √3) = 3√7 + 3√3.',
  },
  {
    number: 11,
    question:
      'Diameter rata-rata sebuah sel darah merah manusia adalah sekitar 0,0000075 meter. Penulisan bentuk baku (notasi ilmiah) yang benar dari ukuran tersebut adalah ....',
    options: {
      A: '7,5 × 10⁻⁵ meter',
      B: '7,5 × 10⁻⁶ meter',
      C: '75 × 10⁻⁷ meter',
      D: '0,75 × 10⁻⁵ meter',
    },
    correctKey: 'B',
    explanation:
      'Syarat bentuk baku a × 10ⁿ adalah 1 ≤ a < 10. Untuk mengubah 0,0000075 menjadi 7,5, tanda koma digeser ke kanan sebanyak 6 angka sehingga pangkat 10 bernilai negatif enam: 7,5 × 10⁻⁶ meter.',
  },
  {
    number: 12,
    question:
      'Diketahui segitiga PQR siku-siku di titik Q. Berdasarkan Teorema Pythagoras, pernyataan hubungan panjang sisi yang BENAR adalah ....',
    options: {
      A: 'PQ² = PR² + QR²',
      B: 'QR² = PQ² + PR²',
      C: 'PR² = PQ² + QR²',
      D: 'PR² = PQ² - QR²',
    },
    correctKey: 'C',
    explanation:
      'Karena sudut siku-siku berada di titik Q, sisi di depan sudut siku-siku (hipotenusa/sisi miring) adalah PR. Kuadrat sisi miring sama dengan jumlah kuadrat dua sisi penyiku: PR² = PQ² + QR².',
  },
  {
    number: 13,
    question:
      'Segitiga ABC siku-siku di B dengan panjang hipotenusa AC = 26 cm dan panjang sisi AB = 10 cm. Panjang sisi BC adalah ....',
    options: {
      A: '16 cm',
      B: '28 cm',
      C: '18 cm',
      D: '24 cm',
    },
    correctKey: 'D',
    explanation:
      'Karena AC adalah sisi miring (di depan sudut siku-siku B), maka BC² = AC² - AB² = 26² - 10² = 676 - 100 = 576. Jadi BC = √576 = 24 cm (kelipatan tripel Pythagoras 5, 12, 13).',
  },
  {
    number: 14,
    question:
      'Perhatikan tabel empat kelompok ukuran panjang sisi segitiga berikut:\n\n| Kelompok | Sisi Terpendek (a) | Sisi Tengah (b) | Sisi Terpanjang (c) |\n| --- | --- | --- | --- |\n| (I) | 6 cm | 8 cm | 10 cm |\n| (II) | 7 cm | 24 cm | 26 cm |\n| (III) | 8 cm | 15 cm | 17 cm |\n| (IV) | 9 cm | 12 cm | 16 cm |\n\nKelompok bilangan yang merupakan Tripel Pythagoras (membentuk segitiga siku-siku) ditunjukkan oleh nomor ....',
    options: {
      A: '(I) dan (III)',
      B: '(I) dan (II)',
      C: '(II) dan (IV)',
      D: '(III) dan (IV)',
    },
    correctKey: 'A',
    explanation:
      'Uji c² = a² + b²: Kelompok (I): 6² + 8² = 36 + 64 = 100 = 10² (Benar). Kelompok (II): 7² + 24² = 625 ≠ 26² (676). Kelompok (III): 8² + 15² = 64 + 225 = 289 = 17² (Benar). Kelompok (IV): 9² + 12² = 225 ≠ 16² (256).',
  },
  {
    number: 15,
    question:
      'Sebuah segitiga memiliki panjang ketiga sisinya berturut-turut 8 cm, 11 cm, dan 15 cm. Berdasarkan kebalikan Teorema Pythagoras, jenis segitiga tersebut adalah ....',
    options: {
      A: 'Segitiga siku-siku',
      B: 'Segitiga lancip',
      C: 'Segitiga tumpul',
      D: 'Segitiga sama sisi',
    },
    correctKey: 'C',
    explanation:
      'Bandingkan kuadrat sisi terpanjang dengan jumlah kuadrat dua sisi lainnya: 15² = 225, sedangkan 8² + 11² = 64 + 121 = 185. Karena 225 > 185 (c² > a² + b²), maka segitiga tersebut merupakan segitiga tumpul.',
  },
  {
    number: 16,
    question:
      'Pada sebuah segitiga siku-siku khusus bersudut 30°, 60°, dan 90°, panjang sisi miring (di depan sudut 90°) adalah 16 cm. Panjang sisi di depan sudut 30° dan sisi di depan sudut 60° berturut-turut adalah ....',
    options: {
      A: '8√3 cm dan 8 cm',
      B: '8 cm dan 8√3 cm',
      C: '8√2 cm dan 8 cm',
      D: '4 cm dan 12 cm',
    },
    correctKey: 'B',
    explanation:
      'Perbandingan sisi segitiga istimewa 30° : 60° : 90° adalah 1 : √3 : 2. Karena sisi di depan 90° = 16 cm (bagian 2), maka 1 bagian = 16 ÷ 2 = 8 cm (di depan 30°), dan sisi di depan 60° = 8√3 cm.',
  },
  {
    number: 17,
    question:
      'Sebuah bangun persegi memiliki panjang diagonal 10√2 cm. Luas persegi tersebut adalah ....',
    options: {
      A: '200 cm²',
      B: '50 cm²',
      C: '40 cm²',
      D: '100 cm²',
    },
    correctKey: 'D',
    explanation:
      'Diagonal persegi membagi persegi menjadi dua segitiga siku-siku sama kaki (45°-45°-90°) dengan perbandingan sisi s : s : s√2. Karena diagonal = 10√2 cm, maka panjang sisi s = 10 cm. Luas persegi = s × s = 10 × 10 = 100 cm².',
  },
  {
    number: 18,
    question:
      'Keliling sebuah taman berbentuk belah ketupat adalah 68 meter. Jika panjang salah satu diagonalnya 16 meter, luas taman tersebut adalah ....',
    options: {
      A: '240 m²',
      B: '480 m²',
      C: '120 m²',
      D: '272 m²',
    },
    correctKey: 'A',
    explanation:
      'Panjang sisi belah ketupat s = 68 ÷ 4 = 17 m. Setengah diagonal pertama = 16 ÷ 2 = 8 m. Dengan Pythagoras, setengah diagonal kedua = √(17² - 8²) = √(289 - 64) = √225 = 15 m, sehingga d₂ = 30 m. Luas = (d₁ × d₂) ÷ 2 = (16 × 30) ÷ 2 = 240 m².',
  },
  {
    number: 19,
    question:
      'Sebuah kapal berlayar dari Pelabuhan A ke arah Utara sejauh 12 km, lalu berbelok tegak lurus ke arah Timur sejauh 9 km menuju Pelabuhan B. Jarak terpendek dari Pelabuhan A ke Pelabuhan B adalah ....',
    options: {
      A: '21 km',
      B: '15 km',
      C: '18 km',
      D: '14 km',
    },
    correctKey: 'B',
    explanation:
      'Lintasan arah Utara dan Timur membentuk sudut siku-siku (90°). Jarak terpendek merupakan sisi miring: d = √(12² + 9²) = √(144 + 81) = √225 = 15 km.',
  },
  {
    number: 20,
    question:
      'Sebatang tangga sepanjang 15 meter disandarkan pada dinding rumah yang tegak lurus terhadap tanah. Jika jarak ujung bawah tangga ke dinding adalah 9 meter, tinggi dinding yang dicapai ujung atas tangga adalah ....',
    options: {
      A: '10 meter',
      B: '14 meter',
      C: '12 meter',
      D: '6 meter',
    },
    correctKey: 'C',
    explanation:
      'Tangga menjadi sisi miring (15 m) dan jarak lantai menjadi sisi alas (9 m). Tinggi dinding t = √(15² - 9²) = √(225 - 81) = √144 = 12 meter.',
  },
  {
    number: 21,
    question:
      'Pada bidang koordinat Kartesius diketahui titik P(-2, 1) dan titik Q(6, 7). Jarak antara titik P dan titik Q adalah ....',
    options: {
      A: '14 satuan',
      B: '8 satuan',
      C: '12 satuan',
      D: '10 satuan',
    },
    correctKey: 'D',
    explanation:
      'Gunakan rumus jarak Pythagoras di bidang Kartesius: d = √((x₂ - x₁)² + (y₂ - y₁)²) = √((6 - (-2))² + (7 - 1)²) = √(8² + 6²) = √(64 + 36) = √100 = 10 satuan.',
  },
  {
    number: 22,
    question:
      'Perhatikan empat kalimat terbuka berikut:\n(i) 2x + 5 = 11\n(ii) x² - 4 = 0\n(iii) 3a - 2b = 8\n(iv) 5 - 3p = 14\n\nKalimat terbuka yang merupakan Persamaan Linier Satu Variabel (PLSV) adalah ....',
    options: {
      A: '(i) dan (ii)',
      B: '(i) dan (iv)',
      C: '(ii) dan (iii)',
      D: '(iii) dan (iv)',
    },
    correctKey: 'B',
    explanation:
      'Syarat PLSV adalah memiliki tanda sama dengan (=), memuat tepat satu jenis variabel, dan pangkat tertinggi variabelnya adalah satu. Persamaan (ii) berpangkat 2 (kuadrat) dan (iii) memiliki dua variabel (a dan b), sehingga PLSV yang benar adalah (i) dan (iv).',
  },
  {
    number: 23,
    question:
      'Diketahui persamaan 5x - 7 = 2x + 11. Nilai dari 2x + 3 adalah ....',
    options: {
      A: '6',
      B: '12',
      C: '15',
      D: '19',
    },
    correctKey: 'C',
    explanation:
      'Selesaikan PLSV dengan prinsip ekuivalensi: 5x - 2x = 11 + 7 ⇒ 3x = 18 ⇒ x = 6. Substitusi x = 6 ke ekspresi yang ditanyakan: 2(6) + 3 = 12 + 3 = 15.',
  },
  {
    number: 24,
    question:
      'Nilai x yang memenuhi persamaan pecahan (2x - 1) / 3 = (x + 5) / 2 adalah ....',
    options: {
      A: '17',
      B: '13',
      C: '7',
      D: '11',
    },
    correctKey: 'A',
    explanation:
      'Kalikan kedua ruas dengan KPK dari 3 dan 2, yaitu 6: 2(2x - 1) = 3(x + 5) ⇒ 4x - 2 = 3x + 15 ⇒ 4x - 3x = 15 + 2 ⇒ x = 17.',
  },
  {
    number: 25,
    question:
      'Sebuah taman berbentuk persegi panjang berukuran panjang (3x + 2) meter dan lebar (2x - 1) meter. Jika keliling taman adalah 42 meter, luas taman tersebut adalah ....',
    options: {
      A: '84 m²',
      B: '72 m²',
      C: '112 m²',
      D: '98 m²',
    },
    correctKey: 'D',
    explanation:
      'Keliling = 2(p + l) ⇒ 2((3x + 2) + (2x - 1)) = 42 ⇒ 5x + 1 = 21 ⇒ 5x = 20 ⇒ x = 4. Panjang = 3(4) + 2 = 14 m dan lebar = 2(4) - 1 = 7 m. Luas taman = 14 × 7 = 98 m².',
  },
  {
    number: 26,
    question:
      'Umur Ibu saat ini tiga kali umur Rina. Jika selisih umur mereka berdua adalah 24 tahun, berapakah umur Rina 5 tahun yang akan datang?',
    options: {
      A: '12 tahun',
      B: '17 tahun',
      C: '19 tahun',
      D: '15 tahun',
    },
    correctKey: 'B',
    explanation:
      'Misalkan umur Rina saat ini = x, maka umur Ibu = 3x. Selisih umur: 3x - x = 24 ⇒ 2x = 24 ⇒ x = 12 tahun. Lima tahun yang akan datang, umur Rina = 12 + 5 = 17 tahun.',
  },
  {
    number: 27,
    question:
      'Kapasitas maksimal sebuah lift barang tidak boleh lebih dari 600 kg. Di dalam lift sudah masuk seorang operator seberat 65 kg dan akan dimuat x kotak barang yang masing-masing beratnya 25 kg. Model pertidaksamaan linier satu variabel (PtLSV) yang tepat adalah ....',
    options: {
      A: '65 + 25x < 600',
      B: '65 + 25x ≥ 600',
      C: '65 + 25x ≤ 600',
      D: '65x + 25 ≤ 600',
    },
    correctKey: 'C',
    explanation:
      'Kata "maksimal" atau "tidak boleh lebih dari 600 kg" berarti total berat boleh sama dengan 600 kg atau kurang dari 600 kg, sehingga memakai tanda ≤. Total berat = 65 + 25x ≤ 600.',
  },
  {
    number: 28,
    question:
      'Himpunan penyelesaian dari pertidaksamaan 4 - 3x ≥ 19 untuk x anggota bilangan bulat adalah ....',
    options: {
      A: '{..., -8, -7, -6, -5}',
      B: '{-5, -4, -3, -2, ...}',
      C: '{..., -7, -6}',
      D: '{..., 3, 4, 5}',
    },
    correctKey: 'A',
    explanation:
      'Kurangkan kedua ruas dengan 4: -3x ≥ 15. Bagi kedua ruas dengan bilangan negatif (-3) sehingga tanda pertidaksamaan WAJIB DIBALIK: x ≤ -5. Untuk x bilangan bulat, anggotanya adalah {..., -8, -7, -6, -5}.',
  },
  {
    number: 29,
    question:
      'Penyelesaian dari pertidaksamaan 2(x - 3) < 5x + 6 pada himpunan bilangan real beserta letaknya pada garis bilangan adalah ....',
    options: {
      A: 'x < -4 (titik kosong ke arah kiri)',
      B: 'x > 4 (titik kosong ke arah kanan)',
      C: 'x ≥ -4 (titik penuh ke arah kanan)',
      D: 'x > -4 (titik kosong ke arah kanan)',
    },
    correctKey: 'D',
    explanation:
      'Jabarkan ruas kiri: 2x - 6 < 5x + 6 ⇒ 2x - 5x < 6 + 6 ⇒ -3x < 12. Bagi kedua ruas dengan -3 dan balik tanda ketidaksamaan: x > -4. Karena tanda > tanpa sama dengan, garis bilangan memakai titik kosong di -4 dengan panah ke kanan.',
  },
  {
    number: 30,
    question:
      'Syarat tuntas mata pelajaran Matematika adalah memperoleh nilai rata-rata minimal 80 dari 4 kali ulangan. Jika nilai tiga ulangan pertama Doni adalah 76, 82, dan 74, nilai minimal yang harus diperoleh Doni pada ulangan keempat adalah ....',
    options: {
      A: '82',
      B: '85',
      C: '88',
      D: '90',
    },
    correctKey: 'C',
    explanation:
      'Misalkan nilai ulangan ke-4 = x. Syarat rata-rata minimal 80 ditulis (76 + 82 + 74 + x) / 4 ≥ 80 ⇒ (232 + x) / 4 ≥ 80 ⇒ 232 + x ≥ 320 ⇒ x ≥ 88. Nilai minimal ulangan ke-4 adalah 88.',
  },
];
