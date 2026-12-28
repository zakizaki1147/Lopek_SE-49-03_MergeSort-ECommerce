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

Dalam studi kasus ini, kami menganalisis kinerja pengurutan data produk menggunakan **Amazon Products Dataset 2023** dari Kaggle ([link dataset](https://www.kaggle.com/datasets/asaniczka/amazon-products-dataset-2023-1-4m-products)) yang memuat informasi nama, harga, rating, dan jumlah ulasan produk. Fokus utama pengujian adalah membandingkan waktu eksekusi serta pertumbuhan kompleksitas antara pendekatan **iteratif** dan **rekursif** dari algoritma **Merge Sort** seiring bertambahnya ukuran input data (_n_).

## Deskripsi Dua Algoritma yang Dipilih

Algoritma yang dipilih untuk studi kasus ini adalah **Merge Sort** dengan kompleksitas waktu $O(n \log n)$, yang diimplementasikan dalam dua versi:

- **Merge Sort Iteratif (_Bottom-Up_):** Bekerja dengan mengelompokkan data mulai dari ukuran kecil (1 elemen), lalu menggabungkannya secara bertahap menjadi pasangan yang lebih besar (2, 4, 8, dan seterusnya) menggunakan perulangan (_loop_) hingga seluruh data terurut.
- **Merge Sort Rekursif (_Top-Down_):** Bekerja dengan prinsip _divide and conquer_, yaitu membagi daftar data menjadi dua bagian secara berulang hingga tersisa satu elemen, lalu menggabungkannya kembali secara berurutan menggunakan pemanggilan fungsi rekursif.

**Relevansi dengan Studi Kasus:**
Merge Sort sangat cocok digunakan pada data _e-commerce_ yang berjumlah besar karena waktu kerjanya cenderung stabil di $O(n \log n)$ pada berbagai kondisi data (baik acak maupun hampir terurut). Selain itu, sifatnya yang stabil (_stable sort_) memastikan produk dengan harga atau rating yang sama tidak bertukar urutan aslinya secara acak. Membandingkan versi iteratif dan rekursif membantu kita melihat secara langsung apakah perbedaan cara kerja (_loop_ vs pemanggilan fungsi berulang) memengaruhi performa nyata saat jumlah produk yang diurutkan semakin banyak.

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

[Screenshot aplikasi yang sedang berjalan dan penjelasannya]

## Grafik Perbandingan Running Time

[Grafik perbandingan running time, disertakan sebagai gambar/screenshot (bukan hanya dideskripsikan)]

## Tabel/Rangkuman Kelas Kompleksitas Kedua Algoritma

[Tabel/rangkuman kelas kompleksitas masing-masing algoritma (hasil analisis, misalnya O(n²) vs O(n log n))]

## Analisis Perbandingan Kedua Algoritma

[Analisis perbandingan kedua algoritma (naratif, menjelaskan kesesuaian hasil empiris dengan teori)]

## Referensi

1. Amazon Products Dataset 2023 (Kaggle) — [kaggle.com/datasets/asaniczka/amazon-products-dataset-2023-1-4m-products](kaggle.com/datasets/asaniczka/amazon-products-dataset-2023-1-4m-products)
