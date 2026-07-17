# CipherBox-UAS
CipherBox adalah aplikasi web simulasi empat algoritma kriptografi simetris:

- DES 64-bit
- S-DES 8-bit dengan kunci 10-bit
- AES-128
- S-AES 16-bit

## Fitur

- Landing page tunggal untuk empat algoritma.
- Enkripsi dan dekripsi.
- Visualisasi perhitungan langkah demi langkah.
- Data contoh sesuai perhitungan manual.

## Struktur

```text
CIPHERBOX UAS/
├── index.html
├── 404.html
├── assets/
├── des/
├── sdes/
├── aes/
└── saes/
```

## Menjalankan secara lokal

Gunakan static server dari folder proyek:

```bash
python -m http.server 8000
```

Buka `http://localhost:8000`.
