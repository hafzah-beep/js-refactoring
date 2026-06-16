# JavaScript Refactoring and Optimization Lab

## Deskripsi

Project ini bertujuan untuk mempelajari teknik refactoring dan optimasi kode JavaScript menggunakan fitur modern ES6.

---

## Tujuan

* Mengidentifikasi kode yang tidak efisien.
* Melakukan refactoring menggunakan metode ES6.
* Mengoptimalkan manipulasi DOM.
* Mengurangi kompleksitas algoritma menggunakan Set.
* Meningkatkan keterbacaan dan performa kode.

---

## Studi Kasus 1: Filter Bilangan Genap

### Sebelum Refactoring

Menggunakan loop tradisional untuk memeriksa setiap elemen array.

Kompleksitas:

* O(n)

Kekurangan:

* Lebih panjang
* Kurang deklaratif
* Sulit dibaca

### Setelah Refactoring

Menggunakan:

```javascript
arr.filter()
```

Keuntungan:

* Lebih ringkas
* Mudah dipahami
* Memanfaatkan fitur ES6

---

## Studi Kasus 2: Optimasi DOM

### Sebelum

```javascript
list.innerHTML += ...
```

dijalankan 100 kali.

Dampak:

* Banyak reflow DOM
* Performa menurun

### Setelah

Membangun string terlebih dahulu lalu melakukan:

```javascript
list.innerHTML = items;
```

Keuntungan:

* DOM diperbarui sekali
* Rendering lebih cepat

---

## Studi Kasus 3: Pencarian Duplikat

### Sebelum

Menggunakan nested loop.

Kompleksitas:

```text
O(n²)
```

### Setelah

Menggunakan Set.

Kompleksitas:

```text
O(n)
```

Keuntungan:

* Lebih cepat
* Lebih hemat memori
* Mudah dipelihara

---

## Cara Menjalankan

```bash
node refactor.js
```

---

## Hasil

Refactoring berhasil meningkatkan:

* Readability
* Maintainability
* Performance
* Scalability
