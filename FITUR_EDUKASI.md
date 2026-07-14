# Fitur Panel Kontrol Persentase Menang (Edukasi)

## Deskripsi

Fitur ini ditambahkan untuk keperluan **edukasi** dan demonstrasi bahwa mesin slot online dapat diatur untuk menentukan hasil (menang atau kalah). Ini membuktikan bahwa permainan seperti ini **tidak adil** dan hasil sudah ditentukan sebelumnya, bukan benar-benar acak.

## Cara Menggunakan Panel Kontrol

### 1. Membuka Panel Kontrol

- Tekan **`G`** atau klik tombol GUI di pojok kanan atas untuk menampilkan panel kontrol
- Cari folder berjudul **"Pengendali Kemenangan (Edukasi)"**

### 2. Mengatur Persentase Menang

Di folder "Pengendali Kemenangan (Edukasi)", Anda akan menemukan:

#### **Persentase Menang (%)**

- Slider untuk mengatur persentase kemenangan dari **0% hingga 100%**
- **0%** = Pemain tidak akan pernah menang
- **50%** = Pemain menang kira-kira setengah dari waktu
- **100%** = Pemain akan selalu menang

### 3. Memantau Statistik

Di subfolder **"Statistik"**, Anda dapat melihat:

- **Total Putaran**: Jumlah spin yang telah dilakukan
- **Total Menang**: Berapa kali pemain menang
- **Persentase Aktual (%)**: Persentase kemenangan sebenarnya dibandingkan dengan persentase yang diatur

### 4. Reset Statistik

Klik tombol **"Reset Statistik Kemenangan"** di bawah panel untuk mengembalikan statistik ke nol dan memulai perhitungan baru.

## Demonstrasi Edukasi

### Percobaan 1: Sistem yang Tidak Adil dengan Persentase 0%

1. Atur "Persentase Menang (%)" ke **0%**
2. Lakukan 10-20 putaran
3. **Hasil**: Anda tidak akan pernah menang
4. **Kesimpulan**: Sistem dapat diatur agar pemain selalu kalah

### Percobaan 2: Sistem yang Diatur dengan Persentase 100%

1. Reset statistik
2. Atur "Persentase Menang (%)" ke **100%**
3. Lakukan 10-20 putaran
4. **Hasil**: Anda akan selalu menang
5. **Kesimpulan**: Sistem dapat diatur agar pemain selalu menang

### Percobaan 3: Sistem dengan Persentase 50%

1. Reset statistik
2. Atur "Persentase Menang (%)" ke **50%**
3. Lakukan 100+ putaran
4. **Hasil**: Persentase Aktual akan mendekati 50%
5. **Kesimpulan**: Sistem dapat dikontrol untuk hasil yang spesifik

## Cara Kerja Teknis

### Logika di Balik Layar

Ketika Anda menekan tombol "PUTAR":

1. **Sistem menentukan hasil sebelumnya**: Berdasarkan persentase yang Anda atur, sistem memutuskan apakah spin ini akan menang atau kalah
2. **Simbol-simbol diatur**: Jika spin akan menang, simbol-simbol pada reel diatur untuk menampilkan kombinasi pemenang
3. **Animasi dimainkan**: Reel berputar dengan visual yang biasa, tetapi hasilnya sudah ditentukan
4. **Hasil diumumkan**: Setelah animasi selesai, sistem mengumumkan hasil

### File-File yang Ditambahkan/Dimodifikasi

#### File Baru:

- `js/win-controller.mjs` - Mengontrol logika persentase kemenangan

#### File yang Dimodifikasi:

- `js/slot.mjs` - Terintegrasi dengan WinController untuk mengatur simbol sebelum spin
- `js/gui.mjs` - Menambahkan panel kontrol untuk mengatur persentase menang

## Pesan Edukasi

> **Ingat**: Fitur ini menunjukkan bahwa mesin slot online dapat sepenuhnya dikontrol. Tidak ada yang benar-benar "acak" tentang perjudian online. Hasilnya sudah ditentukan oleh sistem, dan operator dapat mengatur persentase kemenangan sesuai keinginan mereka.

> **Kesimpulan**: Jangan percaya bahwa permainan slot online adalah permainan yang adil atau yang dapat dimenangkan dengan strategi. Semua sudah diatur sebelumnya untuk keuntungan operator.

## Tips Penggunaan

- Gunakan statistik untuk memverifikasi bahwa persentase aktual mendekati persentase yang Anda atur
- Coba berbagai persentase untuk melihat pola berbedanya
- Perhatikan bagaimana simbol berubah ketika mengubah persentase - ini adalah bukti bahwa hasilnya sudah ditentukan

## Catatan

Fitur ini dirancang untuk **tujuan edukasi** saja untuk menunjukkan bagaimana sistem perjudian online dapat dimanipulasi. Jangan gunakan untuk tujuan lain.
