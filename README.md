# Analisis Perbandingan Kompleksitas Algoritma Iteratif dan Rekursif Merge Sort dalam Studi Kasus Produk E-Commerce dan Retail Amazon

## Identitas Kelompok

Nama Kelompok: **Lopek**

Kelas: **SE-49-03**

Anggota:

| Nama                      | NIM          |
| ------------------------- | ------------ |
| Zapien Zepira             | 103022500086 |
| Gunawan Zaki Budi Santoso | 103022500077 |

## Deskripsi Studi Kasus

Pada platform _e-commerce_ dan _retail_ besar seperti Amazon, pengguna dihadapkan pada jutaan pilihan produk setiap harinya. Untuk memudahkan pencarian dan pengambilan keputusan saat berbelanja, fitur pengurutan (_sorting_) seperti mengurutkan produk dari harga termurah, termahal, atau rating tertinggi menjadi sangat penting.

Dalam studi kasus ini, kami menganalisis kinerja pengurutan data produk menggunakan **Amazon Products Dataset 2023** dari Kaggle ([link dataset](https://www.kaggle.com/datasets/asaniczka/amazon-products-dataset-2023-1-4m-products)) yang memuat informasi nama, harga, rating, dan jumlah ulasan produk. Fokus utama pengujian adalah membandingkan waktu eksekusi serta pertumbuhan kompleksitas antara pendekatan **iteratif** dan **rekursif** dari algoritma **Merge Sort** seiring bertambahnya ukuran input data ($n$).

## Deskripsi Dua Algoritma yang Dipilih

Algoritma yang dipilih untuk studi kasus ini adalah **Merge Sort** dengan kompleksitas waktu $O(n \log n)$, yang diimplementasikan dalam dua versi:

- **Merge Sort Iteratif (_Bottom-Up_):** Bekerja dengan mengelompokkan data mulai dari ukuran kecil (1 elemen), lalu menggabungkannya secara bertahap menjadi pasangan yang lebih besar (2, 4, 8, dan seterusnya) menggunakan perulangan (_loop_) hingga seluruh data terurut.
- **Merge Sort Rekursif (_Top-Down_):** Bekerja dengan prinsip _divide and conquer_, yaitu membagi daftar data menjadi dua bagian secara berulang hingga tersisa satu elemen, lalu menggabungkannya kembali secara berurutan menggunakan pemanggilan fungsi rekursif.

**Relevansi dengan Studi Kasus:**
Merge Sort sangat cocok digunakan pada data _e-commerce_ yang berjumlah besar karena waktu kerjanya cenderung stabil di $O(n\ ^2log\ n)$ pada berbagai kondisi data (baik acak maupun hampir terurut). Selain itu, sifatnya yang stabil (_stable sort_) memastikan produk dengan harga atau rating yang sama tidak bertukar urutan aslinya secara acak. Membandingkan versi iteratif dan rekursif membantu kita melihat secara langsung apakah perbedaan cara kerja (_loop_ vs pemanggilan fungsi berulang) memengaruhi performa nyata saat jumlah produk yang diurutkan semakin banyak.

## Cara Instalasi dan Menjalankan Aplikasi

### Cara Instalasi 1: Clone Repository GitHub

1. Buka terminal seperti Command Prompt, PowerShell, atau Git Bash. \*Pastikan Git sudah terinstal.
2. Clone repository dengan menjalankan perintah berikut:

```bash
git clone https://github.com/zakizaki1147/Lopek_SE-49-03_MergeSort-ECommerce.git
```

### Cara Instalasi 2: Download ZIP

1. Buka halaman berikut pada browser:

[https://github.com/zakizaki1147/Lopek_SE-49-03_MergeSort-ECommerce](https://github.com/zakizaki1147/Lopek_SE-49-03_MergeSort-ECommerce)

2. Tekan tombol Code, lalu tekan tombol Download ZIP.
3. Setelah proses download selesai, ekstrak file ZIP tersebut.

### Cara Menjalankan

1. Setelah menginstal project dengan cara clone atau download ZIP, masuk ke folder project:

```
\Lopek_SE-49-03_MergeSort-ECommerce\src
```

2. Buka file index.html.
3. Masukkan file yang mau dihitung, pilih konfigurasi sesuai kebutuhan, lalu tekan tombol Proses Dataset.

## Screenshot Aplikasi

#### Sample Dataset yang Akan Diunggah

![Gambar1](screenshots/datasetBefore.jpeg)

Dataset yang digunakan diperoleh dari Kaggle dengan judul Amazon Product. Setelah melalui proses data cleaning, dataset terdiri atas empat kolom, yaitu asin, title, stars, dan price. Data pada dataset ini masih dalam urutan acak dan belum diurutkan berdasarkan kolom tertentu.

#### Halaman Unggah Dataset dan Konfigurasi Pengurutan

![Gambar2](screenshots/halamanAwal.png)

Halaman ini digunakan untuk mengunggah dataset produk dalam format .xlsx atau .csv yang akan diurutkan. Pengguna dapat memilih atribut pengurutan berdasarkan harga (price) atau rating (stars) serta menentukan arah pengurutan secara ascending (terkecil ke terbesar) atau descending (terbesar ke terkecil) sebelum memulai proses pengolahan dataset.

#### Halaman Ringkasan Waktu Eksekusi dan Grafik (Hasil Bagian 1)

![Gambar3](screenshots/hasilBagian1.jpeg)
Setelah proses sorting dilakukan oleh sistem, halaman ini menampilkan ringkasan waktu eksekusi masing-masing algoritma, baik menggunakan metode iteratif maupun rekursif. Waktu eksekusi disajikan dalam satuan detik dan dilengkapi dengan grafik perbandingan untuk memudahkan pengguna dalam melihat perbedaan performa setiap algoritma.

#### Halaman Benchmark pada Setiap Ukuran Input (Hasil Bagian 2)

![Gambar4](screenshots/hasilBagian2.jpeg)

Halaman ini menampilkan hasil pengujian (benchmark) berbagai ukuran input (n). Informasi yang disajikan meliputi ukuran input, metode persiapan data, waktu eksekusi algoritma secara rekursif dan iteratif dalam satuan detik.

#### Halaman Preview Hasil Pengurutan (Hasil Bagian 3)

![Gambar5](screenshots/hasilBagian3.jpeg)
![Gambar6](screenshots/hasilBagian4.jpeg)

Halaman ini menampilkan preview dataset yang telah berhasil diurutkan menggunakan algoritma merge sort. Data yang ditampilkan merupakan hasil pengurutan dari dataset yang sebelumnya diunggah oleh pengguna, sehingga pengguna dapat melihat hasil pengurutan berdasarkan data input awal.
Pada bagian bawah halaman preview terdapat fitur navigasi halaman yang memungkinkan pengguna untuk berpindah ke halaman berikutnya (next) atau halaman sebelumnya (previous). Selain itu, tersedia tombol untuk kembali ke halaman pertama maupun langsung menuju halaman terakhir dari hasil preview dataset.

#### Output Sample Dataset Setelah Proses Sorting

![Gambar7](screenshots/datasetAfter.jpeg)

Sistem menyediakan hasil akhir berupa file dataset yang telah melalui proses pengurutan. File tersebut dapat diunduh oleh pengguna dan dibuka secara langsung untuk melihat keseluruhan data yang telah diurutkan sesuai dengan metode sorting yang digunakan.

## Grafik Perbandingan Running Time

![Gambar8](screenshots/grafikPerbandingan.jpeg)

Grafik perbandingan running time merupakan visualisasi hasil pengujian waktu eksekusi algoritma Merge Sort setelah proses pengurutan dataset dilakukan. Pengujian menggunakan variasi ukuran input ($n$), dengan jumlah data terbesar mencapai $1.048.575$ baris.

Grafik ini menunjukkan hubungan antara jumlah data dengan waktu eksekusi algoritma, baik menggunakan metode rekursif (garis biru) maupun iteratif (garis hijau). Berdasarkan hasil pengujian, kedua metode menunjukkan pola peningkatan waktu eksekusi yang relatif berdekatan seiring bertambahnya ukuran input, meskipun terdapat perbedaan waktu pada beberapa ukuran data.

Kedua metode memiliki kelas kompleksitas waktu yang sama, yaitu $O(n\ ^2log\ n)$. Selain itu, algoritma Merge Sort memiliki kompleksitas waktu yang konsisten pada kondisi best case, average case, maupun worst case, yaitu $O(n \log n)$. Hal ini menunjukkan bahwa perubahan kondisi atau urutan data masukan tidak mengubah kelas kompleksitas waktu algoritma tersebut.

## Tabel/Rangkuman Kelas Kompleksitas Kedua Algoritma

### Algoritma Merge Sort versi Iteratif

```bash
procedure MergeSortIteratif(arr, isAscending)
    n <- length(arr)
    if n <= 1 then
        return arr
    endif

    aux <- array baru berukuran n
    width <- 1

    // Loop luar: gandakan ukuran potongan subarray (1, 2, 4, 8, ...)
    while width < n do
        left <- 0

        // Loop dalam: gabungkan tiap pasang subarray bersebelahan
        while left < n - width do
            mid <- left + width - 1
            right <- min(left + 2 * width - 1, n - 1)

            // Proses Merge: salin arr[left..right] ke array bantu aux
            for k <- left to right do
                aux[k] <- arr[k]
            endfor

            i <- left
            j <- mid + 1
            k <- left

            // Bandingkan dan gabungkan elemen kiri & kanan
            while i <= mid and j <= right do
                // OPERASI DASAR: perbandingan elemen
                if (isAscending = true and aux[i].val <= aux[j].val) or
                   (isAscending = false and aux[i].val >= aux[j].val) then
                    arr[k] <- aux[i]
                    i <- i + 1
                else
                    arr[k] <- aux[j]
                    j <- j + 1
                endif
                k <- k + 1
            endwhile

            // Salin sisa elemen subarray kiri (jika masih ada)
            while i <= mid do
                arr[k] <- aux[i]
                i <- i + 1
                k <- k + 1
            endwhile

            // Salin sisa elemen subarray kanan (jika masih ada)
            while j <= right do
                arr[k] <- aux[j]
                j <- j + 1
                k <- k + 1
            endwhile

            left <- left + 2 * width
        endwhile

        width <- width * 2
    endwhile

    return arr
endprocedure
```

### Algoritma Merge Sort versi Rekursif

```bash
procedure MergeSortRekursif(arr, aux, left, right, isAscending)
    // Basis rekursi: berhenti jika subarray hanya berisi 1 elemen
    if left >= right then
        return
    endif

    // Tahap Divide: tentukan titik tengah lalu pecah menjadi 2 bagian
    mid <- left + floor((right - left) / 2)
    MergeSortRekursif(arr, aux, left, mid, isAscending)       // Subarray kiri
    MergeSortRekursif(arr, aux, mid + 1, right, isAscending)  // Subarray kanan

    // Tahap Conquer (Merge): salin arr[left..right] ke array bantu aux
    for k <- left to right do
        aux[k] <- arr[k]
    endfor

    i <- left
    j <- mid + 1
    k <- left

    // Bandingkan dan gabungkan elemen kiri & kanan
    while i <= mid and j <= right do
        // >>> OPERASI DASAR: perbandingan elemen <<<
        if (isAscending = true and aux[i].val <= aux[j].val) or
           (isAscending = false and aux[i].val >= aux[j].val) then
            arr[k] <- aux[i]
            i <- i + 1
        else
            arr[k] <- aux[j]
            j <- j + 1
        endif
        k <- k + 1
    endwhile

    // Salin sisa elemen subarray kiri (jika masih ada)
    while i <= mid do
        arr[k] <- aux[i]
        i <- i + 1
        k <- k + 1
    endwhile

    // Salin sisa elemen subarray kanan (jika masih ada)
    while j <= right do
        arr[k] <- aux[j]
        j <- j + 1
        k <- k + 1
    endwhile
endprocedure
```

### Rangkuman Kelas Kompleksitas Kedua Algoritma

Berdasarkan hasil analisis kompleksitas waktu dengan operasi dasar perbandingan elemen (`aux[i].val <= aux[j].val` untuk ascending atau >= untuk descending), kedua versi algoritma memiliki kelas kompleksitas waktu yang sama pada seluruh kondisi input (every-time case).
Baik pendekatan iteratif maupun rekursif sama-sama membagi dan menggabungkan data dalam $^2log\ n$ tahap dengan beban kerja linier di setiap tahapnya, sehingga laju pertumbuhan waktu eksekusinya selalu berada pada kelas $O(n\ ^2log\ n)$ terlepas dari apakah data awalnya sudah terurut, acak, atau terbalik.

## Analisis Perbandingan Kedua Algoritma

1. Kesesuaian Tren Empiris terhadap O(n log₂ n)

Pengujian dilakukan menggunakan dataset produk Amazon dengan jumlah maksimum $1.048.575$ baris pada atribut price dengan urutan ascending. Hasil pengujian menunjukkan bahwa waktu eksekusi kedua implementasi Merge Sort meningkat seiring bertambahnya ukuran input. Pola tersebut sesuai dengan kompleksitas teoritis $O(n ^2log\ n)$. Pada ukuran data kecil, waktu eksekusi kedua algoritma relatif singkat, sedangkan pada ukuran data yang lebih besar waktu eksekusi mengalami peningkatan.

2. Perbandingan Waktu Eksekusi Aktual

Berdasarkan perhitungan teoritis, Merge Sort Iteratif dan Rekursif memiliki fungsi $T(n)$ dan kelas kompleksitas yang sama. Namun, hasil pengukuran menggunakan `performance.now()` menunjukkan adanya perbedaan waktu eksekusi pada beberapa ukuran input.

Pada ukuran data kecil ($n = 100$ dan $n = 500$), versi iteratif mencatat waktu lebih cepat dibandingkan versi rekursif. Pada $n = 1.000$, keduanya memiliki waktu eksekusi yang sama.

Pada ukuran data menengah hingga besar, versi rekursif cenderung mencatat waktu lebih cepat. Sebagai contoh, pada $n = 262.143$, versi rekursif membutuhkan waktu $0,1946$ detik, sedangkan versi iteratif membutuhkan $0,2892$ detik.

Namun, pada ukuran input terbesar, yaitu $1.048.575$ baris, versi iteratif kembali menunjukkan waktu eksekusi yang lebih rendah, yaitu $0,8012$ detik dibandingkan versi rekursif sebesar $0,9161$ detik. Terdapat selisih waktu sebesar $0,1149$ detik atau sekitar $12,5\%$.

Perbedaan hasil pengukuran tersebut menunjukkan bahwa meskipun kedua algoritma memiliki kompleksitas teoritis yang sama, waktu eksekusi aktualnya tidak selalu identik. Perbedaan ini dapat dipengaruhi oleh mekanisme implementasi, pengelolaan memori, pemanggilan fungsi, serta kondisi lingkungan pengujian seperti optimasi JavaScript pada browser.

## Kesimpulan

Berdasarkan hasil analisis, Merge Sort Iteratif dan Rekursif memiliki fungsi $T(n)$ serta kelas kompleksitas waktu yang sama, yaitu $O(n ^2log\ n)$. Meskipun demikian, hasil pengukuran menunjukkan adanya variasi waktu eksekusi pada setiap ukuran input. Versi rekursif cenderung lebih cepat pada beberapa ukuran data menengah hingga besar, sedangkan versi iteratif lebih cepat pada ukuran input terbesar yang diuji. Hasil ini menunjukkan bahwa kesamaan kompleksitas teoritis tidak selalu menghasilkan waktu eksekusi aktual yang sama. Namun, perbedaan tersebut belum cukup untuk menyimpulkan bahwa salah satu implementasi selalu lebih unggul karena pengujian masih perlu dilakukan berulang kali untuk memperoleh hasil yang lebih konsisten.

## Referensi

1. Amazon Products Dataset 2023 (Kaggle) — [kaggle.com/datasets/asaniczka/amazon-products-dataset-2023-1-4m-products](kaggle.com/datasets/asaniczka/amazon-products-dataset-2023-1-4m-products)
