const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class Produk {
    constructor(nama, harga) {
        this.nama = nama;
        this.harga = harga;
    }

    tampilkanInfo(index) {
        console.log(`${index}. ${this.nama} - Rp ${this.harga.toLocaleString('id-ID')}`);
    }
}

// Inisialisasi Data
const daftarProduk = [
    new Produk("Sepatu Basket Pro", 1299000),
    new Produk("Bola Basket Premium", 450000)
];

function jalankanKasir() {
    console.log("=== Selamat Datang di HoopZone ===");
    console.log("Daftar Produk Tersedia:");
    
    daftarProduk.forEach((produk, index) => {
        produk.tampilkanInfo(index + 1);
    });
    console.log("----------------------------------");

    rl.question("Pilih nomor produk (1/2): ", (pilihan) => {
        const index = parseInt(pilihan) - 1;

        if (index >= 0 && index < daftarProduk.length) {
            rl.question("Masukkan jumlah yang dibeli: ", (jumlah) => {
                const produkTerpilih = daftarProduk[index];
                const qty = parseInt(jumlah);
                const total = qty * produkTerpilih.harga;

                // Cetak Struk
                console.log("\n==========================");
                console.log("     STRUK PEMBAYARAN     ");
                console.log("==========================");
                console.log(`Item   : ${produkTerpilih.nama}`);
                console.log(`Harga  : Rp ${produkTerpilih.harga.toLocaleString('id-ID')}`);
                console.log(`Jumlah : ${qty}`);
                console.log("--------------------------");
                console.log(`TOTAL  : Rp ${total.toLocaleString('id-ID')}`);
                console.log("==========================");
                console.log("Terima kasih telah berbelanja!");

                rl.close();
            });
        } else {
            console.log("Pilihan tidak valid!");
            rl.close();
        }
    });
}

jalankanKasir();